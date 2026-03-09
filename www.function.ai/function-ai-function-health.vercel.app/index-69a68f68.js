import {
    g as o
} from "./index-10963069.js";
import {
    S as r
} from "./ScrollTrigger-852a7d6d.js";
import {
    a as P
} from "./Loader-314b4f73.js";
import {
    i as q
} from "./isMobile-c4a888ef.js";
import {
    S as F,
    e as d,
    g as N
} from "./SplitText-efafa2dd.js";
o.registerPlugin(r);
class it {
    constructor(e, t) {
        this.app = e, this.main = t, this.links = {
            skeleton: "https://cdn.prod.website-files.com/67201316e453580db6424752/674fae2badb419dff6ea9e87_Skeleton.json",
            bpm: "https://cdn.prod.website-files.com/67201316e453580db6424752/6735c272218289f6d7ab939a_DataBit_HeartRate.json",
            body: "https://cdn.prod.website-files.com/67201316e453580db6424752/6735c27134bc06041e78c920_DataBit_BodyTemp.json",
            graph: "https://cdn.prod.website-files.com/67201316e453580db6424752/673d71d3598964198ef3eb46_DataBit_Omega-3-seq.json"
        }, this.section = this.main.querySelector(".split"), this.skeleton = {}, this.skeleton.div = this.section.querySelector(".human_skeleton"), this.bpm = {}, this.bpm.div = this.section.querySelectorAll(".human_top-lottie")[0], this.body = {}, this.body.div = this.section.querySelectorAll(".human_top-lottie")[1], this.graph = {}, this.graph.div = this.section.querySelector(".human_lottie"), this.allowMouse = !1, this.floatingAnims = {}, this.load()
    }
    props(e, t) {
        return {
            container: e,
            renderer: "svg",
            loop: !1,
            autoplay: !1,
            path: t
        }
    }
    load() {
        this.skeleton.tl = o.timeline({
            paused: !0
        }), this.skeleton.playhead = {
            frame: 0
        }, this.skeleton.animation = P.loadAnimation({ ...this.props(this.skeleton.div, this.links.skeleton)
        }), this.skeleton.animation.addEventListener("DOMLoaded", () => this.skeletonInit()), this.bpm.tl = o.timeline({
            paused: !0
        }), this.bpm.playhead = {
            frame: 0
        }, this.bpm.animation = P.loadAnimation({ ...this.props(this.bpm.div, this.links.bpm)
        }), this.bpm.animation.addEventListener("DOMLoaded", () => this.bpmInit()), this.body.tl = o.timeline({
            paused: !0
        }), this.body.playhead = {
            frame: 0
        }, this.body.animation = P.loadAnimation({ ...this.props(this.body.div, this.links.body)
        }), this.body.animation.addEventListener("DOMLoaded", () => this.bodyInit()), this.graph.tl = o.timeline({
            paused: !0
        }), this.graph.playhead = {
            frame: 0
        }, this.graph.animation = P.loadAnimation({ ...this.props(this.graph.div, this.links.graph)
        }), this.graph.animation.addEventListener("DOMLoaded", () => this.graphInit()), q() || this.parallax()
    }
    parallax(e) {
        this.main.querySelectorAll(".parallax").forEach(i => {
            const a = parseFloat(i.getAttribute("data-parallax-y")) || 200;
            o.to(i, {
                marginTop: a,
                ease: "none",
                scrollTrigger: {
                    trigger: i,
                    start: "top bottom",
                    end: "bottom+=100% top",
                    scrub: !0
                }
            })
        })
    }
    skeletonInit() {
        this.skeleton.tl.to(this.skeleton.playhead, {
            frame: this.skeleton.animation.totalFrames - 1,
            duration: this.skeleton.animation.totalFrames / 30,
            ease: "none",
            onUpdate: () => this.skeleton.animation.goToAndStop(this.skeleton.playhead.frame, !0)
        }), this.skeletonScroll = r.create({
            trigger: this.skeleton.div,
            start: "top 80%",
            end: "bottom 40%",
            scrub: !0,
            animation: this.skeleton.tl
        })
    }
    bpmInit() {
        this.bpm.tl.to(this.bpm.playhead, {
            frame: this.bpm.animation.totalFrames - 1,
            duration: this.bpm.animation.totalFrames / 30,
            ease: "none",
            onUpdate: () => this.bpm.animation.goToAndStop(this.bpm.playhead.frame, !0)
        }), this.createFloatingAnimation(this.bpm.div, "bpm"), this.bpmScroll = r.create({
            trigger: this.bpm.div,
            start: "top bottom",
            onEnter: () => {
                this.bpm.div.classList.add("active"), this.bpm.tl.play(), this.bpm.tl.eventCallback("onComplete", () => {
                    this.allowMouse = !0, this.floatingAnims.bpm.resume()
                })
            },
            onLeaveBack: () => {
                this.bpm.div.classList.remove("active"), this.bpm.tl.pause(0), this.allowMouse = !1, this.floatingAnims.bpm.pause(0)
            },
            onEnterBack: () => {
                this.bpm.div.classList.add("active"), this.bpm.tl.play(), this.bpm.tl.eventCallback("onComplete", () => {
                    this.allowMouse = !0, this.floatingAnims.bpm.resume()
                })
            }
        })
    }
    bodyInit() {
        this.body.tl.to(this.body.playhead, {
            frame: this.body.animation.totalFrames - 1,
            duration: this.body.animation.totalFrames / 30,
            ease: "none",
            onUpdate: () => this.body.animation.goToAndStop(this.body.playhead.frame, !0)
        }), this.createFloatingAnimation(this.body.div, "body"), this.bodyScroll = r.create({
            trigger: this.body.div,
            start: "top bottom",
            onEnter: () => {
                this.body.div.classList.add("active"), this.body.tl.play(), this.body.tl.eventCallback("onComplete", () => {
                    this.allowMouse = !0, this.floatingAnims.body.resume()
                })
            },
            onLeaveBack: () => {
                this.body.div.classList.remove("active"), this.body.tl.pause(0), this.allowMouse = !1, this.floatingAnims.body.pause(0)
            },
            onEnterBack: () => {
                this.body.div.classList.add("active"), this.body.tl.play(), this.body.tl.eventCallback("onComplete", () => {
                    this.allowMouse = !0, this.floatingAnims.body.resume()
                })
            }
        })
    }
    graphInit() {
        this.graph.tl.to(this.graph.playhead, {
            frame: this.graph.animation.totalFrames - 1,
            duration: this.graph.animation.totalFrames / 30,
            ease: "none",
            onUpdate: () => this.graph.animation.goToAndStop(this.graph.playhead.frame, !0)
        }), this.graphScroll = r.create({
            trigger: this.graph.div,
            start: "top bottom",
            onEnter: () => {
                this.graph.div.classList.add("active"), this.graph.tl.play()
            },
            onLeaveBack: () => {
                this.graph.div.classList.remove("active"), this.graph.tl.pause(0)
            },
            onEnterBack: () => {
                this.graph.div.classList.add("active"), this.graph.tl.play()
            }
        })
    }
    createFloatingAnimation(e, t) {
        const i = o.to(e, {
            keyframes: [{
                "--itemX": this.getRandomValue(-20, 20),
                "--itemY": this.getRandomValue(-20, 20),
                duration: "random(2, 4)",
                ease: "sine.inOut"
            }, {
                "--itemX": this.getRandomValue(-20, 20),
                "--itemY": this.getRandomValue(-20, 20),
                duration: "random(2, 4)",
                ease: "sine.inOut"
            }],
            repeat: -1,
            yoyo: !0,
            paused: !1
        });
        this.floatingAnims[t] = i
    }
    getRandomValue(e, t) {
        const i = this.isMobile() ? .5 : 1;
        return o.utils.random(e * i, t * i)
    }
    isMobile() {
        return window.innerWidth <= 768
    }
}
o.registerPlugin(r);
class st {
    constructor(e, t) {
        this.app = e, this.main = t, this.section = this.main.querySelector(".split"), this.pills = this.main.querySelectorAll(".human_pill"), this.floatingAnims = [], this.allowMouse = !1, this.init()
    }
    init() {
        this.tls = [], this.tlsScroll = [], this.pills.forEach((e, t) => {
            const i = o.timeline({
                    paused: !0
                }),
                a = r.create({
                    trigger: e,
                    start: "top 80%",
                    onEnter: () => i.play(),
                    onLeaveBack: () => i.reverse(),
                    onEnterBack: () => i.restart()
                });
            i.fromTo(e, {
                opacity: 0,
                "--y": 80,
                filter: "blur(15px)"
            }, {
                opacity: 1,
                "--y": 0,
                filter: "blur(0px)",
                duration: .5
            }), this.tls.push(i), this.tlsScroll.push(a);
            const g = o.to(e, {
                keyframes: [{
                    "--itemX": this.getRandomValue(-20, 20),
                    "--itemY": this.getRandomValue(-20, 20),
                    duration: "random(2, 4)",
                    ease: "sine.inOut"
                }, {
                    "--itemX": this.getRandomValue(-20, 20),
                    "--itemY": this.getRandomValue(-20, 20),
                    duration: "random(2, 4)",
                    ease: "sine.inOut"
                }],
                repeat: -1,
                yoyo: !0,
                paused: !1
            });
            this.floatingAnims.push(g)
        })
    }
    getRandomValue(e, t) {
        const i = q() ? .5 : 1;
        return `+=random(${e*i}, ${t*i})`
    }
}
o.registerPlugin(r, F);
class at {
    constructor(e, t, i) {
        this.app = e, this.main = t, this.gl = i, this.scroll = this.app.scroll.lenis, this.sizes = this.app.sizes, this.width = this.sizes.width, this.world = this.gl.world, this.isMobile = this.world.isMobile, this.humanDiv = this.main.querySelector(".human"), this.prevSection = this.main.querySelector(".parts_wrapper"), this.lotties = [this.main.querySelector(".human_lottie"), ...this.main.querySelectorAll(".human_top-lottie")], this.section = this.main.querySelector(".split"), this.sectionFirstPart = this.section.querySelector(".split-col_parent"), this.sectionFirstHeading = {}, this.sectionFirstHeading.title = this.sectionFirstPart.querySelector("h2"), this.sectionFirstHeading.descr = this.sectionFirstPart.querySelector(".heading.f-18").querySelector("p"), this.init(), this.app.on("resize", () => this.resize())
    }
    init() {
        o.delayedCall(.01, () => {
            this.isMobile = this.world.isMobile, this.human = this.world.human, this.dataHuman = this.world.dataHuman, this.isMobile || (this.backgrounds = this.world.plainBackgrounds.meshs), this.createVanishScroll(), this.hidePrevSection(), this.revealDataHuman(), this.vanishDataHuman(), q() || this.parallaxScroll()
        })
    }
    hidePrevSection() {
        this.tlPrevSection = o.timeline({
            defaults: {
                ease: "none"
            }
        }), this.tlPrevSectionScroll = r.create({
            trigger: this.section,
            start: "top bottom",
            end: "top 20%",
            scrub: !0,
            animation: this.tlPrevSection
        }), this.tlPrevSection.fromTo(this.prevSection, {
            opacity: 1,
            "--y": 0
        }, {
            opacity: 0,
            "--y": 60
        }).to(this.humanDiv, {
            "--y": this.width > 991 ? "0vh" : "27vh"
        }, 0), this.isMobile || this.tlPrevSection.to(this.human.material.uniforms.uAlpha, {
            value: 0
        }, 0)
    }
    createVanishScroll() {
        this.vanishScroll = r.create({
            trigger: this.section,
            start: "top bottom",
            end: "top top",
            onUpdate: e => {
                this.isMobile || (this.human.material.uniforms.uVanish.value = e.progress)
            },
            onLeave: () => this.humanDiv.parentElement.style.setProperty("--clip", 1),
            onEnterBack: () => this.humanDiv.parentElement.style.setProperty("--clip", 0)
        })
    }
    parallaxScroll() {
        this.tlParallax = o.timeline(), this.tlParallax.fromTo(this.lotties, {
            "--scrollY": 100
        }, {
            "--scrollY": -100
        }), this.tlParallaxScroll = r.create({
            trigger: this.section,
            start: "top bottom",
            end: "top top-=100%",
            scrub: !0,
            animation: this.tlParallax
        })
    }
    revealDataHuman() {
        this.tlRevealDataHuman = o.timeline({
            defaults: {
                ease: "none"
            }
        }), this.tlRevealDataHumanScroll = r.create({
            trigger: this.section,
            start: "top 75%",
            end: "top top",
            scrub: !0,
            animation: this.tlRevealDataHuman
        }), this.isMobile || this.tlRevealDataHuman.fromTo(this.dataHuman.material.uniforms.uDarkenMulti, {
            value: 0
        }, {
            value: 1
        })
    }
    vanishDataHuman() {
        this.tlVanishDataHumanScroll = r.create({
            trigger: this.section,
            start: "bottom bottom",
            end: "bottom top",
            onUpdate: e => {
                this.isMobile || (this.dataHuman.material.uniforms.uVanish.value = e.progress)
            }
        })
    }
    resize() {
        this.tlPrevSection && this.tlPrevSection.kill(), this.tlPrevSectionScroll && this.tlPrevSectionScroll.kill(), this.tlReveal && this.tlReveal.kill(), this.tlRevealScroll && this.tlRevealScroll.kill(), this.tlRevealDataHuman && this.tlRevealDataHuman.kill(), this.tlRevealDataHumanScroll && this.tlRevealDataHumanScroll.kill(), this.tlParallax && this.tlParallax.kill(), this.tlParallaxScroll && this.tlParallaxScroll.kill(), this.init()
    }
}
/*!
 * ScrambleTextPlugin 3.11.4
 * https://greensock.com
 *
 * @license Copyright 2008-2022, GreenSock. All rights reserved.
 * Subject to the terms at https://greensock.com/standard-license or for
 * Club GreenSock members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */
