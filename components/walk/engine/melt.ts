/**
 * The melt: Aaryan's photo edit, running live.
 *
 * Draws a photo (or a whole backdrop) so that everything outside its edges is
 * made of its own edge colours, stretched and bent like liquid. One fragment
 * shader does all of it. Sizes are in CSS pixels.
 */
const FS = `precision highp float;
uniform vec2 R,CA,CB,HC,DC;uniform float U,T,BX,RE,HO,DR,AL,ID,FR,BT,WB;
uniform sampler2D ta,tb;uniform vec4 ga,gb;uniform vec2 ma,mb; // g: half size, crop. m: melt, phase
float dd;
vec3 look(sampler2D t,vec4 a,vec2 b,vec2 p){
  vec2 hs=a.xy;float m=b.x,ph=b.y,r=mix(.60,.995,m*m)*min(hs.x,hs.y);
  vec2 inr=hs-r,o=clamp(p,-inr,inr),v=p-o;
  float n=max(abs(v.x),abs(v.y))+.001,k=min(1.,r/n),d=length(v)*(1.-k)/U,s=1.-exp(-d*1.1);
  float an=(.80+.55*m+.45*BT)*s*sin(d*(1.05-.25*m)+ph+T*.17+.9*sin(d*.42+ph*1.7+T*.09))+.16*s*sin(d*3.1-ph+T*.23);
  float c=cos(an),q=sin(an);v=mat2(c,q,-q,c)*v;n=max(abs(v.x),abs(v.y))+.001;
  vec2 e=o+v*min(1.,r/n);
  e*=1.-.09*s-.035*s*sin(d*1.9+ph*2.+T*.2);
  float edge=smoothstep(.35,1.,max(abs(p.x)/hs.x,abs(p.y)/hs.y));
  e+=m*edge*r*.30*vec2(sin(p.y/U*1.7+ph+T*.5),cos(p.x/U*1.4-ph+T*.4));
  dd=d;
  vec2 uv=clamp(.5+e/hs*.5*a.zw,.003,.997);
  return texture2D(t,uv).rgb*mix(1.,.82,smoothstep(0.,2.6,d));
}
float rim(float a){return 1.+.15*sin(a*3.+T*.8)+.09*sin(a*5.-T*1.3+2.)+.05*sin(a*8.+T*1.1);}
void main(){
  vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),s=px;float al=AL,h=R.y*.5,sa=0.,li=0.;
  if(DR>0.){ // a drop of a new look, growing from the word that was tapped
    vec2 v=px-DC;float q=length(v)/h,rr=DR*rim(atan(v.y,v.x));
    al*=1.-smoothstep(rr-.006,rr,q);sa=.55*exp(-max(q-rr,0.)*9.);li=exp(-max(rr-q,0.)*16.);if(al<.002){gl_FragColor=vec4(0.,0.,0.,sa*AL);return;}
    float w=min(.5,rr),k=clamp((rr-q)/w,0.,1.);s=DC+v*((q+.45*w*pow(1.-k,3.))/max(q,.001));}
  if(HO>0.){ // a hole that opens so you can walk through
    vec2 v=px-HC;float q=length(v)/h,rr=HO*rim(atan(v.y,v.x)+1.),w=.8;
    al*=smoothstep(rr,rr+.007,q);sa=.5*exp(-max(rr-q,0.)*7.);li=exp(-max(q-rr,0.)*13.);if(al<.002){gl_FragColor=vec4(0.,0.,0.,sa*AL);return;}
    float k=(q-rr)/w;if(k<1.)s=HC+v*(mix(rr*.45,rr+w,pow(max(k,0.),1.35))/max(q,.001));}
  s+=ID*U*.05*vec2(sin(s.y/U*.9+T*.8)+.5*sin(s.y/U*2.1-T*1.1),cos(s.x/U*.8+T*.7));
  float hh=0.;
  if(BX<1e5){float y=(s.y-CA.y)/U;hh=smoothstep(-1.5,1.5,s.x-BX-R.x*((.045+.075*WB)*sin(y*.85+ma.y+T*.21)+(.018+.03*WB)*sin(y*2.1-T*.33)));}
  vec3 c=vec3(0.);float d=0.;
  if(hh<1.){c+=(1.-hh)*look(ta,ga,ma,s-CA);d=dd;}
  if(hh>0.){c+=hh*look(tb,gb,mb,s-CB);d=mix(d,dd,hh);}
  if(RE<60.){vec2 v=s-CA;float a=atan(v.y,v.x);float q=d*(1.+.17*sin(a*2.+T*.5+ma.y)+.13*sin(a*3.-T*.7+ma.y*2.)+.05*sin(a*5.+T));
    al*=1.-smoothstep(RE,RE+.035,q);if(RE>.02){sa=max(sa,.45*exp(-max(q-RE,0.)*2.4)*AL);li=max(li,exp(-max(RE-q,0.)*4.5)*step(.001,q));}}
  if(FR>0.){vec2 o=abs(s-CA)-ga.xy;float f=max(o.x,o.y);if(f>0.&&f<FR){c=vec3(.97,.955,.92);al=AL;}}
  c=c*(1.-.30*li)+.30*pow(li,5.)*vec3(1.,.97,.95);
  gl_FragColor=vec4(c*al,al+sa*(1.-al));
}`;

