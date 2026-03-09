import {
    g as o
} from "./index-10963069.js";
import {
    S as a
} from "./ScrollTrigger-852a7d6d.js";
o.registerPlugin(a);
class u {
    constructor(e, t) {
        this.app = e, this.main = t, this.scroll = this.app.scroll.lenis, this.section = this.main.querySelector(".us-container"), this.marqueeWrappers = this.section.querySelectorAll(".us-row_wrapper"), this.marquees(), this.scrollAnimation(), this.app.on("tick", () => this.update()), this.app.on("resize", () => this.resize())
    }
    scrollAnimation() {
        this.tl = o.timeline(), this.tlScroll = a.create({
            trigger: this.section,
            start: "top bottom",
            end: "top 10%",
            scrub: !0,
            animation: this.tl
        }), this.tl.fromTo(this.marqueeWrappers[0], {
            yPercent: -50
        }, {
            yPercent: 0
        }).fromTo(this.marqueeWrappers[1], {
            yPercent: 75
        }, {
            yPercent: 0
        }, "<")
    }
    marquees() {
        this.lastPos = window.scrollY, this.mouse = {
            x: 0,
            y: 0
        }, this.lastTimestamp = performance.now(), this.items = [...this.marqueeWrappers[0].querySelectorAll(".us_item")], this.shaffeldItems = [...this.items.sort(() => Math.random() - .5)], this.shaffeldItems.forEach(e => {
            const t = e.cloneNode(!0);
            this.marqueeWrappers[1].querySelector(".us-row").appendChild(t)
        }), this.marqueeWrappers.forEach(e => {
            const s = e.querySelector(".us-row").cloneNode(!0);
            e.appendChild(s)
        }), window.addEventListener("mousemove", e => {
            this.mouse.x = e.clientX, this.mouse.y = e.clientY
        }), this.velocity = {
            value: 0
        }, this.quick = o.quickTo(this.velocity, "value", {
            duration: .4,
            ease: "power2.out"
        }), this.marqueeTls = [], this.marqueeWrappers.forEach((e, t) => {
            const s = t % 2 === 0 ? 1 : -1;
            let i = 0;
            const l = e.querySelectorAll(".us-row"),
                r = o.timeline({
                    repeat: -1,
                    defaults: {
                        ease: "none"
                    },
                    paused: !0
                });
            this.marqueeTls.push(r), r.to(l, {
                xPercent: -100 * s,
                duration: 40 + 10 * t,
                force3D: !0
            }), this.app.on("tick", () => {
                r.isActive() != !1 && (this.velocity.value > 1 || this.velocity.value < -1 && r.isActive() ? i = o.utils.clamp(-10, 10, this.velocity.value) : i = 1, r.timeScale(i))
            })
        }), a.create({
            trigger: this.section,
            start: "top bottom",
            end: "bottom top",
            onEnter: () => this.marqueeTls.forEach(e => e.play()),
            onLeave: () => this.marqueeTls.forEach(e => e.pause()),
            onEnterBack: () => this.marqueeTls.forEach(e => e.play()),
            onLeaveBack: () => this.marqueeTls.forEach(e => e.pause())
        })
    }
    update() {
        const e = this.mouse.x,
            t = performance.now(),
            s = e - this.lastPos,
            i = t - this.lastTimestamp;
        i > 0 && this.quick(s / i), this.lastPos = e, this.lastTimestamp = t
    }
    resize() {}
}
export {
    u as
    default
};