import {
    g as s
} from "./index-10963069.js";
import {
    E as i
} from "./app.js";
class c extends i {
    constructor() {
        super(), this.start = Date.now(), this.current = this.start, this.elapsed = 0, this.delta = 16, window.requestAnimationFrame(() => {
            this.tick(), s.ticker.add(() => this.tick())
        })
    }
    tick() {
        const t = Date.now();
        this.delta = t - this.current, this.current = t, this.elapsed = this.current - this.start, this.trigger("tick")
    }
}
export {
    c as
    default
};