import {
    g as i
} from "./index-10963069.js";
import {
    S as r
} from "./ScrollTrigger-852a7d6d.js";
import {
    S as h
} from "./SplitText-efafa2dd.js";
i.registerPlugin(r, h);
class p {
    constructor(t, e, s) {
        this.app = t, this.main = e, this.gl = s, this.world = this.gl.world, this.width = this.app.sizes.width, this.hero = this.main.querySelector(".hero"), this.heroEnter = this.hero.querySelector(".hero_enter"), this.heroLeave = this.hero.querySelector(".hero_leave"), this.humanDiv = this.main.querySelector(".human"), this.blurDiv = this.main.querySelector(".human_blur"), this.nav = document.querySelector(".nav"), this.navCenter = this.nav.querySelector(".nav_center"), this.leaveTitle = this.heroLeave.querySelector(".f-inherit"), this.titleRow = this.heroLeave.querySelector(".hero_title-row"), this.split = new h(this.leaveTitle, {
            type: "words, chars",
            charsClass: "char",
            wordsClass: "word"
        }), this.init(), this.app.on("resize", () => this.resize())
    }
    init() {
        i.delayedCall(.01, () => {
            this.isMobile = this.world.isMobile, this.text = this.world.text, this.human = this.world.human, this.blur = this.world.blur, this.firstPart(), this.secondPart()
        })
    }
    firstPart() {
        this.tlRevealEnterText = i.timeline({
            paused: !0
        }), this.tlRevealEnterTextScroll = r.create({
            trigger: this.heroEnter,
            start: "top top",
            end: "bottom bottom",
            scrub: !0,
            animation: this.tlRevealEnterText
        }), this.tlRevealEnterText.fromTo(this.heroEnter.querySelector(".hero_title"), {
            opacity: .06
        }, {
            opacity: 1
        }), this.isMobile || this.tlRevealEnterText.to(this.text.material.uniforms.uOpacity, {
            value: 1
        }, 0), this.tlHideEnterText = i.timeline({
            paused: !0
        }), this.tlHideEnterTextScroll = r.create({
            trigger: this.heroEnter,
            start: "bottom bottom",
            endTrigger: this.heroLeave,
            end: "top top",
            animation: this.tlHideEnterText,
            scrub: !0
        }), this.tlHideEnterText.to(this.humanDiv, {
            "--y": this.width > 991 ? "10vh" : "15vh",
            "--opacity": .1,
            ease: "none",
            onUpdate: () => {
                this.isMobile || this.human.updateGeometryOnTl()
            }
        }, "<").to(this.blurDiv, {
            "--y": 5,
            ease: "none",
            onUpdate: () => this.blur.updateGeometryOnTl()
        }, "<"), this.isMobile || this.tlHideEnterText.to(this.text.material.uniforms.uFullAlpha, {
            value: 0,
            duration: .3
        }, 0).to(this.human.material.uniforms.uDarkenMulti, {
            value: .08
        }, "<")
    }
    secondPart() {
        this.tlRevealLeaveText = i.timeline({
            paused: !0
        }), this.tlRevealLeaveTextScroll = r.create({
            trigger: this.heroLeave,
            start: "top top+=10%",
            end: "top top-=100%",
            scrub: !0,
            animation: this.tlRevealLeaveText
        }), this.firstChars = this.split.words[0].querySelectorAll(".char"), this.otherChars = this.split.chars.filter((t, e) => e >= this.firstChars.length), this.tlRevealLeaveText.fromTo(this.firstChars, {
            opacity: 0
        }, {
            opacity: 1,
            stagger: 0
        }).fromTo(this.otherChars, {
            opacity: 0
        }, {
            opacity: 1,
            stagger: {
                amount: .4
            }
        }, "<80%").fromTo(this.titleRow, {
            opacity: 0
        }, {
            opacity: 1
        }, "<40%"), this.tlHideLeaveText = i.timeline({
            paused: !0,
            defaults: {
                ease: "none"
            }
        }), this.tlHideLeaveTextScroll = r.create({
            trigger: this.heroLeave,
            start: "top top-=125%",
            end: "bottom bottom-=50%",
            scrub: !0,
            animation: this.tlHideLeaveText
        }), this.tlHideLeaveText.to(this.blurDiv, {
            "--scale": 3,
            onUpdate: () => this.blur.updateGeometryOnTl()
        }, "<").to(this.blurDiv, {
            "--y": 60
        }, "<").fromTo(this.blur.material.uniforms.uMixValue, {
            value: 0
        }, {
            value: 1,
            duration: .2
        }, "<").fromTo(this.blur.material.uniforms.uAlpha, {
            value: .15
        }, {
            value: 1,
            duration: .3
        }, "<").fromTo(this.blur.material.uniforms.uDistPow, {
            value: 1
        }, {
            value: -.5,
            duration: .2
        }, "<").to(this.blur.material.uniforms.uMixValue, {
            value: 0,
            duration: .2
        }, .3).fromTo(this.blur.material.uniforms.uCompleteAlpha, {
            value: 0
        }, {
            value: 1,
            duration: .2
        }, "<.1").to(this.humanDiv, {
            "--y": this.width > 991 ? "20vh" : "27vh",
            "--width": 30,
            "--opacity": 1,
            onUpdate: () => {
                this.isMobile || this.human.updateGeometryOnTl()
            }
        }, 0).to([this.leaveTitle, this.titleRow], {
            opacity: 0,
            y: -25,
            stagger: .05,
            duration: .2
        }, .1).to(this.navCenter, {
            "--opacity": 0,
            pointerEvents: "none",
            duration: .25
        }, .15), this.isMobile || this.tlHideLeaveText.to(this.human.material.uniforms.uDarkenMulti, {
            value: 1
        }, 0)
    }
    resize() {
        this.tlRevealEnterText.kill(), this.tlRevealEnterTextScroll.kill(), this.tlHideEnterText.kill(), this.tlHideEnterTextScroll.kill(), this.tlRevealLeaveText.kill(), this.tlRevealLeaveTextScroll.kill(), this.tlHideLeaveText.kill(), this.tlHideLeaveTextScroll.kill(), this.init()
    }
}
i.registerPlugin(r);
class c {
    constructor(t, e) {
        this.app = t, this.main = e, this.section = this.main.querySelector(".hero_leave"), this.wrapper = this.main.querySelector(".hero_items-wrapper"), this.list = this.main.querySelector(".hero_items-list"), this.items = this.main.querySelectorAll(".hero_item"), this.init(), this.app.on("resize", () => this.resize())
    }
    init() {
        this.initWidth = this.items[0].getBoundingClientRect().width, this.wrapper.style.setProperty("--wrapper-width", `${this.initWidth}px`), this.wrapper.style.setProperty("--width", `${this.initWidth}px`), this.tl = i.timeline({
            defaults: {
                duration: .8,
                ease: "power2.out"
            },
            repeat: -1,
            paused: !0
        }), this.items.forEach((t, e) => {
            const l = e === this.items.length - 1,
                a = i.timeline({
                    onStart: () => this.updateWidth(t)
                });
            a.fromTo(t, {
                yPercent: 10,
                opacity: 0
            }, {
                yPercent: 0,
                opacity: 1
            }, .3);
            const n = l ? .3 + .8 : .3 + .8 + .3;
            a.to(t, {
                yPercent: -10,
                opacity: 0
            }, .8, n);
            const u = 1 * .8 + .3,
                d = e * u - (l ? .3 : 0);
            this.tl.add(a, d)
        }), r.create({
            trigger: this.section,
            start: "top bottom",
            end: "bottom top",
            onEnter: () => this.tl.play(),
            onEnterBack: () => this.tl.play(),
            onLeave: () => this.tl.pause(),
            onLeaveBack: () => this.tl.pause()
        })
    }
    updateWidth(t) {
        const e = t.getBoundingClientRect().width;
        this.wrapper.style.setProperty("--width", `${e}px`)
    }
    resize() {
        this.initWidth = this.items[0].getBoundingClientRect().width, this.wrapper.style.setProperty("--wrapper-width", `${this.initWidth}px`)
    }
}
class w {
    constructor(t, e, s) {
        this.scroll = new p(t, e, s), this.items = new c(t, e, s)
    }
}
export {
    w as
    default
};