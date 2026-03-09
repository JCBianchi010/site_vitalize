import {
    P as V,
    W as I,
    A as q,
    S as B,
    a as h,
    b as g,
    U as n,
    V as v,
    M as p,
    C as M,
    c as O,
    d as $,
    O as j,
    B as N,
    F as R,
    e as F,
    R as D,
    D as W,
    f as _,
    N as z,
    g as U,
    h as E,
    i as L,
    j as H
} from "./home-e0e8a82d.js";
import {
    g as b
} from "./index-10963069.js";
import {
    a as Q
} from "./Loader-314b4f73.js";
import {
    S as k
} from "./ScrollTrigger-852a7d6d.js";
import {
    a as Z
} from "./app.js";
class J {
    constructor(e) {
        this.app = e, this.gl = window.gl, this.sizes = this.app.sizes, this.scene = this.gl.scene, this.canvas = this.gl.canvas, this.setInstance()
    }
    setInstance() {
        this.fovNum = 600, this.fov = Math.atan(this.sizes.height / 2 / this.fovNum) * 2 * (180 / Math.PI), this.instance = new V(this.fov, this.sizes.width / this.sizes.height, 1, 2500), this.instance.position.z = this.fovNum, this.scene.add(this.instance)
    }
    resize() {
        this.fov = Math.atan(this.sizes.height / 2 / this.fovNum) * 2 * (180 / Math.PI), this.instance.fov = this.fov, this.instance.aspect = this.sizes.width / this.sizes.height, this.instance.updateProjectionMatrix()
    }
    orbitControls() {
        this.controls = new OrbitControls(this.instance, this.canvas), this.controls.enableDamping = !0
    }
    update() {}
}
class K {
    constructor(e) {
        this.app = e, this.gl = window.gl, this.canvas = this.gl.canvas, this.sizes = this.app.sizes, this.scene = this.gl.scene, this.camera = this.gl.camera.instance, this.setInstance()
    }
    setInstance() {
        this.instance = new I({
            canvas: this.canvas,
            alpha: !0,
            antialias: !0
        }), this.instance.setSize(this.sizes.width, this.sizes.height), this.instance.setPixelRatio(this.sizes.pixelRatio), this.instance.render(this.scene, this.camera), this.instance.toneMapping = q, this.instance.shadowMap.enabled = !0
    }
    resize() {
        this.instance.setSize(this.sizes.width, this.sizes.height)
    }
    update() {
        this.instance.render(this.scene, this.camera)
    }
}
var X = `uniform sampler2D uTexture;
uniform sampler2D uTextureNormal;
uniform sampler2D uTextureDepth;
uniform sampler2D uCorsor;
uniform vec2 uMouse;
uniform vec2 uRes;
uniform float uDarkenMulti;
uniform float uVanish;
uniform float uAlpha;

varying vec2 vUv;

void main()
{
    vec2 uv = vUv;
    vec2 screenUv = gl_FragCoord.xy / uRes / 2.0;

    vec4 textureColor = texture2D(uTexture, uv);
    vec4 textureNormal = texture2D(uTextureNormal, uv);
    vec4 textureDepth = texture2D(uTextureDepth, uv);
    vec4 textureCorsor = texture2D(uCorsor, screenUv);

    float cursorColor = max(textureCorsor.r, textureCorsor.g) * 0.05;

    float dist = 1.0 - distance(uMouse, uv);
    dist = smoothstep(0.0, 1.0, dist);

    float area = 1.0 - smoothstep(1.0, 0.2, screenUv.y);
    vec3 darkenColors = mix(textureColor.rgb * uDarkenMulti, textureColor.rgb, cursorColor);

    float factor = (0.8 + textureDepth.r * 0.2) + dist;
    float ptl = dot(normalize(vec3(uMouse, 0.2)), textureNormal.rgb) * factor;

    vec4 color = textureColor;
    color.rgb = darkenColors;
    

    float alpha = 1.0;

    color.a *= alpha * step(uVanish, screenUv.y) * uAlpha;

    gl_FragColor = color;

    #include <colorspace_fragment>
}`,
    Y = `varying vec2 vUv;

void main()
{
    vUv = uv;
    vec4 modelPoisition = modelMatrix * vec4(position, 1.0);

    
    gl_Position = projectionMatrix * viewMatrix * modelPoisition;
}`;
const d = (l, e) => {
    l.geometry.dispose(), l.geometry = e
};
let ee = class {
    constructor(e, s, i) {
        this.app = e, this.gl = window.gl, this.sources = i, this.scroll = this.app.scroll.lenis, this.main = s, this.sizes = this.app.sizes, this.scene = this.gl.scene, this.item = this.main.querySelector(".human"), this.texture = this.sources.human, this.texture.colorSpace = B, this.textureNormal = this.sources.humanNormal, this.textureDepth = this.sources.humanDepth, this.destroyed = !1, this.init()
    }
    init() {
        this.rect = this.item.getBoundingClientRect(), this.setMaterial(), this.setGeometry(), this.setMesh(), this.setScroll(), this.setPosition(), this.debug()
    }
    debug() {
        this.app.debug.active && (this.gui = this.app.debug.gui, this.folder = this.gui.addFolder("Human").close(), this.folder.add(this.material.uniforms.uDarkenMulti, "value").min(0).max(1).step(.01).name("Darken Multi"), this.folder.add(this.material.uniforms.uVanish, "value").min(0).max(1).step(.01).name("Vanish"))
    }
    setScroll() {
        this.scroll.on("scroll", () => {
            this.setPosition()
        })
    }
    setPosition() {
        if (this.destroyed) return;
        const e = this.item.getBoundingClientRect();
        this.mesh.position.y = -e.top + this.sizes.height / 2 - e.height / 2, this.mesh.position.x = e.left - this.sizes.width / 2 + e.width / 2
    }
    updateGeometryOnTl() {
        this.mesh && (this.rect = this.item.getBoundingClientRect(), d(this.mesh, new h(this.rect.width, this.rect.height, 1, 1)))
    }
    setMaterial() {
        this.material = new g({
            fragmentShader: X,
            vertexShader: Y,
            transparent: !0,
            uniforms: {
                uTexture: new n(this.texture),
                uTextureNormal: new n(this.textureNormal),
                uTextureDepth: new n(this.textureDepth),
                uMouse: new n(new v(0, 0)),
                uRes: new n(new v(this.sizes.width, this.sizes.height)),
                uCorsor: new n(null),
                uDarkenMulti: new n(.01),
                uVanish: new n(0),
                uAlpha: new n(1)
            }
        })
    }
    setGeometry() {
        this.geometry = new h(this.rect.width, this.rect.height, 1, 1)
    }
    setMesh() {
        this.mesh = new p(this.geometry, this.material), this.scene.add(this.mesh), this.mesh.visible = !1, this.mesh.position.z = 2
    }
    resize() {
        this.rect = this.item.getBoundingClientRect(), d(this.mesh, new h(this.rect.width, this.rect.height, 1, 1)), this.material.uniforms.uRes.value = new v(this.sizes.width, this.sizes.height), this.setPosition()
    }
    update(e) {
        this.mesh && (this.material.uniforms.uMouse.value = e, this.material.uniforms.uCorsor.value = this.gl.cursorTexture)
    }
    destroy() {
        this.scene.remove(this.mesh), this.material.dispose(), this.geometry.dispose(), this.mesh = null, this.destroyed = !0
    }
};
var te = `uniform sampler2D uTexture;
uniform sampler2D uBg;
uniform sampler2D uCursorTexture;
uniform vec2 uRes;
uniform float uTime;
uniform float uOpacity;
uniform float uFullAlpha;

varying vec2 vUv;

float random (in vec2 st)
{
    return fract(sin(dot(st.xy,
                         vec2(12.9898,78.233)))
                 * 43758.5453123);
}

float noise (in vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);

    
    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));

    

    
    vec2 u = f*f*(3.0-2.0*f);
    

    
    return mix(a, b, u.x) +
            (c - a)* u.y * (1.0 - u.x) +
            (d - b) * u.x * u.y;
}

void main()
{
    vec2 uv = vUv;
    vec2 screenUv = gl_FragCoord.xy/uRes.xy / 2.0;

    float alpha = texture2D(uTexture, uv).r;
    vec4 cursor = texture2D(uCursorTexture, uv);
    vec4 bg = texture2D(uBg, screenUv);

    float cursorColor = smoothstep(0.0, 1.0, max(cursor.r, cursor.g) * 2.0) * 0.5;
    float bgWhite = max(bg.r, max(bg.g, bg.b)) * 4.0;

    float n = noise(vec2(
        screenUv.x + uTime * .6,
        screenUv.y + uTime * .4
    ));

    n = pow(smoothstep(0.0, 1.0, n), 3.0);

    alpha *= (1.0 - cursorColor) * (n * 0.5 * bgWhite + cursorColor) + uOpacity * uFullAlpha;

    vec4 color = vec4(1.0, 1.0, 1.0, alpha);

    gl_FragColor = color;
}`,
    ie = `varying vec2 vUv;

void main()
{
    vUv = uv;
    vec4 modelPoisition = modelMatrix * vec4(position, 1.0);

    
    gl_Position = projectionMatrix * viewMatrix * modelPoisition;
}`;
class se {
    constructor(e, s, i) {
        this.app = e, this.main = s, this.gl = window.gl, this.sources = i, this.sizes = this.app.sizes, this.scene = this.gl.scene, this.scroll = this.app.scroll.lenis, this.item = this.main.querySelector(".hero_title").querySelector("h1"), this.item.style.color = "transparent", this.texture = this.sources.textTexture, this.texture.colorSpace = B, this.texture.premultiplyAlpha = !0, this.destroyed = !1, this.init()
    }
    init() {
        this.setMaterial(), this.setGeometry(), this.setMesh(), this.setScroll(), this.setPosition()
    }
    debug() {
        this.app.debug.active && (this.gui = this.app.debug.gui, this.folder = this.gui.addFolder("Text").close(), this.folder.add(this.material.uniforms.uOpacity, "value").min(0).max(1).step(.01).name("opacity"))
    }
    setMaterial() {
        this.material = new g({
            transparent: !0,
            fragmentShader: te,
            vertexShader: ie,
            uniforms: {
                uTexture: new n(this.texture),
                uBg: new n(null),
                uCursorTexture: new n(null),
                uRes: new n(new v(this.sizes.width, this.sizes.height)),
                uTime: new n(0),
                uOpacity: new n(0),
                uFullAlpha: new n(1)
            }
        })
    }
    setGeometry() {
        this.rect = this.item.getBoundingClientRect(), this.geometry = new h(this.rect.width, this.rect.height, 1, 1)
    }
    setMesh() {
        this.mesh = new p(this.geometry, this.material), this.mesh.position.z = 1, this.scene.add(this.mesh)
    }
    setPosition() {
        this.destroyed || (this.rect = this.item.getBoundingClientRect(), this.mesh.position.y = -this.rect.top + this.sizes.height / 2 - this.rect.height / 2, this.mesh.position.x = this.rect.left - this.sizes.width / 2 + this.rect.width / 2)
    }
    setScroll() {
        this.scroll.on("scroll", () => {
            this.setPosition()
        })
    }
    resize() {
        this.rect = this.item.getBoundingClientRect(), d(this.mesh, new h(this.rect.width, this.rect.height, 1, 1))
    }
    update() {
        this.gl.cursorTexture && (this.material.uniforms.uCursorTexture.value = this.gl.cursorTexture), this.material && (this.material.uniforms.uTime.value = this.app.tick.elapsed / 1e3)
    }
    destroy() {
        this.scene.remove(this.mesh), this.material.dispose(), this.geometry.dispose(), this.mesh = null, this.destroyed = !0
    }
}
var ne = `uniform sampler2D uCursorTexture;
uniform float uTime;

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vColor;

void main()
{
    vec2 uv = vUv;

    vec2 cursor = texture2D(uCursorTexture, uv).rg;
    
    vec4 color = vec4(vColor, 1.0);

    

    gl_FragColor = color;
}`,
    re = `uniform float uTime;
uniform vec3 uColor[5];
uniform float uMulty;

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vColor;

vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

float snoise(vec3 v){
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  
  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1. + 3.0 * C.xxx;

  i = mod(i, 289.0 );
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

  float n_ = 1.0/7.0; 
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);  

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );    

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                dot(p2,x2), dot(p3,x3) ) );
}

void main()
{
    float m = uMulty / 2.0;
    vUv = uv;

    float time = uTime * 0.05;
    vec2 noiseCoord = uv * vec2(3.0, 4.0);
    float tilt = -0.5 * uv.y * m;
    float incline = uv.x * 0.1 * m;
    float offset = 0.5 * incline * mix(-0.25,0.25,uv.y);

    float noise = snoise(vec3(
        noiseCoord.x + time * 2.0,
        noiseCoord.y,
        time * 5.0)
    );
    noise = max(0.0, noise);

    vec3 newPosition = vec3(
        position.x, position.y,
        position.z + noise * 0.3 * m + tilt + incline + offset);

    vec4 modelPoisition = modelMatrix * vec4(newPosition, 1.0);

    vColor = uColor[0];

    for(int i = 0; i < 5; i++)
    {
        float noiseFlow = 0.6 + float(i) * 0.3;
        float noiseSpeed = 10.0 + float(i) * 0.3;
        float noiseSeed = 1.0 + float(i) * m;
        vec2 noiseFreq = vec2(.8, .4);

        float noiseFloor = 0.1;
        float noiseCeil = 0.6 + float(i) * 0.07;

        float noise = snoise(
            vec3(
                noiseCoord.x * noiseFreq.x + time * noiseFlow,
                noiseCoord.y * noiseFreq.y,
                time * noiseSpeed + noiseSeed)
            );
        
        
        
        
        
        
        

        vColor = mix(vColor, uColor[i], noise);
    }

    vPosition = newPosition;

    
    gl_Position = projectionMatrix * viewMatrix * modelPoisition;
}`;
class ae {
    constructor(e, s) {
        this.app = e, this.gl = window.gl, this.scroll = this.app.scroll.lenis, this.main = s, this.sizes = this.app.sizes, this.scene = this.gl.scene, this.colors = ["#3b2921", "#2c1c15", "#2c1c15", "#2c1c15", "#2c1c15"], this.colors = this.colors.map(i => new M(i)), this.colors.map(i => {
            i.r *= 1.2, i.g *= 1.2, i.b *= 1.2
        }), this.init()
    }
    init() {
        this.setMaterial(), this.setGeometry(), this.setMesh(), this.debug()
    }
    debug() {
        this.app.debug.active && (this.gui = this.app.debug.gui, this.folder = this.gui.addFolder("Lava Background").close(), this.folder.add(this.mesh.rotation, "x").min(-Math.PI).max(Math.PI).step(.01).name("rotationX"), this.folder.add(this.mesh.position, "z").min(-1e3).max(1e3).step(1).name("positionZ"), this.colors.forEach((e, s) => {
            const i = {
                color: `#${e.getHexString()}`
            };
            this.folder.addColor(i, "color").name(`Color ${s+1}`).onChange(m => {
                e.set(m)
            })
        }))
    }
    setMaterial() {
        this.material = new g({
            fragmentShader: ne,
            vertexShader: re,
            uniforms: {
                uCursorTexture: new n(null),
                uColor: new n(this.colors),
                uTime: new n(null),
                uMulty: new n(this.sizes.width)
            }
        })
    }
    setGeometry() {
        this.geometry = new h(this.sizes.width * 1.5, this.sizes.height * 1.5, 800, 800)
    }
    setMesh() {
        this.mesh = new p(this.geometry, this.material), this.scene.add(this.mesh), this.mesh.position.z = this.sizes.height / 3
    }
    resize() {
        d(this.mesh, new h(this.sizes.width * 1.5, this.sizes.height * 1.5, 800, 800)), this.material.uniforms.uMulty.value = this.sizes.width, this.mesh.position.z = this.sizes.height / 3
    }
    update() {
        this.gl.cursorTexture && (this.material.uniforms.uCursorTexture.value = this.gl.cursorTexture), this.material.uniforms.uTime.value = this.app.tick.elapsed / 1e3
    }
    destroy() {}
}
var oe = `uniform sampler2D uTexture;
uniform vec3 uColor;

varying vec2 vUv;

void main()
{
    vec2 uv = vUv;

    vec4 textureColor = texture2D(uTexture, uv);

    vec4 color = textureColor;
    color.r = clamp(color.r, 0.0, uColor.r * 1.2);
    color.g = clamp(color.g, 0.0, uColor.g * 1.2);
    color.b = clamp(color.b, 0.0, uColor.b * 1.2);

    gl_FragColor = vec4(color.rgb, 1.0);
    
}`,
    he = `varying vec2 vUv;

void main()
{
    vUv = uv;
    vec4 modelPoisition = modelMatrix * vec4(position, 1.0);

    
    gl_Position = projectionMatrix * viewMatrix * modelPoisition;
}`;
let le = class {
    constructor(e, s) {
        this.app = e, this.gl = window.gl, this.scroll = this.app.scroll.lenis, this.main = s, this.sizes = this.app.sizes, this.scene = this.gl.scene, this.init()
    }
    init() {
        this.setMaterial(), this.setGeometry(), this.setMesh()
    }
    setMaterial() {
        this.material = new g({
            fragmentShader: oe,
            vertexShader: he,
            transparent: !0,
            uniforms: {
                uTexture: new n(null),
                uColor: new n(new M(.231372549, .1607843137, .1294117647))
            }
        })
    }
    setGeometry() {
        this.geometry = new h(this.sizes.width, this.sizes.height, 1, 1)
    }
    setMesh() {
        this.mesh = new p(this.geometry, this.material), this.mesh.position.z = 0, this.scene.add(this.mesh)
    }
    resize() {
        d(this.mesh, new h(this.sizes.width, this.sizes.height, 1, 1))
    }
    update() {}
    destroy() {}
};
var ue = `uniform vec3 uBrown;
uniform float uMixValue;
uniform float uAlpha;
uniform float uTransparentStep;
uniform float uCompleteAlpha;
uniform float uDistPow;

varying vec2 vUv;

void main()
{
    vec2 uv = vUv;
    float transparentStep = uTransparentStep;

    float posDist = distance(vec2(0.5), uv);
    float dist = 1.0 - distance(vec2(0.5), uv);
    dist = pow(dist, uDistPow);
    float area =
        smoothstep(0.0, 0.0 + transparentStep, uv.y) *
        smoothstep(1.0, 1.0 - transparentStep, uv.y) *
        smoothstep(0.0, 0.0 + transparentStep, uv.x) *
        smoothstep(1.0, 1.0 - transparentStep, uv.x);

    float alpha = area * dist * uAlpha + uCompleteAlpha;

    vec4 color = vec4(vec3(1.0), alpha);

    color.rgb = mix(color.rgb, uBrown, pow(posDist + (uMixValue * 0.5 + 0.4), 3.0) * (1.0 - uCompleteAlpha));

    gl_FragColor = color;
    
}`,
    ce = `varying vec2 vUv;

void main()
{
    vUv = uv;
    vec4 modelPoisition = modelMatrix * vec4(position, 1.0);

    
    gl_Position = projectionMatrix * viewMatrix * modelPoisition;
}`;
let de = class {
        constructor(e, s) {
            this.app = e, this.gl = window.gl, this.scroll = this.app.scroll.lenis, this.main = s, this.sizes = this.app.sizes, this.scene = this.gl.scene, this.item = this.main.querySelector(".human_blur"), this.rect = this.item.getBoundingClientRect(), this.init()
        }
        init() {
            this.setMaterial(), this.setGeometry(), this.setMesh(), this.setScroll(), this.setPosition(), this.debug()
        }
        debug() {
            this.app.debug.active && (this.gui = this.app.debug.gui, this.folder = this.gui.addFolder("Blur").close(), this.folder.add(this.material.uniforms.uMixValue, "value").min(0).max(1).step(.01).name("Mix Value"), this.folder.add(this.material.uniforms.uAlpha, "value").min(0).max(1).step(.01).name("Alpha"), this.folder.add(this.material.uniforms.uTransparentStep, "value").min(0).max(1).step(.01).name("uTransparentStep"), this.folder.add(this.material.uniforms.uCompleteAlpha, "value").min(0).max(1).step(.01).name("uCompleteAlpha"), this.folder.add(this.material.uniforms.uDistPow, "value").min(-3).max(5).step(.01).name("uDistPow"))
        }
        setScroll() {
            this.scroll.on("scroll", () => {
                this.setPosition()
            })
        }
        setPosition() {
            const e = this.item.getBoundingClientRect();
            this.mesh.position.y = -e.top + this.sizes.height / 2 - e.height / 2, this.mesh.position.x = e.left - this.sizes.width / 2 + e.width / 2
        }
        updateGeometryOnTl() {
            this.rect = this.item.getBoundingClientRect(), d(this.mesh, new h(this.rect.width, this.rect.height, 1, 1))
        }
        setMaterial() {
            this.material = new g({
                fragmentShader: ue,
                vertexShader: ce,
                transparent: !0,
                uniforms: {
                    uBrown: new n(new O(.65, .45, .37)),
                    uMixValue: new n(0),
                    uAlpha: new n(.15),
                    uTransparentStep: new n(.4),
                    uCompleteAlpha: new n(0),
                    uDistPow: new n(1)
                }
            })
        }
        setGeometry() {
            this.geometry = new h(this.rect.width, this.rect.height, 1, 1)
        }
        setMesh() {
            this.mesh = new p(this.geometry, this.material), this.scene.add(this.mesh)
        }
        resize() {
            this.rect = this.item.getBoundingClientRect(), d(this.mesh, new h(this.rect.width, this.rect.height, 1, 1)), this.setPosition()
        }
        update() {}
        destroy() {}
    },
    me = class {
        constructor(e, s, i) {
            this.app = e, this.gl = window.gl, this.scroll = this.app.scroll.lenis, this.main = s, this.sizes = this.app.sizes, this.scene = this.gl.scene, this.item = this.main.querySelector(".human_split-item"), this.material = i.material.clone(), this.destroyed = !1, this.init()
        }
        init() {
            this.rect = this.item.getBoundingClientRect(), this.setGeometry(), this.setMesh(), this.setScroll(), this.setPosition()
        }
        debug() {
            this.app.debug.active && (this.gui = this.app.debug.gui, this.folder = this.gui.addFolder("Data Human").close())
        }
        setScroll() {
            this.scroll.on("scroll", () => {
                this.setPosition()
            })
        }
        setPosition() {
            if (this.destroyed) return;
            const e = this.item.getBoundingClientRect();
            this.mesh.position.y = -e.top + this.sizes.height / 2 - e.height / 2, this.mesh.position.x = e.left - this.sizes.width / 2 + e.width / 2
        }
        setGeometry() {
            this.geometry = new h(this.rect.width, this.rect.height, 1, 1)
        }
        setMesh() {
            this.mesh = new p(this.geometry, this.material), this.scene.add(this.mesh), this.mesh.position.z = 3
        }
        resize() {
            this.rect = this.item.getBoundingClientRect(), d(this.mesh, new h(this.rect.width, this.rect.height, 1, 1)), this.material.uniforms.uRes.value = new v(this.sizes.width, this.sizes.height), this.setPosition()
        }
        update(e) {
            this.mesh && (this.material.uniforms.uMouse.value = e, this.material.uniforms.uCorsor.value = this.gl.cursorTexture)
        }
        destroy() {
            this.scene.remove(this.mesh), this.material.dispose(), this.geometry.dispose(), this.mesh = null, this.destroyed = !0
        }
    };
