var W = Object.defineProperty;
var M = (t, i, e) => i in t ? W(t, i, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: e
}) : t[i] = e;
var s = (t, i, e) => (M(t, typeof i != "symbol" ? i + "" : i, e), e);
import {
    g as T
} from "./index-10963069.js";
import {
    S as z
} from "./ScrollTrigger-852a7d6d.js";
var x = "1.1.17";

function L(t, i, e) {
    return Math.max(t, Math.min(i, e))
}

function D(t, i, e) {
    return (1 - e) * t + e * i
}

function H(t, i, e, o) {
    return D(t, i, 1 - Math.exp(-e * o))
}

function k(t, i) {
    return (t % i + i) % i
}
var O = class {
    constructor() {
        s(this, "isRunning", !1);
        s(this, "value", 0);
        s(this, "from", 0);
        s(this, "to", 0);
        s(this, "currentTime", 0);
        s(this, "lerp");
        s(this, "duration");
        s(this, "easing");
        s(this, "onUpdate")
    }
    advance(t) {
        var e;
        if (!this.isRunning) return;
        let i = !1;
        if (this.duration && this.easing) {
            this.currentTime += t;
            const o = L(0, this.currentTime / this.duration, 1);
            i = o >= 1;
            const r = i ? 1 : this.easing(o);
            this.value = this.from + (this.to - this.from) * r
        } else this.lerp ? (this.value = H(this.value, this.to, this.lerp * 60, t), Math.round(this.value) === this.to && (this.value = this.to, i = !0)) : (this.value = this.to, i = !0);
        i && this.stop(), (e = this.onUpdate) == null || e.call(this, this.value, i)
    }
    stop() {
        this.isRunning = !1
    }
    fromTo(t, i, {
        lerp: e,
        duration: o,
        easing: r,
        onStart: l,
        onUpdate: f
    }) {
        this.from = this.value = t, this.to = i, this.lerp = e, this.duration = o, this.easing = r, this.currentTime = 0, this.isRunning = !0, l == null || l(), this.onUpdate = f
    }
};