var T = function() {
        function m(t) {
            this.chars = d(t), this.sets = [], this.length = 50;
            for (var i = 0; i < 20; i++) this.sets[i] = X(80, this.chars)
        }
        var e = m.prototype;
        return e.grow = function(i) {
            for (var a = 0; a < 20; a++) this.sets[a] += X(i - this.length, this.chars);
            this.length = i
        }, m
    }(),
    v, $, J = function() {
        return v || typeof window < "u" && (v = window.gsap) && v.registerPlugin && v
    },
    ot = 1,
    Y = /\s+/g,
    X = function(e, t) {
        for (var i = t.length, a = ""; --e > -1;) a += t[~~(Math.random() * i)];
        return a
    },
    R = "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    G = R.toLowerCase(),
    nt = {
        upperCase: new T(R),
        lowerCase: new T(G),
        upperAndLowerCase: new T(R + G)
    },
    W = function() {
        $ = v = J()
    },
    _ = {
        version: "3.11.4",
        name: "scrambleText",
        register: function(e, t, i) {
            v = e, W()
        },
        init: function(e, t, i, a, g) {
            if ($ || W(), this.prop = "innerHTML" in e ? "innerHTML" : "textContent" in e ? "textContent" : 0, !!this.prop) {
                this.target = e, typeof t != "object" && (t = {
                    text: t
                });
                var l = t.text || t.value || "",
                    n = t.trim !== !1,
                    s = this,
                    h, u, S, w;
                return s.delimiter = h = t.delimiter || "", s.original = d(N(e).replace(Y, " ").split("&nbsp;").join(""), h, n), (l === "{original}" || l === !0 || l == null) && (l = s.original.join(h)), s.text = d((l || "").replace(Y, " "), h, n), s.hasClass = !!(t.newClass || t.oldClass), s.newClass = t.newClass, s.oldClass = t.oldClass, w = h === "", s.textHasEmoji = w && !!s.text.emoji, s.charsHaveEmoji = !!t.chars && !!d(t.chars).emoji, s.length = w ? s.original.length : s.original.join(h).length, s.lengthDif = (w ? s.text.length : s.text.join(h).length) - s.length, s.fillChar = t.fillChar || t.chars && ~t.chars.indexOf(" ") ? "&nbsp;" : "", s.charSet = S = nt[t.chars || "upperCase"] || new T(t.chars), s.speed = .05 / (t.speed || 1), s.prevScrambleTime = 0, s.setIndex = Math.random() * 20 | 0, u = s.length + Math.max(s.lengthDif, 0), u > S.length && S.grow(u), s.chars = S.sets[s.setIndex], s.revealDelay = t.revealDelay || 0, s.tweenLength = t.tweenLength !== !1, s.tween = i, s.rightToLeft = !!t.rightToLeft, s._props.push("scrambleText", "text"), ot
            }
        },
        render: function(e, t) {
            var i = t.target,
                a = t.prop,
                g = t.text,
                l = t.delimiter,
                n = t.tween,
                s = t.prevScrambleTime,
                h = t.revealDelay,
                u = t.setIndex,
                S = t.chars,
                w = t.charSet,
                K = t.length,
                D = t.textHasEmoji,
                B = t.charsHaveEmoji,
                Q = t.lengthDif,
                Z = t.tweenLength,
                V = t.oldClass,
                I = t.newClass,
                C = t.rightToLeft,
                tt = t.fillChar,
                O = t.speed,
                z = t.original,
                et = t.hasClass,
                U = g.length,
                b = n._time,
                L = b - s,
                x, A, f, p, M, H, c, E, j, k, y;
            h && (n._from && (b = n._dur - b), e = b === 0 ? 0 : b < h ? 1e-6 : b === n._dur ? 1 : n._ease((b - h) / (n._dur - h))), e < 0 ? e = 0 : e > 1 && (e = 1), C && (e = 1 - e), x = ~~(e * U + .5), e ? ((L > O || L < -O) && (t.setIndex = u = (u + (Math.random() * 19 | 0)) % 20, t.chars = w.sets[u], t.prevScrambleTime += L), p = S) : p = z.join(l), y = n._from ? e : 1 - e, k = K + (Z ? n._from ? y * y * y : 1 - y * y * y : 1) * Q, C ? e === 1 && (n._from || n.data === "isFromStart") ? (f = "", p = z.join(l)) : (c = g.slice(x).join(l), B ? f = d(p).slice(0, k - (D ? d(c) : c).length + .5 | 0).join("") : f = p.substr(0, k - (D ? d(c) : c).length + .5 | 0), p = c) : (f = g.slice(0, x).join(l), A = (D ? d(f) : f).length, B ? p = d(p).slice(A, k + .5 | 0).join("") : p = p.substr(A, k - A + .5 | 0)), et ? (E = C ? V : I, j = C ? I : V, M = E && x !== 0, H = j && x !== U, c = (M ? "<span class='" + E + "'>" : "") + f + (M ? "</span>" : "") + (H ? "<span class='" + j + "'>" : "") + l + p + (H ? "</span>" : "")) : c = f + l + p, i[a] = tt === "&nbsp;" && ~c.indexOf("  ") ? c.split("  ").join("&nbsp;&nbsp;") : c
        }
    };
