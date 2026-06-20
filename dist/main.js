var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

// node_modules/.pnpm/blit-tech@file+..+engine-blit-tech/node_modules/blit-tech/dist/blit-tech.js
function ti(t) {
  return `Can't find the canvas on the page. Make sure your HTML has a <canvas id='${t}'> element.`;
}
var We = "Something went wrong starting the engine. Check the browser console (press F12) for details.";
var ii = "Your computer's graphics card couldn't start WebGPU. Try updating your browser, or check that hardware acceleration is enabled.";
var ri = "Couldn't connect to the graphics card. Try closing other tabs or restarting the browser.";
var si = "Couldn't start the stats overlay because the rendering backend isn't ready yet. Try initializing the engine before creating the overlay.";
function ni(t, e) {
  return `${t} must use whole-number pixel dimensions greater than 0 (got ${e}). Update configure() to return a positive integer width and height`;
}
function ai(t, e, i, r) {
  return `${t} is too large (got ${e}). Use a size no larger than ${i}x${r} in configure()`;
}
function oi(t, e, i) {
  return `${t} uses too many pixels (got ${e}). Use a size with ${i.toLocaleString("en-US")} total pixels or fewer`;
}
function li(t, e, i) {
  return `${t} is too large for this graphics card (got ${e}). Use a width and height of ${i} pixels or fewer`;
}
function hi(t, e) {
  return `This ${t} must use whole-number pixel dimensions greater than 0 (got ${e}). Check the image file or width and height values and try again`;
}
function ci(t, e, i, r) {
  return `This ${t} is too large (got ${e}). Use an image no larger than ${i}x${r} pixels on each side`;
}
function ui(t, e, i) {
  return `This ${t} uses too many pixels (got ${e}). Use an image with ${i.toLocaleString("en-US")} total pixels or fewer`;
}
function fi(t) {
  return `The indexed sprite size ${t} is too large to load safely. Use smaller width and height values`;
}
function di(t, e, i, r) {
  return `The pixel data has ${t} values, but a ${e}x${i} sheet needs exactly ${r}. Make sure indexedPixels has one entry per pixel`;
}
function qe(t, e) {
  return `This font file is too large to load safely (${t.toLocaleString("en-US")} bytes). Use a .btfont file of ${e.toLocaleString("en-US")} bytes or fewer, or move large textures to a separate PNG file`;
}
function pi() {
  return "Embedded font textures must use a PNG data URI (data:image/png;base64,...). Use a relative PNG path in the texture field, or re-export the font with --embed";
}
function mi(t, e) {
  return `The embedded font texture is too large (${t.toLocaleString("en-US")} characters of base64 data). Keep embedded textures under ${e.toLocaleString("en-US")} bytes, or save the atlas as a separate PNG file and reference it by path`;
}
function Ke(t, e) {
  return `This font defines too many glyphs (${t.toLocaleString("en-US")}). Use ${e.toLocaleString("en-US")} glyphs or fewer`;
}
function gi(t) {
  switch (t) {
    case "adv":
      return "advance width (adv)";
    case "h":
      return "height (h)";
    case "ox":
      return "horizontal offset (ox)";
    case "oy":
      return "vertical offset (oy)";
    case "w":
      return "width (w)";
    case "x":
      return "horizontal position (x)";
    case "y":
      return "vertical position (y)";
    default:
      return t;
  }
}
function xi(t) {
  return `The '${t}' glyph in this font file is invalid. Each glyph must be an object with x, y, w, h, ox, oy, and adv fields`;
}
function yi(t, e, i) {
  return `The '${t}' glyph has an invalid ${gi(e)} (got ${i}). Use a whole number for every glyph metric in the .btfont file`;
}
function vi(t) {
  return `The '${t}' glyph has a negative position in the texture atlas. Use 0 or greater for x and y in the .btfont file`;
}
function wi(t) {
  return `The '${t}' glyph has a negative width or height. Use 0 or greater for w and h in the .btfont file`;
}
function bi(t) {
  return `The '${t}' glyph has a negative advance width. Use 0 or greater for adv in the .btfont file`;
}
function Ti(t, e, i, r, s) {
  return `The '${t}' glyph is too large (${e}x${i}). Use a glyph size no larger than ${r}x${s} pixels`;
}
function Si(t, e, i, r, s, n, a) {
  return `The '${t}' glyph rectangle (${e}, ${i}, ${r}x${s}) is outside the ${n}x${a} font texture. Move the glyph inside the atlas image`;
}
function Pi(t) {
  return `The '${t}' glyph covers too many pixels to render safely. Use a smaller glyph rectangle`;
}
function k() {
  return "No palette set yet. Call BT.paletteSet(somePalette) before drawing or running palette effects.";
}
function yt(t) {
  return `The color number must be a whole number that's 0 or higher (got ${t}).`;
}
function vt(t, e) {
  return `The color number ${t} is too big for this palette. The palette has ${e} colors, so use a number from 0 to ${e - 1}.`;
}
function Bi(t) {
  return `HUD preset slots start from 1 (slot 0 is always transparent). Got ${t}.`;
}
function Ei(t, e, i) {
  return `HUD preset needs ${e} slots starting at ${t}, but this palette only has ${i} entries (max slot: ${i - 1}).`;
}
function je(t, e, i, r) {
  return `The pixel at (${t}, ${e}) in ${i} has the color ${r}, but that color isn't in your palette. Either add ${r} to the palette, or change that pixel in the image.`;
}
function Ci() {
  return "This sprite sheet hasn't been prepared yet. Use SpriteSheet.loadIndexed(...) for one-step setup, or call sheet.indexize(palette) after BT.paletteSet.";
}
var Ue = 8192;
var wt = 4096 * 4096;
var L = {
  maxWidth: Ue,
  maxHeight: Ue,
  maxPixels: wt
};
var ze = class extends Error {
  constructor(t) {
    super(t), this.name = "RenderDimensionLimitError";
  }
};
function te(t) {
  return t === void 0 ? "missing" : t === null ? "null" : `${t.x}x${t.y}`;
}
function de(t, e) {
  const i = e?.x, r = e?.y;
  return typeof i != "number" || typeof r != "number" || !Number.isFinite(i) || !Number.isFinite(r) || !Number.isInteger(i) || !Number.isInteger(r) || i <= 0 || r <= 0 ? ni(t, te(e)) : i > L.maxWidth || r > L.maxHeight ? ai(t, te(e), L.maxWidth, L.maxHeight) : i * r > L.maxPixels ? oi(t, te(e), L.maxPixels) : null;
}
function Ii(t) {
  const e = de("displaySize", t.displaySize);
  if (e) return e;
  if (t.drawingBufferSize !== void 0) {
    const i = de("drawingBufferSize", t.drawingBufferSize);
    if (i) return i;
  }
  if (t.maxCanvasSize !== void 0) {
    const i = de("maxCanvasSize", t.maxCanvasSize);
    if (i) return i;
  }
  return null;
}
function J(t, e, i) {
  return i === void 0 || !Number.isFinite(i) || i <= 0 || !Number.isInteger(i) ? null : e.x > i || e.y > i ? li(t, te(e), i) : null;
}
var Ze = Ue;
var bt = wt;
var I = {
  maxWidth: Ze,
  maxHeight: Ze,
  maxPixels: bt
};
var Je = 1048576;
var Oi = 524288;
var Qe = 8192;
var Tt = bt;
var D = class extends Error {
  constructor(t) {
    super(t), this.name = "AssetLimitError";
  }
};
function ie(t, e) {
  return `${t}x${e}`;
}
function Fi(t, e) {
  if (!oe(t) || !oe(e) || t > I.maxWidth || e > I.maxHeight) return null;
  const i = t * e;
  return !Number.isSafeInteger(i) || i > I.maxPixels ? null : i;
}
function oe(t) {
  return typeof t == "number" && Number.isFinite(t) && Number.isInteger(t) && t > 0;
}
function Mi(t) {
  return typeof t == "number" && Number.isFinite(t) && Number.isInteger(t);
}
function St(t, e, i) {
  if (!oe(e) || !oe(i)) return hi(t, ie(e, i));
  if (e > I.maxWidth || i > I.maxHeight) return ci(t, ie(e, i), I.maxWidth, I.maxHeight);
  const r = e * i;
  return !Number.isSafeInteger(r) || r > I.maxPixels ? ui(t, ie(e, i), I.maxPixels) : null;
}
function re(t, e, i) {
  const r = St(t, e, i);
  if (r) throw new D(r);
}
function Z(t, e) {
  re(t, e.width, e.height);
}
function Ri(t, e, i) {
  const r = St("indexed sprite sheet", t, e);
  if (r) return r;
  const s = Fi(t, e);
  return s === null ? fi(ie(t, e)) : i !== void 0 && i !== s ? di(i, t, e, s) : null;
}
function Ai(t, e, i) {
  const r = Ri(t, e, i);
  if (r) throw new D(r);
}
function Ui(t) {
  return !Number.isFinite(t) || t < 0 || !Number.isInteger(t) || t > 1048576 ? qe(t, Je) : null;
}
function zi(t) {
  return !Number.isFinite(t) || t < 0 || !Number.isInteger(t) || t > 8192 ? Ke(t, Qe) : null;
}
function Gi(t) {
  const e = t.toLowerCase();
  if (!e.startsWith("data:")) return null;
  if (!e.startsWith("data:image/png;base64,")) return pi();
  const i = t.length - 22;
  return i > 524288 ? mi(i, Oi) : null;
}
function _i(t, e) {
  const i = [
    ["x", t.x],
    ["y", t.y],
    ["w", t.w],
    ["h", t.h],
    ["ox", t.ox],
    ["oy", t.oy],
    ["adv", t.adv]
  ];
  for (const [r, s] of i) if (!Mi(s)) return yi(e, r, s);
  return t.x < 0 || t.y < 0 ? vi(e) : t.w < 0 || t.h < 0 ? wi(e) : t.adv < 0 ? bi(e) : null;
}
function Di(t, e) {
  const i = _i(t, e);
  if (i) return i;
  if (t.w > I.maxWidth || t.h > I.maxHeight) return Ti(e, t.w, t.h, I.maxWidth, I.maxHeight);
  const r = t.w * t.h;
  return t.w > 0 && t.h > 0 && (!Number.isSafeInteger(r) || r > Tt) ? Pi(e) : null;
}
function ki(t, e, i, r) {
  return t.x + t.w > e || t.y + t.h > i ? Si(r, t.x, t.y, t.w, t.h, e, i) : null;
}
function Ni(t, e, i) {
  if (!Number.isFinite(t.x) || !Number.isFinite(t.y) || !Number.isFinite(t.width) || !Number.isFinite(t.height) || !Number.isInteger(t.x) || !Number.isInteger(t.y) || !Number.isInteger(t.width) || !Number.isInteger(t.height) || t.width <= 0 || t.height <= 0) return null;
  const r = Math.max(0, t.x), s = Math.max(0, t.y), n = Math.min(e, t.x + t.width), a = Math.min(i, t.y + t.height), o = n - r, l = a - s;
  if (o <= 0 || l <= 0) return null;
  const h = o * l;
  return !Number.isSafeInteger(h) || h > Tt ? null : {
    x: r,
    y: s,
    width: o,
    height: l
  };
}
var q = /* @__PURE__ */ new Map();
var V = /* @__PURE__ */ new Map();
function Li(t) {
  const e = t.toLowerCase();
  return e.startsWith("//") || e.includes("://") || e.startsWith("data:") || e.startsWith("blob:");
}
function Vi(t) {
  const e = [];
  !Li(t) && !t.startsWith("/") && !t.startsWith("./") && e.push(`Did you mean '/images/${t}' or './images/${t}'?`);
  const i = t.indexOf("?"), r = t.indexOf("#");
  let s = t;
  const n = i === -1 ? r : r === -1 ? i : Math.min(i, r);
  n !== -1 && (s = t.slice(0, n));
  const a = s.lastIndexOf("/"), o = a >= 0 ? s.slice(a + 1) : s, l = o.lastIndexOf("."), h = l >= 0 ? o.slice(l).toLowerCase() : "";
  return h === ".btfont" ? e.push("This looks like a font file. For images, use a file that ends with '.png'.") : h !== "" && !(/* @__PURE__ */ new Set([
    ".png",
    ".jpg",
    ".jpeg",
    ".gif",
    ".webp",
    ".bmp"
  ])).has(h) && e.push(`The extension '${h}' does not look like an image file. Did you mean '.png'?`), e.length > 0 ? ` ${e.join(" ")}` : "";
}
var et = class Pt {
  static async loadImage(e) {
    const i = q.get(e);
    if (i) return i;
    const r = V.get(e);
    if (r) return r;
    const s = new Promise((n, a) => {
      const o = new Image();
      o.onload = () => {
        try {
          Z("image", o);
        } catch (l) {
          V.delete(e), a(l);
          return;
        }
        q.set(e, o), V.delete(e), n(o);
      }, o.onerror = () => {
        V.delete(e), a(/* @__PURE__ */ new Error(`Can't find the image '${e}'. Make sure it's in your project folder and the path is correct. Check for typos, wrong letter casing, or a missing file extension.` + Vi(e)));
      }, o.src = e;
    });
    return V.set(e, s), s;
  }
  static async loadImages(e) {
    return Promise.all(e.map((i) => Pt.loadImage(i)));
  }
  static isLoaded(e) {
    return q.has(e);
  }
  static getImage(e) {
    return q.get(e) ?? null;
  }
  static clear() {
    q.clear(), V.clear();
  }
};
var _a;
var g = (_a = class {
  constructor(e = 0, i = 0) {
    this.x = e, this.y = i, this.x = e | 0, this.y = i | 0;
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e | 0;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e | 0;
  }
  static zero() {
    return _a._zero;
  }
  static one() {
    return _a._one;
  }
  static up() {
    return _a._up;
  }
  static down() {
    return _a._down;
  }
  static left() {
    return _a._left;
  }
  static right() {
    return _a._right;
  }
  static fromXYUnchecked(e, i) {
    const r = Object.create(_a.prototype);
    return r.x = e, r.y = i, r;
  }
  static fromFloat(e, i) {
    return new _a(e | 0, i | 0);
  }
  static distance(e, i) {
    const r = i.x - e.x, s = i.y - e.y;
    return Math.sqrt(r * r + s * s);
  }
  static sqrDistance(e, i) {
    const r = i.x - e.x, s = i.y - e.y;
    return r * r + s * s;
  }
  static dotProduct(e, i) {
    return e.x * i.x + e.y * i.y;
  }
  static lerp(e, i, r) {
    const s = Math.max(0, Math.min(1, r));
    return new _a(e.x + (i.x - e.x) * s, e.y + (i.y - e.y) * s);
  }
  static lerpTo(e, i, r, s) {
    const n = Math.max(0, Math.min(1, r));
    return s.x = e.x + (i.x - e.x) * n | 0, s.y = e.y + (i.y - e.y) * n | 0, s;
  }
  add(e) {
    return _a.fromXYUnchecked(this.x + e.x, this.y + e.y);
  }
  addXY(e, i) {
    return _a.fromXYUnchecked(this.x + (e | 0), this.y + (i | 0));
  }
  sub(e) {
    return _a.fromXYUnchecked(this.x - e.x, this.y - e.y);
  }
  subXY(e, i) {
    return _a.fromXYUnchecked(this.x - (e | 0), this.y - (i | 0));
  }
  mul(e) {
    return new _a(this.x * e, this.y * e);
  }
  mulVec(e) {
    return _a.fromXYUnchecked(this.x * e.x, this.y * e.y);
  }
  div(e) {
    if (e === 0) throw new Error("Can't divide by zero. Use a non-zero number for Vector2i.div.");
    return new _a(this.x / e | 0, this.y / e | 0);
  }
  negate() {
    return _a.fromXYUnchecked(-this.x, -this.y);
  }
  abs() {
    return _a.fromXYUnchecked(Math.abs(this.x), Math.abs(this.y));
  }
  min(e) {
    return _a.fromXYUnchecked(Math.min(this.x, e.x), Math.min(this.y, e.y));
  }
  max(e) {
    return _a.fromXYUnchecked(Math.max(this.x, e.x), Math.max(this.y, e.y));
  }
  clamp(e, i) {
    const r = e | 0, s = i | 0;
    return _a.fromXYUnchecked(Math.max(r, Math.min(s, this.x)), Math.max(r, Math.min(s, this.y)));
  }
  clampVec(e, i) {
    return _a.fromXYUnchecked(Math.max(e.x, Math.min(i.x, this.x)), Math.max(e.y, Math.min(i.y, this.y)));
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  perpendicular() {
    return _a.fromXYUnchecked(-this.y, this.x);
  }
  perpendicularCW() {
    return _a.fromXYUnchecked(this.y, -this.x);
  }
  addTo(e, i) {
    return i.x = this.x + e.x, i.y = this.y + e.y, i;
  }
  subTo(e, i) {
    return i.x = this.x - e.x, i.y = this.y - e.y, i;
  }
  mulTo(e, i) {
    return i.x = this.x * e | 0, i.y = this.y * e | 0, i;
  }
  divTo(e, i) {
    if (e === 0) throw new Error("Can't divide by zero. Use a non-zero number for Vector2i.divTo.");
    return i.x = this.x / e | 0, i.y = this.y / e | 0, i;
  }
  cloneTo(e) {
    return e.x = this.x, e.y = this.y, e;
  }
  negateTo(e) {
    return e.x = -this.x, e.y = -this.y, e;
  }
  absTo(e) {
    return e.x = Math.abs(this.x), e.y = Math.abs(this.y), e;
  }
  minTo(e, i) {
    return i.x = Math.min(this.x, e.x), i.y = Math.min(this.y, e.y), i;
  }
  maxTo(e, i) {
    return i.x = Math.max(this.x, e.x), i.y = Math.max(this.y, e.y), i;
  }
  clampTo(e, i, r) {
    const s = e | 0, n = i | 0;
    return r.x = Math.max(s, Math.min(n, this.x)), r.y = Math.max(s, Math.min(n, this.y)), r;
  }
  addInPlace(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  addXYInPlace(e, i) {
    return this.x += e | 0, this.y += i | 0, this;
  }
  subInPlace(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subXYInPlace(e, i) {
    return this.x -= e | 0, this.y -= i | 0, this;
  }
  mulInPlace(e) {
    return this.x = this.x * e | 0, this.y = this.y * e | 0, this;
  }
  mulVecInPlace(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  divInPlace(e) {
    if (e === 0) throw new Error("Can't divide by zero. Use a non-zero number for Vector2i.divInPlace.");
    return this.x = this.x / e | 0, this.y = this.y / e | 0, this;
  }
  negateInPlace() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  absInPlace() {
    return this.x = Math.abs(this.x), this.y = Math.abs(this.y), this;
  }
  minInPlace(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  maxInPlace(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clampInPlace(e, i) {
    const r = e | 0, s = i | 0;
    return this.x = Math.max(r, Math.min(s, this.x)), this.y = Math.max(r, Math.min(s, this.y)), this;
  }
  clampVecInPlace(e, i) {
    return this.x = Math.max(e.x, Math.min(i.x, this.x)), this.y = Math.max(e.y, Math.min(i.y, this.y)), this;
  }
  set(e, i) {
    return this.x = e | 0, this.y = i | 0, this;
  }
  copyFrom(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  magnitude() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  sqrMagnitude() {
    return this.x * this.x + this.y * this.y;
  }
  distanceTo(e) {
    const i = e.x - this.x, r = e.y - this.y;
    return Math.sqrt(i * i + r * r);
  }
  distanceToXY(e, i) {
    const r = (e | 0) - this.x, s = (i | 0) - this.y;
    return Math.sqrt(r * r + s * s);
  }
  sqrDistanceTo(e) {
    const i = e.x - this.x, r = e.y - this.y;
    return i * i + r * r;
  }
  sqrDistanceToXY(e, i) {
    const r = (e | 0) - this.x, s = (i | 0) - this.y;
    return r * r + s * s;
  }
  manhattanDistanceTo(e) {
    return Math.abs(e.x - this.x) + Math.abs(e.y - this.y);
  }
  manhattanDistanceToXY(e, i) {
    return Math.abs((e | 0) - this.x) + Math.abs((i | 0) - this.y);
  }
  chebyshevDistanceTo(e) {
    return Math.max(Math.abs(e.x - this.x), Math.abs(e.y - this.y));
  }
  chebyshevDistanceToXY(e, i) {
    return Math.max(Math.abs((e | 0) - this.x), Math.abs((i | 0) - this.y));
  }
  normalized() {
    const e = this.x * this.x + this.y * this.y;
    if (e === 0) return _a.zero();
    const i = Math.sqrt(e);
    return new _a(Math.round(this.x / i), Math.round(this.y / i));
  }
  equals(e) {
    return this.x === e.x && this.y === e.y;
  }
  equalsXY(e, i) {
    return this.x === (e | 0) && this.y === (i | 0);
  }
  isZero() {
    return this.x === 0 && this.y === 0;
  }
  clone() {
    return _a.fromXYUnchecked(this.x, this.y);
  }
  toString() {
    return `(${this.x}, ${this.y})`;
  }
}, __publicField(_a, "_zero", Object.freeze(_a.fromXYUnchecked(0, 0))), __publicField(_a, "_one", Object.freeze(_a.fromXYUnchecked(1, 1))), __publicField(_a, "_up", Object.freeze(_a.fromXYUnchecked(0, -1))), __publicField(_a, "_down", Object.freeze(_a.fromXYUnchecked(0, 1))), __publicField(_a, "_left", Object.freeze(_a.fromXYUnchecked(-1, 0))), __publicField(_a, "_right", Object.freeze(_a.fromXYUnchecked(1, 0))), _a);
var _a2;
var P = (_a2 = class {
  constructor(e = 0, i = 0, r = 0, s = 0) {
    this.x = e, this.y = i, this.width = r, this.height = s, this.x = e | 0, this.y = i | 0, this.width = r | 0, this.height = s | 0;
  }
  get right() {
    return this.x + this.width;
  }
  get bottom() {
    return this.y + this.height;
  }
  get centerX() {
    return this.x + this.width / 2 | 0;
  }
  get centerY() {
    return this.y + this.height / 2 | 0;
  }
  get min() {
    return g.fromXYUnchecked(this.x, this.y);
  }
  get max() {
    return g.fromXYUnchecked(this.x + this.width, this.y + this.height);
  }
  get center() {
    return g.fromXYUnchecked(this.x + this.width / 2 | 0, this.y + this.height / 2 | 0);
  }
  get position() {
    return g.fromXYUnchecked(this.x, this.y);
  }
  set position(e) {
    this.x = e.x | 0, this.y = e.y | 0;
  }
  get size() {
    return g.fromXYUnchecked(this.width, this.height);
  }
  set size(e) {
    this.width = e.x | 0, this.height = e.y | 0;
  }
  static zero() {
    return _a2._zero;
  }
  static fromMinMax(e, i) {
    return _a2.fromValuesUnchecked(e.x, e.y, i.x - e.x, i.y - e.y);
  }
  static fromMinMaxXY(e, i, r, s) {
    const n = e | 0, a = i | 0;
    return _a2.fromValuesUnchecked(n, a, (r | 0) - n, (s | 0) - a);
  }
  static fromCenterSize(e, i) {
    const r = i.x / 2 | 0, s = i.y / 2 | 0;
    return _a2.fromValuesUnchecked(e.x - r, e.y - s, i.x, i.y);
  }
  static fromCenterSizeXY(e, i, r, s) {
    const n = r | 0, a = s | 0, o = n / 2 | 0, l = a / 2 | 0;
    return _a2.fromValuesUnchecked((e | 0) - o, (i | 0) - l, n, a);
  }
  static fromValuesUnchecked(e, i, r, s) {
    const n = Object.create(_a2.prototype);
    return n.x = e, n.y = i, n.width = r, n.height = s, n;
  }
  minTo(e) {
    return e.x = this.x, e.y = this.y, e;
  }
  maxTo(e) {
    return e.x = this.x + this.width, e.y = this.y + this.height, e;
  }
  centerTo(e) {
    return e.x = this.x + this.width / 2 | 0, e.y = this.y + this.height / 2 | 0, e;
  }
  positionTo(e) {
    return e.x = this.x, e.y = this.y, e;
  }
  sizeTo(e) {
    return e.x = this.width, e.y = this.height, e;
  }
  contains(e) {
    return e.x >= this.x && e.x < this.x + this.width && e.y >= this.y && e.y < this.y + this.height;
  }
  containsXY(e, i) {
    return e >= this.x && e < this.x + this.width && i >= this.y && i < this.y + this.height;
  }
  intersects(e) {
    return !(e.x >= this.x + this.width || e.x + e.width <= this.x || e.y >= this.y + this.height || e.y + e.height <= this.y);
  }
  intersection(e) {
    if (!this.intersects(e)) return null;
    const i = Math.max(this.x, e.x), r = Math.max(this.y, e.y), s = Math.min(this.x + this.width, e.x + e.width), n = Math.min(this.y + this.height, e.y + e.height);
    return _a2.fromValuesUnchecked(i, r, s - i, n - r);
  }
  intersectionTo(e, i) {
    if (!this.intersects(e)) return false;
    const r = Math.max(this.x, e.x), s = Math.max(this.y, e.y);
    return i.x = r, i.y = s, i.width = Math.min(this.x + this.width, e.x + e.width) - r, i.height = Math.min(this.y + this.height, e.y + e.height) - s, true;
  }
  intersectionDepth(e) {
    const i = this.x + this.width / 2 | 0, r = e.x + e.width / 2 | 0, s = this.y + this.height / 2 | 0, n = e.y + e.height / 2 | 0, a = i < r ? this.x + this.width - e.x : e.x + e.width - this.x, o = s < n ? this.y + this.height - e.y : e.y + e.height - this.y;
    return g.fromXYUnchecked(a, o);
  }
  intersectionDepthTo(e, i) {
    const r = this.x + this.width / 2 | 0, s = e.x + e.width / 2 | 0, n = this.y + this.height / 2 | 0, a = e.y + e.height / 2 | 0;
    return i.x = r < s ? this.x + this.width - e.x : e.x + e.width - this.x, i.y = n < a ? this.y + this.height - e.y : e.y + e.height - this.y, i;
  }
  equals(e) {
    return this.x === e.x && this.y === e.y && this.width === e.width && this.height === e.height;
  }
  clone() {
    return _a2.fromValuesUnchecked(this.x, this.y, this.width, this.height);
  }
  cloneTo(e) {
    return e.x = this.x, e.y = this.y, e.width = this.width, e.height = this.height, e;
  }
  toString() {
    return `Rect2i(${this.x}, ${this.y}, ${this.width}, ${this.height})`;
  }
  set(e, i, r, s) {
    return this.x = e | 0, this.y = i | 0, this.width = r | 0, this.height = s | 0, this;
  }
  setPosition(e, i) {
    return this.x = e | 0, this.y = i | 0, this;
  }
  setSize(e, i) {
    return this.width = e | 0, this.height = i | 0, this;
  }
  copyFrom(e) {
    return this.x = e.x, this.y = e.y, this.width = e.width, this.height = e.height, this;
  }
  translate(e, i) {
    return this.x += e | 0, this.y += i | 0, this;
  }
  expand(e) {
    const i = e | 0;
    return this.x -= i, this.y -= i, this.width += i * 2, this.height += i * 2, this;
  }
  expandXY(e, i) {
    const r = e | 0, s = i | 0;
    return this.x -= r, this.y -= s, this.width += r * 2, this.height += s * 2, this;
  }
}, __publicField(_a2, "_zero", Object.freeze(_a2.fromValuesUnchecked(0, 0, 0, 0))), _a2);
function $i(t) {
  t.fill(0);
}
function Bt(t, e) {
  !Number.isInteger(e) || e <= 0 || e >= t.length || (t[e] = 1);
}
var b = 1 / 255;
var K = new Array(256);
var Hi = /^[0-9A-Fa-f]+$/;
for (let t = 0; t < 256; t++) K[t] = t.toString(16).padStart(2, "0");
var _a3;
var E = (_a3 = class {
  constructor(e = 255, i = 255, r = 255, s = 255) {
    __publicField(this, "r");
    __publicField(this, "g");
    __publicField(this, "b");
    __publicField(this, "a");
    this.r = C(e), this.g = C(i), this.b = C(r), this.a = C(s);
  }
  static get white() {
    return _a3._white;
  }
  static get black() {
    return _a3._black;
  }
  static get transparent() {
    return _a3._transparent;
  }
  static get red() {
    return _a3._red;
  }
  static get green() {
    return _a3._green;
  }
  static get blue() {
    return _a3._blue;
  }
  static get yellow() {
    return _a3._yellow;
  }
  static get cyan() {
    return _a3._cyan;
  }
  static get magenta() {
    return _a3._magenta;
  }
  static gray(e) {
    return new _a3(e, e, e, 255);
  }
  static lerp(e, i, r) {
    return e.lerp(i, r);
  }
  static registerColor(e, i) {
    const r = _a3.normalizeColorName(e);
    if (_a3.namedColors.has(r)) throw new Error(`Named color '${r}' is already registered.`);
    _a3.namedColors.set(r, _a3.freezeSingleton(i));
  }
  static updateColor(e, i) {
    const r = _a3.normalizeColorName(e), s = _a3.namedColors.get(r);
    if (s === void 0) throw new Error(`Named color '${r}' is not registered.`);
    const n = _a3.freezeSingleton(i);
    for (const [a, o] of _a3.namedColors) o === s && _a3.namedColors.set(a, n);
  }
  static unregisterColor(e) {
    const i = _a3.normalizeColorName(e), r = _a3.namedColors.get(i);
    if (r === void 0) throw new Error(`Named color '${i}' is not registered.`);
    const s = [];
    for (const [n, a] of _a3.namedColors) a === r && s.push(n);
    for (const n of s) _a3.namedColors.delete(n);
  }
  static resolveNamedColor(e) {
    const i = _a3.normalizeColorName(e);
    return _a3.namedColors.get(i);
  }
  static fromRGBAUnchecked(e, i, r, s) {
    const n = Object.create(_a3.prototype);
    return n.r = e, n.g = i, n.b = r, n.a = s, n;
  }
  static fromUint32(e) {
    return _a3.fromRGBAUnchecked(e & 255, e >>> 8 & 255, e >>> 16 & 255, e >>> 24 & 255);
  }
  static fromHex(e) {
    const i = e.charCodeAt(0) === 35 ? 1 : 0, r = e.length - i;
    let s, n, a, o = 255;
    if (r === 6 || r === 8) {
      const l = Q(e, i, 6);
      s = l >> 16 & 255, n = l >> 8 & 255, a = l & 255, r === 8 && (o = Q(e, i + 6, 2));
    } else if (r === 3 || r === 4) {
      const l = Q(e, i, 3);
      s = (l >> 8 & 15) * 17, n = (l >> 4 & 15) * 17, a = (l & 15) * 17, r === 4 && (o = Q(e, i + 3, 1) * 17);
    } else Et(e);
    return _a3.fromRGBAUnchecked(s, n, a, o);
  }
  static fromFloat(e, i, r, s = 1) {
    return new _a3(e * 255, i * 255, r * 255, s * 255);
  }
  static fromHSL(e, i, r, s = 255) {
    const n = e / 360, a = i / 100, o = r / 100;
    let l, h, c;
    if (a === 0) l = h = c = o;
    else {
      const u = (x, v, B) => {
        let S = B;
        return S < 0 && (S += 1), S > 1 && (S -= 1), S < 0.16666666666666666 ? x + (v - x) * 6 * S : S < 0.5 ? v : S < 0.6666666666666666 ? x + (v - x) * (0.6666666666666666 - S) * 6 : x;
      }, d = o < 0.5 ? o * (1 + a) : o + a - o * a, m = 2 * o - d;
      l = u(m, d, n + 1 / 3), h = u(m, d, n), c = u(m, d, n - 1 / 3);
    }
    return new _a3(Math.floor(l * 255), Math.floor(h * 255), Math.floor(c * 255), s);
  }
  toFloat32Array() {
    return new Float32Array([
      this.r * b,
      this.g * b,
      this.b * b,
      this.a * b
    ]);
  }
  writeToFloat32Array(e, i = 0) {
    const r = i | 0;
    e[r] = this.r * b, e[r + 1] = this.g * b, e[r + 2] = this.b * b, e[r + 3] = this.a * b;
  }
  toFloatRGBA() {
    return {
      r: this.r * b,
      g: this.g * b,
      b: this.b * b,
      a: this.a * b
    };
  }
  toUint32() {
    return this.a << 24 | this.b << 16 | this.g << 8 | this.r;
  }
  toHex() {
    return `#${K[this.r]}${K[this.g]}${K[this.b]}${K[this.a]}`;
  }
  toCSS() {
    return `rgba(${this.r}, ${this.g}, ${this.b}, ${(this.a * b).toFixed(3)})`;
  }
  toString() {
    return `Color32(${this.r}, ${this.g}, ${this.b}, ${this.a})`;
  }
  equals(e) {
    return e != null && this.r === e.r && this.g === e.g && this.b === e.b && this.a === e.a;
  }
  clone() {
    return _a3.fromRGBAUnchecked(this.r, this.g, this.b, this.a);
  }
  withAlpha(e) {
    return _a3.fromRGBAUnchecked(this.r, this.g, this.b, C(e));
  }
  withRGB(e, i, r) {
    return new _a3(e, i, r, this.a);
  }
  invert() {
    return _a3.fromRGBAUnchecked(255 - this.r, 255 - this.g, 255 - this.b, this.a);
  }
  lerp(e, i) {
    const r = i < 0 ? 0 : i > 1 ? 1 : i, s = 1 - r;
    return _a3.fromRGBAUnchecked(this.r * s + e.r * r | 0, this.g * s + e.g * r | 0, this.b * s + e.b * r | 0, this.a * s + e.a * r | 0);
  }
  lerpInPlace(e, i) {
    const r = i < 0 ? 0 : i > 1 ? 1 : i, s = 1 - r;
    return this.r = this.r * s + e.r * r | 0, this.g = this.g * s + e.g * r | 0, this.b = this.b * s + e.b * r | 0, this.a = this.a * s + e.a * r | 0, this;
  }
  multiply(e) {
    return _a3.fromRGBAUnchecked(this.r * e.r * b | 0, this.g * e.g * b | 0, this.b * e.b * b | 0, this.a * e.a * b | 0);
  }
  multiplyInPlace(e) {
    return this.r = this.r * e.r * b | 0, this.g = this.g * e.g * b | 0, this.b = this.b * e.b * b | 0, this.a = this.a * e.a * b | 0, this;
  }
  add(e) {
    return new _a3(this.r + e.r, this.g + e.g, this.b + e.b, this.a + e.a);
  }
  addInPlace(e) {
    return this.r = C(this.r + e.r), this.g = C(this.g + e.g), this.b = C(this.b + e.b), this.a = C(this.a + e.a), this;
  }
  premultiplyAlpha() {
    const e = this.a * b;
    return _a3.fromRGBAUnchecked(this.r * e | 0, this.g * e | 0, this.b * e | 0, this.a);
  }
  setRGBA(e, i, r, s) {
    return this.r = C(e), this.g = C(i), this.b = C(r), this.a = C(s), this;
  }
  setRGBAUnchecked(e, i, r, s) {
    return this.r = e, this.g = i, this.b = r, this.a = s, this;
  }
  copyFrom(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this.a = e.a, this;
  }
  get luminance() {
    return this.r * 0.299 + this.g * 0.587 + this.b * 0.114;
  }
  static createNamedColorMap() {
    const e = /* @__PURE__ */ new Map(), i = (s, n, a, o, l = 255) => {
      e.set(s, Object.freeze(_a3.fromRGBAUnchecked(n, a, o, l)));
    }, r = (s, n) => {
      const a = e.get(n);
      if (a === void 0) throw new Error(`Named color alias target '${n}' is not registered.`);
      e.set(s, a);
    };
    return i("black", 0, 0, 0), i("white", 255, 255, 255), i("red", 255, 0, 0), i("green", 0, 255, 0), i("blue", 0, 0, 255), i("yellow", 255, 255, 0), i("cyan", 0, 255, 255), i("magenta", 255, 0, 255), i("gray", 128, 128, 128), r("grey", "gray"), i("orange", 255, 165, 0), i("pink", 255, 192, 203), i("purple", 128, 0, 128), i("brown", 165, 42, 42), i("lime", 0, 255, 0), i("navy", 0, 0, 128), i("teal", 0, 128, 128), i("maroon", 128, 0, 0), i("olive", 128, 128, 0), i("coral", 255, 127, 80), i("gold", 255, 215, 0), i("silver", 192, 192, 192), i("indigo", 75, 0, 130), i("violet", 238, 130, 238), i("turquoise", 64, 224, 208), i("salmon", 250, 128, 114), i("khaki", 240, 230, 140), i("plum", 221, 160, 221), i("crimson", 220, 20, 60), i("tomato", 255, 99, 71), i("cornflowerblue", 100, 149, 237), e;
  }
  static normalizeColorName(e) {
    const i = e.trim().toLowerCase();
    if (i.length === 0) throw new Error("Color name cannot be empty.");
    return i;
  }
  static freezeSingleton(e) {
    return Object.freeze(_a3.fromRGBAUnchecked(e.r, e.g, e.b, e.a));
  }
}, __publicField(_a3, "_white", Object.freeze(_a3.fromRGBAUnchecked(255, 255, 255, 255))), __publicField(_a3, "_black", Object.freeze(_a3.fromRGBAUnchecked(0, 0, 0, 255))), __publicField(_a3, "_transparent", Object.freeze(_a3.fromRGBAUnchecked(0, 0, 0, 0))), __publicField(_a3, "_red", Object.freeze(_a3.fromRGBAUnchecked(255, 0, 0, 255))), __publicField(_a3, "_green", Object.freeze(_a3.fromRGBAUnchecked(0, 255, 0, 255))), __publicField(_a3, "_blue", Object.freeze(_a3.fromRGBAUnchecked(0, 0, 255, 255))), __publicField(_a3, "_yellow", Object.freeze(_a3.fromRGBAUnchecked(255, 255, 0, 255))), __publicField(_a3, "_cyan", Object.freeze(_a3.fromRGBAUnchecked(0, 255, 255, 255))), __publicField(_a3, "_magenta", Object.freeze(_a3.fromRGBAUnchecked(255, 0, 255, 255))), __publicField(_a3, "namedColors", _a3.createNamedColorMap()), _a3);
function C(t) {
  return t < 0 ? 0 : t > 255 ? 255 : t | 0;
}
function Et(t) {
  throw new Error(`The color '${t}' isn't a valid hex color. Use a format like '#FF0000' (red), '#00FF00' (green), or '#0000FF' (blue). You can also use short form like '#F00'.`);
}
function Q(t, e, i) {
  const r = t.substring(e, e + i);
  return (r.length !== i || !Hi.test(r)) && Et(t), parseInt(r, 16);
}
var Yi = new Uint8Array(256);
var Ct = class j {
  constructor(e, i) {
    __publicField(this, "size");
    __publicField(this, "image");
    __publicField(this, "imageBitmap", null);
    __publicField(this, "texture", null);
    __publicField(this, "rgbaPixels", null);
    __publicField(this, "indexedPixels", null);
    if (this.image = e, e)
      Z("sprite sheet", e), this.size = new g(e.width, e.height);
    else if (i)
      re("sprite sheet", i.x, i.y), this.size = i;
    else throw new Error("Either an image or explicit size must be provided.");
  }
  static async load(e) {
    const i = await et.loadImage(e), r = new j(i);
    try {
      r.imageBitmap = await createImageBitmap(i, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
    } catch (s) {
      console.warn(`[SpriteSheet] ImageBitmap creation failed for ${e}, using HTMLImageElement fallback:`, s);
    }
    return r;
  }
  static async loadIndexed(e, i, r, s) {
    const n = await j.loadColorsIntoPalette(e, i, r, s), a = await j.load(e);
    return a.indexize(i), {
      sheet: a,
      srcRect: new P(0, 0, a.size.x, a.size.y),
      colors: n
    };
  }
  static async loadColorsIntoPalette(e, i, r, s) {
    const n = await et.loadImage(e);
    Z("sprite sheet", n);
    const a = n.width, o = n.height, l = new OffscreenCanvas(a, o).getContext("2d");
    l.imageSmoothingEnabled = false, l.drawImage(n, 0, 0);
    const { data: h } = l.getImageData(0, 0, a, o), c = /* @__PURE__ */ new Set(), u = [];
    for (let d = 0; d < h.length; d += 4) {
      if ((h[d + 3] ?? 0) === 0) continue;
      const m = h[d] ?? 0, x = h[d + 1] ?? 0, v = h[d + 2] ?? 0, B = m << 16 | x << 8 | v;
      c.has(B) || (c.add(B), u.push(new E(m, x, v, 255)));
    }
    if ((s?.sort ?? "luminance") === "luminance" && u.sort((d, m) => d.luminance - m.luminance), u.length > 0) {
      if (r < 1) throw new RangeError(`loadColorsIntoPalette: startSlot ${r} is invalid (slot 0 is reserved for transparency).`);
      if (r + u.length - 1 >= i.size) throw new RangeError(`loadColorsIntoPalette: ${u.length} colors do not fit in palette size ${i.size} starting at slot ${r}.`);
    }
    return u.forEach((d, m) => {
      i.set(r + m, d);
    }), u;
  }
  static fromIndexedPixels(e, i, r) {
    Ai(e, i, r.length);
    const s = new j(null, new g(e, i));
    return s.indexedPixels = r, s;
  }
  indexize(e) {
    if (!this.image) throw new Error("indexize: not available for sheets created from raw indexed data.");
    Z("sprite sheet", this.image);
    const i = this.size.x, r = this.size.y, s = new OffscreenCanvas(i, r).getContext("2d");
    s.imageSmoothingEnabled = false, s.drawImage(this.image, 0, 0);
    const n = s.getImageData(0, 0, i, r);
    this.rgbaPixels = new Uint8Array(n.data.buffer.slice(0));
    const a = new Uint8Array(i * r), o = this.rgbaPixels;
    for (let l = 0; l < i * r; l++) {
      const h = l * 4;
      if (o[h + 3] === 0) {
        a[l] = 0;
        continue;
      }
      const c = o[h] ?? 0, u = o[h + 1] ?? 0, d = o[h + 2] ?? 0, m = new E(c, u, d, 255), x = e.findColor(m);
      if (x === -1) {
        const v = "#" + c.toString(16).padStart(2, "0") + u.toString(16).padStart(2, "0") + d.toString(16).padStart(2, "0"), B = l % i, S = Math.floor(l / i), N = this.image.src ? `'${this.image.src}'` : "(unnamed)";
        throw new Error(je(B, S, N, v));
      }
      a[l] = x;
    }
    this.indexedPixels = a, this.texture && (this.texture.destroy(), this.texture = null);
  }
  reindexize(e) {
    if (!this.image) throw new Error("reindexize: not available for sheets created from raw indexed data.");
    if (this.rgbaPixels === null) throw new Error("reindexize: indexize() must be called before reindexize().");
    const i = this.size.x, r = this.size.y, s = new Uint8Array(i * r), n = this.rgbaPixels;
    for (let a = 0; a < i * r; a++) {
      const o = a * 4;
      if (n[o + 3] === 0) {
        s[a] = 0;
        continue;
      }
      const l = n[o] ?? 0, h = n[o + 1] ?? 0, c = n[o + 2] ?? 0, u = new E(l, h, c, 255), d = e.findColor(u);
      if (d === -1) {
        const m = "#" + l.toString(16).padStart(2, "0") + h.toString(16).padStart(2, "0") + c.toString(16).padStart(2, "0"), x = a % i, v = Math.floor(a / i), B = this.image.src ? `'${this.image.src}'` : "(unnamed)";
        throw new Error(je(x, v, B, m));
      }
      s[a] = d;
    }
    this.indexedPixels = s, this.texture && (this.texture.destroy(), this.texture = null);
  }
  isIndexized() {
    return this.indexedPixels !== null;
  }
  getIndexedPixels() {
    if (this.indexedPixels === null) throw new Error("This sprite sheet hasn't been converted to palette indices yet. Call sheet.indexize(palette) first.");
    return this.indexedPixels.slice();
  }
  markPaletteIndicesInRect(e, i, r) {
    if (this.indexedPixels === null) return;
    const s = this.size.x, n = this.indexedPixels, a = Math.max(0, e.x), o = Math.max(0, e.y), l = Math.min(this.size.x, e.x + e.width), h = Math.min(this.size.y, e.y + e.height), c = Yi;
    c.fill(0);
    for (let u = o; u < h; u++) {
      const d = u * s;
      for (let m = a; m < l; m++) {
        const x = n[d + m] ?? 0;
        x !== 0 && c[x] !== 1 && (c[x] = 1, Bt(r, x + i));
      }
    }
  }
  getImage() {
    if (!this.image) throw new Error("getImage: not available for sheets created from raw indexed data.");
    return this.image;
  }
  get width() {
    return this.size.x;
  }
  get height() {
    return this.size.y;
  }
  fullRect() {
    return new P(0, 0, this.width, this.height);
  }
  getTexture(e) {
    return this.indexedPixels !== null && this.texture === null ? this.createIndexedTexture(e) : this.texture === null && this.createTexture(e), this.texture;
  }
  getUVs(e) {
    return {
      u0: e.x / this.size.x,
      v0: e.y / this.size.y,
      u1: (e.x + e.width) / this.size.x,
      v1: (e.y + e.height) / this.size.y
    };
  }
  destroy() {
    this.texture && (this.texture.destroy(), this.texture = null), this.imageBitmap && (this.imageBitmap.close(), this.imageBitmap = null), this.rgbaPixels = null, this.indexedPixels = null;
  }
  createTexture(e) {
    if (!this.image) throw new Error("createTexture: no source image available.");
    re("sprite sheet texture", this.size.x, this.size.y), this.texture = e.createTexture({
      label: "Sprite Sheet Texture",
      size: [
        this.size.x,
        this.size.y,
        1
      ],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
    });
    const i = this.imageBitmap ?? this.image;
    e.queue.copyExternalImageToTexture({ source: i }, { texture: this.texture }, [this.size.x, this.size.y]), this.imageBitmap && (this.imageBitmap.close(), this.imageBitmap = null);
  }
  createIndexedTexture(e) {
    re("sprite sheet texture", this.size.x, this.size.y), this.texture = e.createTexture({
      label: "Sprite Sheet Indexed Texture",
      size: [
        this.size.x,
        this.size.y,
        1
      ],
      format: "r8uint",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), e.queue.writeTexture({ texture: this.texture }, this.indexedPixels, { bytesPerRow: this.size.x }, [
      this.size.x,
      this.size.y,
      1
    ]);
  }
};
var Xi = 256;
var A = 128;
var Wi = class T {
  constructor(e, i, r, s, n, a, o) {
    __publicField(this, "name");
    __publicField(this, "size");
    __publicField(this, "lineHeight");
    __publicField(this, "baseline");
    __publicField(this, "spriteSheet");
    __publicField(this, "glyphs", /* @__PURE__ */ new Map());
    __publicField(this, "asciiGlyphs", new Array(A).fill(null));
    __publicField(this, "measureCache", /* @__PURE__ */ new Map());
    __publicField(this, "textSizeResult", {
      width: 0,
      height: 0
    });
    this.spriteSheet = e, this.glyphs = i, this.asciiGlyphs = r, this.name = s, this.size = n, this.lineHeight = a, this.baseline = o;
  }
  get glyphCount() {
    return this.glyphs.size;
  }
  static createFromGlyphs(e, i, r, s, n, a) {
    const o = new Array(A).fill(null);
    for (const [l, h] of i) if (l.length === 1) {
      const c = l.charCodeAt(0);
      c < A && (o[c] = h);
    }
    return new T(e, i, o, r, s, n, a);
  }
  static async load(e) {
    const i = await fetch(e);
    if (!i.ok) throw new Error(T.buildFontLoadErrorMessage(e, i.status));
    const { data: r, glyphEntries: s } = T.parseBtfontFile(e, await i.text());
    T.validateGlyphEntriesPreAtlas(s);
    const n = new Ct(await T.loadTexture(r.texture, e)), { glyphs: a, asciiGlyphs: o } = T.buildGlyphsFromEntries(s, n.width, n.height), l = T.resolvePositiveFontMetric(r.size, 12), h = T.resolvePositiveFontMetric(r.lineHeight, l), c = T.resolvePositiveFontMetric(r.baseline, l);
    return new T(n, a, o, r.name || "Unknown", l, h, c);
  }
  static resolvePositiveFontMetric(e, i) {
    const r = typeof e == "number" ? e : typeof e == "string" ? Number(e) : NaN;
    return Number.isFinite(r) && r > 0 ? r : i;
  }
  static parseBtfontFile(e, i) {
    const r = new TextEncoder().encode(i).length, s = Ui(r);
    if (s) throw new D(s);
    let n;
    try {
      n = JSON.parse(i);
    } catch {
      throw new Error(`The font file '${e}' is broken or not a valid .btfont file. Check that it's the right file.` + T.buildExtensionHint(e, ".btfont"));
    }
    if (typeof n.texture != "string" || n.texture.length === 0 || n.glyphs === null || typeof n.glyphs != "object" || Array.isArray(n.glyphs)) throw new Error(`The font file '${e}' is broken or not a valid .btfont file. Check that it's the right file.` + T.buildExtensionHint(e, ".btfont"));
    const a = Object.entries(n.glyphs), o = zi(a.length);
    if (o) throw new D(o);
    const l = Gi(n.texture);
    if (l) throw new D(l);
    return {
      data: n,
      glyphEntries: a
    };
  }
  static validateGlyphEntriesPreAtlas(e) {
    for (const [i, r] of e) {
      if (r === null || typeof r != "object" || Array.isArray(r)) throw new D(xi(T.formatGlyphCharLabel(i)));
      const s = Di(r, T.formatGlyphCharLabel(i));
      if (s) throw new D(s);
    }
  }
  static buildGlyphsFromEntries(e, i, r) {
    const s = /* @__PURE__ */ new Map(), n = new Array(A).fill(null);
    for (const [a, o] of e) {
      const l = ki(o, i, r, T.formatGlyphCharLabel(a));
      if (l) throw new D(l);
      const h = {
        rect: new P(o.x, o.y, o.w, o.h),
        offsetX: o.ox,
        offsetY: o.oy,
        advance: o.adv
      };
      if (s.set(a, h), a.length === 1) {
        const c = a.charCodeAt(0);
        c < A && (n[c] = h);
      }
    }
    return {
      glyphs: s,
      asciiGlyphs: n
    };
  }
  static loadTexture(e, i) {
    if (e.toLowerCase().startsWith("data:image/png;base64,")) return T.loadImage(e);
    const r = i.substring(0, i.lastIndexOf("/") + 1) + e;
    return T.loadImage(r);
  }
  static buildFontLoadErrorMessage(e, i) {
    const r = i === 404 ? `Can't find the font file '${e}'. Check that the file exists and the path is spelled correctly.` : `The server had a problem loading the font file '${e}'. Try refreshing the page.`, s = [], n = T.buildPathHint(e, "fonts"), a = T.buildExtensionHint(e, ".btfont");
    return n && s.push(n), a && s.push(a), s.length > 0 ? `${r} ${s.join(" ")}` : r;
  }
  static buildPathHint(e, i) {
    return T.isExplicitUrl(e) || e.startsWith("/") || e.startsWith("./") ? "" : `Did you mean '/${i}/${e}' or './${i}/${e}'?`;
  }
  static buildExtensionHint(e, i) {
    const r = e.lastIndexOf("/"), s = r >= 0 ? e.slice(r + 1) : e, n = s.indexOf("?"), a = s.indexOf("#"), o = n === -1 ? a : a === -1 ? n : Math.min(n, a), l = o === -1 ? s : s.slice(0, o), h = l.lastIndexOf("."), c = h >= 0 ? l.slice(h).toLowerCase() : "";
    return c === "" || c === i ? "" : `The extension '${c}' looks wrong for this file. Did you mean '${i}'?`;
  }
  static formatGlyphCharLabel(e) {
    if (e.length === 1) {
      const i = e.charCodeAt(0);
      if (i < 32 || i === 127) return `U+${i.toString(16).toUpperCase().padStart(4, "0")}`;
    }
    return e;
  }
  static isExplicitUrl(e) {
    const i = e.toLowerCase();
    return i.startsWith("//") || i.includes("://") || i.startsWith("data:") || i.startsWith("blob:");
  }
  static loadImage(e) {
    return new Promise((i, r) => {
      const s = new Image();
      s.onload = () => {
        try {
          Z("font texture", s);
        } catch (n) {
          r(n);
          return;
        }
        i(s);
      }, s.onerror = () => r(/* @__PURE__ */ new Error(`Can't find the font texture image '${e.substring(0, 50)}'. Check for typos, wrong letter casing, or a missing file extension.`)), s.src = e;
    });
  }
  getGlyph(e) {
    if (e.length === 1) {
      const i = e.charCodeAt(0);
      if (i < A) return this.asciiGlyphs[i] ?? null;
    }
    return this.glyphs.get(e) ?? null;
  }
  getGlyphByCode(e) {
    return e < A ? this.asciiGlyphs[e] ?? null : this.glyphs.get(String.fromCharCode(e)) ?? null;
  }
  getSpriteSheet() {
    return this.spriteSheet;
  }
  measureText(e) {
    const i = this.measureCache.get(e);
    if (i !== void 0) return i;
    let r = 0;
    const s = e.length;
    for (let n = 0; n < s; n++) {
      const a = e.charCodeAt(n);
      let o = null;
      if (a < A) o = this.asciiGlyphs[a] ?? null;
      else {
        const l = e[n];
        l !== void 0 && (o = this.glyphs.get(l) ?? null);
      }
      o && (r += o.advance);
    }
    if (this.measureCache.size >= Xi) {
      const n = this.measureCache.keys().next().value;
      n !== void 0 && this.measureCache.delete(n);
    }
    return this.measureCache.set(e, r), r;
  }
  measureTextSize(e) {
    return this.textSizeResult.width = this.measureText(e), this.textSizeResult.height = this.lineHeight, this.textSizeResult;
  }
  measureTextSizeInto(e, i) {
    return i.width = this.measureText(e), i.height = this.lineHeight, i;
  }
  hasGlyph(e) {
    if (e.length === 1) {
      const i = e.charCodeAt(0);
      if (i < A) return (this.asciiGlyphs[i] ?? null) !== null;
    }
    return this.glyphs.has(e);
  }
  clearMeasureCache() {
    this.measureCache.clear();
  }
};
var pe = [
  {
    hex: "ffffff",
    name: "hud_white"
  },
  {
    hex: "1e1428",
    name: "hud_bg"
  },
  {
    hex: "c8c8c8",
    name: "hud_label"
  },
  {
    hex: "ffdc64",
    name: "hud_header"
  },
  {
    hex: "646464",
    name: "hud_dim"
  },
  {
    hex: "6496c8",
    name: "hud_code"
  }
];
var tt = "0123456789abcdef";
function me(t) {
  const e = t & 255;
  return `${tt[e >> 4 & 15]}${tt[e & 15]}`;
}
function it(t, e, i) {
  return `${me(t)}${me(e)}${me(i)}`;
}
function qi() {
  const t = [
    "000000",
    "800000",
    "008000",
    "808000",
    "000080",
    "800080",
    "008080",
    "c0c0c0",
    "808080",
    "ff0000",
    "00ff00",
    "ffff00",
    "0000ff",
    "ff00ff",
    "00ffff",
    "ffffff"
  ], e = [
    0,
    95,
    135,
    175,
    215,
    255
  ];
  for (const i of e) for (const r of e) for (const s of e) t.push(it(i, r, s));
  for (let i = 0; i < 24; i++) {
    const r = 8 + i * 10;
    t.push(it(r, r, r));
  }
  return t;
}
var Ki = qi();
var ji = [
  "000000",
  "0000aa",
  "00aa00",
  "00aaaa",
  "aa0000",
  "aa00aa",
  "aa5500",
  "aaaaaa",
  "555555",
  "5555ff",
  "55ff55",
  "55ffff",
  "ff5555",
  "ff55ff",
  "ffff55",
  "ffffff"
];
var Zi = [
  "000000",
  "ffffff",
  "813338",
  "75cec8",
  "8e3c97",
  "56ac4d",
  "2e2c9b",
  "edf171",
  "8e5029",
  "553800",
  "c46c71",
  "4a4a4a",
  "7b7b7b",
  "a9ff9f",
  "706deb",
  "b2b2b2"
];
var Ji = [
  "0f380f",
  "306230",
  "8bac0f",
  "9bbc0f"
];
var Qi = [
  "000000",
  "1d2b53",
  "7e2553",
  "008751",
  "ab5236",
  "5f574f",
  "c2c3c7",
  "fff1e8",
  "ff004d",
  "ffa300",
  "ffec27",
  "00e436",
  "29adff",
  "83769c",
  "ff77a8",
  "ffccaa"
];
var er = [
  "7c7c7c",
  "0000fc",
  "0000bc",
  "4428bc",
  "940084",
  "a80020",
  "a81000",
  "881400",
  "503000",
  "007800",
  "006800",
  "005800",
  "004058",
  "000000",
  "000000",
  "000000",
  "bcbcbc",
  "0078f8",
  "0058f8",
  "6844fc",
  "d800cc",
  "e40058",
  "f83800",
  "e45c10",
  "ac7c00",
  "00b800",
  "00a800",
  "00a844",
  "008888",
  "000000",
  "000000",
  "000000",
  "f8f8f8",
  "3cbcfc",
  "6888fc",
  "9878f8",
  "f878f8",
  "f85898",
  "f87858",
  "fca044",
  "f8b800",
  "b8f818",
  "58d854",
  "58f898",
  "00e8d8",
  "787878",
  "000000",
  "000000",
  "fcfcfc",
  "a4e4fc",
  "b8b8f8",
  "d8b8f8",
  "f8b8f8",
  "f8a4c0",
  "f0d0b0",
  "fce0a8"
];
var tr = [
  2,
  4,
  16,
  32,
  64,
  128,
  256
];
var rt = 256;
var st = 4;
function ir(t) {
  return tr.includes(t);
}
function nt(t) {
  if (!ir(t)) throw new Error(`A palette can hold 2, 4, 16, 32, 64, 128, or 256 colors. Got ${t}.`);
}
function It(t, e, i) {
  const r = t[e];
  if (r === void 0) throw new Error(`${i} color ${e} is missing`);
  return r;
}
function ge(t, e) {
  const i = t[e];
  if (i === void 0) throw new Error(`Palette byte ${e} is missing`);
  return i;
}
function $(t, e) {
  const i = new Ge(e);
  for (let r = 1; r < Math.min(e, t.length); r++) i.set(r, E.fromHex(It(t, r, "Palette preset")));
  return i;
}
var Ge = class se {
  constructor(e = rt) {
    __publicField(this, "size");
    __publicField(this, "colors");
    __publicField(this, "namedIndices", /* @__PURE__ */ new Map());
    __publicField(this, "_dirty", false);
    nt(e), this.size = e, this.colors = new Array(e), this.colors[0] = E.transparent;
    for (let i = 1; i < e; i++) this.colors[i] = E.black.clone();
  }
  static fromJSON(e) {
    const { colors: i, names: r, size: s } = e;
    if (!Array.isArray(i) || typeof s != "number") throw new Error("This doesn't look like a valid palette file. It needs 'colors' and 'size' fields.");
    const n = new se(s);
    if (i.length !== s) throw new Error(`Palette JSON color count ${i.length} does not match size ${s}`);
    for (let a = 1; a < i.length; a++) n.set(a, E.fromHex(It(i, a, "Palette JSON")));
    if (r) for (const [a, o] of Object.entries(r)) n.setNamed(a, o);
    return n;
  }
  static fromUint8Array(e, i) {
    if (e.length % 3 !== 0) throw new Error(`Palette byte array length ${e.length} is not divisible by 3`);
    const r = e.length / 3, s = i ?? r;
    if (nt(s), e.length !== s * 3) throw new Error(`Palette byte array length ${e.length} does not match palette size ${s}`);
    const n = new se(s);
    for (let a = 1; a < s; a++) {
      const o = a * 3;
      n.set(a, E.fromRGBAUnchecked(ge(e, o), ge(e, o + 1), ge(e, o + 2), 255));
    }
    return n;
  }
  static vga() {
    return $(Ki, 256);
  }
  static cga() {
    return $(ji, 16);
  }
  static c64() {
    return $(Zi, 16);
  }
  static gameboy() {
    return $(Ji, 4);
  }
  static pico8() {
    return $(Qi, 16);
  }
  static nes() {
    return $(er, 64);
  }
  applyHUD(e = 1) {
    if (!Number.isInteger(e) || e < 1) throw new Error(Bi(e));
    if (e + pe.length > this.size) throw new Error(Ei(e, pe.length, this.size));
    let i = 0;
    for (const { hex: r, name: s } of pe) {
      const n = e + i++;
      this.set(n, E.fromHex(r)), this.setNamed(s, n);
    }
  }
  set(e, i) {
    if (this.assertIndexInRange(e), e === 0) {
      if (i.a !== 0) throw new Error("Slot 0 is always see-through (transparent). Put solid colors in slot 1 or higher.");
      this.colors[0] = E.transparent;
      return;
    }
    this.colors[e] = i.clone(), this._dirty = true;
  }
  get(e) {
    return this.assertIndexInRange(e), this.colorAt(e).clone();
  }
  getRef(e) {
    return this.assertIndexInRange(e), this.colorAt(e);
  }
  setNamed(e, i) {
    this.assertIndexInRange(i), this.namedIndices.set(e, i);
  }
  getNamed(e) {
    const i = this.namedIndices.get(e);
    if (i === void 0) throw new Error(`There's no color named '${e}' in this palette. Did you call palette.setNamed('${e}', someIndex) first?`);
    return i;
  }
  getNamedColor(e) {
    return this.get(this.getNamed(e));
  }
  clone() {
    const e = new se(this.size);
    return e.copyFrom(this), e.clearDirty(), e;
  }
  copyFrom(e) {
    const i = Math.min(this.size, e.size);
    this.colors[0] = E.transparent;
    for (let r = 1; r < i; r++) this.colors[r] = e.colorAt(r).clone();
    for (let r = i; r < this.size; r++) this.colors[r] = E.transparent.clone();
    this.namedIndices.clear();
    for (const [r, s] of e.namedIndices.entries()) s < this.size && this.namedIndices.set(r, s);
    this._dirty = true;
  }
  get dirty() {
    return this._dirty;
  }
  clearDirty() {
    this._dirty = false;
  }
  markDirty() {
    this._dirty = true;
  }
  toJSON() {
    return {
      colors: this.colors.map((e) => e.toHex()),
      names: Object.fromEntries(this.namedIndices.entries()),
      size: this.size
    };
  }
  toUint8Array() {
    const e = new Uint8Array(this.size * 3);
    for (let i = 0; i < this.size; i++) {
      const r = this.colorAt(i), s = i * 3;
      e[s] = r.r, e[s + 1] = r.g, e[s + 2] = r.b;
    }
    return e;
  }
  toFloat32Array() {
    const e = new Float32Array(rt * st);
    return this.toFloat32ArrayInto(e), e;
  }
  toFloat32ArrayInto(e) {
    for (let i = 0; i < this.size; i++) this.colorAt(i).writeToFloat32Array(e, i * st);
  }
  findColor(e) {
    for (let i = 0; i < this.size; i++) if (this.colorAt(i).equals(e)) return i;
    return -1;
  }
  toString() {
    return `Palette(size=${this.size}, colors=${this.size}, names=${this.namedIndices.size})`;
  }
  assertIndexInRange(e) {
    if (!Number.isInteger(e) || e < 0) throw new Error(yt(e));
    if (e >= this.size) throw new Error(vt(e, this.size));
  }
  colorAt(e) {
    const i = this.colors[e];
    if (i === void 0) throw new Error(`Palette color ${e} is not initialized`);
    return i;
  }
};
function Ot(t, e) {
  switch (e) {
    case "linear":
      return t;
    case "ease-in":
      return t * t;
    case "ease-out":
      return t * (2 - t);
    case "ease-in-out":
      return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    default:
      throw new Error(`Unsupported easing: ${e}`);
  }
}
var rr = class {
  constructor(t = () => performance.now()) {
    __publicField(this, "effects", []);
    __publicField(this, "lastTime", 0);
    __publicField(this, "timeProvider");
    this.timeProvider = t;
  }
  add(t) {
    this.effects.length === 0 && (this.lastTime = 0), this.effects.push(t);
  }
  update(t) {
    const e = this.timeProvider(), i = this.lastTime === 0 ? 0 : e - this.lastTime;
    if (this.lastTime = e, this.effects.length === 0) return;
    let r = 0;
    for (let s = 0; s < this.effects.length; s++) {
      const n = this.effects[s];
      n?.update(t, i) && (this.effects[r] = n, r++);
    }
    this.effects.length = r, t.markDirty();
  }
  clear() {
    this.effects.length = 0;
  }
  get activeCount() {
    return this.effects.length;
  }
};
var sr = class {
  constructor(t, e, i) {
    __publicField(this, "accumulator", 0);
    __publicField(this, "temp", new E(0, 0, 0, 0));
    this.start = t, this.end = e, this.speed = i;
  }
  update(t, e) {
    if (this.speed === 0 || this.start >= this.end) return true;
    for (this.accumulator += this.speed * e / 1e3; this.accumulator >= 1; )
      this.accumulator -= 1, this.rotateForward(t);
    for (; this.accumulator <= -1; )
      this.accumulator += 1, this.rotateBackward(t);
    return true;
  }
  rotateForward(t) {
    this.temp.copyFrom(t.getRef(this.start));
    for (let e = this.start; e < this.end; e++) t.getRef(e).copyFrom(t.getRef(e + 1));
    t.getRef(this.end).copyFrom(this.temp);
  }
  rotateBackward(t) {
    this.temp.copyFrom(t.getRef(this.end));
    for (let e = this.end; e > this.start; e--) t.getRef(e).copyFrom(t.getRef(e - 1));
    t.getRef(this.start).copyFrom(this.temp);
  }
};
var nr = class {
  constructor(t, e, i, r = "linear") {
    __publicField(this, "elapsed", 0);
    __publicField(this, "snapshotColors");
    __publicField(this, "targetColors");
    __publicField(this, "size");
    this.durationMs = i, this.easing = r, this.size = t.size, this.snapshotColors = [];
    for (let s = 0; s < this.size; s++) this.snapshotColors.push(t.get(s));
    this.targetColors = [];
    for (let s = 0; s < e.size; s++) this.targetColors.push(e.get(s));
  }
  update(t, e) {
    this.elapsed += e;
    const i = this.durationMs <= 0 ? 1 : this.elapsed / this.durationMs, r = i < 0 ? 0 : i > 1 ? 1 : i, s = Ot(r, this.easing), n = Math.min(this.size, t.size);
    for (let a = 1; a < n; a++) {
      const o = this.snapshotColors[a], l = this.targetColors[a];
      !o || !l || (r >= 1 ? t.getRef(a).copyFrom(l) : t.getRef(a).copyFrom(o).lerpInPlace(l, s));
    }
    return r < 1;
  }
};
var ar = class {
  constructor(t, e, i, r, s, n = "linear") {
    __publicField(this, "elapsed", 0);
    __publicField(this, "snapshotColors");
    __publicField(this, "targetColors");
    this.start = t, this.end = e, this.durationMs = s, this.easing = n, this.snapshotColors = [];
    for (let a = t; a <= e; a++) this.snapshotColors.push(i.get(a));
    this.targetColors = [];
    for (let a = t; a <= e; a++) this.targetColors.push(r.get(a));
  }
  update(t, e) {
    this.elapsed += e;
    const i = this.durationMs <= 0 ? 1 : this.elapsed / this.durationMs, r = i < 0 ? 0 : i > 1 ? 1 : i, s = Ot(r, this.easing);
    for (let n = this.start; n <= this.end; n++) {
      const a = n - this.start, o = this.snapshotColors[a], l = this.targetColors[a];
      !o || !l || (r >= 1 ? t.getRef(n).copyFrom(l) : t.getRef(n).copyFrom(o).lerpInPlace(l, s));
    }
    return r < 1;
  }
};
var or = class {
  constructor(t, e) {
    __publicField(this, "elapsed", 0);
    __publicField(this, "snapshotColors", null);
    this.color = t, this.durationMs = e;
  }
  update(t, e) {
    if (this.snapshotColors === null) {
      this.snapshotColors = [];
      for (let i = 0; i < t.size; i++) this.snapshotColors.push(t.get(i));
      for (let i = 1; i < t.size; i++) t.getRef(i).copyFrom(this.color);
      return true;
    }
    if (this.elapsed += e, this.elapsed >= this.durationMs) {
      for (let i = 1; i < t.size; i++) {
        const r = this.snapshotColors[i];
        r && t.getRef(i).copyFrom(r);
      }
      return false;
    }
    return true;
  }
};
function lr(t, e, i) {
  if (e === i) return;
  const r = t.getRef(e), s = t.getRef(i), n = r.r, a = r.g, o = r.b, l = r.a;
  r.copyFrom(s), s.setRGBA(n, a, o, l), t.markDirty();
}
var xe = [
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  32,
  32,
  32,
  32,
  32,
  0,
  32,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  80,
  80,
  80,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  80,
  248,
  80,
  248,
  80,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  32,
  112,
  168,
  160,
  112,
  40,
  168,
  112,
  32,
  0,
  0,
  0,
  0,
  0,
  0,
  104,
  168,
  208,
  32,
  88,
  168,
  176,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  96,
  144,
  128,
  64,
  168,
  144,
  72,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  32,
  32,
  32,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  16,
  32,
  32,
  64,
  64,
  64,
  32,
  32,
  16,
  0,
  0,
  0,
  0,
  0,
  64,
  32,
  32,
  16,
  16,
  16,
  32,
  32,
  64,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  80,
  32,
  80,
  136,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  32,
  32,
  248,
  32,
  32,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  96,
  96,
  32,
  64,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  248,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  96,
  96,
  0,
  0,
  0,
  0,
  0,
  0,
  8,
  8,
  16,
  16,
  32,
  32,
  64,
  64,
  128,
  128,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  152,
  168,
  200,
  136,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  32,
  96,
  32,
  32,
  32,
  32,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  8,
  16,
  32,
  64,
  248,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  8,
  48,
  8,
  136,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  16,
  48,
  80,
  144,
  248,
  16,
  16,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  248,
  128,
  240,
  8,
  8,
  136,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  128,
  240,
  136,
  136,
  136,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  248,
  8,
  8,
  16,
  32,
  32,
  32,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  136,
  112,
  136,
  136,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  136,
  136,
  120,
  8,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  96,
  96,
  0,
  96,
  96,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  96,
  96,
  0,
  96,
  96,
  32,
  64,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  16,
  32,
  64,
  32,
  16,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  248,
  0,
  248,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  64,
  32,
  16,
  32,
  64,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  8,
  16,
  32,
  0,
  32,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  184,
  168,
  184,
  128,
  120,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  136,
  248,
  136,
  136,
  136,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  240,
  136,
  136,
  240,
  136,
  136,
  240,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  128,
  128,
  128,
  136,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  240,
  136,
  136,
  136,
  136,
  136,
  240,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  248,
  128,
  128,
  240,
  128,
  128,
  248,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  248,
  128,
  128,
  240,
  128,
  128,
  128,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  128,
  152,
  136,
  136,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  136,
  136,
  248,
  136,
  136,
  136,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  32,
  32,
  32,
  32,
  32,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  8,
  8,
  8,
  8,
  136,
  136,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  144,
  160,
  192,
  160,
  144,
  136,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  128,
  128,
  128,
  128,
  128,
  128,
  248,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  216,
  168,
  136,
  136,
  136,
  136,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  136,
  200,
  168,
  152,
  136,
  136,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  136,
  136,
  136,
  136,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  240,
  136,
  136,
  240,
  128,
  128,
  128,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  136,
  136,
  136,
  136,
  112,
  16,
  8,
  0,
  0,
  0,
  0,
  0,
  240,
  136,
  136,
  240,
  136,
  136,
  136,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  128,
  112,
  8,
  136,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  248,
  32,
  32,
  32,
  32,
  32,
  32,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  136,
  136,
  136,
  136,
  136,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  136,
  136,
  80,
  80,
  32,
  32,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  136,
  136,
  136,
  168,
  216,
  136,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  136,
  80,
  32,
  80,
  136,
  136,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  136,
  80,
  32,
  32,
  32,
  32,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  248,
  8,
  16,
  32,
  64,
  128,
  248,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  64,
  64,
  64,
  64,
  64,
  64,
  64,
  112,
  0,
  0,
  0,
  0,
  0,
  128,
  128,
  64,
  64,
  32,
  32,
  16,
  16,
  8,
  8,
  0,
  0,
  0,
  0,
  112,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  32,
  80,
  136,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  248,
  0,
  0,
  0,
  0,
  0,
  0,
  32,
  32,
  16,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  8,
  120,
  136,
  120,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  128,
  128,
  240,
  136,
  136,
  136,
  240,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  128,
  136,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  8,
  8,
  120,
  136,
  136,
  136,
  120,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  248,
  128,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  48,
  64,
  240,
  64,
  64,
  64,
  64,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  136,
  136,
  120,
  8,
  112,
  0,
  0,
  0,
  0,
  0,
  128,
  128,
  240,
  136,
  136,
  136,
  136,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  32,
  0,
  96,
  32,
  32,
  32,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  32,
  0,
  96,
  32,
  32,
  32,
  32,
  32,
  192,
  0,
  0,
  0,
  0,
  0,
  128,
  128,
  144,
  160,
  224,
  144,
  144,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  32,
  32,
  32,
  32,
  32,
  32,
  16,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  240,
  168,
  168,
  168,
  168,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  240,
  136,
  136,
  136,
  136,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  112,
  136,
  136,
  136,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  240,
  136,
  136,
  136,
  240,
  128,
  128,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  120,
  136,
  136,
  136,
  120,
  8,
  8,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  176,
  200,
  128,
  128,
  128,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  120,
  128,
  112,
  8,
  240,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  64,
  64,
  240,
  64,
  64,
  64,
  48,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  136,
  136,
  136,
  120,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  136,
  80,
  80,
  32,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  168,
  168,
  168,
  168,
  80,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  80,
  32,
  80,
  136,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  136,
  136,
  136,
  136,
  120,
  8,
  112,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  248,
  16,
  32,
  64,
  248,
  0,
  0,
  0,
  0,
  0,
  0,
  16,
  32,
  32,
  32,
  64,
  32,
  32,
  32,
  16,
  0,
  0,
  0,
  0,
  0,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  0,
  0,
  0,
  0,
  0,
  64,
  32,
  32,
  32,
  16,
  32,
  32,
  32,
  64,
  0,
  0,
  0,
  0,
  0,
  64,
  168,
  16,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0
];
var X = 16;
var hr = Math.ceil(95 / X);
var _e = X * 6;
var Ft = hr * 14;
function cr() {
  if (xe.length < 1330) throw new Error(`[SystemFont] SYSTEM_FONT_BITMAPS has ${xe.length} entries, expected at least 1330.`);
  const e = new Uint8Array(_e * Ft);
  for (let i = 0; i < 95; i++) {
    const r = i % X, s = Math.floor(i / X), n = r * 6, a = s * 14, o = i * 14;
    for (let l = 0; l < 14; l++) {
      const h = xe[o + l];
      for (let c = 0; c < 6; c++) {
        const u = h >> 7 - c & 1, d = n + c, m = a + l;
        e[m * _e + d] = u;
      }
    }
  }
  return e;
}
function ur() {
  const t = /* @__PURE__ */ new Map();
  for (let e = 0; e < 95; e++) {
    const i = 32 + e, r = e % X, s = Math.floor(e / X), n = {
      rect: new P(r * 6, s * 14, 6, 14),
      offsetX: 0,
      offsetY: 0,
      advance: 6
    };
    t.set(String.fromCharCode(i), n);
  }
  return t;
}
function fr() {
  const t = cr(), e = Ct.fromIndexedPixels(_e, Ft, t), i = ur();
  return Wi.createFromGlyphs(e, i, "System", 14, 14, 14);
}
var at = 0.75;
var dr = 0;
var pr = 1;
var mr = 2;
var gr = 3;
var xr = 4;
var yr = 5;
var vr = 8;
var wr = 9;
var br = 12;
var Tr = 13;
var Sr = 14;
var Pr = 15;
var Mt = 1;
var Rt = 2;
var At = 4;
var Ut = 8;
var zt = 16;
var Gt = 32;
var _t = 64;
var Dt = 128;
var kt = 256;
var Nt = 512;
var Lt = 1024;
var Vt = 2048;
var Br = 0;
var Er = 1;
var Cr = 2;
var Ir = 3;
var Or = 4;
var Fr = 5;
var ye = [
  Mt,
  Rt,
  At,
  Ut,
  zt,
  Gt,
  _t,
  Dt,
  kt,
  Nt,
  Lt,
  Vt
];
var Mr = [
  Br,
  Er,
  Cr,
  Ir,
  Or,
  Fr
];
var Rr = class {
  constructor(t = at) {
    __publicField(this, "current");
    __publicField(this, "previous");
    __publicField(this, "firstPressTick");
    __publicField(this, "deadZone");
    __publicField(this, "onConnected");
    __publicField(this, "onDisconnected");
    this.current = [
      this.createEmptySnapshot(),
      this.createEmptySnapshot(),
      this.createEmptySnapshot(),
      this.createEmptySnapshot()
    ], this.previous = [
      this.createEmptySnapshot(),
      this.createEmptySnapshot(),
      this.createEmptySnapshot(),
      this.createEmptySnapshot()
    ], this.firstPressTick = [
      /* @__PURE__ */ new Map(),
      /* @__PURE__ */ new Map(),
      /* @__PURE__ */ new Map(),
      /* @__PURE__ */ new Map()
    ], this.deadZone = this.sanitizeDeadZone(t), this.onConnected = () => this.pollGamepads(), this.onDisconnected = () => this.pollGamepads();
  }
  attach() {
    typeof globalThis.window < "u" && (globalThis.window.addEventListener("gamepadconnected", this.onConnected), globalThis.window.addEventListener("gamepaddisconnected", this.onDisconnected)), this.pollGamepads();
  }
  detach() {
    typeof globalThis.window < "u" && (globalThis.window.removeEventListener("gamepadconnected", this.onConnected), globalThis.window.removeEventListener("gamepaddisconnected", this.onDisconnected)), this.clearAllState();
  }
  setDeadZone(t) {
    this.deadZone = this.sanitizeDeadZone(t);
  }
  getDeadZone() {
    return this.deadZone;
  }
  endFrame(t) {
    this.pollGamepads();
    for (let e = 0; e < 4; e++) {
      const i = this.current[e], r = this.previous[e];
      !i || !r || (r.connected = i.connected, r.buttons = i.buttons, r.axes = [...i.axes], i.connected || this.firstPressTick[e]?.clear());
    }
  }
  isButtonDown(t, e) {
    const i = this.normalizePlayer(e);
    if (i === null || t <= 0) return false;
    this.pollGamepads();
    const r = this.current[i];
    return r?.connected ? (r.buttons & t) !== 0 : false;
  }
  isButtonPressed(t, e, i, r) {
    const s = this.normalizePlayer(e);
    if (s === null || t <= 0) return false;
    this.pollGamepads();
    const n = this.current[s], a = this.previous[s];
    if (!n?.connected || !a) return false;
    const o = n.buttons & ~a.buttons & t;
    if (o !== 0)
      return this.recordNewPressTicks(s, o, r), true;
    if (i === void 0 || i <= 0) return false;
    const l = n.buttons & t;
    if (l === 0) return false;
    const h = this.getMinFirstPressTick(s, l);
    if (h === void 0) return false;
    const c = r - h;
    return c > 0 && c % i === 0;
  }
  isButtonReleased(t, e) {
    const i = this.normalizePlayer(e);
    if (i === null || t <= 0) return false;
    this.pollGamepads();
    const r = this.current[i], s = this.previous[i];
    return s ? !r?.connected && s.connected ? (s.buttons & t) !== 0 : r?.connected ? (~r.buttons & s.buttons & t) !== 0 : false : false;
  }
  getAxis(t, e) {
    const i = this.normalizePlayer(e);
    if (i === null || !Mr.includes(t)) return 0;
    this.pollGamepads();
    const r = this.current[i];
    return r?.connected ? r.axes[t] ?? 0 : 0;
  }
  isConnected(t) {
    const e = this.normalizePlayer(t);
    return e === null ? false : (this.pollGamepads(), this.current[e]?.connected ?? false);
  }
  connectedCount() {
    this.pollGamepads();
    let t = 0;
    for (let e = 0; e < 4; e++) this.current[e]?.connected && t++;
    return t;
  }
  createEmptySnapshot() {
    return {
      connected: false,
      buttons: 0,
      axes: [
        0,
        0,
        0,
        0,
        0,
        0
      ]
    };
  }
  sanitizeDeadZone(t) {
    return Number.isFinite(t) ? Math.max(0, Math.min(t, 0.99)) : at;
  }
  pollGamepads() {
    const t = this.readGamepads();
    for (let e = 0; e < 4; e++) {
      const i = this.current[e];
      if (!i) continue;
      const r = t[e];
      if (!r?.connected) {
        i.connected = false, i.buttons = 0, i.axes = [
          0,
          0,
          0,
          0,
          0,
          0
        ];
        continue;
      }
      i.connected = true, i.buttons = this.mapButtons(r), i.axes = this.mapAxes(r), this.dropReleasedTickAnchors(e, i.buttons);
    }
  }
  readGamepads() {
    return typeof globalThis.navigator > "u" || typeof globalThis.navigator.getGamepads != "function" ? [] : globalThis.navigator.getGamepads();
  }
  mapButtons(t) {
    let e = 0;
    return this.isPadButtonDown(t, br) && (e |= Mt), this.isPadButtonDown(t, Tr) && (e |= Rt), this.isPadButtonDown(t, Sr) && (e |= At), this.isPadButtonDown(t, Pr) && (e |= Ut), this.isPadButtonDown(t, dr) && (e |= zt), this.isPadButtonDown(t, pr) && (e |= Gt), this.isPadButtonDown(t, mr) && (e |= _t), this.isPadButtonDown(t, gr) && (e |= Dt), this.isPadButtonDown(t, xr) && (e |= kt), this.isPadButtonDown(t, yr) && (e |= Nt), this.isPadButtonDown(t, wr) && (e |= Lt), this.isPadButtonDown(t, vr) && (e |= Vt), e;
  }
  mapAxes(t) {
    return [
      this.applyStickDeadZone(this.getPadAxis(t, 0)),
      this.applyStickDeadZone(this.getPadAxis(t, 1)),
      this.applyStickDeadZone(this.getPadAxis(t, 2)),
      this.applyStickDeadZone(this.getPadAxis(t, 3)),
      this.getPadButtonValue(t, 6),
      this.getPadButtonValue(t, 7)
    ];
  }
  getPadAxis(t, e) {
    const i = t.axes[e] ?? 0;
    return Number.isFinite(i) ? Math.max(-1, Math.min(1, i)) : 0;
  }
  getPadButtonValue(t, e) {
    const i = t.buttons[e];
    return i ? Math.max(0, Math.min(1, Number.isFinite(i.value) ? i.value : i.pressed ? 1 : 0)) : 0;
  }
  isPadButtonDown(t, e) {
    const i = t.buttons[e];
    return i ? i.pressed || i.value >= 0.5 : false;
  }
  applyStickDeadZone(t) {
    const e = Math.abs(t);
    if (e <= this.deadZone) return 0;
    const i = (e - this.deadZone) / (1 - this.deadZone);
    return Math.sign(t) * Math.min(1, i);
  }
  normalizePlayer(t) {
    return !Number.isInteger(t) || t < 0 || t >= 4 ? null : t;
  }
  recordNewPressTicks(t, e, i) {
    const r = this.firstPressTick[t];
    if (r)
      for (const s of ye) (e & s) !== 0 && !r.has(s) && r.set(s, i);
  }
  getMinFirstPressTick(t, e) {
    const i = this.firstPressTick[t];
    if (!i) return;
    let r;
    for (const s of ye) {
      if ((e & s) === 0) continue;
      const n = i.get(s);
      n !== void 0 && (r === void 0 || n < r) && (r = n);
    }
    return r;
  }
  dropReleasedTickAnchors(t, e) {
    const i = this.firstPressTick[t];
    if (i)
      for (const r of ye) (e & r) === 0 && i.delete(r);
  }
  clearAllState() {
    for (let t = 0; t < 4; t++) {
      const e = this.current[t], i = this.previous[t];
      e && (e.connected = false, e.buttons = 0, e.axes = [
        0,
        0,
        0,
        0,
        0,
        0
      ]), i && (i.connected = false, i.buttons = 0, i.axes = [
        0,
        0,
        0,
        0,
        0,
        0
      ]), this.firstPressTick[t]?.clear();
    }
  }
};
var Ar = class {
  constructor() {
    __publicField(this, "held", /* @__PURE__ */ new Set());
    __publicField(this, "prevHeld", /* @__PURE__ */ new Set());
    __publicField(this, "pressedThisFrame", /* @__PURE__ */ new Set());
    __publicField(this, "releasedThisFrame", /* @__PURE__ */ new Set());
    __publicField(this, "firstPressTick", /* @__PURE__ */ new Map());
    __publicField(this, "inputBuffer", "");
    __publicField(this, "canvas", null);
    __publicField(this, "getTicks", null);
    __publicField(this, "onKeyDown");
    __publicField(this, "onKeyUp");
    __publicField(this, "onBeforeInput");
    __publicField(this, "onBlur");
    this.onKeyDown = (t) => this.handleKeyDown(t), this.onKeyUp = (t) => this.handleKeyUp(t), this.onBeforeInput = (t) => this.handleBeforeInput(t), this.onBlur = () => this.clearAllState();
  }
  attach(t, e) {
    this.detach(), this.canvas = t, this.getTicks = e.getTicks, t.addEventListener("keydown", this.onKeyDown), t.addEventListener("keyup", this.onKeyUp), t.addEventListener("beforeinput", this.onBeforeInput), typeof globalThis.window < "u" && globalThis.window.addEventListener("blur", this.onBlur);
  }
  detach() {
    const t = this.canvas;
    t !== null && (t.removeEventListener("keydown", this.onKeyDown), t.removeEventListener("keyup", this.onKeyUp), t.removeEventListener("beforeinput", this.onBeforeInput)), typeof globalThis.window < "u" && globalThis.window.removeEventListener("blur", this.onBlur), this.canvas = null, this.getTicks = null, this.clearAllState();
  }
  endFrame(t) {
    this.prevHeld.clear();
    for (const e of this.held) this.prevHeld.add(e);
    this.pressedThisFrame.clear(), this.releasedThisFrame.clear(), this.inputBuffer = "";
  }
  isKeyDown(t) {
    return this.held.has(t);
  }
  isKeyPressed(t, e, i) {
    const r = this.pressedThisFrame.has(t) || this.held.has(t) && !this.prevHeld.has(t);
    if (e === void 0 || e <= 0) return r;
    if (r) return true;
    if (!this.held.has(t)) return false;
    const s = this.firstPressTick.get(t);
    if (s === void 0) return false;
    const n = i - s;
    return n > 0 && n % e === 0;
  }
  isKeyReleased(t) {
    return this.releasedThisFrame.has(t) || !this.held.has(t) && this.prevHeld.has(t);
  }
  getInputString() {
    return this.inputBuffer;
  }
  isButtonDown(t) {
    if (t.length === 0) return false;
    for (const e of t) if (this.held.has(e)) return true;
    return false;
  }
  isButtonPressed(t, e, i) {
    if (t.length === 0) return false;
    const r = t.some((h) => this.pressedThisFrame.has(h)), s = this.isButtonDown(t), n = t.some((h) => this.prevHeld.has(h)), a = r || s && !n;
    if (e === void 0 || e <= 0) return a;
    if (a) return true;
    if (!s) return false;
    const o = this.getOrMinFirstPressTick(t);
    if (o === void 0) return false;
    const l = i - o;
    return l > 0 && l % e === 0;
  }
  isButtonReleased(t) {
    if (t.length === 0) return false;
    const e = t.some((s) => this.releasedThisFrame.has(s)), i = this.isButtonDown(t), r = t.some((s) => this.prevHeld.has(s));
    return e || !i && r;
  }
  getOrMinFirstPressTick(t) {
    let e;
    for (const i of t) {
      if (!this.held.has(i)) continue;
      const r = this.firstPressTick.get(i);
      r !== void 0 && (e === void 0 || r < e) && (e = r);
    }
    return e;
  }
  clearAllState() {
    this.held.clear(), this.prevHeld.clear(), this.pressedThisFrame.clear(), this.releasedThisFrame.clear(), this.firstPressTick.clear(), this.inputBuffer = "";
  }
  handleKeyDown(t) {
    const e = t.code;
    if (this.held.has(e)) return;
    this.held.add(e), this.pressedThisFrame.add(e);
    const i = this.getTicks?.() ?? 0;
    this.firstPressTick.set(e, i), e === "Tab" ? this.inputBuffer += "	" : e === "Escape" && (this.inputBuffer += "\x1B");
  }
  handleKeyUp(t) {
    const e = t.code;
    this.held.delete(e), this.releasedThisFrame.add(e), this.firstPressTick.delete(e);
  }
  handleBeforeInput(t) {
    const e = t.inputType;
    if (e === "insertText" || e === "insertCompositionText") {
      const i = t.data;
      if (i == null) return;
      for (let r = 0; r < i.length; r++) {
        const s = i.charCodeAt(r);
        (s >= 32 && s <= 127 || s === 9 || s === 27) && (this.inputBuffer += String.fromCharCode(s));
      }
      return;
    }
    if (e === "deleteContentBackward") {
      this.inputBuffer += "\b";
      return;
    }
    if (e === "insertLineBreak" || e === "insertParagraph") {
      this.inputBuffer += "\r";
      return;
    }
  }
};
var Ur = 16;
var ve = 20;
var we = 21;
var be = 22;
var Te = 23;
var zr = class {
  constructor() {
    __publicField(this, "slots");
    __publicField(this, "pointerIdToSlot", /* @__PURE__ */ new Map());
    __publicField(this, "scrollDeltaY", 0);
    __publicField(this, "canvas", null);
    __publicField(this, "displaySize", null);
    __publicField(this, "originalTouchAction", null);
    __publicField(this, "originalCursor", null);
    __publicField(this, "onPointerMove");
    __publicField(this, "onPointerDown");
    __publicField(this, "onPointerUp");
    __publicField(this, "onPointerCancel");
    __publicField(this, "onPointerLeave");
    __publicField(this, "onWheel");
    __publicField(this, "onContextMenu");
    this.slots = [
      this.createEmptySlot(),
      this.createEmptySlot(),
      this.createEmptySlot(),
      this.createEmptySlot()
    ], this.onPointerMove = (t) => this.handlePointerMove(t), this.onPointerDown = (t) => this.handlePointerDown(t), this.onPointerUp = (t) => this.handlePointerUp(t), this.onPointerCancel = (t) => this.handlePointerCancel(t), this.onPointerLeave = (t) => this.handlePointerLeave(t), this.onWheel = (t) => this.handleWheel(t), this.onContextMenu = (t) => t.preventDefault();
  }
  attach(t, e) {
    this.detach(), this.canvas = t, this.displaySize = e, this.originalTouchAction = t.style.touchAction, t.style.touchAction = "none", this.originalCursor = t.style.cursor, t.addEventListener("pointermove", this.onPointerMove), t.addEventListener("pointerdown", this.onPointerDown), t.addEventListener("pointerup", this.onPointerUp), t.addEventListener("pointercancel", this.onPointerCancel), t.addEventListener("pointerleave", this.onPointerLeave), t.addEventListener("wheel", this.onWheel, { passive: false }), t.addEventListener("contextmenu", this.onContextMenu);
  }
  detach() {
    const t = this.canvas;
    if (t !== null) {
      for (const [e] of this.pointerIdToSlot) try {
        t.hasPointerCapture(e) && t.releasePointerCapture(e);
      } catch {
      }
      t.removeEventListener("pointermove", this.onPointerMove), t.removeEventListener("pointerdown", this.onPointerDown), t.removeEventListener("pointerup", this.onPointerUp), t.removeEventListener("pointercancel", this.onPointerCancel), t.removeEventListener("pointerleave", this.onPointerLeave), t.removeEventListener("wheel", this.onWheel), t.removeEventListener("contextmenu", this.onContextMenu), this.originalTouchAction !== null && (t.style.touchAction = this.originalTouchAction), this.originalCursor !== null && (t.style.cursor = this.originalCursor);
    }
    this.canvas = null, this.displaySize = null, this.originalTouchAction = null, this.originalCursor = null, this.pointerIdToSlot.clear(), this.scrollDeltaY = 0;
    for (const e of this.slots) this.resetSlot(e);
  }
  endFrame() {
    for (const t of this.slots)
      t.prevPos.copyFrom(t.pos), t.prevA = t.a, t.prevB = t.b, t.prevC = t.c, t.prevD = t.d;
    this.scrollDeltaY = 0;
  }
  getPos(t) {
    const e = this.getSlotOrNull(t);
    return e === null ? g.zero() : e.pos.clone();
  }
  getDelta(t) {
    const e = this.getSlotOrNull(t);
    return e === null ? g.zero() : new g(e.pos.x - e.prevPos.x, e.pos.y - e.prevPos.y);
  }
  isValid(t) {
    return this.getSlotOrNull(t)?.valid ?? false;
  }
  getScrollDelta() {
    return this.scrollDeltaY;
  }
  isButtonDown(t, e) {
    const i = this.getSlotOrNull(e);
    if (i === null || !i.valid) return false;
    switch (t) {
      case ve:
        return i.a;
      case we:
        return i.b;
      case be:
        return i.c;
      case Te:
        return i.d;
      default:
        return false;
    }
  }
  isButtonPressed(t, e) {
    const i = this.getSlotOrNull(e);
    if (i === null) return false;
    switch (t) {
      case ve:
        return i.a && !i.prevA;
      case we:
        return i.b && !i.prevB;
      case be:
        return i.c && !i.prevC;
      case Te:
        return i.d && !i.prevD;
      default:
        return false;
    }
  }
  isButtonReleased(t, e) {
    const i = this.getSlotOrNull(e);
    if (i === null) return false;
    switch (t) {
      case ve:
        return !i.a && i.prevA;
      case we:
        return !i.b && i.prevB;
      case be:
        return !i.c && i.prevC;
      case Te:
        return !i.d && i.prevD;
      default:
        return false;
    }
  }
  hideCursor() {
    this.canvas !== null && (this.canvas.style.cursor = "none");
  }
  showCursor() {
    this.canvas !== null && (this.canvas.style.cursor = this.originalCursor ?? "");
  }
  handlePointerMove(t) {
    if (t.pointerType === "mouse") {
      const i = this.slots[0], r = i.valid;
      i.pointerId = t.pointerId, i.pointerType = "mouse", i.valid = true, this.updateSlotPosition(i, t.clientX, t.clientY), r || i.prevPos.copyFrom(i.pos);
      return;
    }
    const e = this.lookupSlotByPointerId(t.pointerId);
    e !== null && this.updateSlotPosition(e, t.clientX, t.clientY);
  }
  handlePointerDown(t) {
    if (t.pointerType === "mouse") {
      const r = this.slots[0], s = r.valid;
      r.pointerId = t.pointerId, r.pointerType = "mouse", r.valid = true, this.updateSlotPosition(r, t.clientX, t.clientY), this.setMouseButton(r, t.button, true), s || r.prevPos.copyFrom(r.pos);
      return;
    }
    if (this.pointerIdToSlot.has(t.pointerId)) return;
    const e = this.allocateTouchSlot();
    if (e === -1) return;
    const i = this.slots[e];
    i !== void 0 && (i.pointerId = t.pointerId, i.pointerType = t.pointerType === "pen" ? "pen" : "touch", i.valid = true, i.a = true, this.updateSlotPosition(i, t.clientX, t.clientY), i.prevPos.copyFrom(i.pos), this.pointerIdToSlot.set(t.pointerId, e), this.canvas?.setPointerCapture(t.pointerId));
  }
  handlePointerUp(t) {
    if (t.pointerType === "mouse") {
      const r = this.slots[0];
      this.updateSlotPosition(r, t.clientX, t.clientY), this.setMouseButton(r, t.button, false);
      return;
    }
    const e = this.pointerIdToSlot.get(t.pointerId);
    if (e === void 0) return;
    const i = this.slots[e];
    i !== void 0 && this.updateSlotPosition(i, t.clientX, t.clientY), this.freeSlot(e);
  }
  handlePointerCancel(t) {
    if (t.pointerType === "mouse") {
      this.deactivateMouseSlot();
      return;
    }
    const e = this.pointerIdToSlot.get(t.pointerId);
    e !== void 0 && this.freeSlot(e);
  }
  handlePointerLeave(t) {
    if (t.pointerType === "mouse") {
      this.deactivateMouseSlot();
      return;
    }
    const e = this.pointerIdToSlot.get(t.pointerId);
    e !== void 0 && this.freeSlot(e);
  }
  handleWheel(t) {
    t.preventDefault();
    let e = t.deltaY;
    t.deltaMode === 1 ? e *= Ur : t.deltaMode === 2 && (e *= window.innerHeight), this.scrollDeltaY += e;
  }
  createEmptySlot() {
    return {
      pointerId: null,
      pointerType: null,
      valid: false,
      pos: new g(0, 0),
      prevPos: new g(0, 0),
      a: false,
      b: false,
      c: false,
      d: false,
      prevA: false,
      prevB: false,
      prevC: false,
      prevD: false
    };
  }
  resetSlot(t) {
    t.pointerId = null, t.pointerType = null, t.valid = false, t.pos.set(0, 0), t.prevPos.set(0, 0), t.a = false, t.b = false, t.c = false, t.d = false, t.prevA = false, t.prevB = false, t.prevC = false, t.prevD = false;
  }
  allocateTouchSlot() {
    for (let t = 1; t < 4; t++) if (this.slots[t]?.pointerId === null) return t;
    return -1;
  }
  freeSlot(t) {
    const e = this.slots[t];
    e !== void 0 && (e.pointerId !== null && (this.canvas?.hasPointerCapture(e.pointerId) && this.canvas.releasePointerCapture(e.pointerId), this.pointerIdToSlot.delete(e.pointerId)), e.pointerId = null, e.pointerType = null, e.valid = false, e.a = false, e.b = false, e.c = false, e.d = false);
  }
  deactivateMouseSlot() {
    const t = this.slots[0];
    t.pointerId !== null && this.pointerIdToSlot.delete(t.pointerId), t.pointerId = null, t.pointerType = null, t.valid = false, t.a = false, t.b = false, t.c = false, t.d = false;
  }
  setMouseButton(t, e, i) {
    switch (e) {
      case 0:
        t.a = i;
        break;
      case 2:
        t.b = i;
        break;
      case 1:
        t.c = i;
        break;
      case 3:
      case 4:
        t.d = i;
        break;
      default:
        break;
    }
  }
  updateSlotPosition(t, e, i) {
    const r = this.canvas, s = this.displaySize;
    if (r === null || s === null) return;
    const n = r.getBoundingClientRect();
    if (n.width === 0 || n.height === 0) return;
    const a = Math.max(0, Math.min(Math.floor((e - n.left) / n.width * s.x), s.x - 1)), o = Math.max(0, Math.min(Math.floor((i - n.top) / n.height * s.y), s.y - 1));
    t.pos.set(a, o);
  }
  getSlotOrNull(t) {
    return !Number.isInteger(t) || t < 0 || t >= 4 ? null : this.slots[t] ?? null;
  }
  lookupSlotByPointerId(t) {
    const e = this.pointerIdToSlot.get(t);
    return e === void 0 ? null : this.slots[e] ?? null;
  }
};
var _a4;
var Gr = (_a4 = class {
  constructor(e, i, r) {
    __publicField(this, "canvas");
    __publicField(this, "displaySize");
    __publicField(this, "outputSize");
    __publicField(this, "outputCtx", null);
    __publicField(this, "logicalCanvas", null);
    __publicField(this, "logicalCtx", null);
    __publicField(this, "palette", null);
    __publicField(this, "clearPaletteIndex", 0);
    __publicField(this, "cameraOffset", g.zero());
    __publicField(this, "commands", []);
    __publicField(this, "framePixels");
    __publicField(this, "imageData", null);
    __publicField(this, "pendingCapture", null);
    this.canvas = e, this.displaySize = i.clone(), this.outputSize = (r ?? i).clone(), this.framePixels = new Uint8ClampedArray(this.displaySize.x * this.displaySize.y * 4);
  }
  async init() {
    return this.canvas.width = this.outputSize.x, this.canvas.height = this.outputSize.y, this.outputCtx = this.canvas.getContext("2d"), !this.outputCtx || (this.outputCtx.imageSmoothingEnabled = false, this.logicalCanvas = this.createLogicalCanvas(), this.logicalCtx = this.logicalCanvas.getContext("2d"), !this.logicalCtx) ? false : (this.logicalCtx.imageSmoothingEnabled = false, "createImageData" in this.logicalCtx ? this.imageData = this.logicalCtx.createImageData(this.displaySize.x, this.displaySize.y) : this.imageData = new ImageData(this.displaySize.x, this.displaySize.y), true);
  }
  setPalette(e) {
    this.palette = e, this.clearPaletteIndex >= this.palette.size && (this.clearPaletteIndex = 0);
  }
  getPalette() {
    return this.palette?.clone() ?? null;
  }
  beginFrame() {
    if (!this.palette) throw new Error(k());
    this.commands.length = 0;
  }
  setClearColor(e) {
    this.clearPaletteIndex = e;
  }
  endFrame() {
    const e = this.resolveClearColor();
    this.fillFrame(e.r, e.g, e.b, e.a);
    for (const i of this.commands) this.replayCommand(i);
    this.presentFrame(), this.resolvePendingCapture(), this.commands.length = 0;
  }
  drawRectFill(e, i) {
    this.commands.push({
      kind: "rectFill",
      x0: e.x,
      y0: e.y,
      width: e.width,
      height: e.height,
      paletteIndex: i,
      cameraX: this.cameraOffset.x,
      cameraY: this.cameraOffset.y
    });
  }
  drawRectFillOnTop(e, i) {
    this.drawRectFill(e, i);
  }
  drawPixel(e, i) {
    this.drawRectFill(new P(e.x, e.y, 1, 1), i);
  }
  drawLine(e, i, r) {
    this.commands.push({
      kind: "line",
      x0: e.x,
      y0: e.y,
      x1: i.x,
      y1: i.y,
      paletteIndex: r,
      cameraX: this.cameraOffset.x,
      cameraY: this.cameraOffset.y
    });
  }
  drawRect(e, i) {
    this.commands.push({
      kind: "rect",
      x0: e.x,
      y0: e.y,
      width: e.width,
      height: e.height,
      paletteIndex: i,
      cameraX: this.cameraOffset.x,
      cameraY: this.cameraOffset.y
    });
  }
  clearRect(e, i) {
    this.drawRectFill(e, i);
  }
  drawSprite(e, i, r, s = 0) {
    this.commands.push({
      kind: "sprite",
      spriteSheet: e,
      srcRect: i.clone(),
      destPos: r.clone(),
      paletteOffset: s,
      cameraX: this.cameraOffset.x,
      cameraY: this.cameraOffset.y
    });
  }
  drawBitmapText(e, i, r, s = 0) {
    this.commands.push({
      kind: "bitmapText",
      font: e,
      pos: i.clone(),
      text: r,
      paletteOffset: s,
      cameraX: this.cameraOffset.x,
      cameraY: this.cameraOffset.y
    });
  }
  drawBitmapTextOnTop(e, i, r, s = 0) {
    this.drawBitmapText(e, i, r, s);
  }
  captureFrame() {
    return this.pendingCapture && this.pendingCapture.reject(/* @__PURE__ */ new Error("A capture is already in progress. Wait for the first captureFrame() to finish before requesting another.")), new Promise((e, i) => {
      this.pendingCapture = {
        resolve: e,
        reject: i
      };
    });
  }
  setCameraOffset(e) {
    this.cameraOffset = e.clone();
  }
  getCameraOffset() {
    return this.cameraOffset.clone();
  }
  resetCamera() {
    this.cameraOffset = g.zero();
  }
  addEffect(e) {
    throw new Error(_a4.EFFECTS_UNSUPPORTED_MESSAGE);
  }
  removeEffect(e) {
    throw new Error(_a4.EFFECTS_UNSUPPORTED_MESSAGE);
  }
  clearEffects() {
    throw new Error(_a4.EFFECTS_UNSUPPORTED_MESSAGE);
  }
  createLogicalCanvas() {
    if (typeof OffscreenCanvas < "u") return new OffscreenCanvas(this.displaySize.x, this.displaySize.y);
    const e = document.createElement("canvas");
    return e.width = this.displaySize.x, e.height = this.displaySize.y, e;
  }
  fillFrame(e, i, r, s) {
    for (let n = 0; n < this.framePixels.length; n += 4)
      this.framePixels[n] = e, this.framePixels[n + 1] = i, this.framePixels[n + 2] = r, this.framePixels[n + 3] = s;
  }
  replayCommand(e) {
    switch (e.kind) {
      case "rectFill":
        this.rasterRectFill(e.x0, e.y0, e.width, e.height, e.paletteIndex, e.cameraX, e.cameraY);
        return;
      case "rect":
        this.rasterRect(e.x0, e.y0, e.width, e.height, e.paletteIndex, e.cameraX, e.cameraY);
        return;
      case "line":
        this.rasterLine(e.x0, e.y0, e.x1, e.y1, e.paletteIndex, e.cameraX, e.cameraY);
        return;
      case "sprite":
        this.rasterSprite(e);
        return;
      case "bitmapText":
        this.rasterBitmapText(e);
        return;
    }
  }
  rasterRectFill(e, i, r, s, n, a, o) {
    const l = this.resolvePrimitiveColor(n);
    if (!l || r <= 0 || s <= 0) return;
    const h = Math.max(0, e - a), c = Math.max(0, i - o), u = Math.min(this.displaySize.x, e - a + r), d = Math.min(this.displaySize.y, i - o + s);
    for (let m = c; m < d; m++) for (let x = h; x < u; x++) this.writePixel(x, m, l.r, l.g, l.b, 255);
  }
  rasterRect(e, i, r, s, n, a, o) {
    if (r <= 0 || s <= 0) return;
    const l = e + r - 1, h = i + s - 1;
    this.rasterLine(e, i, l, i, n, a, o), this.rasterLine(e, h, l, h, n, a, o), this.rasterLine(e, i + 1, e, h - 1, n, a, o), this.rasterLine(l, i + 1, l, h - 1, n, a, o);
  }
  rasterLine(e, i, r, s, n, a, o) {
    const l = this.resolvePrimitiveColor(n);
    if (!l) return;
    let h = e - a, c = i - o;
    const u = r - a, d = s - o, m = Math.abs(u - h), x = Math.abs(d - c), v = h < u ? 1 : -1, B = c < d ? 1 : -1;
    let S = m - x;
    for (; this.writePixel(h, c, l.r, l.g, l.b, 255), !(h === u && c === d); ) {
      const N = S * 2;
      N > -x && (S -= x, h += v), N < m && (S += m, c += B);
    }
  }
  rasterSprite(e) {
    const i = e.spriteSheet.getIndexedPixels(), r = e.spriteSheet.width, s = e.spriteSheet.height, n = e.srcRect, a = e.destPos, o = Ni(n, r, s);
    if (o === null) return;
    const l = o.x - n.x, h = o.y - n.y;
    for (let c = 0; c < o.height; c++) for (let u = 0; u < o.width; u++) {
      const d = o.x + u, m = i[(o.y + c) * r + d] ?? 0;
      if (m === 0) continue;
      const x = m + e.paletteOffset >>> 0, v = this.resolveSpriteColor(x), B = a.x + l + u - e.cameraX, S = a.y + h + c - e.cameraY;
      this.writePixel(B, S, v.r, v.g, v.b, 255);
    }
  }
  rasterBitmapText(e) {
    let i = e.pos.x;
    for (const r of e.text) {
      const s = e.font.getGlyph(r);
      s && (this.rasterSprite({
        kind: "sprite",
        spriteSheet: e.font.getSpriteSheet(),
        srcRect: s.rect,
        destPos: new g(i + s.offsetX, e.pos.y + s.offsetY),
        paletteOffset: e.paletteOffset,
        cameraX: e.cameraX,
        cameraY: e.cameraY
      }), i += s.advance);
    }
  }
  writePixel(e, i, r, s, n, a) {
    if (e < 0 || i < 0 || e >= this.displaySize.x || i >= this.displaySize.y) return;
    const o = (i * this.displaySize.x + e) * 4;
    this.framePixels[o] = r, this.framePixels[o + 1] = s, this.framePixels[o + 2] = n, this.framePixels[o + 3] = a;
  }
  resolvePrimitiveColor(e) {
    if (!this.palette || e >= this.palette.size) return null;
    const i = this.palette.get(e);
    return i.a === 0 ? null : i;
  }
  resolveSpriteColor(e) {
    return !this.palette || e >= this.palette.size ? E.black : this.palette.get(e);
  }
  resolveClearColor() {
    if (!this.palette) return E.black;
    try {
      return this.palette.get(this.clearPaletteIndex);
    } catch {
      return E.black;
    }
  }
  presentFrame() {
    !this.logicalCtx || !this.outputCtx || !this.imageData || !this.logicalCanvas || (this.imageData.data.set(this.framePixels), this.logicalCtx.putImageData(this.imageData, 0, 0), this.outputCtx.clearRect(0, 0, this.outputSize.x, this.outputSize.y), this.outputCtx.drawImage(this.logicalCanvas, 0, 0, this.outputSize.x, this.outputSize.y));
  }
  resolvePendingCapture() {
    if (!this.pendingCapture) return;
    if (typeof this.canvas.toBlob != "function") {
      this.pendingCapture.reject(/* @__PURE__ */ new Error("Can't save this frame - your browser doesn't support canvas image export. Try Chrome or Edge.")), this.pendingCapture = null;
      return;
    }
    const e = this.pendingCapture;
    this.pendingCapture = null, this.canvas.toBlob((i) => {
      if (!i) {
        e.reject(/* @__PURE__ */ new Error("Can't save this frame - something went wrong exporting the canvas image. Try again on the next frame."));
        return;
      }
      e.resolve(i);
    }, "image/png");
  }
}, __publicField(_a4, "EFFECTS_UNSUPPORTED_MESSAGE", "The software renderer doesn't support fullscreen effects. To use post-process effects, set backend to 'webgpu' in configure()."), _a4);
var ae = 0.12;
var _r = 1e3;
var _e2, _t2, _i2, _a5;
var Dr = (_a5 = class {
  constructor(t) {
    __privateAdd(this, _e2, null);
    __privateAdd(this, _t2, null);
    __privateAdd(this, _i2);
    __privateSet(this, _i2, t);
  }
  sample() {
    const t = performance.now();
    if (__privateGet(this, _e2) === null) {
      __privateSet(this, _e2, t), __privateSet(this, _t2, __privateGet(this, _i2));
      return;
    }
    const e = (t - __privateGet(this, _e2)) / _r;
    if (__privateSet(this, _e2, t), e <= 0) return;
    __privateGet(this, _t2) === null && __privateSet(this, _t2, __privateGet(this, _i2));
    const i = 1 / e;
    __privateSet(this, _t2, __privateGet(this, _t2) + (i - __privateGet(this, _t2)) * ae);
  }
  get measuredFps() {
    return Math.round(__privateGet(this, _t2) ?? __privateGet(this, _i2));
  }
}, _e2 = new WeakMap(), _t2 = new WeakMap(), _i2 = new WeakMap(), _a5);
var kr = /^Blit-Tech Demo\s+.+?\s+-\s+(.+)$/;
function Nr(t) {
  const e = typeof t == "string" ? t.trim() : "";
  if (e.length === 0) return "Demo";
  const i = e.match(kr);
  return i ? `${i[1]} Demo` : e;
}
function Lr(t, e, i) {
  return {
    displayWidth: t,
    displayHeight: e,
    lineHeight: i,
    bottomTextY: e - i - -1,
    topTextY: 0,
    toggleRect: new P(0, e - 48, 48, 48)
  };
}
function Vr(t, e) {
  return e.contains(t);
}
function $t(t, e) {
  const i = t.length * 6;
  return Math.max(3, e - i - 3 + 1);
}
function Ht() {
  return 3;
}
function $r(t) {
  return t.length * 6;
}
function Se(t) {
  return t > 0 ? t - 1 : 0;
}
function Yt(t) {
  return t - 13;
}
function Hr(t, e) {
  return Yt(t) - 1 - e;
}
function Yr() {
  return {
    titleBar: new P(0, 0, 0, 13),
    timingChart: new P(0, 0, 0, 0),
    metricsBar: new P(0, 0, 0, 13),
    timingTextBar: new P(0, 0, 0, 13),
    customBars: [],
    paletteBand: new P(0, 0, 0, 0),
    hintBar: new P(0, 0, 0, 13),
    toggleRect: new P(0, 0, 0, 0),
    topLeftPos: new g(3, 0),
    topRightPos: new g(0, 0),
    topMetricsPos: new g(3, 0),
    topTimingPos: new g(3, 0),
    hintLabelPos: new g(0, 0)
  };
}
function Xr(t, e) {
  const i = Yt(e);
  if (t.statsOverlayPaletteView && t.paletteGrid !== void 0) {
    const r = t.paletteGrid.totalHeight;
    return {
      paletteBandHeight: r,
      footerStackTopY: Hr(e, r),
      hintBarTopY: i
    };
  }
  return {
    paletteBandHeight: 0,
    footerStackTopY: i,
    hintBarTopY: i
  };
}
function Wr(t, e, i) {
  for (; t.customBars.length < e; ) t.customBars.push(new P(0, 0, i, 13));
}
function qr(t, e, i, r, s) {
  const { displayWidth: n, displayHeight: a } = t, { paletteBandHeight: o, footerStackTopY: l, hintBarTopY: h } = Xr(t, a);
  e.hintBar.x = 0, e.hintBar.y = h, e.hintBar.width = n, e.hintBar.height = 13, e.paletteBand.x = 0, e.paletteBand.y = l, e.paletteBand.width = n, e.paletteBand.height = o, Wr(e, t.customRowCount, n);
  for (let u = 0; u < t.customRowCount; u++) {
    const d = e.customBars[u];
    if (d === void 0) continue;
    const m = l - (u + 1) * 14;
    d.x = 0, d.y = m, d.width = n, d.height = 13;
  }
  let c = 0;
  if (e.titleBar.x = 0, e.titleBar.y = c, e.titleBar.width = n, e.titleBar.height = 13, c += 14, t.timingChartEnabled) {
    const u = t.timingChartHeight > 0 ? t.timingChartHeight : 22;
    e.timingChart.x = 0, e.timingChart.y = c, e.timingChart.width = n, e.timingChart.height = u, c += u + 1;
  } else
    e.timingChart.x = 0, e.timingChart.y = c, e.timingChart.width = n, e.timingChart.height = 0;
  return e.metricsBar.x = 0, e.metricsBar.y = c, e.metricsBar.width = n, e.metricsBar.height = 13, c += 14, e.timingTextBar.x = 0, e.timingTextBar.y = c, e.timingTextBar.width = n, e.timingTextBar.height = 13, e.toggleRect.x = s.x, e.toggleRect.y = s.y, e.toggleRect.width = s.width, e.toggleRect.height = s.height, e.topLeftPos.x = 3, e.topLeftPos.y = 0, e.topRightPos.x = $t(i, n), e.topRightPos.y = 0, e.topMetricsPos.x = 3, e.topMetricsPos.y = e.metricsBar.y + 0, e.topTimingPos.x = 3, e.topTimingPos.y = e.timingTextBar.y + 0, e.hintLabelPos.x = Ht(), e.hintLabelPos.y = r, e;
}
function Kr(t, e, i, r) {
  return {
    displayWidth: t,
    displayHeight: e,
    lineHeight: i,
    customRowCount: r,
    timingChartEnabled: false,
    timingChartHeight: 22,
    statsOverlayPaletteView: false
  };
}
var _e3, _t3, _jr_instances, i_fn, _a6;
var jr = (_a6 = class {
  constructor() {
    __privateAdd(this, _jr_instances);
    __privateAdd(this, _e3, []);
    __privateAdd(this, _t3, []);
  }
  drawTopBars(t, e, i) {
    t.drawRectFillOnTop(e.titleBar, i), e.timingChart.height > 0 && t.drawRectFillOnTop(e.timingChart, i), t.drawRectFillOnTop(e.metricsBar, i), t.drawRectFillOnTop(e.timingTextBar, i);
  }
  drawPaletteBandFill(t, e, i) {
    e.paletteBand.height > 0 && t.drawRectFillOnTop(e.paletteBand, i);
  }
  drawHintBarFill(t, e, i) {
    t.drawRectFillOnTop(e.hintBar, i);
  }
  drawHintLabel(t, e, i, r, s) {
    const n = Se(r);
    t.drawBitmapTextOnTop(e, i.hintLabelPos, s, n);
  }
  drawTopLabels(t, e, i, r, s, n, a, o) {
    const l = Se(r.textIndex);
    t.drawBitmapTextOnTop(e, i.topLeftPos, s, l), t.drawBitmapTextOnTop(e, i.topRightPos, n, l), t.drawBitmapTextOnTop(e, i.topMetricsPos, a, l), t.drawBitmapTextOnTop(e, i.topTimingPos, o, l);
  }
  drawCustomRows(t, e, i, r, s) {
    const n = r.length;
    if (n === 0) return;
    __privateMethod(this, _jr_instances, i_fn).call(this, n);
    const a = i.titleBar.width;
    for (let o = 0; o < n; o++) {
      const l = r[o], h = i.customBars[o], c = __privateGet(this, _e3)[o], u = __privateGet(this, _t3)[o];
      if (l === void 0 || h === void 0 || c === void 0 || u === void 0) continue;
      const d = l.barPaletteIndex ?? s.barIndex, m = Se(l.textPaletteIndex ?? s.textIndex), x = h.y;
      c.y = x + 0, t.drawRectFillOnTop(h, d), t.drawBitmapTextOnTop(e, c, l.leftText, m);
      const v = l.rightText;
      v !== void 0 && v.length > 0 && (u.y = x + 0, u.x = $t(v, a), t.drawBitmapTextOnTop(e, u, v, m));
    }
  }
}, _e3 = new WeakMap(), _t3 = new WeakMap(), _jr_instances = new WeakSet(), i_fn = function(t) {
  for (; __privateGet(this, _e3).length < t; )
    __privateGet(this, _e3).push(new g(3, 0)), __privateGet(this, _t3).push(new g(0, 0));
}, _a6);
var Zr = {
  cols: 0,
  rows: 0,
  swatchSize: 0,
  gap: 0,
  totalHeight: 0
};
function Jr(t, e, i) {
  return t <= 0 ? 0 : t * e + (t - 1) * i;
}
function Qr(t, e, i) {
  return t <= 0 ? 0 : t * e + (t - 1) * i;
}
function es(t, e, i, r, s) {
  const n = t - 6;
  let a = Math.max(1, r);
  for (s !== void 0 && s > 0 && (a = Math.min(a, s)); a > 1; ) {
    if (Jr(a, e, i) <= n) return a;
    a = Math.floor(a / 2);
  }
  return 1;
}
function ts(t, e = 7, i = 256, r = 1, s) {
  if (i <= 0) return {
    cols: 0,
    rows: 0,
    swatchSize: e,
    gap: r,
    totalHeight: 0
  };
  const n = es(t, e, r, i, s), a = Math.ceil(i / n);
  return {
    cols: n,
    rows: a,
    swatchSize: e,
    gap: r,
    totalHeight: Qr(a, e, r) + 6
  };
}
function is(t, e, i, r, s, n, a, o) {
  return !(s >= t + i || s + a <= t || n >= e + r || n + o <= e);
}
function rs(t, e, i, r) {
  return is(t, e, i, i, r.x, r.y, r.width, r.height);
}
var U = {
  bottomTextY: NaN,
  displayWidth: NaN,
  lineHeight: NaN,
  rect: new P()
};
function ss(t, e, i) {
  if (U.bottomTextY === t && U.displayWidth === e && U.lineHeight === i) return U.rect;
  const r = Ht();
  return U.bottomTextY = t, U.displayWidth = e, U.lineHeight = i, U.rect.set(r, t, $r("[~]"), i), U.rect;
}
var ns = 3;
var ot = {
  swatch: new P(),
  marker: new P()
};
function as(t, e, i, r) {
  if (r <= 0) {
    t.set(e, i, 0, 0);
    return;
  }
  const s = Math.max(1, Math.min(ns, r - 4)), n = Math.floor((r - s) / 2);
  t.set(e + n, i + n, s, s);
}
function os(t, e, i, r, s, n) {
  s <= 0 || (as(e, i, r, s), !(e.width <= 0 || e.height <= 0) && t.drawRectFillOnTop(e, n));
}
function ls(t, e) {
  return e > 0 && e < t.length && t[e] === 1;
}
function hs(t, e, i, r, s, n, a, o, l) {
  ls(o, a) ? (e.set(r, s, n, n), t.drawRectFillOnTop(e, a)) : os(t, i, r, s, n, l);
}
function cs(t, e, i, r, s, n, a) {
  const { cols: o, swatchSize: l, gap: h } = r, c = e.x + 3, u = e.y + 3, d = ot.swatch, m = ot.marker;
  for (let x = 0; x < i; x++) {
    const v = x % o, B = Math.floor(x / o), S = c + v * (l + h), N = u + B * (l + h);
    rs(S, N, l, s) || hs(t, d, m, S, N, l, x, n, a);
  }
}
var _e4, _a7;
var us = (_a7 = class {
  constructor(t = false) {
    __privateAdd(this, _e4);
    __privateSet(this, _e4, t);
  }
  get enabled() {
    return __privateGet(this, _e4);
  }
  draw(t, e, i, r, s, n, a, o, l) {
    if (!__privateGet(this, _e4) || i === null || r.cols <= 0) return;
    const h = ss(s, n, a);
    cs(t, e, i.size, r, h, o, l);
  }
}, _e4 = new WeakMap(), _a7);
function fs(t, e) {
  return {
    updateBarIndex: e?.updateBarPaletteIndex ?? t?.barPaletteIndex ?? 1,
    renderBarIndex: e?.renderBarPaletteIndex ?? t?.textPaletteIndex ?? 2,
    warningBarIndex: e?.warningPaletteIndex ?? 3,
    errorBarIndex: e?.errorPaletteIndex ?? 4,
    eventBarIndex: e?.eventPaletteIndex ?? 5
  };
}
function ds(t, e, i) {
  if (e <= 0 || t <= 0 || i <= 0) return 0;
  const r = Math.floor(t * e / i);
  return Math.min(e, Math.max(1, r));
}
var _e5, _t4, _i3, _r2, _n, _s, _a8, _ps_instances, l_fn, _a9;
var ps = (_a9 = class {
  constructor(t = false) {
    __privateAdd(this, _ps_instances);
    __privateAdd(this, _e5);
    __privateAdd(this, _t4, 0);
    __privateAdd(this, _i3, 0);
    __privateAdd(this, _r2, 0);
    __privateAdd(this, _n, new Float32Array(0));
    __privateAdd(this, _s, new Float32Array(0));
    __privateAdd(this, _a8, new P(0, 0, 1, 1));
    __privateSet(this, _e5, t);
  }
  get enabled() {
    return __privateGet(this, _e5);
  }
  reset(t) {
    if (t <= 0) {
      __privateSet(this, _t4, 0), __privateSet(this, _i3, 0), __privateSet(this, _r2, 0);
      return;
    }
    t !== __privateGet(this, _t4) && (__privateSet(this, _t4, t), __privateSet(this, _i3, 0), __privateSet(this, _r2, 0), __privateSet(this, _n, new Float32Array(t)), __privateSet(this, _s, new Float32Array(t)));
  }
  sample(t) {
    if (!__privateGet(this, _e5) || __privateGet(this, _t4) <= 0) return;
    const e = __privateGet(this, _i3);
    __privateGet(this, _n)[e] = Math.max(0, t.updateMs), __privateGet(this, _s)[e] = Math.max(0, t.renderMs), __privateSet(this, _i3, (__privateGet(this, _i3) + 1) % __privateGet(this, _t4)), __privateSet(this, _r2, Math.min(__privateGet(this, _r2) + 1, __privateGet(this, _t4)));
  }
  draw(t, e, i) {
    if (!__privateGet(this, _e5) || e.width <= 0 || e.height <= 0 || (this.reset(e.width), __privateGet(this, _r2) <= 0)) return;
    const r = e.y + e.height - 1;
    for (let s = 0; s < __privateGet(this, _r2); s++) {
      const n = __privateGet(this, _r2) < __privateGet(this, _t4) ? s : (__privateGet(this, _i3) + s) % __privateGet(this, _t4), a = __privateGet(this, _n)[n] ?? 0, o = __privateGet(this, _s)[n] ?? 0, l = e.x + s;
      __privateMethod(this, _ps_instances, l_fn).call(this, t, l, r, o, e, i.renderBarIndex), __privateMethod(this, _ps_instances, l_fn).call(this, t, l, r, a, e, i.updateBarIndex);
    }
  }
}, _e5 = new WeakMap(), _t4 = new WeakMap(), _i3 = new WeakMap(), _r2 = new WeakMap(), _n = new WeakMap(), _s = new WeakMap(), _a8 = new WeakMap(), _ps_instances = new WeakSet(), l_fn = function(t, e, i, r, s, n) {
  const a = ds(r, s.height, 16);
  if (a <= 0) return;
  const o = Math.max(s.y, i - a + 1);
  __privateGet(this, _a8).set(e, o, 1, 1), t.drawRectFillOnTop(__privateGet(this, _a8), n);
}, _a9);
var _e6, _t5, _a10;
var ms = (_a10 = class {
  constructor(t = false, e = true) {
    __privateAdd(this, _e6);
    __privateAdd(this, _t5);
    __privateSet(this, _e6, t), __privateSet(this, _t5, e);
  }
  get bodyVisible() {
    return __privateGet(this, _e6);
  }
  handleToggle(t, e, i, r) {
    if (__privateGet(this, _t5)) {
      if (e?.isKeyPressed("Backquote", void 0, i)) {
        __privateSet(this, _e6, !__privateGet(this, _e6));
        return;
      }
      if (t) {
        for (let s = 0; s < 4; s++)
          if (t.isButtonPressed(20, s) && Vr(t.getPos(s), r)) {
            __privateSet(this, _e6, !__privateGet(this, _e6));
            return;
          }
      }
    }
  }
}, _e6 = new WeakMap(), _t5 = new WeakMap(), _a10);
var _e7, _t6, _i4, _r3, _n2, _s2, _a11;
var gs = (_a11 = class {
  constructor() {
    __privateAdd(this, _e7, false);
    __privateAdd(this, _t6, 0);
    __privateAdd(this, _i4, 0);
    __privateAdd(this, _r3, 0);
    __privateAdd(this, _n2, 0);
    __privateAdd(this, _s2, 0);
  }
  sample(t) {
    const e = Math.max(0, t.frameMs), i = Math.max(0, t.updateMs), r = Math.max(0, t.renderMs);
    __privateGet(this, _e7) ? (__privateSet(this, _t6, __privateGet(this, _t6) + (e - __privateGet(this, _t6)) * ae), __privateSet(this, _i4, __privateGet(this, _i4) + (i - __privateGet(this, _i4)) * ae), __privateSet(this, _r3, __privateGet(this, _r3) + (r - __privateGet(this, _r3)) * ae)) : (__privateSet(this, _t6, e), __privateSet(this, _i4, i), __privateSet(this, _r3, r), __privateSet(this, _e7, true)), __privateSet(this, _n2, Math.max(0, Math.floor(t.updateSteps))), __privateSet(this, _s2, Math.max(0, Math.floor(t.drawCalls)));
  }
  get frameMs() {
    return __privateGet(this, _t6);
  }
  get updateMs() {
    return __privateGet(this, _i4);
  }
  get renderMs() {
    return __privateGet(this, _r3);
  }
  get updateSteps() {
    return __privateGet(this, _n2);
  }
  get drawCalls() {
    return __privateGet(this, _s2);
  }
}, _e7 = new WeakMap(), _t6 = new WeakMap(), _i4 = new WeakMap(), _r3 = new WeakMap(), _n2 = new WeakMap(), _s2 = new WeakMap(), _a11);
var xs = new Uint8Array(0);
var _e8, _t7, _i5, _r4, _n3, _s3, _a12, _l, _o, _h, _p, _m, _u, _g, _x, _f, _c, _d, _ys_instances, y_fn, v_fn, w_fn, b_fn, T_fn, _a13;
var ys = (_a13 = class {
  constructor(t, e, i, r, s, n = false, a, o = false, l, h, c = false, u = true, d = true) {
    __privateAdd(this, _ys_instances);
    __privateAdd(this, _e8);
    __privateAdd(this, _t7);
    __privateAdd(this, _i5);
    __privateAdd(this, _r4);
    __privateAdd(this, _n3);
    __privateAdd(this, _s3, new gs());
    __privateAdd(this, _a12);
    __privateAdd(this, _l);
    __privateAdd(this, _o, new jr());
    __privateAdd(this, _h);
    __privateAdd(this, _p);
    __privateAdd(this, _m);
    __privateAdd(this, _u);
    __privateAdd(this, _g);
    __privateAdd(this, _x, Yr());
    __privateAdd(this, _f, {
      barIndex: 1,
      textIndex: 2
    });
    __privateAdd(this, _c, 1);
    __privateAdd(this, _d, 2);
    __privateSet(this, _e8, t), __privateSet(this, _t7, e), __privateSet(this, _r4, i), __privateSet(this, _n3, new Dr(__privateGet(this, _r4))), __privateSet(this, _c, s?.barPaletteIndex ?? 1), __privateSet(this, _d, s?.textPaletteIndex ?? 2), __privateSet(this, _i5, `${r} | ${t.displayWidth}x${t.displayHeight}`), __privateSet(this, _m, fs(s, l)), __privateSet(this, _p, h ?? 22), __privateSet(this, _h, new ps(o)), __privateSet(this, _u, new us(n)), __privateSet(this, _g, a), __privateSet(this, _a12, new ms(c, d)), __privateSet(this, _l, u), o && __privateGet(this, _h).reset(t.displayWidth);
  }
  get bodyVisible() {
    return __privateGet(this, _a12).bodyVisible;
  }
  get tracksPaletteUsage() {
    return __privateGet(this, _u).enabled && __privateGet(this, _a12).bodyVisible;
  }
  handleToggle(t, e, i) {
    __privateGet(this, _a12).handleToggle(t, e, i, __privateGet(this, _e8).toggleRect);
  }
  updateAndRender(t, e, i, r, s, n, a, o, l = xs) {
    __privateMethod(this, _ys_instances, y_fn).call(this, a);
    const h = __privateGet(this, _a12).bodyVisible;
    if (!h && !__privateGet(this, _l)) return;
    h && __privateGet(this, _n3).sample();
    const c = h ? n?.() : void 0, { layoutConfig: u, plan: d } = __privateMethod(this, _ys_instances, w_fn).call(this, c?.length ?? 0, o);
    __privateMethod(this, _ys_instances, b_fn).call(this, t, () => {
      __privateMethod(this, _ys_instances, T_fn).call(this, t, e, d, u, h, c, o, l);
    });
  }
}, _e8 = new WeakMap(), _t7 = new WeakMap(), _i5 = new WeakMap(), _r4 = new WeakMap(), _n3 = new WeakMap(), _s3 = new WeakMap(), _a12 = new WeakMap(), _l = new WeakMap(), _o = new WeakMap(), _h = new WeakMap(), _p = new WeakMap(), _m = new WeakMap(), _u = new WeakMap(), _g = new WeakMap(), _x = new WeakMap(), _f = new WeakMap(), _c = new WeakMap(), _d = new WeakMap(), _ys_instances = new WeakSet(), y_fn = function(t) {
  t && (__privateGet(this, _s3).sample(t), __privateGet(this, _h).sample(t));
}, v_fn = function(t, e) {
  const i = __privateGet(this, _u).enabled, r = e?.size ?? 256, s = i ? ts(__privateGet(this, _e8).displayWidth, void 0, r, void 0, __privateGet(this, _g)) : void 0;
  return {
    ...Kr(__privateGet(this, _e8).displayWidth, __privateGet(this, _e8).displayHeight, __privateGet(this, _e8).lineHeight, t),
    statsOverlayPaletteView: i,
    timingChartEnabled: __privateGet(this, _h).enabled,
    timingChartHeight: __privateGet(this, _p),
    ...s !== void 0 ? { paletteGrid: s } : {}
  };
}, w_fn = function(t, e) {
  const i = __privateMethod(this, _ys_instances, v_fn).call(this, t, e);
  return {
    layoutConfig: i,
    plan: qr(i, __privateGet(this, _x), __privateGet(this, _i5), __privateGet(this, _e8).bottomTextY, __privateGet(this, _e8).toggleRect)
  };
}, b_fn = function(t, e) {
  const i = t.getCameraOffset();
  t.resetCamera();
  try {
    e();
  } finally {
    t.setCameraOffset(i);
  }
}, T_fn = function(t, e, i, r, s, n, a, o) {
  if (__privateGet(this, _f).barIndex = __privateGet(this, _c), __privateGet(this, _f).textIndex = __privateGet(this, _d), s) {
    const l = __privateGet(this, _s3).updateSteps > 1 ? `x${__privateGet(this, _s3).updateSteps}` : "", h = `Present: ${__privateGet(this, _n3).measuredFps} FPS | Target: ${__privateGet(this, _r4)} FPS | Draw Calls: ${__privateGet(this, _s3).drawCalls}`, c = `Frame: ${__privateGet(this, _s3).frameMs.toFixed(1)}ms | update(): ${__privateGet(this, _s3).updateMs.toFixed(1)}ms${l} | render(): ${__privateGet(this, _s3).renderMs.toFixed(1)}ms`;
    __privateGet(this, _o).drawTopBars(t, i, __privateGet(this, _c)), __privateGet(this, _h).draw(t, i.timingChart, __privateGet(this, _m)), n !== void 0 && n.length > 0 && __privateGet(this, _o).drawCustomRows(t, e, i, n, __privateGet(this, _f)), __privateGet(this, _o).drawTopLabels(t, e, i, __privateGet(this, _f), __privateGet(this, _t7), __privateGet(this, _i5), h, c), __privateGet(this, _o).drawPaletteBandFill(t, i, __privateGet(this, _c)), __privateGet(this, _u).draw(t, i.paletteBand, a ?? null, r.paletteGrid ?? Zr, __privateGet(this, _e8).bottomTextY, __privateGet(this, _e8).displayWidth, __privateGet(this, _e8).lineHeight, o, __privateGet(this, _d));
  }
  __privateGet(this, _o).drawHintBarFill(t, i, __privateGet(this, _c)), __privateGet(this, _o).drawHintLabel(t, e, i, __privateGet(this, _d), "[~]");
}, _a13);
var lt = 256;
var le = 4;
function vs(t) {
  const e = t * le;
  return Math.ceil(e / lt) * lt;
}
function ws(t) {
  for (let e = 0; e < t.length; e += le) {
    const i = t[e] ?? 0;
    t[e] = t[e + 2] ?? 0, t[e + 2] = i;
  }
}
async function bs(t, e, i, r, s) {
  const n = e * le, a = new Uint8ClampedArray(e * i * le), o = new Uint8Array(t);
  for (let u = 0; u < i; u++) {
    const d = u * r, m = u * n;
    a.set(o.subarray(d, d + n), m);
  }
  s && ws(a);
  const l = new ImageData(a, e, i), h = new OffscreenCanvas(e, i), c = h.getContext("2d");
  if (!c) throw new Error("Failed to create 2D context on OffscreenCanvas");
  return c.putImageData(l, 0, 0), await h.convertToBlob({ type: "image/png" });
}
var Ts = class {
  constructor() {
    __publicField(this, "pendingResolve", null);
    __publicField(this, "pendingReject", null);
    __publicField(this, "stagingBuffer", null);
    __publicField(this, "captureWidth", 0);
    __publicField(this, "captureHeight", 0);
    __publicField(this, "paddedBytesPerRow", 0);
    __publicField(this, "isBGRA", false);
  }
  hasPendingCapture() {
    return this.pendingResolve !== null;
  }
  requestCapture() {
    return this.pendingResolve && (this.pendingReject?.(/* @__PURE__ */ new Error("[FrameCapture] Capture superseded by a new request")), this.cleanup()), new Promise((t, e) => {
      this.pendingResolve = t, this.pendingReject = e;
    });
  }
  executeCaptureInEncoder(t, e, i) {
    this.captureWidth = e.width, this.captureHeight = e.height, this.paddedBytesPerRow = vs(this.captureWidth), this.isBGRA = e.format === "bgra8unorm";
    const r = this.paddedBytesPerRow * this.captureHeight;
    this.stagingBuffer = t.createBuffer({
      label: "Frame Capture Staging",
      size: r,
      usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
    }), i.copyTextureToBuffer({ texture: e }, {
      buffer: this.stagingBuffer,
      bytesPerRow: this.paddedBytesPerRow,
      rowsPerImage: this.captureHeight
    }, {
      width: this.captureWidth,
      height: this.captureHeight
    });
  }
  async resolveCapture(t) {
    const e = this.pendingResolve, i = this.pendingReject, r = this.stagingBuffer;
    if (this.pendingResolve = null, this.pendingReject = null, this.stagingBuffer = null, !(!e || !i || !r))
      try {
        await t.queue.onSubmittedWorkDone(), await r.mapAsync(GPUMapMode.READ);
        const s = await bs(r.getMappedRange(), this.captureWidth, this.captureHeight, this.paddedBytesPerRow, this.isBGRA);
        r.unmap(), r.destroy(), e(s);
      } catch (s) {
        r.destroy(), i(s instanceof Error ? s : new Error(String(s)));
      }
  }
  cleanup() {
    this.pendingResolve = null, this.pendingReject = null, this.stagingBuffer && (this.stagingBuffer.destroy(), this.stagingBuffer = null);
  }
};
var De = `
struct VsOut {
    @builtin(position) pos: vec4<f32>,
    @location(0) uv: vec2<f32>,
}

@vertex
fn vs_main(@builtin(vertex_index) vid: u32) -> VsOut {
    var verts = array<vec2<f32>, 3>(
        vec2<f32>(-1.0, -1.0),
        vec2<f32>( 3.0, -1.0),
        vec2<f32>(-1.0,  3.0),
    );

    let xy = verts[vid];

    var out: VsOut;
    out.pos = vec4<f32>(xy, 0.0, 1.0);
    out.uv = vec2<f32>((xy.x + 1.0) * 0.5, 1.0 - (xy.y + 1.0) * 0.5);

    return out;
}
`;
var Ss = class {
  constructor() {
    __publicField(this, "device", null);
    __publicField(this, "pipeline", null);
    __publicField(this, "paletteBuffer", null);
    __publicField(this, "uniformBuffer", null);
    __publicField(this, "uniformData", new Float32Array(/* @__PURE__ */ new ArrayBuffer(16)));
    __publicField(this, "filterMode", "nearest");
    __publicField(this, "bindGroups", /* @__PURE__ */ new WeakMap());
    __publicField(this, "lastLogicalSizeX", -1);
    __publicField(this, "lastLogicalSizeY", -1);
    __publicField(this, "lastFilterLinear", -1);
  }
  init(t, e, i, r) {
    this.uniformBuffer?.destroy(), this.uniformBuffer = null, this.bindGroups = /* @__PURE__ */ new WeakMap(), this.device = t, this.filterMode = i, this.paletteBuffer = r, this.lastLogicalSizeX = -1, this.lastLogicalSizeY = -1, this.lastFilterLinear = -1;
    const s = t.createShaderModule({
      label: "PaletteResolveUpscalePass Shader",
      code: De + Ps
    });
    this.pipeline = t.createRenderPipeline({
      label: "PaletteResolveUpscalePass Pipeline",
      layout: "auto",
      vertex: {
        module: s,
        entryPoint: "vs_main"
      },
      fragment: {
        module: s,
        entryPoint: "fs_main",
        targets: [{ format: e }]
      },
      primitive: {
        topology: "triangle-list",
        cullMode: "none"
      }
    }), this.uniformBuffer = t.createBuffer({
      label: "PaletteResolveUpscalePass Uniforms",
      size: 16,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
  }
  encode(t, e, i, r) {
    if (!this.pipeline || !this.uniformBuffer || !this.device) throw new Error("PaletteResolveUpscalePass.encode: pass was not initialized.");
    const s = this.filterMode === "linear" ? 1 : 0;
    (r.x !== this.lastLogicalSizeX || r.y !== this.lastLogicalSizeY || s !== this.lastFilterLinear) && (this.lastLogicalSizeX = r.x, this.lastLogicalSizeY = r.y, this.lastFilterLinear = s, this.uniformData[0] = r.x, this.uniformData[1] = r.y, this.uniformData[2] = s, this.uniformData[3] = 0, this.device.queue.writeBuffer(this.uniformBuffer, 0, this.uniformData));
    const n = this.getOrCreateBindGroup(e), a = t.beginRenderPass({
      label: "PaletteResolveUpscalePass Pass",
      colorAttachments: [{
        view: i,
        clearValue: {
          r: 0,
          g: 0,
          b: 0,
          a: 0
        },
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    a.setPipeline(this.pipeline), a.setBindGroup(0, n), a.draw(3, 1, 0, 0), a.end();
  }
  dispose() {
    this.pipeline = null, this.paletteBuffer = null, this.uniformBuffer?.destroy(), this.uniformBuffer = null, this.device = null, this.lastLogicalSizeX = -1, this.lastLogicalSizeY = -1, this.lastFilterLinear = -1, this.bindGroups = /* @__PURE__ */ new WeakMap();
  }
  getOrCreateBindGroup(t) {
    const e = this.bindGroups.get(t);
    if (e) return e;
    if (!this.device || !this.pipeline || !this.uniformBuffer || !this.paletteBuffer) throw new Error("PaletteResolveUpscalePass.encode: pass was not initialized.");
    const i = this.device.createBindGroup({
      label: "PaletteResolveUpscalePass Bind Group",
      layout: this.pipeline.getBindGroupLayout(0),
      entries: [
        {
          binding: 0,
          resource: { buffer: this.uniformBuffer }
        },
        {
          binding: 1,
          resource: { buffer: this.paletteBuffer }
        },
        {
          binding: 2,
          resource: t
        }
      ]
    });
    return this.bindGroups.set(t, i), i;
  }
};
var Ps = `
struct Params {
    logicalSize: vec2<f32>,
    filterLinear: f32,
    _pad: f32,
}

struct Palette {
    colors: array<vec4<f32>, 256>,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<uniform> palette: Palette;
@group(0) @binding(2) var srcIndices: texture_2d<u32>;

fn resolve_premultiplied_coord(ic: vec2<i32>, lw: i32, lh: i32) -> vec4<f32> {
    let sx = clamp(ic.x, 0, lw - 1);
    let sy = clamp(ic.y, 0, lh - 1);
    let idx = textureLoad(srcIndices, vec2<i32>(sx, sy), 0).r;
    let color = palette.colors[idx];
    let a = color.a;
    if (a == 0.0) {
        return vec4<f32>(0.0, 0.0, 0.0, 0.0);
    }
    return vec4<f32>(color.rgb * a, a);
}

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
    let lw = max(i32(params.logicalSize.x), 1);
    let lh = max(i32(params.logicalSize.y), 1);
    let lwf = max(params.logicalSize.x, 1.0);
    let lhf = max(params.logicalSize.y, 1.0);

    if (params.filterLinear < 0.5) {
        let sx = clamp(i32(floor(in.uv.x * lwf)), 0, lw - 1);
        let sy = clamp(i32(floor(in.uv.y * lhf)), 0, lh - 1);
        let idx = textureLoad(srcIndices, vec2<i32>(sx, sy), 0).r;
        let color = palette.colors[idx];
        return vec4<f32>(color.rgb, color.a);
    }

    let px = in.uv.x * lwf - 0.5;
    let py = in.uv.y * lhf - 0.5;
    let x0 = i32(floor(px));
    let y0 = i32(floor(py));
    let x1 = x0 + 1;
    let y1 = y0 + 1;
    let fx = px - f32(x0);
    let fy = py - f32(y0);

    let c00 = resolve_premultiplied_coord(vec2<i32>(x0, y0), lw, lh);
    let c10 = resolve_premultiplied_coord(vec2<i32>(x1, y0), lw, lh);
    let c01 = resolve_premultiplied_coord(vec2<i32>(x0, y1), lw, lh);
    let c11 = resolve_premultiplied_coord(vec2<i32>(x1, y1), lw, lh);

    let top = mix(c00, c10, fx);
    let bot = mix(c01, c11, fx);
    let pm = mix(top, bot, fy);

    if (pm.a <= 0.0) {
        return vec4<f32>(0.0, 0.0, 0.0, 0.0);
    }
    return vec4<f32>(pm.rgb / pm.a, pm.a);
}
`;
var ht = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
var ct = class {
  constructor(t, e, i, r) {
    __publicField(this, "device");
    __publicField(this, "format");
    __publicField(this, "chainSize");
    __publicField(this, "chainTier");
    __publicField(this, "effects", []);
    __publicField(this, "texA", null);
    __publicField(this, "texAView", null);
    __publicField(this, "texB", null);
    __publicField(this, "texBView", null);
    this.device = t, this.format = e, this.chainSize = i.clone(), this.chainTier = r;
  }
  get tier() {
    return this.chainTier;
  }
  isActive() {
    return this.effects.length > 0;
  }
  add(t) {
    if (t.tier !== this.chainTier) throw new Error(`PostProcessChain.add: effect.tier='${t.tier}' does not match chain tier='${this.chainTier}'.`);
    if (this.effects.includes(t)) throw new Error("PostProcessChain.add: effect instance is already registered.");
    this.texA === null && this.allocatePrimary(), this.effects.length >= 1 && this.texB === null && this.allocateSecondary(), t.init(this.device, this.format, this.chainSize), this.effects = [...this.effects, t];
  }
  remove(t) {
    const e = this.effects.indexOf(t);
    return e === -1 ? false : (t.dispose?.(), this.effects = [...this.effects.slice(0, e), ...this.effects.slice(e + 1)], this.effects.length === 0 && this.releaseTextures(), true);
  }
  clear() {
    if (this.effects.length !== 0) {
      for (const t of this.effects) t.dispose?.();
      this.effects = [], this.releaseTextures();
    }
  }
  getInputView() {
    if (!this.texAView) throw new Error("PostProcessChain.getInputView: called with no active effects.");
    return this.texAView;
  }
  encode(t, e, i) {
    if (this.effects.length === 0 || !this.texAView) return;
    let r = this.texAView;
    const s = this.effects.length;
    for (let n = 0; n < s; n++) {
      const a = n === s - 1 ? i : this.pickOffscreenView(r), o = this.effects[n];
      o.updateUniforms(e, this.chainSize), o.encodePass(t, r, a), r = a;
    }
  }
  dispose() {
    this.clear();
  }
  allocatePrimary() {
    this.texA = this.device.createTexture({
      label: `PostProcessChain[${this.chainTier}] texA`,
      size: {
        width: this.chainSize.x,
        height: this.chainSize.y,
        depthOrArrayLayers: 1
      },
      format: this.format,
      usage: ht
    }), this.texAView = this.texA.createView();
  }
  allocateSecondary() {
    this.texB = this.device.createTexture({
      label: `PostProcessChain[${this.chainTier}] texB`,
      size: {
        width: this.chainSize.x,
        height: this.chainSize.y,
        depthOrArrayLayers: 1
      },
      format: this.format,
      usage: ht
    }), this.texBView = this.texB.createView();
  }
  pickOffscreenView(t) {
    if (!this.texBView || !this.texAView) throw new Error("PostProcessChain.encode: ping-pong texture not allocated.");
    return t === this.texAView ? this.texBView : this.texAView;
  }
  releaseTextures() {
    this.texA?.destroy(), this.texB?.destroy(), this.texA = null, this.texB = null, this.texAView = null, this.texBView = null;
  }
};
var Bs = 5e4;
var _ = 3;
var Pe = _ * 4;
var ut = class {
  constructor() {
    __publicField(this, "device", null);
    __publicField(this, "pipeline", null);
    __publicField(this, "uniformBuffer", null);
    __publicField(this, "bindGroup", null);
    __publicField(this, "vertexBuffer", null);
    __publicField(this, "vertexArrayBuffer");
    __publicField(this, "vertexFloats");
    __publicField(this, "vertexIndices");
    __publicField(this, "vertexCount", 0);
    __publicField(this, "cameraOffset", g.zero());
    __publicField(this, "batches", []);
    __publicField(this, "totalVertices", 0);
    __publicField(this, "tempRect", new P(0, 0, 0, 0));
    this.vertexArrayBuffer = new ArrayBuffer(Bs * Pe), this.vertexFloats = new Float32Array(this.vertexArrayBuffer), this.vertexIndices = new Uint32Array(this.vertexArrayBuffer);
  }
  async init(t, e, i, r) {
    this.device = t, await this.createPipeline(e, i, r);
  }
  setCameraOffset(t) {
    this.cameraOffset = t;
  }
  drawRectFill(t, e) {
    const i = t.x, r = t.y, s = t.x + t.width, n = t.y + t.height;
    this.addVertex(i, r, e), this.addVertex(s, r, e), this.addVertex(i, n, e), this.addVertex(s, r, e), this.addVertex(s, n, e), this.addVertex(i, n, e);
  }
  drawPixel(t, e) {
    this.tempRect.set(t.x, t.y, 1, 1), this.drawRectFill(this.tempRect, e);
  }
  drawPixelXY(t, e, i) {
    const r = t + 1, s = e + 1;
    this.addVertex(t, e, i), this.addVertex(r, e, i), this.addVertex(t, s, i), this.addVertex(r, e, i), this.addVertex(r, s, i), this.addVertex(t, s, i);
  }
  drawLine(t, e, i) {
    const r = t.x | 0, s = t.y | 0, n = e.x | 0, a = e.y | 0;
    if (s === a) {
      const o = Math.min(r, n), l = Math.max(r, n);
      this.tempRect.set(o, s, l - o + 1, 1), this.drawRectFill(this.tempRect, i);
      return;
    }
    if (r === n) {
      const o = Math.min(s, a), l = Math.max(s, a);
      this.tempRect.set(r, o, 1, l - o + 1), this.drawRectFill(this.tempRect, i);
      return;
    }
    this.drawLineBresenham(r, s, n, a, i);
  }
  drawRect(t, e) {
    const i = t.x, r = t.y, s = t.x + t.width - 1, n = t.y + t.height - 1;
    this.tempRect.set(i, r, s - i + 1, 1), this.drawRectFill(this.tempRect, e), this.tempRect.set(i, n, s - i + 1, 1), this.drawRectFill(this.tempRect, e), n - r > 1 && (this.tempRect.set(i, r + 1, 1, n - r - 1), this.drawRectFill(this.tempRect, e)), n - r > 1 && (this.tempRect.set(s, r + 1, 1, n - r - 1), this.drawRectFill(this.tempRect, e));
  }
  clearRect(t, e) {
    this.drawRectFill(t, e);
  }
  encodePass(t) {
    if (this.earlyFlush(), !(this.batches.length === 0 || this.totalVertices === 0)) {
      this.device.queue.writeBuffer(this.vertexBuffer, 0, this.vertexArrayBuffer, 0, this.totalVertices * Pe), t.setPipeline(this.pipeline), t.setBindGroup(0, this.bindGroup), t.setVertexBuffer(0, this.vertexBuffer);
      for (const e of this.batches) t.draw(e.vertexCount, 1, e.vertexStart, 0);
    }
  }
  reset() {
    this.vertexCount = 0, this.totalVertices = 0, this.batches = [];
  }
  async createPipeline(t, e, i) {
    const r = this.device;
    this.uniformBuffer?.destroy(), this.uniformBuffer = null, this.vertexBuffer?.destroy(), this.vertexBuffer = null, this.bindGroup = null, this.pipeline = null;
    const s = r.createShaderModule({
      label: "Primitive Shader",
      code: `
                struct Uniforms {
                    resolution: vec2<f32>,
                }

                struct Palette {
                    colors: array<vec4<f32>, 256>,
                }

                @group(0) @binding(0) var<uniform> uniforms: Uniforms;
                @group(0) @binding(1) var<uniform> palette: Palette;

                struct VertexInput {
                    @location(0) position: vec2<f32>,
                    @location(1) paletteIndex: u32,
                }

                struct VertexOutput {
                    @builtin(position) position: vec4<f32>,
                    // @interpolate(flat) prevents the GPU from blending u32 values
                    // between triangle vertices, which would corrupt palette lookups.
                    @location(0) @interpolate(flat) paletteIndex: u32,
                }

                @vertex
                fn vs_main(input: VertexInput) -> VertexOutput {
                    var output: VertexOutput;

                    let clipX = (input.position.x / uniforms.resolution.x) * 2.0 - 1.0;
                    let clipY = 1.0 - (input.position.y / uniforms.resolution.y) * 2.0;

                    output.position = vec4<f32>(clipX, clipY, 0.0, 1.0);
                    output.paletteIndex = input.paletteIndex;

                    return output;
                }

                @fragment
                fn fs_main(input: VertexOutput) -> @location(0) u32 {
                    let color = palette.colors[input.paletteIndex];
                    if (color.a == 0.0) { discard; }
                    return input.paletteIndex;
                }
            `
    });
    this.pipeline = r.createRenderPipeline({
      label: "Primitive Pipeline",
      layout: "auto",
      vertex: {
        module: s,
        entryPoint: "vs_main",
        buffers: [{
          arrayStride: Pe,
          attributes: [{
            shaderLocation: 0,
            offset: 0,
            format: "float32x2"
          }, {
            shaderLocation: 1,
            offset: 8,
            format: "uint32"
          }]
        }]
      },
      fragment: {
        module: s,
        entryPoint: "fs_main",
        targets: [{ format: i }]
      },
      primitive: {
        topology: "triangle-list",
        cullMode: "none"
      }
    }), this.uniformBuffer = r.createBuffer({
      label: "Primitive Uniform Buffer",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), r.queue.writeBuffer(this.uniformBuffer, 0, new Float32Array([t.x, t.y])), this.bindGroup = r.createBindGroup({
      label: "Primitive Bind Group",
      layout: this.pipeline.getBindGroupLayout(0),
      entries: [{
        binding: 0,
        resource: { buffer: this.uniformBuffer }
      }, {
        binding: 1,
        resource: { buffer: e }
      }]
    }), this.vertexBuffer = r.createBuffer({
      label: "Primitive Vertex Buffer",
      size: this.vertexArrayBuffer.byteLength,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    });
  }
  drawLineBresenham(t, e, i, r, s) {
    const n = Math.abs(i - t), a = Math.abs(r - e), o = t < i ? 1 : -1, l = e < r ? 1 : -1;
    let h = n - a, c = t, u = e;
    for (; this.addPixelVertices(c, u, s), !(c === i && u === r); ) {
      const d = 2 * h;
      d > -a && (h -= a, c += o), d < n && (h += n, u += l);
    }
  }
  addPixelVertices(t, e, i) {
    const r = (this.totalVertices + this.vertexCount) * _, s = 6 * _;
    if (r + s > this.vertexFloats.length && (this.vertexCount > 0 && this.earlyFlush(), (this.totalVertices + this.vertexCount) * _ + s > this.vertexFloats.length)) {
      console.warn("[PrimitivePipeline] Buffer exhausted, pixel dropped");
      return;
    }
    const n = t + 1, a = e + 1;
    this.addVertex(t, e, i), this.addVertex(n, e, i), this.addVertex(t, a, i), this.addVertex(n, e, i), this.addVertex(n, a, i), this.addVertex(t, a, i);
  }
  addVertex(t, e, i) {
    const r = (this.totalVertices + this.vertexCount) * _;
    if (r + _ > this.vertexFloats.length && (this.earlyFlush(), (this.totalVertices + this.vertexCount) * _ + _ > this.vertexFloats.length)) {
      console.warn("[PrimitivePipeline] Primitive buffer capacity exceeded for this frame, vertex dropped");
      return;
    }
    this.vertexFloats[r] = t - this.cameraOffset.x, this.vertexFloats[r + 1] = e - this.cameraOffset.y, this.vertexIndices[r + 2] = i, this.vertexCount++;
  }
  earlyFlush() {
    this.vertexCount !== 0 && (this.batches.push({
      vertexStart: this.totalVertices,
      vertexCount: this.vertexCount
    }), this.totalVertices += this.vertexCount, this.vertexCount = 0);
  }
};
var Es = 5e4;
var Be = 5;
var Ee = 20;
var ft = class {
  constructor() {
    __publicField(this, "device", null);
    __publicField(this, "pipeline", null);
    __publicField(this, "uniformBuffer", null);
    __publicField(this, "paletteBuffer", null);
    __publicField(this, "sharedBindGroup", null);
    __publicField(this, "vertexBuffer", null);
    __publicField(this, "vertexArrayBuffer");
    __publicField(this, "vertexFloats");
    __publicField(this, "vertexUints");
    __publicField(this, "vertexCount", 0);
    __publicField(this, "cameraOffset", g.zero());
    __publicField(this, "currentTexture", null);
    __publicField(this, "currentBindGroup", null);
    __publicField(this, "textureBindGroups", /* @__PURE__ */ new WeakMap());
    __publicField(this, "batches", []);
    __publicField(this, "totalVertices", 0);
    __publicField(this, "tempVec", new g(0, 0));
    __publicField(this, "tempSize", new g(0, 0));
    this.vertexArrayBuffer = new ArrayBuffer(Es * Ee), this.vertexFloats = new Float32Array(this.vertexArrayBuffer), this.vertexUints = new Uint32Array(this.vertexArrayBuffer);
  }
  async init(t, e, i, r) {
    this.device = t, this.paletteBuffer = i, await this.createPipeline(e, r);
  }
  setCameraOffset(t) {
    this.cameraOffset = t;
  }
  drawSprite(t, e, i, r = 0) {
    const s = t.getTexture(this.device), n = t.getUVs(e);
    this.tempSize.set(e.width, e.height), this.drawTexturedQuad(s, i, this.tempSize, n.u0, n.v0, n.u1, n.v1, r);
  }
  drawBitmapText(t, e, i, r = 0) {
    const s = t.getSpriteSheet();
    let n = e.x;
    const a = i.length;
    for (let o = 0; o < a; o++) {
      const l = i.charCodeAt(o), h = t.getGlyphByCode(l);
      h && (this.tempVec.set(n + h.offsetX, e.y + h.offsetY), this.drawSprite(s, h.rect, this.tempVec, r), n += h.advance);
    }
  }
  encodePass(t) {
    if (this.flushCurrentBatch(), !(this.batches.length === 0 || this.totalVertices === 0)) {
      this.device.queue.writeBuffer(this.vertexBuffer, 0, this.vertexArrayBuffer, 0, this.totalVertices * Ee), t.setPipeline(this.pipeline), t.setVertexBuffer(0, this.vertexBuffer), t.setBindGroup(0, this.sharedBindGroup);
      for (const e of this.batches)
        t.setBindGroup(1, e.bindGroup), t.draw(e.vertexCount, 1, e.vertexStart, 0);
    }
  }
  reset() {
    this.vertexCount = 0, this.totalVertices = 0, this.batches = [], this.currentTexture = null, this.currentBindGroup = null;
  }
  async createPipeline(t, e) {
    const i = this.device, r = i.createShaderModule({
      label: "Sprite Shader",
      code: `
                struct Uniforms {
                    resolution: vec2<f32>,
                }

                struct Palette {
                    colors: array<vec4<f32>, 256>,
                }

                @group(0) @binding(0) var<uniform> uniforms: Uniforms;
                @group(0) @binding(1) var<uniform> palette: Palette;
                @group(1) @binding(0) var spriteTexture: texture_2d<u32>;

                struct VertexInput {
                    @location(0) position: vec2<f32>,
                    @location(1) uv: vec2<f32>,
                    @location(2) paletteOffset: u32,
                }

                struct VertexOutput {
                    @builtin(position) position: vec4<f32>,
                    @location(0) uv: vec2<f32>,
                    @location(1) @interpolate(flat) paletteOffset: u32,
                }

                @vertex
                fn vs_main(input: VertexInput) -> VertexOutput {
                    var out: VertexOutput;

                    let cx = (input.position.x / uniforms.resolution.x) * 2.0 - 1.0;
                    let cy = 1.0 - (input.position.y / uniforms.resolution.y) * 2.0;

                    out.position = vec4<f32>(cx, cy, 0.0, 1.0);
                    out.uv = input.uv;
                    out.paletteOffset = input.paletteOffset;

                    return out;
                }

                @fragment
                fn fs_main(input: VertexOutput) -> @location(0) u32 {
                    let dims = textureDimensions(spriteTexture);
                    let coords = vec2<i32>(
                        i32(input.uv.x * f32(dims.x)),
                        i32(input.uv.y * f32(dims.y))
                    );

                    // r8uint: single-channel unsigned integer index.
                    let rawIndex = textureLoad(spriteTexture, coords, 0).r;

                    if (rawIndex == 0u) { discard; }

                    let combined = rawIndex + input.paletteOffset;
                    let index = min(combined, 255u);

                    let color = palette.colors[index];
                    if (color.a == 0.0) { discard; }

                    return index;
                }
            `
    });
    this.pipeline = i.createRenderPipeline({
      label: "Sprite Pipeline",
      layout: "auto",
      vertex: {
        module: r,
        entryPoint: "vs_main",
        buffers: [{
          arrayStride: Ee,
          attributes: [
            {
              shaderLocation: 0,
              offset: 0,
              format: "float32x2"
            },
            {
              shaderLocation: 1,
              offset: 8,
              format: "float32x2"
            },
            {
              shaderLocation: 2,
              offset: 16,
              format: "uint32"
            }
          ]
        }]
      },
      fragment: {
        module: r,
        entryPoint: "fs_main",
        targets: [{ format: e }]
      },
      primitive: {
        topology: "triangle-list",
        cullMode: "none"
      }
    }), this.uniformBuffer = i.createBuffer({
      label: "Sprite Uniform Buffer",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), i.queue.writeBuffer(this.uniformBuffer, 0, new Float32Array([t.x, t.y])), this.vertexBuffer = i.createBuffer({
      label: "Sprite Vertex Buffer",
      size: this.vertexArrayBuffer.byteLength,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    }), this.sharedBindGroup = i.createBindGroup({
      label: "Sprite Shared Bind Group",
      layout: this.pipeline.getBindGroupLayout(0),
      entries: [{
        binding: 0,
        resource: { buffer: this.uniformBuffer }
      }, {
        binding: 1,
        resource: { buffer: this.paletteBuffer }
      }]
    });
  }
  drawTexturedQuad(t, e, i, r, s, n, a, o) {
    if (this.currentTexture !== t && (this.vertexCount > 0 && this.flushCurrentBatch(), this.currentTexture = t, this.currentBindGroup = this.getOrCreateTextureBindGroup(t)), !this.hasSpaceForQuad() && (this.vertexCount > 0 && this.flushCurrentBatch(), !this.hasSpaceForQuad())) {
      console.warn("[SpritePipeline] Sprite buffer capacity exceeded for this frame, quad dropped");
      return;
    }
    const l = e.x, h = e.y, c = e.x + i.x, u = e.y + i.y;
    this.addVertex(l, h, r, s, o), this.addVertex(c, h, n, s, o), this.addVertex(l, u, r, a, o), this.addVertex(c, h, n, s, o), this.addVertex(c, u, n, a, o), this.addVertex(l, u, r, a, o);
  }
  hasSpaceForQuad() {
    return (this.totalVertices + this.vertexCount) * Be + 6 * Be <= this.vertexFloats.length;
  }
  flushCurrentBatch() {
    this.vertexCount === 0 || !this.currentBindGroup || (this.batches.push({
      bindGroup: this.currentBindGroup,
      vertexStart: this.totalVertices,
      vertexCount: this.vertexCount
    }), this.totalVertices += this.vertexCount, this.vertexCount = 0);
  }
  addVertex(t, e, i, r, s) {
    const n = (this.totalVertices + this.vertexCount) * Be;
    this.vertexFloats[n] = t - this.cameraOffset.x, this.vertexFloats[n + 1] = e - this.cameraOffset.y, this.vertexFloats[n + 2] = i, this.vertexFloats[n + 3] = r, this.vertexUints[n + 4] = s, this.vertexCount++;
  }
  getOrCreateTextureBindGroup(t) {
    const e = this.textureBindGroups.get(t);
    if (e) return e;
    const i = this.device.createBindGroup({
      label: "Sprite Texture Bind Group",
      layout: this.pipeline.getBindGroupLayout(1),
      entries: [{
        binding: 0,
        resource: t.createView()
      }]
    });
    return this.textureBindGroups.set(t, i), i;
  }
};
var Cs = 256 * 4 * 4;
var Is = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
var H = "r8uint";
var Os = class {
  constructor(t, e, i, r, s = "nearest") {
    __publicField(this, "device");
    __publicField(this, "context");
    __publicField(this, "displaySize");
    __publicField(this, "outputSize");
    __publicField(this, "upscaleFilterMode");
    __publicField(this, "displayTierEnabled");
    __publicField(this, "clearPaletteIndex", 0);
    __publicField(this, "cameraOffset", g.zero());
    __publicField(this, "frameCapture", new Ts());
    __publicField(this, "palette", null);
    __publicField(this, "paletteBuffer", null);
    __publicField(this, "paletteStaging", new Float32Array(256 * 4));
    __publicField(this, "paletteDirty", false);
    __publicField(this, "primitives");
    __publicField(this, "overlayPrimitives");
    __publicField(this, "sprites");
    __publicField(this, "overlaySprites");
    __publicField(this, "pixelChain", null);
    __publicField(this, "displayChain", null);
    __publicField(this, "resolvePass", null);
    __publicField(this, "sceneTex", null);
    __publicField(this, "sceneTexView", null);
    __publicField(this, "swapFormat", null);
    __publicField(this, "lastFrameMs", 0);
    this.device = t, this.context = e, this.displaySize = i.clone(), this.displayTierEnabled = r !== void 0, this.outputSize = (r ?? i).clone(), this.upscaleFilterMode = s, this.primitives = new ut(), this.overlayPrimitives = new ut(), this.sprites = new ft(), this.overlaySprites = new ft();
  }
  async init() {
    try {
      return this.paletteBuffer?.destroy(), this.paletteBuffer = null, this.pixelChain?.dispose(), this.pixelChain = null, this.displayChain?.dispose(), this.displayChain = null, this.resolvePass?.dispose(), this.resolvePass = null, this.sceneTex?.destroy(), this.sceneTex = null, this.sceneTexView = null, this.lastFrameMs = 0, this.paletteBuffer = this.device.createBuffer({
        label: "Palette Uniform Buffer",
        size: Cs,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.paletteDirty = true, await this.primitives.init(this.device, this.displaySize, this.paletteBuffer, H), await this.overlayPrimitives.init(this.device, this.displaySize, this.paletteBuffer, H), await this.sprites.init(this.device, this.displaySize, this.paletteBuffer, H), await this.overlaySprites.init(this.device, this.displaySize, this.paletteBuffer, H), this.swapFormat = navigator.gpu.getPreferredCanvasFormat(), this.pixelChain = new ct(this.device, H, this.displaySize, "pixel"), this.displayChain = new ct(this.device, this.swapFormat, this.outputSize, "display"), this.resolvePass = new Ss(), this.resolvePass.init(this.device, this.swapFormat, this.upscaleFilterMode, this.paletteBuffer), true;
    } catch (t) {
      return console.error("[WebGpuRenderer] Initialization failed:", t), false;
    }
  }
  setPalette(t) {
    this.palette = t, this.paletteDirty = true, this.clearPaletteIndex >= this.palette.size && (this.clearPaletteIndex = 0);
  }
  getPalette() {
    return this.palette?.clone() ?? null;
  }
  beginFrame() {
    if (!this.palette) throw new Error(k());
    this.primitives.reset(), this.overlayPrimitives.reset(), this.sprites.reset(), this.overlaySprites.reset();
  }
  setClearColor(t) {
    this.clearPaletteIndex = t;
  }
  endFrame() {
    const t = this.acquireSwapTexture();
    if (!t) return;
    this.flushPaletteIfDirty();
    const e = t.createView(), i = this.device.createCommandEncoder({ label: "Render Commands" }), r = this.pixelChain?.isActive() ?? false, s = this.displayChain?.isActive() ?? false, n = this.resolveSceneView(r), a = performance.now(), o = this.lastFrameMs === 0 ? 0 : Math.max(0, a - this.lastFrameMs);
    this.lastFrameMs = a, this.encodeScenePass(i, n), this.encodePostProcess(i, e, r, s, o), this.submitFrame(i, t);
  }
  drawRectFill(t, e) {
    this.primitives.drawRectFill(t, e);
  }
  drawRectFillOnTop(t, e) {
    this.overlayPrimitives.drawRectFill(t, e);
  }
  drawPixel(t, e) {
    this.drawPixelXYInternal(t.x, t.y, e);
  }
  drawLine(t, e, i) {
    this.primitives.drawLine(t, e, i);
  }
  drawRect(t, e) {
    this.primitives.drawRect(t, e);
  }
  clearRect(t, e) {
    this.primitives.clearRect(t, e);
  }
  drawSprite(t, e, i, r = 0) {
    this.sprites.drawSprite(t, e, i, r);
  }
  drawBitmapText(t, e, i, r = 0) {
    this.sprites.drawBitmapText(t, e, i, r);
  }
  drawBitmapTextOnTop(t, e, i, r = 0) {
    this.overlaySprites.drawBitmapText(t, e, i, r);
  }
  captureFrame() {
    return this.frameCapture.requestCapture();
  }
  setCameraOffset(t) {
    this.cameraOffset = t.clone(), this.primitives.setCameraOffset(this.cameraOffset), this.overlayPrimitives.setCameraOffset(this.cameraOffset), this.sprites.setCameraOffset(this.cameraOffset), this.overlaySprites.setCameraOffset(this.cameraOffset);
  }
  getCameraOffset() {
    return this.cameraOffset.clone();
  }
  resetCamera() {
    this.cameraOffset = g.zero(), this.primitives.setCameraOffset(this.cameraOffset), this.overlayPrimitives.setCameraOffset(this.cameraOffset), this.sprites.setCameraOffset(this.cameraOffset), this.overlaySprites.setCameraOffset(this.cameraOffset);
  }
  addEffect(t) {
    if (!this.pixelChain || !this.displayChain) throw new Error("WebGpuRenderer.addEffect: renderer not initialized.");
    if (t.tier === "display" && !this.displayTierEnabled) throw new Error("WebGpuRenderer.addEffect: display-tier effects require drawingBufferSize to be set in configure().");
    (t.tier === "pixel" ? this.pixelChain : this.displayChain).add(t);
  }
  removeEffect(t) {
    if (!this.pixelChain || !this.displayChain) throw new Error("WebGpuRenderer.removeEffect: renderer not initialized.");
    const [e, i] = t.tier === "pixel" ? [this.pixelChain, this.displayChain] : [this.displayChain, this.pixelChain];
    e.remove(t) || i.remove(t);
  }
  clearEffects() {
    if (!this.pixelChain || !this.displayChain) throw new Error("WebGpuRenderer.clearEffects: renderer not initialized.");
    this.pixelChain.clear(), this.displayChain.clear();
  }
  acquireSwapTexture() {
    let t;
    try {
      t = this.context.getCurrentTexture();
    } catch (e) {
      return console.error("[WebGpuRenderer] Failed to get current texture:", e), this.primitives.reset(), this.overlayPrimitives.reset(), this.sprites.reset(), this.overlaySprites.reset(), null;
    }
    return t.width === 0 || t.height === 0 ? (console.warn("[WebGpuRenderer] Texture has zero dimensions, skipping frame"), this.primitives.reset(), this.overlayPrimitives.reset(), this.sprites.reset(), this.overlaySprites.reset(), null) : t;
  }
  flushPaletteIfDirty() {
    this.palette && this.paletteBuffer && (this.paletteDirty || this.palette.dirty) && (this.palette.toFloat32ArrayInto(this.paletteStaging), this.device.queue.writeBuffer(this.paletteBuffer, 0, this.paletteStaging), this.paletteDirty = false, this.palette.clearDirty());
  }
  encodeScenePass(t, e) {
    const i = this.resolveClearPaletteIndex(), r = t.beginRenderPass({
      label: "Render Pass",
      colorAttachments: [{
        view: e,
        clearValue: {
          r: i,
          g: 0,
          b: 0,
          a: 0
        },
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    this.primitives.encodePass(r), this.sprites.encodePass(r), this.overlayPrimitives.encodePass(r), this.overlaySprites.encodePass(r), r.end();
  }
  encodePostProcess(t, e, i, r, s) {
    if (i && this.pixelChain && this.pixelChain.encode(t, s, this.pixelChainDestView()), this.resolvePass) {
      const n = this.requireSceneTexView(), a = r ? this.requireDisplayChainInput() : e;
      this.resolvePass.encode(t, n, a, this.displaySize);
    }
    r && this.displayChain && this.displayChain.encode(t, s, e);
  }
  submitFrame(t, e) {
    const i = this.frameCapture.hasPendingCapture();
    i && this.frameCapture.executeCaptureInEncoder(this.device, e, t), this.device.queue.submit([t.finish()]), i && this.frameCapture.resolveCapture(this.device), this.primitives.reset(), this.overlayPrimitives.reset(), this.sprites.reset(), this.overlaySprites.reset();
  }
  resolveSceneView(t) {
    return t && this.pixelChain ? this.pixelChain.getInputView() : this.requireSceneTexView();
  }
  pixelChainDestView() {
    return this.requireSceneTexView();
  }
  requireSceneTexView() {
    return this.sceneTexView || (this.sceneTex = this.device.createTexture({
      label: "Renderer Scene Framebuffer",
      size: {
        width: this.displaySize.x,
        height: this.displaySize.y,
        depthOrArrayLayers: 1
      },
      format: H,
      usage: Is
    }), this.sceneTexView = this.sceneTex.createView()), this.sceneTexView;
  }
  requireDisplayChainInput() {
    const t = this.displayChain;
    if (!t?.isActive()) throw new Error("WebGpuRenderer.requireDisplayChainInput: display chain inactive.");
    return t.getInputView();
  }
  drawPixelXYInternal(t, e, i) {
    this.primitives.drawPixelXY(t, e, i);
  }
  resolveClearPaletteIndex() {
    return this.palette ? this.clearPaletteIndex < 0 || this.clearPaletteIndex >= this.palette.size ? (console.warn("[WebGpuRenderer] resolveClearPaletteIndex: clearPaletteIndex out of range, falling back to 0."), 0) : this.clearPaletteIndex : 0;
  }
};
var Xt = "blit-tech-canvas";
var Wt = "canvas-container";
function dt(t, e) {
  const i = e.split(`
`);
  i.forEach((r, s) => {
    t.appendChild(document.createTextNode(r)), s < i.length - 1 && t.appendChild(document.createElement("br"));
  });
}
function qt(t, e, i = Wt) {
  const r = document.getElementById(i);
  if (r) {
    const s = document.createElement("div");
    s.style.cssText = `
            padding: 40px;
            text-align: center;
            color: white;
            background: oklch(44.4% 0.177 26.899);
            box-shadow: 0 0 0 4px black inset;
            max-width: 640px;
            margin: 0 auto;
            font-family: monospace;
        `;
    const n = document.createElement("h2"), a = document.createElement("p");
    if (n.style.cssText = "margin: 0 0 28px; font-size: 18px;", a.style.cssText = "margin: 0; line-height: 1.8; text-align: left; white-space: pre-wrap;", n.textContent = t, typeof e == "string") dt(a, e);
    else if (dt(a, e.text), e.code) {
      const o = document.createElement("code");
      o.style.cssText = "display: block; margin-top: 10px; padding: 10px; background: #1a0000; border: 1px solid #ff0000; font-family: monospace; font-size: 12px; text-align: left; overflow-x: auto; white-space: pre-wrap; word-break: break-all;", o.textContent = e.code, a.appendChild(o);
    }
    for (s.appendChild(n), s.appendChild(a); r.firstChild; ) r.removeChild(r.firstChild);
    r.appendChild(s);
  } else {
    const s = typeof e == "string" ? e : `${e.text}
${e.code ?? ""}`;
    console.error(`[BT] ${t}: ${s}`);
  }
}
function Fs(t = Xt) {
  const e = document.getElementById(t);
  let i = null;
  return e ? e instanceof HTMLCanvasElement ? i = e : console.error(`[BT] Element with id '${t}' is not a canvas element`) : console.error(`[BT] Canvas element with id '${t}' not found`), i;
}
var he = {
  x: 960,
  y: 720
};
function Ms(t) {
  const e = t.parentElement;
  return e?.id === "canvas-container" ? e : t;
}
function Rs(t, e) {
  const i = e.drawingBufferSize ?? e.displaySize, r = Ms(t);
  r.style.setProperty("--canvas-aspect-w", String(i.x)), r.style.setProperty("--canvas-aspect-h", String(i.y));
  const s = `${e.maxCanvasSize.x}px`, n = `${e.maxCanvasSize.y}px`;
  r.style.setProperty("--canvas-max-w", s), r.style.setProperty("--canvas-max-h", n), t.style.setProperty("max-width", s, "important"), t.style.setProperty("max-height", n, "important"), t.style.width = "", t.style.height = "";
}
var _a14;
var As = (_a14 = class {
  constructor(e, i, r, s) {
    __publicField(this, "isRunning", false);
    __publicField(this, "ticks", 0);
    __publicField(this, "lastUpdateTime", 0);
    __publicField(this, "accumulator", 0);
    __publicField(this, "updateInterval");
    __publicField(this, "onUpdate");
    __publicField(this, "onRender");
    __publicField(this, "onFrameDrop");
    __publicField(this, "recentDeltas", new Array(_a14.BASELINE_WINDOW).fill(0));
    __publicField(this, "deltaHead", 0);
    __publicField(this, "deltaCount", 0);
    if (!Number.isFinite(e) || e <= 0) throw new Error(`GameLoop updateInterval must be a finite positive number, got: ${e}`);
    this.updateInterval = e, this.onUpdate = i, this.onRender = r, this.onFrameDrop = s ?? null;
  }
  start() {
    this.isRunning || (this.isRunning = true, requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        this.lastUpdateTime = performance.now(), requestAnimationFrame((e) => this.tick(e));
      });
    }));
  }
  stop() {
    this.isRunning = false;
  }
  getTicks() {
    return this.ticks;
  }
  resetTicks() {
    this.ticks = 0;
  }
  tick(e) {
    if (!this.isRunning) return;
    const i = e - this.lastUpdateTime;
    this.lastUpdateTime = e, this.detectFrameDrop(i), this.accumulator += i;
    const r = this.updateInterval * _a14.MAX_STEPS;
    this.accumulator > r && (this.accumulator = r);
    const s = Math.min(Math.floor(this.accumulator / this.updateInterval), _a14.MAX_STEPS);
    for (let n = 0; n < s; n++)
      this.onUpdate(), this.ticks++;
    this.accumulator -= s * this.updateInterval, this.onRender(), requestAnimationFrame((n) => this.tick(n));
  }
  detectFrameDrop(e) {
    if (!this.onFrameDrop || e >= _a14.BACKGROUND_THRESHOLD_MS || (this.recentDeltas[this.deltaHead] = e, this.deltaHead = (this.deltaHead + 1) % _a14.BASELINE_WINDOW, this.deltaCount < _a14.BASELINE_WINDOW && this.deltaCount++, this.deltaCount < _a14.BASELINE_WARMUP_SAMPLES)) return;
    let i = Number.POSITIVE_INFINITY, r = 0;
    for (const n of this.recentDeltas) {
      if (r >= this.deltaCount) break;
      n < i && (i = n), r++;
    }
    if (e <= i * _a14.DROP_THRESHOLD_MULTIPLIER) return;
    const s = Math.max(1, Math.round(e / i) - 1);
    this.onFrameDrop({
      droppedFrames: s,
      deltaTime: e,
      expectedInterval: i
    });
  }
}, __publicField(_a14, "MAX_STEPS", 8), __publicField(_a14, "DROP_THRESHOLD_MULTIPLIER", 1.5), __publicField(_a14, "BACKGROUND_THRESHOLD_MS", 1e3), __publicField(_a14, "BASELINE_WINDOW", 60), __publicField(_a14, "BASELINE_WARMUP_SAMPLES", 8), _a14);
function Kt() {
  return {
    displaySize: new g(320, 240),
    drawingBufferSize: new g(640, 480),
    maxCanvasSize: new g(he.x, he.y),
    targetFPS: 60,
    outputUpscaleFilter: "nearest",
    backend: "webgpu",
    statsOverlayEnabled: true,
    statsOverlayVisibleAtStart: false,
    statsOverlayToggleHintVisible: true,
    statsOverlayToggleEnabled: true,
    statsOverlayPaletteView: false,
    statsOverlayTimingChart: false
  };
}
function fe(t) {
  return new g(t.x, t.y);
}
var ke = new g(0, 0);
function Ce(t) {
  if (t != null)
    return fe(t);
}
function Us(t, e, i) {
  return t === null ? ke.clone() : e !== void 0 ? e : fe(i);
}
function pt(t, e) {
  return t === null ? ke.clone() : e;
}
function F(t, e, i) {
  e[i] !== void 0 && (t[i] = e[i]);
}
function zs(t, e) {
  F(t, e, "statsOverlayEnabled"), F(t, e, "statsOverlayVisibleAtStart"), F(t, e, "statsOverlayToggleHintVisible"), F(t, e, "statsOverlayToggleEnabled"), F(t, e, "statsOverlayPaletteView"), F(t, e, "statsOverlayPaletteColumns"), F(t, e, "statsOverlayTimingChart"), F(t, e, "statsOverlayTimingChartHeight"), e.statsOverlayStyle !== void 0 && (t.statsOverlayStyle = { ...e.statsOverlayStyle }), e.statsOverlayTimingChartStyle !== void 0 && (t.statsOverlayTimingChartStyle = { ...e.statsOverlayTimingChartStyle });
}
function Gs(t) {
  const e = {}, i = Ce(t.displaySize);
  i !== void 0 && (e.displaySize = i);
  const r = Ce(t.drawingBufferSize);
  r !== void 0 && (e.drawingBufferSize = r);
  const s = Ce(t.maxCanvasSize);
  return s !== void 0 && (e.maxCanvasSize = s), F(e, t, "targetFPS"), F(e, t, "outputUpscaleFilter"), F(e, t, "detectDroppedFrames"), F(e, t, "backend"), zs(e, t), e;
}
function mt(t, e, i) {
  return t === null ? ke.clone() : e !== void 0 ? e : i !== void 0 ? fe(i) : void 0;
}
function w(t, e, i) {
  i !== void 0 && (t[e] = i);
}
function ce(t) {
  return t === void 0 ? void 0 : { ...t };
}
function _s4(t, e, i, r) {
  w(t, "drawingBufferSize", mt(e.drawingBufferSize, i.drawingBufferSize, r.drawingBufferSize)), w(t, "maxCanvasSize", mt(e.maxCanvasSize, i.maxCanvasSize, r.maxCanvasSize));
}
function Ds(t, e, i) {
  w(t, "outputUpscaleFilter", e.outputUpscaleFilter ?? i.outputUpscaleFilter), w(t, "detectDroppedFrames", e.detectDroppedFrames ?? i.detectDroppedFrames), w(t, "backend", e.backend ?? i.backend), w(t, "statsOverlayStyle", ce(e.statsOverlayStyle ?? i.statsOverlayStyle)), w(t, "statsOverlayVisibleAtStart", e.statsOverlayVisibleAtStart ?? i.statsOverlayVisibleAtStart), w(t, "statsOverlayToggleHintVisible", e.statsOverlayToggleHintVisible ?? i.statsOverlayToggleHintVisible), w(t, "statsOverlayToggleEnabled", e.statsOverlayToggleEnabled ?? i.statsOverlayToggleEnabled), w(t, "statsOverlayPaletteView", e.statsOverlayPaletteView ?? i.statsOverlayPaletteView), w(t, "statsOverlayPaletteColumns", e.statsOverlayPaletteColumns), w(t, "statsOverlayTimingChart", e.statsOverlayTimingChart ?? i.statsOverlayTimingChart), w(t, "statsOverlayTimingChartHeight", e.statsOverlayTimingChartHeight ?? i.statsOverlayTimingChartHeight), w(t, "statsOverlayTimingChartStyle", ce(e.statsOverlayTimingChartStyle ?? i.statsOverlayTimingChartStyle));
}
function ks(t, e, i) {
  const r = {};
  return _s4(r, t, e, i), Ds(r, e, i), r;
}
function Ns(t, e) {
  const i = {};
  return w(i, "drawingBufferSize", pt(t.drawingBufferSize, e.drawingBufferSize)), w(i, "maxCanvasSize", pt(t.maxCanvasSize, e.maxCanvasSize)), w(i, "outputUpscaleFilter", e.outputUpscaleFilter), w(i, "detectDroppedFrames", e.detectDroppedFrames), w(i, "statsOverlayStyle", ce(e.statsOverlayStyle)), w(i, "statsOverlayPaletteColumns", e.statsOverlayPaletteColumns), w(i, "statsOverlayTimingChart", e.statsOverlayTimingChart), w(i, "statsOverlayTimingChartHeight", e.statsOverlayTimingChartHeight), w(i, "statsOverlayTimingChartStyle", ce(e.statsOverlayTimingChartStyle)), i;
}
function Ls(t, e, i) {
  return {
    displaySize: fe(i.displaySize),
    targetFPS: e.targetFPS ?? i.targetFPS,
    statsOverlayEnabled: e.statsOverlayEnabled ?? i.statsOverlayEnabled ?? true,
    statsOverlayVisibleAtStart: e.statsOverlayVisibleAtStart ?? i.statsOverlayVisibleAtStart ?? false,
    statsOverlayToggleHintVisible: e.statsOverlayToggleHintVisible ?? i.statsOverlayToggleHintVisible ?? true,
    statsOverlayToggleEnabled: e.statsOverlayToggleEnabled ?? i.statsOverlayToggleEnabled ?? true,
    statsOverlayPaletteView: e.statsOverlayPaletteView ?? i.statsOverlayPaletteView ?? false,
    ...ks(t, e, i)
  };
}
function Vs(t, e, i) {
  return {
    displaySize: Us(t.displaySize, e.displaySize, i.displaySize),
    targetFPS: e.targetFPS ?? i.targetFPS,
    statsOverlayEnabled: e.statsOverlayEnabled ?? i.statsOverlayEnabled ?? true,
    statsOverlayVisibleAtStart: e.statsOverlayVisibleAtStart ?? i.statsOverlayVisibleAtStart ?? false,
    statsOverlayToggleHintVisible: e.statsOverlayToggleHintVisible ?? i.statsOverlayToggleHintVisible ?? true,
    statsOverlayToggleEnabled: e.statsOverlayToggleEnabled ?? i.statsOverlayToggleEnabled ?? true,
    statsOverlayPaletteView: e.statsOverlayPaletteView ?? i.statsOverlayPaletteView ?? false,
    backend: e.backend ?? i.backend ?? "webgpu",
    ...Ns(t, e)
  };
}
function $s(t) {
  const e = Kt();
  if (t === void 0) return e;
  const i = Gs(t);
  return t.displaySize === void 0 ? Ls(t, i, e) : Vs(t, i, e);
}
async function Hs(t, e, i) {
  if (!navigator.gpu)
    return console.error("[BT] WebGPU isn't supported in this browser."), console.error("[BT] Please use Chrome/Edge 113+ or Firefox Nightly with WebGPU enabled."), console.error("[BT] See: https://caniuse.com/webgpu"), null;
  const r = await navigator.gpu.requestAdapter();
  if (!r)
    throw console.error("[BT] Failed to get WebGPU adapter."), console.error("[BT] This could mean:"), console.error("[BT]   1. The GPU/drivers are too old"), console.error("[BT]   2. WebGPU is disabled in browser settings"), console.error("[BT]   3. Running in an incompatible environment (VM, remote desktop, etc.)"), console.error("[BT] Browser:", navigator.userAgent), new Error(ii);
  const s = i ?? e, n = r.limits?.maxTextureDimension2D, a = J("displaySize", e, n), o = i === void 0 ? null : J("drawingBufferSize", s, n), l = a ?? o;
  if (l)
    throw console.error(`[BT] ${l}`), new ze(l);
  let h;
  try {
    h = await r.requestDevice();
  } catch (B) {
    throw console.error("[BT] Failed to get WebGPU device:", B), new Error(ri, { cause: B });
  }
  const c = h.limits?.maxTextureDimension2D, u = J("displaySize", e, c), d = i === void 0 ? null : J("drawingBufferSize", s, c), m = u ?? d;
  if (m)
    throw console.error(`[BT] ${m}`), new ze(m);
  t.width = s.x, t.height = s.y, i && console.log(`[BT] Canvas drawing buffer: ${s.x}x${s.y} (logical render: ${e.x}x${e.y})`);
  const x = t.getContext("webgpu");
  if (!x)
    return console.error("[BT] Failed to get WebGPU context"), null;
  const v = navigator.gpu.getPreferredCanvasFormat();
  return x.configure({
    device: h,
    format: v,
    alphaMode: "premultiplied"
  }), console.log("[BT] WebGPU initialized successfully"), {
    device: h,
    context: x,
    drawingBufferSize: s.clone()
  };
}
var _a15;
var f = (_a15 = class {
  constructor() {
    __publicField(this, "demo", null);
    __publicField(this, "hwSettings", null);
    __publicField(this, "device", null);
    __publicField(this, "context", null);
    __publicField(this, "canvas", null);
    __publicField(this, "renderer", null);
    __publicField(this, "activeBackend", null);
    __publicField(this, "statsOverlay", null);
    __publicField(this, "palette", null);
    __publicField(this, "spriteSheets", /* @__PURE__ */ new Set());
    __publicField(this, "loop", null);
    __publicField(this, "paletteEffects", new rr());
    __publicField(this, "systemFont", null);
    __publicField(this, "pendingUpdateMs", 0);
    __publicField(this, "pendingUpdateSteps", 0);
    __publicField(this, "pendingDrawCalls", 0);
    __publicField(this, "framePaletteUsageMask", new Uint8Array(256));
    __publicField(this, "statsOverlayTiming", {
      frameMs: 0,
      updateMs: 0,
      renderMs: 0,
      updateSteps: 0,
      drawCalls: 0
    });
    __publicField(this, "pointer", null);
    __publicField(this, "keyboard", null);
    __publicField(this, "gamepad", null);
  }
  static get instance() {
    return _a15._instance || (_a15._instance = new _a15()), _a15._instance;
  }
  async init(e, i) {
    if (console.log(`[BT] Initializing engine v${_a15.VERSION_MAJOR}.${_a15.VERSION_MINOR}.${_a15.VERSION_PATCH}`), this.demo = e, this.canvas = i, console.log("[BT] Reading hardware configuration"), !this.loadHardwareSettings(e)) return false;
    const r = this.hwSettings;
    if (!r) return false;
    const s = 1e3 / r.targetFPS;
    if (console.log("[BT] Hardware settings:", {
      displaySize: `${r.displaySize.x}x${r.displaySize.y}`,
      targetFPS: r.targetFPS
    }), !await this.initRenderer(i, r) || (this.systemFont = fr(), this.setupStatsOverlay(), this.attachInputSubsystems(i), console.log("[BT] Initializing demo"), !await this.runDemoInit(e))) return false;
    const n = r.detectDroppedFrames === true ? (a) => this.handleFrameDrop(a) : void 0;
    return this.pendingUpdateMs = 0, this.pendingUpdateSteps = 0, this.pendingDrawCalls = 0, this.statsOverlayTiming.frameMs = 0, this.statsOverlayTiming.updateMs = 0, this.statsOverlayTiming.renderMs = 0, this.statsOverlayTiming.updateSteps = 0, this.statsOverlayTiming.drawCalls = 0, this.loop = new As(s, () => {
      const a = performance.now();
      this.demo?.update(), this.pendingUpdateMs += Math.max(0, performance.now() - a), this.pendingUpdateSteps++;
    }, () => {
      const a = performance.now();
      let o = 0;
      if (this.renderer) {
        this.beginRenderFrame(), this.renderer.beginFrame();
        const h = performance.now();
        this.demo?.render(), o = Math.max(0, performance.now() - h), this.palette && this.paletteEffects.activeCount > 0 && this.paletteEffects.update(this.palette), this.statsOverlay && this.systemFont && this.statsOverlay.updateAndRender(this.renderer, this.systemFont, this.pointer, this.keyboard, this.loop?.getTicks() ?? 0, () => this.demo?.statsOverlayRows?.(), this.statsOverlayTiming, this.palette, this.framePaletteUsageMask), this.renderer.endFrame();
      }
      this.pointer?.endFrame();
      const l = this.loop?.getTicks() ?? 0;
      this.keyboard?.endFrame(l), this.gamepad?.endFrame(l), this.statsOverlayTiming.frameMs = Math.max(0, performance.now() - a), this.statsOverlayTiming.updateMs = this.pendingUpdateMs, this.statsOverlayTiming.renderMs = o, this.statsOverlayTiming.updateSteps = this.pendingUpdateSteps, this.statsOverlayTiming.drawCalls = this.pendingDrawCalls, this.pendingUpdateMs = 0, this.pendingUpdateSteps = 0, this.pendingDrawCalls = 0;
    }, n), this.loop.start(), console.log("[BT] Initialization complete"), true;
  }
  loadHardwareSettings(e) {
    try {
      this.hwSettings = $s(e.configure?.());
    } catch (s) {
      return console.error("[BT] demo.configure() threw; falling back to defaultConfig()", s), this.hwSettings = Kt(), false;
    }
    this.applyBackendQueryOverride();
    const i = Ii(this.hwSettings);
    if (i)
      return console.error(`[BT] ${i}`), false;
    const { targetFPS: r } = this.hwSettings;
    return !Number.isFinite(r) || r <= 0 ? (console.error(`[BT] Invalid targetFPS: ${r}. Must be a finite number > 0.`), false) : true;
  }
  setupStatsOverlay() {
    this.statsOverlay = null;
    const e = this.hwSettings;
    if (!e || e.statsOverlayEnabled === false || !this.systemFont) return;
    const i = this.systemFont.measureTextSize("A").height, r = Lr(e.displaySize.x, e.displaySize.y, i), s = typeof globalThis.document < "u" ? globalThis.document.title : void 0;
    if (!this.activeBackend) throw new Error(si);
    this.statsOverlay = new ys(r, Nr(s), e.targetFPS, this.activeBackend, e.statsOverlayStyle, e.statsOverlayPaletteView === true, e.statsOverlayPaletteColumns, e.statsOverlayTimingChart === true, e.statsOverlayTimingChartStyle, e.statsOverlayTimingChartHeight, e.statsOverlayVisibleAtStart === true, e.statsOverlayToggleHintVisible !== false, e.statsOverlayToggleEnabled !== false);
  }
  attachInputSubsystems(e) {
    const i = this.hwSettings;
    i && (this.pointer?.detach(), this.pointer = new zr(), this.pointer.attach(e, i.displaySize), this.keyboard?.detach(), this.keyboard = new Ar(), this.keyboard.attach(e, { getTicks: () => this.loop?.getTicks() ?? 0 }), this.gamepad?.detach(), this.gamepad = new Rr(), this.gamepad.attach());
  }
  stop() {
    this.loop?.stop(), this.clearInputSubsystems();
  }
  getTicks() {
    return this.loop?.getTicks() ?? 0;
  }
  resetTicks() {
    this.loop?.resetTicks();
  }
  getHardwareSettings() {
    return this.hwSettings;
  }
  getDevice() {
    return this.device;
  }
  getContext() {
    return this.context;
  }
  getCanvas() {
    return this.canvas;
  }
  getRenderer() {
    return this.renderer;
  }
  getRequestedBackend() {
    return this.hwSettings ? this.hwSettings.backend ?? "webgpu" : null;
  }
  getActiveBackend() {
    return this.activeBackend;
  }
  getPointer() {
    return this.pointer;
  }
  getKeyboard() {
    return this.keyboard;
  }
  getGamepad() {
    return this.gamepad;
  }
  getPalette() {
    return this.palette;
  }
  setPalette(e) {
    this.spriteSheets.size > 0 && console.warn("[BT] Active palette structure changed. Call BT.spritesRefresh() to update loaded sprites."), this.paletteEffects.clear(), this.palette = e, this.renderer?.setPalette(e);
  }
  setClearColor(e) {
    this.assertPaletteIndex(e), this.trackPaletteIndexUsed(e), this.renderer?.setClearColor(e);
  }
  clearRect(e, i) {
    this.assertPaletteIndex(i), this.trackPaletteIndexUsed(i), this.markDrawCall(), this.renderer?.clearRect(e, i);
  }
  drawPixel(e, i) {
    this.assertPaletteIndex(i), this.trackPaletteIndexUsed(i), this.markDrawCall(), this.renderer?.drawPixel(e, i);
  }
  drawLine(e, i, r) {
    this.assertPaletteIndex(r), this.trackPaletteIndexUsed(r), this.markDrawCall(), this.renderer?.drawLine(e, i, r);
  }
  drawRect(e, i) {
    this.assertPaletteIndex(i), this.trackPaletteIndexUsed(i), this.markDrawCall(), this.renderer?.drawRect(e, i);
  }
  drawRectFill(e, i) {
    this.assertPaletteIndex(i), this.trackPaletteIndexUsed(i), this.markDrawCall(), this.renderer?.drawRectFill(e, i);
  }
  drawSystemText(e, i, r) {
    this.assertPaletteIndex(i), i !== 0 && this.systemFont && (this.trackPaletteIndexUsed(i), this.markDrawCall(), this.renderer?.drawBitmapText(this.systemFont, e, r, i - 1));
  }
  getSystemFont() {
    return this.systemFont;
  }
  drawSprite(e, i, r, s = 0) {
    this.assertPaletteIndex(s), this.requireIndexizedSheet(e), this.renderer && this.shouldTrackFramePaletteUsage() && e.markPaletteIndicesInRect(i, s, this.framePaletteUsageMask), this.markDrawCall(), this.renderer?.drawSprite(e, i, r, s);
  }
  drawBitmapText(e, i, r, s = 0) {
    this.assertPaletteIndex(s), this.requireIndexizedSheet(e.getSpriteSheet()), this.renderer && this.markBitmapTextPaletteUsage(e, r, s), this.markDrawCall(), this.renderer?.drawBitmapText(e, i, r, s);
  }
  spritesRefresh() {
    if (!this.palette) throw new Error(k());
    let e = 0;
    for (const i of this.spriteSheets) {
      if (!i.isIndexized()) {
        this.spriteSheets.delete(i);
        continue;
      }
      try {
        i.reindexize(this.palette), e++;
      } catch (r) {
        console.error("[BT] spritesRefresh: failed to reindexize sheet, removing from registry:", r), this.spriteSheets.delete(i);
      }
    }
    console.log(`[BT] Refreshed ${e} sprite sheet(s) against current palette`);
  }
  captureFrame() {
    return this.renderer ? this.renderer.captureFrame() : Promise.reject(/* @__PURE__ */ new Error("Can't capture frame: renderer not initialized"));
  }
  setCameraOffset(e) {
    this.renderer?.setCameraOffset(e);
  }
  getCameraOffset() {
    return this.renderer?.getCameraOffset() ?? g.zero();
  }
  resetCamera() {
    this.renderer?.resetCamera();
  }
  paletteCycle(e, i, r) {
    if (!Number.isFinite(r)) throw new Error(`paletteCycle: 'speed' should be a number (got ${r}).`);
    if (!Number.isInteger(e) || !Number.isInteger(i) || e >= i) throw new Error(`paletteCycle: start must be an integer less than end, got [${e}, ${i}].`);
    this.paletteEffects.add(new sr(e, i, r));
  }
  paletteFade(e, i, r) {
    if (!this.palette) throw new Error(k());
    this.assertFiniteDuration("paletteFade", i), this.paletteEffects.add(new nr(this.palette, e, i, r));
  }
  paletteFadeRange(e, i, r, s, n) {
    if (!this.palette) throw new Error(k());
    this.assertFiniteDuration("paletteFadeRange", s), this.paletteEffects.add(new ar(e, i, this.palette, r, s, n));
  }
  paletteFlash(e, i) {
    if (!this.palette) throw new Error(k());
    this.assertFiniteDuration("paletteFlash", i), this.paletteEffects.add(new or(e, i));
  }
  paletteSwap(e, i) {
    if (!this.palette) throw new Error(k());
    lr(this.palette, e, i);
  }
  paletteClearEffects() {
    this.paletteEffects.clear();
  }
  effectAdd(e) {
    if (!this.renderer) throw new Error("Cannot add effect: renderer not initialized.");
    this.renderer.addEffect(e);
  }
  effectRemove(e) {
    if (!this.renderer) throw new Error("Cannot remove effect: renderer not initialized.");
    this.renderer.removeEffect(e);
  }
  effectClear() {
    if (!this.renderer) throw new Error("Cannot clear effects: renderer not initialized.");
    this.renderer.clearEffects();
  }
  async initRenderer(e, i) {
    if (Rs(e, {
      displaySize: i.displaySize,
      maxCanvasSize: i.maxCanvasSize ?? new g(he.x, he.y),
      ...i.drawingBufferSize !== void 0 ? { drawingBufferSize: i.drawingBufferSize } : {}
    }), (i.backend ?? "webgpu") !== "software") {
      let r = null;
      try {
        r = await Hs(e, i.displaySize, i.drawingBufferSize);
      } catch (s) {
        if (s instanceof ze) return false;
      }
      if (r)
        return this.device = r.device, this.context = r.context, console.log("[BT] Initializing renderer (backend: webgpu)"), this.renderer = new Os(r.device, r.context, i.displaySize, i.drawingBufferSize !== void 0 ? r.drawingBufferSize : void 0, i.outputUpscaleFilter ?? "nearest"), await this.renderer.init() ? (this.activeBackend = "webgpu", console.log("[BT] Renderer initialized"), true) : (console.error("[BT] Failed to initialize renderer"), false);
      console.warn("[BT] WebGPU unavailable, falling back to software renderer");
    }
    return this.device = null, this.context = null, console.log("[BT] Initializing renderer (backend: software)"), this.renderer = new Gr(e, i.displaySize, i.drawingBufferSize), await this.renderer.init() ? (this.activeBackend = "software", console.log("[BT] Renderer initialized"), true) : (console.error("[BT] Failed to initialize renderer"), false);
  }
  applyBackendQueryOverride() {
    if (!this.hwSettings) return;
    const e = _a15.getBackendQueryOverride();
    e && (this.hwSettings.backend = e, console.info(`[BT] URL override selected backend: ${e}`));
  }
  static getBackendQueryOverride() {
    const e = typeof globalThis.location?.search == "string" ? globalThis.location.search : typeof window < "u" ? window.location?.search : "";
    if (!e) return null;
    try {
      if (new URLSearchParams(e).get("backend") === "software") return "software";
    } catch (i) {
      console.warn("[BT] Failed to parse backend query override:", i);
    }
    return null;
  }
  clearInputSubsystems() {
    this.pointer?.detach(), this.pointer = null, this.keyboard?.detach(), this.keyboard = null, this.gamepad?.detach(), this.gamepad = null;
  }
  async runDemoInit(e) {
    try {
      return await e.init() ? true : (console.error("[BT] Demo initialization failed"), this.clearInputSubsystems(), false);
    } catch (i) {
      return console.error("[BT] Demo initialization threw", i), this.clearInputSubsystems(), false;
    }
  }
  handleFrameDrop(e) {
    console.warn(`[BT] Dropped ${e.droppedFrames} frame(s) (frame time ${e.deltaTime.toFixed(1)}ms, expected ${e.expectedInterval.toFixed(1)}ms)`);
  }
  requireIndexizedSheet(e) {
    if (!e.isIndexized()) throw new Error(Ci());
    this.spriteSheets.add(e);
  }
  assertFiniteDuration(e, i) {
    if (!Number.isFinite(i) || i < 0) throw new Error(`${e}: the time should be a non-negative number of milliseconds (got ${i}).`);
  }
  markDrawCall() {
    this.pendingDrawCalls++;
  }
  beginRenderFrame() {
    this.statsOverlay && this.statsOverlay.handleToggle(this.pointer, this.keyboard, this.loop?.getTicks() ?? 0), $i(this.framePaletteUsageMask);
  }
  shouldTrackFramePaletteUsage() {
    return this.statsOverlay?.tracksPaletteUsage ?? false;
  }
  trackPaletteIndexUsed(e) {
    !this.shouldTrackFramePaletteUsage() || !this.renderer || Bt(this.framePaletteUsageMask, e);
  }
  markBitmapTextPaletteUsage(e, i, r) {
    if (!this.shouldTrackFramePaletteUsage()) return;
    const s = e.getSpriteSheet();
    for (const n of i) {
      const a = e.getGlyph(n);
      a !== null && s.markPaletteIndicesInRect(a.rect, r, this.framePaletteUsageMask);
    }
  }
  assertPaletteIndex(e) {
    if (!Number.isInteger(e) || e < 0) throw new Error(yt(e));
    if (this.palette && e >= this.palette.size) throw new Error(vt(e, this.palette.size));
  }
}, __publicField(_a15, "VERSION_MAJOR", 1), __publicField(_a15, "VERSION_MINOR", 0), __publicField(_a15, "VERSION_PATCH", 5), __publicField(_a15, "_instance", null), _a15);
var Y = [
  1,
  2,
  4,
  8,
  16,
  32,
  64,
  128,
  256,
  512,
  1024,
  2048
];
var jt = {
  1: ["KeyW"],
  2: ["KeyS"],
  4: ["KeyA"],
  8: ["KeyD"],
  16: ["Space", "KeyB"],
  32: ["KeyN"],
  64: [],
  128: [],
  256: [],
  512: [],
  1024: ["Digit5"],
  2048: ["Escape"]
};
var Zt = {
  1: ["ArrowUp"],
  2: ["ArrowDown"],
  4: ["ArrowLeft"],
  8: ["ArrowRight"],
  16: ["Semicolon", "Numpad1"],
  32: ["Quote", "Numpad2"],
  64: [],
  128: [],
  256: [],
  512: [],
  1024: ["Backspace", "NumpadDivide"],
  2048: []
};
function gt(t) {
  const e = /* @__PURE__ */ new Map();
  for (const i of Y) e.set(i, [...t[i] ?? []]);
  return e;
}
function Ys() {
  return [gt(jt), gt(Zt)];
}
var R = class {
  constructor() {
    __publicField(this, "samplerFilter", "linear");
    __publicField(this, "device", null);
    __publicField(this, "pipeline", null);
    __publicField(this, "uniformBuffer", null);
    __publicField(this, "sampler", null);
    __publicField(this, "bindGroupLayout", null);
    __publicField(this, "uniformData", null);
    __publicField(this, "bindGroups", /* @__PURE__ */ new WeakMap());
  }
  init(t, e, i) {
    if (this.uniformBytes <= 0 || this.uniformBytes % 16 !== 0) throw new Error(`FullscreenEffect: uniformBytes must be a positive multiple of 16 (got ${this.uniformBytes}).`);
    this.device = t, this.uniformData = new Float32Array(new ArrayBuffer(this.uniformBytes));
    const r = t.createShaderModule({
      label: `${this.label} Shader`,
      code: De + this.fragmentShader
    });
    this.pipeline = t.createRenderPipeline({
      label: `${this.label} Pipeline`,
      layout: "auto",
      vertex: {
        module: r,
        entryPoint: "vs_main"
      },
      fragment: {
        module: r,
        entryPoint: "fs_main",
        targets: [{ format: e }]
      },
      primitive: {
        topology: "triangle-list",
        cullMode: "none"
      }
    }), this.bindGroupLayout = this.pipeline.getBindGroupLayout(0), this.uniformBuffer = t.createBuffer({
      label: `${this.label} Uniform Buffer`,
      size: this.uniformBytes,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.sampler = t.createSampler({
      label: `${this.label} Sampler`,
      magFilter: this.samplerFilter,
      minFilter: this.samplerFilter,
      addressModeU: "clamp-to-edge",
      addressModeV: "clamp-to-edge"
    });
  }
  updateUniforms(t, e) {
    !this.device || !this.uniformBuffer || !this.uniformData || (this.writeUniforms(t, e), this.device.queue.writeBuffer(this.uniformBuffer, 0, this.uniformData));
  }
  encodePass(t, e, i) {
    if (!this.pipeline) return;
    const r = this.getOrCreateBindGroup(e), s = t.beginRenderPass({
      label: `${this.label} Pass`,
      colorAttachments: [{
        view: i,
        clearValue: {
          r: 0,
          g: 0,
          b: 0,
          a: 1
        },
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    s.setPipeline(this.pipeline), s.setBindGroup(0, r), s.draw(3, 1, 0, 0), s.end();
  }
  dispose() {
    this.uniformBuffer?.destroy(), this.uniformBuffer = null, this.pipeline = null, this.bindGroupLayout = null, this.sampler = null, this.device = null, this.uniformData = null, this.bindGroups = /* @__PURE__ */ new WeakMap();
  }
  getOrCreateBindGroup(t) {
    const e = this.bindGroups.get(t);
    if (e) return e;
    if (!this.device || !this.bindGroupLayout || !this.uniformBuffer || !this.sampler) throw new Error(`${this.label}.encodePass: effect was not initialized.`);
    const i = this.device.createBindGroup({
      label: `${this.label} Bind Group`,
      layout: this.bindGroupLayout,
      entries: [
        {
          binding: 0,
          resource: { buffer: this.uniformBuffer }
        },
        {
          binding: 1,
          resource: t
        },
        {
          binding: 2,
          resource: this.sampler
        }
      ]
    });
    return this.bindGroups.set(t, i), i;
  }
};
var Ne = class extends R {
  constructor() {
    super(...arguments);
    __publicField(this, "tier", "display");
    __publicField(this, "curvature", 0.05);
    __publicField(this, "label", "BarrelDistortion");
    __publicField(this, "uniformBytes", 16);
    __publicField(this, "fragmentShader", Xs);
  }
  writeUniforms(t, e) {
    const i = this.uniformData;
    i && (i[0] = e.x, i[1] = e.y, i[2] = this.curvature, i[3] = 0);
  }
};
var Xs = `
struct Params {
    resolution: vec2<f32>,
    curvature: f32,
    _pad: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var samp: sampler;

fn warp(uv: vec2<f32>) -> vec2<f32> {
    let delta = uv - vec2<f32>(0.5);
    let d2 = dot(delta, delta);
    return uv + delta * d2 * params.curvature;
}

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
    let warped = warp(in.uv);

    // Sample first (uniform control flow), then mask out-of-bounds. WGSL
    // forbids textureSample inside data-dependent branches because of mip
    // derivatives; textureSampleLevel sidesteps that, but fetching at LOD 0
    // also avoids any sampler derivative work entirely.
    let sampled = textureSampleLevel(src, samp, warped, 0.0);

    let inBounds = warped.x >= 0.0 && warped.x <= 1.0 && warped.y >= 0.0 && warped.y <= 1.0;
    return select(vec4<f32>(0.0, 0.0, 0.0, 1.0), sampled, inBounds);
}
`;
var Le = class extends R {
  constructor() {
    super(...arguments);
    __publicField(this, "tier", "display");
    __publicField(this, "spread", 3);
    __publicField(this, "glow", 0.18);
    __publicField(this, "label", "Bloom");
    __publicField(this, "uniformBytes", 16);
    __publicField(this, "fragmentShader", Ws);
  }
  writeUniforms(t, e) {
    const i = this.uniformData;
    i && (i[0] = e.x, i[1] = e.y, i[2] = this.spread, i[3] = this.glow);
  }
};
var Ws = `
struct Params {
    resolution: vec2<f32>,
    spread: f32,
    glow: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var samp: sampler;

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
    let texelSize = vec2<f32>(1.0) / params.resolution;
    var sum = vec4<f32>(0.0);

    for (var x: i32 = -2; x <= 2; x = x + 1) {
        for (var y: i32 = -2; y <= 2; y = y + 1) {
            let offset = vec2<f32>(f32(x), f32(y)) * texelSize * params.spread;
            sum = sum + textureSample(src, samp, in.uv + offset);
        }
    }

    sum = sum / 25.0;

    let orig = textureSample(src, samp, in.uv);
    return orig + (sum - orig) * params.glow;
}
`;
var qs = class extends R {
  constructor() {
    super(...arguments);
    __publicField(this, "tier", "display");
    __publicField(this, "aberration", 1);
    __publicField(this, "label", "ChromaticAberration");
    __publicField(this, "uniformBytes", 16);
    __publicField(this, "fragmentShader", Ks);
  }
  writeUniforms(t, e) {
    const i = this.uniformData;
    i && (i[0] = e.x, i[1] = e.y, i[2] = this.aberration, i[3] = 0);
  }
};
var Ks = `
struct Params {
    resolution: vec2<f32>,
    aberration: f32,
    _pad: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var samp: sampler;

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
    let off = vec2<f32>(params.aberration, 0.0) / params.resolution;
    let center = textureSample(src, samp, in.uv);
    let r = textureSample(src, samp, in.uv - off).r;
    let b = textureSample(src, samp, in.uv + off).b;
    return vec4<f32>(r, center.g, b, center.a);
}
`;
var Ve = class extends R {
  constructor() {
    super(...arguments);
    __publicField(this, "tier", "display");
    __publicField(this, "amount", 1);
    __publicField(this, "label", "Flicker");
    __publicField(this, "uniformBytes", 16);
    __publicField(this, "fragmentShader", js);
  }
  writeUniforms(t, e) {
    const i = this.uniformData;
    i && (i[0] = e.x, i[1] = e.y, i[2] = this.amount, i[3] = 0);
  }
};
var js = `
struct Params {
    resolution: vec2<f32>,
    amount: f32,
    _pad: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var samp: sampler;

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
    let color = textureSample(src, samp, in.uv);
    return vec4<f32>(color.rgb * params.amount, color.a);
}
`;
var Zs = class extends R {
  constructor() {
    super(...arguments);
    __publicField(this, "tier", "display");
    __publicField(this, "amount", 0.06);
    __publicField(this, "time", 0);
    __publicField(this, "label", "Interference");
    __publicField(this, "uniformBytes", 16);
    __publicField(this, "fragmentShader", Js);
  }
  writeUniforms(t, e) {
    const i = this.uniformData;
    i && (i[0] = e.x, i[1] = e.y, i[2] = this.amount, i[3] = this.time);
  }
};
var Js = `
struct Params {
    resolution: vec2<f32>,
    amount: f32,
    time: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var samp: sampler;

fn random(uv: vec2<f32>) -> f32 {
    return fract(cos(uv.x * 83.4827 + uv.y * 92.2842) * 43758.5453);
}

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
    if (params.amount <= 0.0) {
        return textureSample(src, samp, in.uv);
    }

    let row = floor(in.uv.y * params.resolution.y);
    let jitter = (random(vec2<f32>(row, fract(params.time))) - 0.5) * params.amount;
    let off = vec2<f32>(jitter, 0.0);

    return textureSample(src, samp, in.uv + off);
}
`;
var $e = class extends R {
  constructor() {
    super(...arguments);
    __publicField(this, "tier", "display");
    __publicField(this, "amount", 0.025);
    __publicField(this, "time", 0);
    __publicField(this, "label", "Noise");
    __publicField(this, "uniformBytes", 16);
    __publicField(this, "fragmentShader", Qs);
  }
  writeUniforms(t, e) {
    const i = this.uniformData;
    i && (i[0] = e.x, i[1] = e.y, i[2] = this.amount, i[3] = this.time);
  }
};
var Qs = `
struct Params {
    resolution: vec2<f32>,
    amount: f32,
    time: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var samp: sampler;

fn random(uv: vec2<f32>) -> f32 {
    return fract(cos(uv.x * 83.4827 + uv.y * 92.2842) * 43758.5453);
}

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
    let color = textureSample(src, samp, in.uv);

    if (params.amount <= 0.0) {
        return color;
    }

    let n = (random(in.uv + vec2<f32>(fract(params.time))) - 0.5) * params.amount * 2.0;
    return vec4<f32>(color.rgb + vec3<f32>(n), color.a);
}
`;
var en = class extends R {
  constructor() {
    super(...arguments);
    __publicField(this, "tier", "display");
    __publicField(this, "intensity", 0.18);
    __publicField(this, "size", 6);
    __publicField(this, "border", 0.5);
    __publicField(this, "label", "RGBMask");
    __publicField(this, "uniformBytes", 32);
    __publicField(this, "fragmentShader", tn);
  }
  writeUniforms(t, e) {
    const i = this.uniformData;
    i && (i[0] = e.x, i[1] = e.y, i[2] = this.intensity, i[3] = Math.max(this.size, 1e-3), i[4] = this.border);
  }
};
var tn = `
struct Params {
    resolution: vec2<f32>,
    intensity: f32,
    size: f32,
    border: f32,
    _pad0: f32,
    _pad1: f32,
    _pad2: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var samp: sampler;

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
    let color = textureSample(src, samp, in.uv);

    if (params.intensity <= 0.0) {
        return color;
    }

    let pixel = in.uv * params.resolution;
    let coord = pixel / params.size;
    let subcoord = coord * vec2<f32>(3.0, 1.0);
    let cellOffset = vec2<f32>(0.0, fract(floor(coord.x) * 0.5));
    let subFloor = floor(subcoord.x);
    let ind = subFloor - 3.0 * floor(subFloor / 3.0);

    var maskColor = vec3<f32>(
        select(0.0, 1.0, ind < 0.5),
        select(0.0, 1.0, ind >= 0.5 && ind < 1.5),
        select(0.0, 1.0, ind >= 1.5),
    ) * 3.0;

    let cellUV = fract(subcoord + cellOffset) * 2.0 - vec2<f32>(1.0);
    let borderXY = vec2<f32>(1.0) - cellUV * cellUV * params.border;
    maskColor = maskColor * (borderXY.x * borderXY.y);

    let modulated = color.rgb * (1.0 + (maskColor - vec3<f32>(1.0)) * params.intensity);
    return vec4<f32>(modulated, color.a);
}
`;
var rn = class extends R {
  constructor() {
    super(...arguments);
    __publicField(this, "tier", "display");
    __publicField(this, "amount", 0.1);
    __publicField(this, "speed", 1);
    __publicField(this, "time", 0);
    __publicField(this, "label", "RollLine");
    __publicField(this, "uniformBytes", 32);
    __publicField(this, "fragmentShader", sn);
  }
  writeUniforms(t, e) {
    const i = this.uniformData;
    i && (i[0] = e.x, i[1] = e.y, i[2] = this.amount, i[3] = this.speed, i[4] = this.time);
  }
};
var sn = `
struct Params {
    resolution: vec2<f32>,
    amount: f32,
    speed: f32,
    time: f32,
    _pad0: f32,
    _pad1: f32,
    _pad2: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var samp: sampler;

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
    let color = textureSample(src, samp, in.uv);

    if (params.amount <= 0.0) {
        return color;
    }

    let x = in.uv.y * 3.0 - params.time * params.speed;
    let f = cos(x) * cos(x * 2.35 + 1.1) * cos(x * 4.45 + 2.3);
    let line = smoothstep(0.5, 0.9, f) * params.amount;

    return vec4<f32>(color.rgb * (1.0 + line * 1.5), color.a);
}
`;
var He = class extends R {
  constructor() {
    super(...arguments);
    __publicField(this, "tier", "display");
    __publicField(this, "amount", 0.55);
    __publicField(this, "strength", -8);
    __publicField(this, "density", 240);
    __publicField(this, "label", "Scanlines");
    __publicField(this, "uniformBytes", 16);
    __publicField(this, "fragmentShader", nn);
  }
  writeUniforms(t, e) {
    const i = this.uniformData;
    i && (i[0] = this.amount, i[1] = this.strength, i[2] = this.density, i[3] = 0);
  }
};
var nn = `
struct Params {
    amount: f32,
    strength: f32,
    density: f32,
    _pad: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var samp: sampler;

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
    let color = textureSample(src, samp, in.uv);

    if (params.amount <= 0.0) {
        return color;
    }

    let y = in.uv.y * params.density;
    let phase = fract(y) - 0.5;
    let weight = exp2(params.strength * phase * phase);
    let scaled = mix(1.0, weight, params.amount);

    return vec4<f32>(color.rgb * scaled, color.a);
}
`;
var Jt = class extends R {
  constructor() {
    super(...arguments);
    __publicField(this, "tier", "display");
    __publicField(this, "amount", 0.35);
    __publicField(this, "label", "Vignette");
    __publicField(this, "uniformBytes", 16);
    __publicField(this, "fragmentShader", an);
  }
  writeUniforms(t, e) {
    const i = this.uniformData;
    i && (i[0] = e.x, i[1] = e.y, i[2] = this.amount, i[3] = 0);
  }
};
var an = `
struct Params {
    resolution: vec2<f32>,
    amount: f32,
    _pad: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var samp: sampler;

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
    let color = textureSample(src, samp, in.uv);

    if (params.amount <= 0.0) {
        return color;
    }

    let centered = in.uv * 2.0 - vec2<f32>(1.0);
    let edgeRaw = vec2<f32>(1.0) - centered * centered;
    let edge = max(edgeRaw, vec2<f32>(0.0));
    let weight = pow(edge.x * edge.y, params.amount);

    return vec4<f32>(color.rgb * weight, color.a);
}
`;
function un() {
  const t = new Ne();
  t.curvature = 0.04;
  const e = new He();
  e.amount = 0.5, e.strength = -7;
  const i = new Jt();
  i.amount = 0.4;
  const r = new $e();
  r.amount = 0.012;
  const s = new Ve();
  s.amount = 1;
  const n = new Le();
  return n.spread = 3.5, n.glow = 0.2, [
    t,
    e,
    i,
    r,
    s,
    n
  ];
}
function fn() {
  const t = new Ne();
  t.curvature = 0.05;
  const e = new qs();
  e.aberration = 1;
  const i = new Zs();
  i.amount = 0.06;
  const r = new rn();
  r.amount = 0.1, r.speed = 1;
  const s = new He();
  s.amount = 0.55, s.strength = -8;
  const n = new en();
  n.intensity = 0.18, n.size = 6, n.border = 0.5;
  const a = new $e();
  a.amount = 0.025;
  const o = new Ve();
  o.amount = 1;
  const l = new Le();
  return l.spread = 3, l.glow = 0.18, [
    t,
    e,
    i,
    r,
    s,
    n,
    a,
    o,
    l
  ];
}
function dn() {
  const t = new Ne();
  t.curvature = 0.04;
  const e = new He();
  e.amount = 0.55, e.strength = -7.5;
  const i = new Jt();
  i.amount = 0.35;
  const r = new $e();
  r.amount = 0.018;
  const s = new Ve();
  s.amount = 1;
  const n = new Le();
  return n.spread = 3, n.glow = 0.16, [
    t,
    e,
    i,
    r,
    s,
    n
  ];
}
async function pn() {
  document.readyState === "loading" && await new Promise((t) => {
    document.addEventListener("DOMContentLoaded", () => t());
  });
}
function ue(t, e, i, r, s) {
  return qt(t, e, r), s?.(i), {
    success: false,
    error: i
  };
}
function mn(t, e, i) {
  const r = Fs(t);
  let s;
  return r ? s = { success: true } : s = ue("Canvas Error", ti(t), /* @__PURE__ */ new Error(`Canvas element '${t}' not found`), e, i), {
    canvas: r,
    result: s
  };
}
async function gn(t, e, i, r, s) {
  const n = new t();
  if (typeof n.update != "function" || typeof n.render != "function") return ue("Demo Setup Error", "Your Demo class is missing update() or render(). Add both methods so the engine knows what to run each frame.", /* @__PURE__ */ new Error("Demo class is missing update() or render()"), i, s);
  let a, o;
  try {
    a = await f.instance.init(n, e);
  } catch (h) {
    o = h instanceof Error ? h : new Error(String(h)), console.error("[BT] Engine initialization threw an unexpected error:", o), a = false;
  }
  let l;
  return a ? (console.log("[BT] Demo started successfully"), r?.(), l = { success: true }) : l = ue("Initialization Failed", o ? {
    text: We,
    code: o.message
  } : We, o ?? /* @__PURE__ */ new Error("Engine initialization failed"), i, s), l;
}
async function Tn(t, e = {}) {
  const { canvasId: i = Xt, containerId: r = Wt, onSuccess: s, onError: n, waitForDOMReady: a = true } = e;
  let o;
  a && await pn();
  try {
    const { canvas: l, result: h } = mn(i, r, n);
    if (o = h.success, o && l) {
      l.tabIndex = 0;
      try {
        l.focus({ preventScroll: true });
      } catch {
        l.focus();
      }
      o = (await gn(t, l, r, s, n)).success;
    }
  } catch (l) {
    const h = l instanceof Error ? l : new Error(String(l));
    console.error("[BT] Bootstrap error:", h), ue("Unexpected Error", {
      text: "An unexpected error occurred during initialization:",
      code: h.message
    }, h, r, n), o = false;
  }
  return o;
}
function xn(t, e, i) {
  const r = Math.max(0, e.x - i.x), s = Math.max(0, e.y - i.y);
  return g.fromXYUnchecked(Math.max(0, Math.min(r, t.x)), Math.max(0, Math.min(s, t.y)));
}
var Ye;
var Xe;
var Ie = 61440;
var Oe = [
  4096,
  8192,
  16384,
  32768
];
var Fe = 4095;
function ei() {
  const [t, e] = Ys();
  Ye = t, Xe = e;
}
ei();
function W(t, e = "Demo Error") {
  qt(e, t), console.error(`[BT] ${e}: ${t}`);
}
function yn() {
  return f.instance.getRenderer() !== null;
}
function vn(t) {
  W(`Can't use BT.${t}() yet because the engine is still starting.
The engine isn't ready yet. Make sure all drawing happens inside update() or render().`, "Engine Not Ready");
}
function Me(t) {
  if (t === null) return "null";
  if (t === void 0) return "undefined";
  if (t instanceof g) return "Vector2i";
  if (t instanceof P) return "Rect2i";
  if (t instanceof E) return "Color32";
  if (t instanceof Promise) return "Promise (missing await?)";
  if (typeof t == "object") {
    const e = t.constructor?.name;
    return e && e.length > 0 ? e : "object";
  }
  return typeof t;
}
function xt(t) {
  W(`Did you forget to use 'await' before ${t}?`, "Missing await");
}
function O(t, e) {
  if (!yn()) {
    vn(t);
    return;
  }
  try {
    e();
  } catch (i) {
    i instanceof Error ? W(i.message) : W(String(i));
  }
}
function Re(t, e) {
  return Y.includes(t) ? e === 0 ? Ye.get(t) ?? null : e === 1 ? Xe.get(t) ?? null : null : null;
}
function Ae(t) {
  switch (t) {
    case 4096:
      return 20;
    case 8192:
      return 21;
    case 16384:
      return 22;
    case 32768:
      return 23;
    default:
      return null;
  }
}
var ee = {
  FLIP_H: 1,
  FLIP_V: 2,
  ROT_90_CW: 4,
  ROT_180_CW: 8,
  ROT_270_CW: 16,
  BTN_UP: 1,
  BTN_DOWN: 2,
  BTN_LEFT: 4,
  BTN_RIGHT: 8,
  BTN_A: 16,
  BTN_B: 32,
  BTN_X: 64,
  BTN_Y: 128,
  BTN_L: 256,
  BTN_R: 512,
  BTN_START: 1024,
  BTN_SELECT: 2048,
  BTN_POINTER_A: 4096,
  BTN_POINTER_B: 8192,
  BTN_POINTER_C: 16384,
  BTN_POINTER_D: 32768,
  PLAYER_ONE: 0,
  PLAYER_TWO: 1,
  PLAYER_THREE: 2,
  PLAYER_FOUR: 3,
  AXIS_LEFT_X: 0,
  AXIS_LEFT_Y: 1,
  AXIS_RIGHT_X: 2,
  AXIS_RIGHT_Y: 3,
  AXIS_TRIGGER_L: 4,
  AXIS_TRIGGER_R: 5,
  BTN_ABXY: 240,
  BTN_SHOULDER: 768,
  BTN_POINTER_ANY: 61440,
  DEFAULT_KEYBOARD_PLAYER1: jt,
  DEFAULT_KEYBOARD_PLAYER2: Zt,
  init: async (t, e) => await f.instance.init(t, e),
  get displaySize() {
    const t = f.instance.getHardwareSettings();
    return t ? t.displaySize.clone() : g.zero();
  },
  get drawingBufferSize() {
    const t = f.instance.getHardwareSettings()?.drawingBufferSize;
    return t ? t.clone() : null;
  },
  get outputSize() {
    const t = f.instance.getHardwareSettings();
    return t ? (t.drawingBufferSize ?? t.displaySize).clone() : g.zero();
  },
  get targetFPS() {
    const t = f.instance.getHardwareSettings();
    return t ? t.targetFPS : 60;
  },
  get requestedBackend() {
    return f.instance.getRequestedBackend();
  },
  get deltaSeconds() {
    const t = ee.targetFPS;
    return 1 / (Number.isFinite(t) && t > 0 ? t : 60);
  },
  get timeSeconds() {
    return ee.ticks * ee.deltaSeconds;
  },
  get ticks() {
    return f.instance.getTicks();
  },
  ticksReset: () => {
    f.instance.resetTicks();
  },
  get activeBackend() {
    return f.instance.getActiveBackend();
  },
  paletteCreate: (t = 256) => new Ge(t),
  paletteSet: (t) => {
    if (!(t instanceof Ge)) {
      W("BT.paletteSet expects a Palette. Did you forget to create one with BT.paletteCreate() or a preset like Palette.vga()?", "Palette Error");
      return;
    }
    f.instance.setPalette(t);
  },
  get palette() {
    const t = f.instance.getPalette();
    if (!t) throw new Error(k());
    return t;
  },
  paletteCycle: (t, e, i) => {
    f.instance.paletteCycle(t, e, i);
  },
  paletteFade: (t, e, i) => {
    f.instance.paletteFade(t, e, i);
  },
  paletteFadeRange: (t, e, i, r, s) => {
    f.instance.paletteFadeRange(t, e, i, r, s);
  },
  paletteFlash: (t, e) => {
    f.instance.paletteFlash(t, e);
  },
  paletteSwap: (t, e) => {
    f.instance.paletteSwap(t, e);
  },
  paletteClearEffects: () => {
    f.instance.paletteClearEffects();
  },
  effectAdd: (t) => {
    O("effectAdd", () => {
      f.instance.effectAdd(t);
    });
  },
  effectRemove: (t) => {
    O("effectRemove", () => {
      f.instance.effectRemove(t);
    });
  },
  effectClear: () => {
    O("effectClear", () => {
      f.instance.effectClear();
    });
  },
  preset: {
    crtPipBoy: fn,
    amber: un,
    green: dn
  },
  clear: (t) => {
    O("clear", () => {
      f.instance.setClearColor(t);
    });
  },
  clearRect: (t, e) => {
    O("clearRect", () => {
      f.instance.clearRect(t, e);
    });
  },
  drawPixel: (t, e, i) => {
    O("drawPixel", () => {
      if (t instanceof g && typeof e == "number" && i === void 0) {
        f.instance.drawPixel(new g(t.x, t.y), e);
        return;
      }
      if (typeof t == "number" && typeof e == "number" && typeof i == "number") {
        f.instance.drawPixel(new g(t, e), i);
        return;
      }
      W(`drawPixel expects (x, y, paletteIndex) or (Vector2i, paletteIndex). Got: [${[
        Me(t),
        Me(e),
        Me(i)
      ].filter((r) => r !== "undefined").join(", ")}]`, "Wrong drawPixel Arguments");
    });
  },
  drawLine: (t, e, i) => {
    O("drawLine", () => {
      f.instance.drawLine(t, e, i);
    });
  },
  drawRect: (t, e) => {
    O("drawRect", () => {
      f.instance.drawRect(t, e);
    });
  },
  drawRectFill: (t, e) => {
    O("drawRectFill", () => {
      f.instance.drawRectFill(t, e);
    });
  },
  cameraSet: (t) => {
    f.instance.setCameraOffset(t);
  },
  get camera() {
    return f.instance.getCameraOffset();
  },
  cameraClamp: (t, e, i) => xn(t, e, i ?? ee.displaySize),
  cameraReset: () => {
    f.instance.resetCamera();
  },
  pointerPos: (t = 0) => f.instance.getPointer()?.getPos(t) ?? g.zero(),
  pointerDelta: (t = 0) => f.instance.getPointer()?.getDelta(t) ?? g.zero(),
  pointerPosValid: (t = 0) => f.instance.getPointer()?.isValid(t) ?? false,
  get pointerScrollDelta() {
    return f.instance.getPointer()?.getScrollDelta() ?? 0;
  },
  hideCursor: () => {
    f.instance.getPointer()?.hideCursor();
  },
  showCursor: () => {
    f.instance.getPointer()?.showCursor();
  },
  buttonDown: (t, e = 0) => {
    if (!Number.isInteger(t) || t <= 0) return false;
    const i = t & Ie;
    if (i !== 0) for (const s of Oe) {
      if ((i & s) === 0) continue;
      const n = Ae(s);
      if (n !== null && (f.instance.getPointer()?.isButtonDown(n, e) ?? false)) return true;
    }
    const r = t & Fe;
    for (const s of Y) {
      if ((r & s) === 0) continue;
      const n = f.instance.getKeyboard()?.isButtonDown(Re(s, e) ?? []) ?? false, a = f.instance.getGamepad()?.isButtonDown(s, e) ?? false;
      if (n || a) return true;
    }
    return false;
  },
  buttonPressed: (t, e = 0, i) => {
    if (!Number.isInteger(t) || t <= 0) return false;
    const r = t & Ie;
    if (r !== 0) for (const a of Oe) {
      if ((r & a) === 0) continue;
      const o = Ae(a);
      if (o !== null && (f.instance.getPointer()?.isButtonPressed(o, e) ?? false)) return true;
    }
    const s = t & Fe, n = f.instance.getTicks();
    for (const a of Y) {
      if ((s & a) === 0) continue;
      const o = f.instance.getKeyboard(), l = f.instance.getGamepad(), h = Re(a, e) ?? [], c = o?.isButtonDown(h) ?? false, u = l?.isButtonDown(a, e) ?? false, d = o?.isButtonPressed(h, i, n) ?? false, m = l?.isButtonPressed(a, e, i, n) ?? false;
      if (i !== void 0 && i > 0 ? d || m : d && !(u && !m) || m && !(c && !d)) return true;
    }
    return false;
  },
  buttonReleased: (t, e = 0) => {
    if (!Number.isInteger(t) || t <= 0) return false;
    const i = t & Ie;
    if (i !== 0) for (const s of Oe) {
      if ((i & s) === 0) continue;
      const n = Ae(s);
      if (n !== null && (f.instance.getPointer()?.isButtonReleased(n, e) ?? false)) return true;
    }
    const r = t & Fe;
    for (const s of Y) {
      if ((r & s) === 0) continue;
      const n = f.instance.getKeyboard(), a = f.instance.getGamepad(), o = Re(s, e) ?? [], l = n?.isButtonDown(o) ?? false, h = a?.isButtonDown(s, e) ?? false, c = n?.isButtonReleased(o) ?? false, u = a?.isButtonReleased(s, e) ?? false;
      if (c && !(h && !u) || u && !(l && !c)) return true;
    }
    return false;
  },
  inputMap: (t, e, ...i) => {
    if (t !== 0 && t !== 1 || !Y.includes(e)) return;
    const r = [...i];
    t === 0 ? Ye.set(e, r) : Xe.set(e, r);
  },
  inputMapReset: () => {
    ei();
  },
  getAxis: (t, e = 0) => f.instance.getGamepad()?.getAxis(t, e) ?? 0,
  gamepadConnected: (t = 0) => f.instance.getGamepad()?.isConnected(t) ?? false,
  get gamepadCount() {
    return f.instance.getGamepad()?.connectedCount() ?? 0;
  },
  keyDown: (t) => f.instance.getKeyboard()?.isKeyDown(t) ?? false,
  keyPressed: (t, e) => {
    const i = f.instance.getTicks();
    return f.instance.getKeyboard()?.isKeyPressed(t, e, i) ?? false;
  },
  keyReleased: (t) => f.instance.getKeyboard()?.isKeyReleased(t) ?? false,
  get inputString() {
    return f.instance.getKeyboard()?.getInputString() ?? "";
  },
  systemPrint: (t, e, i) => {
    O("systemPrint", () => {
      f.instance.drawSystemText(t, e, i);
    });
  },
  systemPrintMeasure: (t) => {
    const e = f.instance.getSystemFont();
    if (!e) return g.zero();
    const i = e.measureTextSize(t);
    return new g(i.width, i.height);
  },
  printFont: (t, e, i, r) => {
    O("printFont", () => {
      if (t instanceof Promise) {
        xt("BitmapFont.load()");
        return;
      }
      f.instance.drawBitmapText(t, e, i, r);
    });
  },
  captureFrame: async () => await f.instance.captureFrame(),
  downloadFrame: async (t = "blit-tech-capture.png") => {
    const e = await f.instance.captureFrame(), i = URL.createObjectURL(e), r = document.createElement("a");
    r.href = i, r.download = t, r.click(), URL.revokeObjectURL(i);
  },
  drawSprite: (t, e, i, r) => {
    O("drawSprite", () => {
      if (t instanceof Promise) {
        xt("SpriteSheet.load()");
        return;
      }
      f.instance.drawSprite(t, e, i, r);
    });
  },
  spritesRefresh: () => {
    f.instance.spritesRefresh();
  }
};

// src/main.ts
var C_BG = 1;
var C_PANEL = 2;
var C_BORDER = 3;
var C_WHITE = 4;
var C_AMBER = 5;
var C_DIM = 6;
var C_LIT_HELD = 7;
var C_LIT_PRESS = 8;
var C_LIT_RELEASE = 9;
var KeyboardTestDemo = class {
  constructor() {
    __publicField(this, "palette", null);
    __publicField(this, "keys", []);
    __publicField(this, "lastActionMessage", "Press any key to test...");
    __publicField(this, "frameCount", 0);
  }
  configure() {
    return {
      displaySize: new g(320, 240),
      canvasDisplaySize: new g(960, 720),
      maxCanvasDisplaySize: new g(960, 720),
      outputUpscaleFilter: "nearest",
      targetFPS: 60
    };
  }
  async init() {
    this.palette = ee.paletteCreate(256);
    this.palette.set(C_BG, new E(10, 12, 18, 255));
    this.palette.set(C_PANEL, new E(24, 28, 38, 255));
    this.palette.set(C_BORDER, new E(60, 68, 88, 255));
    this.palette.set(C_WHITE, new E(230, 235, 245, 255));
    this.palette.set(C_AMBER, new E(245, 180, 80, 255));
    this.palette.set(C_DIM, new E(110, 120, 140, 255));
    this.palette.set(C_LIT_HELD, new E(75, 210, 120, 255));
    this.palette.set(C_LIT_PRESS, new E(255, 230, 80, 255));
    this.palette.set(C_LIT_RELEASE, new E(240, 80, 80, 255));
    ee.paletteSet(this.palette);
    this.initKeyboardLayout();
    return true;
  }
  initKeyboardLayout() {
    const keyWidth = 18;
    const keyHeight = 18;
    const gap = 2;
    const pitch = keyWidth + gap;
    this.keys.push({ code: "Escape", label: "Esc", x: 10, y: 50, w: 22, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    const fKeys = ["F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12"];
    for (let i = 0; i < 12; i++) {
      let offset = 0;
      if (i >= 4) offset += 6;
      if (i >= 8) offset += 6;
      this.keys.push({
        code: fKeys[i],
        label: fKeys[i],
        x: 38 + i * pitch + offset,
        y: 50,
        w: keyWidth,
        h: keyHeight,
        pressTimer: 0,
        releaseTimer: 0
      });
    }
    const r1 = [
      { code: "Backquote", label: "`" },
      { code: "Digit1", label: "1" },
      { code: "Digit2", label: "2" },
      { code: "Digit3", label: "3" },
      { code: "Digit4", label: "4" },
      { code: "Digit5", label: "5" },
      { code: "Digit6", label: "6" },
      { code: "Digit7", label: "7" },
      { code: "Digit8", label: "8" },
      { code: "Digit9", label: "9" },
      { code: "Digit0", label: "0" },
      { code: "Minus", label: "-" },
      { code: "Equal", label: "=" }
    ];
    for (let i = 0; i < r1.length; i++) {
      this.keys.push({
        code: r1[i].code,
        label: r1[i].label,
        x: 10 + i * pitch,
        y: 72,
        w: keyWidth,
        h: keyHeight,
        pressTimer: 0,
        releaseTimer: 0
      });
    }
    this.keys.push({ code: "Backspace", label: "Back", x: 10 + r1.length * pitch, y: 72, w: 38, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    const r2 = [
      { code: "KeyQ", label: "Q" },
      { code: "KeyW", label: "W" },
      { code: "KeyE", label: "E" },
      { code: "KeyR", label: "R" },
      { code: "KeyT", label: "T" },
      { code: "KeyY", label: "Y" },
      { code: "KeyU", label: "U" },
      { code: "KeyV", label: "V" },
      // Standard layout check: KeyI is next, but let's do QWERTY
      { code: "KeyI", label: "I" },
      { code: "KeyO", label: "O" },
      { code: "KeyP", label: "P" },
      { code: "BracketLeft", label: "[" },
      { code: "BracketRight", label: "]" }
    ];
    const qwerty = [
      { code: "KeyQ", label: "Q" },
      { code: "KeyW", label: "W" },
      { code: "KeyE", label: "E" },
      { code: "KeyR", label: "R" },
      { code: "KeyT", label: "T" },
      { code: "KeyY", label: "Y" },
      { code: "KeyU", label: "U" },
      { code: "KeyI", label: "I" },
      { code: "KeyO", label: "O" },
      { code: "KeyP", label: "P" },
      { code: "BracketLeft", label: "[" },
      { code: "BracketRight", label: "]" },
      { code: "Backslash", label: "\\" }
    ];
    this.keys.push({ code: "Tab", label: "Tab", x: 10, y: 92, w: 27, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    for (let i = 0; i < qwerty.length; i++) {
      this.keys.push({
        code: qwerty[i].code,
        label: qwerty[i].label,
        x: 39 + i * pitch,
        y: 92,
        w: qwerty[i].code === "Backslash" ? 29 : keyWidth,
        h: keyHeight,
        pressTimer: 0,
        releaseTimer: 0
      });
    }
    const asdf = [
      { code: "KeyA", label: "A" },
      { code: "KeyS", label: "S" },
      { code: "KeyD", label: "D" },
      { code: "KeyF", label: "F" },
      { code: "KeyG", label: "G" },
      { code: "KeyH", label: "H" },
      { code: "KeyJ", label: "J" },
      { code: "KeyK", label: "K" },
      { code: "KeyL", label: "L" },
      { code: "Semicolon", label: ";" },
      { code: "Quote", label: "'" }
    ];
    this.keys.push({ code: "CapsLock", label: "Caps", x: 10, y: 112, w: 32, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    for (let i = 0; i < asdf.length; i++) {
      this.keys.push({
        code: asdf[i].code,
        label: asdf[i].label,
        x: 44 + i * pitch,
        y: 112,
        w: keyWidth,
        h: keyHeight,
        pressTimer: 0,
        releaseTimer: 0
      });
    }
    this.keys.push({ code: "Enter", label: "Enter", x: 44 + asdf.length * pitch, y: 112, w: 44, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    const zxcv = [
      { code: "KeyZ", label: "Z" },
      { code: "KeyX", label: "X" },
      { code: "KeyC", label: "C" },
      { code: "KeyV", label: "V" },
      { code: "KeyB", label: "B" },
      { code: "KeyN", label: "N" },
      { code: "KeyM", label: "M" },
      { code: "Comma", label: "," },
      { code: "Period", label: "." },
      { code: "Slash", label: "/" }
    ];
    this.keys.push({ code: "ShiftLeft", label: "Shift", x: 10, y: 132, w: 42, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    for (let i = 0; i < zxcv.length; i++) {
      this.keys.push({
        code: zxcv[i].code,
        label: zxcv[i].label,
        x: 54 + i * pitch,
        y: 132,
        w: keyWidth,
        h: keyHeight,
        pressTimer: 0,
        releaseTimer: 0
      });
    }
    this.keys.push({ code: "ShiftRight", label: "Shift", x: 54 + zxcv.length * pitch, y: 132, w: 14, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: "ArrowUp", label: "^", x: 268, y: 132, w: keyWidth, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: "ControlLeft", label: "Ctrl", x: 10, y: 152, w: 24, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: "MetaLeft", label: "Win", x: 36, y: 152, w: 18, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: "AltLeft", label: "Alt", x: 56, y: 152, w: 18, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: "Space", label: "Space", x: 76, y: 152, w: 96, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: "AltRight", label: "Alt", x: 174, y: 152, w: 18, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: "MetaRight", label: "Win", x: 194, y: 152, w: 18, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: "ControlRight", label: "Ctrl", x: 214, y: 152, w: 24, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: "ArrowLeft", label: "<", x: 248, y: 152, w: keyWidth, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: "ArrowDown", label: "v", x: 268, y: 152, w: keyWidth, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: "ArrowRight", label: ">", x: 288, y: 152, w: keyWidth, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
  }
  update() {
    this.frameCount++;
    for (const key of this.keys) {
      if (ee.keyPressed(key.code)) {
        key.pressTimer = 12;
        this.lastActionMessage = `[PRESSED] code: "${key.code}" at frame ${this.frameCount}`;
      }
      if (ee.keyReleased(key.code)) {
        key.releaseTimer = 12;
        this.lastActionMessage = `[RELEASED] code: "${key.code}" at frame ${this.frameCount}`;
      }
      if (key.pressTimer > 0) key.pressTimer--;
      if (key.releaseTimer > 0) key.releaseTimer--;
    }
  }
  render() {
    ee.clear(C_BG);
    ee.systemPrint(new g(10, 10), C_WHITE, "BLIT-TECH KEYBOARD DIAGNOSTIC");
    ee.systemPrint(new g(10, 20), C_DIM, "Verifying frame-loss and edge-trigger logic");
    ee.systemPrint(new g(10, 185), C_LIT_HELD, "HELD (Green)");
    ee.systemPrint(new g(110, 185), C_LIT_PRESS, "TRANS_PRESS (Yellow)");
    ee.systemPrint(new g(230, 185), C_LIT_RELEASE, "TRANS_RELEASE (Red)");
    ee.drawRectFill(new P(10, 205, 300, 20), C_PANEL);
    ee.drawRect(new P(10, 205, 300, 20), C_BORDER);
    ee.systemPrint(new g(16, 211), C_AMBER, this.lastActionMessage);
    for (const key of this.keys) {
      const isDown = ee.keyDown(key.code);
      const isPressed = key.pressTimer > 0;
      const isReleased = key.releaseTimer > 0;
      let color = C_PANEL;
      let textColor = C_DIM;
      if (isDown) {
        color = C_LIT_HELD;
        textColor = C_BG;
      } else if (isPressed) {
        color = C_LIT_PRESS;
        textColor = C_BG;
      } else if (isReleased) {
        color = C_LIT_RELEASE;
        textColor = C_WHITE;
      }
      const rect = new P(key.x, key.y, key.w, key.h);
      ee.drawRectFill(rect, color);
      ee.drawRect(rect, C_BORDER);
      const labelW = ee.systemPrintMeasure(key.label).x;
      const labelH = ee.systemPrintMeasure(key.label).y;
      const lx = key.x + Math.floor((key.w - labelW) / 2);
      const ly = key.y + Math.floor((key.h - labelH) / 2) + 1;
      ee.systemPrint(new g(lx, ly), textColor, key.label);
    }
  }
};
Tn(KeyboardTestDemo);
