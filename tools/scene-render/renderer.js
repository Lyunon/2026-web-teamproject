// 사건 현장 그림을 만드는 작은 광선 추적기 (WebGL2). 게임에서는 쓰지 않고, 그림을 다시 뽑을 때만 쓴다.
// 장면은 상자·원기둥·구로 만들고, 면마다 재질(나무, 벽지, 가죽 …)을 셰이더에서 그린다.

export const MAT = {
  matte: 0, wood: 1, floor: 2, wallpaper: 3, rug: 4, leather: 5, metal: 6, emit: 7, sky: 8, glass: 9,
  screen: 10, paper: 11, fabric: 12, book: 13, panel: 14, liquid: 15, velvet: 16, marker: 17, painting: 18,
};

export function createScene() {
  const prims = [];
  const groups = [];
  const hotspots = {};
  let cur = null;
  const hex = (c) => {
    const n = parseInt(c.slice(1), 16);
    // sRGB → 선형
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.pow(v / 255, 2.2));
  };
  function group(name, fn) {
    cur = { name, start: prims.length, min: [1e9, 1e9, 1e9], max: [-1e9, -1e9, -1e9] };
    fn();
    cur.count = prims.length - cur.start;
    if (cur.count) groups.push(cur);
    cur = null;
  }
  function add(type, c, h, color, mat, o = {}) {
    const rot = o.rot || 0;
    prims.push({ type, c, h, rot, color: hex(color), mat, p: [o.rough ?? 0.9, o.emit ?? 0, o.bevel ?? 0, o.extra ?? 0] });
    const ex = type === 0 ? Math.abs(Math.cos(rot)) * h[0] + Math.abs(Math.sin(rot)) * h[2] : h[0];
    const ez = type === 0 ? Math.abs(Math.sin(rot)) * h[0] + Math.abs(Math.cos(rot)) * h[2] : (type === 2 ? h[0] : h[0]);
    const ey = type === 2 ? h[0] : h[1];
    [ex, ey, ez].forEach((e, i) => {
      cur.min[i] = Math.min(cur.min[i], c[i] - e - 0.002);
      cur.max[i] = Math.max(cur.max[i], c[i] + e + 0.002);
    });
  }
  // box: 중심, 전체 크기
  const box = (c, size, color, mat = MAT.matte, o) => add(0, c, size.map((v) => v / 2), color, mat, o);
  const cyl = (c, radius, height, color, mat = MAT.matte, o) => add(1, c, [radius, height / 2, radius], color, mat, o);
  const sphere = (c, radius, color, mat = MAT.matte, o) => add(2, c, [radius, radius, radius], color, mat, o);
  // 클릭 영역: 이 상자(중심, 크기)를 화면에 투영한 사각형
  const hotspot = (id, c, size) => { hotspots[id] = { c, size }; };
  return { prims, groups, hotspots, group, box, cyl, sphere, hotspot, hex };
}

const VS = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.0-1.0,0.0,1.0); }`;

function traceFS(nGroups, lights) {
  return `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D uPrim, uGroup, uPrev;
uniform int uFrame; uniform vec2 uRes; uniform vec3 uPos, uFwd, uRight, uUp; uniform vec2 uTan;
out vec4 outColor;
#define NG ${nGroups}
#define NL ${lights.length}
const vec3 L_POS[NL] = vec3[NL](${lights.map((l) => `vec3(${l.pos.map((v) => v.toFixed(3)).join(',')})`).join(',')});
const vec3 L_COL[NL] = vec3[NL](${lights.map((l) => `vec3(${l.color.map((v) => v.toFixed(4)).join(',')})`).join(',')});
const vec3 L_SIZE[NL] = vec3[NL](${lights.map((l) => `vec3(${(l.size || [l.radius, l.radius, l.radius]).map((v) => v.toFixed(3)).join(',')})`).join(',')});
const int L_TYPE[NL] = int[NL](${lights.map((l) => (l.size ? 1 : 0)).join(',')});