_.emojiSafeSplit = d;
_.getText = N;
J() && v.registerPlugin(_);
o.registerPlugin(r, F, _);
class rt {
    constructor(e, t) {
        this.app = e, this.main = t, this.alphabet = "abcdefghijklmnopqrstuvwxyz", this.section = this.main.querySelector(".split"), this.items = [...this.section.querySelectorAll(".human_line")], this.charAnimationScramble = {
            scrambleText: {
                text: "{original}",
                chars: this.alphabet
            },
            duration: .3
        }, this.charAnimation = {
            opacity: 0,
            duration: .3
        }, this.init()
    }
    init() {
        this.masterTl = o.timeline({
            paused: !0,
            repeat: -1
        }), this.splits = [], this.shuffle = [...this.items.sort(() => Math.random() - .5)], this.shuffle.forEach((e, t) => {
            const i = e.querySelector(".font-mono"),
                a = new F(i, {
                    type: "lines, chars",
                    charsClass: "char"
                });
            this.splits.push(a);
            const g = e.getBoundingClientRect().height,
                l = e.getBoundingClientRect().width;
            e.style.setProperty("--height", g);
            const n = o.timeline();
            n.set(e, {
                yPercent: 300,
                opacity: 1
            }).set(e, {
                yPercent: 200
            }, ">0.25").set(e, {
                yPercent: 100
            }, ">0.25").set(e, {
                yPercent: 0
            }, ">0.25").to(e, {
                "--width": () => l,
                duration: .4
            }, "<").from(a.chars, { ...this.charAnimationScramble,
                stagger: .03
            }, "<").from(a.chars, { ...this.charAnimation,
                stagger: .03
            }, "<").from(a.chars, { ...this.charAnimationScramble,
                stagger: .01
            }, ">2").to(a.chars, { ...this.charAnimation,
                stagger: .01
            }, "<").fromTo(e, {
                "--scale": 1
            }, {
                "--scale": 0,
                duration: .5
            }, "<0.2");
            const s = n.duration(),
                h = 3,
                u = s * t - h * t;
            this.masterTl.add(n, u)
        }), r.create({
            trigger: this.items[0],
            start: "top 80%",
            onEnter: () => this.masterTl.play()
        }), r.create({
            trigger: this.items[0],
            start: "top bottom-=100",
            onEnter: () => this.masterTl.pause(0)
        })
    }
}
class dt {
    constructor(e, t, i) {
        this.lotties = new it(e, t, i), this.pills = new st(e, t, i), this.scroll = new at(e, t, i), this.text = new rt(e, t, i)
    }
}
export {
    dt as
    default
};