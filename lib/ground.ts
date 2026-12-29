import { prefersStill, runStage } from "./stage";

/*
 * Out-of-focus landscapes, drawn from numbers. Each one is a sky, three soft ridges and six pools of light.
 * x runs left to right and y bottom to top, both 0 to 1.
 * ridge: colour, height, slope, curve, softness. light: colour, x, y, width, height, rotation, strength.
 */
type Ridge = [string, number, number, number, number];
type Light = [string, number, number, number, number, number, number];
type Preset = { sky: [string, string]; ridges: [Ridge, Ridge, Ridge]; lights: [Light, Light, Light, Light, Light, Light] };

export const presets = {
  dawn: {
    sky: ["#8E9A98", "#EADCD1"],
    ridges: [["#B9B3A6", 0.5, 0.1, -0.1, 0.14], ["#94683F", 0.34, -0.26, 0.1, 0.13], ["#3A2416", 0.2, -0.1, -0.1, 0.2]],
    lights: [["#4B4A33", 1.04, 1.06, 0.42, 0.4, 0.5, 0.95], ["#C28F5F", 0.72, 0.92, 0.2, 0.5, -0.9, 0.55], ["#F0E4DE", 0.3, 0.66, 0.5, 0.17, 0.12, 0.85], ["#C4703A", 0.86, 0.2, 0.26, 0.17, -0.25, 0.75], ["#8FA57C", 0.05, 0.4, 0.22, 0.09, -0.3, 0.55], ["#A9BACB", 0.62, 0.5, 0.3, 0.07, 0.15, 0.6]],
  },
  sand: {
    sky: ["#A9BACB", "#F0E2D3"],
    ridges: [["#E1C6A4", 0.6, 0.2, 0.05, 0.12], ["#C1925F", 0.42, -0.3, -0.12, 0.12], ["#5E3B20", 0.24, 0.05, 0.04, 0.24]],
    lights: [["#F5EAE0", 0.72, 0.72, 0.35, 0.13, 0.25, 0.9], ["#D9A56C", 0.15, 0.5, 0.3, 0.1, -0.35, 0.8], ["#8B5A32", 0.95, 0.3, 0.32, 0.12, 0.3, 0.7], ["#F1D9BC", 0.45, 0.42, 0.2, 0.04, 0.3, 0.7], ["#3E2715", 0.1, 0.02, 0.6, 0.2, 0, 0.8], ["#CBD5DC", 0.1, 0.98, 0.4, 0.2, 0, 0.6]],
  },
  copper: {
    sky: ["#2C1B12", "#6E3B1E"],
    ridges: [["#B4683A", 0.72, -0.35, 0.2, 0.16], ["#7A3F1F", 0.46, 0.34, -0.15, 0.13], ["#2A170D", 0.24, -0.12, 0.05, 0.2]],
    lights: [["#F0C7A2", 0.62, 0.68, 0.34, 0.05, -0.38, 0.9], ["#E08A52", 0.3, 0.78, 0.3, 0.09, -0.4, 0.75], ["#F4DDCB", 0.86, 0.5, 0.16, 0.03, 0.4, 0.8], ["#C4703A", 0.9, 0.16, 0.28, 0.12, 0.3, 0.6], ["#1D110A", 0.02, 0.3, 0.3, 0.3, 0, 0.7], ["#8E9A98", 0.95, 0.98, 0.25, 0.12, 0.3, 0.4]],
  },
  iron: {
    sky: ["#4C5557", "#6E716F"],
    ridges: [["#544A47", 0.62, 0.16, -0.2, 0.14], ["#6A2F1C", 0.44, -0.18, 0.18, 0.12], ["#22191A", 0.22, 0.12, 0.1, 0.2]],
    lights: [["#8E9593", 0.28, 0.86, 0.45, 0.12, 0.2, 0.75], ["#A84B28", 0.78, 0.4, 0.28, 0.09, -0.3, 0.85], ["#252C2F", 0.98, 0.9, 0.3, 0.26, 0, 0.75], ["#C98B66", 0.5, 0.52, 0.22, 0.035, -0.2, 0.7], ["#4A2317", 0.15, 0.3, 0.3, 0.13, 0.3, 0.7], ["#A9BACB", 0.55, 0.7, 0.3, 0.05, 0.1, 0.55]],
  },
  clay: {
    sky: ["#E6D5C8", "#D3AE93"],
    ridges: [["#C98E6B", 0.66, -0.16, 0.12, 0.15], ["#9C5637", 0.42, 0.24, 0.1, 0.13], ["#43261A", 0.21, -0.06, -0.08, 0.22]],
    lights: [["#F3E7DF", 0.2, 0.8, 0.4, 0.13, -0.2, 0.9], ["#8FA57C", 0.95, 0.92, 0.32, 0.2, 0.3, 0.75], ["#E0A17C", 0.68, 0.55, 0.3, 0.07, 0.3, 0.8], ["#5C6B4A", 1, 0.62, 0.16, 0.12, 0, 0.55], ["#B96A44", 0.12, 0.36, 0.24, 0.08, 0.35, 0.7], ["#2D190F", 0.4, 0, 0.7, 0.16, 0, 0.7]],
  },
  leaf: {
    sky: ["#DCE8D2", "#B9CFA8"],
    ridges: [["#9DB787", 0.62, 0.22, -0.1, 0.15], ["#5E7A4E", 0.4, -0.24, 0.12, 0.14], ["#1F2F22", 0.2, 0.06, 0.08, 0.22]],
    lights: [["#F2F1E6", 0.75, 0.8, 0.4, 0.14, 0.2, 0.9], ["#C28F5F", 0.95, 0.3, 0.24, 0.1, -0.3, 0.65], ["#A9BACB", 0.1, 0.95, 0.42, 0.2, 0, 0.75], ["#CFE0B8", 0.4, 0.5, 0.28, 0.05, 0.3, 0.7], ["#38503A", 0.05, 0.36, 0.25, 0.14, 0, 0.7], ["#E8D8CD", 0.55, 0.64, 0.24, 0.04, 0.2, 0.6]],
  },
  dusk: {
    sky: ["#35424F", "#8F6A56"],
    ridges: [["#6B4F42", 0.6, -0.18, -0.1, 0.16], ["#4E3021", 0.42, 0.2, 0.1, 0.13], ["#1C120C", 0.24, -0.08, 0, 0.2]],
    lights: [["#C9977A", 0.2, 0.63, 0.4, 0.04, 0.1, 0.8], ["#C4703A", 0.12, 0.56, 0.26, 0.06, 0.12, 0.75], ["#5B7183", 0.85, 0.9, 0.4, 0.16, 0.2, 0.7], ["#27382A", 0.98, 0.4, 0.25, 0.14, 0, 0.7], ["#A5632F", 0.6, 0.36, 0.2, 0.04, -0.2, 0.55], ["#241812", 0, 0.1, 0.4, 0.2, 0, 0.7]],
  },
} satisfies Record<string, Preset>;
export type PresetName = keyof typeof presets;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const flat = Object.fromEntries(
  Object.entries(presets as Record<string, Preset>).map(([name, p]) => [name, [...p.sky.flatMap(rgb), ...p.ridges.flatMap(([c, ...n]) => [...rgb(c), ...n]), ...p.lights.flatMap(([c, ...n]) => [...rgb(c), ...n])]]),
) as Record<PresetName, number[]>;
const COUNT = flat.dawn.length; // 6 for the sky, 7 a ridge, 9 a light

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision highp float;
uniform vec2 uRes,uMouse;uniform vec4 uQuiet[4];uniform float uDpr,uTime,uField,uAlign,uHover,G[${COUNT}];
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
vec3 land(vec2 p){
  float t=uTime*.05;
  p+=.1*(vec2(noise(p*1.7+t),noise(p*1.7+9.-t))-.5);
  vec3 c=mix(vec3(G[3],G[4],G[5]),vec3(G[0],G[1],G[2]),smoothstep(.45,1.05,p.y));
  float x=p.x-.5;
  for(int i=0;i<3;i++){
    float h=G[9+i*7]+G[10+i*7]*x+G[11+i*7]*x*x*4.+.05*(noise(vec2(p.x*2.2+float(i)*5.,t*1.6))-.5);
    c=mix(c,vec3(G[6+i*7],G[7+i*7],G[8+i*7]),1.-smoothstep(h-G[12+i*7],h+G[12+i*7],p.y));
  }
  for(int i=0;i<6;i++){
    vec2 d=p-vec2(G[30+i*9],G[31+i*9])-.03*vec2(sin(uTime*.13+float(i)*2.),cos(uTime*.11+float(i)*3.));
    float a=G[34+i*9],s=sin(a),k=cos(a);
    d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/vec2(G[32+i*9],G[33+i*9]);
    c=mix(c,vec3(G[27+i*9],G[28+i*9],G[29+i*9]),exp(-dot(d,d))*G[35+i*9]);
  }
  return c;
}
void main(){
  vec2 px=gl_FragCoord.xy,p=px/uRes,m=px-uMouse;
  float near=exp(-dot(m,m)/pow(170.*uDpr,2.))*uHover;
  p-=m/uRes*near*.32;
  vec3 c=land(p);
  if(uField>.0){
  float size=15.*uDpr;
  vec2 cell=floor(px/size),mid=(cell+.5)*size,to=uMouse-mid;
  float pull=exp(-dot(to,to)/pow(150.*uDpr,2.))*uHover,wave=smoothstep(.38,.78,noise(cell*.075+uTime*.09));
  vec2 stray=(vec2(hash(cell),hash(cell+71.))-.5)*size*.62*(1.-uAlign);
  float r=(.7+.35*wave+1.05*pull)*uDpr;
  float dot_=(1.-smoothstep(r-.5*uDpr,r+.5*uDpr,length(px-mid-stray)))*uField*(.2+.45*wave+.6*pull);
  for(int i=0;i<4;i++)dot_*=smoothstep(0.,34.*uDpr,length(max(max(uQuiet[i].xy-mid,mid-uQuiet[i].zw),0.)));
  c=mix(c,vec3(1.,.98,.95),clamp(dot_,0.,1.));
  }
  c+=(hash(px+fract(uTime)*61.)-.5)*.042;
  gl_FragColor=vec4(c,1.);
}`;

export type GroundParams = { from: PresetName; field: number; align: number };
type Options = Partial<GroundParams> & { onFrame?: (p: GroundParams, dt: number) => void };

/** Draws the living gradient into `host`. Returns null when WebGL is missing; CSS then shows a still gradient. */
export function createGround(host: HTMLElement, o: Options): (() => void) | null {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return null;
  let u: Record<string, WebGLUniformLocation | null> = {};
  /** Runs at the start, and again when the browser takes the GPU away and hands it back. */
  const setup = () => {
    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error("Gradient failed to start:", gl.getProgramInfoLog(prog)); return false; }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(corner); gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    u = Object.fromEntries(["uRes", "uMouse", "uDpr", "uTime", "uField", "uAlign", "uHover", "uQuiet", "G"].map((k) => [k, gl.getUniformLocation(prog, k)]));
    return true;
  };
  if (!setup()) return null;

  const p: GroundParams = { from: "dawn", field: 0, align: 1, ...o };
  // Listen on the whole section so text over the gradient does not block the cursor.
  const area = host.closest<HTMLElement>("section, footer") ?? host;
  /** Boxes around small text marked data-quiet, where no dots are drawn. */
  const quiet = new Float32Array(16).fill(-1e4);
  const values = new Float32Array(flat[p.from]);
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, on: 0, hover: 0 };
  let h = 1, dpr = 1;
  const stage = runStage(host, canvas, (w, height, ratio) => {
    // shortcut: drawn at up to 1.5x, because soft gradients hide the difference. Raise it if the dots look rough.
    dpr = Math.min(p.field ? 1.5 : 1, ratio); h = height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const box = host.getBoundingClientRect();
    [...area.querySelectorAll("[data-quiet]")].slice(0, 4).forEach((el, i) => {
      const r = el.getBoundingClientRect();
      quiet.set([r.left - box.left, box.bottom - r.bottom, r.right - box.left, box.bottom - r.top].map((n) => n * dpr), i * 4);
    });
  }, (time, dt) => {
    o.onFrame?.(p, dt);
    const k = Math.min(1, dt * 7);
    mouse.x += (mouse.tx - mouse.x) * k; mouse.y += (mouse.ty - mouse.y) * k;
    mouse.hover += (mouse.on - mouse.hover) * Math.min(1, dt * 3);
    gl.uniform1fv(u.G, values); gl.uniform4fv(u.uQuiet, quiet);
    gl.uniform2f(u.uRes, canvas.width, canvas.height);
    gl.uniform2f(u.uMouse, mouse.x * dpr, (h - mouse.y) * dpr);
    gl.uniform1f(u.uDpr, dpr); gl.uniform1f(u.uTime, time % 3600);
    gl.uniform1f(u.uField, p.field); gl.uniform1f(u.uAlign, p.align); gl.uniform1f(u.uHover, mouse.hover);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  });
  canvas.addEventListener("webglcontextlost", (e) => e.preventDefault());
  canvas.addEventListener("webglcontextrestored", () => { if (setup()) { gl.viewport(0, 0, canvas.width, canvas.height); stage.wake(); } });

  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = canvas.getBoundingClientRect();
    mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top;
    if (mouse.hover < 0.02) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
    mouse.on = 1;
  };
  const leave = () => { mouse.on = 0; };
  if (!prefersStill()) { area.addEventListener("pointermove", move); area.addEventListener("pointerleave", leave); }
  return () => {
    area.removeEventListener("pointermove", move); area.removeEventListener("pointerleave", leave);
    stage.stop();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