uint seed;
float rnd(){ seed = seed*747796405u + 2891336453u; uint w = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u; w = (w >> 22u) ^ w; return float(w)/4294967296.0; }
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*noise(p); p*=2.03; a*=0.5; } return s; }
vec3 rot(vec3 v, float a){ float c=cos(a), s=sin(a); return vec3(c*v.x - s*v.z, v.y, s*v.x + c*v.z); }
vec4 P(int i, int k){ return texelFetch(uPrim, ivec2(k, i), 0); }

struct Hit { float t; vec3 n; vec3 local; vec3 half_; vec3 color; int mat; vec4 prm; };

bool isectPrim(int i, vec3 ro, vec3 rd, float tmax, out float t, out vec3 n, out vec3 loc){
  vec4 a=P(i,0), b=P(i,1);
  int type=int(a.w+0.5); vec3 o = ro - a.xyz; vec3 d = rd;
  if(b.w!=0.0){ o=rot(o,-b.w); d=rot(d,-b.w); }
  vec3 h=b.xyz;
  if(type==0){
    vec3 inv=1.0/d; vec3 t0=(-h-o)*inv, t1=(h-o)*inv; vec3 mn=min(t0,t1), mx=max(t0,t1);
    float tn=max(max(mn.x,mn.y),mn.z), tf=min(min(mx.x,mx.y),mx.z);
    if(tn>tf || tn<0.0005 || tn>tmax) return false;
    t=tn; loc=o+d*t;
    n = (mn.x>mn.y && mn.x>mn.z) ? vec3(-sign(d.x),0,0) : (mn.y>mn.z ? vec3(0,-sign(d.y),0) : vec3(0,0,-sign(d.z)));
    float bv=P(i,3).z;
    if(bv>0.0){ vec3 q=max(abs(loc)-(h-vec3(bv)),0.0); if(dot(q,q)>0.0) n=normalize(sign(loc)*q + n*0.0001); }
  } else if(type==1){
    float A=dot(d.xz,d.xz), B=dot(o.xz,d.xz), C=dot(o.xz,o.xz)-h.x*h.x;
    float best=1e9; vec3 bn=vec3(0);
    float disc=B*B-A*C;
    if(disc>0.0 && A>1e-8){ float tt=(-B-sqrt(disc))/A; float y=o.y+d.y*tt; if(tt>0.0005 && abs(y)<=h.y){ best=tt; vec3 p=o+d*tt; bn=vec3(p.x,0.0,p.z)/h.x; } }
    if(abs(d.y)>1e-6){ float tt=(sign(-d.y)*h.y - o.y)/d.y; vec3 p=o+d*tt; if(tt>0.0005 && tt<best && dot(p.xz,p.xz)<=h.x*h.x){ best=tt; bn=vec3(0,-sign(d.y),0); } }
    if(best>tmax) return false;
    t=best; n=bn; loc=o+d*t;
  } else {
    float B=dot(o,d), C=dot(o,o)-h.x*h.x, disc=B*B-C;
    if(disc<0.0) return false;
    float tt=-B-sqrt(disc); if(tt<0.0005||tt>tmax) return false;
    t=tt; loc=o+d*t; n=loc/h.x;
  }
  if(b.w!=0.0) n=rot(n,b.w);
  return true;
}
bool boxHit(vec3 mn, vec3 mx, vec3 ro, vec3 inv, float tmax){
  vec3 t0=(mn-ro)*inv, t1=(mx-ro)*inv; vec3 a=min(t0,t1), b=max(t0,t1);
  float tn=max(max(a.x,a.y),a.z), tf=min(min(b.x,b.y),b.z);
  return tf>=max(tn,0.0) && tn<tmax;
}
bool scene(vec3 ro, vec3 rd, float tmax, bool shadow, out Hit hit){
  vec3 inv=1.0/rd; float best=tmax; int bi=-1; vec3 bn, bl;
  for(int g=0; g<NG; g++){
    vec4 a=texelFetch(uGroup, ivec2(0,g),0), b=texelFetch(uGroup, ivec2(1,g),0);
    if(!boxHit(a.xyz,b.xyz,ro,inv,best)) continue;
    int s=int(a.w+0.5), c=int(b.w+0.5);
    for(int i=s;i<s+c;i++){
      if(shadow){ int m=int(P(i,2).w+0.5); if(m==9||m==15||m==7||m==8) continue; }
      float t; vec3 n, l;
      if(isectPrim(i,ro,rd,best,t,n,l)){ best=t; bi=i; bn=n; bl=l; if(shadow) { hit.t=t; return true; } }
    }
  }
  if(bi<0) return false;
  vec4 c=P(bi,2); hit.t=best; hit.n=bn; hit.local=bl; hit.half_=P(bi,1).xyz; hit.color=c.rgb; hit.mat=int(c.w+0.5); hit.prm=P(bi,3);
  return true;
}

