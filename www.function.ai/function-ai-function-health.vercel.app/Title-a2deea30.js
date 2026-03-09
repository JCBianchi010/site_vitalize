import {
    g as h
} from "./index-10963069.js";
import {
    S as k
} from "./ScrollTrigger-852a7d6d.js";
import {
    S as P
} from "./SplitText-efafa2dd.js";
import {
    b as H
} from "./Loader-314b4f73.js";
import {
    i as J
} from "./isMobile-c4a888ef.js";
var F = {
    exports: {}
};
(function(N) {
    (function() {
        function i(t, n) {
            document.addEventListener ? t.addEventListener("scroll", n, !1) : t.attachEvent("scroll", n)
        }

        function o(t) {
            document.body ? t() : document.addEventListener ? document.addEventListener("DOMContentLoaded", function n() {
                document.removeEventListener("DOMContentLoaded", n), t()
            }) : document.attachEvent("onreadystatechange", function n() {
                (document.readyState == "interactive" || document.readyState == "complete") && (document.detachEvent("onreadystatechange", n), t())
            })
        }

        function l(t) {
            this.g = document.createElement("div"), this.g.setAttribute("aria-hidden", "true"), this.g.appendChild(document.createTextNode(t)), this.h = document.createElement("span"), this.i = document.createElement("span"), this.m = document.createElement("span"), this.j = document.createElement("span"), this.l = -1, this.h.style.cssText = "max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;", this.i.style.cssText = "max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;", this.j.style.cssText = "max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;", this.m.style.cssText = "display:inline-block;width:200%;height:200%;font-size:16px;max-width:none;", this.h.appendChild(this.m), this.i.appendChild(this.j), this.g.appendChild(this.h), this.g.appendChild(this.i)
        }

        function r(t, n) {
            t.g.style.cssText = "max-width:none;min-width:20px;min-height:20px;display:inline-block;overflow:hidden;position:absolute;width:auto;margin:0;padding:0;top:-999px;white-space:nowrap;font-synthesis:none;font:" + n + ";"
        }

        function d(t) {
            var n = t.g.offsetWidth,
                e = n + 100;
            return t.j.style.width = e + "px", t.i.scrollLeft = e, t.h.scrollLeft = t.h.scrollWidth + 100, t.l !== n ? (t.l = n, !0) : !1
        }

        function p(t, n) {
            function e() {
                var a = x;
                d(a) && a.g.parentNode !== null && n(a.l)
            }
            var x = t;
            i(t.h, e), i(t.i, e), d(t)
        }

        function w(t, n, e) {
            n = n || {}, e = e || window, this.family = t, this.style = n.style || "normal", this.weight = n.weight || "normal", this.stretch = n.stretch || "normal", this.context = e
        }
        var u = null,
            S = null,
            v = null,
            W = null;

        function O(t) {
            return S === null && (I(t) && /Apple/.test(window.navigator.vendor) ? (t = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/.exec(window.navigator.userAgent), S = !!t && 603 > parseInt(t[1], 10)) : S = !1), S
        }

        function I(t) {
            return W === null && (W = !!t.document.fonts), W
        }

        function b(t, n) {
            var e = t.style,
                x = t.weight;
            if (v === null) {
                var a = document.createElement("div");
                try {
                    a.style.font = "condensed 100px sans-serif"
                } catch {}
                v = a.style.font !== ""
            }
            return [e, x, v ? t.stretch : "", "100px", n].join(" ")
        }
        w.prototype.load = function(t, n) {
            var e = this,
                x = t || "BESbswy",
                a = 0,
                T = n || 3e3,
                j = new Date().getTime();
            return new Promise(function(B, M) {
                if (I(e.context) && !O(e.context)) {
                    var _ = new Promise(function(C, A) {
                            function f() {
                                new Date().getTime() - j >= T ? A(Error("" + T + "ms timeout exceeded")) : e.context.document.fonts.load(b(e, '"' + e.family + '"'), x).then(function(E) {
                                    1 <= E.length ? C() : setTimeout(f, 25)
                                }, A)
                            }
                            f()
                        }),
                        G = new Promise(function(C, A) {
                            a = setTimeout(function() {
                                A(Error("" + T + "ms timeout exceeded"))
                            }, T)
                        });
                    Promise.race([G, _]).then(function() {
                        clearTimeout(a), B(e)
                    }, M)
                } else o(function() {
                    function C() {
                        var s;
                        (s = m != -1 && g != -1 || m != -1 && y != -1 || g != -1 && y != -1) && ((s = m != g && m != y && g != y) || (u === null && (s = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent), u = !!s && (536 > parseInt(s[1], 10) || parseInt(s[1], 10) === 536 && 11 >= parseInt(s[2], 10))), s = u && (m == q && g == q && y == q || m == z && g == z && y == z || m == D && g == D && y == D)), s = !s), s && (c.parentNode !== null && c.parentNode.removeChild(c), clearTimeout(a), B(e))
                    }

                    function A() {
                        if (new Date().getTime() - j >= T) c.parentNode !== null && c.parentNode.removeChild(c), M(Error("" + T + "ms timeout exceeded"));
                        else {
                            var s = e.context.document.hidden;
                            (s === !0 || s === void 0) && (m = f.g.offsetWidth, g = E.g.offsetWidth, y = L.g.offsetWidth, C()), a = setTimeout(A, 50)
                        }
                    }
                    var f = new l(x),
                        E = new l(x),
                        L = new l(x),
                        m = -1,
                        g = -1,
                        y = -1,
                        q = -1,
                        z = -1,
                        D = -1,
                        c = document.createElement("div");
                    c.dir = "ltr", r(f, b(e, "sans-serif")), r(E, b(e, "serif")), r(L, b(e, "monospace")), c.appendChild(f.g), c.appendChild(E.g), c.appendChild(L.g), e.context.document.body.appendChild(c), q = f.g.offsetWidth, z = E.g.offsetWidth, D = L.g.offsetWidth, A(), p(f, function(s) {
                        m = s, C()
                    }), r(f, b(e, '"' + e.family + '",sans-serif')), p(E, function(s) {
                        g = s, C()
                    }), r(E, b(e, '"' + e.family + '",serif')), p(L, function(s) {
                        y = s, C()
                    }), r(L, b(e, '"' + e.family + '",monospace'))
                })
            })
        }, N.exports = w
    })()
})(F);
var K = F.exports;
const R = H(K);
h.registerPlugin(k, P);
class Z {
    constructor(i, o) {
        this.app = i, this.main = o, this.font = new R("Financier Display"), this.enter = "top 80%", this.font.load().then(() => this.init()), this.app.on("resize", () => this.resize())
    }
    init() {
        this.splits = [], this.tls = [], this.scrolls = [], this.items = this.main.querySelectorAll("[animation-type]"), this.items.forEach(i => {
            const o = i.getAttribute("animation-type");
            o === "title" && this.titleAnimation(i), o === "description" && this.descriptionAnimation(i), o === "fold-in" && this.foldInAnimation(i)
        })
    }
    isMobile() {
        return window.matchMedia("(max-width: 767px)").matches
    }
    foldInAnimation(i) {
        const o = i.querySelector(".f-inherit").children[0],
            l = new P(o, {
                type: "words, chars",
                charsClass: "char",
                wordsClass: "word"
            }),
            r = o.parentElement.parentElement.nextSibling.querySelector(".f-inherit").children[0],
            d = new P(r, {
                type: "lines"
            });
        let p = l.words,
            w = Array.from(o.querySelector("em").querySelectorAll(".word .char"));
        w.forEach((v, W) => {
            h.set(v, {
                paddingRight: "0.1em"
            }), W !== 0 && h.set(v, {
                marginLeft: "-0.1em"
            })
        });
        const u = h.timeline({
            paused: !0
        }).from(p, {
            opacity: 0,
            y: 50,
            stagger: .09,
            ease: "power2.out",
            duration: 1
        });
        u.fromTo(d.lines, {
            opacity: 0,
            yPercent: 20
        }, {
            opacity: 1,
            yPercent: 0,
            stagger: {
                each: .1
            }
        }, "-=0.6");
        const S = k.create({
            trigger: o,
            start: "top bottom",
            scrub: !0,
            animation: u,
            onLeaveBack: () => {
                u.pause(0)
            },
            onEnterBack: () => {
                u.play()
            }
        });
        J() ? h.from(w, {
            opacity: 0,
            ease: "expo.out",
            stagger: {
                each: .06,
                from: "start"
            },
            duration: 1,
            scrollTrigger: {
                trigger: o,
                start: "top center-=20%",
                scrub: !0
            }
        }) : (w.forEach(v => {
            h.set(v.parentNode, {
                perspective: 2e3
            })
        }), h.from(w, {
            opacity: 0,
            rotationY: -90,
            z: -300,
            transformOrigin: "100% 50",
            ease: "expo.out",
            stagger: {
                each: .06,
                from: "end"
            },
            duration: 1,
            scrollTrigger: {
                trigger: o,
                start: "top center",
                scrub: !0
            },
            onComplete: () => {
                h.set(w, {
                    clearProps: "transform"
                })
            }
        })), this.splits.push(l), this.splits.push(d), this.tls.push(u), this.scrolls.push(S)
    }
    titleAnimation(i) {
        const o = i.querySelector(".f-inherit").children[0],
            l = new P(o, {
                type: "lines"
            }),
            r = h.timeline({
                paused: !0,
                defaults: {
                    ease: "power2",
                    duration: 1.4
                }
            });
        r.fromTo(l.lines, {
            opacity: 0
        }, {
            opacity: 1,
            stagger: .3
        });
        const d = k.create({
                trigger: i,
                start: this.enter,
                onEnter: () => r.play()
            }),
            p = k.create({
                trigger: i,
                start: "top bottom",
                onLeaveBack: () => r.pause(0)
            });
        this.splits.push(l), this.tls.push(r), this.scrolls.push(d), this.scrolls.push(p)
    }
    descriptionAnimation(i) {
        const o = i.querySelector(".f-inherit").children[0],
            l = new P(o, {
                type: "lines"
            }),
            r = h.timeline({
                paused: !0,
                defaults: {
                    ease: "power2",
                    duration: 1
                }
            });
        r.fromTo(l.lines, {
            opacity: 0,
            yPercent: 20
        }, {
            opacity: 1,
            yPercent: 0,
            stagger: .15
        });
        const d = k.create({
                trigger: i,
                start: this.enter,
                onEnter: () => r.play()
            }),
            p = k.create({
                trigger: i,
                start: "top bottom",
                onLeaveBack: () => r.pause(0)
            });
        this.splits.push(l), this.tls.push(r), this.scrolls.push(d), this.scrolls.push(p)
    }
    resize() {
        this.scrolls.forEach(i => i.kill()), this.splits.forEach(i => i.revert()), this.tls.forEach(i => i.kill()), this.init()
    }
}
export {
    Z as
    default
};