import {
    g as t
} from "./index-10963069.js";
import {
    i as o
} from "./isMobile-c4a888ef.js";
class h {
    constructor(i, s) {
        this.app = i, this.main = s, this.quickX = t.quickTo(this.main, "--xMouse", {
            duration: .4,
            ease: "power2"
        }), this.quickY = t.quickTo(this.main, "--yMouse", {
            duration: .4,
            ease: "power2"
        }), o() ? (s.style.setProperty("--xMouse", "0"), s.style.setProperty("--yMouse", "0")) : window.addEventListener("mousemove", e => this.move(e))
    }
    move(i) {
        const s = i.clientX / this.app.sizes.width - .5,
            e = i.clientY / this.app.sizes.height - .5;
        this.quickX(s * 100), this.quickY(e * 100)
    }
}
export {
    h as
    default
};