// 면의 2차원 좌표 (법선에 따라 축을 고른다)
vec2 faceUV(vec3 l, vec3 n){ vec3 a=abs(n); return a.x>a.y && a.x>a.z ? l.zy : (a.y>a.z ? l.xz : l.xy); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }

void material(Hit h, vec3 wp, inout vec3 n, out vec3 albedo, out vec3 emit, out float spec, out float gloss){
  albedo=h.color; emit=vec3(0); spec=0.03; gloss=h.prm.x;
  vec2 uv=faceUV(h.local, n); vec2 nuv = uv;
  if(h.mat==1){ bool horiz = h.half_.x > h.half_.y; vec2 q = horiz ? uv : uv.yx;
    float g = fbm(vec2(q.x*2.2, q.y*38.0 + fbm(q*3.0)*5.0)); albedo*=0.55+0.9*g; spec=0.05; gloss=0.18; }
  else if(h.mat==2){ float w=0.19; float id=floor(wp.x/w); float off=h21(vec2(id,3.0))*3.0; float id2=floor((wp.z+off)/1.3);
    float g=fbm(vec2(wp.x*42.0+fbm(wp.xz*2.0)*6.0, wp.z*2.0)); albedo*=(0.5+0.9*g)*(0.72+0.55*h21(vec2(id,id2)));
    float gap=smoothstep(0.0,0.006,min(fract(wp.x/w),1.0-fract(wp.x/w))*w)*smoothstep(0.0,0.006,min(fract((wp.z+off)/1.3),1.0-fract((wp.z+off)/1.3))*1.3);
    albedo*=mix(0.25,1.0,gap); spec=0.06; gloss=0.12; }
  else if(h.mat==3){ vec2 q=vec2(wp.x+wp.z, wp.y); float st=smoothstep(0.42,0.5,abs(fract(q.x/0.22)-0.5)); vec2 c=fract(q/vec2(0.22,0.3))-0.5;
    float d=abs(c.x)*1.4+abs(c.y); float orn=smoothstep(0.03,0.0,abs(d-0.28))+smoothstep(0.09,0.05,length(c*vec2(1.6,1.0)));
    albedo*=1.0+0.55*orn-0.28*st; albedo*=0.85+0.3*fbm(q*5.0); }
  else if(h.mat==4){ vec2 q=h.local.xz/h.half_.xz; vec2 a=abs(q); float border=step(0.84,max(a.x,a.y)); float line=step(abs(max(a.x,a.y)-0.84),0.012)+step(abs(max(a.x,a.y)-0.93),0.008);
    vec2 c=fract(h.local.xz*4.5)-0.5; float tile=smoothstep(0.05,0.0,abs(abs(c.x)+abs(c.y)-0.34));
    float med=length(q*vec2(1.0,1.35)); float pet=0.07*cos(atan(q.y,q.x)*8.0);
    float ring=smoothstep(0.015,0.0,abs(med-0.42-pet))+smoothstep(0.012,0.0,abs(med-0.2+pet*0.6));
    vec3 gold=vec3(0.28,0.17,0.05), navy=vec3(0.012,0.016,0.05);
    albedo=mix(albedo, navy, border); albedo=mix(albedo, gold, clamp(line+ring+tile*0.55,0.0,1.0)); albedo=mix(albedo,navy,step(med,0.18)*0.8);
    albedo*=0.65+0.7*fbm(h.local.xz*60.0); }
  else if(h.mat==5){ vec2 q=uv*90.0; n=normalize(n+0.12*vec3(noise(q)-0.5, noise(q+7.0)-0.5, noise(q+13.0)-0.5)); albedo*=0.75+0.5*fbm(uv*14.0); spec=0.07; gloss=0.28; }
  else if(h.mat==6){ spec=1.0; gloss=h.prm.x; albedo*=0.85+0.3*fbm(uv*25.0); }
  else if(h.mat==7){ emit=h.color*h.prm.y; albedo=vec3(0); }
  else if(h.mat==8){ vec2 q=h.local.xy/h.half_.xy; float sky=0.5+0.5*q.y; vec3 col=mix(vec3(0.004,0.008,0.016),vec3(0.035,0.065,0.13),sky);
    float cl=fbm(q*vec2(2.2,3.5)+4.0); col+=vec3(0.05,0.075,0.12)*smoothstep(0.45,0.8,cl);
    vec2 m=q-vec2(0.42,0.52); col+=vec3(0.7,0.8,1.0)*smoothstep(0.13,0.11,length(m*vec2(0.72,1.0)))*0.55*(1.0-0.6*smoothstep(0.4,0.75,cl)) + vec3(0.08,0.11,0.18)*exp(-length(m)*4.0);
    float tree=-0.55+0.32*fbm(vec2(q.x*5.0,1.0))+0.1*fbm(vec2(q.x*23.0,2.0)); col=mix(col, vec3(0.001,0.003,0.004), smoothstep(tree+0.02,tree-0.02,q.y));
    float r=noise(vec2(q.x*95.0+q.y*14.0, q.y*7.0)); col+=vec3(0.12,0.16,0.22)*smoothstep(0.78,0.95,r)*mix(0.25,0.8,smoothstep(tree-0.1,tree+0.2,q.y));
    float drop=h21(floor(q*vec2(46.0,60.0))); vec2 dc=fract(q*vec2(46.0,60.0))-0.5; if(drop>0.94) col+=vec3(0.12,0.16,0.22)*smoothstep(0.26,0.1,length(dc));
    emit=col*h.prm.y; albedo=vec3(0); }
  else if(h.mat==10){ vec2 q=h.local.xy/h.half_.xy; vec2 c=fract(q*1.0)*2.0-1.0; vec2 id=floor(q*1.0); float bar=step(abs(q.x),0.025)+step(abs(q.y),0.035);
    float hall=0.16+0.35*smoothstep(0.9,0.1,abs(c.x))*smoothstep(-1.0,0.4,c.y); float floorl=smoothstep(0.015,0.0,abs(c.y+0.2+abs(c.x)*0.55))+smoothstep(0.012,0.0,abs(abs(c.x)-0.32))*step(-0.35,c.y);
    float seed_=h21(id+2.0); vec2 pc=c-vec2((seed_-0.5)*0.6,-0.12); float person=smoothstep(0.1,0.08,length((pc-vec2(0.0,0.28))*vec2(1.5,1.0)))+step(abs(pc.x),0.09)*step(abs(pc.y),0.22);
    float g=hall+floorl*0.35; g*=1.0-clamp(person,0.0,1.0)*0.85; g*=0.8+0.2*step(0.5,fract(q.y*38.0)); g+=0.06*noise(q*70.0);
    g*=1.0-clamp(bar,0.0,1.0); float rec=smoothstep(0.06,0.04,length(c-vec2(-0.78,0.74)));
    emit=(vec3(0.32,0.75,0.55)*g + vec3(1.0,0.05,0.03)*rec*1.2)*h.prm.y; albedo=vec3(0.01); spec=0.04; gloss=0.05; }
  else if(h.mat==11){ vec2 q=uv/max(vec2(h.half_.x,h.half_.z),vec2(0.001)); float ln=step(0.62,fract(q.y*6.5))*step(abs(q.x),0.72)*step(abs(q.y),0.72)*step(0.3,noise(vec2(q.x*26.0,floor(q.y*6.5))));
    albedo*=1.0-0.6*ln*step(0.5,abs(n.y)); albedo*=0.9+0.2*fbm(uv*40.0); }
  else if(h.mat==12){ float f=sin(h.local.x*62.0+sin(h.local.y*2.0)*1.5); n=normalize(n+vec3(cos(h.local.x*62.0+sin(h.local.y*2.0)*1.5)*0.75,0.0,0.0)); albedo*=0.55+0.45*(0.5+0.5*f); }
  else if(h.mat==13){ float y=h.local.y/h.half_.y; float band=step(abs(abs(y)-0.72),0.035)+step(abs(y-0.45),0.015); float lab=step(abs(y-0.15),0.16)*step(abs(h.local.x/h.half_.x),0.7);
    albedo*=0.75+0.5*fbm(uv*60.0+h.half_.y*90.0); albedo=mix(albedo, vec3(0.35,0.22,0.06), band*step(0.35,fract(h.half_.x*977.0))); albedo*=1.0-0.35*lab*step(0.6,fract(h.half_.y*433.0)); spec=0.04; gloss=0.35; }
  else if(h.mat==14){ vec2 q=vec2(wp.x, wp.y); vec2 c=vec2(fract(q.x/0.62)-0.5, (q.y-0.47)/0.62); c.x*=1.0;
    float e=max(abs(c.x)*0.62-0.22, abs(c.y)*0.62-0.28); float mold=smoothstep(0.022,0.0,abs(e)); float inner=step(e,0.0);
    float g=fbm(vec2(q.x*30.0+fbm(q*3.0)*5.0, q.y*2.5)); albedo*=(0.55+0.85*g)*(1.0-0.18*inner)+mold*0.8; n=normalize(n+vec3(sign(c.x)*mold*0.5, sign(c.y)*mold*0.5, 0.0)); spec=0.05; gloss=0.2; }
  else if(h.mat==16){ vec2 q=uv*vec2(9.0,9.0); vec2 c=fract(q+vec2(floor(q.y)*0.5,0.0))-0.5; float btn=smoothstep(0.5,0.0,length(c)); albedo*=0.55+0.5*(1.0-btn*0.7)+0.25*fbm(uv*40.0); spec=0.03; gloss=0.4; }
  else if(h.mat==17){ if(n.z<-0.5){ vec2 p=h.local.xy/h.half_.y; int d=int(h.prm.w+0.5); float m=1.0;
      if(d==1){ m=min(seg(p,vec2(0.05,0.55),vec2(0.05,-0.55)), seg(p,vec2(0.05,0.55),vec2(-0.2,0.3))); }
      if(d==2){ m=min(min(seg(p,vec2(-0.25,0.35),vec2(0.0,0.55)),seg(p,vec2(0.0,0.55),vec2(0.25,0.3))),min(seg(p,vec2(0.25,0.3),vec2(-0.25,-0.5)),seg(p,vec2(-0.25,-0.5),vec2(0.28,-0.5)))); }
      if(d==3){ m=min(min(seg(p,vec2(-0.25,0.55),vec2(0.22,0.55)),seg(p,vec2(0.22,0.55),vec2(-0.05,0.1))),min(min(seg(p,vec2(-0.05,0.1),vec2(0.25,-0.15)),seg(p,vec2(0.25,-0.15),vec2(0.05,-0.5))),seg(p,vec2(0.05,-0.5),vec2(-0.25,-0.4)))); }
      if(m<0.11) albedo=vec3(0.004); } }
  else if(h.mat==18){ vec2 q=h.local.xy/h.half_.xy; vec3 bg=mix(vec3(0.02,0.015,0.01),vec3(0.09,0.06,0.03),fbm(q*3.0));
    float head=smoothstep(0.02,-0.02,length((q-vec2(0.0,0.22))*vec2(1.25,0.9))-0.27); float body=smoothstep(0.02,-0.02,length((q-vec2(0.0,-0.82))*vec2(0.85,0.75))-0.5);
    albedo=mix(bg, vec3(0.012,0.012,0.016), body); albedo=mix(albedo, vec3(0.2,0.1,0.06)*(0.5+fbm(q*7.0)), head); spec=0.05; gloss=0.2; }
}

