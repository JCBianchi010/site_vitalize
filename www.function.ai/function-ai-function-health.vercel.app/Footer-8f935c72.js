import {
    g as t
} from "./index-10963069.js";
import {
    S as i
} from "./SplitText-efafa2dd.js";
import {
    S as s
} from "./ScrollTrigger-852a7d6d.js";
t.registerPlugin(i, s);
class a {
    constructor(e, o) {
        this.app = e, this.main = o, this.footer = this.main.querySelector(".footer"), this.btnParent = this.footer.querySelector(".footer_btn"), this.btn = this.footer.querySelector(".btn"), this.btnText = this.btn.querySelector(".btn_text"), this.btnBg = this.btn.querySelector(".btn_bg"), this.tlOptions = {
            duration: .8,
            ease: "power3.out"
        }, this.init(), this.app.on("resize", () => this.resize())
    }
    init() {
        this.split = new i(this.btnText.querySelector(".f-19"), {
            type: "chars, lines"
        }), this.height = this.btn.getBoundingClientRect().height, this.width = this.btn.getBoundingClientRect().width, this.btnParent.style.setProperty("--height", `${this.height}px`), this.tlReveal = t.timeline({
            paused: !0,
            onComplete: () => {
                this.btn.classList.add("allow-hover"), this.hovered && t.to(this.tlHover, {
                    progress: .5,
                    ...this.tlOptions
                })
            }
        }), this.tlHover = t.timeline({
            paused: !0
        }), t.set(this.btn, {
            width: this.height
        }), this.tlReveal.fromTo(this.btnBg, {
            scale: 0
        }, {
            scale: 1,
            duration: .8,
            ease: "back.out(2)"
        }).to(this.btn, {
            width: this.width,
            ...this.tlOptions
        }, ">").fromTo(this.split.chars, {
            opacity: 0
        }, {
            opacity: 1,
            stagger: .02,
            ...this.tlOptions
        }, "<"), this.setHover(), s.create({
            trigger: this.btnParent,
            start: "top 95%",
            onEnter: () => this.tlReveal.play()
        }), s.create({
            trigger: this.btnParent,
            start: "top bottom",
            onLeaveBack: () => {
                this.btn.classList.remove("allow-hover"), this.tlReveal.pause(0)
            }
        }), this.tlHover.to(this.btn, {
            "--hover": .75
        }).to(this.btn, {
            "--hover": 1.5,
            onComplete: () => this.setHover()
        }), this.btn.addEventListener("mouseenter", () => {
            this.hovered = !0, this.btn.classList.contains("allow-hover") && t.to(this.tlHover, {
                progress: .5,
                ...this.tlOptions
            })
        }), this.btn.addEventListener("mouseleave", () => {
            this.hovered = !1, this.btn.classList.contains("allow-hover") && t.to(this.tlHover, {
                progress: 1,
                ...this.tlOptions,
                onComplete: () => this.tlHover.pause(0)
            })
        }), this.btn.addEventListener("click", e => {
            e.preventDefault(), t.to(this.btn, {
                scale: .9,
                duration: .6,
                ease: "back.out(2)",
                onComplete: () => {
                    window.location.href = this.btn.href
                }
            })
        })
    }
    setHover() {
        t.set(this.btn, {
            "--hover": 0
        })
    }
    resize() {}
}
export {
    a as
    default
};