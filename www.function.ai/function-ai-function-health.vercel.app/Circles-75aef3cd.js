import {
    g as l
} from "./index-10963069.js";
import {
    S as n
} from "./ScrollTrigger-852a7d6d.js";
import {
    S as h
} from "./SplitText-efafa2dd.js";
import {
    a as p
} from "./Loader-314b4f73.js";
l.registerPlugin(n, h);
class y {
    constructor(t, e) {
        this.app = t, this.main = e, this.link = "https://cdn.prod.website-files.com/67201316e453580db6424752/6738d453c8e327ef3cdd51c0_Circles.json", this.section = this.main.querySelector(".integration"), this.lottieParent = this.section.querySelector(".integration_circles"), this.currentIndex = null, this.load(), this.app.on("resize", () => this.resize())
    }
    load() {
        this.tl = l.timeline({
            paused: !0
        }), this.playhead = {
            frame: 0
        }, this.animation = p.loadAnimation({
            container: this.lottieParent,
            renderer: "svg",
            loop: !1,
            autoplay: !1,
            path: this.link
        }), this.animation.addEventListener("DOMLoaded", () => this.init(), this.createGui())
    }
    init() {
        this.list = this.section.querySelector(".integration_content"), this.items = this.section.querySelectorAll(".integration_item"), this.triggers = this.section.querySelectorAll(".integration_trigger"), this.splits = [], this.tlsTrigger = [], this.tlsScrollTrigger = [], this.segmens = [{
            start: 0,
            end: 75
        }, {
            start: 123,
            end: 191
        }, {
            start: 254,
            end: 322
        }], this.scrollBack = n.create({
            trigger: this.section,
            start: "top center",
            onLeaveBack: () => {
                this.items.forEach(t => t.classList.remove("active")), this.currentIndex = null
            }
        }), this.triggers.forEach((t, e) => {
            const i = l.timeline({
                    paused: !0,
                    defaults: {
                        ease: "none"
                    }
                }),
                s = n.create({
                    trigger: t,
                    start: "top center",
                    end: "bottom center",
                    scrub: !0,
                    onUpdate: r => this.update(r, e),
                    animation: i
                });
            i.fromTo(this.playhead, {
                frame: this.segmens[e].start
            }, {
                frame: this.segmens[e].end,
                immediateRender: !1,
                onUpdate: () => this.animation.goToAndStop(this.playhead.frame, !0)
            }), this.tlsTrigger.push(i), this.tlsScrollTrigger.push(s)
        }), this.items.forEach((t, e) => {
            const i = t.querySelector("h3"),
                s = t.querySelector(".description"),
                r = new h(i, {
                    type: "lines",
                    linesClass: "title_line"
                }),
                c = new h(s, {
                    type: "lines",
                    linesClass: "descr_line"
                });
            r.lines.forEach((a, o) => a.style.setProperty("--delay", o * .1)), c.lines.forEach((a, o) => a.style.setProperty("--delay", o * .1)), this.splits.push(r), this.splits.push(c)
        })
    }
    update(t, e) {
        let i = e;
        const s = t.progress;
        s >= .5 && s <= 1 ? i = e : e !== 0 && (i = e - 1), this.currentIndex != i && (this.items.forEach(r => r.classList.remove("active")), this.items[i].classList.add("active"), this.updateListHeight(this.items[i]), this.currentIndex = i)
    }
    createGui() {
        this.app.debug.active && (this.gui = this.app.debug.gui, this.folder = this.gui.addFolder("Lottie").close(), this.folder.add(this.playhead, "frame").step(1).min(0).max(this.animation.totalFrames - 1).name("Frame").onChange(() => this.animation.goToAndStop(this.playhead.frame, !0)))
    }
    updateListHeight(t) {
        const e = t.offsetHeight;
        this.list.style.setProperty("--height", e)
    }
    resize() {
        this.splits.forEach(t => t.revert()), this.tlsTrigger.forEach(t => t.kill()), this.tlsScrollTrigger.forEach(t => t.kill()), this.scrollBack.kill(), this.init()
    }
}
export {
    y as
    default
};