vec3 cosDir(vec3 n){ float u=rnd(), v=rnd()*6.28318; vec3 a = abs(n.x)>0.5?vec3(0,1,0):vec3(1,0,0); vec3 t=normalize(cross(a,n)), b=cross(n,t); float r=sqrt(u); return normalize(t*r*cos(v)+b*r*sin(v)+n*sqrt(1.0-u)); }
vec3 unitVec(){ float z=rnd()*2.0-1.0, a=rnd()*6.28318, r=sqrt(1.0-z*z); return vec3(r*cos(a), r*sin(a), z); }

vec3 direct(vec3 p, vec3 n){
  float w[NL]; float sum=0.0;
  for(int i=0;i<NL;i++){ vec3 d=L_POS[i]-p; float d2=dot(d,d)+0.15; float c=max(dot(n,normalize(d)),0.04); w[i]=dot(L_COL[i],vec3(0.33))*c/d2+0.002; sum+=w[i]; }
  float r=rnd()*sum; int k=0; float acc=w[0];
  while(k<NL-1 && r>acc){ k++; acc+=w[k]; }
  vec3 q = L_TYPE[k]==1 ? L_POS[k] + (vec3(rnd(),rnd(),rnd())*2.0-1.0)*L_SIZE[k] : L_POS[k] + unitVec()*L_SIZE[k];
  vec3 d=q-p; float dist=length(d); d/=dist; float c=dot(n,d); if(c<=0.0) return vec3(0);
  float cl = 1.0; if(L_TYPE[k]==1){ cl=max(d.z,0.0)*0.8+0.2; }
  Hit sh; if(scene(p, d, dist-0.03, true, sh)) return vec3(0);
  return L_COL[k]*c*cl/(dist*dist+0.12) * (sum/w[k]);
}

