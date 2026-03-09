import {
    g as s
} from "./index-10963069.js";
import {
    S as o
} from "./ScrollTrigger-852a7d6d.js";
s.registerPlugin(o);
class c {
    constructor() {
        const t = document.body;
        t.classList.add("at-top"), o.create({
            trigger: t,
            start: "300 top",
            onEnter: () => t.classList.remove("at-top"),
            onLeaveBack: () => t.classList.add("at-top")
        })
    }
}
export {
    c as
    default
};