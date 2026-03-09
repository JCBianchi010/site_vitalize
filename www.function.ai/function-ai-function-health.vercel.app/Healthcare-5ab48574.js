import {
    g as a
} from "./index-10963069.js";
import {
    S as r
} from "./ScrollTrigger-852a7d6d.js";
import {
    S as h
} from "./SplitText-efafa2dd.js";
a.registerPlugin(r, h);
class m {
    constructor(e, t) {
        this.app = e, this.main = t, this.healthcare = this.main.querySelector(".healthcare"), this.content = this.healthcare.querySelector(".f-inherit"), this.init(), this.app.on("resize", () => this.resize())
    }
    init() {
        this.spans = this.content.querySelectorAll("span"), this.splits = [], this.masterTl = a.timeline({
            paused: !0,
            repeat: -1,
            repeatDelay: 1
        }), this.spans.forEach(e => {
            const t = new h(e, {
                type: "chars, words"
            });
            t.chars.forEach(i => {
                i.style.willChange = "opacity, transform"
            });
            const l = t.chars.filter(i => /[.,!?;—:]/.test(i.textContent)),
                s = a.timeline();
            s.fromTo(t.words, {
                opacity: .2
            }, {
                opacity: 1,
                stagger: .36,
                delay: .3
            }), l.length > 0 && s.to({}, {
                duration: 1
            }), s.to(t.chars, {
                opacity: .2,
                stagger: .01,
                duration: 1.2,
                delay: .4
            }, "-=50%"), this.masterTl.add(s, "-=30%"), this.splits.push(t)
        }), this.enter = r.create({
            trigger: this.content,
            start: "top 95%",
            animation: this.masterTl,
            onLeaveBack: () => this.masterTl.pause(0),
            onEnterBack: () => this.masterTl.play()
        })
    }
    resize() {
        this.splits.forEach(e => e.revert()), this.enter.kill(), this.leaveBack && this.leaveBack.kill(), this.masterTl.kill(), this.init()
    }
}
export {
    m as
    default
};