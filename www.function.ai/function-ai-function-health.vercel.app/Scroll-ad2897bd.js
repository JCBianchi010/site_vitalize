import {
    g as q
} from "./index-10963069.js";
import {
    S as et
} from "./ScrollTrigger-852a7d6d.js";
import {
    S as wt
} from "./SplitText-efafa2dd.js";
import {
    g as V
} from "./Loader-314b4f73.js";
import {
    i as I
} from "./isMobile-c4a888ef.js";
/*!
 * paths 3.11.4
 * https://greensock.com
 *
 * Copyright 2008-2022, GreenSock. All rights reserved.
 * Subject to the terms at https://greensock.com/standard-license or for
 * Club GreenSock members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */
var zt = /[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/ig,
    Ot = /(?:(-)?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/ig,
    It = /[\+\-]?\d*\.?\d+e[\+\-]?\d+/ig,
    jt = /(^[#\.][a-z]|[a-y][a-z])/i,
    Dt = Math.PI / 180,
    Vt = 180 / Math.PI,
    J = Math.sin,
    K = Math.cos,
    E = Math.abs,
    O = Math.sqrt,
    Wt = Math.atan2,
    lt = 1e8,
    dt = function(t) {
        return typeof t == "string"
    },
    Lt = function(t) {
        return typeof t == "number"
    },
    Gt = function(t) {
        return typeof t > "u"
    },
    $t = {},
    Ht = {},
    it = 1e5,
    Pt = function(t) {
        return Math.round((t + lt) % 1 * it) / it || (t < 0 ? 0 : 1)
    },
    S = function(t) {
        return Math.round(t * it) / it || 0
    },
    mt = function(t) {
        return Math.round(t * 1e10) / 1e10 || 0
    },
    yt = function(t, e, n, i) {
        var o = t[e],
            r = i === 1 ? 6 : ht(o, n, i);
        if (r && r + n + 2 < o.length) return t.splice(e, 0, o.slice(0, n + r + 2)), o.splice(0, n + r), 1
    },
    At = function(t, e, n) {
        var i = t.length,
            o = ~~(n * i);
        if (t[o] > e) {
            for (; --o && t[o] > e;);
            o < 0 && (o = 0)
        } else
            for (; t[++o] < e && o < i;);
        return o < i ? o : i - 1
    },
    Ut = function(t, e) {
        var n = t.length;
        for (e || t.reverse(); n--;) t[n].reversed || Qt(t[n])
    },
    _t = function(t, e) {
        return e.totalLength = t.totalLength, t.samples ? (e.samples = t.samples.slice(0), e.lookup = t.lookup.slice(0), e.minLength = t.minLength, e.resolution = t.resolution) : t.totalPoints && (e.totalPoints = t.totalPoints), e
    },
    Ft = function(t, e) {
        var n = t.length,
            i = t[n - 1] || [],
            o = i.length;
        n && e[0] === i[o - 2] && e[1] === i[o - 1] && (e = i.concat(e.slice(2)), n--), t[n] = e
    };

function tt(s) {
    s = dt(s) && jt.test(s) && document.querySelector(s) || s;
    var t = s.getAttribute ? s : 0,
        e;
    return t && (s = s.getAttribute("d")) ? (t._gsPath || (t._gsPath = {}), e = t._gsPath[s], e && !e._dirty ? e : t._gsPath[s] = nt(s)) : s ? dt(s) ? nt(s) : Lt(s[0]) ? [s] : s : console.warn("Expecting a <path> element or an SVG path data string")
}

function Zt(s) {
    for (var t = [], e = 0; e < s.length; e++) t[e] = _t(s[e], s[e].slice(0));
    return _t(s, t)
}

function Qt(s) {
    var t = 0,
        e;
    for (s.reverse(); t < s.length; t += 2) e = s[t], s[t] = s[t + 1], s[t + 1] = e;
    s.reversed = !s.reversed
}
var Jt = function(t, e) {
        var n = document.createElementNS("http://www.w3.org/2000/svg", "path"),
            i = [].slice.call(t.attributes),
            o = i.length,
            r;
        for (e = "," + e + ","; --o > -1;) r = i[o].nodeName.toLowerCase(), e.indexOf("," + r + ",") < 0 && n.setAttributeNS(null, r, i[o].nodeValue);
        return n
    },
    Kt = {
        rect: "rx,ry,x,y,width,height",
        circle: "r,cx,cy",
        ellipse: "rx,ry,cx,cy",
        line: "x1,x2,y1,y2"
    },
    te = function(t, e) {
        for (var n = e ? e.split(",") : [], i = {}, o = n.length; --o > -1;) i[n[o]] = +t.getAttribute(n[o]) || 0;
        return i
    };

function ee(s, t) {
    var e = s.tagName.toLowerCase(),
        n = .552284749831,
        i, o, r, a, c, h, u, l, f, g, d, p, m, y, v, _, M, w, x, L, P, b;
    return e === "path" || !s.getBBox ? s : (h = Jt(s, "x,y,width,height,cx,cy,rx,ry,r,x1,x2,y1,y2,points"), b = te(s, Kt[e]), e === "rect" ? (a = b.rx, c = b.ry || a, o = b.x, r = b.y, g = b.width - a * 2, d = b.height - c * 2, a || c ? (p = o + a * (1 - n), m = o + a, y = m + g, v = y + a * n, _ = y + a, M = r + c * (1 - n), w = r + c, x = w + d, L = x + c * n, P = x + c, i = "M" + _ + "," + w + " V" + x + " C" + [_, L, v, P, y, P, y - (y - m) / 3, P, m + (y - m) / 3, P, m, P, p, P, o, L, o, x, o, x - (x - w) / 3, o, w + (x - w) / 3, o, w, o, M, p, r, m, r, m + (y - m) / 3, r, y - (y - m) / 3, r, y, r, v, r, _, M, _, w].join(",") + "z") : i = "M" + (o + g) + "," + r + " v" + d + " h" + -g + " v" + -d + " h" + g + "z") : e === "circle" || e === "ellipse" ? (e === "circle" ? (a = c = b.r, l = a * n) : (a = b.rx, c = b.ry, l = c * n), o = b.cx, r = b.cy, u = a * n, i = "M" + (o + a) + "," + r + " C" + [o + a, r + l, o + u, r + c, o, r + c, o - u, r + c, o - a, r + l, o - a, r, o - a, r - l, o - u, r - c, o, r - c, o + u, r - c, o + a, r - l, o + a, r].join(",") + "z") : e === "line" ? i = "M" + b.x1 + "," + b.y1 + " L" + b.x2 + "," + b.y2 : (e === "polyline" || e === "polygon") && (f = (s.getAttribute("points") + "").match(Ot) || [], o = f.shift(), r = f.shift(), i = "M" + o + "," + r + " L" + f.join(","), e === "polygon" && (i += "," + o + "," + r + "z")), h.setAttribute("d", Tt(h._gsRawPath = nt(i))), t && s.parentNode && (s.parentNode.insertBefore(h, s), s.parentNode.removeChild(s)), h)
}

function Rt(s, t, e) {
    var n = s[t],
        i = s[t + 2],
        o = s[t + 4],
        r;
    return n += (i - n) * e, i += (o - i) * e, n += (i - n) * e, r = i + (o + (s[t + 6] - o) * e - i) * e - n, n = s[t + 1], i = s[t + 3], o = s[t + 5], n += (i - n) * e, i += (o - i) * e, n += (i - n) * e, S(Wt(i + (o + (s[t + 7] - o) * e - i) * e - n, r) * Vt)
}

function Ct(s, t, e) {
    e = Gt(e) ? 1 : mt(e) || 0, t = mt(t) || 0;
    var n = Math.max(0, ~~(E(e - t) - 1e-8)),
        i = Zt(s);
    if (t > e && (t = 1 - t, e = 1 - e, Ut(i), i.totalLength = 0), t < 0 || e < 0) {
        var o = Math.abs(~~Math.min(t, e)) + 1;
        t += o, e += o
    }
    i.totalLength || W(i);
    var r = e > 1,
        a = vt(i, t, $t, !0),
        c = vt(i, e, Ht),
        h = c.segment,
        u = a.segment,
        l = c.segIndex,
        f = a.segIndex,
        g = c.i,
        d = a.i,
        p = f === l,
        m = g === d && p,
        y, v, _, M, w, x, L, P;
    if (r || n) {
        for (y = l < f || p && g < d || m && c.t < a.t, yt(i, f, d, a.t) && (f++, y || (l++, m ? (c.t = (c.t - a.t) / (1 - a.t), g = 0) : p && (g -= d))), Math.abs(1 - (e - t)) < 1e-5 ? l = f - 1 : !c.t && l ? l-- : yt(i, l, g, c.t) && y && f++, a.t === 1 && (f = (f + 1) % i.length), w = [], x = i.length, L = 1 + x * n, P = f, L += (x - f + l) % x, M = 0; M < L; M++) Ft(w, i[P++ % x]);
        i = w
    } else if (_ = c.t === 1 ? 6 : ht(h, g, c.t), t !== e)
        for (v = ht(u, d, m ? a.t / c.t : a.t), p && (_ += v), h.splice(g + _ + 2), (v || d) && u.splice(0, d + v), M = i.length; M--;)(M < f || M > l) && i.splice(M, 1);
    else h.angle = Rt(h, g + _, 0), g += _, a = h[g], c = h[g + 1], h.length = h.totalLength = 0, h.totalPoints = i.totalPoints = 8, h.push(a, c, a, c, a, c, a, c);
    return i.totalLength = 0, i
}

function ie(s, t, e) {
    t = t || 0, s.samples || (s.samples = [], s.lookup = []);
    var n = ~~s.resolution || 12,
        i = 1 / n,
        o = e ? t + e * 6 + 1 : s.length,
        r = s[t],
        a = s[t + 1],
        c = t ? t / 6 * n : 0,
        h = s.samples,
        u = s.lookup,
        l = (t ? s.minLength : lt) || lt,
        f = h[c + e * n - 1],
        g = t ? h[c - 1] : 0,
        d, p, m, y, v, _, M, w, x, L, P, b, A, R, B, T, G;
    for (h.length = u.length = 0, p = t + 2; p < o; p += 6) {
        if (m = s[p + 4] - r, y = s[p + 2] - r, v = s[p] - r, w = s[p + 5] - a, x = s[p + 3] - a, L = s[p + 1] - a, _ = M = P = b = 0, E(m) < .01 && E(w) < .01 && E(v) + E(L) < .01) s.length > 8 && (s.splice(p, 6), p -= 6, o -= 6);
        else
            for (d = 1; d <= n; d++) R = i * d, A = 1 - R, _ = M - (M = (R * R * m + 3 * A * (R * y + A * v)) * R), P = b - (b = (R * R * w + 3 * A * (R * x + A * L)) * R), T = O(P * P + _ * _), T < l && (l = T), g += T, h[c++] = g;
        r += m, a += w
    }
    if (f)
        for (f -= g; c < h.length; c++) h[c] += f;
    if (h.length && l) {
        if (s.totalLength = G = h[h.length - 1] || 0, s.minLength = l, G / l < 9999)
            for (T = B = 0, d = 0; d < G; d += l) u[T++] = h[B] < d ? ++B : B
    } else s.totalLength = h[0] = 0;
    return t ? g - h[t / 2 - 1] : g
}

function W(s, t) {
    var e, n, i;
    for (i = e = n = 0; i < s.length; i++) s[i].resolution = ~~t || 12, n += s[i].length, e += ie(s[i]);
    return s.totalPoints = n, s.totalLength = e, s
}

function ht(s, t, e) {
    if (e <= 0 || e >= 1) return 0;
    var n = s[t],
        i = s[t + 1],
        o = s[t + 2],
        r = s[t + 3],
        a = s[t + 4],
        c = s[t + 5],
        h = s[t + 6],
        u = s[t + 7],
        l = n + (o - n) * e,
        f = o + (a - o) * e,
        g = i + (r - i) * e,
        d = r + (c - r) * e,
        p = l + (f - l) * e,
        m = g + (d - g) * e,
        y = a + (h - a) * e,
        v = c + (u - c) * e;
    return f += (y - f) * e, d += (v - d) * e, s.splice(t + 2, 4, S(l), S(g), S(p), S(m), S(p + (f - p) * e), S(m + (d - m) * e), S(f), S(d), S(y), S(v)), s.samples && s.samples.splice(t / 6 * s.resolution | 0, 0, 0, 0, 0, 0, 0, 0), 6
}

function vt(s, t, e, n) {
    e = e || {}, s.totalLength || W(s), (t < 0 || t > 1) && (t = Pt(t));
    var i = 0,
        o = s[0],
        r, a, c, h, u, l, f;
    if (!t) f = l = i = 0, o = s[0];
    else if (t === 1) f = 1, i = s.length - 1, o = s[i], l = o.length - 8;
    else {
        if (s.length > 1) {
            for (c = s.totalLength * t, u = l = 0;
                (u += s[l++].totalLength) < c;) i = l;
            o = s[i], h = u - o.totalLength, t = (c - h) / (u - h) || 0
        }
        r = o.samples, a = o.resolution, c = o.totalLength * t, l = o.lookup.length ? o.lookup[~~(c / o.minLength)] || 0 : At(r, c, t), h = l ? r[l - 1] : 0, u = r[l], u < c && (h = u, u = r[++l]), f = 1 / a * ((c - h) / (u - h) + l % a), l = ~~(l / a) * 6, n && f === 1 && (l + 6 < o.length ? (l += 6, f = 0) : i + 1 < s.length && (l = f = 0, o = s[++i]))
    }
    return e.t = f, e.i = l, e.path = s, e.segment = o, e.segIndex = i, e
}

function xt(s, t, e, n) {
    var i = s[0],
        o = n || {},
        r, a, c, h, u, l, f, g, d;
    if ((t < 0 || t > 1) && (t = Pt(t)), s.length > 1) {
        for (c = s.totalLength * t, u = l = 0;
            (u += s[l++].totalLength) < c;) i = s[l];
        h = u - i.totalLength, t = (c - h) / (u - h) || 0
    }
    return r = i.samples, a = i.resolution, c = i.totalLength * t, l = i.lookup.length ? i.lookup[t < 1 ? ~~(c / i.minLength) : i.lookup.length - 1] || 0 : At(r, c, t), h = l ? r[l - 1] : 0, u = r[l], u < c && (h = u, u = r[++l]), f = 1 / a * ((c - h) / (u - h) + l % a) || 0, d = 1 - f, l = ~~(l / a) * 6, g = i[l], o.x = S((f * f * (i[l + 6] - g) + 3 * d * (f * (i[l + 4] - g) + d * (i[l + 2] - g))) * f + g), o.y = S((f * f * (i[l + 7] - (g = i[l + 1])) + 3 * d * (f * (i[l + 5] - g) + d * (i[l + 3] - g))) * f + g), e && (o.angle = i.totalLength ? Rt(i, l, f >= 1 ? 1 - 1e-9 : f || 1e-9) : i.angle || 0), o
}

function H(s, t, e, n, i, o, r) {
    for (var a = s.length, c, h, u, l, f; --a > -1;)
        for (c = s[a], h = c.length, u = 0; u < h; u += 2) l = c[u], f = c[u + 1], c[u] = l * t + f * n + o, c[u + 1] = l * e + f * i + r;
    return s._dirty = 1, s
}

function ne(s, t, e, n, i, o, r, a, c) {
    if (!(s === a && t === c)) {
        e = E(e), n = E(n);
        var h = i % 360 * Dt,
            u = K(h),
            l = J(h),
            f = Math.PI,
            g = f * 2,
            d = (s - a) / 2,
            p = (t - c) / 2,
            m = u * d + l * p,
            y = -l * d + u * p,
            v = m * m,
            _ = y * y,
            M = v / (e * e) + _ / (n * n);
        M > 1 && (e = O(M) * e, n = O(M) * n);
        var w = e * e,
            x = n * n,
            L = (w * x - w * _ - x * v) / (w * _ + x * v);
        L < 0 && (L = 0);
        var P = (o === r ? -1 : 1) * O(L),
            b = P * (e * y / n),
            A = P * -(n * m / e),
            R = (s + a) / 2,
            B = (t + c) / 2,
            T = R + (u * b - l * A),
            G = B + (l * b + u * A),
            N = (m - b) / e,
            X = (y - A) / n,
            U = (-m - b) / e,
            F = (-y - A) / n,
            ft = N * N + X * X,
            pt = (X < 0 ? -1 : 1) * Math.acos(N / O(ft)),
            Y = (N * F - X * U < 0 ? -1 : 1) * Math.acos((N * U + X * F) / O(ft * (U * U + F * F)));
        isNaN(Y) && (Y = f), !r && Y > 0 ? Y -= g : r && Y < 0 && (Y += g), pt %= g, Y %= g;
        var gt = Math.ceil(E(Y) / (g / 4)),
            z = [],
            Z = Y / gt,
            Q = 4 / 3 * J(Z / 2) / (1 + K(Z / 2)),
            Bt = u * e,
            Nt = l * e,
            Xt = l * -n,
            Yt = u * n,
            C;
        for (C = 0; C < gt; C++) i = pt + C * Z, m = K(i), y = J(i), N = K(i += Z), X = J(i), z.push(m - Q * y, y + Q * m, N + Q * X, X - Q * N, N, X);
        for (C = 0; C < z.length; C += 2) m = z[C], y = z[C + 1], z[C] = m * Bt + y * Xt + T, z[C + 1] = m * Nt + y * Yt + G;
        return z[C - 2] = a, z[C - 1] = c, z
    }
}

function nt(s) {
    var t = (s + "").replace(It, function(b) {
            var A = +b;
            return A < 1e-4 && A > -1e-4 ? 0 : A
        }).match(zt) || [],
        e = [],
        n = 0,
        i = 0,
        o = 2 / 3,
        r = t.length,
        a = 0,
        c = "ERROR: malformed path: " + s,
        h, u, l, f, g, d, p, m, y, v, _, M, w, x, L, P = function(A, R, B, T) {
            v = (B - A) / 3, _ = (T - R) / 3, p.push(A + v, R + _, B - v, T - _, B, T)
        };
    if (!s || !isNaN(t[0]) || isNaN(t[1])) return console.log(c), e;
    for (h = 0; h < r; h++)
        if (w = g, isNaN(t[h]) ? (g = t[h].toUpperCase(), d = g !== t[h]) : h--, l = +t[h + 1], f = +t[h + 2], d && (l += n, f += i), h || (m = l, y = f), g === "M") p && (p.length < 8 ? e.length -= 1 : a += p.length), n = m = l, i = y = f, p = [l, f], e.push(p), h += 2, g = "L";
        else if (g === "C") p || (p = [0, 0]), d || (n = i = 0), p.push(l, f, n + t[h + 3] * 1, i + t[h + 4] * 1, n += t[h + 5] * 1, i += t[h + 6] * 1), h += 6;
    else if (g === "S") v = n, _ = i, (w === "C" || w === "S") && (v += n - p[p.length - 4], _ += i - p[p.length - 3]), d || (n = i = 0), p.push(v, _, l, f, n += t[h + 3] * 1, i += t[h + 4] * 1), h += 4;
    else if (g === "Q") v = n + (l - n) * o, _ = i + (f - i) * o, d || (n = i = 0), n += t[h + 3] * 1, i += t[h + 4] * 1, p.push(v, _, n + (l - n) * o, i + (f - i) * o, n, i), h += 4;
    else if (g === "T") v = n - p[p.length - 4], _ = i - p[p.length - 3], p.push(n + v, i + _, l + (n + v * 1.5 - l) * o, f + (i + _ * 1.5 - f) * o, n = l, i = f), h += 2;
    else if (g === "H") P(n, i, n = l, i), h += 1;
    else if (g === "V") P(n, i, n, i = l + (d ? i - n : 0)), h += 1;
    else if (g === "L" || g === "Z") g === "Z" && (l = m, f = y, p.closed = !0), (g === "L" || E(n - l) > .5 || E(i - f) > .5) && (P(n, i, l, f), g === "L" && (h += 2)), n = l, i = f;
    else if (g === "A") {
        if (x = t[h + 4], L = t[h + 5], v = t[h + 6], _ = t[h + 7], u = 7, x.length > 1 && (x.length < 3 ? (_ = v, v = L, u--) : (_ = L, v = x.substr(2), u -= 2), L = x.charAt(1), x = x.charAt(0)), M = ne(n, i, +t[h + 1], +t[h + 2], +t[h + 3], +x, +L, (d ? n : 0) + v * 1, (d ? i : 0) + _ * 1), h += u, M)
            for (u = 0; u < M.length; u++) p.push(M[u]);
        n = p[p.length - 2], i = p[p.length - 1]
    } else console.log(c);
    return h = p.length, h < 6 ? (e.pop(), h = 0) : p[0] === p[h - 2] && p[1] === p[h - 1] && (p.closed = !0), e.totalPoints = a + h, e
}

function oe(s, t) {
    t === void 0 && (t = 1);
    for (var e = s[0], n = 0, i = [e, n], o = 2; o < s.length; o += 2) i.push(e, n, s[o], n = (s[o] - e) * t / 2, e = s[o], -n);
    return i
}

function at(s, t) {
    E(s[0] - s[2]) < 1e-4 && E(s[1] - s[3]) < 1e-4 && (s = s.slice(2));
    var e = s.length - 2,
        n = +s[0],
        i = +s[1],
        o = +s[2],
        r = +s[3],
        a = [n, i, n, i],
        c = o - n,
        h = r - i,
        u = Math.abs(s[e] - n) < .001 && Math.abs(s[e + 1] - i) < .001,
        l, f, g, d, p, m, y, v, _, M, w, x, L, P, b;
    for (u && (s.push(o, r), o = n, r = i, n = s[e - 2], i = s[e - 1], s.unshift(n, i), e += 4), t = t || t === 0 ? +t : 1, g = 2; g < e; g += 2) l = n, f = i, n = o, i = r, o = +s[g + 2], r = +s[g + 3], !(n === o && i === r) && (d = c, p = h, c = o - n, h = r - i, m = O(d * d + p * p), y = O(c * c + h * h), v = O(Math.pow(c / y + d / m, 2) + Math.pow(h / y + p / m, 2)), _ = (m + y) * t * .25 / v, M = n - (n - l) * (m ? _ / m : 0), w = n + (o - n) * (y ? _ / y : 0), x = n - (M + ((w - M) * (m * 3 / (m + y) + .5) / 4 || 0)), L = i - (i - f) * (m ? _ / m : 0), P = i + (r - i) * (y ? _ / y : 0), b = i - (L + ((P - L) * (m * 3 / (m + y) + .5) / 4 || 0)), (n !== l || i !== f) && a.push(S(M + x), S(L + b), S(n), S(i), S(w + x), S(P + b)));
    return n !== o || i !== r || a.length < 4 ? a.push(S(o), S(r), S(o), S(r)) : a.length -= 2, a.length === 2 ? a.push(n, i, n, i, n, i) : u && (a.splice(0, 6), a.length = a.length - 6), a
}

function Tt(s) {
    Lt(s[0]) && (s = [s]);
    var t = "",
        e = s.length,
        n, i, o, r;
    for (i = 0; i < e; i++) {
        for (r = s[i], t += "M" + S(r[0]) + "," + S(r[1]) + " C", n = r.length, o = 2; o < n; o++) t += S(r[o++]) + "," + S(r[o++]) + " " + S(r[o++]) + "," + S(r[o++]) + " " + S(r[o++]) + "," + S(r[o]) + " ";
        r.closed && (t += "z")
    }
    return t
}
/*!
 * MotionPathPlugin 3.11.4
 * https://greensock.com
 *
 * @license Copyright 2008-2022, GreenSock. All rights reserved.
 * Subject to the terms at https://greensock.com/standard-license or for
 * Club GreenSock members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */
var se = "x,translateX,left,marginLeft,xPercent".split(","),
    re = "y,translateY,top,marginTop,yPercent".split(","),
    le = Math.PI / 180,
    k, qt, j, ct, rt, bt, he = function() {
        return k || typeof window < "u" && (k = window.gsap) && k.registerPlugin && k
    },
    $ = function(t, e, n, i) {
        for (var o = e.length, r = i === 2 ? 0 : i, a = 0; a < o; a++) t[r] = parseFloat(e[a][n]), i === 2 && (t[r + 1] = 0), r += 2;
        return t
    },
    D = function(t, e, n) {
        return parseFloat(t._gsap.get(t, e, n || "px")) || 0
    },
    kt = function(t) {
        var e = t[0],
            n = t[1],
            i;
        for (i = 2; i < t.length; i += 2) e = t[i] += e, n = t[i + 1] += n
    },
    St = function(t, e, n, i, o, r, a, c, h) {
        if (a.type === "cubic") e = [e];
        else {
            a.fromCurrent !== !1 && e.unshift(D(n, i, c), o ? D(n, o, h) : 0), a.relative && kt(e);
            var u = o ? at : oe;
            e = [u(e, a.curviness)]
        }
        return e = r(Et(e, n, a)), ot(t, n, i, e, "x", c), o && ot(t, n, o, e, "y", h), W(e, a.resolution || (a.curviness === 0 ? 20 : 12))
    },
    ae = function(t) {
        return t
    },
    ce = /[-+\.]*\d+\.?(?:e-|e\+)?\d*/g,
    Mt = function(t, e, n) {
        var i = V(t),
            o = 0,
            r = 0,
            a;
        return (t.tagName + "").toLowerCase() === "svg" ? (a = t.viewBox.baseVal, a.width || (a = {
            width: +t.getAttribute("width"),
            height: +t.getAttribute("height")
        })) : a = e && t.getBBox && t.getBBox(), e && e !== "auto" && (o = e.push ? e[0] * (a ? a.width : t.offsetWidth || 0) : e.x, r = e.push ? e[1] * (a ? a.height : t.offsetHeight || 0) : e.y), n.apply(o || r ? i.apply({
            x: o,
            y: r
        }) : {
            x: i.e,
            y: i.f
        })
    },
    ut = function(t, e, n, i) {
        var o = V(t.parentNode, !0, !0),
            r = o.clone().multiply(V(e)),
            a = Mt(t, n, o),
            c = Mt(e, i, o),
            h = c.x,
            u = c.y,
            l;
        return r.e = r.f = 0, i === "auto" && e.getTotalLength && e.tagName.toLowerCase() === "path" && (l = e.getAttribute("d").match(ce) || [], l = r.apply({
            x: +l[0],
            y: +l[1]
        }), h += l.x, u += l.y), l && (l = r.apply(e.getBBox()), h -= l.x, u -= l.y), r.e = h - a.x, r.f = u - a.y, r
    },
    Et = function(t, e, n) {
        var i = n.align,
            o = n.matrix,
            r = n.offsetX,
            a = n.offsetY,
            c = n.alignOrigin,
            h = t[0][0],
            u = t[0][1],
            l = D(e, "x"),
            f = D(e, "y"),
            g, d, p;
        return !t || !t.length ? tt("M0,0L0,0") : (i && (i === "self" || (g = ct(i)[0] || e) === e ? H(t, 1, 0, 0, 1, l - h, f - u) : (c && c[2] !== !1 ? k.set(e, {
            transformOrigin: c[0] * 100 + "% " + c[1] * 100 + "%"
        }) : c = [D(e, "xPercent") / -100, D(e, "yPercent") / -100], d = ut(e, g, c, "auto"), p = d.apply({
            x: h,
            y: u
        }), H(t, d.a, d.b, d.c, d.d, l + d.e - (p.x - d.e), f + d.f - (p.y - d.f)))), o ? H(t, o.a, o.b, o.c, o.d, o.e, o.f) : (r || a) && H(t, 1, 0, 0, 1, r || 0, a || 0), t)
    },
    ot = function(t, e, n, i, o, r) {
        var a = e._gsap,
            c = a.harness,
            h = c && c.aliases && c.aliases[n],
            u = h && h.indexOf(",") < 0 ? h : n,
            l = t._pt = new qt(t._pt, e, u, 0, 0, ae, 0, a.set(e, u, t));
        l.u = j(a.get(e, u, r)) || 0, l.path = i, l.pp = o, t._props.push(u)
    },
    ue = function(t, e) {
        return function(n) {
            return t || e !== 1 ? Ct(n, t, e) : n
        }
    },
    st = {
        version: "3.11.4",
        name: "motionPath",
        register: function(t, e, n) {
            k = t, j = k.utils.getUnit, ct = k.utils.toArray, rt = k.core.getStyleSaver, bt = k.core.reverting || function() {}, qt = n
        },
        init: function(t, e, n) {
            if (!k) return console.warn("Please gsap.registerPlugin(MotionPathPlugin)"), !1;
            (!(typeof e == "object" && !e.style) || !e.path) && (e = {
                path: e
            });
            var i = [],
                o = e,
                r = o.path,
                a = o.autoRotate,
                c = o.unitX,
                h = o.unitY,
                u = o.x,
                l = o.y,
                f = r[0],
                g = ue(e.start, "end" in e ? e.end : 1),
                d, p;
            if (this.rawPaths = i, this.target = t, this.tween = n, this.styles = rt && rt(t, "transform"), (this.rotate = a || a === 0) && (this.rOffset = parseFloat(a) || 0, this.radians = !!e.useRadians, this.rProp = e.rotation || "rotation", this.rSet = t._gsap.set(t, this.rProp, this), this.ru = j(t._gsap.get(t, this.rProp)) || 0), Array.isArray(r) && !("closed" in r) && typeof f != "number") {
                for (p in f) !u && ~se.indexOf(p) ? u = p : !l && ~re.indexOf(p) && (l = p);
                u && l ? i.push(St(this, $($([], r, u, 0), r, l, 1), t, u, l, g, e, c || j(r[0][u]), h || j(r[0][l]))) : u = l = 0;
                for (p in f) p !== u && p !== l && i.push(St(this, $([], r, p, 2), t, p, 0, g, e, j(r[0][p])))
            } else d = g(Et(tt(e.path), t, e)), W(d, e.resolution), i.push(d), ot(this, t, e.x || "x", d, "x", e.unitX || "px"), ot(this, t, e.y || "y", d, "y", e.unitY || "px")
        },
        render: function(t, e) {
            var n = e.rawPaths,
                i = n.length,
                o = e._pt;
            if (e.tween._time || !bt()) {
                for (t > 1 ? t = 1 : t < 0 && (t = 0); i--;) xt(n[i], t, !i && e.rotate, n[i]);
                for (; o;) o.set(o.t, o.p, o.path[o.pp] + o.u, o.d, t), o = o._next;
                e.rotate && e.rSet(e.target, e.rProp, n[0].angle * (e.radians ? le : 1) + e.rOffset + e.ru, e, t)
            } else e.styles.revert()
        },
        getLength: function(t) {
            return W(tt(t)).totalLength
        },
        sliceRawPath: Ct,
        getRawPath: tt,
        pointsToSegment: at,
        stringToRawPath: nt,
        rawPathToString: Tt,
        transformRawPath: H,
        getGlobalMatrix: V,
        getPositionOnPath: xt,
        cacheRawPathMeasurements: W,
        convertToPath: function(t, e) {
            return ct(t).map(function(n) {
                return ee(n, e !== !1)
            })
        },
        convertCoordinates: function(t, e, n) {
            var i = V(e, !0, !0).multiply(V(t));
            return n ? i.apply(n) : i
        },
        getAlignMatrix: ut,
        getRelativePosition: function(t, e, n, i) {
            var o = ut(t, e, n, i);
            return {
                x: o.e,
                y: o.f
            }
        },
        arrayToRawPath: function(t, e) {
            e = e || {};
            var n = $($([], t, e.x || "x", 0), t, e.y || "y", 1);
            return e.relative && kt(n), [e.type === "cubic" ? n : at(n, e.curviness)]
        }
    };
he() && k.registerPlugin(st);
q.registerPlugin(et, st);
class fe {
    constructor(t, e) {
        this.section = t, this.app = e, this.parent = this.section.querySelector(".parts_circle"), this.svg = this.parent.querySelector("svg"), this.init()
    }
    init() {
        this.items = this.section.querySelectorAll(".parts_item-parent"), this.item = this.items[0], this.resize(), this.app.on("resize", () => this.resize())
    }
    resize() {
        this.path && this.path.remove();
        const t = Math.floor(this.parent.getBoundingClientRect().width),
            e = Math.floor(this.parent.getBoundingClientRect().height);
        this.svg.setAttribute("viewBox", `0 0 ${t} ${e}`), this.createCircle(t, this.svg), this.path = st.convertToPath(this.svg.querySelector(".circle")), this.path = this.svg.querySelector("path"), this.items.forEach((n, i) => {
            const r = n.querySelector(".parts_item-inner").getBoundingClientRect();
            n.style.setProperty("--innerWidth", r.width), n.style.setProperty("--innerHeight", r.height)
        })
    }
    createCircle(t, e) {
        const n = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        n.classList.add("circle"), n.setAttribute("cx", t / 2), n.setAttribute("cy", t / 2), n.setAttribute("r", t / 2 - 1), e.appendChild(n)
    }
}
q.registerPlugin(et, wt, st);
class _e {
    constructor(t, e, n) {
        this.app = t, this.main = e, this.gl = n, this.scroll = this.app.scroll.lenis, this.world = this.gl.world, this.canvas = this.main.querySelector(".canvas_wrapper"), this.section = this.main.querySelector(".parts"), this.triggers = this.section.querySelectorAll(".parts_trigger"), this.nav = document.querySelector(".nav"), this.navCenter = this.nav.querySelector(".nav_center"), this.navRight = this.nav.querySelector(".nav_right"), this.title = this.section.querySelector(".heading"), this.circe = this.section.querySelector(".parts_parent"), this.items = this.section.querySelectorAll(".parts_item-parent"), this.mobList = this.section.querySelector(".parts_mob"), this.quicksX = [], this.quicksY = [], this.splits = [], this.isClosing = null, this.floatingAnims = [], this.allowMouse = !1, this.items.forEach((i, o) => {
            const r = o % 2 === 0 ? -1 : 1,
                a = Math.min(1, Math.random() + .5) * r;
            i.style.setProperty("--multi", a);
            const c = i.querySelector(".parts_item-close");
            i.addEventListener("click", () => {
                I() || this.allowMouse && (this.items.forEach((v, _) => {
                    v.classList.remove("active"), this.floatingAnims[_].resume()
                }), i.classList.add("active"), this.floatingAnims[o].pause())
            }), this.isClosing = this.isClosing, c.addEventListener("click", () => {
                I() || this.allowMouse && (this.isClosing = !0, h(0, 0, !1, {
                    duration: 0
                }), u(0, 0, !1, {
                    duration: 0
                }), setTimeout(() => {
                    i.classList.remove("active"), this.floatingAnims[o].resume()
                }, 1), setTimeout(() => {
                    i.classList.remove("active"), this.isClosing = !1
                }, 1e3))
            });
            const h = q.quickTo(i, "--itemX", {
                    duration: .4,
                    ease: "power2.out"
                }),
                u = q.quickTo(i, "--itemY", {
                    duration: .4,
                    ease: "power2.out"
                });
            this.quicksX.push(h), this.quicksY.push(u), i.addEventListener("mousemove", v => this.itemMouseMove(v, i, o)), i.addEventListener("mouseleave", () => {
                I() || this.allowMouse && (h(0), u(0), this.floatingAnims[o].resume())
            });
            const l = q.to(i, {
                keyframes: [{
                    "--itemX": this.getRandomValue(-20, 20),
                    "--itemY": this.getRandomValue(-20, 20),
                    duration: "random(2, 4)",
                    ease: "sine.inOut"
                }, {
                    "--itemX": this.getRandomValue(-20, 20),
                    "--itemY": this.getRandomValue(-20, 20),
                    duration: "random(2, 4)",
                    ease: "sine.inOut"
                }],
                repeat: -1,
                yoyo: !0,
                paused: !1
            });
            this.floatingAnims.push(l);
            const f = q.timeline({
                    paused: !0
                }),
                g = i.querySelector(".parts_item"),
                d = {
                    duration: .8,
                    ease: "power3.out"
                },
                p = () => q.set(g, {
                    "--hover": 0
                });
            f.to(g, {
                "--hover": .75
            }).to(g, {
                "--hover": 1.5,
                onComplete: () => p()
            });
            let m = null,
                y = null;
            g.addEventListener("mouseenter", () => {
                I() || this.allowMouse && (y && y.kill(), m = q.to(f, {
                    progress: .5,
                    ...d
                }))
            }), g.addEventListener("mouseleave", () => {
                I() || this.allowMouse && (m && m.kill(), y = q.to(f, {
                    progress: 1,
                    ...d,
                    duration: .5,
                    onComplete: () => f.pause(0)
                }))
            })
        }), this.itemsCoords = [{
            desktop: {
                start: 1.15,
                end: .994
            },
            mobile: {
                start: 1.15,
                end: .93
            },
            info: "Predictive bottom right"
        }, {
            desktop: {
                start: 1.1,
                end: .87
            },
            mobile: {
                start: 1.1,
                end: .87
            },
            info: "Preventitive top right"
        }, {
            desktop: {
                start: .43,
                end: .63
            },
            mobile: {
                start: .43,
                end: .63
            },
            info: "Personalized top left"
        }, {
            desktop: {
                start: .4,
                end: .51
            },
            mobile: {
                start: .4,
                end: .57
            },
            info: "Participatory bottom left"
        }], this.paths = new fe(this.section, this.app), this.init(), this.app.on("resize", () => this.resize())
    }
    getRandomValue(t, e) {
        const n = I() ? .2 : 1;
        return `+=random(${t*n}, ${e*n})`
    }
    init() {
        this.createMob(), this.items.forEach(n => {
            const i = new wt(n.querySelector(".parts_item-inner .f-18"), {
                type: "words",
                wordsClass: "word"
            });
            i.words.forEach((c, h) => c.style.setProperty("--delay", `${h*.02+.25}s`)), this.splits.push(i);
            const o = n.querySelector(".parts_item");
            o.style.setProperty("--width", "auto"), o.style.setProperty("--height", "auto");
            const r = o.getBoundingClientRect().width,
                a = o.getBoundingClientRect().height;
            o.style.setProperty("--width", r), o.style.setProperty("--height", a)
        }), this.path = this.paths.path;
        const t = Math.floor(this.items[0].getBoundingClientRect().width),
            e = Math.floor(this.items[0].getBoundingClientRect().height);
        this.defaults = {
            path: this.path,
            autoRotate: !1,
            alignOrigin: [.5, .5],
            offsetX: t / 2 * -1,
            offsetY: e / 2 * -1
        }, this.enterAnimation()
    }
    checkActive() {
        this.items.forEach(t => t.classList.remove("active"))
    }
    enterAnimation() {
        this.tlEnter = q.timeline({
            paused: !0
        }), this.tlEnterScroll = et.create({
            trigger: this.section,
            start: "top top-=10%",
            end: "top top-=100%",
            scrub: !0,
            animation: this.tlEnter,
            onUpdate: () => this.checkActive(),
            onEnter: () => {
                this.allowMouse = !1, this.navCenter.classList.add("inactive"), this.navRight.classList.add("show")
            },
            onLeaveBack: () => {
                this.allowMouse = !1, this.navCenter.classList.remove("inactive"), this.navRight.classList.remove("show")
            }
        }), this.tlEnter.fromTo(this.title, {
            y: 20,
            opacity: 0
        }, {
            y: 0,
            opacity: 1
        }).to(this.navRight, {
            "--x": 0,
            "--opacity": 1
        }, 0).fromTo(this.circe, {
            opacity: 0
        }, {
            opacity: 1
        }, "<0.1"), this.items.forEach((t, e) => {
            const n = I() ? this.itemsCoords[e].mobile : this.itemsCoords[e].desktop,
                i = .1 * e + .1,
                o = 1 - e * .1 - Math.abs(n.start - n.end) * .05,
                r = this.mobItems[e],
                a = t.getBoundingClientRect().width,
                c = t.getBoundingClientRect().height;
            this.tlEnter.fromTo(t, {
                opacity: 0
            }, {
                opacity: 1,
                duration: .75,
                ease: "power3.in"
            }, i).fromTo(r, {
                opacity: 0
            }, {
                opacity: 1,
                duration: .75,
                ease: "power3.in"
            }, i).fromTo(t, {
                motionPath: { ...this.defaults,
                    start: n.start
                },
                filter: "blur(15px)"
            }, {
                filter: "blur(0px)",
                motionPath: { ...this.defaults,
                    start: n.start,
                    end: n.end,
                    offsetX: a / 2 * -1,
                    offsetY: c / 2 * -1
                },
                duration: o,
                ease: "power1.out",
                onComplete: () => {
                    this.allowMouse = !0, this.floatingAnims.forEach(h => h.resume())
                }
            }, i)
        })
    }
    createMob() {
        this.items.forEach(e => {
            const n = e.querySelector(".parts_item-inner"),
                i = n.querySelector(".f-41"),
                o = n.querySelector(".f-18"),
                r = i.cloneNode(!0),
                a = o.cloneNode(!0),
                c = document.createElement("div");
            c.classList.add("parts_mob-item"), c.appendChild(r), c.appendChild(a), this.mobList.appendChild(c)
        }), this.mobItems = this.mobList.querySelectorAll(".parts_mob-item");
        let t = 0;
        this.mobWidth = this.mobItems[0].getBoundingClientRect().width, this.mobItems.forEach((e, n) => {
            const i = e.getBoundingClientRect().height;
            i > t && (t = i);
            const o = 16,
                r = n * (this.mobWidth + o);
            q.set(e, {
                "--left": r + "px"
            })
        }), this.mobItems.forEach(e => {
            e.style.setProperty("height", t + "px")
        }), this.mobScrollAnimation()
    }
    mobScrollAnimation() {
        this.mobTl = q.timeline({
            paused: !0
        });
        const t = (this.mobItems.length - 1) * (this.mobWidth + 16);
        this.mobTl.fromTo(this.mobItems, {
            "--x": 0
        }, {
            "--x": -t,
            ease: "none"
        }), this.mobTlScroll = et.create({
            trigger: this.section,
            start: "top top-=100%",
            end: "bottom bottom+=100%",
            scrub: !0,
            animation: this.mobTl
        })
    }
    itemMouseMove(t, e, n) {
        if (I() || !this.allowMouse || this.isClosing) return;
        this.floatingAnims[n].pause();
        const i = e.getBoundingClientRect(),
            o = ((t.clientX - i.left) / i.width - .5) * i.width / 1.5,
            r = ((t.clientY - i.top) / i.height - .5) * i.height / 1.5;
        let a = Math.max(o, i.width / 2 * -1);
        a = Math.min(a, i.width / 2);
        let c = Math.max(r, i.height / 2 * -1);
        c = Math.min(c, i.height / 2);
        const h = this.quicksX[n],
            u = this.quicksY[n];
        h(a), u(c)
    }
    resize() {
        this.tlEnter.kill(), this.tlEnterScroll.kill(), this.splits.forEach(t => t.revert()), this.mobTl.kill(), this.mobTlScroll.kill(), this.mobScrollAnimation(), this.init()
    }
}
export {
    _e as
    default
};