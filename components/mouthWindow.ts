// Draws the "packed" intro clip (picture on top half, mouth mask on bottom half)
// onto a full-screen WebGL canvas: the clip sits centered (object-contain), the
// mask's black cuts a see-through hole where the mouth is, and everything
// outside the clip is black with adjustable opacity.

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision mediump float;
uniform sampler2D tex;
uniform vec2 size;      // canvas size in px
uniform vec4 rect;      // clip rect in px: x, y (from top), w, h
uniform float outside;  // extra opacity control for the black around the clip
uniform float texH;     // packed texture height in px
void main() {
  vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  vec2 uv = (px - rect.xy) / rect.zw;
  float half_ = 0.5 - 1.0 / texH;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) {
    // The black around the clip follows the mask's corner: solid while the
    // clip's own background is solid, gone on the exact frame the mouth
    // swallows the picture, so the cut to the site is seamless.
    float corner = texture2D(tex, vec2(0.02, 0.5 + 1.0 / texH + 0.02 * half_)).r;
    corner = clamp((corner - 0.04) / 0.9, 0.0, 1.0);
    gl_FragColor = vec4(0.0, 0.0, 0.0, outside * corner);
    return;
  }
  vec3 col = texture2D(tex, vec2(uv.x, uv.y * half_)).rgb;
  float a = texture2D(tex, vec2(uv.x, 0.5 + 1.0 / texH + uv.y * half_)).r;
  a = clamp((a - 0.04) / 0.9, 0.0, 1.0);
  gl_FragColor = vec4(col * a, a); // premultiplied
}`;

export type MouthWindow = {
  /** zoom: push-in around (cx, cy), a point of the clip in 0–1 coordinates. */
  draw: (outside: number, zoom?: number, cx?: number, cy?: number) => void;
  /** How much the clip must grow to cover the whole screen. */
  coverScale: () => number;
  resize: () => void;
  dispose: () => void;
};

export function createMouthWindow(canvas: HTMLCanvasElement, video: HTMLVideoElement, aspect: number): MouthWindow | null {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;

  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = sh(gl.VERTEX_SHADER, VERT);
  const fs = sh(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  // start fully black until the first frame arrives
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uSize = u("size"), uRect = u("rect"), uOutside = u("outside"), uTexH = u("texH");
  gl.uniform1f(uTexH, 2);

  let base = { x: 0, y: 0, w: 1, h: 1 }, cw = 1, ch = 1;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cw = Math.round(innerWidth * dpr);
    ch = Math.round(innerHeight * dpr);
    canvas.width = cw;
    canvas.height = ch;
    gl.viewport(0, 0, cw, ch);
    gl.uniform2f(uSize, cw, ch);
    // object-contain
    const rw = Math.min(cw, ch * aspect), rh = rw / aspect;
    base = { x: (cw - rw) / 2, y: (ch - rh) / 2, w: rw, h: rh };
  };
  resize();

  let hasFrame = false;
  const draw = (outside: number, zoom = 1, cx = 0.5, cy = 0.5) => {
    // grow the clip around its (cx, cy) point, which stays put on screen
    const px = base.x + cx * base.w, py = base.y + cy * base.h;
    const w = base.w * zoom, h = base.h * zoom;
    gl.uniform4f(uRect, px - cx * w, py - cy * h, w, h);
    if (video.readyState >= 2) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      if (!hasFrame) { hasFrame = true; gl.uniform1f(uTexH, video.videoHeight || 2); }
    }
    gl.uniform1f(uOutside, outside);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  // Free GPU objects but keep the context: React may mount the intro twice
  // (dev mode) and the second mount must get a working context back.
  const dispose = () => {
    gl.deleteTexture(tex);
    gl.deleteBuffer(buf);
    gl.deleteProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
  };
  const coverScale = () => Math.max(cw / base.w, ch / base.h);
  return { draw, coverScale, resize, dispose };
}