function V(t, i) {
    let e;
    return function(...o) {
        let r = this;
        clearTimeout(e), e = setTimeout(() => {
            e = void 0, t.apply(r, o)
        }, i)
    }
}
var P = class {
        constructor(t, i, {
            autoResize: e = !0,
            debounce: o = 250
        } = {}) {
            s(this, "width", 0);
            s(this, "height", 0);
            s(this, "scrollHeight", 0);
            s(this, "scrollWidth", 0);
            s(this, "debouncedResize");
            s(this, "wrapperResizeObserver");
            s(this, "contentResizeObserver");
            s(this, "resize", () => {
                this.onWrapperResize(), this.onContentResize()
            });
            s(this, "onWrapperResize", () => {
                this.wrapper instanceof Window ? (this.width = window.innerWidth, this.height = window.innerHeight) : (this.width = this.wrapper.clientWidth, this.height = this.wrapper.clientHeight)
            });
            s(this, "onContentResize", () => {
                this.wrapper instanceof Window ? (this.scrollHeight = this.content.scrollHeight, this.scrollWidth = this.content.scrollWidth) : (this.scrollHeight = this.wrapper.scrollHeight, this.scrollWidth = this.wrapper.scrollWidth)
            });
            this.wrapper = t, this.content = i, e && (this.debouncedResize = V(this.resize, o), this.wrapper instanceof Window ? window.addEventListener("resize", this.debouncedResize, !1) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize), this.wrapperResizeObserver.observe(this.wrapper)), this.contentResizeObserver = new ResizeObserver(this.debouncedResize), this.contentResizeObserver.observe(this.content)), this.resize()
        }
        destroy() {
            var t, i;
            (t = this.wrapperResizeObserver) == null || t.disconnect(), (i = this.contentResizeObserver) == null || i.disconnect(), this.wrapper === window && this.debouncedResize && window.removeEventListener("resize", this.debouncedResize, !1)
        }
        get limit() {
            return {
                x: this.scrollWidth - this.width,
                y: this.scrollHeight - this.height
            }
        }
    },
    N = class {
        constructor() {
            s(this, "events", {})
        }
        emit(t, ...i) {
            var o;
            let e = this.events[t] || [];
            for (let r = 0, l = e.length; r < l; r++)(o = e[r]) == null || o.call(e, ...i)
        }
        on(t, i) {
            var e;
            return (e = this.events[t]) != null && e.push(i) || (this.events[t] = [i]), () => {
                var o;
                this.events[t] = (o = this.events[t]) == null ? void 0 : o.filter(r => i !== r)
            }
        }
        off(t, i) {
            var e;
            this.events[t] = (e = this.events[t]) == null ? void 0 : e.filter(o => i !== o)
        }
        destroy() {
            this.events = {}
        }
    },
    _ = 100 / 6,
    m = {
        passive: !1
    },
    I = class {
        constructor(t, i = {
            wheelMultiplier: 1,
            touchMultiplier: 1
        }) {
            s(this, "touchStart", {
                x: 0,
                y: 0
            });
            s(this, "lastDelta", {
                x: 0,
                y: 0
            });
            s(this, "window", {
                width: 0,
                height: 0
            });
            s(this, "emitter", new N);
            s(this, "onTouchStart", t => {
                const {
                    clientX: i,
                    clientY: e
                } = t.targetTouches ? t.targetTouches[0] : t;
                this.touchStart.x = i, this.touchStart.y = e, this.lastDelta = {
                    x: 0,
                    y: 0
                }, this.emitter.emit("scroll", {
                    deltaX: 0,
                    deltaY: 0,
                    event: t
                })
            });
            s(this, "onTouchMove", t => {
                const {
                    clientX: i,
                    clientY: e
                } = t.targetTouches ? t.targetTouches[0] : t, o = -(i - this.touchStart.x) * this.options.touchMultiplier, r = -(e - this.touchStart.y) * this.options.touchMultiplier;
                this.touchStart.x = i, this.touchStart.y = e, this.lastDelta = {
                    x: o,
                    y: r
                }, this.emitter.emit("scroll", {
                    deltaX: o,
                    deltaY: r,
                    event: t
                })
            });
            s(this, "onTouchEnd", t => {
                this.emitter.emit("scroll", {
                    deltaX: this.lastDelta.x,
                    deltaY: this.lastDelta.y,
                    event: t
                })
            });
            s(this, "onWheel", t => {
                let {
                    deltaX: i,
                    deltaY: e,
                    deltaMode: o
                } = t;
                const r = o === 1 ? _ : o === 2 ? this.window.width : 1,
                    l = o === 1 ? _ : o === 2 ? this.window.height : 1;
                i *= r, e *= l, i *= this.options.wheelMultiplier, e *= this.options.wheelMultiplier, this.emitter.emit("scroll", {
                    deltaX: i,
                    deltaY: e,
                    event: t
                })
            });
            s(this, "onWindowResize", () => {
                this.window = {
                    width: window.innerWidth,
                    height: window.innerHeight
                }
            });
            this.element = t, this.options = i, window.addEventListener("resize", this.onWindowResize, !1), this.onWindowResize(), this.element.addEventListener("wheel", this.onWheel, m), this.element.addEventListener("touchstart", this.onTouchStart, m), this.element.addEventListener("touchmove", this.onTouchMove, m), this.element.addEventListener("touchend", this.onTouchEnd, m)
        }
        on(t, i) {
            return this.emitter.on(t, i)
        }
        destroy() {
            this.emitter.destroy(), window.removeEventListener("resize", this.onWindowResize, !1), this.element.removeEventListener("wheel", this.onWheel, m), this.element.removeEventListener("touchstart", this.onTouchStart, m), this.element.removeEventListener("touchmove", this.onTouchMove, m), this.element.removeEventListener("touchend", this.onTouchEnd, m)
        }
    },
    A = class {
        constructor({
            wrapper: t = window,
            content: i = document.documentElement,
            eventsTarget: e = t,
            smoothWheel: o = !0,
            syncTouch: r = !1,
            syncTouchLerp: l = .075,
            touchInertiaMultiplier: f = 35,
            duration: c,
            easing: h = b => Math.min(1, 1.001 - Math.pow(2, -10 * b)),
            lerp: p = .1,
            infinite: u = !1,
            orientation: w = "vertical",
            gestureOrientation: n = "vertical",
            touchMultiplier: d = 1,
            wheelMultiplier: v = 1,
            autoResize: S = !0,
            prevent: a,
            virtualScroll: g,
            overscroll: y = !0,
            autoRaf: E = !1,
            __experimental__naiveDimensions: R = !1
        } = {}) {
            s(this, "_isScrolling", !1);
            s(this, "_isStopped", !1);
            s(this, "_isLocked", !1);
            s(this, "_preventNextNativeScrollEvent", !1);
            s(this, "_resetVelocityTimeout", null);
            s(this, "__rafID", null);
            s(this, "isTouching");
            s(this, "time", 0);
            s(this, "userData", {});
            s(this, "lastVelocity", 0);
            s(this, "velocity", 0);
            s(this, "direction", 0);
            s(this, "options");
            s(this, "targetScroll");
            s(this, "animatedScroll");
            s(this, "animate", new O);
            s(this, "emitter", new N);
            s(this, "dimensions");
            s(this, "virtualScroll");
            s(this, "onPointerDown", t => {
                t.button === 1 && this.reset()
            });
            s(this, "onVirtualScroll", t => {
                if (typeof this.options.virtualScroll == "function" && this.options.virtualScroll(t) === !1) return;
                const {
                    deltaX: i,
                    deltaY: e,
                    event: o
                } = t;
                if (this.emitter.emit("virtual-scroll", {
                        deltaX: i,
                        deltaY: e,
                        event: o
                    }), o.ctrlKey || o.lenisStopPropagation) return;
                const r = o.type.includes("touch"),
                    l = o.type.includes("wheel");
                if (this.isTouching = o.type === "touchstart" || o.type === "touchmove", this.options.syncTouch && r && o.type === "touchstart" && !this.isStopped && !this.isLocked) {
                    this.reset();
                    return
                }
                const c = i === 0 && e === 0,
                    h = this.options.gestureOrientation === "vertical" && e === 0 || this.options.gestureOrientation === "horizontal" && i === 0;
                if (c || h) return;
                let p = o.composedPath();
                p = p.slice(0, p.indexOf(this.rootElement));
                const u = this.options.prevent;
                if (p.find(a => {
                        var g, y, E;
                        return a instanceof HTMLElement && (typeof u == "function" && (u == null ? void 0 : u(a)) || ((g = a.hasAttribute) == null ? void 0 : g.call(a, "data-lenis-prevent")) || r && ((y = a.hasAttribute) == null ? void 0 : y.call(a, "data-lenis-prevent-touch")) || l && ((E = a.hasAttribute) == null ? void 0 : E.call(a, "data-lenis-prevent-wheel")))
                    })) return;
                if (this.isStopped || this.isLocked) {
                    o.preventDefault();
                    return
                }
                if (!(this.options.syncTouch && r || this.options.smoothWheel && l)) {
                    this.isScrolling = "native", this.animate.stop(), o.lenisStopPropagation = !0;
                    return
                }
                let n = e;
                this.options.gestureOrientation === "both" ? n = Math.abs(e) > Math.abs(i) ? e : i : this.options.gestureOrientation === "horizontal" && (n = i), (!this.options.overscroll || this.options.infinite || this.options.wrapper !== window && (this.animatedScroll > 0 && this.animatedScroll < this.limit || this.animatedScroll === 0 && e > 0 || this.animatedScroll === this.limit && e < 0)) && (o.lenisStopPropagation = !0), o.preventDefault();
                const d = r && this.options.syncTouch,
                    S = r && o.type === "touchend" && Math.abs(n) > 5;
                S && (n = this.velocity * this.options.touchInertiaMultiplier), this.scrollTo(this.targetScroll + n, {
                    programmatic: !1,
                    ...d ? {
                        lerp: S ? this.options.syncTouchLerp : 1
                    } : {
                        lerp: this.options.lerp,
                        duration: this.options.duration,
                        easing: this.options.easing
                    }
                })
            });
            s(this, "onNativeScroll", () => {
                if (this._resetVelocityTimeout !== null && (clearTimeout(this._resetVelocityTimeout), this._resetVelocityTimeout = null), this._preventNextNativeScrollEvent) {
                    this._preventNextNativeScrollEvent = !1;
                    return
                }
                if (this.isScrolling === !1 || this.isScrolling === "native") {
                    const t = this.animatedScroll;
                    this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity, this.velocity = this.animatedScroll - t, this.direction = Math.sign(this.animatedScroll - t), this.isStopped || (this.isScrolling = "native"), this.emit(), this.velocity !== 0 && (this._resetVelocityTimeout = setTimeout(() => {
                        this.lastVelocity = this.velocity, this.velocity = 0, this.isScrolling = !1, this.emit()
                    }, 400))
                }
            });
            s(this, "raf", t => {
                const i = t - (this.time || t);
                this.time = t, this.animate.advance(i * .001), this.options.autoRaf && (this.__rafID = requestAnimationFrame(this.raf))
            });
            window.lenisVersion = x, (!t || t === document.documentElement || t === document.body) && (t = window), this.options = {
                wrapper: t,
                content: i,
                eventsTarget: e,
                smoothWheel: o,
                syncTouch: r,
                syncTouchLerp: l,
                touchInertiaMultiplier: f,
                duration: c,
                easing: h,
                lerp: p,
                infinite: u,
                gestureOrientation: n,
                orientation: w,
                touchMultiplier: d,
                wheelMultiplier: v,
                autoResize: S,
                prevent: a,
                virtualScroll: g,
                overscroll: y,
                autoRaf: E,
                __experimental__naiveDimensions: R
            }, this.dimensions = new P(t, i, {
                autoResize: S
            }), this.updateClassName(), this.targetScroll = this.animatedScroll = this.actualScroll, this.options.wrapper.addEventListener("scroll", this.onNativeScroll, !1), this.options.wrapper.addEventListener("pointerdown", this.onPointerDown, !1), this.virtualScroll = new I(e, {
                touchMultiplier: d,
                wheelMultiplier: v
            }), this.virtualScroll.on("scroll", this.onVirtualScroll), this.options.autoRaf && (this.__rafID = requestAnimationFrame(this.raf))
        }
        destroy() {
            this.emitter.destroy(), this.options.wrapper.removeEventListener("scroll", this.onNativeScroll, !1), this.options.wrapper.removeEventListener("pointerdown", this.onPointerDown, !1), this.virtualScroll.destroy(), this.dimensions.destroy(), this.cleanUpClassName(), this.__rafID && cancelAnimationFrame(this.__rafID)
        }
        on(t, i) {
            return this.emitter.on(t, i)
        }
        off(t, i) {
            return this.emitter.off(t, i)
        }
        setScroll(t) {
            this.isHorizontal ? this.rootElement.scrollLeft = t : this.rootElement.scrollTop = t
        }
        resize() {
            this.dimensions.resize(), this.animatedScroll = this.targetScroll = this.actualScroll, this.emit()
        }
        emit() {
            this.emitter.emit("scroll", this)
        }
        reset() {
            this.isLocked = !1, this.isScrolling = !1, this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity = 0, this.animate.stop()
        }
        start() {
            this.isStopped && (this.reset(), this.isStopped = !1)
        }
        stop() {
            this.isStopped || (this.reset(), this.isStopped = !0)
        }
        scrollTo(t, {
            offset: i = 0,
            immediate: e = !1,
            lock: o = !1,
            duration: r = this.options.duration,
            easing: l = this.options.easing,
            lerp: f = this.options.lerp,
            onStart: c,
            onComplete: h,
            force: p = !1,
            programmatic: u = !0,
            userData: w
        } = {}) {
            if (!((this.isStopped || this.isLocked) && !p)) {
                if (typeof t == "string" && ["top", "left", "start"].includes(t)) t = 0;
                else if (typeof t == "string" && ["bottom", "right", "end"].includes(t)) t = this.limit;
                else {
                    let n;
                    if (typeof t == "string" ? n = document.querySelector(t) : t instanceof HTMLElement && (t != null && t.nodeType) && (n = t), n) {
                        if (this.options.wrapper !== window) {
                            const v = this.rootElement.getBoundingClientRect();
                            i -= this.isHorizontal ? v.left : v.top
                        }
                        const d = n.getBoundingClientRect();
                        t = (this.isHorizontal ? d.left : d.top) + this.animatedScroll
                    }
                }
                if (typeof t == "number") {
                    if (t += i, t = Math.round(t), this.options.infinite ? u && (this.targetScroll = this.animatedScroll = this.scroll) : t = L(0, t, this.limit), t === this.targetScroll) {
                        c == null || c(this), h == null || h(this);
                        return
                    }
                    if (this.userData = w ? ? {}, e) {
                        this.animatedScroll = this.targetScroll = t, this.setScroll(this.scroll), this.reset(), this.preventNextNativeScrollEvent(), this.emit(), h == null || h(this), this.userData = {};
                        return
                    }
                    u || (this.targetScroll = t), this.animate.fromTo(this.animatedScroll, t, {
                        duration: r,
                        easing: l,
                        lerp: f,
                        onStart: () => {
                            o && (this.isLocked = !0), this.isScrolling = "smooth", c == null || c(this)
                        },
                        onUpdate: (n, d) => {
                            this.isScrolling = "smooth", this.lastVelocity = this.velocity, this.velocity = n - this.animatedScroll, this.direction = Math.sign(this.velocity), this.animatedScroll = n, this.setScroll(this.scroll), u && (this.targetScroll = n), d || this.emit(), d && (this.reset(), this.emit(), h == null || h(this), this.userData = {}, this.preventNextNativeScrollEvent())
                        }
                    })
                }
            }
        }
        preventNextNativeScrollEvent() {
            this._preventNextNativeScrollEvent = !0, requestAnimationFrame(() => {
                this._preventNextNativeScrollEvent = !1
            })
        }
        get rootElement() {
            return this.options.wrapper === window ? document.documentElement : this.options.wrapper
        }
        get limit() {
            return this.options.__experimental__naiveDimensions ? this.isHorizontal ? this.rootElement.scrollWidth - this.rootElement.clientWidth : this.rootElement.scrollHeight - this.rootElement.clientHeight : this.dimensions.limit[this.isHorizontal ? "x" : "y"]
        }
        get isHorizontal() {
            return this.options.orientation === "horizontal"
        }
        get actualScroll() {
            return this.isHorizontal ? this.rootElement.scrollLeft : this.rootElement.scrollTop
        }
        get scroll() {
            return this.options.infinite ? k(this.animatedScroll, this.limit) : this.animatedScroll
        }
        get progress() {
            return this.limit === 0 ? 1 : this.scroll / this.limit
        }
        get isScrolling() {
            return this._isScrolling
        }
        set isScrolling(t) {
            this._isScrolling !== t && (this._isScrolling = t, this.updateClassName())
        }
        get isStopped() {
            return this._isStopped
        }
        set isStopped(t) {
            this._isStopped !== t && (this._isStopped = t, this.updateClassName())
        }
        get isLocked() {
            return this._isLocked
        }
        set isLocked(t) {
            this._isLocked !== t && (this._isLocked = t, this.updateClassName())
        }
        get isSmooth() {
            return this.isScrolling === "smooth"
        }
        get className() {
            let t = "lenis";
            return this.isStopped && (t += " lenis-stopped"), this.isLocked && (t += " lenis-locked"), this.isScrolling && (t += " lenis-scrolling"), this.isScrolling === "smooth" && (t += " lenis-smooth"), t
        }
        updateClassName() {
            this.cleanUpClassName(), this.rootElement.className = `${this.rootElement.className} ${this.className}`.trim()
        }
        cleanUpClassName() {
            this.rootElement.className = this.rootElement.className.replace(/lenis(-\w+)?/g, "").trim()
        }
    };
T.registerPlugin(z);
class q {
    constructor() {
        this.lenis = new A({
            duration: 1.4,
            easing: i => i === 1 ? 1 : 1 - Math.pow(2, -10 * i),
            direction: "vertical",
            gestureDirection: "vertical",
            smoothWheel: !0,
            wheelMultiplier: 1.6
        }), z.addEventListener("refresh", () => this.lenis.resize()), this.lenis.on("scroll", z.update), T.ticker.add(i => {
            this.lenis.raf(i * 1e3)
        }), T.ticker.lagSmoothing(0)
    }
}
export {
    q as
    default
};