import {
    g as n
} from "./index-10963069.js";
import {
    S as h
} from "./SplitText-efafa2dd.js";
n.registerPlugin(h);
class d {
    constructor(e, s, i) {
        this.app = e, this.main = s, this.loader = i, this.nav = document.querySelector(".nav"), this.center = this.nav.querySelector(".nav_center"), this.right = this.nav.querySelector(".nav_right"), this.parets = [this.center], this.right && this.parets.push(this.right), this.splits = [], this.parets.forEach(t => {
            t.addEventListener("mouseenter", () => {
                window.innerWidth > 991 && this.mouseEnter(t)
            }), t.addEventListener("mouseleave", () => this.mouseLeave(t))
        }), this.init(), this.app.on("resize", () => this.resize())
    }
    init() {
        this.parets.forEach(e => {
            this.createSplit(e), this.getInfoSize(e), e.querySelector(".nav_info-wrapper").addEventListener("click", () => {
                e.classList.contains("active") ? this.mouseLeave(e) : this.mouseEnter(e)
            })
        })
    }
    mouseEnter(e) {
        e.classList.add("active"), this.loader.playReverse()
    }
    mouseLeave(e) {
        e.classList.remove("active"), this.loader.playForward()
    }
    createSplit(e) {
        const s = e.querySelector(".nav_info-text").querySelector("p"),
            i = new h(s, {
                type: "words",
                wordsClass: "word"
            });
        i.words.forEach((t, r) => {
            const o = r * .01 + .2;
            t.style.setProperty("--delay", `${o}s`)
        }), this.splits.push(i)
    }
    getInfoSize(e) {
        const s = e.querySelector(".nav_info-container"),
            i = s.getBoundingClientRect().width,
            t = s.getBoundingClientRect().height,
            r = e.querySelector(".nav_info-wrapper"),
            o = r.getBoundingClientRect().width,
            a = r.getBoundingClientRect().height;
        e.style.setProperty("--container-width", `${i}px`), e.style.setProperty("--container-height", `${t}px`), e.style.setProperty("--wrapper-width", `${o}px`), e.style.setProperty("--wrapper-height", `${a}px`)
    }
    resize() {
        this.splits.forEach(e => e.revert()), this.parets.forEach(e => {
            e.classList.remove("active"), this.loader.playForward()
        }), this.init()
    }
}
export {
    d as
    default
};