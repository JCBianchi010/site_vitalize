import {
    E as o
} from "./app.js";
class s extends o {
    constructor() {
        super(), this.width = window.innerWidth, this.height = window.innerHeight, this.pixelRatio = Math.min(window.devicePixelRatio, 2), this.width < 991 && (this.height = window.outerHeight);
        let e = window.innerWidth;
        const n = () => {
            let i = window.innerWidth;
            e !== i && this.trigger("resize"), this.width = window.innerWidth, this.height = window.innerHeight, this.width < 991 && (this.height = window.outerHeight), this.pixelRatio = Math.min(window.devicePixelRatio, 2), this.trigger("resize3d"), e = window.innerWidth
        };

        function h(i) {
            let t;
            return function(d) {
                t && clearTimeout(t), t = setTimeout(i, 300, d)
            }
        }
        window.addEventListener("resize", h(function(i) {
            n()
        }))
    }
}
export {
    s as
    default
};