var pe = `uniform vec3 uColor;

varying vec2 vUv;

void main()
{
    vec2 uv = vUv;
    vec4 color = vec4(uColor, 1.0);

    gl_FragColor = color;

    #include <colorspace_fragment>
}`,
    ve = `varying vec2 vUv;

void main()
{
    vUv = uv;
    vec4 modelPoisition = modelMatrix * vec4(position, 1.0);

    
    gl_Position = projectionMatrix * viewMatrix * modelPoisition;
}`;
class ge {
    constructor(e, s) {
        this.app = e, this.gl = window.gl, this.scroll = this.app.scroll.lenis, this.main = s, this.sizes = this.app.sizes, this.scene = this.gl.scene, this.items = [...this.main.querySelectorAll(".split-col_parent")], this.destroyed = !1, this.init()
    }
    init() {
        this.setMaterial(), this.setMeshs(), this.setScroll(), this.setPosition()
    }
    setScroll() {
        this.scroll.on("scroll", () => {
            this.setPosition()
        })
    }
    setPosition() {
        this.destroyed || this.meshs.forEach(({
            item: e,
            mesh: s
        }) => {
            const i = e.getBoundingClientRect();
            s.position.y = -i.top + this.sizes.height / 2 - i.height / 2, s.position.x = i.left - this.sizes.width / 2 + i.width / 2
        })
    }
    setMaterial() {
        this.material = new g({
            fragmentShader: pe,
            vertexShader: ve,
            transparent: !0,
            uniforms: {
                uColor: new n(new M(16777215))
            }
        })
    }
    setMeshs() {
        this.meshs = this.items.map(e => {
            const s = e.getBoundingClientRect(),
                i = this.material.clone(),
                m = new h(s.width, s.height, 1, 1),
                w = new M(e.getAttribute("mesh-bg"));
            i.uniforms.uColor.value = w;
            const f = new p(m, i);
            return f.position.z = 1, this.scene.add(f), {
                item: e,
                mesh: f
            }
        })
    }
    resize() {
        this.meshs.forEach(({
            item: e,
            mesh: s
        }) => {
            const i = e.getBoundingClientRect();
            d(s, new h(i.width, i.height, 1, 1))
        }), this.setPosition()
    }
    update() {}
    destroy() {
        this.meshs.forEach(({
            mesh: e
        }) => {
            this.scene.remove(e), e.geometry.dispose(), e.material.dispose
        }), this.destroyed = !0, this.meshs = null
    }
}
var fe = `uniform sampler2D uTexture;

varying vec2 vUv;

void main()
{
    vec2 uv = vUv;

    vec4 textureColor = texture2D(uTexture, uv);

    vec4 color = textureColor;

    gl_FragColor = color;
    
}`,
    xe = `varying vec2 vUv;

void main()
{
    vUv = uv;
    vec4 modelPoisition = modelMatrix * vec4(position, 1.0);

    
    gl_Position = projectionMatrix * viewMatrix * modelPoisition;
}`;
b.registerPlugin(k);
class we {
    constructor(e, s) {
        this.app = e, this.gl = window.gl, this.scroll = this.app.scroll.lenis, this.main = s, this.sizes = this.app.sizes, this.scene = this.gl.scene, this.loaded = !1, this.item = this.main.querySelector(".human_lottie"), this.rects = this.item.getBoundingClientRect(), this.destroyed = !1, this.parallaxOffset = 0, this.init()
    }
    init() {
        this.tl = b.timeline({
            paused: !0
        }), this.playhead = {
            frame: 0
        }, this.animation = Q.loadAnimation({
            container: this.item,
            renderer: "canvas",
            rendererSettings: {
                preserveAspectRatio: "xMinYMin slice",
                clearCanvas: !0
            },
            loop: !1,
            autoplay: !1,
            path: this.item.getAttribute("lottie-src")
        }), this.animation.addEventListener("DOMLoaded", () => {
            this.loaded = !0, this.canvas = this.item.querySelector("canvas"), this.setMaterial(), this.setGeometry(), this.setMesh(), this.setScroll(), this.setPosition(), this.tl.to(this.playhead, {
                frame: this.animation.totalFrames,
                duration: this.animation.totalFrames / 24,
                ease: "none",
                onUpdate: () => this.animation.goToAndStop(this.playhead.frame - 1, !0)
            }), k.create({
                trigger: this.item,
                start: "top bottom+=50%",
                onEnter: () => this.tl.play(),
                onLeaveBack: () => this.tl.pause(0),
                onEnterBack: () => this.tl.play()
            }), b.to(this, {
                parallaxOffset: -75,
                scrollTrigger: {
                    trigger: this.item,
                    start: "top bottom",
                    end: "bottom+=200% top",
                    scrub: !0
                }
            })
        })
    }
    setPosition() {
        if (this.destroyed) return;
        this.rects = this.item.getBoundingClientRect();
        const e = (this.rects.width - this.width) / 2,
            s = (this.rects.height - this.height) / 2;
        this.mesh.position.x = this.rects.left - this.sizes.width / 2 + this.rects.width / 2 - e + 69, this.mesh.position.y = -this.rects.top + this.sizes.height / 2 - this.rects.height / 2 + s - -75 + this.parallaxOffset, this.mesh.position.z = 1
    }
    setMaterial() {
        this.material = new g({
            fragmentShader: fe,
            vertexShader: xe,
            transparent: !0,
            uniforms: {
                uTexture: new n(null)
            }
        })
    }
    setScroll() {
        this.scroll.on("scroll", () => {
            this.loaded && this.setPosition()
        })
    }
    setGeometry() {
        this.width = this.rects.width * .7, this.height = this.rects.height * .7, this.geometry = new h(this.width, this.height, 1, 1)
    }
    setMesh() {
        this.mesh = new p(this.geometry, this.material), this.mesh.position.z = 0, this.scene.add(this.mesh)
    }
    resize() {
        this.loaded && (this.rects = this.item.getBoundingClientRect(), this.width = this.rects.width * .7, this.height = this.rects.height * .7, d(this.mesh, new h(this.width, this.height, 1, 1)), this.setPosition())
    }
    update() {
        this.loaded && (this.texture = new $(this.canvas), this.material.uniforms.uTexture.value = this.texture, this.setPosition())
    }
    destroy() {
        this.scene.remove(this.mesh), this.material.dispose(), this.geometry.dispose(), this.mesh = null, this.destroyed = !0
    }
}
const ye = new j(-1, 1, 1, -1, 0, 1);
class be extends N {
    constructor() {
        super(), this.setAttribute("position", new R([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new R([0, 2, 0, 0, 2, 0], 2))
    }
}
const Te = new be;
class ze {
    constructor(e) {
        this._mesh = new p(Te, e)
    }
    dispose() {
        this._mesh.geometry.dispose()
    }
    render(e) {
        e.render(this._mesh, ye)
    }
    get material() {
        return this._mesh.material
    }
    set material(e) {
        this._mesh.material = e
    }
}
class Me {
    constructor(e, s, i) {
        this.variables = [], this.currentTextureIndex = 0;
        let m = _;
        const w = {
                passThruTexture: {
                    value: null
                }
            },
            f = P(G(), w),
            T = new ze(f);
        this.setDataType = function(r) {
            return m = r, this
        }, this.addVariable = function(r, t, o) {
            const u = this.createShaderMaterial(t),
                a = {
                    name: r,
                    initialValueTexture: o,
                    material: u,
                    dependencies: null,
                    renderTargets: [],
                    wrapS: null,
                    wrapT: null,
                    minFilter: z,
                    magFilter: z
                };
            return this.variables.push(a), a
        }, this.setVariableDependencies = function(r, t) {
            r.dependencies = t
        }, this.init = function() {
            if (i.capabilities.maxVertexTextures === 0) return "No support for vertex shader textures.";
            for (let r = 0; r < this.variables.length; r++) {
                const t = this.variables[r];
                t.renderTargets[0] = this.createRenderTarget(e, s, t.wrapS, t.wrapT, t.minFilter, t.magFilter), t.renderTargets[1] = this.createRenderTarget(e, s, t.wrapS, t.wrapT, t.minFilter, t.magFilter), this.renderTexture(t.initialValueTexture, t.renderTargets[0]), this.renderTexture(t.initialValueTexture, t.renderTargets[1]);
                const o = t.material,
                    u = o.uniforms;
                if (t.dependencies !== null)
                    for (let a = 0; a < t.dependencies.length; a++) {
                        const c = t.dependencies[a];
                        if (c.name !== t.name) {
                            let x = !1;
                            for (let y = 0; y < this.variables.length; y++)
                                if (c.name === this.variables[y].name) {
                                    x = !0;
                                    break
                                }
                            if (!x) return "Variable dependency not found. Variable=" + t.name + ", dependency=" + c.name
                        }
                        u[c.name] = {
                            value: null
                        }, o.fragmentShader = `
uniform sampler2D ` + c.name + `;
` + o.fragmentShader
                    }
            }
            return this.currentTextureIndex = 0, null
        }, this.compute = function() {
            const r = this.currentTextureIndex,
                t = this.currentTextureIndex === 0 ? 1 : 0;
            for (let o = 0, u = this.variables.length; o < u; o++) {
                const a = this.variables[o];
                if (a.dependencies !== null) {
                    const c = a.material.uniforms;
                    for (let x = 0, y = a.dependencies.length; x < y; x++) {
                        const S = a.dependencies[x];
                        c[S.name].value = S.renderTargets[r].texture
                    }
                }
                this.doRenderTarget(a.material, a.renderTargets[t])
            }
            this.currentTextureIndex = t
        }, this.getCurrentRenderTarget = function(r) {
            return r.renderTargets[this.currentTextureIndex]
        }, this.getAlternateRenderTarget = function(r) {
            return r.renderTargets[this.currentTextureIndex === 0 ? 1 : 0]
        }, this.dispose = function() {
            T.dispose();
            const r = this.variables;
            for (let t = 0; t < r.length; t++) {
                const o = r[t];
                o.initialValueTexture && o.initialValueTexture.dispose();
                const u = o.renderTargets;
                for (let a = 0; a < u.length; a++) u[a].dispose()
            }
        };

        function C(r) {
            r.defines.resolution = "vec2( " + e.toFixed(1) + ", " + s.toFixed(1) + " )"
        }
        this.addResolutionDefine = C;

        function P(r, t) {
            t = t || {};
            const o = new g({
                name: "GPUComputationShader",
                uniforms: t,
                vertexShader: A(),
                fragmentShader: r
            });
            return C(o), o
        }
        this.createShaderMaterial = P, this.createRenderTarget = function(r, t, o, u, a, c) {
            return r = r || e, t = t || s, o = o || U, u = u || U, a = a || z, c = c || z, new F(r, t, {
                wrapS: o,
                wrapT: u,
                minFilter: a,
                magFilter: c,
                format: D,
                type: m,
                depthBuffer: !1
            })
        }, this.createTexture = function() {
            const r = new Float32Array(e * s * 4),
                t = new W(r, e, s, D, _);
            return t.needsUpdate = !0, t
        }, this.renderTexture = function(r, t) {
            w.passThruTexture.value = r, this.doRenderTarget(f, t), w.passThruTexture.value = null
        }, this.doRenderTarget = function(r, t) {
            const o = i.getRenderTarget(),
                u = i.xr.enabled,
                a = i.shadowMap.autoUpdate;
            i.xr.enabled = !1, i.shadowMap.autoUpdate = !1, T.material = r, i.setRenderTarget(t), T.render(i), T.material = f, i.xr.enabled = u, i.shadowMap.autoUpdate = a, i.setRenderTarget(o)
        };

        function A() {
            return `void main()	{

	gl_Position = vec4( position, 1.0 );

}
`
        }

        function G() {
            return `uniform sampler2D passThruTexture;

void main() {

	vec2 uv = gl_FragCoord.xy / resolution.xy;

	gl_FragColor = texture2D( passThruTexture, uv );

}
`
        }
    }
}
var Ce = `uniform vec2 uMouse;
uniform vec2 uDeltaMouse;
uniform float uRelaxation;
uniform float uMouseMove;

void main()
{
    vec2 uv = gl_FragCoord.xy/resolution.xy;

    vec4 color = texture2D(uTexture, uv);

    float dist = distance(uv, uMouse);
    dist = 1.0 - smoothstep(0.0, 0.25, dist);

    color.rg += dist * uDeltaMouse;
    color.rg *= min(uRelaxation, uMouseMove);
    
    color.a = 1.0;

    gl_FragColor = color;
}`;
class Pe {
    constructor(e, s) {
        this.app = new Z, this.scene = e, this.renderer = s, this.time = 0, this.createGPGPURenderer(), this.createDataTexture(), this.createVariable(), this.setRendererDependencies(), this.initiateRenderer()
    }
    createGPGPURenderer() {
        this.gpgpuRenderer = new Me(this.app.sizes.width * .4, this.app.sizes.width * .4, this.renderer)
    }
    createDataTexture() {
        this.dataTexture = this.gpgpuRenderer.createTexture()
    }
    createVariable() {
        this.variable = this.gpgpuRenderer.addVariable("uTexture", Ce, this.dataTexture), this.variable.material.uniforms.uMouse = new n(new v(0, 0)), this.variable.material.uniforms.uDeltaMouse = new n(new v(0, 0)), this.variable.material.uniforms.uRelaxation = new n(.965), this.variable.material.uniforms.uMouseMove = new n(0)
    }
    setRendererDependencies() {
        this.gpgpuRenderer.setVariableDependencies(this.variable, [this.variable])
    }
    initiateRenderer() {
        this.gpgpuRenderer.init()
    }
    updateMouse(e) {
        this.variable.material.uniforms.uMouseMove.value = 1, this.prev = this.variable.material.uniforms.uMouse.value, this.prev.multiplyScalar(3), this.variable.material.uniforms.uDeltaMouse.value = this.prev, this.variable.material.uniforms.uMouse.value = e
    }
    getTexture() {
        return this.gpgpuRenderer.getCurrentRenderTarget(this.variable).texture
    }
    render() {
        this.variable.material.uniforms.uMouseMove.value *= .999, this.variable.material.uniforms.uDeltaMouse.value.multiplyScalar(.19), this.gpgpuRenderer.compute()
    }
    destroy() {
        this.gpgpuRenderer.dispose()
    }
}
class Se {
    constructor(e, s, i, m) {
        this.app = e, this.main = s, this.gl = i, this.sources = m, this.scene = this.gl.scene, this.renderer = this.gl.renderer, this.sizes = this.app.sizes, this.camera = this.gl.camera, this.resized = !1, this.mouse = new v, this.mousePos = new v, this.allowTarget = !0, this.loaded = !1, this.loadedOnce = !1, this.isMobile = !1, this.initWidth = this.sizes.width, this.target = new F(this.sizes.width * this.sizes.pixelRatio, this.sizes.height * this.sizes.pixelRatio), this.load()
    }
    load() {
        this.initWidth > 991 ? (this.loaded = !0, this.init(), this.isMobile = !1, this.destroyed = !1) : (this.isMobile = !0, this.loaded = !1), this.loadedOnce || (this.lavaBg = new ae(this.app, this.main), this.background = new le(this.app, this.main), this.blur = new de(this.app, this.main), this.loadedOnce = !0)
    }
    init() {
        this.human = new ee(this.app, this.main, this.sources), this.text = new se(this.app, this.main, this.sources), this.dataHuman = new me(this.app, this.main, this.human, this.sources), this.plainBackgrounds = new ge(this.app, this.main), this.lottie = new we(this.app, this.main), this.createTexture()
    }
    resize() {
        this.initWidth < 992 && this.sizes.width >= 992 && !this.loaded ? (this.initWidth = this.sizes.width, this.load()) : this.initWidth >= 992 && this.sizes.width < 992 && this.loaded ? (this.destroy(), this.loaded = !1, this.destroyed = !0, this.initWidth = this.sizes.width) : this.initWidth >= 992 && this.sizes.width >= 992 && this.loaded && (this.resized = !0, this.human.resize(), this.text.resize(), this.dataHuman.resize(), this.plainBackgrounds.resize(), this.lottie.resize(), d(this.dummy, new h(this.sizes.width, this.sizes.height, 1, 1)), setTimeout(() => this.resized = !1, 100)), this.lavaBg.resize(), this.background.resize(), this.blur.resize()
    }
    update() {
        this.resized || (this.gpgpu && (this.gpgpu.render(), this.gl.cursorTexture = this.gpgpu.getTexture()), this.loaded ? (this.checkUpdate(), this.text.material.uniforms.uBg.value = this.target.texture, this.background.material.uniforms.uTexture.value = this.target.texture, this.human.update(this.mousePos), this.text.update(), this.dataHuman.update(this.mousePos), this.plainBackgrounds.update(), this.lottie.update()) : (this.checkMobUpdate(), this.background.material.uniforms.uTexture.value = this.target.texture), this.lavaBg.update(), this.background.update(), this.blur.update())
    }
    checkMobUpdate() {
        this.allowTarget ? (this.lavaBg.mesh.visible = !0, this.background.mesh.visible = !1, this.blur.mesh.visible = !1, this.renderer.instance.setRenderTarget(this.target), this.renderer.instance.render(this.scene, this.camera.instance), this.renderer.instance.setRenderTarget(null), this.lavaBg.mesh.visible = !1, this.background.mesh.visible = !0, this.blur.mesh.visible = !0) : (this.lavaBg.mesh.visible = !1, this.background.mesh.visible = !1, this.blur.mesh.visible = !1)
    }
    checkUpdate() {
        this.allowTarget ? (this.lavaBg.mesh.visible = !0, this.background.mesh.visible = !1, this.text.mesh.visible = !1, this.human.mesh.visible = !1, this.blur.mesh.visible = !1, this.renderer.instance.setRenderTarget(this.target), this.renderer.instance.render(this.scene, this.camera.instance), this.renderer.instance.setRenderTarget(null), this.lavaBg.mesh.visible = !1, this.text.mesh.visible = !0, this.background.mesh.visible = !0, this.human.mesh.visible = !0, this.blur.mesh.visible = !0) : (this.lavaBg.mesh.visible = !1, this.text.mesh.visible = !1, this.background.mesh.visible = !1, this.human.mesh.visible = !0, this.blur.mesh.visible = !1)
    }
    createTexture() {
        this.gpgpu = new Pe(this.scene, this.renderer.instance), this.raycaster = new E, this.mousePosX = b.quickTo(this.mousePos, "x", {
            duration: .2
        }), this.mousePosY = b.quickTo(this.mousePos, "y", {
            duration: .2
        }), this.dummy = new p(new h(this.sizes.width, this.sizes.height, 1, 1), new L), this.scene.add(this.dummy), this.dummy.visible = !1, window.addEventListener("mousemove", e => this.onMouseMove(e))
    }
    onMouseMove(e) {
        this.mouse.x = e.clientX / this.sizes.width * 2 - 1, this.mouse.y = e.clientY / this.sizes.height * -2 + 1, this.mousePosX(e.clientX / this.sizes.width), this.mousePosY(1 - e.clientY / this.sizes.height), this.raycaster.setFromCamera(this.mouse, this.camera.instance);
        const i = this.raycaster.intersectObject(this.dummy)[0];
        if (i && "material" in i.object) {
            const m = i.uv;
            this.gpgpu.updateMouse(m)
        }
    }
    destroy() {
        this.human.destroy(), this.text.destroy(), this.dataHuman.destroy(), this.plainBackgrounds.destroy(), this.lottie.destroy()
    }
}
class Ve {
    constructor(e, s, i) {
        this.app = e, window.gl = this, this.canvas = s.querySelector(".canvas_wrapper").querySelector("canvas"), this.scene = new H, this.camera = new J(this.app), this.renderer = new K(this.app), this.world = new Se(this.app, s, this, i), this.app.on("tick", () => this.update()), this.app.on("resize3d", () => this.resize())
    }
    resize() {
        this.camera.resize(), this.renderer.resize(), this.world.resize()
    }
    update() {
        this.camera.update(), this.renderer.update(), this.world.update()
    }
    destroy() {
        this.camera.destroy(), this.renderer.destroy(), this.world.destroy()
    }
}
export {
    Ve as
    default
};