void main(){
  seed = uint(gl_FragCoord.x)*1973u + uint(gl_FragCoord.y)*9277u + uint(uFrame)*26699u + 1u; rnd(); rnd();
  vec2 q=((gl_FragCoord.xy + vec2(rnd()-0.5, rnd()-0.5))/uRes)*2.0-1.0;
  vec3 rd=normalize(uFwd + uRight*q.x*uTan.x + uUp*q.y*uTan.y), ro=uPos;
  vec3 col=vec3(0), thr=vec3(1); bool specPath=true;
  for(int b=0;b<5;b++){
    Hit h; if(!scene(ro,rd,60.0,false,h)) break;
    vec3 wp=ro+rd*h.t; vec3 n=h.n; vec3 alb, em; float spec, gloss;
    if(h.mat==9 || h.mat==15){
      float f=0.04+0.96*pow(1.0-abs(dot(n,rd)),5.0);
      if(rnd()<f){ rd=reflect(rd,n); ro=wp+n*0.001; } else { thr*=mix(vec3(1.0),h.color,h.mat==15?0.85:0.25); ro=wp+rd*0.003;
        // 안쪽 면은 건너뛴다
        float t2; vec3 n2,l2; ro=wp+rd*(2.0*min(min(h.half_.x,h.half_.y),min(h.half_.z,0.03))+0.004); }
      specPath=true; continue;
    }
    material(h,wp,n,alb,em,spec,gloss);
    bool isLight = (h.mat==7 || h.mat==8);
    if(!isLight || specPath) col+=thr*em;
    if(isLight) break;
    if(dot(n,rd)>0.0) n=-n;
    vec3 p=wp+h.n*0.0015;
    float pSpec = h.mat==6 ? 1.0 : clamp(spec + (1.0-spec)*pow(1.0-max(dot(n,-rd),0.0),5.0)*0.25, 0.0, 0.6);
    if(rnd()<pSpec){ vec3 r=normalize(reflect(rd,n)+unitVec()*gloss); if(dot(r,h.n)<=0.0) r=reflect(r,h.n);
      if(h.mat==6){ thr*=alb; col+=thr*direct(p,n)*0.04; }
      rd=r; ro=p; specPath=true; }
    else { thr*=alb; col+=thr*min(direct(p,n)/3.14159, vec3(14.0)); rd=cosDir(n); ro=p; specPath=false; }
    if(b>2){ float s=max(max(thr.r,thr.g),thr.b); if(rnd()>s*2.0) break; thr/=min(s*2.0,1.0); }
  }
  col=min(col, vec3(6.0));
  vec4 prev=texelFetch(uPrev, ivec2(gl_FragCoord.xy), 0);
  outColor=vec4(mix(prev.rgb, col, 1.0/float(uFrame+1)), 1.0);
}`;
}

const SHOW_FS = `#version 300 es
precision highp float;
uniform sampler2D uTex; uniform float uExposure; uniform vec2 uRes;
out vec4 outColor;
vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.0,1.0); }
vec3 tone(ivec2 p){ return aces(texelFetch(uTex, clamp(p, ivec2(0), ivec2(uRes)-1), 0).rgb*uExposure); }
void main(){
  ivec2 p=ivec2(gl_FragCoord.xy); vec3 c=tone(p);
  // 가장자리를 지키는 가벼운 잡티 제거
  vec3 sum=vec3(0); float ws=0.0;
  for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ vec3 s=tone(p+ivec2(x,y)); vec3 d=s-c; float w=exp(-dot(d,d)*90.0)*exp(-float(x*x+y*y)*0.28); sum+=s*w; ws+=w; }
  vec3 col=sum/ws;
  vec2 q=gl_FragCoord.xy/uRes-0.5; col*=1.0-0.55*smoothstep(0.28,0.75,length(q*vec2(1.0,0.9)));
  col=pow(col, vec3(1.0/2.2));
  col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-0.5)*0.018;
  outColor=vec4(col,1.0);
}`;

const yieldNow = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); });

// 월드 좌표 → 화면 비율 좌표 (0~1, 왼쪽 위가 0)
export function project(cam, aspect, pt) {
  const sub = (a, b) => a.map((v, i) => v - b[i]);
  const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  const b = basis(cam, aspect);
  const d = sub(pt, cam.pos);
  const z = dot(d, b.fwd);
  return [(dot(d, b.right) / z / b.tan[0]) * 0.5 + 0.5, 0.5 - (dot(d, b.up) / z / b.tan[1]) * 0.5];
}
function basis(cam, aspect) {
  const norm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const fwd = norm(cam.target.map((v, i) => v - cam.pos[i]));
  const right = norm(cross([0, 1, 0], fwd));
  const up = cross(fwd, right);
  return { fwd, right, up, tan: [cam.tanX, cam.tanX / aspect] };
}
export function hotspotRects(scene, cam, aspect) {
  const out = {};
  for (const [id, { c, size }] of Object.entries(scene.hotspots)) {
    let x0 = 1, y0 = 1, x1 = 0, y1 = 0;
    for (let k = 0; k < 8; k++) {
      const p = c.map((v, i) => v + ((k >> i) & 1 ? 0.5 : -0.5) * size[i]);
      const [x, y] = project(cam, aspect, p);
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
    }
    x0 = Math.max(0, x0); y0 = Math.max(0, y0); x1 = Math.min(1, x1); y1 = Math.min(1, y1);
    out[id] = [x0, y0, x1 - x0, y1 - y0].map((v) => Math.round(v * 1000) / 10);
  }
  return out;
}

export async function render(canvas, scene, cam, lights, { width = 1920, height = 1020, spp = 256, exposure = 1, onProgress } = {}) {
  canvas.width = width; canvas.height = height;
  const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false });
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) throw new Error('WebGL2 float 버퍼를 쓸 수 없습니다.');
  const compile = (type, src) => {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const program = (fs) => {
    const p = gl.createProgram(); gl.attachShader(p, compile(gl.VERTEX_SHADER, VS)); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  };
  const dataTex = (w, h, data) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, w, h, 0, gl.RGBA, gl.FLOAT, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    return t;
  };
  const P = new Float32Array(scene.prims.length * 16);
  scene.prims.forEach((p, i) => P.set([...p.c, p.type, ...p.h, p.rot, ...p.color, p.mat, ...p.p], i * 16));
  const G = new Float32Array(scene.groups.length * 8);
  scene.groups.forEach((g, i) => G.set([...g.min, g.start, ...g.max, g.count], i * 8));
  const primTex = dataTex(4, scene.prims.length, P);
  const groupTex = dataTex(2, scene.groups.length, G);
  const targets = [0, 1].map(() => {
    const tex = dataTex(width, height, null); const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    return { tex, fb };
  });
  const trace = program(traceFS(scene.groups.length, lights));
  const show = program(SHOW_FS);
  const U = (p, n) => gl.getUniformLocation(p, n);
  const aspect = width / height;
  const b = basis(cam, aspect);
  const bind = (unit, tex) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); };
  gl.viewport(0, 0, width, height);
  const present = (src) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.SCISSOR_TEST); gl.useProgram(show);
    bind(0, src.tex); gl.uniform1i(U(show, 'uTex'), 0); gl.uniform1f(U(show, 'uExposure'), exposure); gl.uniform2f(U(show, 'uRes'), width, height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const TX = 4, TY = 3;
  for (let s = 0; s < spp; s++) {
    const dst = targets[(s + 1) % 2], src = targets[s % 2];
    for (let ty = 0; ty < TY; ty++) {
      for (let tx = 0; tx < TX; tx++) {
        gl.useProgram(trace); gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb);
        bind(0, primTex); bind(1, groupTex); bind(2, src.tex);
        gl.uniform1i(U(trace, 'uPrim'), 0); gl.uniform1i(U(trace, 'uGroup'), 1); gl.uniform1i(U(trace, 'uPrev'), 2);
        gl.uniform1i(U(trace, 'uFrame'), s); gl.uniform2f(U(trace, 'uRes'), width, height);
        gl.uniform3fv(U(trace, 'uPos'), cam.pos); gl.uniform3fv(U(trace, 'uFwd'), b.fwd); gl.uniform3fv(U(trace, 'uRight'), b.right); gl.uniform3fv(U(trace, 'uUp'), b.up); gl.uniform2fv(U(trace, 'uTan'), b.tan);
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(Math.floor((tx * width) / TX), Math.floor((ty * height) / TY), Math.ceil(width / TX), Math.ceil(height / TY));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.finish();
        await yieldNow();
        if (gl.isContextLost()) throw new Error('그래픽 컨텍스트가 끊겼습니다.');
      }
    }
    if (s % 8 === 7 || s === spp - 1 || s === 0) present(dst);
    onProgress?.(s + 1, spp);
  }
  present(targets[spp % 2]);
}