export type Tex = { t: WebGLTexture; a: number; ready: boolean; wait: Promise<void> };
/** One photo on screen: centre, half width and height, how melted it is, and a phase so no two move alike. */
export type Side = { o: Tex; x: number; y: number; w: number; h: number; m?: number; p?: number };
export type Pour = {
  a: Side;
  b?: Side | null;
  /** Where a gives way to b, and how much that border waves. */
  edge?: number;
  wob?: number;
  /** How far the melt has spread out from the photo. 99 fills the screen. */
  reach?: number;
  hole?: [number, number, number] | null;
  drop?: [number, number, number];
  alpha?: number;
  idle?: number;
  frame?: number;
  beat?: number;
};
export type Melt = ReturnType<typeof createMelt>;

export function createMelt(cv: HTMLCanvasElement) {
  const gl = cv.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: 'high-performance',
  });
  if (!gl || gl.isContextLost()) return null;
  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    return s;
  };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, shader(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, FS));
  gl.bindAttribLocation(pr, 0, 'p');
  gl.linkProgram(pr);
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const u = Object.fromEntries(
    [
      'R',
      'CA',
      'CB',
      'HC',
      'DC',
      'U',
      'T',
      'BX',
      'RE',
      'HO',
      'DR',
      'AL',
      'ID',
      'FR',
      'BT',
      'WB',
      'ta',
      'tb',
      'ga',
      'gb',
      'ma',
      'mb',
    ].map((n) => [n, gl.getUniformLocation(pr, n)]),
  );
  gl.uniform1i(u.ta, 0);
  gl.uniform1i(u.tb, 1);

  const cache = new Map<string, Tex>();
  const upload = (o: Tex, im: TexImageSource & { width: number; height: number }) => {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, o.t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    o.a = im.width / im.height;
    o.ready = true;
  };
  const load = (src: string) =>
    new Promise<HTMLImageElement>((ok, no) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = no;
      i.src = src;
    });

  /** tex('lanterns') loads /walk/lanterns.jpg once. A canvas can be passed for pictures made on the spot. */
  function tex(name: string, made?: Promise<HTMLCanvasElement>): Tex {
    const had = cache.get(name);
    if (had) return had;
    const o: Tex = { t: gl!.createTexture()!, a: 1.4, ready: false, wait: Promise.resolve() };
    cache.set(name, o);
    o.wait = (async () => {
      let im: (TexImageSource & { width: number; height: number }) | undefined = made && (await made);
      if (!im) {
        const src = `/walk/${name}.jpg`;
        try {
          im = await createImageBitmap(await (await fetch(src)).blob());
        } catch {
          im = await load(src);
        }
      }
      if (cache.get(name) === o) upload(o, im);
    })().catch((e) => console.warn('could not load', name, e));
    return o;
  }
  /** Drops every texture that isn't in the list. */
  const keep = (names: Set<string>) => {
    for (const [k, o] of cache)
      if (!names.has(k)) {
        gl.deleteTexture(o.t);
        cache.delete(k);
      }
  };

  let D = 1;
  const size = (w: number, h: number) => {
    D = Math.min(devicePixelRatio || 1, w < 700 ? 1.8 : 1.5);
    cv.width = Math.round(w * D);
    cv.height = Math.round(h * D);
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(u.R, cv.width, cv.height);
    gl.uniform1f(u.U, 100 * D * Math.min(1.75, Math.max(0.62, w / 860)));
  };
  const clear = (t: number) => {
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.T, t);
  };
  const side = (k: 'A' | 'B', s: Side) => {
    const a = s.o.a,
      q = s.w / s.h,
      l = k.toLowerCase();
    gl.uniform2f(u['C' + k], s.x * D, s.y * D);
    gl.uniform4f(u['g' + l], s.w * D, s.h * D, a > q ? q / a : 1, a > q ? 1 : a / q);
    gl.uniform2f(u['m' + l], s.m || 0, s.p || 0);
    gl.activeTexture(k === 'A' ? gl.TEXTURE0 : gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, s.o.t);
  };
  function pour({ a, b, edge = 1e6, wob = 0, reach = 99, hole, drop, alpha = 1, idle = 0, frame = 0, beat = 0 }: Pour) {
    if (!a.o.ready || alpha <= 0) return;
    const two = !!b && b.o.ready;
    side('A', a);
    side('B', two ? b! : a);
    gl!.uniform1f(u.BX, two ? edge * D : 1e6);
    gl!.uniform1f(u.WB, wob);
    gl!.uniform1f(u.RE, reach);
    gl!.uniform1f(u.AL, alpha);
    gl!.uniform1f(u.ID, idle);
    gl!.uniform1f(u.FR, frame * D);
    gl!.uniform1f(u.BT, beat);
    gl!.uniform1f(u.HO, hole ? hole[2] : 0);
    if (hole) gl!.uniform2f(u.HC, hole[0] * D, hole[1] * D);
    gl!.uniform1f(u.DR, drop ? drop[2] : 0);
    if (drop) gl!.uniform2f(u.DC, drop[0] * D, drop[1] * D);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }
  return { tex, keep, size, clear, pour, free: () => keep(new Set()) };
}
