(function() {
    const s = document.createElement("link").relList;
    if (s && s.supports && s.supports("modulepreload")) return;
    for (const t of document.querySelectorAll('link[rel="modulepreload"]')) i(t);
    new MutationObserver(t => {
        for (const e of t)
            if (e.type === "childList")
                for (const a of e.addedNodes) a.tagName === "LINK" && a.rel === "modulepreload" && i(a)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function n(t) {
        const e = {};
        return t.integrity && (e.integrity = t.integrity), t.referrerPolicy && (e.referrerPolicy = t.referrerPolicy), t.crossOrigin === "use-credentials" ? e.credentials = "include" : t.crossOrigin === "anonymous" ? e.credentials = "omit" : e.credentials = "same-origin", e
    }

    function i(t) {
        if (t.ep) return;
        t.ep = !0;
        const e = n(t);
        fetch(t.href, e)
    }
})();
const m = "modulepreload",
    g = function(l) {
        return "https://function-ai-function-health.vercel.app/" + l
    },
    d = {},
    r = function(s, n, i) {
        if (!n || n.length === 0) return s();
        const t = document.getElementsByTagName("link");
        return Promise.all(n.map(e => {
            if (e = g(e), e in d) return;
            d[e] = !0;
            const a = e.endsWith(".css"),
                p = a ? '[rel="stylesheet"]' : "";
            if (!!i)
                for (let c = t.length - 1; c >= 0; c--) {
                    const f = t[c];
                    if (f.href === e && (!a || f.rel === "stylesheet")) return
                } else if (document.querySelector(`link[href="${e}"]${p}`)) return;
            const o = document.createElement("link");
            if (o.rel = a ? "stylesheet" : m, a || (o.as = "script", o.crossOrigin = ""), o.href = e, document.head.appendChild(o), a) return new Promise((c, f) => {
                o.addEventListener("load", c), o.addEventListener("error", () => f(new Error(`Unable to preload CSS for ${e}`)))
            })
        })).then(() => s()).catch(e => {
            const a = new Event("vite:preloadError", {
                cancelable: !0
            });
            if (a.payload = e, window.dispatchEvent(a), !a.defaultPrevented) throw e
        })
    };
class b {
    constructor() {
        this.callbacks = {}, this.callbacks.base = {}
    }
    on(s, n) {
        return typeof s > "u" || s === "" ? (console.warn("wrong names"), !1) : typeof n > "u" ? (console.warn("wrong callback"), !1) : (this.resolveNames(s).forEach(t => {
            const e = this.resolveName(t);
            this.callbacks[e.namespace] instanceof Object || (this.callbacks[e.namespace] = {}), this.callbacks[e.namespace][e.value] instanceof Array || (this.callbacks[e.namespace][e.value] = []), this.callbacks[e.namespace][e.value].push(n)
        }), this)
    }
    off(s) {
        return typeof s > "u" || s === "" ? (console.warn("wrong name"), !1) : (this.resolveNames(s).forEach(i => {
            const t = this.resolveName(i);
            if (t.namespace !== "base" && t.value === "") delete this.callbacks[t.namespace];
            else if (t.namespace === "base")
                for (const e in this.callbacks) this.callbacks[e] instanceof Object && this.callbacks[e][t.value] instanceof Array && (delete this.callbacks[e][t.value], Object.keys(this.callbacks[e]).length === 0 && delete this.callbacks[e]);
            else this.callbacks[t.namespace] instanceof Object && this.callbacks[t.namespace][t.value] instanceof Array && (delete this.callbacks[t.namespace][t.value], Object.keys(this.callbacks[t.namespace]).length === 0 && delete this.callbacks[t.namespace])
        }), this)
    }
    trigger(s, n) {
        if (typeof s > "u" || s === "") return console.warn("wrong name"), !1;
        let i = null;
        const t = n instanceof Array ? n : [];
        let e = this.resolveNames(s);
        if (e = this.resolveName(e[0]), e.namespace === "base")
            for (const a in this.callbacks) this.callbacks[a] instanceof Object && this.callbacks[a][e.value] instanceof Array && this.callbacks[a][e.value].forEach(function(p) {
                p.apply(this, t)
            });
        else if (this.callbacks[e.namespace] instanceof Object) {
            if (e.value === "") return console.warn("wrong name"), this;
            this.callbacks[e.namespace][e.value].forEach(function(a) {
                a.apply(this, t)
            })
        }
        return i
    }
    resolveNames(s) {
        let n = s;
        return n = n.replace(/[^a-zA-Z0-9 ,/.]/g, ""), n = n.replace(/[,/]+/g, " "), n = n.split(" "), n
    }
    resolveName(s) {
        const n = {},
            i = s.split(".");
        return n.original = s, n.value = i[0], n.namespace = "base", i.length > 1 && i[1] !== "" && (n.namespace = i[1]), n
    }
}
class w {
    constructor(s = !0) {
        return this.isLoggingEnabled = s, this.colorMap = {
            red: "color: red; font-weight: bold;",
            green: "color: green; font-weight: bold;",
            yellow: "color: yellow; font-weight: bold;"
        }, (n, i = "", t = !1) => {
            this.log(n, i, t)
        }
    }
    log(s, n = "", i = !1) {
        if (this.isLoggingEnabled && i === !1) {
            const t = this.colorMap[n] || "";
            typeof s == "object" ? console.log("%cObject:", t, s) : console.log(`%c${s}`, t)
        }
    }
}
let h = null;
class u extends b {
    constructor() {
        if (h) return h;
        super(), h = this, this.app = null, history.scrollRestoration = "manual", window.env = window.env || "prod", this.logger = new w(window.env !== "prod"), this.logger("App is running on: " + window.env.toUpperCase(), "yellow"), this.init()
    }
    async init() {
        this.loadMainComponentsOnce();
        const s = document.querySelector("main");
        s.getAttribute("data-page") === "home" ? (this.home = await r(() =>
            import ("./home-e0e8a82d.js").then(n => n.k), ["home-e0e8a82d.js", "Loader-314b4f73.js", "index-10963069.js"]), new this.home.default(this.app, s)) : (this.inner = await r(() =>
            import ("./index-a3745c94.js"), []), new this.inner.default(this.app, s))
    }
    async loadMainComponentsOnce() {
        this.app = new u;
        const [s, n, i, t, e, a] = await Promise.all([r(() =>
            import ("./Scroll-22d9e3f8.js"), ["Scroll-22d9e3f8.js", "index-10963069.js", "ScrollTrigger-852a7d6d.js"]), r(() =>
            import ("./Sizes-9b1af016.js"), []), r(() =>
            import ("./GSAP-d1daff28.js"), ["GSAP-d1daff28.js", "index-10963069.js"]), r(() =>
            import ("./Tick-db08d1af.js"), ["Tick-db08d1af.js", "index-10963069.js"]), r(() =>
            import ("./Debug-42969dd4.js"), []), r(() =>
            import ("./AtTop-31e68e33.js"), ["AtTop-31e68e33.js", "index-10963069.js", "ScrollTrigger-852a7d6d.js"])]);
        this.app.scroll = new s.default, this.app.sizes = new n.default, this.gsap = new i.default, this.app.tick = new t.default, this.app.debug = new e.default, this.app.atTop = new a.default, this.app.sizes.on("resize", () => this.app.trigger("resize")), this.app.sizes.on("resize3d", () => this.app.trigger("resize3d")), this.app.tick.on("tick", () => this.app.trigger("tick"))
    }
}
new u;
new u;
export {
    b as E, r as _, u as a
};