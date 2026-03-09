import {
    g as gsapWithCSS
} from "./index-10963069.js";
/*!
 * matrix 3.11.4
 * https://greensock.com
 *
 * Copyright 2008-2022, GreenSock. All rights reserved.
 * Subject to the terms at https://greensock.com/standard-license or for
 * Club GreenSock members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */
var _doc, _win, _docElement, _body$1, _divContainer, _svgContainer, _identityMatrix, _gEl, _transformProp = "transform",
    _transformOriginProp = _transformProp + "Origin",
    _hasOffsetBug, _setDoc = function(e) {
        var r = e.ownerDocument || e;
        for (!(_transformProp in e.style) && ("msTransform" in e.style) && (_transformProp = "msTransform", _transformOriginProp = _transformProp + "Origin"); r.parentNode && (r = r.parentNode););
        if (_win = window, _identityMatrix = new Matrix2D, r) {
            _doc = r, _docElement = r.documentElement, _body$1 = r.body, _gEl = _doc.createElementNS("http://www.w3.org/2000/svg", "g"), _gEl.style.transform = "none";
            var i = r.createElement("div"),
                s = r.createElement("div");
            _body$1.appendChild(i), i.appendChild(s), i.style.position = "static", i.style[_transformProp] = "translate3d(0,0,1px)", _hasOffsetBug = s.offsetParent !== i, _body$1.removeChild(i)
        }
        return r
    },
    _forceNonZeroScale = function(e) {
        for (var r, i; e && e !== _body$1;) i = e._gsap, i && i.uncache && i.get(e, "x"), i && !i.scaleX && !i.scaleY && i.renderTransform && (i.scaleX = i.scaleY = 1e-4, i.renderTransform(1, i), r ? r.push(i) : r = [i]), e = e.parentNode;
        return r
    },
    _svgTemps = [],
    _divTemps = [],
    _getDocScrollTop = function() {
        return _win.pageYOffset || _doc.scrollTop || _docElement.scrollTop || _body$1.scrollTop || 0
    },
    _getDocScrollLeft = function() {
        return _win.pageXOffset || _doc.scrollLeft || _docElement.scrollLeft || _body$1.scrollLeft || 0
    },
    _svgOwner = function(e) {
        return e.ownerSVGElement || ((e.tagName + "").toLowerCase() === "svg" ? e : null)
    },
    _isFixed = function t(e) {
        if (_win.getComputedStyle(e).position === "fixed") return !0;
        if (e = e.parentNode, e && e.nodeType === 1) return t(e)
    },
    _createSibling = function t(e, r) {
        if (e.parentNode && (_doc || _setDoc(e))) {
            var i = _svgOwner(e),
                s = i ? i.getAttribute("xmlns") || "http://www.w3.org/2000/svg" : "http://www.w3.org/1999/xhtml",
                n = i ? r ? "rect" : "g" : "div",
                a = r !== 2 ? 0 : 100,
                h = r === 3 ? 100 : 0,
                o = "position:absolute;display:block;pointer-events:none;margin:0;padding:0;",
                l = _doc.createElementNS ? _doc.createElementNS(s.replace(/^https/, "http"), n) : _doc.createElement(n);
            return r && (i ? (_svgContainer || (_svgContainer = t(e)), l.setAttribute("width", .01), l.setAttribute("height", .01), l.setAttribute("transform", "translate(" + a + "," + h + ")"), _svgContainer.appendChild(l)) : (_divContainer || (_divContainer = t(e), _divContainer.style.cssText = o), l.style.cssText = o + "width:0.1px;height:0.1px;top:" + h + "px;left:" + a + "px", _divContainer.appendChild(l))), l
        }
        throw "Need document and parent."
    },
    _consolidate = function(e) {
        for (var r = new Matrix2D, i = 0; i < e.numberOfItems; i++) r.multiply(e.getItem(i).matrix);
        return r
    },
    _getCTM = function(e) {
        var r = e.getCTM(),
            i;
        return r || (i = e.style[_transformProp], e.style[_transformProp] = "none", e.appendChild(_gEl), r = _gEl.getCTM(), e.removeChild(_gEl), i ? e.style[_transformProp] = i : e.style.removeProperty(_transformProp.replace(/([A-Z])/g, "-$1").toLowerCase())), r || _identityMatrix.clone()
    },
    _placeSiblings = function(e, r) {
        var i = _svgOwner(e),
            s = e === i,
            n = i ? _svgTemps : _divTemps,
            a = e.parentNode,
            h, o, l, u, _, p;
        if (e === _win) return e;
        if (n.length || n.push(_createSibling(e, 1), _createSibling(e, 2), _createSibling(e, 3)), h = i ? _svgContainer : _divContainer, i) s ? (l = _getCTM(e), u = -l.e / l.a, _ = -l.f / l.d, o = _identityMatrix) : e.getBBox ? (l = e.getBBox(), o = e.transform ? e.transform.baseVal : {}, o = o.numberOfItems ? o.numberOfItems > 1 ? _consolidate(o) : o.getItem(0).matrix : _identityMatrix, u = o.a * l.x + o.c * l.y, _ = o.b * l.x + o.d * l.y) : (o = new Matrix2D, u = _ = 0), r && e.tagName.toLowerCase() === "g" && (u = _ = 0), (s ? i : a).appendChild(h), h.setAttribute("transform", "matrix(" + o.a + "," + o.b + "," + o.c + "," + o.d + "," + (o.e + u) + "," + (o.f + _) + ")");
        else {
            if (u = _ = 0, _hasOffsetBug)
                for (o = e.offsetParent, l = e; l && (l = l.parentNode) && l !== o && l.parentNode;)(_win.getComputedStyle(l)[_transformProp] + "").length > 4 && (u = l.offsetLeft, _ = l.offsetTop, l = 0);
            if (p = _win.getComputedStyle(e), p.position !== "absolute" && p.position !== "fixed")
                for (o = e.offsetParent; a && a !== o;) u += a.scrollLeft || 0, _ += a.scrollTop || 0, a = a.parentNode;
            l = h.style, l.top = e.offsetTop - _ + "px", l.left = e.offsetLeft - u + "px", l[_transformProp] = p[_transformProp], l[_transformOriginProp] = p[_transformOriginProp], l.position = p.position === "fixed" ? "fixed" : "absolute", e.parentNode.appendChild(h)
        }
        return h
    },
    _setMatrix = function(e, r, i, s, n, a, h) {
        return e.a = r, e.b = i, e.c = s, e.d = n, e.e = a, e.f = h, e
    },
    Matrix2D = function() {
        function t(r, i, s, n, a, h) {
            r === void 0 && (r = 1), i === void 0 && (i = 0), s === void 0 && (s = 0), n === void 0 && (n = 1), a === void 0 && (a = 0), h === void 0 && (h = 0), _setMatrix(this, r, i, s, n, a, h)
        }
        var e = t.prototype;
        return e.inverse = function() {
            var i = this.a,
                s = this.b,
                n = this.c,
                a = this.d,
                h = this.e,
                o = this.f,
                l = i * a - s * n || 1e-10;
            return _setMatrix(this, a / l, -s / l, -n / l, i / l, (n * o - a * h) / l, -(i * o - s * h) / l)
        }, e.multiply = function(i) {
            var s = this.a,
                n = this.b,
                a = this.c,
                h = this.d,
                o = this.e,
                l = this.f,
                u = i.a,
                _ = i.c,
                p = i.b,
                b = i.d,
                y = i.e,
                d = i.f;
            return _setMatrix(this, u * s + p * a, u * n + p * h, _ * s + b * a, _ * n + b * h, o + y * s + d * a, l + y * n + d * h)
        }, e.clone = function() {
            return new t(this.a, this.b, this.c, this.d, this.e, this.f)
        }, e.equals = function(i) {
            var s = this.a,
                n = this.b,
                a = this.c,
                h = this.d,
                o = this.e,
                l = this.f;
            return s === i.a && n === i.b && a === i.c && h === i.d && o === i.e && l === i.f
        }, e.apply = function(i, s) {
            s === void 0 && (s = {});
            var n = i.x,
                a = i.y,
                h = this.a,
                o = this.b,
                l = this.c,
                u = this.d,
                _ = this.e,
                p = this.f;
            return s.x = n * h + a * l + _ || 0, s.y = n * o + a * u + p || 0, s
        }, t
    }();

function getGlobalMatrix(t, e, r, i) {
    if (!t || !t.parentNode || (_doc || _setDoc(t)).documentElement === t) return new Matrix2D;
    var s = _forceNonZeroScale(t),
        n = _svgOwner(t),
        a = n ? _svgTemps : _divTemps,
        h = _placeSiblings(t, r),
        o = a[0].getBoundingClientRect(),
        l = a[1].getBoundingClientRect(),
        u = a[2].getBoundingClientRect(),
        _ = h.parentNode,
        p = !i && _isFixed(t),
        b = new Matrix2D((l.left - o.left) / 100, (l.top - o.top) / 100, (u.left - o.left) / 100, (u.top - o.top) / 100, o.left + (p ? 0 : _getDocScrollLeft()), o.top + (p ? 0 : _getDocScrollTop()));
    if (_.removeChild(h), s)
        for (o = s.length; o--;) l = s[o], l.scaleX = l.scaleY = 0, l.renderTransform(1, l);
    return e ? b.inverse() : b
}
/*!
 * Flip 3.11.4
 * https://greensock.com
 *
 * @license Copyright 2008-2022, GreenSock. All rights reserved.
 * Subject to the terms at https://greensock.com/standard-license or for
 * Club GreenSock members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */
var _id = 1,
    _toArray, gsap, _batch, _batchAction, _body, _closestTenth, _forEachBatch = function(e, r) {
        return e.actions.forEach(function(i) {
            return i.vars[r] && i.vars[r](i)
        })
    },
    _batchLookup = {},
    _RAD2DEG = 180 / Math.PI,
    _DEG2RAD = Math.PI / 180,
    _emptyObj = {},
    _dashedNameLookup = {},
    _memoizedRemoveProps = {},
    _listToArray = function(e) {
        return typeof e == "string" ? e.split(" ").join("").split(",") : e
    },
    _callbacks = _listToArray("onStart,onUpdate,onComplete,onReverseComplete,onInterrupt"),
    _removeProps = _listToArray("transform,transformOrigin,width,height,position,top,left,opacity,zIndex,maxWidth,maxHeight,minWidth,minHeight"),
    _getEl = function(e) {
        return _toArray(e)[0] || console.warn("Element not found:", e)
    },
    _round = function(e) {
        return Math.round(e * 1e4) / 1e4 || 0
    },
    _toggleClass = function(e, r, i) {
        return e.forEach(function(s) {
            return s.classList[i](r)
        })
    },
    _reserved = {
        zIndex: 1,
        kill: 1,
        simple: 1,
        spin: 1,
        clearProps: 1,
        targets: 1,
        toggleClass: 1,
        onComplete: 1,
        onUpdate: 1,
        onInterrupt: 1,
        onStart: 1,
        delay: 1,
        repeat: 1,
        repeatDelay: 1,
        yoyo: 1,
        scale: 1,
        fade: 1,
        absolute: 1,
        props: 1,
        onEnter: 1,
        onLeave: 1,
        custom: 1,
        paused: 1,
        nested: 1,
        prune: 1,
        absoluteOnLeave: 1
    },
    _fitReserved = {
        zIndex: 1,
        simple: 1,
        clearProps: 1,
        scale: 1,
        absolute: 1,
        fitChild: 1,
        getVars: 1,
        props: 1
    },
    _camelToDashed = function(e) {
        return e.replace(/([A-Z])/g, "-$1").toLowerCase()
    },
    _copy = function(e, r) {
        var i = {},
            s;
        for (s in e) r[s] || (i[s] = e[s]);
        return i
    },
    _memoizedProps = {},
    _memoizeProps = function(e) {
        var r = _memoizedProps[e] = _listToArray(e);
        return _memoizedRemoveProps[e] = r.concat(_removeProps), r
    },
    _getInverseGlobalMatrix = function(e) {
        var r = e._gsap || gsap.core.getCache(e);
        return r.gmCache === gsap.ticker.frame ? r.gMatrix : (r.gmCache = gsap.ticker.frame, r.gMatrix = getGlobalMatrix(e, !0, !1, !0))
    },
    _getDOMDepth = function t(e, r, i) {
        i === void 0 && (i = 0);
        for (var s = e.parentNode, n = 1e3 * Math.pow(10, i) * (r ? -1 : 1), a = r ? -n * 900 : 0; e;) a += n, e = e.previousSibling;
        return s ? a + t(s, r, i + 1) : a
    },
    _orderByDOMDepth = function(e, r, i) {
        return e.forEach(function(s) {
            return s.d = _getDOMDepth(i ? s.element : s.t, r)
        }), e.sort(function(s, n) {
            return s.d - n.d
        }), e
    },
    _recordInlineStyles = function(e, r) {
        for (var i = e.element.style, s = e.css = e.css || [], n = r.length, a, h; n--;) a = r[n], h = i[a] || i.getPropertyValue(a), s.push(h ? a : _dashedNameLookup[a] || (_dashedNameLookup[a] = _camelToDashed(a)), h);
        return i
    },
    _applyInlineStyles = function(e) {
        var r = e.css,
            i = e.element.style,
            s = 0;
        for (e.cache.uncache = 1; s < r.length; s += 2) r[s + 1] ? i[r[s]] = r[s + 1] : i.removeProperty(r[s]);
        !r[r.indexOf("transform") + 1] && i.translate && (i.removeProperty("translate"), i.removeProperty("scale"), i.removeProperty("rotate"))
    },
    _setFinalStates = function(e, r) {
        e.forEach(function(i) {
            return i.a.cache.uncache = 1
        }), r || e.finalStates.forEach(_applyInlineStyles)
    },
    _absoluteProps = "paddingTop,paddingRight,paddingBottom,paddingLeft,gridArea,transition".split(","),
    _makeAbsolute = function(e, r, i) {
        var s = e.element,
            n = e.width,
            a = e.height,
            h = e.uncache,
            o = e.getProp,
            l = s.style,
            u = 4,
            _, p, b;
        if (typeof r != "object" && (r = e), _batch && i !== 1) return _batch._abs.push({
            t: s,
            b: e,
            a: e,
            sd: 0
        }), _batch._final.push(function() {
            return (e.cache.uncache = 1) && _applyInlineStyles(e)
        }), s;
        for (p = o("display") === "none", (!e.isVisible || p) && (p && (_recordInlineStyles(e, ["display"]).display = r.display), e.matrix = r.matrix, e.width = n = e.width || r.width, e.height = a = e.height || r.height), _recordInlineStyles(e, _absoluteProps), b = window.getComputedStyle(s); u--;) l[_absoluteProps[u]] = b[_absoluteProps[u]];
        if (l.gridArea = "1 / 1 / 1 / 1", l.transition = "none", l.position = "absolute", l.width = n + "px", l.height = a + "px", l.top || (l.top = "0px"), l.left || (l.left = "0px"), h) _ = new ElementState(s);
        else if (_ = _copy(e, _emptyObj), _.position = "absolute", e.simple) {
            var y = s.getBoundingClientRect();
            _.matrix = new Matrix2D(1, 0, 0, 1, y.left + _getDocScrollLeft(), y.top + _getDocScrollTop())
        } else _.matrix = getGlobalMatrix(s, !1, !1, !0);
        return _ = _fit(_, e, !0), e.x = _closestTenth(_.x, .01), e.y = _closestTenth(_.y, .01), s
    },
    _filterComps = function(e, r) {
        return r !== !0 && (r = _toArray(r), e = e.filter(function(i) {
            if (r.indexOf((i.sd < 0 ? i.b : i.a).element) !== -1) return !0;
            i.t._gsap.renderTransform(1), i.b.isVisible && (i.t.style.width = i.b.width + "px", i.t.style.height = i.b.height + "px")
        })), e
    },
    _makeCompsAbsolute = function(e) {
        return _orderByDOMDepth(e, !0).forEach(function(r) {
            return (r.a.isVisible || r.b.isVisible) && _makeAbsolute(r.sd < 0 ? r.b : r.a, r.b, 1)
        })
    },
    _findElStateInState = function(e, r) {
        return r && e.idLookup[_parseElementState(r).id] || e.elementStates[0]
    },
    _parseElementState = function(e, r, i, s) {
        return e instanceof ElementState ? e : e instanceof FlipState ? _findElStateInState(e, s) : new ElementState(typeof e == "string" ? _getEl(e) || console.warn(e + " not found") : e, r, i)
    },
    _recordProps = function(e, r) {
        for (var i = gsap.getProperty(e.element, null, "native"), s = e.props = {}, n = r.length; n--;) s[r[n]] = (i(r[n]) + "").trim();
        return s.zIndex && (s.zIndex = parseFloat(s.zIndex) || 0), e
    },
    _applyProps = function(e, r) {
        var i = e.style || e,
            s;
        for (s in r) i[s] = r[s]
    },
    _getID = function(e) {
        var r = e.getAttribute("data-flip-id");
        return r || e.setAttribute("data-flip-id", r = "auto-" + _id++), r
    },
    _elementsFromElementStates = function(e) {
        return e.map(function(r) {
            return r.element
        })
    },
    _handleCallback = function(e, r, i) {
        return e && r.length && i.add(e(_elementsFromElementStates(r), i, new FlipState(r, 0, !0)), 0)
    },
    _fit = function(e, r, i, s, n, a) {
        var h = e.element,
            o = e.cache,
            l = e.parent,
            u = e.x,
            _ = e.y,
            p = r.width,
            b = r.height,
            y = r.scaleX,
            d = r.scaleY,
            E = r.rotation,
            c = r.bounds,
            m = a && h.style.cssText,
            f = a && h.getBBox && h.getAttribute("transform"),
            v = e,
            P = r.matrix,
            C = P.e,
            A = P.f,
            M = e.bounds.width !== c.width || e.bounds.height !== c.height || e.scaleX !== y || e.scaleY !== d || e.rotation !== E,
            I = !M && e.simple && r.simple && !n,
            V, R, L, O, B, w, x;
        return I || !l ? (y = d = 1, E = V = 0) : (B = _getInverseGlobalMatrix(l), w = B.clone().multiply(r.ctm ? r.matrix.clone().multiply(r.ctm) : r.matrix), E = _round(Math.atan2(w.b, w.a) * _RAD2DEG), V = _round(Math.atan2(w.c, w.d) * _RAD2DEG + E) % 360, y = Math.sqrt(Math.pow(w.a, 2) + Math.pow(w.b, 2)), d = Math.sqrt(Math.pow(w.c, 2) + Math.pow(w.d, 2)) * Math.cos(V * _DEG2RAD), n && (n = _toArray(n)[0], O = gsap.getProperty(n), x = n.getBBox && typeof n.getBBox == "function" && n.getBBox(), v = {
            scaleX: O("scaleX"),
            scaleY: O("scaleY"),
            width: x ? x.width : Math.ceil(parseFloat(O("width", "px"))),
            height: x ? x.height : parseFloat(O("height", "px"))
        }), o.rotation = E + "deg", o.skewX = V + "deg"), i ? (y *= p === v.width || !v.width ? 1 : p / v.width, d *= b === v.height || !v.height ? 1 : b / v.height, o.scaleX = y, o.scaleY = d) : (p = _closestTenth(p * y / v.scaleX, 0), b = _closestTenth(b * d / v.scaleY, 0), h.style.width = p + "px", h.style.height = b + "px"), s && _applyProps(h, r.props), I || !l ? (u += C - e.matrix.e, _ += A - e.matrix.f) : M || l !== r.parent ? (o.renderTransform(1, o), w = getGlobalMatrix(n || h, !1, !1, !0), R = B.apply({
            x: w.e,
            y: w.f
        }), L = B.apply({
            x: C,
            y: A
        }), u += L.x - R.x, _ += L.y - R.y) : (B.e = B.f = 0, L = B.apply({
            x: C - e.matrix.e,
            y: A - e.matrix.f
        }), u += L.x, _ += L.y), u = _closestTenth(u, .02), _ = _closestTenth(_, .02), a && !(a instanceof ElementState) ? (h.style.cssText = m, h.getBBox && h.setAttribute("transform", f || ""), o.uncache = 1) : (o.x = u + "px", o.y = _ + "px", o.renderTransform(1, o)), a && (a.x = u, a.y = _, a.rotation = E, a.skewX = V, i ? (a.scaleX = y, a.scaleY = d) : (a.width = p, a.height = b)), a || o
    },
    _parseState = function(e, r) {
        return e instanceof FlipState ? e : new FlipState(e, r)
    },
    _getChangingElState = function(e, r, i) {
        var s = e.idLookup[i],
            n = e.alt[i];
        return n.isVisible && (!(r.getElementState(n.element) || n).isVisible || !s.isVisible) ? n : s
    },
    _bodyMetrics = [],
    _bodyProps = "width,height,overflowX,overflowY".split(","),
    _bodyLocked, _lockBodyScroll = function(e) {
        if (e !== _bodyLocked) {
            var r = _body.style,
                i = _body.clientWidth === window.outerWidth,
                s = _body.clientHeight === window.outerHeight,
                n = 4;
            if (e && (i || s)) {
                for (; n--;) _bodyMetrics[n] = r[_bodyProps[n]];
                i && (r.width = _body.clientWidth + "px", r.overflowY = "hidden"), s && (r.height = _body.clientHeight + "px", r.overflowX = "hidden"), _bodyLocked = e
            } else if (_bodyLocked) {
                for (; n--;) _bodyMetrics[n] ? r[_bodyProps[n]] = _bodyMetrics[n] : r.removeProperty(_camelToDashed(_bodyProps[n]));
                _bodyLocked = e
            }
        }
    },
    _fromTo = function(e, r, i, s) {
        e instanceof FlipState && r instanceof FlipState || console.warn("Not a valid state object."), i = i || {};
        var n = i,
            a = n.clearProps,
            h = n.onEnter,
            o = n.onLeave,
            l = n.absolute,
            u = n.absoluteOnLeave,
            _ = n.custom,
            p = n.delay,
            b = n.paused,
            y = n.repeat,
            d = n.repeatDelay,
            E = n.yoyo,
            c = n.toggleClass,
            m = n.nested,
            f = n.zIndex,
            v = n.scale,
            P = n.fade,
            C = n.stagger,
            A = n.spin,
            M = n.prune,
            I = ("props" in i ? i : e).props,
            V = _copy(i, _reserved),
            R = gsap.timeline({
                delay: p,
                paused: b,
                repeat: y,
                repeatDelay: d,
                yoyo: E,
                data: "isFlip"
            }),
            L = V,
            O = [],
            B = [],
            w = [],
            x = [],
            T = A === !0 ? 1 : A || 0,
            g = typeof A == "function" ? A : function() {
                return T
            },
            S = e.interrupted || r.interrupted,
            k = R[s !== 1 ? "to" : "from"],
            F, D, N, z, j, H, X, Y, Q, Z, $, U, q, G;
        for (D in r.idLookup) $ = r.alt[D] ? _getChangingElState(r, e, D) : r.idLookup[D], j = $.element, Z = e.idLookup[D], e.alt[D] && j === Z.element && (e.alt[D].isVisible || !$.isVisible) && (Z = e.alt[D]), Z ? (H = {
            t: j,
            b: Z,
            a: $,
            sd: Z.element === j ? 0 : $.isVisible ? 1 : -1
        }, w.push(H), H.sd && (H.sd < 0 && (H.b = $, H.a = Z), S && _recordInlineStyles(H.b, I ? _memoizedRemoveProps[I] : _removeProps), P && w.push(H.swap = {
            t: Z.element,
            b: H.b,
            a: H.a,
            sd: -H.sd,
            swap: H
        })), j._flip = Z.element._flip = _batch ? _batch.timeline : R) : $.isVisible && (w.push({
            t: j,
            b: _copy($, {
                isVisible: 1
            }),
            a: $,
            sd: 0,
            entering: 1
        }), j._flip = _batch ? _batch.timeline : R);
        if (I && (_memoizedProps[I] || _memoizeProps(I)).forEach(function(K) {
                return V[K] = function(J) {
                    return w[J].a.props[K]
                }
            }), w.finalStates = Q = [], U = function() {
                for (_orderByDOMDepth(w), _lockBodyScroll(!0), z = 0; z < w.length; z++) H = w[z], q = H.a, G = H.b, M && !q.isDifferent(G) && !H.entering ? w.splice(z--, 1) : (j = H.t, m && !(H.sd < 0) && z && (q.matrix = getGlobalMatrix(j, !1, !1, !0)), G.isVisible && q.isVisible ? (H.sd < 0 ? (X = new ElementState(j, I, e.simple), _fit(X, q, v, 0, 0, X), X.matrix = getGlobalMatrix(j, !1, !1, !0), X.css = H.b.css, H.a = q = X, P && (j.style.opacity = S ? G.opacity : q.opacity), C && x.push(j)) : H.sd > 0 && P && (j.style.opacity = S ? q.opacity - G.opacity : "0"), _fit(q, G, v, I)) : G.isVisible !== q.isVisible && (G.isVisible ? q.isVisible || (G.css = q.css, B.push(G), w.splice(z--, 1), l && m && _fit(q, G, v, I)) : (q.isVisible && O.push(q), w.splice(z--, 1))), v || (j.style.maxWidth = Math.max(q.width, G.width) + "px", j.style.maxHeight = Math.max(q.height, G.height) + "px", j.style.minWidth = Math.min(q.width, G.width) + "px", j.style.minHeight = Math.min(q.height, G.height) + "px"), m && c && j.classList.add(c)), Q.push(q);
                var J;
                if (c && (J = Q.map(function(W) {
                        return W.element
                    }), m && J.forEach(function(W) {
                        return W.classList.remove(c)
                    })), _lockBodyScroll(!1), v ? (V.scaleX = function(W) {
                        return w[W].a.scaleX
                    }, V.scaleY = function(W) {
                        return w[W].a.scaleY
                    }) : (V.width = function(W) {
                        return w[W].a.width + "px"
                    }, V.height = function(W) {
                        return w[W].a.height + "px"
                    }, V.autoRound = i.autoRound || !1), V.x = function(W) {
                        return w[W].a.x + "px"
                    }, V.y = function(W) {
                        return w[W].a.y + "px"
                    }, V.rotation = function(W) {
                        return w[W].a.rotation + (A ? g(W, Y[W], Y) * 360 : 0)
                    }, V.skewX = function(W) {
                        return w[W].a.skewX
                    }, Y = w.map(function(W) {
                        return W.t
                    }), (f || f === 0) && (V.modifiers = {
                        zIndex: function() {
                            return f
                        }
                    }, V.zIndex = f, V.immediateRender = i.immediateRender !== !1), P && (V.opacity = function(W) {
                        return w[W].sd < 0 ? 0 : w[W].sd > 0 ? w[W].a.opacity : "+=0"
                    }), x.length) {
                    C = gsap.utils.distribute(C);
                    var it = Y.slice(x.length);
                    V.stagger = function(W, st) {
                        return C(~x.indexOf(st) ? Y.indexOf(w[W].swap.t) : W, st, it)
                    }
                }
                if (_callbacks.forEach(function(W) {
                        return i[W] && R.eventCallback(W, i[W], i[W + "Params"])
                    }), _ && Y.length) {
                    L = _copy(V, _reserved), "scale" in _ && (_.scaleX = _.scaleY = _.scale, delete _.scale);
                    for (D in _) F = _copy(_[D], _fitReserved), F[D] = V[D], !("duration" in F) && "duration" in V && (F.duration = V.duration), F.stagger = V.stagger, k.call(R, Y, F, 0), delete L[D]
                }(Y.length || B.length || O.length) && (c && R.add(function() {
                    return _toggleClass(J, c, R._zTime < 0 ? "remove" : "add")
                }, 0) && !b && _toggleClass(J, c, "add"), Y.length && k.call(R, Y, L, 0)), _handleCallback(h, O, R), _handleCallback(o, B, R);
                var tt = _batch && _batch.timeline;
                tt && (tt.add(R, 0), _batch._final.push(function() {
                    return _setFinalStates(w, !a)
                })), N = R.duration(), R.call(function() {
                    var W = R.time() >= N;
                    W && !tt && _setFinalStates(w, !a), c && _toggleClass(J, c, W ? "remove" : "add")
                })
            }, u && (l = w.filter(function(K) {
                return !K.sd && !K.a.isVisible && K.b.isVisible
            }).map(function(K) {
                return K.a.element
            })), _batch) {
            var et;
            l && (et = _batch._abs).push.apply(et, _filterComps(w, l)), _batch._run.push(U)
        } else l && _makeCompsAbsolute(_filterComps(w, l)), U();
        var rt = _batch ? _batch.timeline : R;
        return rt.revert = function() {
            return _killFlip(rt, 1)
        }, rt
    },
    _interrupt = function t(e) {
        e.vars.onInterrupt && e.vars.onInterrupt.apply(e, e.vars.onInterruptParams || []), e.getChildren(!0, !1, !0).forEach(t)
    },
    _killFlip = function(e, r) {
        if (e && e.progress() < 1 && !e.paused()) return r && (_interrupt(e), r < 2 && e.progress(1), e.kill()), !0
    },
    _createLookup = function(e) {
        for (var r = e.idLookup = {}, i = e.alt = {}, s = e.elementStates, n = s.length, a; n--;) a = s[n], r[a.id] ? i[a.id] = a : r[a.id] = a
    },
    FlipState = function() {
        function t(r, i, s) {
            if (this.props = i && i.props, this.simple = !!(i && i.simple), s) this.targets = _elementsFromElementStates(r), this.elementStates = r, _createLookup(this);
            else {
                this.targets = _toArray(r);
                var n = i && (i.kill === !1 || i.batch && !i.kill);
                _batch && !n && _batch._kill.push(this), this.update(n || !!_batch)
            }
        }
        var e = t.prototype;
        return e.update = function(i) {
            var s = this;
            return this.elementStates = this.targets.map(function(n) {
                return new ElementState(n, s.props, s.simple)
            }), _createLookup(this), this.interrupt(i), this.recordInlineStyles(), this
        }, e.clear = function() {
            return this.targets.length = this.elementStates.length = 0, _createLookup(this), this
        }, e.fit = function(i, s, n) {
            for (var a = _orderByDOMDepth(this.elementStates.slice(0), !1, !0), h = (i || this).idLookup, o = 0, l, u; o < a.length; o++) l = a[o], n && (l.matrix = getGlobalMatrix(l.element, !1, !1, !0)), u = h[l.id], u && _fit(l, u, s, !0, 0, l), l.matrix = getGlobalMatrix(l.element, !1, !1, !0);
            return this
        }, e.getProperty = function(i, s) {
            var n = this.getElementState(i) || _emptyObj;
            return (s in n ? n : n.props || _emptyObj)[s]
        }, e.add = function(i) {
            for (var s = i.targets.length, n = this.idLookup, a = this.alt, h, o, l; s--;) o = i.elementStates[s], l = n[o.id], l && (o.element === l.element || a[o.id] && a[o.id].element === o.element) ? (h = this.elementStates.indexOf(o.element === l.element ? l : a[o.id]), this.targets.splice(h, 1, i.targets[s]), this.elementStates.splice(h, 1, o)) : (this.targets.push(i.targets[s]), this.elementStates.push(o));
            return i.interrupted && (this.interrupted = !0), i.simple || (this.simple = !1), _createLookup(this), this
        }, e.compare = function(i) {
            var s = i.idLookup,
                n = this.idLookup,
                a = [],
                h = [],
                o = [],
                l = [],
                u = [],
                _ = i.alt,
                p = this.alt,
                b = function(M, I, V) {
                    return (M.isVisible !== I.isVisible ? M.isVisible ? o : l : M.isVisible ? h : a).push(V) && u.push(V)
                },
                y = function(M, I, V) {
                    return u.indexOf(V) < 0 && b(M, I, V)
                },
                d, E, c, m, f, v, P, C;
            for (c in s) f = _[c], v = p[c], d = f ? _getChangingElState(i, this, c) : s[c], m = d.element, E = n[c], v ? (C = E.isVisible || !v.isVisible && m === E.element ? E : v, P = f && !d.isVisible && !f.isVisible && C.element === f.element ? f : d, P.isVisible && C.isVisible && P.element !== C.element ? ((P.isDifferent(C) ? h : a).push(P.element, C.element), u.push(P.element, C.element)) : b(P, C, P.element), f && P.element === f.element && (f = s[c]), y(P.element !== E.element && f ? f : P, E, E.element), y(f && f.element === v.element ? f : P, v, v.element), f && y(f, v.element === f.element ? v : E, f.element)) : (E ? E.isDifferent(d) ? b(d, E, m) : a.push(m) : o.push(m), f && y(f, E, f.element));
            for (c in n) s[c] || (l.push(n[c].element), p[c] && l.push(p[c].element));
            return {
                changed: h,
                unchanged: a,
                enter: o,
                leave: l
            }
        }, e.recordInlineStyles = function() {
            for (var i = _memoizedRemoveProps[this.props] || _removeProps, s = this.elementStates.length; s--;) _recordInlineStyles(this.elementStates[s], i)
        }, e.interrupt = function(i) {
            var s = this,
                n = [];
            this.targets.forEach(function(a) {
                var h = a._flip,
                    o = _killFlip(h, i ? 0 : 1);
                i && o && n.indexOf(h) < 0 && h.add(function() {
                    return s.updateVisibility()
                }), o && n.push(h)
            }), !i && n.length && this.updateVisibility(), this.interrupted || (this.interrupted = !!n.length)
        }, e.updateVisibility = function() {
            this.elementStates.forEach(function(i) {
                var s = i.element.getBoundingClientRect();
                i.isVisible = !!(s.width || s.height || s.top || s.left), i.uncache = 1
            })
        }, e.getElementState = function(i) {
            return this.elementStates[this.targets.indexOf(_getEl(i))]
        }, e.makeAbsolute = function() {
            return _orderByDOMDepth(this.elementStates.slice(0), !0, !0).map(_makeAbsolute)
        }, t
    }(),
    ElementState = function() {
        function t(r, i, s) {
            this.element = r, this.update(i, s)
        }
        var e = t.prototype;
        return e.isDifferent = function(i) {
            var s = this.bounds,
                n = i.bounds;
            return s.top !== n.top || s.left !== n.left || s.width !== n.width || s.height !== n.height || !this.matrix.equals(i.matrix) || this.opacity !== i.opacity || this.props && i.props && JSON.stringify(this.props) !== JSON.stringify(i.props)
        }, e.update = function(i, s) {
            var n = this,
                a = n.element,
                h = gsap.getProperty(a),
                o = gsap.core.getCache(a),
                l = a.getBoundingClientRect(),
                u = a.getBBox && typeof a.getBBox == "function" && a.nodeName.toLowerCase() !== "svg" && a.getBBox(),
                _ = s ? new Matrix2D(1, 0, 0, 1, l.left + _getDocScrollLeft(), l.top + _getDocScrollTop()) : getGlobalMatrix(a, !1, !1, !0);
            n.getProp = h, n.element = a, n.id = _getID(a), n.matrix = _, n.cache = o, n.bounds = l, n.isVisible = !!(l.width || l.height || l.left || l.top), n.display = h("display"), n.position = h("position"), n.parent = a.parentNode, n.x = h("x"), n.y = h("y"), n.scaleX = o.scaleX, n.scaleY = o.scaleY, n.rotation = h("rotation"), n.skewX = h("skewX"), n.opacity = h("opacity"), n.width = u ? u.width : _closestTenth(h("width", "px"), .04), n.height = u ? u.height : _closestTenth(h("height", "px"), .04), i && _recordProps(n, _memoizedProps[i] || _memoizeProps(i)), n.ctm = a.getCTM && a.nodeName.toLowerCase() === "svg" && _getCTM(a).inverse(), n.simple = s || _round(_.a) === 1 && !_round(_.b) && !_round(_.c) && _round(_.d) === 1, n.uncache = 0
        }, t
    }(),
    FlipAction = function() {
        function t(r, i) {
            this.vars = r, this.batch = i, this.states = [], this.timeline = i.timeline
        }
        var e = t.prototype;
        return e.getStateById = function(i) {
            for (var s = this.states.length; s--;)
                if (this.states[s].idLookup[i]) return this.states[s]
        }, e.kill = function() {
            this.batch.remove(this)
        }, t
    }(),
    FlipBatch = function() {
        function t(r) {
            this.id = r, this.actions = [], this._kill = [], this._final = [], this._abs = [], this._run = [], this.data = {}, this.state = new FlipState, this.timeline = gsap.timeline()
        }
        var e = t.prototype;
        return e.add = function(i) {
            var s = this.actions.filter(function(n) {
                return n.vars === i
            });
            return s.length ? s[0] : (s = new FlipAction(typeof i == "function" ? {
                animate: i
            } : i, this), this.actions.push(s), s)
        }, e.remove = function(i) {
            var s = this.actions.indexOf(i);
            return s >= 0 && this.actions.splice(s, 1), this
        }, e.getState = function(i) {
            var s = this,
                n = _batch,
                a = _batchAction;
            return _batch = this, this.state.clear(), this._kill.length = 0, this.actions.forEach(function(h) {
                h.vars.getState && (h.states.length = 0, _batchAction = h, h.state = h.vars.getState(h)), i && h.states.forEach(function(o) {
                    return s.state.add(o)
                })
            }), _batchAction = a, _batch = n, this.killConflicts(), this
        }, e.animate = function() {
            var i = this,
                s = _batch,
                n = this.timeline,
                a = this.actions.length,
                h, o;
            for (_batch = this, n.clear(), this._abs.length = this._final.length = this._run.length = 0, this.actions.forEach(function(l) {
                    l.vars.animate && l.vars.animate(l);
                    var u = l.vars.onEnter,
                        _ = l.vars.onLeave,
                        p = l.targets,
                        b, y;
                    p && p.length && (u || _) && (b = new FlipState, l.states.forEach(function(d) {
                        return b.add(d)
                    }), y = b.compare(Flip.getState(p)), y.enter.length && u && u(y.enter), y.leave.length && _ && _(y.leave))
                }), _makeCompsAbsolute(this._abs), this._run.forEach(function(l) {
                    return l()
                }), o = n.duration(), h = this._final.slice(0), n.add(function() {
                    o <= n.time() && (h.forEach(function(l) {
                        return l()
                    }), _forEachBatch(i, "onComplete"))
                }), _batch = s; a--;) this.actions[a].vars.once && this.actions[a].kill();
            return _forEachBatch(this, "onStart"), n.restart(), this
        }, e.loadState = function(i) {
            i || (i = function() {
                return 0
            });
            var s = [];
            return this.actions.forEach(function(n) {
                if (n.vars.loadState) {
                    var a, h = function o(l) {
                        l && (n.targets = l), a = s.indexOf(o), ~a && (s.splice(a, 1), s.length || i())
                    };
                    s.push(h), n.vars.loadState(h)
                }
            }), s.length || i(), this
        }, e.setState = function() {
            return this.actions.forEach(function(i) {
                return i.targets = i.vars.setState && i.vars.setState(i)
            }), this
        }, e.killConflicts = function(i) {
            return this.state.interrupt(i), this._kill.forEach(function(s) {
                return s.interrupt(i)
            }), this
        }, e.run = function(i, s) {
            var n = this;
            return this !== _batch && (i || this.getState(s), this.loadState(function() {
                n._killed || (n.setState(), n.animate())
            })), this
        }, e.clear = function(i) {
            this.state.clear(), i || (this.actions.length = 0)
        }, e.getStateById = function(i) {
            for (var s = this.actions.length, n; s--;)
                if (n = this.actions[s].getStateById(i), n) return n;
            return this.state.idLookup[i] && this.state
        }, e.kill = function() {
            this._killed = 1, this.clear(), delete _batchLookup[this.id]
        }, t
    }(),
    Flip = function() {
        function t() {}
        return t.getState = function(r, i) {
            var s = _parseState(r, i);
            return _batchAction && _batchAction.states.push(s), i && i.batch && t.batch(i.batch).state.add(s), s
        }, t.from = function(r, i) {
            return i = i || {}, "clearProps" in i || (i.clearProps = !0), _fromTo(r, _parseState(i.targets || r.targets, {
                props: i.props || r.props,
                simple: i.simple,
                kill: !!i.kill
            }), i, -1)
        }, t.to = function(r, i) {
            return _fromTo(r, _parseState(i.targets || r.targets, {
                props: i.props || r.props,
                simple: i.simple,
                kill: !!i.kill
            }), i, 1)
        }, t.fromTo = function(r, i, s) {
            return _fromTo(r, i, s)
        }, t.fit = function(r, i, s) {
            var n = s ? _copy(s, _fitReserved) : {},
                a = s || n,
                h = a.absolute,
                o = a.scale,
                l = a.getVars,
                u = a.props,
                _ = a.runBackwards,
                p = a.onComplete,
                b = a.simple,
                y = s && s.fitChild && _getEl(s.fitChild),
                d = _parseElementState(i, u, b, r),
                E = _parseElementState(r, 0, b, d),
                c = u ? _memoizedRemoveProps[u] : _removeProps;
            return u && _applyProps(n, d.props), _ && (_recordInlineStyles(E, c), "immediateRender" in n || (n.immediateRender = !0), n.onComplete = function() {
                _applyInlineStyles(E), p && p.apply(this, arguments)
            }), h && _makeAbsolute(E, d), n = _fit(E, d, o || y, u, y, n.duration || l ? n : 0), l ? n : n.duration ? gsap.to(E.element, n) : null
        }, t.makeAbsolute = function(r, i) {
            return (r instanceof FlipState ? r : new FlipState(r, i)).makeAbsolute()
        }, t.batch = function(r) {
            return r || (r = "default"), _batchLookup[r] || (_batchLookup[r] = new FlipBatch(r))
        }, t.killFlipsOf = function(r, i) {
            (r instanceof FlipState ? r.targets : _toArray(r)).forEach(function(s) {
                return s && _killFlip(s._flip, i !== !1 ? 1 : 2)
            })
        }, t.isFlipping = function(r) {
            var i = t.getByTarget(r);
            return !!i && i.isActive()
        }, t.getByTarget = function(r) {
            return (_getEl(r) || _emptyObj)._flip
        }, t.getElementState = function(r, i) {
            return new ElementState(_getEl(r), i)
        }, t.convertCoordinates = function(r, i, s) {
            var n = getGlobalMatrix(i, !0, !0).multiply(getGlobalMatrix(r));
            return s ? n.apply(s) : n
        }, t.register = function(r) {
            if (_body = typeof document < "u" && document.body, _body) {
                gsap = r, _setDoc(_body), _toArray = gsap.utils.toArray;
                var i = gsap.utils.snap(.1);
                _closestTenth = function(n, a) {
                    return i(parseFloat(n) + a)
                }
            }
        }, t
    }();
Flip.version = "3.11.4";
typeof window < "u" && window.gsap && window.gsap.registerPlugin(Flip);
var commonjsGlobal = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};

function getDefaultExportFromCjs(t) {
    return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t
}
var lottie = {
    exports: {}
};
(function(module, exports) {
    typeof navigator < "u" && function(t, e) {
        module.exports = e()
    }(commonjsGlobal, function() {
        var svgNS = "http://www.w3.org/2000/svg",
            locationHref = "",
            _useWebWorker = !1,
            initialDefaultFrame = -999999,
            setWebWorker = function(e) {
                _useWebWorker = !!e
            },
            getWebWorker = function() {
                return _useWebWorker
            },
            setLocationHref = function(e) {
                locationHref = e
            },
            getLocationHref = function() {
                return locationHref
            };

        function createTag(t) {
            return document.createElement(t)
        }

        function extendPrototype(t, e) {
            var r, i = t.length,
                s;
            for (r = 0; r < i; r += 1) {
                s = t[r].prototype;
                for (var n in s) Object.prototype.hasOwnProperty.call(s, n) && (e.prototype[n] = s[n])
            }
        }

        function getDescriptor(t, e) {
            return Object.getOwnPropertyDescriptor(t, e)
        }

        function createProxyFunction(t) {
            function e() {}
            return e.prototype = t, e
        }
        var audioControllerFactory = function() {
                function t(e) {
                    this.audios = [], this.audioFactory = e, this._volume = 1, this._isMuted = !1
                }
                return t.prototype = {
                        addAudio: function(r) {
                            this.audios.push(r)
                        },
                        pause: function() {
                            var r, i = this.audios.length;
                            for (r = 0; r < i; r += 1) this.audios[r].pause()
                        },
                        resume: function() {
                            var r, i = this.audios.length;
                            for (r = 0; r < i; r += 1) this.audios[r].resume()
                        },
                        setRate: function(r) {
                            var i, s = this.audios.length;
                            for (i = 0; i < s; i += 1) this.audios[i].setRate(r)
                        },
                        createAudio: function(r) {
                            return this.audioFactory ? this.audioFactory(r) : window.Howl ? new window.Howl({
                                src: [r]
                            }) : {
                                isPlaying: !1,
                                play: function() {
                                    this.isPlaying = !0
                                },
                                seek: function() {
                                    this.isPlaying = !1
                                },
                                playing: function() {},
                                rate: function() {},
                                setVolume: function() {}
                            }
                        },
                        setAudioFactory: function(r) {
                            this.audioFactory = r
                        },
                        setVolume: function(r) {
                            this._volume = r, this._updateVolume()
                        },
                        mute: function() {
                            this._isMuted = !0, this._updateVolume()
                        },
                        unmute: function() {
                            this._isMuted = !1, this._updateVolume()
                        },
                        getVolume: function() {
                            return this._volume
                        },
                        _updateVolume: function() {
                            var r, i = this.audios.length;
                            for (r = 0; r < i; r += 1) this.audios[r].volume(this._volume * (this._isMuted ? 0 : 1))
                        }
                    },
                    function() {
                        return new t
                    }
            }(),
            createTypedArray = function() {
                function t(r, i) {
                    var s = 0,
                        n = [],
                        a;
                    switch (r) {
                        case "int16":
                        case "uint8c":
                            a = 1;
                            break;
                        default:
                            a = 1.1;
                            break
                    }
                    for (s = 0; s < i; s += 1) n.push(a);
                    return n
                }

                function e(r, i) {
                    return r === "float32" ? new Float32Array(i) : r === "int16" ? new Int16Array(i) : r === "uint8c" ? new Uint8ClampedArray(i) : t(r, i)
                }
                return typeof Uint8ClampedArray == "function" && typeof Float32Array == "function" ? e : t
            }();

        function createSizedArray(t) {
            return Array.apply(null, {
                length: t
            })
        }

        function _typeof$6(t) {
            "@babel/helpers - typeof";
            return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? _typeof$6 = function(r) {
                return typeof r
            } : _typeof$6 = function(r) {
                return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r
            }, _typeof$6(t)
        }
        var subframeEnabled = !0,
            expressionsPlugin = null,
            expressionsInterfaces = null,
            idPrefix$1 = "",
            isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent),
            bmPow = Math.pow,
            bmSqrt = Math.sqrt,
            bmFloor = Math.floor,
            bmMax = Math.max,
            bmMin = Math.min,
            BMMath = {};
        (function() {
            var t = ["abs", "acos", "acosh", "asin", "asinh", "atan", "atanh", "atan2", "ceil", "cbrt", "expm1", "clz32", "cos", "cosh", "exp", "floor", "fround", "hypot", "imul", "log", "log1p", "log2", "log10", "max", "min", "pow", "random", "round", "sign", "sin", "sinh", "sqrt", "tan", "tanh", "trunc", "E", "LN10", "LN2", "LOG10E", "LOG2E", "PI", "SQRT1_2", "SQRT2"],
                e, r = t.length;
            for (e = 0; e < r; e += 1) BMMath[t[e]] = Math[t[e]]
        })(), BMMath.random = Math.random, BMMath.abs = function(t) {
            var e = _typeof$6(t);
            if (e === "object" && t.length) {
                var r = createSizedArray(t.length),
                    i, s = t.length;
                for (i = 0; i < s; i += 1) r[i] = Math.abs(t[i]);
                return r
            }
            return Math.abs(t)
        };
        var defaultCurveSegments = 150,
            degToRads = Math.PI / 180,
            roundCorner = .5519;

        function styleDiv(t) {
            t.style.position = "absolute", t.style.top = 0, t.style.left = 0, t.style.display = "block", t.style.transformOrigin = "0 0", t.style.webkitTransformOrigin = "0 0", t.style.backfaceVisibility = "visible", t.style.webkitBackfaceVisibility = "visible", t.style.transformStyle = "preserve-3d", t.style.webkitTransformStyle = "preserve-3d", t.style.mozTransformStyle = "preserve-3d"
        }

        function BMEnterFrameEvent(t, e, r, i) {
            this.type = t, this.currentTime = e, this.totalTime = r, this.direction = i < 0 ? -1 : 1
        }

        function BMCompleteEvent(t, e) {
            this.type = t, this.direction = e < 0 ? -1 : 1
        }

        function BMCompleteLoopEvent(t, e, r, i) {
            this.type = t, this.currentLoop = r, this.totalLoops = e, this.direction = i < 0 ? -1 : 1
        }

        function BMSegmentStartEvent(t, e, r) {
            this.type = t, this.firstFrame = e, this.totalFrames = r
        }

        function BMDestroyEvent(t, e) {
            this.type = t, this.target = e
        }

        function BMRenderFrameErrorEvent(t, e) {
            this.type = "renderFrameError", this.nativeError = t, this.currentTime = e
        }

        function BMConfigErrorEvent(t) {
            this.type = "configError", this.nativeError = t
        }
        var createElementID = function() {
            var t = 0;
            return function() {
                return t += 1, idPrefix$1 + "__lottie_element_" + t
            }
        }();

        function HSVtoRGB(t, e, r) {
            var i, s, n, a, h, o, l, u;
            switch (a = Math.floor(t * 6), h = t * 6 - a, o = r * (1 - e), l = r * (1 - h * e), u = r * (1 - (1 - h) * e), a % 6) {
                case 0:
                    i = r, s = u, n = o;
                    break;
                case 1:
                    i = l, s = r, n = o;
                    break;
                case 2:
                    i = o, s = r, n = u;
                    break;
                case 3:
                    i = o, s = l, n = r;
                    break;
                case 4:
                    i = u, s = o, n = r;
                    break;
                case 5:
                    i = r, s = o, n = l;
                    break
            }
            return [i, s, n]
        }

        function RGBtoHSV(t, e, r) {
            var i = Math.max(t, e, r),
                s = Math.min(t, e, r),
                n = i - s,
                a, h = i === 0 ? 0 : n / i,
                o = i / 255;
            switch (i) {
                case s:
                    a = 0;
                    break;
                case t:
                    a = e - r + n * (e < r ? 6 : 0), a /= 6 * n;
                    break;
                case e:
                    a = r - t + n * 2, a /= 6 * n;
                    break;
                case r:
                    a = t - e + n * 4, a /= 6 * n;
                    break
            }
            return [a, h, o]
        }

        function addSaturationToRGB(t, e) {
            var r = RGBtoHSV(t[0] * 255, t[1] * 255, t[2] * 255);
            return r[1] += e, r[1] > 1 ? r[1] = 1 : r[1] <= 0 && (r[1] = 0), HSVtoRGB(r[0], r[1], r[2])
        }

        function addBrightnessToRGB(t, e) {
            var r = RGBtoHSV(t[0] * 255, t[1] * 255, t[2] * 255);
            return r[2] += e, r[2] > 1 ? r[2] = 1 : r[2] < 0 && (r[2] = 0), HSVtoRGB(r[0], r[1], r[2])
        }

        function addHueToRGB(t, e) {
            var r = RGBtoHSV(t[0] * 255, t[1] * 255, t[2] * 255);
            return r[0] += e / 360, r[0] > 1 ? r[0] -= 1 : r[0] < 0 && (r[0] += 1), HSVtoRGB(r[0], r[1], r[2])
        }
        var rgbToHex = function() {
                var t = [],
                    e, r;
                for (e = 0; e < 256; e += 1) r = e.toString(16), t[e] = r.length === 1 ? "0" + r : r;
                return function(i, s, n) {
                    return i < 0 && (i = 0), s < 0 && (s = 0), n < 0 && (n = 0), "#" + t[i] + t[s] + t[n]
                }
            }(),
            setSubframeEnabled = function(e) {
                subframeEnabled = !!e
            },
            getSubframeEnabled = function() {
                return subframeEnabled
            },
            setExpressionsPlugin = function(e) {
                expressionsPlugin = e
            },
            getExpressionsPlugin = function() {
                return expressionsPlugin
            },
            setExpressionInterfaces = function(e) {
                expressionsInterfaces = e
            },
            getExpressionInterfaces = function() {
                return expressionsInterfaces
            },
            setDefaultCurveSegments = function(e) {
                defaultCurveSegments = e
            },
            getDefaultCurveSegments = function() {
                return defaultCurveSegments
            },
            setIdPrefix = function(e) {
                idPrefix$1 = e
            };

        function createNS(t) {
            return document.createElementNS(svgNS, t)
        }

        function _typeof$5(t) {
            "@babel/helpers - typeof";
            return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? _typeof$5 = function(r) {
                return typeof r
            } : _typeof$5 = function(r) {
                return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r
            }, _typeof$5(t)
        }
        var dataManager = function() {
                var t = 1,
                    e = [],
                    r, i, s = {
                        onmessage: function() {},
                        postMessage: function(b) {
                            r({
                                data: b
                            })
                        }
                    },
                    n = {
                        postMessage: function(b) {
                            s.onmessage({
                                data: b
                            })
                        }
                    };

                function a(p) {
                    if (window.Worker && window.Blob && getWebWorker()) {
                        var b = new Blob(["var _workerSelf = self; self.onmessage = ", p.toString()], {
                                type: "text/javascript"
                            }),
                            y = URL.createObjectURL(b);
                        return new Worker(y)
                    }
                    return r = p, s
                }

                function h() {
                    i || (i = a(function(b) {
                        function y() {
                            function E(w, x) {
                                var T, g, S = w.length,
                                    k, F, D, N;
                                for (g = 0; g < S; g += 1)
                                    if (T = w[g], "ks" in T && !T.completed) {
                                        if (T.completed = !0, T.hasMask) {
                                            var z = T.masksProperties;
                                            for (F = z.length, k = 0; k < F; k += 1)
                                                if (z[k].pt.k.i) P(z[k].pt.k);
                                                else
                                                    for (N = z[k].pt.k.length, D = 0; D < N; D += 1) z[k].pt.k[D].s && P(z[k].pt.k[D].s[0]), z[k].pt.k[D].e && P(z[k].pt.k[D].e[0])
                                        }
                                        T.ty === 0 ? (T.layers = f(T.refId, x), E(T.layers, x)) : T.ty === 4 ? v(T.shapes) : T.ty === 5 && O(T)
                                    }
                            }

                            function c(w, x) {
                                if (w) {
                                    var T = 0,
                                        g = w.length;
                                    for (T = 0; T < g; T += 1) w[T].t === 1 && (w[T].data.layers = f(w[T].data.refId, x), E(w[T].data.layers, x))
                                }
                            }

                            function m(w, x) {
                                for (var T = 0, g = x.length; T < g;) {
                                    if (x[T].id === w) return x[T];
                                    T += 1
                                }
                                return null
                            }

                            function f(w, x) {
                                var T = m(w, x);
                                return T ? T.layers.__used ? JSON.parse(JSON.stringify(T.layers)) : (T.layers.__used = !0, T.layers) : null
                            }

                            function v(w) {
                                var x, T = w.length,
                                    g, S;
                                for (x = T - 1; x >= 0; x -= 1)
                                    if (w[x].ty === "sh")
                                        if (w[x].ks.k.i) P(w[x].ks.k);
                                        else
                                            for (S = w[x].ks.k.length, g = 0; g < S; g += 1) w[x].ks.k[g].s && P(w[x].ks.k[g].s[0]), w[x].ks.k[g].e && P(w[x].ks.k[g].e[0]);
                                else w[x].ty === "gr" && v(w[x].it)
                            }

                            function P(w) {
                                var x, T = w.i.length;
                                for (x = 0; x < T; x += 1) w.i[x][0] += w.v[x][0], w.i[x][1] += w.v[x][1], w.o[x][0] += w.v[x][0], w.o[x][1] += w.v[x][1]
                            }

                            function C(w, x) {
                                var T = x ? x.split(".") : [100, 100, 100];
                                return w[0] > T[0] ? !0 : T[0] > w[0] ? !1 : w[1] > T[1] ? !0 : T[1] > w[1] ? !1 : w[2] > T[2] ? !0 : T[2] > w[2] ? !1 : null
                            }
                            var A = function() {
                                    var w = [4, 4, 14];

                                    function x(g) {
                                        var S = g.t.d;
                                        g.t.d = {
                                            k: [{
                                                s: S,
                                                t: 0
                                            }]
                                        }
                                    }

                                    function T(g) {
                                        var S, k = g.length;
                                        for (S = 0; S < k; S += 1) g[S].ty === 5 && x(g[S])
                                    }
                                    return function(g) {
                                        if (C(w, g.v) && (T(g.layers), g.assets)) {
                                            var S, k = g.assets.length;
                                            for (S = 0; S < k; S += 1) g.assets[S].layers && T(g.assets[S].layers)
                                        }
                                    }
                                }(),
                                M = function() {
                                    var w = [4, 7, 99];
                                    return function(x) {
                                        if (x.chars && !C(w, x.v)) {
                                            var T, g = x.chars.length;
                                            for (T = 0; T < g; T += 1) {
                                                var S = x.chars[T];
                                                S.data && S.data.shapes && (v(S.data.shapes), S.data.ip = 0, S.data.op = 99999, S.data.st = 0, S.data.sr = 1, S.data.ks = {
                                                    p: {
                                                        k: [0, 0],
                                                        a: 0
                                                    },
                                                    s: {
                                                        k: [100, 100],
                                                        a: 0
                                                    },
                                                    a: {
                                                        k: [0, 0],
                                                        a: 0
                                                    },
                                                    r: {
                                                        k: 0,
                                                        a: 0
                                                    },
                                                    o: {
                                                        k: 100,
                                                        a: 0
                                                    }
                                                }, x.chars[T].t || (S.data.shapes.push({
                                                    ty: "no"
                                                }), S.data.shapes[0].it.push({
                                                    p: {
                                                        k: [0, 0],
                                                        a: 0
                                                    },
                                                    s: {
                                                        k: [100, 100],
                                                        a: 0
                                                    },
                                                    a: {
                                                        k: [0, 0],
                                                        a: 0
                                                    },
                                                    r: {
                                                        k: 0,
                                                        a: 0
                                                    },
                                                    o: {
                                                        k: 100,
                                                        a: 0
                                                    },
                                                    sk: {
                                                        k: 0,
                                                        a: 0
                                                    },
                                                    sa: {
                                                        k: 0,
                                                        a: 0
                                                    },
                                                    ty: "tr"
                                                })))
                                            }
                                        }
                                    }
                                }(),
                                I = function() {
                                    var w = [5, 7, 15];

                                    function x(g) {
                                        var S = g.t.p;
                                        typeof S.a == "number" && (S.a = {
                                            a: 0,
                                            k: S.a
                                        }), typeof S.p == "number" && (S.p = {
                                            a: 0,
                                            k: S.p
                                        }), typeof S.r == "number" && (S.r = {
                                            a: 0,
                                            k: S.r
                                        })
                                    }

                                    function T(g) {
                                        var S, k = g.length;
                                        for (S = 0; S < k; S += 1) g[S].ty === 5 && x(g[S])
                                    }
                                    return function(g) {
                                        if (C(w, g.v) && (T(g.layers), g.assets)) {
                                            var S, k = g.assets.length;
                                            for (S = 0; S < k; S += 1) g.assets[S].layers && T(g.assets[S].layers)
                                        }
                                    }
                                }(),
                                V = function() {
                                    var w = [4, 1, 9];

                                    function x(g) {
                                        var S, k = g.length,
                                            F, D;
                                        for (S = 0; S < k; S += 1)
                                            if (g[S].ty === "gr") x(g[S].it);
                                            else if (g[S].ty === "fl" || g[S].ty === "st")
                                            if (g[S].c.k && g[S].c.k[0].i)
                                                for (D = g[S].c.k.length, F = 0; F < D; F += 1) g[S].c.k[F].s && (g[S].c.k[F].s[0] /= 255, g[S].c.k[F].s[1] /= 255, g[S].c.k[F].s[2] /= 255, g[S].c.k[F].s[3] /= 255), g[S].c.k[F].e && (g[S].c.k[F].e[0] /= 255, g[S].c.k[F].e[1] /= 255, g[S].c.k[F].e[2] /= 255, g[S].c.k[F].e[3] /= 255);
                                            else g[S].c.k[0] /= 255, g[S].c.k[1] /= 255, g[S].c.k[2] /= 255, g[S].c.k[3] /= 255
                                    }

                                    function T(g) {
                                        var S, k = g.length;
                                        for (S = 0; S < k; S += 1) g[S].ty === 4 && x(g[S].shapes)
                                    }
                                    return function(g) {
                                        if (C(w, g.v) && (T(g.layers), g.assets)) {
                                            var S, k = g.assets.length;
                                            for (S = 0; S < k; S += 1) g.assets[S].layers && T(g.assets[S].layers)
                                        }
                                    }
                                }(),
                                R = function() {
                                    var w = [4, 4, 18];

                                    function x(g) {
                                        var S, k = g.length,
                                            F, D;
                                        for (S = k - 1; S >= 0; S -= 1)
                                            if (g[S].ty === "sh")
                                                if (g[S].ks.k.i) g[S].ks.k.c = g[S].closed;
                                                else
                                                    for (D = g[S].ks.k.length, F = 0; F < D; F += 1) g[S].ks.k[F].s && (g[S].ks.k[F].s[0].c = g[S].closed), g[S].ks.k[F].e && (g[S].ks.k[F].e[0].c = g[S].closed);
                                        else g[S].ty === "gr" && x(g[S].it)
                                    }

                                    function T(g) {
                                        var S, k, F = g.length,
                                            D, N, z, j;
                                        for (k = 0; k < F; k += 1) {
                                            if (S = g[k], S.hasMask) {
                                                var H = S.masksProperties;
                                                for (N = H.length, D = 0; D < N; D += 1)
                                                    if (H[D].pt.k.i) H[D].pt.k.c = H[D].cl;
                                                    else
                                                        for (j = H[D].pt.k.length, z = 0; z < j; z += 1) H[D].pt.k[z].s && (H[D].pt.k[z].s[0].c = H[D].cl), H[D].pt.k[z].e && (H[D].pt.k[z].e[0].c = H[D].cl)
                                            }
                                            S.ty === 4 && x(S.shapes)
                                        }
                                    }
                                    return function(g) {
                                        if (C(w, g.v) && (T(g.layers), g.assets)) {
                                            var S, k = g.assets.length;
                                            for (S = 0; S < k; S += 1) g.assets[S].layers && T(g.assets[S].layers)
                                        }
                                    }
                                }();

                            function L(w) {
                                w.__complete || (V(w), A(w), M(w), I(w), R(w), E(w.layers, w.assets), c(w.chars, w.assets), w.__complete = !0)
                            }

                            function O(w) {
                                w.t.a.length === 0 && "m" in w.t.p
                            }
                            var B = {};
                            return B.completeData = L, B.checkColors = V, B.checkChars = M, B.checkPathProperties = I, B.checkShapes = R, B.completeLayers = E, B
                        }
                        if (n.dataManager || (n.dataManager = y()), n.assetLoader || (n.assetLoader = function() {
                                function E(m) {
                                    var f = m.getResponseHeader("content-type");
                                    return f && m.responseType === "json" && f.indexOf("json") !== -1 || m.response && _typeof$5(m.response) === "object" ? m.response : m.response && typeof m.response == "string" ? JSON.parse(m.response) : m.responseText ? JSON.parse(m.responseText) : null
                                }

                                function c(m, f, v, P) {
                                    var C, A = new XMLHttpRequest;
                                    try {
                                        A.responseType = "json"
                                    } catch {}
                                    A.onreadystatechange = function() {
                                        if (A.readyState === 4)
                                            if (A.status === 200) C = E(A), v(C);
                                            else try {
                                                C = E(A), v(C)
                                            } catch (M) {
                                                P && P(M)
                                            }
                                    };
                                    try {
                                        A.open(["G", "E", "T"].join(""), m, !0)
                                    } catch {
                                        A.open(["G", "E", "T"].join(""), f + "/" + m, !0)
                                    }
                                    A.send()
                                }
                                return {
                                    load: c
                                }
                            }()), b.data.type === "loadAnimation") n.assetLoader.load(b.data.path, b.data.fullPath, function(E) {
                            n.dataManager.completeData(E), n.postMessage({
                                id: b.data.id,
                                payload: E,
                                status: "success"
                            })
                        }, function() {
                            n.postMessage({
                                id: b.data.id,
                                status: "error"
                            })
                        });
                        else if (b.data.type === "complete") {
                            var d = b.data.animation;
                            n.dataManager.completeData(d), n.postMessage({
                                id: b.data.id,
                                payload: d,
                                status: "success"
                            })
                        } else b.data.type === "loadData" && n.assetLoader.load(b.data.path, b.data.fullPath, function(E) {
                            n.postMessage({
                                id: b.data.id,
                                payload: E,
                                status: "success"
                            })
                        }, function() {
                            n.postMessage({
                                id: b.data.id,
                                status: "error"
                            })
                        })
                    }), i.onmessage = function(p) {
                        var b = p.data,
                            y = b.id,
                            d = e[y];
                        e[y] = null, b.status === "success" ? d.onComplete(b.payload) : d.onError && d.onError()
                    })
                }

                function o(p, b) {
                    t += 1;
                    var y = "processId_" + t;
                    return e[y] = {
                        onComplete: p,
                        onError: b
                    }, y
                }

                function l(p, b, y) {
                    h();
                    var d = o(b, y);
                    i.postMessage({
                        type: "loadAnimation",
                        path: p,
                        fullPath: window.location.origin + window.location.pathname,
                        id: d
                    })
                }

                function u(p, b, y) {
                    h();
                    var d = o(b, y);
                    i.postMessage({
                        type: "loadData",
                        path: p,
                        fullPath: window.location.origin + window.location.pathname,
                        id: d
                    })
                }

                function _(p, b, y) {
                    h();
                    var d = o(b, y);
                    i.postMessage({
                        type: "complete",
                        animation: p,
                        id: d
                    })
                }
                return {
                    loadAnimation: l,
                    loadData: u,
                    completeAnimation: _
                }
            }(),
            ImagePreloader = function() {
                var t = function() {
                    var c = createTag("canvas");
                    c.width = 1, c.height = 1;
                    var m = c.getContext("2d");
                    return m.fillStyle = "rgba(0,0,0,0)", m.fillRect(0, 0, 1, 1), c
                }();

                function e() {
                    this.loadedAssets += 1, this.loadedAssets === this.totalImages && this.loadedFootagesCount === this.totalFootages && this.imagesLoadedCb && this.imagesLoadedCb(null)
                }

                function r() {
                    this.loadedFootagesCount += 1, this.loadedAssets === this.totalImages && this.loadedFootagesCount === this.totalFootages && this.imagesLoadedCb && this.imagesLoadedCb(null)
                }

                function i(c, m, f) {
                    var v = "";
                    if (c.e) v = c.p;
                    else if (m) {
                        var P = c.p;
                        P.indexOf("images/") !== -1 && (P = P.split("/")[1]), v = m + P
                    } else v = f, v += c.u ? c.u : "", v += c.p;
                    return v
                }

                function s(c) {
                    var m = 0,
                        f = setInterval((function() {
                            var v = c.getBBox();
                            (v.width || m > 500) && (this._imageLoaded(), clearInterval(f)), m += 1
                        }).bind(this), 50)
                }

                function n(c) {
                    var m = i(c, this.assetsPath, this.path),
                        f = createNS("image");
                    isSafari ? this.testImageLoaded(f) : f.addEventListener("load", this._imageLoaded, !1), f.addEventListener("error", (function() {
                        v.img = t, this._imageLoaded()
                    }).bind(this), !1), f.setAttributeNS("http://www.w3.org/1999/xlink", "href", m), this._elementHelper.append ? this._elementHelper.append(f) : this._elementHelper.appendChild(f);
                    var v = {
                        img: f,
                        assetData: c
                    };
                    return v
                }

                function a(c) {
                    var m = i(c, this.assetsPath, this.path),
                        f = createTag("img");
                    f.crossOrigin = "anonymous", f.addEventListener("load", this._imageLoaded, !1), f.addEventListener("error", (function() {
                        v.img = t, this._imageLoaded()
                    }).bind(this), !1), f.src = m;
                    var v = {
                        img: f,
                        assetData: c
                    };
                    return v
                }

                function h(c) {
                    var m = {
                            assetData: c
                        },
                        f = i(c, this.assetsPath, this.path);
                    return dataManager.loadData(f, (function(v) {
                        m.img = v, this._footageLoaded()
                    }).bind(this), (function() {
                        m.img = {}, this._footageLoaded()
                    }).bind(this)), m
                }

                function o(c, m) {
                    this.imagesLoadedCb = m;
                    var f, v = c.length;
                    for (f = 0; f < v; f += 1) c[f].layers || (!c[f].t || c[f].t === "seq" ? (this.totalImages += 1, this.images.push(this._createImageData(c[f]))) : c[f].t === 3 && (this.totalFootages += 1, this.images.push(this.createFootageData(c[f]))))
                }

                function l(c) {
                    this.path = c || ""
                }

                function u(c) {
                    this.assetsPath = c || ""
                }

                function _(c) {
                    for (var m = 0, f = this.images.length; m < f;) {
                        if (this.images[m].assetData === c) return this.images[m].img;
                        m += 1
                    }
                    return null
                }

                function p() {
                    this.imagesLoadedCb = null, this.images.length = 0
                }

                function b() {
                    return this.totalImages === this.loadedAssets
                }

                function y() {
                    return this.totalFootages === this.loadedFootagesCount
                }

                function d(c, m) {
                    c === "svg" ? (this._elementHelper = m, this._createImageData = this.createImageData.bind(this)) : this._createImageData = this.createImgData.bind(this)
                }

                function E() {
                    this._imageLoaded = e.bind(this), this._footageLoaded = r.bind(this), this.testImageLoaded = s.bind(this), this.createFootageData = h.bind(this), this.assetsPath = "", this.path = "", this.totalImages = 0, this.totalFootages = 0, this.loadedAssets = 0, this.loadedFootagesCount = 0, this.imagesLoadedCb = null, this.images = []
                }
                return E.prototype = {
                    loadAssets: o,
                    setAssetsPath: u,
                    setPath: l,
                    loadedImages: b,
                    loadedFootages: y,
                    destroy: p,
                    getAsset: _,
                    createImgData: a,
                    createImageData: n,
                    imageLoaded: e,
                    footageLoaded: r,
                    setCacheType: d
                }, E
            }();

        function BaseEvent() {}
        BaseEvent.prototype = {
            triggerEvent: function(e, r) {
                if (this._cbs[e])
                    for (var i = this._cbs[e], s = 0; s < i.length; s += 1) i[s](r)
            },
            addEventListener: function(e, r) {
                return this._cbs[e] || (this._cbs[e] = []), this._cbs[e].push(r), (function() {
                    this.removeEventListener(e, r)
                }).bind(this)
            },
            removeEventListener: function(e, r) {
                if (!r) this._cbs[e] = null;
                else if (this._cbs[e]) {
                    for (var i = 0, s = this._cbs[e].length; i < s;) this._cbs[e][i] === r && (this._cbs[e].splice(i, 1), i -= 1, s -= 1), i += 1;
                    this._cbs[e].length || (this._cbs[e] = null)
                }
            }
        };
        var markerParser = function() {
                function t(e) {
                    for (var r = e.split(`\r
`), i = {}, s, n = 0, a = 0; a < r.length; a += 1) s = r[a].split(":"), s.length === 2 && (i[s[0]] = s[1].trim(), n += 1);
                    if (n === 0) throw new Error;
                    return i
                }
                return function(e) {
                    for (var r = [], i = 0; i < e.length; i += 1) {
                        var s = e[i],
                            n = {
                                time: s.tm,
                                duration: s.dr
                            };
                        try {
                            n.payload = JSON.parse(e[i].cm)
                        } catch {
                            try {
                                n.payload = t(e[i].cm)
                            } catch {
                                n.payload = {
                                    name: e[i].cm
                                }
                            }
                        }
                        r.push(n)
                    }
                    return r
                }
            }(),
            ProjectInterface = function() {
                function t(e) {
                    this.compositions.push(e)
                }
                return function() {
                    function e(r) {
                        for (var i = 0, s = this.compositions.length; i < s;) {
                            if (this.compositions[i].data && this.compositions[i].data.nm === r) return this.compositions[i].prepareFrame && this.compositions[i].data.xt && this.compositions[i].prepareFrame(this.currentFrame), this.compositions[i].compInterface;
                            i += 1
                        }
                        return null
                    }
                    return e.compositions = [], e.currentFrame = 0, e.registerComposition = t, e
                }
            }(),
            renderers = {},
            registerRenderer = function(e, r) {
                renderers[e] = r
            };

        function getRenderer(t) {
            return renderers[t]
        }

        function getRegisteredRenderer() {
            if (renderers.canvas) return "canvas";
            for (var t in renderers)
                if (renderers[t]) return t;
            return ""
        }

        function _typeof$4(t) {
            "@babel/helpers - typeof";
            return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? _typeof$4 = function(r) {
                return typeof r
            } : _typeof$4 = function(r) {
                return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r
            }, _typeof$4(t)
        }
        var AnimationItem = function() {
            this._cbs = [], this.name = "", this.path = "", this.isLoaded = !1, this.currentFrame = 0, this.currentRawFrame = 0, this.firstFrame = 0, this.totalFrames = 0, this.frameRate = 0, this.frameMult = 0, this.playSpeed = 1, this.playDirection = 1, this.playCount = 0, this.animationData = {}, this.assets = [], this.isPaused = !0, this.autoplay = !1, this.loop = !0, this.renderer = null, this.animationID = createElementID(), this.assetsPath = "", this.timeCompleted = 0, this.segmentPos = 0, this.isSubframeEnabled = getSubframeEnabled(), this.segments = [], this._idle = !0, this._completedLoop = !1, this.projectInterface = ProjectInterface(), this.imagePreloader = new ImagePreloader, this.audioController = audioControllerFactory(), this.markers = [], this.configAnimation = this.configAnimation.bind(this), this.onSetupError = this.onSetupError.bind(this), this.onSegmentComplete = this.onSegmentComplete.bind(this), this.drawnFrameEvent = new BMEnterFrameEvent("drawnFrame", 0, 0, 0), this.expressionsPlugin = getExpressionsPlugin()
        };
        extendPrototype([BaseEvent], AnimationItem), AnimationItem.prototype.setParams = function(t) {
            (t.wrapper || t.container) && (this.wrapper = t.wrapper || t.container);
            var e = "svg";
            t.animType ? e = t.animType : t.renderer && (e = t.renderer);
            var r = getRenderer(e);
            this.renderer = new r(this, t.rendererSettings), this.imagePreloader.setCacheType(e, this.renderer.globalData.defs), this.renderer.setProjectInterface(this.projectInterface), this.animType = e, t.loop === "" || t.loop === null || t.loop === void 0 || t.loop === !0 ? this.loop = !0 : t.loop === !1 ? this.loop = !1 : this.loop = parseInt(t.loop, 10), this.autoplay = "autoplay" in t ? t.autoplay : !0, this.name = t.name ? t.name : "", this.autoloadSegments = Object.prototype.hasOwnProperty.call(t, "autoloadSegments") ? t.autoloadSegments : !0, this.assetsPath = t.assetsPath, this.initialSegment = t.initialSegment, t.audioFactory && this.audioController.setAudioFactory(t.audioFactory), t.animationData ? this.setupAnimation(t.animationData) : t.path && (t.path.lastIndexOf("\\") !== -1 ? this.path = t.path.substr(0, t.path.lastIndexOf("\\") + 1) : this.path = t.path.substr(0, t.path.lastIndexOf("/") + 1), this.fileName = t.path.substr(t.path.lastIndexOf("/") + 1), this.fileName = this.fileName.substr(0, this.fileName.lastIndexOf(".json")), dataManager.loadAnimation(t.path, this.configAnimation, this.onSetupError))
        }, AnimationItem.prototype.onSetupError = function() {
            this.trigger("data_failed")
        }, AnimationItem.prototype.setupAnimation = function(t) {
            dataManager.completeAnimation(t, this.configAnimation)
        }, AnimationItem.prototype.setData = function(t, e) {
            e && _typeof$4(e) !== "object" && (e = JSON.parse(e));
            var r = {
                    wrapper: t,
                    animationData: e
                },
                i = t.attributes;
            r.path = i.getNamedItem("data-animation-path") ? i.getNamedItem("data-animation-path").value : i.getNamedItem("data-bm-path") ? i.getNamedItem("data-bm-path").value : i.getNamedItem("bm-path") ? i.getNamedItem("bm-path").value : "", r.animType = i.getNamedItem("data-anim-type") ? i.getNamedItem("data-anim-type").value : i.getNamedItem("data-bm-type") ? i.getNamedItem("data-bm-type").value : i.getNamedItem("bm-type") ? i.getNamedItem("bm-type").value : i.getNamedItem("data-bm-renderer") ? i.getNamedItem("data-bm-renderer").value : i.getNamedItem("bm-renderer") ? i.getNamedItem("bm-renderer").value : getRegisteredRenderer() || "canvas";
            var s = i.getNamedItem("data-anim-loop") ? i.getNamedItem("data-anim-loop").value : i.getNamedItem("data-bm-loop") ? i.getNamedItem("data-bm-loop").value : i.getNamedItem("bm-loop") ? i.getNamedItem("bm-loop").value : "";
            s === "false" ? r.loop = !1 : s === "true" ? r.loop = !0 : s !== "" && (r.loop = parseInt(s, 10));
            var n = i.getNamedItem("data-anim-autoplay") ? i.getNamedItem("data-anim-autoplay").value : i.getNamedItem("data-bm-autoplay") ? i.getNamedItem("data-bm-autoplay").value : i.getNamedItem("bm-autoplay") ? i.getNamedItem("bm-autoplay").value : !0;
            r.autoplay = n !== "false", r.name = i.getNamedItem("data-name") ? i.getNamedItem("data-name").value : i.getNamedItem("data-bm-name") ? i.getNamedItem("data-bm-name").value : i.getNamedItem("bm-name") ? i.getNamedItem("bm-name").value : "";
            var a = i.getNamedItem("data-anim-prerender") ? i.getNamedItem("data-anim-prerender").value : i.getNamedItem("data-bm-prerender") ? i.getNamedItem("data-bm-prerender").value : i.getNamedItem("bm-prerender") ? i.getNamedItem("bm-prerender").value : "";
            a === "false" && (r.prerender = !1), r.path ? this.setParams(r) : this.trigger("destroy")
        }, AnimationItem.prototype.includeLayers = function(t) {
            t.op > this.animationData.op && (this.animationData.op = t.op, this.totalFrames = Math.floor(t.op - this.animationData.ip));
            var e = this.animationData.layers,
                r, i = e.length,
                s = t.layers,
                n, a = s.length;
            for (n = 0; n < a; n += 1)
                for (r = 0; r < i;) {
                    if (e[r].id === s[n].id) {
                        e[r] = s[n];
                        break
                    }
                    r += 1
                }
            if ((t.chars || t.fonts) && (this.renderer.globalData.fontManager.addChars(t.chars), this.renderer.globalData.fontManager.addFonts(t.fonts, this.renderer.globalData.defs)), t.assets)
                for (i = t.assets.length, r = 0; r < i; r += 1) this.animationData.assets.push(t.assets[r]);
            this.animationData.__complete = !1, dataManager.completeAnimation(this.animationData, this.onSegmentComplete)
        }, AnimationItem.prototype.onSegmentComplete = function(t) {
            this.animationData = t;
            var e = getExpressionsPlugin();
            e && e.initExpressions(this), this.loadNextSegment()
        }, AnimationItem.prototype.loadNextSegment = function() {
            var t = this.animationData.segments;
            if (!t || t.length === 0 || !this.autoloadSegments) {
                this.trigger("data_ready"), this.timeCompleted = this.totalFrames;
                return
            }
            var e = t.shift();
            this.timeCompleted = e.time * this.frameRate;
            var r = this.path + this.fileName + "_" + this.segmentPos + ".json";
            this.segmentPos += 1, dataManager.loadData(r, this.includeLayers.bind(this), (function() {
                this.trigger("data_failed")
            }).bind(this))
        }, AnimationItem.prototype.loadSegments = function() {
            var t = this.animationData.segments;
            t || (this.timeCompleted = this.totalFrames), this.loadNextSegment()
        }, AnimationItem.prototype.imagesLoaded = function() {
            this.trigger("loaded_images"), this.checkLoaded()
        }, AnimationItem.prototype.preloadImages = function() {
            this.imagePreloader.setAssetsPath(this.assetsPath), this.imagePreloader.setPath(this.path), this.imagePreloader.loadAssets(this.animationData.assets, this.imagesLoaded.bind(this))
        }, AnimationItem.prototype.configAnimation = function(t) {
            if (this.renderer) try {
                this.animationData = t, this.initialSegment ? (this.totalFrames = Math.floor(this.initialSegment[1] - this.initialSegment[0]), this.firstFrame = Math.round(this.initialSegment[0])) : (this.totalFrames = Math.floor(this.animationData.op - this.animationData.ip), this.firstFrame = Math.round(this.animationData.ip)), this.renderer.configAnimation(t), t.assets || (t.assets = []), this.assets = this.animationData.assets, this.frameRate = this.animationData.fr, this.frameMult = this.animationData.fr / 1e3, this.renderer.searchExtraCompositions(t.assets), this.markers = markerParser(t.markers || []), this.trigger("config_ready"), this.preloadImages(), this.loadSegments(), this.updaFrameModifier(), this.waitForFontsLoaded(), this.isPaused && this.audioController.pause()
            } catch (e) {
                this.triggerConfigError(e)
            }
        }, AnimationItem.prototype.waitForFontsLoaded = function() {
            this.renderer && (this.renderer.globalData.fontManager.isLoaded ? this.checkLoaded() : setTimeout(this.waitForFontsLoaded.bind(this), 20))
        }, AnimationItem.prototype.checkLoaded = function() {
            if (!this.isLoaded && this.renderer.globalData.fontManager.isLoaded && (this.imagePreloader.loadedImages() || this.renderer.rendererType !== "canvas") && this.imagePreloader.loadedFootages()) {
                this.isLoaded = !0;
                var t = getExpressionsPlugin();
                t && t.initExpressions(this), this.renderer.initItems(), setTimeout((function() {
                    this.trigger("DOMLoaded")
                }).bind(this), 0), this.gotoFrame(), this.autoplay && this.play()
            }
        }, AnimationItem.prototype.resize = function(t, e) {
            var r = typeof t == "number" ? t : void 0,
                i = typeof e == "number" ? e : void 0;
            this.renderer.updateContainerSize(r, i)
        }, AnimationItem.prototype.setSubframe = function(t) {
            this.isSubframeEnabled = !!t
        }, AnimationItem.prototype.gotoFrame = function() {
            this.currentFrame = this.isSubframeEnabled ? this.currentRawFrame : ~~this.currentRawFrame, this.timeCompleted !== this.totalFrames && this.currentFrame > this.timeCompleted && (this.currentFrame = this.timeCompleted), this.trigger("enterFrame"), this.renderFrame(), this.trigger("drawnFrame")
        }, AnimationItem.prototype.renderFrame = function() {
            if (!(this.isLoaded === !1 || !this.renderer)) try {
                this.expressionsPlugin && this.expressionsPlugin.resetFrame(), this.renderer.renderFrame(this.currentFrame + this.firstFrame)
            } catch (t) {
                this.triggerRenderFrameError(t)
            }
        }, AnimationItem.prototype.play = function(t) {
            t && this.name !== t || this.isPaused === !0 && (this.isPaused = !1, this.trigger("_play"), this.audioController.resume(), this._idle && (this._idle = !1, this.trigger("_active")))
        }, AnimationItem.prototype.pause = function(t) {
            t && this.name !== t || this.isPaused === !1 && (this.isPaused = !0, this.trigger("_pause"), this._idle = !0, this.trigger("_idle"), this.audioController.pause())
        }, AnimationItem.prototype.togglePause = function(t) {
            t && this.name !== t || (this.isPaused === !0 ? this.play() : this.pause())
        }, AnimationItem.prototype.stop = function(t) {
            t && this.name !== t || (this.pause(), this.playCount = 0, this._completedLoop = !1, this.setCurrentRawFrameValue(0))
        }, AnimationItem.prototype.getMarkerData = function(t) {
            for (var e, r = 0; r < this.markers.length; r += 1)
                if (e = this.markers[r], e.payload && e.payload.name === t) return e;
            return null
        }, AnimationItem.prototype.goToAndStop = function(t, e, r) {
            if (!(r && this.name !== r)) {
                var i = Number(t);
                if (isNaN(i)) {
                    var s = this.getMarkerData(t);
                    s && this.goToAndStop(s.time, !0)
                } else e ? this.setCurrentRawFrameValue(t) : this.setCurrentRawFrameValue(t * this.frameModifier);
                this.pause()
            }
        }, AnimationItem.prototype.goToAndPlay = function(t, e, r) {
            if (!(r && this.name !== r)) {
                var i = Number(t);
                if (isNaN(i)) {
                    var s = this.getMarkerData(t);
                    s && (s.duration ? this.playSegments([s.time, s.time + s.duration], !0) : this.goToAndStop(s.time, !0))
                } else this.goToAndStop(i, e, r);
                this.play()
            }
        }, AnimationItem.prototype.advanceTime = function(t) {
            if (!(this.isPaused === !0 || this.isLoaded === !1)) {
                var e = this.currentRawFrame + t * this.frameModifier,
                    r = !1;
                e >= this.totalFrames - 1 && this.frameModifier > 0 ? !this.loop || this.playCount === this.loop ? this.checkSegments(e > this.totalFrames ? e % this.totalFrames : 0) || (r = !0, e = this.totalFrames - 1) : e >= this.totalFrames ? (this.playCount += 1, this.checkSegments(e % this.totalFrames) || (this.setCurrentRawFrameValue(e % this.totalFrames), this._completedLoop = !0, this.trigger("loopComplete"))) : this.setCurrentRawFrameValue(e) : e < 0 ? this.checkSegments(e % this.totalFrames) || (this.loop && !(this.playCount-- <= 0 && this.loop !== !0) ? (this.setCurrentRawFrameValue(this.totalFrames + e % this.totalFrames), this._completedLoop ? this.trigger("loopComplete") : this._completedLoop = !0) : (r = !0, e = 0)) : this.setCurrentRawFrameValue(e), r && (this.setCurrentRawFrameValue(e), this.pause(), this.trigger("complete"))
            }
        }, AnimationItem.prototype.adjustSegment = function(t, e) {
            this.playCount = 0, t[1] < t[0] ? (this.frameModifier > 0 && (this.playSpeed < 0 ? this.setSpeed(-this.playSpeed) : this.setDirection(-1)), this.totalFrames = t[0] - t[1], this.timeCompleted = this.totalFrames, this.firstFrame = t[1], this.setCurrentRawFrameValue(this.totalFrames - .001 - e)) : t[1] > t[0] && (this.frameModifier < 0 && (this.playSpeed < 0 ? this.setSpeed(-this.playSpeed) : this.setDirection(1)), this.totalFrames = t[1] - t[0], this.timeCompleted = this.totalFrames, this.firstFrame = t[0], this.setCurrentRawFrameValue(.001 + e)), this.trigger("segmentStart")
        }, AnimationItem.prototype.setSegment = function(t, e) {
            var r = -1;
            this.isPaused && (this.currentRawFrame + this.firstFrame < t ? r = t : this.currentRawFrame + this.firstFrame > e && (r = e - t)), this.firstFrame = t, this.totalFrames = e - t, this.timeCompleted = this.totalFrames, r !== -1 && this.goToAndStop(r, !0)
        }, AnimationItem.prototype.playSegments = function(t, e) {
            if (e && (this.segments.length = 0), _typeof$4(t[0]) === "object") {
                var r, i = t.length;
                for (r = 0; r < i; r += 1) this.segments.push(t[r])
            } else this.segments.push(t);
            this.segments.length && e && this.adjustSegment(this.segments.shift(), 0), this.isPaused && this.play()
        }, AnimationItem.prototype.resetSegments = function(t) {
            this.segments.length = 0, this.segments.push([this.animationData.ip, this.animationData.op]), t && this.checkSegments(0)
        }, AnimationItem.prototype.checkSegments = function(t) {
            return this.segments.length ? (this.adjustSegment(this.segments.shift(), t), !0) : !1
        }, AnimationItem.prototype.destroy = function(t) {
            t && this.name !== t || !this.renderer || (this.renderer.destroy(), this.imagePreloader.destroy(), this.trigger("destroy"), this._cbs = null, this.onEnterFrame = null, this.onLoopComplete = null, this.onComplete = null, this.onSegmentStart = null, this.onDestroy = null, this.renderer = null, this.expressionsPlugin = null, this.imagePreloader = null, this.projectInterface = null)
        }, AnimationItem.prototype.setCurrentRawFrameValue = function(t) {
            this.currentRawFrame = t, this.gotoFrame()
        }, AnimationItem.prototype.setSpeed = function(t) {
            this.playSpeed = t, this.updaFrameModifier()
        }, AnimationItem.prototype.setDirection = function(t) {
            this.playDirection = t < 0 ? -1 : 1, this.updaFrameModifier()
        }, AnimationItem.prototype.setLoop = function(t) {
            this.loop = t
        }, AnimationItem.prototype.setVolume = function(t, e) {
            e && this.name !== e || this.audioController.setVolume(t)
        }, AnimationItem.prototype.getVolume = function() {
            return this.audioController.getVolume()
        }, AnimationItem.prototype.mute = function(t) {
            t && this.name !== t || this.audioController.mute()
        }, AnimationItem.prototype.unmute = function(t) {
            t && this.name !== t || this.audioController.unmute()
        }, AnimationItem.prototype.updaFrameModifier = function() {
            this.frameModifier = this.frameMult * this.playSpeed * this.playDirection, this.audioController.setRate(this.playSpeed * this.playDirection)
        }, AnimationItem.prototype.getPath = function() {
            return this.path
        }, AnimationItem.prototype.getAssetsPath = function(t) {
            var e = "";
            if (t.e) e = t.p;
            else if (this.assetsPath) {
                var r = t.p;
                r.indexOf("images/") !== -1 && (r = r.split("/")[1]), e = this.assetsPath + r
            } else e = this.path, e += t.u ? t.u : "", e += t.p;
            return e
        }, AnimationItem.prototype.getAssetData = function(t) {
            for (var e = 0, r = this.assets.length; e < r;) {
                if (t === this.assets[e].id) return this.assets[e];
                e += 1
            }
            return null
        }, AnimationItem.prototype.hide = function() {
            this.renderer.hide()
        }, AnimationItem.prototype.show = function() {
            this.renderer.show()
        }, AnimationItem.prototype.getDuration = function(t) {
            return t ? this.totalFrames : this.totalFrames / this.frameRate
        }, AnimationItem.prototype.updateDocumentData = function(t, e, r) {
            try {
                var i = this.renderer.getElementByPath(t);
                i.updateDocumentData(e, r)
            } catch {}
        }, AnimationItem.prototype.trigger = function(t) {
            if (this._cbs && this._cbs[t]) switch (t) {
                case "enterFrame":
                    this.triggerEvent(t, new BMEnterFrameEvent(t, this.currentFrame, this.totalFrames, this.frameModifier));
                    break;
                case "drawnFrame":
                    this.drawnFrameEvent.currentTime = this.currentFrame, this.drawnFrameEvent.totalTime = this.totalFrames, this.drawnFrameEvent.direction = this.frameModifier, this.triggerEvent(t, this.drawnFrameEvent);
                    break;
                case "loopComplete":
                    this.triggerEvent(t, new BMCompleteLoopEvent(t, this.loop, this.playCount, this.frameMult));
                    break;
                case "complete":
                    this.triggerEvent(t, new BMCompleteEvent(t, this.frameMult));
                    break;
                case "segmentStart":
                    this.triggerEvent(t, new BMSegmentStartEvent(t, this.firstFrame, this.totalFrames));
                    break;
                case "destroy":
                    this.triggerEvent(t, new BMDestroyEvent(t, this));
                    break;
                default:
                    this.triggerEvent(t)
            }
            t === "enterFrame" && this.onEnterFrame && this.onEnterFrame.call(this, new BMEnterFrameEvent(t, this.currentFrame, this.totalFrames, this.frameMult)), t === "loopComplete" && this.onLoopComplete && this.onLoopComplete.call(this, new BMCompleteLoopEvent(t, this.loop, this.playCount, this.frameMult)), t === "complete" && this.onComplete && this.onComplete.call(this, new BMCompleteEvent(t, this.frameMult)), t === "segmentStart" && this.onSegmentStart && this.onSegmentStart.call(this, new BMSegmentStartEvent(t, this.firstFrame, this.totalFrames)), t === "destroy" && this.onDestroy && this.onDestroy.call(this, new BMDestroyEvent(t, this))
        }, AnimationItem.prototype.triggerRenderFrameError = function(t) {
            var e = new BMRenderFrameErrorEvent(t, this.currentFrame);
            this.triggerEvent("error", e), this.onError && this.onError.call(this, e)
        }, AnimationItem.prototype.triggerConfigError = function(t) {
            var e = new BMConfigErrorEvent(t, this.currentFrame);
            this.triggerEvent("error", e), this.onError && this.onError.call(this, e)
        };
        var animationManager = function() {
                var t = {},
                    e = [],
                    r = 0,
                    i = 0,
                    s = 0,
                    n = !0,
                    a = !1;

                function h(x) {
                    for (var T = 0, g = x.target; T < i;) e[T].animation === g && (e.splice(T, 1), T -= 1, i -= 1, g.isPaused || _()), T += 1
                }

                function o(x, T) {
                    if (!x) return null;
                    for (var g = 0; g < i;) {
                        if (e[g].elem === x && e[g].elem !== null) return e[g].animation;
                        g += 1
                    }
                    var S = new AnimationItem;
                    return p(S, x), S.setData(x, T), S
                }

                function l() {
                    var x, T = e.length,
                        g = [];
                    for (x = 0; x < T; x += 1) g.push(e[x].animation);
                    return g
                }

                function u() {
                    s += 1, V()
                }

                function _() {
                    s -= 1
                }

                function p(x, T) {
                    x.addEventListener("destroy", h), x.addEventListener("_active", u), x.addEventListener("_idle", _), e.push({
                        elem: T,
                        animation: x
                    }), i += 1
                }

                function b(x) {
                    var T = new AnimationItem;
                    return p(T, null), T.setParams(x), T
                }

                function y(x, T) {
                    var g;
                    for (g = 0; g < i; g += 1) e[g].animation.setSpeed(x, T)
                }

                function d(x, T) {
                    var g;
                    for (g = 0; g < i; g += 1) e[g].animation.setDirection(x, T)
                }

                function E(x) {
                    var T;
                    for (T = 0; T < i; T += 1) e[T].animation.play(x)
                }

                function c(x) {
                    var T = x - r,
                        g;
                    for (g = 0; g < i; g += 1) e[g].animation.advanceTime(T);
                    r = x, s && !a ? window.requestAnimationFrame(c) : n = !0
                }

                function m(x) {
                    r = x, window.requestAnimationFrame(c)
                }

                function f(x) {
                    var T;
                    for (T = 0; T < i; T += 1) e[T].animation.pause(x)
                }

                function v(x, T, g) {
                    var S;
                    for (S = 0; S < i; S += 1) e[S].animation.goToAndStop(x, T, g)
                }

                function P(x) {
                    var T;
                    for (T = 0; T < i; T += 1) e[T].animation.stop(x)
                }

                function C(x) {
                    var T;
                    for (T = 0; T < i; T += 1) e[T].animation.togglePause(x)
                }

                function A(x) {
                    var T;
                    for (T = i - 1; T >= 0; T -= 1) e[T].animation.destroy(x)
                }

                function M(x, T, g) {
                    var S = [].concat([].slice.call(document.getElementsByClassName("lottie")), [].slice.call(document.getElementsByClassName("bodymovin"))),
                        k, F = S.length;
                    for (k = 0; k < F; k += 1) g && S[k].setAttribute("data-bm-type", g), o(S[k], x);
                    if (T && F === 0) {
                        g || (g = "svg");
                        var D = document.getElementsByTagName("body")[0];
                        D.innerText = "";
                        var N = createTag("div");
                        N.style.width = "100%", N.style.height = "100%", N.setAttribute("data-bm-type", g), D.appendChild(N), o(N, x)
                    }
                }

                function I() {
                    var x;
                    for (x = 0; x < i; x += 1) e[x].animation.resize()
                }

                function V() {
                    !a && s && n && (window.requestAnimationFrame(m), n = !1)
                }

                function R() {
                    a = !0
                }

                function L() {
                    a = !1, V()
                }

                function O(x, T) {
                    var g;
                    for (g = 0; g < i; g += 1) e[g].animation.setVolume(x, T)
                }

                function B(x) {
                    var T;
                    for (T = 0; T < i; T += 1) e[T].animation.mute(x)
                }

                function w(x) {
                    var T;
                    for (T = 0; T < i; T += 1) e[T].animation.unmute(x)
                }
                return t.registerAnimation = o, t.loadAnimation = b, t.setSpeed = y, t.setDirection = d, t.play = E, t.pause = f, t.stop = P, t.togglePause = C, t.searchAnimations = M, t.resize = I, t.goToAndStop = v, t.destroy = A, t.freeze = R, t.unfreeze = L, t.setVolume = O, t.mute = B, t.unmute = w, t.getRegisteredAnimations = l, t
            }(),
            BezierFactory = function() {
                var t = {};
                t.getBezierEasing = r;
                var e = {};

                function r(m, f, v, P, C) {
                    var A = C || ("bez_" + m + "_" + f + "_" + v + "_" + P).replace(/\./g, "p");
                    if (e[A]) return e[A];
                    var M = new c([m, f, v, P]);
                    return e[A] = M, M
                }
                var i = 4,
                    s = .001,
                    n = 1e-7,
                    a = 10,
                    h = 11,
                    o = 1 / (h - 1),
                    l = typeof Float32Array == "function";

                function u(m, f) {
                    return 1 - 3 * f + 3 * m
                }

                function _(m, f) {
                    return 3 * f - 6 * m
                }

                function p(m) {
                    return 3 * m
                }

                function b(m, f, v) {
                    return ((u(f, v) * m + _(f, v)) * m + p(f)) * m
                }

                function y(m, f, v) {
                    return 3 * u(f, v) * m * m + 2 * _(f, v) * m + p(f)
                }

                function d(m, f, v, P, C) {
                    var A, M, I = 0;
                    do M = f + (v - f) / 2, A = b(M, P, C) - m, A > 0 ? v = M : f = M; while (Math.abs(A) > n && ++I < a);
                    return M
                }

                function E(m, f, v, P) {
                    for (var C = 0; C < i; ++C) {
                        var A = y(f, v, P);
                        if (A === 0) return f;
                        var M = b(f, v, P) - m;
                        f -= M / A
                    }
                    return f
                }

                function c(m) {
                    this._p = m, this._mSampleValues = l ? new Float32Array(h) : new Array(h), this._precomputed = !1, this.get = this.get.bind(this)
                }
                return c.prototype = {
                    get: function(f) {
                        var v = this._p[0],
                            P = this._p[1],
                            C = this._p[2],
                            A = this._p[3];
                        return this._precomputed || this._precompute(), v === P && C === A ? f : f === 0 ? 0 : f === 1 ? 1 : b(this._getTForX(f), P, A)
                    },
                    _precompute: function() {
                        var f = this._p[0],
                            v = this._p[1],
                            P = this._p[2],
                            C = this._p[3];
                        this._precomputed = !0, (f !== v || P !== C) && this._calcSampleValues()
                    },
                    _calcSampleValues: function() {
                        for (var f = this._p[0], v = this._p[2], P = 0; P < h; ++P) this._mSampleValues[P] = b(P * o, f, v)
                    },
                    _getTForX: function(f) {
                        for (var v = this._p[0], P = this._p[2], C = this._mSampleValues, A = 0, M = 1, I = h - 1; M !== I && C[M] <= f; ++M) A += o;
                        --M;
                        var V = (f - C[M]) / (C[M + 1] - C[M]),
                            R = A + V * o,
                            L = y(R, v, P);
                        return L >= s ? E(f, R, v, P) : L === 0 ? R : d(f, A, A + o, v, P)
                    }
                }, t
            }(),
            pooling = function() {
                function t(e) {
                    return e.concat(createSizedArray(e.length))
                }
                return {
                    double: t
                }
            }(),
            poolFactory = function() {
                return function(t, e, r) {
                    var i = 0,
                        s = t,
                        n = createSizedArray(s),
                        a = {
                            newElement: h,
                            release: o
                        };

                    function h() {
                        var l;
                        return i ? (i -= 1, l = n[i]) : l = e(), l
                    }

                    function o(l) {
                        i === s && (n = pooling.double(n), s *= 2), r && r(l), n[i] = l, i += 1
                    }
                    return a
                }
            }(),
            bezierLengthPool = function() {
                function t() {
                    return {
                        addedLength: 0,
                        percents: createTypedArray("float32", getDefaultCurveSegments()),
                        lengths: createTypedArray("float32", getDefaultCurveSegments())
                    }
                }
                return poolFactory(8, t)
            }(),
            segmentsLengthPool = function() {
                function t() {
                    return {
                        lengths: [],
                        totalLength: 0
                    }
                }

                function e(r) {
                    var i, s = r.lengths.length;
                    for (i = 0; i < s; i += 1) bezierLengthPool.release(r.lengths[i]);
                    r.lengths.length = 0
                }
                return poolFactory(8, t, e)
            }();

        function bezFunction() {
            var t = Math;

            function e(p, b, y, d, E, c) {
                var m = p * d + b * E + y * c - E * d - c * p - y * b;
                return m > -.001 && m < .001
            }

            function r(p, b, y, d, E, c, m, f, v) {
                if (y === 0 && c === 0 && v === 0) return e(p, b, d, E, m, f);
                var P = t.sqrt(t.pow(d - p, 2) + t.pow(E - b, 2) + t.pow(c - y, 2)),
                    C = t.sqrt(t.pow(m - p, 2) + t.pow(f - b, 2) + t.pow(v - y, 2)),
                    A = t.sqrt(t.pow(m - d, 2) + t.pow(f - E, 2) + t.pow(v - c, 2)),
                    M;
                return P > C ? P > A ? M = P - C - A : M = A - C - P : A > C ? M = A - C - P : M = C - P - A, M > -1e-4 && M < 1e-4
            }
            var i = function() {
                return function(p, b, y, d) {
                    var E = getDefaultCurveSegments(),
                        c, m, f, v, P, C = 0,
                        A, M = [],
                        I = [],
                        V = bezierLengthPool.newElement();
                    for (f = y.length, c = 0; c < E; c += 1) {
                        for (P = c / (E - 1), A = 0, m = 0; m < f; m += 1) v = bmPow(1 - P, 3) * p[m] + 3 * bmPow(1 - P, 2) * P * y[m] + 3 * (1 - P) * bmPow(P, 2) * d[m] + bmPow(P, 3) * b[m], M[m] = v, I[m] !== null && (A += bmPow(M[m] - I[m], 2)), I[m] = M[m];
                        A && (A = bmSqrt(A), C += A), V.percents[c] = P, V.lengths[c] = C
                    }
                    return V.addedLength = C, V
                }
            }();

            function s(p) {
                var b = segmentsLengthPool.newElement(),
                    y = p.c,
                    d = p.v,
                    E = p.o,
                    c = p.i,
                    m, f = p._length,
                    v = b.lengths,
                    P = 0;
                for (m = 0; m < f - 1; m += 1) v[m] = i(d[m], d[m + 1], E[m], c[m + 1]), P += v[m].addedLength;
                return y && f && (v[m] = i(d[m], d[0], E[m], c[0]), P += v[m].addedLength), b.totalLength = P, b
            }

            function n(p) {
                this.segmentLength = 0, this.points = new Array(p)
            }

            function a(p, b) {
                this.partialLength = p, this.point = b
            }
            var h = function() {
                var p = {};
                return function(b, y, d, E) {
                    var c = (b[0] + "_" + b[1] + "_" + y[0] + "_" + y[1] + "_" + d[0] + "_" + d[1] + "_" + E[0] + "_" + E[1]).replace(/\./g, "p");
                    if (!p[c]) {
                        var m = getDefaultCurveSegments(),
                            f, v, P, C, A, M = 0,
                            I, V, R = null;
                        b.length === 2 && (b[0] !== y[0] || b[1] !== y[1]) && e(b[0], b[1], y[0], y[1], b[0] + d[0], b[1] + d[1]) && e(b[0], b[1], y[0], y[1], y[0] + E[0], y[1] + E[1]) && (m = 2);
                        var L = new n(m);
                        for (P = d.length, f = 0; f < m; f += 1) {
                            for (V = createSizedArray(P), A = f / (m - 1), I = 0, v = 0; v < P; v += 1) C = bmPow(1 - A, 3) * b[v] + 3 * bmPow(1 - A, 2) * A * (b[v] + d[v]) + 3 * (1 - A) * bmPow(A, 2) * (y[v] + E[v]) + bmPow(A, 3) * y[v], V[v] = C, R !== null && (I += bmPow(V[v] - R[v], 2));
                            I = bmSqrt(I), M += I, L.points[f] = new a(I, V), R = V
                        }
                        L.segmentLength = M, p[c] = L
                    }
                    return p[c]
                }
            }();

            function o(p, b) {
                var y = b.percents,
                    d = b.lengths,
                    E = y.length,
                    c = bmFloor((E - 1) * p),
                    m = p * b.addedLength,
                    f = 0;
                if (c === E - 1 || c === 0 || m === d[c]) return y[c];
                for (var v = d[c] > m ? -1 : 1, P = !0; P;)
                    if (d[c] <= m && d[c + 1] > m ? (f = (m - d[c]) / (d[c + 1] - d[c]), P = !1) : c += v, c < 0 || c >= E - 1) {
                        if (c === E - 1) return y[c];
                        P = !1
                    }
                return y[c] + (y[c + 1] - y[c]) * f
            }

            function l(p, b, y, d, E, c) {
                var m = o(E, c),
                    f = 1 - m,
                    v = t.round((f * f * f * p[0] + (m * f * f + f * m * f + f * f * m) * y[0] + (m * m * f + f * m * m + m * f * m) * d[0] + m * m * m * b[0]) * 1e3) / 1e3,
                    P = t.round((f * f * f * p[1] + (m * f * f + f * m * f + f * f * m) * y[1] + (m * m * f + f * m * m + m * f * m) * d[1] + m * m * m * b[1]) * 1e3) / 1e3;
                return [v, P]
            }
            var u = createTypedArray("float32", 8);

            function _(p, b, y, d, E, c, m) {
                E < 0 ? E = 0 : E > 1 && (E = 1);
                var f = o(E, m);
                c = c > 1 ? 1 : c;
                var v = o(c, m),
                    P, C = p.length,
                    A = 1 - f,
                    M = 1 - v,
                    I = A * A * A,
                    V = f * A * A * 3,
                    R = f * f * A * 3,
                    L = f * f * f,
                    O = A * A * M,
                    B = f * A * M + A * f * M + A * A * v,
                    w = f * f * M + A * f * v + f * A * v,
                    x = f * f * v,
                    T = A * M * M,
                    g = f * M * M + A * v * M + A * M * v,
                    S = f * v * M + A * v * v + f * M * v,
                    k = f * v * v,
                    F = M * M * M,
                    D = v * M * M + M * v * M + M * M * v,
                    N = v * v * M + M * v * v + v * M * v,
                    z = v * v * v;
                for (P = 0; P < C; P += 1) u[P * 4] = t.round((I * p[P] + V * y[P] + R * d[P] + L * b[P]) * 1e3) / 1e3, u[P * 4 + 1] = t.round((O * p[P] + B * y[P] + w * d[P] + x * b[P]) * 1e3) / 1e3, u[P * 4 + 2] = t.round((T * p[P] + g * y[P] + S * d[P] + k * b[P]) * 1e3) / 1e3, u[P * 4 + 3] = t.round((F * p[P] + D * y[P] + N * d[P] + z * b[P]) * 1e3) / 1e3;
                return u
            }
            return {
                getSegmentsLength: s,
                getNewSegment: _,
                getPointInSegment: l,
                buildBezierData: h,
                pointOnLine2D: e,
                pointOnLine3D: r
            }
        }
        var bez = bezFunction(),
            initFrame = initialDefaultFrame,
            mathAbs = Math.abs;

        function interpolateValue(t, e) {
            var r = this.offsetTime,
                i;
            this.propType === "multidimensional" && (i = createTypedArray("float32", this.pv.length));
            for (var s = e.lastIndex, n = s, a = this.keyframes.length - 1, h = !0, o, l, u; h;) {
                if (o = this.keyframes[n], l = this.keyframes[n + 1], n === a - 1 && t >= l.t - r) {
                    o.h && (o = l), s = 0;
                    break
                }
                if (l.t - r > t) {
                    s = n;
                    break
                }
                n < a - 1 ? n += 1 : (s = 0, h = !1)
            }
            u = this.keyframesMetadata[n] || {};
            var _, p, b, y, d, E, c = l.t - r,
                m = o.t - r,
                f;
            if (o.to) {
                u.bezierData || (u.bezierData = bez.buildBezierData(o.s, l.s || o.e, o.to, o.ti));
                var v = u.bezierData;
                if (t >= c || t < m) {
                    var P = t >= c ? v.points.length - 1 : 0;
                    for (p = v.points[P].point.length, _ = 0; _ < p; _ += 1) i[_] = v.points[P].point[_]
                } else {
                    u.__fnct ? E = u.__fnct : (E = BezierFactory.getBezierEasing(o.o.x, o.o.y, o.i.x, o.i.y, o.n).get, u.__fnct = E), b = E((t - m) / (c - m));
                    var C = v.segmentLength * b,
                        A, M = e.lastFrame < t && e._lastKeyframeIndex === n ? e._lastAddedLength : 0;
                    for (d = e.lastFrame < t && e._lastKeyframeIndex === n ? e._lastPoint : 0, h = !0, y = v.points.length; h;) {
                        if (M += v.points[d].partialLength, C === 0 || b === 0 || d === v.points.length - 1) {
                            for (p = v.points[d].point.length, _ = 0; _ < p; _ += 1) i[_] = v.points[d].point[_];
                            break
                        } else if (C >= M && C < M + v.points[d + 1].partialLength) {
                            for (A = (C - M) / v.points[d + 1].partialLength, p = v.points[d].point.length, _ = 0; _ < p; _ += 1) i[_] = v.points[d].point[_] + (v.points[d + 1].point[_] - v.points[d].point[_]) * A;
                            break
                        }
                        d < y - 1 ? d += 1 : h = !1
                    }
                    e._lastPoint = d, e._lastAddedLength = M - v.points[d].partialLength, e._lastKeyframeIndex = n
                }
            } else {
                var I, V, R, L, O;
                if (a = o.s.length, f = l.s || o.e, this.sh && o.h !== 1)
                    if (t >= c) i[0] = f[0], i[1] = f[1], i[2] = f[2];
                    else if (t <= m) i[0] = o.s[0], i[1] = o.s[1], i[2] = o.s[2];
                else {
                    var B = createQuaternion(o.s),
                        w = createQuaternion(f),
                        x = (t - m) / (c - m);
                    quaternionToEuler(i, slerp(B, w, x))
                } else
                    for (n = 0; n < a; n += 1) o.h !== 1 && (t >= c ? b = 1 : t < m ? b = 0 : (o.o.x.constructor === Array ? (u.__fnct || (u.__fnct = []), u.__fnct[n] ? E = u.__fnct[n] : (I = o.o.x[n] === void 0 ? o.o.x[0] : o.o.x[n], V = o.o.y[n] === void 0 ? o.o.y[0] : o.o.y[n], R = o.i.x[n] === void 0 ? o.i.x[0] : o.i.x[n], L = o.i.y[n] === void 0 ? o.i.y[0] : o.i.y[n], E = BezierFactory.getBezierEasing(I, V, R, L).get, u.__fnct[n] = E)) : u.__fnct ? E = u.__fnct : (I = o.o.x, V = o.o.y, R = o.i.x, L = o.i.y, E = BezierFactory.getBezierEasing(I, V, R, L).get, o.keyframeMetadata = E), b = E((t - m) / (c - m)))), f = l.s || o.e, O = o.h === 1 ? o.s[n] : o.s[n] + (f[n] - o.s[n]) * b, this.propType === "multidimensional" ? i[n] = O : i = O
            }
            return e.lastIndex = s, i
        }

        function slerp(t, e, r) {
            var i = [],
                s = t[0],
                n = t[1],
                a = t[2],
                h = t[3],
                o = e[0],
                l = e[1],
                u = e[2],
                _ = e[3],
                p, b, y, d, E;
            return b = s * o + n * l + a * u + h * _, b < 0 && (b = -b, o = -o, l = -l, u = -u, _ = -_), 1 - b > 1e-6 ? (p = Math.acos(b), y = Math.sin(p), d = Math.sin((1 - r) * p) / y, E = Math.sin(r * p) / y) : (d = 1 - r, E = r), i[0] = d * s + E * o, i[1] = d * n + E * l, i[2] = d * a + E * u, i[3] = d * h + E * _, i
        }

        function quaternionToEuler(t, e) {
            var r = e[0],
                i = e[1],
                s = e[2],
                n = e[3],
                a = Math.atan2(2 * i * n - 2 * r * s, 1 - 2 * i * i - 2 * s * s),
                h = Math.asin(2 * r * i + 2 * s * n),
                o = Math.atan2(2 * r * n - 2 * i * s, 1 - 2 * r * r - 2 * s * s);
            t[0] = a / degToRads, t[1] = h / degToRads, t[2] = o / degToRads
        }

        function createQuaternion(t) {
            var e = t[0] * degToRads,
                r = t[1] * degToRads,
                i = t[2] * degToRads,
                s = Math.cos(e / 2),
                n = Math.cos(r / 2),
                a = Math.cos(i / 2),
                h = Math.sin(e / 2),
                o = Math.sin(r / 2),
                l = Math.sin(i / 2),
                u = s * n * a - h * o * l,
                _ = h * o * a + s * n * l,
                p = h * n * a + s * o * l,
                b = s * o * a - h * n * l;
            return [_, p, b, u]
        }

        function getValueAtCurrentTime() {
            var t = this.comp.renderedFrame - this.offsetTime,
                e = this.keyframes[0].t - this.offsetTime,
                r = this.keyframes[this.keyframes.length - 1].t - this.offsetTime;
            if (!(t === this._caching.lastFrame || this._caching.lastFrame !== initFrame && (this._caching.lastFrame >= r && t >= r || this._caching.lastFrame < e && t < e))) {
                this._caching.lastFrame >= t && (this._caching._lastKeyframeIndex = -1, this._caching.lastIndex = 0);
                var i = this.interpolateValue(t, this._caching);
                this.pv = i
            }
            return this._caching.lastFrame = t, this.pv
        }

        function setVValue(t) {
            var e;
            if (this.propType === "unidimensional") e = t * this.mult, mathAbs(this.v - e) > 1e-5 && (this.v = e, this._mdf = !0);
            else
                for (var r = 0, i = this.v.length; r < i;) e = t[r] * this.mult, mathAbs(this.v[r] - e) > 1e-5 && (this.v[r] = e, this._mdf = !0), r += 1
        }

        function processEffectsSequence() {
            if (!(this.elem.globalData.frameId === this.frameId || !this.effectsSequence.length)) {
                if (this.lock) {
                    this.setVValue(this.pv);
                    return
                }
                this.lock = !0, this._mdf = this._isFirstFrame;
                var t, e = this.effectsSequence.length,
                    r = this.kf ? this.pv : this.data.k;
                for (t = 0; t < e; t += 1) r = this.effectsSequence[t](r);
                this.setVValue(r), this._isFirstFrame = !1, this.lock = !1, this.frameId = this.elem.globalData.frameId
            }
        }

        function addEffect(t) {
            this.effectsSequence.push(t), this.container.addDynamicProperty(this)
        }

        function ValueProperty(t, e, r, i) {
            this.propType = "unidimensional", this.mult = r || 1, this.data = e, this.v = r ? e.k * r : e.k, this.pv = e.k, this._mdf = !1, this.elem = t, this.container = i, this.comp = t.comp, this.k = !1, this.kf = !1, this.vel = 0, this.effectsSequence = [], this._isFirstFrame = !0, this.getValue = processEffectsSequence, this.setVValue = setVValue, this.addEffect = addEffect
        }

        function MultiDimensionalProperty(t, e, r, i) {
            this.propType = "multidimensional", this.mult = r || 1, this.data = e, this._mdf = !1, this.elem = t, this.container = i, this.comp = t.comp, this.k = !1, this.kf = !1, this.frameId = -1;
            var s, n = e.k.length;
            for (this.v = createTypedArray("float32", n), this.pv = createTypedArray("float32", n), this.vel = createTypedArray("float32", n), s = 0; s < n; s += 1) this.v[s] = e.k[s] * this.mult, this.pv[s] = e.k[s];
            this._isFirstFrame = !0, this.effectsSequence = [], this.getValue = processEffectsSequence, this.setVValue = setVValue, this.addEffect = addEffect
        }

        function KeyframedValueProperty(t, e, r, i) {
            this.propType = "unidimensional", this.keyframes = e.k, this.keyframesMetadata = [], this.offsetTime = t.data.st, this.frameId = -1, this._caching = {
                lastFrame: initFrame,
                lastIndex: 0,
                value: 0,
                _lastKeyframeIndex: -1
            }, this.k = !0, this.kf = !0, this.data = e, this.mult = r || 1, this.elem = t, this.container = i, this.comp = t.comp, this.v = initFrame, this.pv = initFrame, this._isFirstFrame = !0, this.getValue = processEffectsSequence, this.setVValue = setVValue, this.interpolateValue = interpolateValue, this.effectsSequence = [getValueAtCurrentTime.bind(this)], this.addEffect = addEffect
        }

        function KeyframedMultidimensionalProperty(t, e, r, i) {
            this.propType = "multidimensional";
            var s, n = e.k.length,
                a, h, o, l;
            for (s = 0; s < n - 1; s += 1) e.k[s].to && e.k[s].s && e.k[s + 1] && e.k[s + 1].s && (a = e.k[s].s, h = e.k[s + 1].s, o = e.k[s].to, l = e.k[s].ti, (a.length === 2 && !(a[0] === h[0] && a[1] === h[1]) && bez.pointOnLine2D(a[0], a[1], h[0], h[1], a[0] + o[0], a[1] + o[1]) && bez.pointOnLine2D(a[0], a[1], h[0], h[1], h[0] + l[0], h[1] + l[1]) || a.length === 3 && !(a[0] === h[0] && a[1] === h[1] && a[2] === h[2]) && bez.pointOnLine3D(a[0], a[1], a[2], h[0], h[1], h[2], a[0] + o[0], a[1] + o[1], a[2] + o[2]) && bez.pointOnLine3D(a[0], a[1], a[2], h[0], h[1], h[2], h[0] + l[0], h[1] + l[1], h[2] + l[2])) && (e.k[s].to = null, e.k[s].ti = null), a[0] === h[0] && a[1] === h[1] && o[0] === 0 && o[1] === 0 && l[0] === 0 && l[1] === 0 && (a.length === 2 || a[2] === h[2] && o[2] === 0 && l[2] === 0) && (e.k[s].to = null, e.k[s].ti = null));
            this.effectsSequence = [getValueAtCurrentTime.bind(this)], this.data = e, this.keyframes = e.k, this.keyframesMetadata = [], this.offsetTime = t.data.st, this.k = !0, this.kf = !0, this._isFirstFrame = !0, this.mult = r || 1, this.elem = t, this.container = i, this.comp = t.comp, this.getValue = processEffectsSequence, this.setVValue = setVValue, this.interpolateValue = interpolateValue, this.frameId = -1;
            var u = e.k[0].s.length;
            for (this.v = createTypedArray("float32", u), this.pv = createTypedArray("float32", u), s = 0; s < u; s += 1) this.v[s] = initFrame, this.pv[s] = initFrame;
            this._caching = {
                lastFrame: initFrame,
                lastIndex: 0,
                value: createTypedArray("float32", u)
            }, this.addEffect = addEffect
        }
        var PropertyFactory = function() {
            function t(r, i, s, n, a) {
                i.sid && (i = r.globalData.slotManager.getProp(i));
                var h;
                if (!i.k.length) h = new ValueProperty(r, i, n, a);
                else if (typeof i.k[0] == "number") h = new MultiDimensionalProperty(r, i, n, a);
                else switch (s) {
                    case 0:
                        h = new KeyframedValueProperty(r, i, n, a);
                        break;
                    case 1:
                        h = new KeyframedMultidimensionalProperty(r, i, n, a);
                        break
                }
                return h.effectsSequence.length && a.addDynamicProperty(h), h
            }
            var e = {
                getProp: t
            };
            return e
        }();

        function DynamicPropertyContainer() {}
        DynamicPropertyContainer.prototype = {
            addDynamicProperty: function(e) {
                this.dynamicProperties.indexOf(e) === -1 && (this.dynamicProperties.push(e), this.container.addDynamicProperty(this), this._isAnimated = !0)
            },
            iterateDynamicProperties: function() {
                this._mdf = !1;
                var e, r = this.dynamicProperties.length;
                for (e = 0; e < r; e += 1) this.dynamicProperties[e].getValue(), this.dynamicProperties[e]._mdf && (this._mdf = !0)
            },
            initDynamicPropertyContainer: function(e) {
                this.container = e, this.dynamicProperties = [], this._mdf = !1, this._isAnimated = !1
            }
        };
        var pointPool = function() {
            function t() {
                return createTypedArray("float32", 2)
            }
            return poolFactory(8, t)
        }();

        function ShapePath() {
            this.c = !1, this._length = 0, this._maxLength = 8, this.v = createSizedArray(this._maxLength), this.o = createSizedArray(this._maxLength), this.i = createSizedArray(this._maxLength)
        }
        ShapePath.prototype.setPathData = function(t, e) {
            this.c = t, this.setLength(e);
            for (var r = 0; r < e;) this.v[r] = pointPool.newElement(), this.o[r] = pointPool.newElement(), this.i[r] = pointPool.newElement(), r += 1
        }, ShapePath.prototype.setLength = function(t) {
            for (; this._maxLength < t;) this.doubleArrayLength();
            this._length = t
        }, ShapePath.prototype.doubleArrayLength = function() {
            this.v = this.v.concat(createSizedArray(this._maxLength)), this.i = this.i.concat(createSizedArray(this._maxLength)), this.o = this.o.concat(createSizedArray(this._maxLength)), this._maxLength *= 2
        }, ShapePath.prototype.setXYAt = function(t, e, r, i, s) {
            var n;
            switch (this._length = Math.max(this._length, i + 1), this._length >= this._maxLength && this.doubleArrayLength(), r) {
                case "v":
                    n = this.v;
                    break;
                case "i":
                    n = this.i;
                    break;
                case "o":
                    n = this.o;
                    break;
                default:
                    n = [];
                    break
            }(!n[i] || n[i] && !s) && (n[i] = pointPool.newElement()), n[i][0] = t, n[i][1] = e
        }, ShapePath.prototype.setTripleAt = function(t, e, r, i, s, n, a, h) {
            this.setXYAt(t, e, "v", a, h), this.setXYAt(r, i, "o", a, h), this.setXYAt(s, n, "i", a, h)
        }, ShapePath.prototype.reverse = function() {
            var t = new ShapePath;
            t.setPathData(this.c, this._length);
            var e = this.v,
                r = this.o,
                i = this.i,
                s = 0;
            this.c && (t.setTripleAt(e[0][0], e[0][1], i[0][0], i[0][1], r[0][0], r[0][1], 0, !1), s = 1);
            var n = this._length - 1,
                a = this._length,
                h;
            for (h = s; h < a; h += 1) t.setTripleAt(e[n][0], e[n][1], i[n][0], i[n][1], r[n][0], r[n][1], h, !1), n -= 1;
            return t
        }, ShapePath.prototype.length = function() {
            return this._length
        };
        var shapePool = function() {
            function t() {
                return new ShapePath
            }

            function e(s) {
                var n = s._length,
                    a;
                for (a = 0; a < n; a += 1) pointPool.release(s.v[a]), pointPool.release(s.i[a]), pointPool.release(s.o[a]), s.v[a] = null, s.i[a] = null, s.o[a] = null;
                s._length = 0, s.c = !1
            }

            function r(s) {
                var n = i.newElement(),
                    a, h = s._length === void 0 ? s.v.length : s._length;
                for (n.setLength(h), n.c = s.c, a = 0; a < h; a += 1) n.setTripleAt(s.v[a][0], s.v[a][1], s.o[a][0], s.o[a][1], s.i[a][0], s.i[a][1], a);
                return n
            }
            var i = poolFactory(4, t, e);
            return i.clone = r, i
        }();

        function ShapeCollection() {
            this._length = 0, this._maxLength = 4, this.shapes = createSizedArray(this._maxLength)
        }
        ShapeCollection.prototype.addShape = function(t) {
            this._length === this._maxLength && (this.shapes = this.shapes.concat(createSizedArray(this._maxLength)), this._maxLength *= 2), this.shapes[this._length] = t, this._length += 1
        }, ShapeCollection.prototype.releaseShapes = function() {
            var t;
            for (t = 0; t < this._length; t += 1) shapePool.release(this.shapes[t]);
            this._length = 0
        };
        var shapeCollectionPool = function() {
                var t = {
                        newShapeCollection: s,
                        release: n
                    },
                    e = 0,
                    r = 4,
                    i = createSizedArray(r);

                function s() {
                    var a;
                    return e ? (e -= 1, a = i[e]) : a = new ShapeCollection, a
                }

                function n(a) {
                    var h, o = a._length;
                    for (h = 0; h < o; h += 1) shapePool.release(a.shapes[h]);
                    a._length = 0, e === r && (i = pooling.double(i), r *= 2), i[e] = a, e += 1
                }
                return t
            }(),
            ShapePropertyFactory = function() {
                var t = -999999;

                function e(c, m, f) {
                    var v = f.lastIndex,
                        P, C, A, M, I, V, R, L, O, B = this.keyframes;
                    if (c < B[0].t - this.offsetTime) P = B[0].s[0], A = !0, v = 0;
                    else if (c >= B[B.length - 1].t - this.offsetTime) P = B[B.length - 1].s ? B[B.length - 1].s[0] : B[B.length - 2].e[0], A = !0;
                    else {
                        for (var w = v, x = B.length - 1, T = !0, g, S, k; T && (g = B[w], S = B[w + 1], !(S.t - this.offsetTime > c));) w < x - 1 ? w += 1 : T = !1;
                        if (k = this.keyframesMetadata[w] || {}, A = g.h === 1, v = w, !A) {
                            if (c >= S.t - this.offsetTime) L = 1;
                            else if (c < g.t - this.offsetTime) L = 0;
                            else {
                                var F;
                                k.__fnct ? F = k.__fnct : (F = BezierFactory.getBezierEasing(g.o.x, g.o.y, g.i.x, g.i.y).get, k.__fnct = F), L = F((c - (g.t - this.offsetTime)) / (S.t - this.offsetTime - (g.t - this.offsetTime)))
                            }
                            C = S.s ? S.s[0] : g.e[0]
                        }
                        P = g.s[0]
                    }
                    for (V = m._length, R = P.i[0].length, f.lastIndex = v, M = 0; M < V; M += 1)
                        for (I = 0; I < R; I += 1) O = A ? P.i[M][I] : P.i[M][I] + (C.i[M][I] - P.i[M][I]) * L, m.i[M][I] = O, O = A ? P.o[M][I] : P.o[M][I] + (C.o[M][I] - P.o[M][I]) * L, m.o[M][I] = O, O = A ? P.v[M][I] : P.v[M][I] + (C.v[M][I] - P.v[M][I]) * L, m.v[M][I] = O
                }

                function r() {
                    var c = this.comp.renderedFrame - this.offsetTime,
                        m = this.keyframes[0].t - this.offsetTime,
                        f = this.keyframes[this.keyframes.length - 1].t - this.offsetTime,
                        v = this._caching.lastFrame;
                    return v !== t && (v < m && c < m || v > f && c > f) || (this._caching.lastIndex = v < c ? this._caching.lastIndex : 0, this.interpolateShape(c, this.pv, this._caching)), this._caching.lastFrame = c, this.pv
                }

                function i() {
                    this.paths = this.localShapeCollection
                }

                function s(c, m) {
                    if (c._length !== m._length || c.c !== m.c) return !1;
                    var f, v = c._length;
                    for (f = 0; f < v; f += 1)
                        if (c.v[f][0] !== m.v[f][0] || c.v[f][1] !== m.v[f][1] || c.o[f][0] !== m.o[f][0] || c.o[f][1] !== m.o[f][1] || c.i[f][0] !== m.i[f][0] || c.i[f][1] !== m.i[f][1]) return !1;
                    return !0
                }

                function n(c) {
                    s(this.v, c) || (this.v = shapePool.clone(c), this.localShapeCollection.releaseShapes(), this.localShapeCollection.addShape(this.v), this._mdf = !0, this.paths = this.localShapeCollection)
                }

                function a() {
                    if (this.elem.globalData.frameId !== this.frameId) {
                        if (!this.effectsSequence.length) {
                            this._mdf = !1;
                            return
                        }
                        if (this.lock) {
                            this.setVValue(this.pv);
                            return
                        }
                        this.lock = !0, this._mdf = !1;
                        var c;
                        this.kf ? c = this.pv : this.data.ks ? c = this.data.ks.k : c = this.data.pt.k;
                        var m, f = this.effectsSequence.length;
                        for (m = 0; m < f; m += 1) c = this.effectsSequence[m](c);
                        this.setVValue(c), this.lock = !1, this.frameId = this.elem.globalData.frameId
                    }
                }

                function h(c, m, f) {
                    this.propType = "shape", this.comp = c.comp, this.container = c, this.elem = c, this.data = m, this.k = !1, this.kf = !1, this._mdf = !1;
                    var v = f === 3 ? m.pt.k : m.ks.k;
                    this.v = shapePool.clone(v), this.pv = shapePool.clone(this.v), this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.paths = this.localShapeCollection, this.paths.addShape(this.v), this.reset = i, this.effectsSequence = []
                }

                function o(c) {
                    this.effectsSequence.push(c), this.container.addDynamicProperty(this)
                }
                h.prototype.interpolateShape = e, h.prototype.getValue = a, h.prototype.setVValue = n, h.prototype.addEffect = o;

                function l(c, m, f) {
                    this.propType = "shape", this.comp = c.comp, this.elem = c, this.container = c, this.offsetTime = c.data.st, this.keyframes = f === 3 ? m.pt.k : m.ks.k, this.keyframesMetadata = [], this.k = !0, this.kf = !0;
                    var v = this.keyframes[0].s[0].i.length;
                    this.v = shapePool.newElement(), this.v.setPathData(this.keyframes[0].s[0].c, v), this.pv = shapePool.clone(this.v), this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.paths = this.localShapeCollection, this.paths.addShape(this.v), this.lastFrame = t, this.reset = i, this._caching = {
                        lastFrame: t,
                        lastIndex: 0
                    }, this.effectsSequence = [r.bind(this)]
                }
                l.prototype.getValue = a, l.prototype.interpolateShape = e, l.prototype.setVValue = n, l.prototype.addEffect = o;
                var u = function() {
                        var c = roundCorner;

                        function m(f, v) {
                            this.v = shapePool.newElement(), this.v.setPathData(!0, 4), this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.paths = this.localShapeCollection, this.localShapeCollection.addShape(this.v), this.d = v.d, this.elem = f, this.comp = f.comp, this.frameId = -1, this.initDynamicPropertyContainer(f), this.p = PropertyFactory.getProp(f, v.p, 1, 0, this), this.s = PropertyFactory.getProp(f, v.s, 1, 0, this), this.dynamicProperties.length ? this.k = !0 : (this.k = !1, this.convertEllToPath())
                        }
                        return m.prototype = {
                            reset: i,
                            getValue: function() {
                                this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties(), this._mdf && this.convertEllToPath())
                            },
                            convertEllToPath: function() {
                                var v = this.p.v[0],
                                    P = this.p.v[1],
                                    C = this.s.v[0] / 2,
                                    A = this.s.v[1] / 2,
                                    M = this.d !== 3,
                                    I = this.v;
                                I.v[0][0] = v, I.v[0][1] = P - A, I.v[1][0] = M ? v + C : v - C, I.v[1][1] = P, I.v[2][0] = v, I.v[2][1] = P + A, I.v[3][0] = M ? v - C : v + C, I.v[3][1] = P, I.i[0][0] = M ? v - C * c : v + C * c, I.i[0][1] = P - A, I.i[1][0] = M ? v + C : v - C, I.i[1][1] = P - A * c, I.i[2][0] = M ? v + C * c : v - C * c, I.i[2][1] = P + A, I.i[3][0] = M ? v - C : v + C, I.i[3][1] = P + A * c, I.o[0][0] = M ? v + C * c : v - C * c, I.o[0][1] = P - A, I.o[1][0] = M ? v + C : v - C, I.o[1][1] = P + A * c, I.o[2][0] = M ? v - C * c : v + C * c, I.o[2][1] = P + A, I.o[3][0] = M ? v - C : v + C, I.o[3][1] = P - A * c
                            }
                        }, extendPrototype([DynamicPropertyContainer], m), m
                    }(),
                    _ = function() {
                        function c(m, f) {
                            this.v = shapePool.newElement(), this.v.setPathData(!0, 0), this.elem = m, this.comp = m.comp, this.data = f, this.frameId = -1, this.d = f.d, this.initDynamicPropertyContainer(m), f.sy === 1 ? (this.ir = PropertyFactory.getProp(m, f.ir, 0, 0, this), this.is = PropertyFactory.getProp(m, f.is, 0, .01, this), this.convertToPath = this.convertStarToPath) : this.convertToPath = this.convertPolygonToPath, this.pt = PropertyFactory.getProp(m, f.pt, 0, 0, this), this.p = PropertyFactory.getProp(m, f.p, 1, 0, this), this.r = PropertyFactory.getProp(m, f.r, 0, degToRads, this), this.or = PropertyFactory.getProp(m, f.or, 0, 0, this), this.os = PropertyFactory.getProp(m, f.os, 0, .01, this), this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.localShapeCollection.addShape(this.v), this.paths = this.localShapeCollection, this.dynamicProperties.length ? this.k = !0 : (this.k = !1, this.convertToPath())
                        }
                        return c.prototype = {
                            reset: i,
                            getValue: function() {
                                this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties(), this._mdf && this.convertToPath())
                            },
                            convertStarToPath: function() {
                                var f = Math.floor(this.pt.v) * 2,
                                    v = Math.PI * 2 / f,
                                    P = !0,
                                    C = this.or.v,
                                    A = this.ir.v,
                                    M = this.os.v,
                                    I = this.is.v,
                                    V = 2 * Math.PI * C / (f * 2),
                                    R = 2 * Math.PI * A / (f * 2),
                                    L, O, B, w, x = -Math.PI / 2;
                                x += this.r.v;
                                var T = this.data.d === 3 ? -1 : 1;
                                for (this.v._length = 0, L = 0; L < f; L += 1) {
                                    O = P ? C : A, B = P ? M : I, w = P ? V : R;
                                    var g = O * Math.cos(x),
                                        S = O * Math.sin(x),
                                        k = g === 0 && S === 0 ? 0 : S / Math.sqrt(g * g + S * S),
                                        F = g === 0 && S === 0 ? 0 : -g / Math.sqrt(g * g + S * S);
                                    g += +this.p.v[0], S += +this.p.v[1], this.v.setTripleAt(g, S, g - k * w * B * T, S - F * w * B * T, g + k * w * B * T, S + F * w * B * T, L, !0), P = !P, x += v * T
                                }
                            },
                            convertPolygonToPath: function() {
                                var f = Math.floor(this.pt.v),
                                    v = Math.PI * 2 / f,
                                    P = this.or.v,
                                    C = this.os.v,
                                    A = 2 * Math.PI * P / (f * 4),
                                    M, I = -Math.PI * .5,
                                    V = this.data.d === 3 ? -1 : 1;
                                for (I += this.r.v, this.v._length = 0, M = 0; M < f; M += 1) {
                                    var R = P * Math.cos(I),
                                        L = P * Math.sin(I),
                                        O = R === 0 && L === 0 ? 0 : L / Math.sqrt(R * R + L * L),
                                        B = R === 0 && L === 0 ? 0 : -R / Math.sqrt(R * R + L * L);
                                    R += +this.p.v[0], L += +this.p.v[1], this.v.setTripleAt(R, L, R - O * A * C * V, L - B * A * C * V, R + O * A * C * V, L + B * A * C * V, M, !0), I += v * V
                                }
                                this.paths.length = 0, this.paths[0] = this.v
                            }
                        }, extendPrototype([DynamicPropertyContainer], c), c
                    }(),
                    p = function() {
                        function c(m, f) {
                            this.v = shapePool.newElement(), this.v.c = !0, this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.localShapeCollection.addShape(this.v), this.paths = this.localShapeCollection, this.elem = m, this.comp = m.comp, this.frameId = -1, this.d = f.d, this.initDynamicPropertyContainer(m), this.p = PropertyFactory.getProp(m, f.p, 1, 0, this), this.s = PropertyFactory.getProp(m, f.s, 1, 0, this), this.r = PropertyFactory.getProp(m, f.r, 0, 0, this), this.dynamicProperties.length ? this.k = !0 : (this.k = !1, this.convertRectToPath())
                        }
                        return c.prototype = {
                            convertRectToPath: function() {
                                var f = this.p.v[0],
                                    v = this.p.v[1],
                                    P = this.s.v[0] / 2,
                                    C = this.s.v[1] / 2,
                                    A = bmMin(P, C, this.r.v),
                                    M = A * (1 - roundCorner);
                                this.v._length = 0, this.d === 2 || this.d === 1 ? (this.v.setTripleAt(f + P, v - C + A, f + P, v - C + A, f + P, v - C + M, 0, !0), this.v.setTripleAt(f + P, v + C - A, f + P, v + C - M, f + P, v + C - A, 1, !0), A !== 0 ? (this.v.setTripleAt(f + P - A, v + C, f + P - A, v + C, f + P - M, v + C, 2, !0), this.v.setTripleAt(f - P + A, v + C, f - P + M, v + C, f - P + A, v + C, 3, !0), this.v.setTripleAt(f - P, v + C - A, f - P, v + C - A, f - P, v + C - M, 4, !0), this.v.setTripleAt(f - P, v - C + A, f - P, v - C + M, f - P, v - C + A, 5, !0), this.v.setTripleAt(f - P + A, v - C, f - P + A, v - C, f - P + M, v - C, 6, !0), this.v.setTripleAt(f + P - A, v - C, f + P - M, v - C, f + P - A, v - C, 7, !0)) : (this.v.setTripleAt(f - P, v + C, f - P + M, v + C, f - P, v + C, 2), this.v.setTripleAt(f - P, v - C, f - P, v - C + M, f - P, v - C, 3))) : (this.v.setTripleAt(f + P, v - C + A, f + P, v - C + M, f + P, v - C + A, 0, !0), A !== 0 ? (this.v.setTripleAt(f + P - A, v - C, f + P - A, v - C, f + P - M, v - C, 1, !0), this.v.setTripleAt(f - P + A, v - C, f - P + M, v - C, f - P + A, v - C, 2, !0), this.v.setTripleAt(f - P, v - C + A, f - P, v - C + A, f - P, v - C + M, 3, !0), this.v.setTripleAt(f - P, v + C - A, f - P, v + C - M, f - P, v + C - A, 4, !0), this.v.setTripleAt(f - P + A, v + C, f - P + A, v + C, f - P + M, v + C, 5, !0), this.v.setTripleAt(f + P - A, v + C, f + P - M, v + C, f + P - A, v + C, 6, !0), this.v.setTripleAt(f + P, v + C - A, f + P, v + C - A, f + P, v + C - M, 7, !0)) : (this.v.setTripleAt(f - P, v - C, f - P + M, v - C, f - P, v - C, 1, !0), this.v.setTripleAt(f - P, v + C, f - P, v + C - M, f - P, v + C, 2, !0), this.v.setTripleAt(f + P, v + C, f + P - M, v + C, f + P, v + C, 3, !0)))
                            },
                            getValue: function() {
                                this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties(), this._mdf && this.convertRectToPath())
                            },
                            reset: i
                        }, extendPrototype([DynamicPropertyContainer], c), c
                    }();

                function b(c, m, f) {
                    var v;
                    if (f === 3 || f === 4) {
                        var P = f === 3 ? m.pt : m.ks,
                            C = P.k;
                        C.length ? v = new l(c, m, f) : v = new h(c, m, f)
                    } else f === 5 ? v = new p(c, m) : f === 6 ? v = new u(c, m) : f === 7 && (v = new _(c, m));
                    return v.k && c.addDynamicProperty(v), v
                }

                function y() {
                    return h
                }

                function d() {
                    return l
                }
                var E = {};
                return E.getShapeProp = b, E.getConstructorFunction = y, E.getKeyframedConstructorFunction = d, E
            }();
        /*!
         Transformation Matrix v2.0
         (c) Epistemex 2014-2015
         www.epistemex.com
         By Ken Fyrstenberg
         Contributions by leeoniya.
         License: MIT, header required.
         */
        var Matrix = function() {
            var t = Math.cos,
                e = Math.sin,
                r = Math.tan,
                i = Math.round;

            function s() {
                return this.props[0] = 1, this.props[1] = 0, this.props[2] = 0, this.props[3] = 0, this.props[4] = 0, this.props[5] = 1, this.props[6] = 0, this.props[7] = 0, this.props[8] = 0, this.props[9] = 0, this.props[10] = 1, this.props[11] = 0, this.props[12] = 0, this.props[13] = 0, this.props[14] = 0, this.props[15] = 1, this
            }

            function n(g) {
                if (g === 0) return this;
                var S = t(g),
                    k = e(g);
                return this._t(S, -k, 0, 0, k, S, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
            }

            function a(g) {
                if (g === 0) return this;
                var S = t(g),
                    k = e(g);
                return this._t(1, 0, 0, 0, 0, S, -k, 0, 0, k, S, 0, 0, 0, 0, 1)
            }

            function h(g) {
                if (g === 0) return this;
                var S = t(g),
                    k = e(g);
                return this._t(S, 0, k, 0, 0, 1, 0, 0, -k, 0, S, 0, 0, 0, 0, 1)
            }

            function o(g) {
                if (g === 0) return this;
                var S = t(g),
                    k = e(g);
                return this._t(S, -k, 0, 0, k, S, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
            }

            function l(g, S) {
                return this._t(1, S, g, 1, 0, 0)
            }

            function u(g, S) {
                return this.shear(r(g), r(S))
            }

            function _(g, S) {
                var k = t(S),
                    F = e(S);
                return this._t(k, F, 0, 0, -F, k, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)._t(1, 0, 0, 0, r(g), 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)._t(k, -F, 0, 0, F, k, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
            }

            function p(g, S, k) {
                return !k && k !== 0 && (k = 1), g === 1 && S === 1 && k === 1 ? this : this._t(g, 0, 0, 0, 0, S, 0, 0, 0, 0, k, 0, 0, 0, 0, 1)
            }

            function b(g, S, k, F, D, N, z, j, H, X, Y, Q, Z, $, U, q) {
                return this.props[0] = g, this.props[1] = S, this.props[2] = k, this.props[3] = F, this.props[4] = D, this.props[5] = N, this.props[6] = z, this.props[7] = j, this.props[8] = H, this.props[9] = X, this.props[10] = Y, this.props[11] = Q, this.props[12] = Z, this.props[13] = $, this.props[14] = U, this.props[15] = q, this
            }

            function y(g, S, k) {
                return k = k || 0, g !== 0 || S !== 0 || k !== 0 ? this._t(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, g, S, k, 1) : this
            }

            function d(g, S, k, F, D, N, z, j, H, X, Y, Q, Z, $, U, q) {
                var G = this.props;
                if (g === 1 && S === 0 && k === 0 && F === 0 && D === 0 && N === 1 && z === 0 && j === 0 && H === 0 && X === 0 && Y === 1 && Q === 0) return G[12] = G[12] * g + G[15] * Z, G[13] = G[13] * N + G[15] * $, G[14] = G[14] * Y + G[15] * U, G[15] *= q, this._identityCalculated = !1, this;
                var et = G[0],
                    rt = G[1],
                    K = G[2],
                    J = G[3],
                    it = G[4],
                    tt = G[5],
                    W = G[6],
                    st = G[7],
                    ot = G[8],
                    nt = G[9],
                    ht = G[10],
                    at = G[11],
                    lt = G[12],
                    ft = G[13],
                    pt = G[14],
                    ct = G[15];
                return G[0] = et * g + rt * D + K * H + J * Z, G[1] = et * S + rt * N + K * X + J * $, G[2] = et * k + rt * z + K * Y + J * U, G[3] = et * F + rt * j + K * Q + J * q, G[4] = it * g + tt * D + W * H + st * Z, G[5] = it * S + tt * N + W * X + st * $, G[6] = it * k + tt * z + W * Y + st * U, G[7] = it * F + tt * j + W * Q + st * q, G[8] = ot * g + nt * D + ht * H + at * Z, G[9] = ot * S + nt * N + ht * X + at * $, G[10] = ot * k + nt * z + ht * Y + at * U, G[11] = ot * F + nt * j + ht * Q + at * q, G[12] = lt * g + ft * D + pt * H + ct * Z, G[13] = lt * S + ft * N + pt * X + ct * $, G[14] = lt * k + ft * z + pt * Y + ct * U, G[15] = lt * F + ft * j + pt * Q + ct * q, this._identityCalculated = !1, this
            }

            function E(g) {
                var S = g.props;
                return this.transform(S[0], S[1], S[2], S[3], S[4], S[5], S[6], S[7], S[8], S[9], S[10], S[11], S[12], S[13], S[14], S[15])
            }

            function c() {
                return this._identityCalculated || (this._identity = !(this.props[0] !== 1 || this.props[1] !== 0 || this.props[2] !== 0 || this.props[3] !== 0 || this.props[4] !== 0 || this.props[5] !== 1 || this.props[6] !== 0 || this.props[7] !== 0 || this.props[8] !== 0 || this.props[9] !== 0 || this.props[10] !== 1 || this.props[11] !== 0 || this.props[12] !== 0 || this.props[13] !== 0 || this.props[14] !== 0 || this.props[15] !== 1), this._identityCalculated = !0), this._identity
            }

            function m(g) {
                for (var S = 0; S < 16;) {
                    if (g.props[S] !== this.props[S]) return !1;
                    S += 1
                }
                return !0
            }

            function f(g) {
                var S;
                for (S = 0; S < 16; S += 1) g.props[S] = this.props[S];
                return g
            }

            function v(g) {
                var S;
                for (S = 0; S < 16; S += 1) this.props[S] = g[S]
            }

            function P(g, S, k) {
                return {
                    x: g * this.props[0] + S * this.props[4] + k * this.props[8] + this.props[12],
                    y: g * this.props[1] + S * this.props[5] + k * this.props[9] + this.props[13],
                    z: g * this.props[2] + S * this.props[6] + k * this.props[10] + this.props[14]
                }
            }

            function C(g, S, k) {
                return g * this.props[0] + S * this.props[4] + k * this.props[8] + this.props[12]
            }

            function A(g, S, k) {
                return g * this.props[1] + S * this.props[5] + k * this.props[9] + this.props[13]
            }

            function M(g, S, k) {
                return g * this.props[2] + S * this.props[6] + k * this.props[10] + this.props[14]
            }

            function I() {
                var g = this.props[0] * this.props[5] - this.props[1] * this.props[4],
                    S = this.props[5] / g,
                    k = -this.props[1] / g,
                    F = -this.props[4] / g,
                    D = this.props[0] / g,
                    N = (this.props[4] * this.props[13] - this.props[5] * this.props[12]) / g,
                    z = -(this.props[0] * this.props[13] - this.props[1] * this.props[12]) / g,
                    j = new Matrix;
                return j.props[0] = S, j.props[1] = k, j.props[4] = F, j.props[5] = D, j.props[12] = N, j.props[13] = z, j
            }

            function V(g) {
                var S = this.getInverseMatrix();
                return S.applyToPointArray(g[0], g[1], g[2] || 0)
            }

            function R(g) {
                var S, k = g.length,
                    F = [];
                for (S = 0; S < k; S += 1) F[S] = V(g[S]);
                return F
            }

            function L(g, S, k) {
                var F = createTypedArray("float32", 6);
                if (this.isIdentity()) F[0] = g[0], F[1] = g[1], F[2] = S[0], F[3] = S[1], F[4] = k[0], F[5] = k[1];
                else {
                    var D = this.props[0],
                        N = this.props[1],
                        z = this.props[4],
                        j = this.props[5],
                        H = this.props[12],
                        X = this.props[13];
                    F[0] = g[0] * D + g[1] * z + H, F[1] = g[0] * N + g[1] * j + X, F[2] = S[0] * D + S[1] * z + H, F[3] = S[0] * N + S[1] * j + X, F[4] = k[0] * D + k[1] * z + H, F[5] = k[0] * N + k[1] * j + X
                }
                return F
            }

            function O(g, S, k) {
                var F;
                return this.isIdentity() ? F = [g, S, k] : F = [g * this.props[0] + S * this.props[4] + k * this.props[8] + this.props[12], g * this.props[1] + S * this.props[5] + k * this.props[9] + this.props[13], g * this.props[2] + S * this.props[6] + k * this.props[10] + this.props[14]], F
            }

            function B(g, S) {
                if (this.isIdentity()) return g + "," + S;
                var k = this.props;
                return Math.round((g * k[0] + S * k[4] + k[12]) * 100) / 100 + "," + Math.round((g * k[1] + S * k[5] + k[13]) * 100) / 100
            }

            function w() {
                for (var g = 0, S = this.props, k = "matrix3d(", F = 1e4; g < 16;) k += i(S[g] * F) / F, k += g === 15 ? ")" : ",", g += 1;
                return k
            }

            function x(g) {
                var S = 1e4;
                return g < 1e-6 && g > 0 || g > -1e-6 && g < 0 ? i(g * S) / S : g
            }

            function T() {
                var g = this.props,
                    S = x(g[0]),
                    k = x(g[1]),
                    F = x(g[4]),
                    D = x(g[5]),
                    N = x(g[12]),
                    z = x(g[13]);
                return "matrix(" + S + "," + k + "," + F + "," + D + "," + N + "," + z + ")"
            }
            return function() {
                this.reset = s, this.rotate = n, this.rotateX = a, this.rotateY = h, this.rotateZ = o, this.skew = u, this.skewFromAxis = _, this.shear = l, this.scale = p, this.setTransform = b, this.translate = y, this.transform = d, this.multiply = E, this.applyToPoint = P, this.applyToX = C, this.applyToY = A, this.applyToZ = M, this.applyToPointArray = O, this.applyToTriplePoints = L, this.applyToPointStringified = B, this.toCSS = w, this.to2dCSS = T, this.clone = f, this.cloneFromProps = v, this.equals = m, this.inversePoints = R, this.inversePoint = V, this.getInverseMatrix = I, this._t = this.transform, this.isIdentity = c, this._identity = !0, this._identityCalculated = !1, this.props = createTypedArray("float32", 16), this.reset()
            }
        }();

        function _typeof$3(t) {
            "@babel/helpers - typeof";
            return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? _typeof$3 = function(r) {
                return typeof r
            } : _typeof$3 = function(r) {
                return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r
            }, _typeof$3(t)
        }
        var lottie = {};

        function setLocation(t) {
            setLocationHref(t)
        }

        function searchAnimations() {
            animationManager.searchAnimations()
        }

        function setSubframeRendering(t) {
            setSubframeEnabled(t)
        }

        function setPrefix(t) {
            setIdPrefix(t)
        }

        function loadAnimation(t) {
            return animationManager.loadAnimation(t)
        }

        function setQuality(t) {
            if (typeof t == "string") switch (t) {
                case "high":
                    setDefaultCurveSegments(200);
                    break;
                default:
                case "medium":
                    setDefaultCurveSegments(50);
                    break;
                case "low":
                    setDefaultCurveSegments(10);
                    break
            } else !isNaN(t) && t > 1 && setDefaultCurveSegments(t)
        }

        function inBrowser() {
            return typeof navigator < "u"
        }

        function installPlugin(t, e) {
            t === "expressions" && setExpressionsPlugin(e)
        }

        function getFactory(t) {
            switch (t) {
                case "propertyFactory":
                    return PropertyFactory;
                case "shapePropertyFactory":
                    return ShapePropertyFactory;
                case "matrix":
                    return Matrix;
                default:
                    return null
            }
        }
        lottie.play = animationManager.play, lottie.pause = animationManager.pause, lottie.setLocationHref = setLocation, lottie.togglePause = animationManager.togglePause, lottie.setSpeed = animationManager.setSpeed, lottie.setDirection = animationManager.setDirection, lottie.stop = animationManager.stop, lottie.searchAnimations = searchAnimations, lottie.registerAnimation = animationManager.registerAnimation, lottie.loadAnimation = loadAnimation, lottie.setSubframeRendering = setSubframeRendering, lottie.resize = animationManager.resize, lottie.goToAndStop = animationManager.goToAndStop, lottie.destroy = animationManager.destroy, lottie.setQuality = setQuality, lottie.inBrowser = inBrowser, lottie.installPlugin = installPlugin, lottie.freeze = animationManager.freeze, lottie.unfreeze = animationManager.unfreeze, lottie.setVolume = animationManager.setVolume, lottie.mute = animationManager.mute, lottie.unmute = animationManager.unmute, lottie.getRegisteredAnimations = animationManager.getRegisteredAnimations, lottie.useWebWorker = setWebWorker, lottie.setIDPrefix = setPrefix, lottie.__getFactory = getFactory, lottie.version = "5.12.2";

        function checkReady() {
            document.readyState === "complete" && (clearInterval(readyStateCheckInterval), searchAnimations())
        }

        function getQueryVariable(t) {
            for (var e = queryString.split("&"), r = 0; r < e.length; r += 1) {
                var i = e[r].split("=");
                if (decodeURIComponent(i[0]) == t) return decodeURIComponent(i[1])
            }
            return null
        }
        var queryString = ""; {
            var scripts = document.getElementsByTagName("script"),
                index = scripts.length - 1,
                myScript = scripts[index] || {
                    src: ""
                };
            queryString = myScript.src ? myScript.src.replace(/^[^\?]+\??/, "") : "", getQueryVariable("renderer")
        }
        var readyStateCheckInterval = setInterval(checkReady, 100);
        try {
            _typeof$3(exports) !== "object" && (window.bodymovin = lottie)
        } catch (t) {}
        var ShapeModifiers = function() {
            var t = {},
                e = {};
            t.registerModifier = r, t.getModifier = i;

            function r(s, n) {
                e[s] || (e[s] = n)
            }

            function i(s, n, a) {
                return new e[s](n, a)
            }
            return t
        }();

        function ShapeModifier() {}
        ShapeModifier.prototype.initModifierProperties = function() {}, ShapeModifier.prototype.addShapeToModifier = function() {}, ShapeModifier.prototype.addShape = function(t) {
            if (!this.closed) {
                t.sh.container.addDynamicProperty(t.sh);
                var e = {
                    shape: t.sh,
                    data: t,
                    localShapeCollection: shapeCollectionPool.newShapeCollection()
                };
                this.shapes.push(e), this.addShapeToModifier(e), this._isAnimated && t.setAsAnimated()
            }
        }, ShapeModifier.prototype.init = function(t, e) {
            this.shapes = [], this.elem = t, this.initDynamicPropertyContainer(t), this.initModifierProperties(t, e), this.frameId = initialDefaultFrame, this.closed = !1, this.k = !1, this.dynamicProperties.length ? this.k = !0 : this.getValue(!0)
        }, ShapeModifier.prototype.processKeys = function() {
            this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties())
        }, extendPrototype([DynamicPropertyContainer], ShapeModifier);

        function TrimModifier() {}
        extendPrototype([ShapeModifier], TrimModifier), TrimModifier.prototype.initModifierProperties = function(t, e) {
            this.s = PropertyFactory.getProp(t, e.s, 0, .01, this), this.e = PropertyFactory.getProp(t, e.e, 0, .01, this), this.o = PropertyFactory.getProp(t, e.o, 0, 0, this), this.sValue = 0, this.eValue = 0, this.getValue = this.processKeys, this.m = e.m, this._isAnimated = !!this.s.effectsSequence.length || !!this.e.effectsSequence.length || !!this.o.effectsSequence.length
        }, TrimModifier.prototype.addShapeToModifier = function(t) {
            t.pathsData = []
        }, TrimModifier.prototype.calculateShapeEdges = function(t, e, r, i, s) {
            var n = [];
            e <= 1 ? n.push({
                s: t,
                e
            }) : t >= 1 ? n.push({
                s: t - 1,
                e: e - 1
            }) : (n.push({
                s: t,
                e: 1
            }), n.push({
                s: 0,
                e: e - 1
            }));
            var a = [],
                h, o = n.length,
                l;
            for (h = 0; h < o; h += 1)
                if (l = n[h], !(l.e * s < i || l.s * s > i + r)) {
                    var u, _;
                    l.s * s <= i ? u = 0 : u = (l.s * s - i) / r, l.e * s >= i + r ? _ = 1 : _ = (l.e * s - i) / r, a.push([u, _])
                }
            return a.length || a.push([0, 0]), a
        }, TrimModifier.prototype.releasePathsData = function(t) {
            var e, r = t.length;
            for (e = 0; e < r; e += 1) segmentsLengthPool.release(t[e]);
            return t.length = 0, t
        }, TrimModifier.prototype.processShapes = function(t) {
            var e, r;
            if (this._mdf || t) {
                var i = this.o.v % 360 / 360;
                if (i < 0 && (i += 1), this.s.v > 1 ? e = 1 + i : this.s.v < 0 ? e = 0 + i : e = this.s.v + i, this.e.v > 1 ? r = 1 + i : this.e.v < 0 ? r = 0 + i : r = this.e.v + i, e > r) {
                    var s = e;
                    e = r, r = s
                }
                e = Math.round(e * 1e4) * 1e-4, r = Math.round(r * 1e4) * 1e-4, this.sValue = e, this.eValue = r
            } else e = this.sValue, r = this.eValue;
            var n, a, h = this.shapes.length,
                o, l, u, _, p, b = 0;
            if (r === e)
                for (a = 0; a < h; a += 1) this.shapes[a].localShapeCollection.releaseShapes(), this.shapes[a].shape._mdf = !0, this.shapes[a].shape.paths = this.shapes[a].localShapeCollection, this._mdf && (this.shapes[a].pathsData.length = 0);
            else if (r === 1 && e === 0 || r === 0 && e === 1) {
                if (this._mdf)
                    for (a = 0; a < h; a += 1) this.shapes[a].pathsData.length = 0, this.shapes[a].shape._mdf = !0
            } else {
                var y = [],
                    d, E;
                for (a = 0; a < h; a += 1)
                    if (d = this.shapes[a], !d.shape._mdf && !this._mdf && !t && this.m !== 2) d.shape.paths = d.localShapeCollection;
                    else {
                        if (n = d.shape.paths, l = n._length, p = 0, !d.shape._mdf && d.pathsData.length) p = d.totalShapeLength;
                        else {
                            for (u = this.releasePathsData(d.pathsData), o = 0; o < l; o += 1) _ = bez.getSegmentsLength(n.shapes[o]), u.push(_), p += _.totalLength;
                            d.totalShapeLength = p, d.pathsData = u
                        }
                        b += p, d.shape._mdf = !0
                    }
                var c = e,
                    m = r,
                    f = 0,
                    v;
                for (a = h - 1; a >= 0; a -= 1)
                    if (d = this.shapes[a], d.shape._mdf) {
                        for (E = d.localShapeCollection, E.releaseShapes(), this.m === 2 && h > 1 ? (v = this.calculateShapeEdges(e, r, d.totalShapeLength, f, b), f += d.totalShapeLength) : v = [
                                [c, m]
                            ], l = v.length, o = 0; o < l; o += 1) {
                            c = v[o][0], m = v[o][1], y.length = 0, m <= 1 ? y.push({
                                s: d.totalShapeLength * c,
                                e: d.totalShapeLength * m
                            }) : c >= 1 ? y.push({
                                s: d.totalShapeLength * (c - 1),
                                e: d.totalShapeLength * (m - 1)
                            }) : (y.push({
                                s: d.totalShapeLength * c,
                                e: d.totalShapeLength
                            }), y.push({
                                s: 0,
                                e: d.totalShapeLength * (m - 1)
                            }));
                            var P = this.addShapes(d, y[0]);
                            if (y[0].s !== y[0].e) {
                                if (y.length > 1) {
                                    var C = d.shape.paths.shapes[d.shape.paths._length - 1];
                                    if (C.c) {
                                        var A = P.pop();
                                        this.addPaths(P, E), P = this.addShapes(d, y[1], A)
                                    } else this.addPaths(P, E), P = this.addShapes(d, y[1])
                                }
                                this.addPaths(P, E)
                            }
                        }
                        d.shape.paths = E
                    }
            }
        }, TrimModifier.prototype.addPaths = function(t, e) {
            var r, i = t.length;
            for (r = 0; r < i; r += 1) e.addShape(t[r])
        }, TrimModifier.prototype.addSegment = function(t, e, r, i, s, n, a) {
            s.setXYAt(e[0], e[1], "o", n), s.setXYAt(r[0], r[1], "i", n + 1), a && s.setXYAt(t[0], t[1], "v", n), s.setXYAt(i[0], i[1], "v", n + 1)
        }, TrimModifier.prototype.addSegmentFromArray = function(t, e, r, i) {
            e.setXYAt(t[1], t[5], "o", r), e.setXYAt(t[2], t[6], "i", r + 1), i && e.setXYAt(t[0], t[4], "v", r), e.setXYAt(t[3], t[7], "v", r + 1)
        }, TrimModifier.prototype.addShapes = function(t, e, r) {
            var i = t.pathsData,
                s = t.shape.paths.shapes,
                n, a = t.shape.paths._length,
                h, o, l = 0,
                u, _, p, b, y = [],
                d, E = !0;
            for (r ? (_ = r._length, d = r._length) : (r = shapePool.newElement(), _ = 0, d = 0), y.push(r), n = 0; n < a; n += 1) {
                for (p = i[n].lengths, r.c = s[n].c, o = s[n].c ? p.length : p.length + 1, h = 1; h < o; h += 1)
                    if (u = p[h - 1], l + u.addedLength < e.s) l += u.addedLength, r.c = !1;
                    else if (l > e.e) {
                    r.c = !1;
                    break
                } else e.s <= l && e.e >= l + u.addedLength ? (this.addSegment(s[n].v[h - 1], s[n].o[h - 1], s[n].i[h], s[n].v[h], r, _, E), E = !1) : (b = bez.getNewSegment(s[n].v[h - 1], s[n].v[h], s[n].o[h - 1], s[n].i[h], (e.s - l) / u.addedLength, (e.e - l) / u.addedLength, p[h - 1]), this.addSegmentFromArray(b, r, _, E), E = !1, r.c = !1), l += u.addedLength, _ += 1;
                if (s[n].c && p.length) {
                    if (u = p[h - 1], l <= e.e) {
                        var c = p[h - 1].addedLength;
                        e.s <= l && e.e >= l + c ? (this.addSegment(s[n].v[h - 1], s[n].o[h - 1], s[n].i[0], s[n].v[0], r, _, E), E = !1) : (b = bez.getNewSegment(s[n].v[h - 1], s[n].v[0], s[n].o[h - 1], s[n].i[0], (e.s - l) / c, (e.e - l) / c, p[h - 1]), this.addSegmentFromArray(b, r, _, E), E = !1, r.c = !1)
                    } else r.c = !1;
                    l += u.addedLength, _ += 1
                }
                if (r._length && (r.setXYAt(r.v[d][0], r.v[d][1], "i", d), r.setXYAt(r.v[r._length - 1][0], r.v[r._length - 1][1], "o", r._length - 1)), l > e.e) break;
                n < a - 1 && (r = shapePool.newElement(), E = !0, y.push(r), _ = 0)
            }
            return y
        };

        function PuckerAndBloatModifier() {}
        extendPrototype([ShapeModifier], PuckerAndBloatModifier), PuckerAndBloatModifier.prototype.initModifierProperties = function(t, e) {
            this.getValue = this.processKeys, this.amount = PropertyFactory.getProp(t, e.a, 0, null, this), this._isAnimated = !!this.amount.effectsSequence.length
        }, PuckerAndBloatModifier.prototype.processPath = function(t, e) {
            var r = e / 100,
                i = [0, 0],
                s = t._length,
                n = 0;
            for (n = 0; n < s; n += 1) i[0] += t.v[n][0], i[1] += t.v[n][1];
            i[0] /= s, i[1] /= s;
            var a = shapePool.newElement();
            a.c = t.c;
            var h, o, l, u, _, p;
            for (n = 0; n < s; n += 1) h = t.v[n][0] + (i[0] - t.v[n][0]) * r, o = t.v[n][1] + (i[1] - t.v[n][1]) * r, l = t.o[n][0] + (i[0] - t.o[n][0]) * -r, u = t.o[n][1] + (i[1] - t.o[n][1]) * -r, _ = t.i[n][0] + (i[0] - t.i[n][0]) * -r, p = t.i[n][1] + (i[1] - t.i[n][1]) * -r, a.setTripleAt(h, o, l, u, _, p, n);
            return a
        }, PuckerAndBloatModifier.prototype.processShapes = function(t) {
            var e, r, i = this.shapes.length,
                s, n, a = this.amount.v;
            if (a !== 0) {
                var h, o;
                for (r = 0; r < i; r += 1) {
                    if (h = this.shapes[r], o = h.localShapeCollection, !(!h.shape._mdf && !this._mdf && !t))
                        for (o.releaseShapes(), h.shape._mdf = !0, e = h.shape.paths.shapes, n = h.shape.paths._length, s = 0; s < n; s += 1) o.addShape(this.processPath(e[s], a));
                    h.shape.paths = h.localShapeCollection
                }
            }
            this.dynamicProperties.length || (this._mdf = !1)
        };
        var TransformPropertyFactory = function() {
            var t = [0, 0];

            function e(o) {
                var l = this._mdf;
                this.iterateDynamicProperties(), this._mdf = this._mdf || l, this.a && o.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]), this.s && o.scale(this.s.v[0], this.s.v[1], this.s.v[2]), this.sk && o.skewFromAxis(-this.sk.v, this.sa.v), this.r ? o.rotate(-this.r.v) : o.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]), this.data.p.s ? this.data.p.z ? o.translate(this.px.v, this.py.v, -this.pz.v) : o.translate(this.px.v, this.py.v, 0) : o.translate(this.p.v[0], this.p.v[1], -this.p.v[2])
            }

            function r(o) {
                if (this.elem.globalData.frameId !== this.frameId) {
                    if (this._isDirty && (this.precalculateMatrix(), this._isDirty = !1), this.iterateDynamicProperties(), this._mdf || o) {
                        var l;
                        if (this.v.cloneFromProps(this.pre.props), this.appliedTransformations < 1 && this.v.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]), this.appliedTransformations < 2 && this.v.scale(this.s.v[0], this.s.v[1], this.s.v[2]), this.sk && this.appliedTransformations < 3 && this.v.skewFromAxis(-this.sk.v, this.sa.v), this.r && this.appliedTransformations < 4 ? this.v.rotate(-this.r.v) : !this.r && this.appliedTransformations < 4 && this.v.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]), this.autoOriented) {
                            var u, _;
                            if (l = this.elem.globalData.frameRate, this.p && this.p.keyframes && this.p.getValueAtTime) this.p._caching.lastFrame + this.p.offsetTime <= this.p.keyframes[0].t ? (u = this.p.getValueAtTime((this.p.keyframes[0].t + .01) / l, 0), _ = this.p.getValueAtTime(this.p.keyframes[0].t / l, 0)) : this.p._caching.lastFrame + this.p.offsetTime >= this.p.keyframes[this.p.keyframes.length - 1].t ? (u = this.p.getValueAtTime(this.p.keyframes[this.p.keyframes.length - 1].t / l, 0), _ = this.p.getValueAtTime((this.p.keyframes[this.p.keyframes.length - 1].t - .05) / l, 0)) : (u = this.p.pv, _ = this.p.getValueAtTime((this.p._caching.lastFrame + this.p.offsetTime - .01) / l, this.p.offsetTime));
                            else if (this.px && this.px.keyframes && this.py.keyframes && this.px.getValueAtTime && this.py.getValueAtTime) {
                                u = [], _ = [];
                                var p = this.px,
                                    b = this.py;
                                p._caching.lastFrame + p.offsetTime <= p.keyframes[0].t ? (u[0] = p.getValueAtTime((p.keyframes[0].t + .01) / l, 0), u[1] = b.getValueAtTime((b.keyframes[0].t + .01) / l, 0), _[0] = p.getValueAtTime(p.keyframes[0].t / l, 0), _[1] = b.getValueAtTime(b.keyframes[0].t / l, 0)) : p._caching.lastFrame + p.offsetTime >= p.keyframes[p.keyframes.length - 1].t ? (u[0] = p.getValueAtTime(p.keyframes[p.keyframes.length - 1].t / l, 0), u[1] = b.getValueAtTime(b.keyframes[b.keyframes.length - 1].t / l, 0), _[0] = p.getValueAtTime((p.keyframes[p.keyframes.length - 1].t - .01) / l, 0), _[1] = b.getValueAtTime((b.keyframes[b.keyframes.length - 1].t - .01) / l, 0)) : (u = [p.pv, b.pv], _[0] = p.getValueAtTime((p._caching.lastFrame + p.offsetTime - .01) / l, p.offsetTime), _[1] = b.getValueAtTime((b._caching.lastFrame + b.offsetTime - .01) / l, b.offsetTime))
                            } else _ = t, u = _;
                            this.v.rotate(-Math.atan2(u[1] - _[1], u[0] - _[0]))
                        }
                        this.data.p && this.data.p.s ? this.data.p.z ? this.v.translate(this.px.v, this.py.v, -this.pz.v) : this.v.translate(this.px.v, this.py.v, 0) : this.v.translate(this.p.v[0], this.p.v[1], -this.p.v[2])
                    }
                    this.frameId = this.elem.globalData.frameId
                }
            }

            function i() {
                if (this.appliedTransformations = 0, this.pre.reset(), !this.a.effectsSequence.length) this.pre.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]), this.appliedTransformations = 1;
                else return;
                if (!this.s.effectsSequence.length) this.pre.scale(this.s.v[0], this.s.v[1], this.s.v[2]), this.appliedTransformations = 2;
                else return;
                if (this.sk)
                    if (!this.sk.effectsSequence.length && !this.sa.effectsSequence.length) this.pre.skewFromAxis(-this.sk.v, this.sa.v), this.appliedTransformations = 3;
                    else return;
                this.r ? this.r.effectsSequence.length || (this.pre.rotate(-this.r.v), this.appliedTransformations = 4) : !this.rz.effectsSequence.length && !this.ry.effectsSequence.length && !this.rx.effectsSequence.length && !this.or.effectsSequence.length && (this.pre.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]), this.appliedTransformations = 4)
            }

            function s() {}

            function n(o) {
                this._addDynamicProperty(o), this.elem.addDynamicProperty(o), this._isDirty = !0
            }

            function a(o, l, u) {
                if (this.elem = o, this.frameId = -1, this.propType = "transform", this.data = l, this.v = new Matrix, this.pre = new Matrix, this.appliedTransformations = 0, this.initDynamicPropertyContainer(u || o), l.p && l.p.s ? (this.px = PropertyFactory.getProp(o, l.p.x, 0, 0, this), this.py = PropertyFactory.getProp(o, l.p.y, 0, 0, this), l.p.z && (this.pz = PropertyFactory.getProp(o, l.p.z, 0, 0, this))) : this.p = PropertyFactory.getProp(o, l.p || {
                        k: [0, 0, 0]
                    }, 1, 0, this), l.rx) {
                    if (this.rx = PropertyFactory.getProp(o, l.rx, 0, degToRads, this), this.ry = PropertyFactory.getProp(o, l.ry, 0, degToRads, this), this.rz = PropertyFactory.getProp(o, l.rz, 0, degToRads, this), l.or.k[0].ti) {
                        var _, p = l.or.k.length;
                        for (_ = 0; _ < p; _ += 1) l.or.k[_].to = null, l.or.k[_].ti = null
                    }
                    this.or = PropertyFactory.getProp(o, l.or, 1, degToRads, this), this.or.sh = !0
                } else this.r = PropertyFactory.getProp(o, l.r || {
                    k: 0
                }, 0, degToRads, this);
                l.sk && (this.sk = PropertyFactory.getProp(o, l.sk, 0, degToRads, this), this.sa = PropertyFactory.getProp(o, l.sa, 0, degToRads, this)), this.a = PropertyFactory.getProp(o, l.a || {
                    k: [0, 0, 0]
                }, 1, 0, this), this.s = PropertyFactory.getProp(o, l.s || {
                    k: [100, 100, 100]
                }, 1, .01, this), l.o ? this.o = PropertyFactory.getProp(o, l.o, 0, .01, o) : this.o = {
                    _mdf: !1,
                    v: 1
                }, this._isDirty = !0, this.dynamicProperties.length || this.getValue(!0)
            }
            a.prototype = {
                applyToMatrix: e,
                getValue: r,
                precalculateMatrix: i,
                autoOrient: s
            }, extendPrototype([DynamicPropertyContainer], a), a.prototype.addDynamicProperty = n, a.prototype._addDynamicProperty = DynamicPropertyContainer.prototype.addDynamicProperty;

            function h(o, l, u) {
                return new a(o, l, u)
            }
            return {
                getTransformProperty: h
            }
        }();

        function RepeaterModifier() {}
        extendPrototype([ShapeModifier], RepeaterModifier), RepeaterModifier.prototype.initModifierProperties = function(t, e) {
            this.getValue = this.processKeys, this.c = PropertyFactory.getProp(t, e.c, 0, null, this), this.o = PropertyFactory.getProp(t, e.o, 0, null, this), this.tr = TransformPropertyFactory.getTransformProperty(t, e.tr, this), this.so = PropertyFactory.getProp(t, e.tr.so, 0, .01, this), this.eo = PropertyFactory.getProp(t, e.tr.eo, 0, .01, this), this.data = e, this.dynamicProperties.length || this.getValue(!0), this._isAnimated = !!this.dynamicProperties.length, this.pMatrix = new Matrix, this.rMatrix = new Matrix, this.sMatrix = new Matrix, this.tMatrix = new Matrix, this.matrix = new Matrix
        }, RepeaterModifier.prototype.applyTransforms = function(t, e, r, i, s, n) {
            var a = n ? -1 : 1,
                h = i.s.v[0] + (1 - i.s.v[0]) * (1 - s),
                o = i.s.v[1] + (1 - i.s.v[1]) * (1 - s);
            t.translate(i.p.v[0] * a * s, i.p.v[1] * a * s, i.p.v[2]), e.translate(-i.a.v[0], -i.a.v[1], i.a.v[2]), e.rotate(-i.r.v * a * s), e.translate(i.a.v[0], i.a.v[1], i.a.v[2]), r.translate(-i.a.v[0], -i.a.v[1], i.a.v[2]), r.scale(n ? 1 / h : h, n ? 1 / o : o), r.translate(i.a.v[0], i.a.v[1], i.a.v[2])
        }, RepeaterModifier.prototype.init = function(t, e, r, i) {
            for (this.elem = t, this.arr = e, this.pos = r, this.elemsData = i, this._currentCopies = 0, this._elements = [], this._groups = [], this.frameId = -1, this.initDynamicPropertyContainer(t), this.initModifierProperties(t, e[r]); r > 0;) r -= 1, this._elements.unshift(e[r]);
            this.dynamicProperties.length ? this.k = !0 : this.getValue(!0)
        }, RepeaterModifier.prototype.resetElements = function(t) {
            var e, r = t.length;
            for (e = 0; e < r; e += 1) t[e]._processed = !1, t[e].ty === "gr" && this.resetElements(t[e].it)
        }, RepeaterModifier.prototype.cloneElements = function(t) {
            var e = JSON.parse(JSON.stringify(t));
            return this.resetElements(e), e
        }, RepeaterModifier.prototype.changeGroupRender = function(t, e) {
            var r, i = t.length;
            for (r = 0; r < i; r += 1) t[r]._render = e, t[r].ty === "gr" && this.changeGroupRender(t[r].it, e)
        }, RepeaterModifier.prototype.processShapes = function(t) {
            var e, r, i, s, n, a = !1;
            if (this._mdf || t) {
                var h = Math.ceil(this.c.v);
                if (this._groups.length < h) {
                    for (; this._groups.length < h;) {
                        var o = {
                            it: this.cloneElements(this._elements),
                            ty: "gr"
                        };
                        o.it.push({
                            a: {
                                a: 0,
                                ix: 1,
                                k: [0, 0]
                            },
                            nm: "Transform",
                            o: {
                                a: 0,
                                ix: 7,
                                k: 100
                            },
                            p: {
                                a: 0,
                                ix: 2,
                                k: [0, 0]
                            },
                            r: {
                                a: 1,
                                ix: 6,
                                k: [{
                                    s: 0,
                                    e: 0,
                                    t: 0
                                }, {
                                    s: 0,
                                    e: 0,
                                    t: 1
                                }]
                            },
                            s: {
                                a: 0,
                                ix: 3,
                                k: [100, 100]
                            },
                            sa: {
                                a: 0,
                                ix: 5,
                                k: 0
                            },
                            sk: {
                                a: 0,
                                ix: 4,
                                k: 0
                            },
                            ty: "tr"
                        }), this.arr.splice(0, 0, o), this._groups.splice(0, 0, o), this._currentCopies += 1
                    }
                    this.elem.reloadShapes(), a = !0
                }
                n = 0;
                var l;
                for (i = 0; i <= this._groups.length - 1; i += 1) {
                    if (l = n < h, this._groups[i]._render = l, this.changeGroupRender(this._groups[i].it, l), !l) {
                        var u = this.elemsData[i].it,
                            _ = u[u.length - 1];
                        _.transform.op.v !== 0 ? (_.transform.op._mdf = !0, _.transform.op.v = 0) : _.transform.op._mdf = !1
                    }
                    n += 1
                }
                this._currentCopies = h;
                var p = this.o.v,
                    b = p % 1,
                    y = p > 0 ? Math.floor(p) : Math.ceil(p),
                    d = this.pMatrix.props,
                    E = this.rMatrix.props,
                    c = this.sMatrix.props;
                this.pMatrix.reset(), this.rMatrix.reset(), this.sMatrix.reset(), this.tMatrix.reset(), this.matrix.reset();
                var m = 0;
                if (p > 0) {
                    for (; m < y;) this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, 1, !1), m += 1;
                    b && (this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, b, !1), m += b)
                } else if (p < 0) {
                    for (; m > y;) this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, 1, !0), m -= 1;
                    b && (this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, -b, !0), m -= b)
                }
                i = this.data.m === 1 ? 0 : this._currentCopies - 1, s = this.data.m === 1 ? 1 : -1, n = this._currentCopies;
                for (var f, v; n;) {
                    if (e = this.elemsData[i].it, r = e[e.length - 1].transform.mProps.v.props, v = r.length, e[e.length - 1].transform.mProps._mdf = !0, e[e.length - 1].transform.op._mdf = !0, e[e.length - 1].transform.op.v = this._currentCopies === 1 ? this.so.v : this.so.v + (this.eo.v - this.so.v) * (i / (this._currentCopies - 1)), m !== 0) {
                        for ((i !== 0 && s === 1 || i !== this._currentCopies - 1 && s === -1) && this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, 1, !1), this.matrix.transform(E[0], E[1], E[2], E[3], E[4], E[5], E[6], E[7], E[8], E[9], E[10], E[11], E[12], E[13], E[14], E[15]), this.matrix.transform(c[0], c[1], c[2], c[3], c[4], c[5], c[6], c[7], c[8], c[9], c[10], c[11], c[12], c[13], c[14], c[15]), this.matrix.transform(d[0], d[1], d[2], d[3], d[4], d[5], d[6], d[7], d[8], d[9], d[10], d[11], d[12], d[13], d[14], d[15]), f = 0; f < v; f += 1) r[f] = this.matrix.props[f];
                        this.matrix.reset()
                    } else
                        for (this.matrix.reset(), f = 0; f < v; f += 1) r[f] = this.matrix.props[f];
                    m += 1, n -= 1, i += s
                }
            } else
                for (n = this._currentCopies, i = 0, s = 1; n;) e = this.elemsData[i].it, r = e[e.length - 1].transform.mProps.v.props, e[e.length - 1].transform.mProps._mdf = !1, e[e.length - 1].transform.op._mdf = !1, n -= 1, i += s;
            return a
        }, RepeaterModifier.prototype.addShape = function() {};

        function RoundCornersModifier() {}
        extendPrototype([ShapeModifier], RoundCornersModifier), RoundCornersModifier.prototype.initModifierProperties = function(t, e) {
            this.getValue = this.processKeys, this.rd = PropertyFactory.getProp(t, e.r, 0, null, this), this._isAnimated = !!this.rd.effectsSequence.length
        }, RoundCornersModifier.prototype.processPath = function(t, e) {
            var r = shapePool.newElement();
            r.c = t.c;
            var i, s = t._length,
                n, a, h, o, l, u, _ = 0,
                p, b, y, d, E, c;
            for (i = 0; i < s; i += 1) n = t.v[i], h = t.o[i], a = t.i[i], n[0] === h[0] && n[1] === h[1] && n[0] === a[0] && n[1] === a[1] ? (i === 0 || i === s - 1) && !t.c ? (r.setTripleAt(n[0], n[1], h[0], h[1], a[0], a[1], _), _ += 1) : (i === 0 ? o = t.v[s - 1] : o = t.v[i - 1], l = Math.sqrt(Math.pow(n[0] - o[0], 2) + Math.pow(n[1] - o[1], 2)), u = l ? Math.min(l / 2, e) / l : 0, E = n[0] + (o[0] - n[0]) * u, p = E, c = n[1] - (n[1] - o[1]) * u, b = c, y = p - (p - n[0]) * roundCorner, d = b - (b - n[1]) * roundCorner, r.setTripleAt(p, b, y, d, E, c, _), _ += 1, i === s - 1 ? o = t.v[0] : o = t.v[i + 1], l = Math.sqrt(Math.pow(n[0] - o[0], 2) + Math.pow(n[1] - o[1], 2)), u = l ? Math.min(l / 2, e) / l : 0, y = n[0] + (o[0] - n[0]) * u, p = y, d = n[1] + (o[1] - n[1]) * u, b = d, E = p - (p - n[0]) * roundCorner, c = b - (b - n[1]) * roundCorner, r.setTripleAt(p, b, y, d, E, c, _), _ += 1) : (r.setTripleAt(t.v[i][0], t.v[i][1], t.o[i][0], t.o[i][1], t.i[i][0], t.i[i][1], _), _ += 1);
            return r
        }, RoundCornersModifier.prototype.processShapes = function(t) {
            var e, r, i = this.shapes.length,
                s, n, a = this.rd.v;
            if (a !== 0) {
                var h, o;
                for (r = 0; r < i; r += 1) {
                    if (h = this.shapes[r], o = h.localShapeCollection, !(!h.shape._mdf && !this._mdf && !t))
                        for (o.releaseShapes(), h.shape._mdf = !0, e = h.shape.paths.shapes, n = h.shape.paths._length, s = 0; s < n; s += 1) o.addShape(this.processPath(e[s], a));
                    h.shape.paths = h.localShapeCollection
                }
            }
            this.dynamicProperties.length || (this._mdf = !1)
        };

        function floatEqual(t, e) {
            return Math.abs(t - e) * 1e5 <= Math.min(Math.abs(t), Math.abs(e))
        }

        function floatZero(t) {
            return Math.abs(t) <= 1e-5
        }

        function lerp(t, e, r) {
            return t * (1 - r) + e * r
        }

        function lerpPoint(t, e, r) {
            return [lerp(t[0], e[0], r), lerp(t[1], e[1], r)]
        }

        function quadRoots(t, e, r) {
            if (t === 0) return [];
            var i = e * e - 4 * t * r;
            if (i < 0) return [];
            var s = -e / (2 * t);
            if (i === 0) return [s];
            var n = Math.sqrt(i) / (2 * t);
            return [s - n, s + n]
        }

        function polynomialCoefficients(t, e, r, i) {
            return [-t + 3 * e - 3 * r + i, 3 * t - 6 * e + 3 * r, -3 * t + 3 * e, t]
        }

        function singlePoint(t) {
            return new PolynomialBezier(t, t, t, t, !1)
        }

        function PolynomialBezier(t, e, r, i, s) {
            s && pointEqual(t, e) && (e = lerpPoint(t, i, 1 / 3)), s && pointEqual(r, i) && (r = lerpPoint(t, i, 2 / 3));
            var n = polynomialCoefficients(t[0], e[0], r[0], i[0]),
                a = polynomialCoefficients(t[1], e[1], r[1], i[1]);
            this.a = [n[0], a[0]], this.b = [n[1], a[1]], this.c = [n[2], a[2]], this.d = [n[3], a[3]], this.points = [t, e, r, i]
        }
        PolynomialBezier.prototype.point = function(t) {
            return [((this.a[0] * t + this.b[0]) * t + this.c[0]) * t + this.d[0], ((this.a[1] * t + this.b[1]) * t + this.c[1]) * t + this.d[1]]
        }, PolynomialBezier.prototype.derivative = function(t) {
            return [(3 * t * this.a[0] + 2 * this.b[0]) * t + this.c[0], (3 * t * this.a[1] + 2 * this.b[1]) * t + this.c[1]]
        }, PolynomialBezier.prototype.tangentAngle = function(t) {
            var e = this.derivative(t);
            return Math.atan2(e[1], e[0])
        }, PolynomialBezier.prototype.normalAngle = function(t) {
            var e = this.derivative(t);
            return Math.atan2(e[0], e[1])
        }, PolynomialBezier.prototype.inflectionPoints = function() {
            var t = this.a[1] * this.b[0] - this.a[0] * this.b[1];
            if (floatZero(t)) return [];
            var e = -.5 * (this.a[1] * this.c[0] - this.a[0] * this.c[1]) / t,
                r = e * e - 1 / 3 * (this.b[1] * this.c[0] - this.b[0] * this.c[1]) / t;
            if (r < 0) return [];
            var i = Math.sqrt(r);
            return floatZero(i) ? i > 0 && i < 1 ? [e] : [] : [e - i, e + i].filter(function(s) {
                return s > 0 && s < 1
            })
        }, PolynomialBezier.prototype.split = function(t) {
            if (t <= 0) return [singlePoint(this.points[0]), this];
            if (t >= 1) return [this, singlePoint(this.points[this.points.length - 1])];
            var e = lerpPoint(this.points[0], this.points[1], t),
                r = lerpPoint(this.points[1], this.points[2], t),
                i = lerpPoint(this.points[2], this.points[3], t),
                s = lerpPoint(e, r, t),
                n = lerpPoint(r, i, t),
                a = lerpPoint(s, n, t);
            return [new PolynomialBezier(this.points[0], e, s, a, !0), new PolynomialBezier(a, n, i, this.points[3], !0)]
        };

        function extrema(t, e) {
            var r = t.points[0][e],
                i = t.points[t.points.length - 1][e];
            if (r > i) {
                var s = i;
                i = r, r = s
            }
            for (var n = quadRoots(3 * t.a[e], 2 * t.b[e], t.c[e]), a = 0; a < n.length; a += 1)
                if (n[a] > 0 && n[a] < 1) {
                    var h = t.point(n[a])[e];
                    h < r ? r = h : h > i && (i = h)
                }
            return {
                min: r,
                max: i
            }
        }
        PolynomialBezier.prototype.bounds = function() {
            return {
                x: extrema(this, 0),
                y: extrema(this, 1)
            }
        }, PolynomialBezier.prototype.boundingBox = function() {
            var t = this.bounds();
            return {
                left: t.x.min,
                right: t.x.max,
                top: t.y.min,
                bottom: t.y.max,
                width: t.x.max - t.x.min,
                height: t.y.max - t.y.min,
                cx: (t.x.max + t.x.min) / 2,
                cy: (t.y.max + t.y.min) / 2
            }
        };

        function intersectData(t, e, r) {
            var i = t.boundingBox();
            return {
                cx: i.cx,
                cy: i.cy,
                width: i.width,
                height: i.height,
                bez: t,
                t: (e + r) / 2,
                t1: e,
                t2: r
            }
        }

        function splitData(t) {
            var e = t.bez.split(.5);
            return [intersectData(e[0], t.t1, t.t), intersectData(e[1], t.t, t.t2)]
        }

        function boxIntersect(t, e) {
            return Math.abs(t.cx - e.cx) * 2 < t.width + e.width && Math.abs(t.cy - e.cy) * 2 < t.height + e.height
        }

        function intersectsImpl(t, e, r, i, s, n) {
            if (boxIntersect(t, e)) {
                if (r >= n || t.width <= i && t.height <= i && e.width <= i && e.height <= i) {
                    s.push([t.t, e.t]);
                    return
                }
                var a = splitData(t),
                    h = splitData(e);
                intersectsImpl(a[0], h[0], r + 1, i, s, n), intersectsImpl(a[0], h[1], r + 1, i, s, n), intersectsImpl(a[1], h[0], r + 1, i, s, n), intersectsImpl(a[1], h[1], r + 1, i, s, n)
            }
        }
        PolynomialBezier.prototype.intersections = function(t, e, r) {
            e === void 0 && (e = 2), r === void 0 && (r = 7);
            var i = [];
            return intersectsImpl(intersectData(this, 0, 1), intersectData(t, 0, 1), 0, e, i, r), i
        }, PolynomialBezier.shapeSegment = function(t, e) {
            var r = (e + 1) % t.length();
            return new PolynomialBezier(t.v[e], t.o[e], t.i[r], t.v[r], !0)
        }, PolynomialBezier.shapeSegmentInverted = function(t, e) {
            var r = (e + 1) % t.length();
            return new PolynomialBezier(t.v[r], t.i[r], t.o[e], t.v[e], !0)
        };

        function crossProduct(t, e) {
            return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]]
        }

        function lineIntersection(t, e, r, i) {
            var s = [t[0], t[1], 1],
                n = [e[0], e[1], 1],
                a = [r[0], r[1], 1],
                h = [i[0], i[1], 1],
                o = crossProduct(crossProduct(s, n), crossProduct(a, h));
            return floatZero(o[2]) ? null : [o[0] / o[2], o[1] / o[2]]
        }

        function polarOffset(t, e, r) {
            return [t[0] + Math.cos(e) * r, t[1] - Math.sin(e) * r]
        }

        function pointDistance(t, e) {
            return Math.hypot(t[0] - e[0], t[1] - e[1])
        }

        function pointEqual(t, e) {
            return floatEqual(t[0], e[0]) && floatEqual(t[1], e[1])
        }

        function ZigZagModifier() {}
        extendPrototype([ShapeModifier], ZigZagModifier), ZigZagModifier.prototype.initModifierProperties = function(t, e) {
            this.getValue = this.processKeys, this.amplitude = PropertyFactory.getProp(t, e.s, 0, null, this), this.frequency = PropertyFactory.getProp(t, e.r, 0, null, this), this.pointsType = PropertyFactory.getProp(t, e.pt, 0, null, this), this._isAnimated = this.amplitude.effectsSequence.length !== 0 || this.frequency.effectsSequence.length !== 0 || this.pointsType.effectsSequence.length !== 0
        };

        function setPoint(t, e, r, i, s, n, a) {
            var h = r - Math.PI / 2,
                o = r + Math.PI / 2,
                l = e[0] + Math.cos(r) * i * s,
                u = e[1] - Math.sin(r) * i * s;
            t.setTripleAt(l, u, l + Math.cos(h) * n, u - Math.sin(h) * n, l + Math.cos(o) * a, u - Math.sin(o) * a, t.length())
        }

        function getPerpendicularVector(t, e) {
            var r = [e[0] - t[0], e[1] - t[1]],
                i = -Math.PI * .5,
                s = [Math.cos(i) * r[0] - Math.sin(i) * r[1], Math.sin(i) * r[0] + Math.cos(i) * r[1]];
            return s
        }

        function getProjectingAngle(t, e) {
            var r = e === 0 ? t.length() - 1 : e - 1,
                i = (e + 1) % t.length(),
                s = t.v[r],
                n = t.v[i],
                a = getPerpendicularVector(s, n);
            return Math.atan2(0, 1) - Math.atan2(a[1], a[0])
        }

        function zigZagCorner(t, e, r, i, s, n, a) {
            var h = getProjectingAngle(e, r),
                o = e.v[r % e._length],
                l = e.v[r === 0 ? e._length - 1 : r - 1],
                u = e.v[(r + 1) % e._length],
                _ = n === 2 ? Math.sqrt(Math.pow(o[0] - l[0], 2) + Math.pow(o[1] - l[1], 2)) : 0,
                p = n === 2 ? Math.sqrt(Math.pow(o[0] - u[0], 2) + Math.pow(o[1] - u[1], 2)) : 0;
            setPoint(t, e.v[r % e._length], h, a, i, p / ((s + 1) * 2), _ / ((s + 1) * 2))
        }

        function zigZagSegment(t, e, r, i, s, n) {
            for (var a = 0; a < i; a += 1) {
                var h = (a + 1) / (i + 1),
                    o = s === 2 ? Math.sqrt(Math.pow(e.points[3][0] - e.points[0][0], 2) + Math.pow(e.points[3][1] - e.points[0][1], 2)) : 0,
                    l = e.normalAngle(h),
                    u = e.point(h);
                setPoint(t, u, l, n, r, o / ((i + 1) * 2), o / ((i + 1) * 2)), n = -n
            }
            return n
        }
        ZigZagModifier.prototype.processPath = function(t, e, r, i) {
            var s = t._length,
                n = shapePool.newElement();
            if (n.c = t.c, t.c || (s -= 1), s === 0) return n;
            var a = -1,
                h = PolynomialBezier.shapeSegment(t, 0);
            zigZagCorner(n, t, 0, e, r, i, a);
            for (var o = 0; o < s; o += 1) a = zigZagSegment(n, h, e, r, i, -a), o === s - 1 && !t.c ? h = null : h = PolynomialBezier.shapeSegment(t, (o + 1) % s), zigZagCorner(n, t, o + 1, e, r, i, a);
            return n
        }, ZigZagModifier.prototype.processShapes = function(t) {
            var e, r, i = this.shapes.length,
                s, n, a = this.amplitude.v,
                h = Math.max(0, Math.round(this.frequency.v)),
                o = this.pointsType.v;
            if (a !== 0) {
                var l, u;
                for (r = 0; r < i; r += 1) {
                    if (l = this.shapes[r], u = l.localShapeCollection, !(!l.shape._mdf && !this._mdf && !t))
                        for (u.releaseShapes(), l.shape._mdf = !0, e = l.shape.paths.shapes, n = l.shape.paths._length, s = 0; s < n; s += 1) u.addShape(this.processPath(e[s], a, h, o));
                    l.shape.paths = l.localShapeCollection
                }
            }
            this.dynamicProperties.length || (this._mdf = !1)
        };

        function linearOffset(t, e, r) {
            var i = Math.atan2(e[0] - t[0], e[1] - t[1]);
            return [polarOffset(t, i, r), polarOffset(e, i, r)]
        }

        function offsetSegment(t, e) {
            var r, i, s, n, a, h, o;
            o = linearOffset(t.points[0], t.points[1], e), r = o[0], i = o[1], o = linearOffset(t.points[1], t.points[2], e), s = o[0], n = o[1], o = linearOffset(t.points[2], t.points[3], e), a = o[0], h = o[1];
            var l = lineIntersection(r, i, s, n);
            l === null && (l = i);
            var u = lineIntersection(a, h, s, n);
            return u === null && (u = a), new PolynomialBezier(r, l, u, h)
        }

        function joinLines(t, e, r, i, s) {
            var n = e.points[3],
                a = r.points[0];
            if (i === 3 || pointEqual(n, a)) return n;
            if (i === 2) {
                var h = -e.tangentAngle(1),
                    o = -r.tangentAngle(0) + Math.PI,
                    l = lineIntersection(n, polarOffset(n, h + Math.PI / 2, 100), a, polarOffset(a, h + Math.PI / 2, 100)),
                    u = l ? pointDistance(l, n) : pointDistance(n, a) / 2,
                    _ = polarOffset(n, h, 2 * u * roundCorner);
                return t.setXYAt(_[0], _[1], "o", t.length() - 1), _ = polarOffset(a, o, 2 * u * roundCorner), t.setTripleAt(a[0], a[1], a[0], a[1], _[0], _[1], t.length()), a
            }
            var p = pointEqual(n, e.points[2]) ? e.points[0] : e.points[2],
                b = pointEqual(a, r.points[1]) ? r.points[3] : r.points[1],
                y = lineIntersection(p, n, a, b);
            return y && pointDistance(y, n) < s ? (t.setTripleAt(y[0], y[1], y[0], y[1], y[0], y[1], t.length()), y) : n
        }

        function getIntersection(t, e) {
            var r = t.intersections(e);
            return r.length && floatEqual(r[0][0], 1) && r.shift(), r.length ? r[0] : null
        }

        function pruneSegmentIntersection(t, e) {
            var r = t.slice(),
                i = e.slice(),
                s = getIntersection(t[t.length - 1], e[0]);
            return s && (r[t.length - 1] = t[t.length - 1].split(s[0])[0], i[0] = e[0].split(s[1])[1]), t.length > 1 && e.length > 1 && (s = getIntersection(t[0], e[e.length - 1]), s) ? [
                [t[0].split(s[0])[0]],
                [e[e.length - 1].split(s[1])[1]]
            ] : [r, i]
        }

        function pruneIntersections(t) {
            for (var e, r = 1; r < t.length; r += 1) e = pruneSegmentIntersection(t[r - 1], t[r]), t[r - 1] = e[0], t[r] = e[1];
            return t.length > 1 && (e = pruneSegmentIntersection(t[t.length - 1], t[0]), t[t.length - 1] = e[0], t[0] = e[1]), t
        }

        function offsetSegmentSplit(t, e) {
            var r = t.inflectionPoints(),
                i, s, n, a;
            if (r.length === 0) return [offsetSegment(t, e)];
            if (r.length === 1 || floatEqual(r[1], 1)) return n = t.split(r[0]), i = n[0], s = n[1], [offsetSegment(i, e), offsetSegment(s, e)];
            n = t.split(r[0]), i = n[0];
            var h = (r[1] - r[0]) / (1 - r[0]);
            return n = n[1].split(h), a = n[0], s = n[1], [offsetSegment(i, e), offsetSegment(a, e), offsetSegment(s, e)]
        }

        function OffsetPathModifier() {}
        extendPrototype([ShapeModifier], OffsetPathModifier), OffsetPathModifier.prototype.initModifierProperties = function(t, e) {
            this.getValue = this.processKeys, this.amount = PropertyFactory.getProp(t, e.a, 0, null, this), this.miterLimit = PropertyFactory.getProp(t, e.ml, 0, null, this), this.lineJoin = e.lj, this._isAnimated = this.amount.effectsSequence.length !== 0
        }, OffsetPathModifier.prototype.processPath = function(t, e, r, i) {
            var s = shapePool.newElement();
            s.c = t.c;
            var n = t.length();
            t.c || (n -= 1);
            var a, h, o, l = [];
            for (a = 0; a < n; a += 1) o = PolynomialBezier.shapeSegment(t, a), l.push(offsetSegmentSplit(o, e));
            if (!t.c)
                for (a = n - 1; a >= 0; a -= 1) o = PolynomialBezier.shapeSegmentInverted(t, a), l.push(offsetSegmentSplit(o, e));
            l = pruneIntersections(l);
            var u = null,
                _ = null;
            for (a = 0; a < l.length; a += 1) {
                var p = l[a];
                for (_ && (u = joinLines(s, _, p[0], r, i)), _ = p[p.length - 1], h = 0; h < p.length; h += 1) o = p[h], u && pointEqual(o.points[0], u) ? s.setXYAt(o.points[1][0], o.points[1][1], "o", s.length() - 1) : s.setTripleAt(o.points[0][0], o.points[0][1], o.points[1][0], o.points[1][1], o.points[0][0], o.points[0][1], s.length()), s.setTripleAt(o.points[3][0], o.points[3][1], o.points[3][0], o.points[3][1], o.points[2][0], o.points[2][1], s.length()), u = o.points[3]
            }
            return l.length && joinLines(s, _, l[0][0], r, i), s
        }, OffsetPathModifier.prototype.processShapes = function(t) {
            var e, r, i = this.shapes.length,
                s, n, a = this.amount.v,
                h = this.miterLimit.v,
                o = this.lineJoin;
            if (a !== 0) {
                var l, u;
                for (r = 0; r < i; r += 1) {
                    if (l = this.shapes[r], u = l.localShapeCollection, !(!l.shape._mdf && !this._mdf && !t))
                        for (u.releaseShapes(), l.shape._mdf = !0, e = l.shape.paths.shapes, n = l.shape.paths._length, s = 0; s < n; s += 1) u.addShape(this.processPath(e[s], a, o, h));
                    l.shape.paths = l.localShapeCollection
                }
            }
            this.dynamicProperties.length || (this._mdf = !1)
        };

        function getFontProperties(t) {
            for (var e = t.fStyle ? t.fStyle.split(" ") : [], r = "normal", i = "normal", s = e.length, n, a = 0; a < s; a += 1) switch (n = e[a].toLowerCase(), n) {
                case "italic":
                    i = "italic";
                    break;
                case "bold":
                    r = "700";
                    break;
                case "black":
                    r = "900";
                    break;
                case "medium":
                    r = "500";
                    break;
                case "regular":
                case "normal":
                    r = "400";
                    break;
                case "light":
                case "thin":
                    r = "200";
                    break
            }
            return {
                style: i,
                weight: t.fWeight || r
            }
        }
        var FontManager = function() {
            var t = 5e3,
                e = {
                    w: 0,
                    size: 0,
                    shapes: [],
                    data: {
                        shapes: []
                    }
                },
                r = [];
            r = r.concat([2304, 2305, 2306, 2307, 2362, 2363, 2364, 2364, 2366, 2367, 2368, 2369, 2370, 2371, 2372, 2373, 2374, 2375, 2376, 2377, 2378, 2379, 2380, 2381, 2382, 2383, 2387, 2388, 2389, 2390, 2391, 2402, 2403]);
            var i = 127988,
                s = 917631,
                n = 917601,
                a = 917626,
                h = 65039,
                o = 8205,
                l = 127462,
                u = 127487,
                _ = ["d83cdffb", "d83cdffc", "d83cdffd", "d83cdffe", "d83cdfff"];

            function p(x) {
                var T = x.split(","),
                    g, S = T.length,
                    k = [];
                for (g = 0; g < S; g += 1) T[g] !== "sans-serif" && T[g] !== "monospace" && k.push(T[g]);
                return k.join(",")
            }

            function b(x, T) {
                var g = createTag("span");
                g.setAttribute("aria-hidden", !0), g.style.fontFamily = T;
                var S = createTag("span");
                S.innerText = "giItT1WQy@!-/#", g.style.position = "absolute", g.style.left = "-10000px", g.style.top = "-10000px", g.style.fontSize = "300px", g.style.fontVariant = "normal", g.style.fontStyle = "normal", g.style.fontWeight = "normal", g.style.letterSpacing = "0", g.appendChild(S), document.body.appendChild(g);
                var k = S.offsetWidth;
                return S.style.fontFamily = p(x) + ", " + T, {
                    node: S,
                    w: k,
                    parent: g
                }
            }

            function y() {
                var x, T = this.fonts.length,
                    g, S, k = T;
                for (x = 0; x < T; x += 1) this.fonts[x].loaded ? k -= 1 : this.fonts[x].fOrigin === "n" || this.fonts[x].origin === 0 ? this.fonts[x].loaded = !0 : (g = this.fonts[x].monoCase.node, S = this.fonts[x].monoCase.w, g.offsetWidth !== S ? (k -= 1, this.fonts[x].loaded = !0) : (g = this.fonts[x].sansCase.node, S = this.fonts[x].sansCase.w, g.offsetWidth !== S && (k -= 1, this.fonts[x].loaded = !0)), this.fonts[x].loaded && (this.fonts[x].sansCase.parent.parentNode.removeChild(this.fonts[x].sansCase.parent), this.fonts[x].monoCase.parent.parentNode.removeChild(this.fonts[x].monoCase.parent)));
                k !== 0 && Date.now() - this.initTime < t ? setTimeout(this.checkLoadedFontsBinded, 20) : setTimeout(this.setIsLoadedBinded, 10)
            }

            function d(x, T) {
                var g = document.body && T ? "svg" : "canvas",
                    S, k = getFontProperties(x);
                if (g === "svg") {
                    var F = createNS("text");
                    F.style.fontSize = "100px", F.setAttribute("font-family", x.fFamily), F.setAttribute("font-style", k.style), F.setAttribute("font-weight", k.weight), F.textContent = "1", x.fClass ? (F.style.fontFamily = "inherit", F.setAttribute("class", x.fClass)) : F.style.fontFamily = x.fFamily, T.appendChild(F), S = F
                } else {
                    var D = new OffscreenCanvas(500, 500).getContext("2d");
                    D.font = k.style + " " + k.weight + " 100px " + x.fFamily, S = D
                }

                function N(z) {
                    return g === "svg" ? (S.textContent = z, S.getComputedTextLength()) : S.measureText(z).width
                }
                return {
                    measureText: N
                }
            }

            function E(x, T) {
                if (!x) {
                    this.isLoaded = !0;
                    return
                }
                if (this.chars) {
                    this.isLoaded = !0, this.fonts = x.list;
                    return
                }
                if (!document.body) {
                    this.isLoaded = !0, x.list.forEach(function(Y) {
                        Y.helper = d(Y), Y.cache = {}
                    }), this.fonts = x.list;
                    return
                }
                var g = x.list,
                    S, k = g.length,
                    F = k;
                for (S = 0; S < k; S += 1) {
                    var D = !0,
                        N, z;
                    if (g[S].loaded = !1, g[S].monoCase = b(g[S].fFamily, "monospace"), g[S].sansCase = b(g[S].fFamily, "sans-serif"), !g[S].fPath) g[S].loaded = !0, F -= 1;
                    else if (g[S].fOrigin === "p" || g[S].origin === 3) {
                        if (N = document.querySelectorAll('style[f-forigin="p"][f-family="' + g[S].fFamily + '"], style[f-origin="3"][f-family="' + g[S].fFamily + '"]'), N.length > 0 && (D = !1), D) {
                            var j = createTag("style");
                            j.setAttribute("f-forigin", g[S].fOrigin), j.setAttribute("f-origin", g[S].origin), j.setAttribute("f-family", g[S].fFamily), j.type = "text/css", j.innerText = "@font-face {font-family: " + g[S].fFamily + "; font-style: normal; src: url('" + g[S].fPath + "');}", T.appendChild(j)
                        }
                    } else if (g[S].fOrigin === "g" || g[S].origin === 1) {
                        for (N = document.querySelectorAll('link[f-forigin="g"], link[f-origin="1"]'), z = 0; z < N.length; z += 1) N[z].href.indexOf(g[S].fPath) !== -1 && (D = !1);
                        if (D) {
                            var H = createTag("link");
                            H.setAttribute("f-forigin", g[S].fOrigin), H.setAttribute("f-origin", g[S].origin), H.type = "text/css", H.rel = "stylesheet", H.href = g[S].fPath, document.body.appendChild(H)
                        }
                    } else if (g[S].fOrigin === "t" || g[S].origin === 2) {
                        for (N = document.querySelectorAll('script[f-forigin="t"], script[f-origin="2"]'), z = 0; z < N.length; z += 1) g[S].fPath === N[z].src && (D = !1);
                        if (D) {
                            var X = createTag("link");
                            X.setAttribute("f-forigin", g[S].fOrigin), X.setAttribute("f-origin", g[S].origin), X.setAttribute("rel", "stylesheet"), X.setAttribute("href", g[S].fPath), T.appendChild(X)
                        }
                    }
                    g[S].helper = d(g[S], T), g[S].cache = {}, this.fonts.push(g[S])
                }
                F === 0 ? this.isLoaded = !0 : setTimeout(this.checkLoadedFonts.bind(this), 100)
            }

            function c(x) {
                if (x) {
                    this.chars || (this.chars = []);
                    var T, g = x.length,
                        S, k = this.chars.length,
                        F;
                    for (T = 0; T < g; T += 1) {
                        for (S = 0, F = !1; S < k;) this.chars[S].style === x[T].style && this.chars[S].fFamily === x[T].fFamily && this.chars[S].ch === x[T].ch && (F = !0), S += 1;
                        F || (this.chars.push(x[T]), k += 1)
                    }
                }
            }

            function m(x, T, g) {
                for (var S = 0, k = this.chars.length; S < k;) {
                    if (this.chars[S].ch === x && this.chars[S].style === T && this.chars[S].fFamily === g) return this.chars[S];
                    S += 1
                }
                return (typeof x == "string" && x.charCodeAt(0) !== 13 || !x) && console && console.warn && !this._warned && (this._warned = !0, console.warn("Missing character from exported characters list: ", x, T, g)), e
            }

            function f(x, T, g) {
                var S = this.getFontByName(T),
                    k = x;
                if (!S.cache[k]) {
                    var F = S.helper;
                    if (x === " ") {
                        var D = F.measureText("|" + x + "|"),
                            N = F.measureText("||");
                        S.cache[k] = (D - N) / 100
                    } else S.cache[k] = F.measureText(x) / 100
                }
                return S.cache[k] * g
            }

            function v(x) {
                for (var T = 0, g = this.fonts.length; T < g;) {
                    if (this.fonts[T].fName === x) return this.fonts[T];
                    T += 1
                }
                return this.fonts[0]
            }

            function P(x) {
                var T = 0,
                    g = x.charCodeAt(0);
                if (g >= 55296 && g <= 56319) {
                    var S = x.charCodeAt(1);
                    S >= 56320 && S <= 57343 && (T = (g - 55296) * 1024 + S - 56320 + 65536)
                }
                return T
            }

            function C(x, T) {
                var g = x.toString(16) + T.toString(16);
                return _.indexOf(g) !== -1
            }

            function A(x) {
                return x === o
            }

            function M(x) {
                return x === h
            }

            function I(x) {
                var T = P(x);
                return T >= l && T <= u
            }

            function V(x) {
                return I(x.substr(0, 2)) && I(x.substr(2, 2))
            }

            function R(x) {
                return r.indexOf(x) !== -1
            }

            function L(x, T) {
                var g = P(x.substr(T, 2));
                if (g !== i) return !1;
                var S = 0;
                for (T += 2; S < 5;) {
                    if (g = P(x.substr(T, 2)), g < n || g > a) return !1;
                    S += 1, T += 2
                }
                return P(x.substr(T, 2)) === s
            }

            function O() {
                this.isLoaded = !0
            }
            var B = function() {
                this.fonts = [], this.chars = null, this.typekitLoaded = 0, this.isLoaded = !1, this._warned = !1, this.initTime = Date.now(), this.setIsLoadedBinded = this.setIsLoaded.bind(this), this.checkLoadedFontsBinded = this.checkLoadedFonts.bind(this)
            };
            B.isModifier = C, B.isZeroWidthJoiner = A, B.isFlagEmoji = V, B.isRegionalCode = I, B.isCombinedCharacter = R, B.isRegionalFlag = L, B.isVariationSelector = M, B.BLACK_FLAG_CODE_POINT = i;
            var w = {
                addChars: c,
                addFonts: E,
                getCharData: m,
                getFontByName: v,
                measureText: f,
                checkLoadedFonts: y,
                setIsLoaded: O
            };
            return B.prototype = w, B
        }();

        function SlotManager(t) {
            this.animationData = t
        }
        SlotManager.prototype.getProp = function(t) {
            return this.animationData.slots && this.animationData.slots[t.sid] ? Object.assign(t, this.animationData.slots[t.sid].p) : t
        };

        function slotFactory(t) {
            return new SlotManager(t)
        }

        function RenderableElement() {}
        RenderableElement.prototype = {
            initRenderable: function() {
                this.isInRange = !1, this.hidden = !1, this.isTransparent = !1, this.renderableComponents = []
            },
            addRenderableComponent: function(e) {
                this.renderableComponents.indexOf(e) === -1 && this.renderableComponents.push(e)
            },
            removeRenderableComponent: function(e) {
                this.renderableComponents.indexOf(e) !== -1 && this.renderableComponents.splice(this.renderableComponents.indexOf(e), 1)
            },
            prepareRenderableFrame: function(e) {
                this.checkLayerLimits(e)
            },
            checkTransparency: function() {
                this.finalTransform.mProp.o.v <= 0 ? !this.isTransparent && this.globalData.renderConfig.hideOnTransparent && (this.isTransparent = !0, this.hide()) : this.isTransparent && (this.isTransparent = !1, this.show())
            },
            checkLayerLimits: function(e) {
                this.data.ip - this.data.st <= e && this.data.op - this.data.st > e ? this.isInRange !== !0 && (this.globalData._mdf = !0, this._mdf = !0, this.isInRange = !0, this.show()) : this.isInRange !== !1 && (this.globalData._mdf = !0, this.isInRange = !1, this.hide())
            },
            renderRenderable: function() {
                var e, r = this.renderableComponents.length;
                for (e = 0; e < r; e += 1) this.renderableComponents[e].renderFrame(this._isFirstFrame)
            },
            sourceRectAtTime: function() {
                return {
                    top: 0,
                    left: 0,
                    width: 100,
                    height: 100
                }
            },
            getLayerSize: function() {
                return this.data.ty === 5 ? {
                    w: this.data.textData.width,
                    h: this.data.textData.height
                } : {
                    w: this.data.width,
                    h: this.data.height
                }
            }
        };
        var getBlendMode = function() {
            var t = {
                0: "source-over",
                1: "multiply",
                2: "screen",
                3: "overlay",
                4: "darken",
                5: "lighten",
                6: "color-dodge",
                7: "color-burn",
                8: "hard-light",
                9: "soft-light",
                10: "difference",
                11: "exclusion",
                12: "hue",
                13: "saturation",
                14: "color",
                15: "luminosity"
            };
            return function(e) {
                return t[e] || ""
            }
        }();

        function SliderEffect(t, e, r) {
            this.p = PropertyFactory.getProp(e, t.v, 0, 0, r)
        }

        function AngleEffect(t, e, r) {
            this.p = PropertyFactory.getProp(e, t.v, 0, 0, r)
        }

        function ColorEffect(t, e, r) {
            this.p = PropertyFactory.getProp(e, t.v, 1, 0, r)
        }

        function PointEffect(t, e, r) {
            this.p = PropertyFactory.getProp(e, t.v, 1, 0, r)
        }

        function LayerIndexEffect(t, e, r) {
            this.p = PropertyFactory.getProp(e, t.v, 0, 0, r)
        }

        function MaskIndexEffect(t, e, r) {
            this.p = PropertyFactory.getProp(e, t.v, 0, 0, r)
        }

        function CheckboxEffect(t, e, r) {
            this.p = PropertyFactory.getProp(e, t.v, 0, 0, r)
        }

        function NoValueEffect() {
            this.p = {}
        }

        function EffectsManager(t, e) {
            var r = t.ef || [];
            this.effectElements = [];
            var i, s = r.length,
                n;
            for (i = 0; i < s; i += 1) n = new GroupEffect(r[i], e), this.effectElements.push(n)
        }

        function GroupEffect(t, e) {
            this.init(t, e)
        }
        extendPrototype([DynamicPropertyContainer], GroupEffect), GroupEffect.prototype.getValue = GroupEffect.prototype.iterateDynamicProperties, GroupEffect.prototype.init = function(t, e) {
            this.data = t, this.effectElements = [], this.initDynamicPropertyContainer(e);
            var r, i = this.data.ef.length,
                s, n = this.data.ef;
            for (r = 0; r < i; r += 1) {
                switch (s = null, n[r].ty) {
                    case 0:
                        s = new SliderEffect(n[r], e, this);
                        break;
                    case 1:
                        s = new AngleEffect(n[r], e, this);
                        break;
                    case 2:
                        s = new ColorEffect(n[r], e, this);
                        break;
                    case 3:
                        s = new PointEffect(n[r], e, this);
                        break;
                    case 4:
                    case 7:
                        s = new CheckboxEffect(n[r], e, this);
                        break;
                    case 10:
                        s = new LayerIndexEffect(n[r], e, this);
                        break;
                    case 11:
                        s = new MaskIndexEffect(n[r], e, this);
                        break;
                    case 5:
                        s = new EffectsManager(n[r], e);
                        break;
                    default:
                        s = new NoValueEffect(n[r]);
                        break
                }
                s && this.effectElements.push(s)
            }
        };

        function BaseElement() {}
        BaseElement.prototype = {
            checkMasks: function() {
                if (!this.data.hasMask) return !1;
                for (var e = 0, r = this.data.masksProperties.length; e < r;) {
                    if (this.data.masksProperties[e].mode !== "n" && this.data.masksProperties[e].cl !== !1) return !0;
                    e += 1
                }
                return !1
            },
            initExpressions: function() {
                var e = getExpressionInterfaces();
                if (e) {
                    var r = e("layer"),
                        i = e("effects"),
                        s = e("shape"),
                        n = e("text"),
                        a = e("comp");
                    this.layerInterface = r(this), this.data.hasMask && this.maskManager && this.layerInterface.registerMaskInterface(this.maskManager);
                    var h = i.createEffectsInterface(this, this.layerInterface);
                    this.layerInterface.registerEffectsInterface(h), this.data.ty === 0 || this.data.xt ? this.compInterface = a(this) : this.data.ty === 4 ? (this.layerInterface.shapeInterface = s(this.shapesData, this.itemsData, this.layerInterface), this.layerInterface.content = this.layerInterface.shapeInterface) : this.data.ty === 5 && (this.layerInterface.textInterface = n(this), this.layerInterface.text = this.layerInterface.textInterface)
                }
            },
            setBlendMode: function() {
                var e = getBlendMode(this.data.bm),
                    r = this.baseElement || this.layerElement;
                r.style["mix-blend-mode"] = e
            },
            initBaseData: function(e, r, i) {
                this.globalData = r, this.comp = i, this.data = e, this.layerId = createElementID(), this.data.sr || (this.data.sr = 1), this.effectsManager = new EffectsManager(this.data, this, this.dynamicProperties)
            },
            getType: function() {
                return this.type
            },
            sourceRectAtTime: function() {}
        };

        function FrameElement() {}
        FrameElement.prototype = {
            initFrame: function() {
                this._isFirstFrame = !1, this.dynamicProperties = [], this._mdf = !1
            },
            prepareProperties: function(e, r) {
                var i, s = this.dynamicProperties.length;
                for (i = 0; i < s; i += 1)(r || this._isParent && this.dynamicProperties[i].propType === "transform") && (this.dynamicProperties[i].getValue(), this.dynamicProperties[i]._mdf && (this.globalData._mdf = !0, this._mdf = !0))
            },
            addDynamicProperty: function(e) {
                this.dynamicProperties.indexOf(e) === -1 && this.dynamicProperties.push(e)
            }
        };

        function FootageElement(t, e, r) {
            this.initFrame(), this.initRenderable(), this.assetData = e.getAssetData(t.refId), this.footageData = e.imageLoader.getAsset(this.assetData), this.initBaseData(t, e, r)
        }
        FootageElement.prototype.prepareFrame = function() {}, extendPrototype([RenderableElement, BaseElement, FrameElement], FootageElement), FootageElement.prototype.getBaseElement = function() {
            return null
        }, FootageElement.prototype.renderFrame = function() {}, FootageElement.prototype.destroy = function() {}, FootageElement.prototype.initExpressions = function() {
            var t = getExpressionInterfaces();
            if (t) {
                var e = t("footage");
                this.layerInterface = e(this)
            }
        }, FootageElement.prototype.getFootageData = function() {
            return this.footageData
        };

        function AudioElement(t, e, r) {
            this.initFrame(), this.initRenderable(), this.assetData = e.getAssetData(t.refId), this.initBaseData(t, e, r), this._isPlaying = !1, this._canPlay = !1;
            var i = this.globalData.getAssetsPath(this.assetData);
            this.audio = this.globalData.audioController.createAudio(i), this._currentTime = 0, this.globalData.audioController.addAudio(this), this._volumeMultiplier = 1, this._volume = 1, this._previousVolume = null, this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : {
                _placeholder: !0
            }, this.lv = PropertyFactory.getProp(this, t.au && t.au.lv ? t.au.lv : {
                k: [100]
            }, 1, .01, this)
        }
        AudioElement.prototype.prepareFrame = function(t) {
            if (this.prepareRenderableFrame(t, !0), this.prepareProperties(t, !0), this.tm._placeholder) this._currentTime = t / this.data.sr;
            else {
                var e = this.tm.v;
                this._currentTime = e
            }
            this._volume = this.lv.v[0];
            var r = this._volume * this._volumeMultiplier;
            this._previousVolume !== r && (this._previousVolume = r, this.audio.volume(r))
        }, extendPrototype([RenderableElement, BaseElement, FrameElement], AudioElement), AudioElement.prototype.renderFrame = function() {
            this.isInRange && this._canPlay && (this._isPlaying ? (!this.audio.playing() || Math.abs(this._currentTime / this.globalData.frameRate - this.audio.seek()) > .1) && this.audio.seek(this._currentTime / this.globalData.frameRate) : (this.audio.play(), this.audio.seek(this._currentTime / this.globalData.frameRate), this._isPlaying = !0))
        }, AudioElement.prototype.show = function() {}, AudioElement.prototype.hide = function() {
            this.audio.pause(), this._isPlaying = !1
        }, AudioElement.prototype.pause = function() {
            this.audio.pause(), this._isPlaying = !1, this._canPlay = !1
        }, AudioElement.prototype.resume = function() {
            this._canPlay = !0
        }, AudioElement.prototype.setRate = function(t) {
            this.audio.rate(t)
        }, AudioElement.prototype.volume = function(t) {
            this._volumeMultiplier = t, this._previousVolume = t * this._volume, this.audio.volume(this._previousVolume)
        }, AudioElement.prototype.getBaseElement = function() {
            return null
        }, AudioElement.prototype.destroy = function() {}, AudioElement.prototype.sourceRectAtTime = function() {}, AudioElement.prototype.initExpressions = function() {};

        function BaseRenderer() {}
        BaseRenderer.prototype.checkLayers = function(t) {
            var e, r = this.layers.length,
                i;
            for (this.completeLayers = !0, e = r - 1; e >= 0; e -= 1) this.elements[e] || (i = this.layers[e], i.ip - i.st <= t - this.layers[e].st && i.op - i.st > t - this.layers[e].st && this.buildItem(e)), this.completeLayers = this.elements[e] ? this.completeLayers : !1;
            this.checkPendingElements()
        }, BaseRenderer.prototype.createItem = function(t) {
            switch (t.ty) {
                case 2:
                    return this.createImage(t);
                case 0:
                    return this.createComp(t);
                case 1:
                    return this.createSolid(t);
                case 3:
                    return this.createNull(t);
                case 4:
                    return this.createShape(t);
                case 5:
                    return this.createText(t);
                case 6:
                    return this.createAudio(t);
                case 13:
                    return this.createCamera(t);
                case 15:
                    return this.createFootage(t);
                default:
                    return this.createNull(t)
            }
        }, BaseRenderer.prototype.createCamera = function() {
            throw new Error("You're using a 3d camera. Try the html renderer.")
        }, BaseRenderer.prototype.createAudio = function(t) {
            return new AudioElement(t, this.globalData, this)
        }, BaseRenderer.prototype.createFootage = function(t) {
            return new FootageElement(t, this.globalData, this)
        }, BaseRenderer.prototype.buildAllItems = function() {
            var t, e = this.layers.length;
            for (t = 0; t < e; t += 1) this.buildItem(t);
            this.checkPendingElements()
        }, BaseRenderer.prototype.includeLayers = function(t) {
            this.completeLayers = !1;
            var e, r = t.length,
                i, s = this.layers.length;
            for (e = 0; e < r; e += 1)
                for (i = 0; i < s;) {
                    if (this.layers[i].id === t[e].id) {
                        this.layers[i] = t[e];
                        break
                    }
                    i += 1
                }
        }, BaseRenderer.prototype.setProjectInterface = function(t) {
            this.globalData.projectInterface = t
        }, BaseRenderer.prototype.initItems = function() {
            this.globalData.progressiveLoad || this.buildAllItems()
        }, BaseRenderer.prototype.buildElementParenting = function(t, e, r) {
            for (var i = this.elements, s = this.layers, n = 0, a = s.length; n < a;) s[n].ind == e && (!i[n] || i[n] === !0 ? (this.buildItem(n), this.addPendingElement(t)) : (r.push(i[n]), i[n].setAsParent(), s[n].parent !== void 0 ? this.buildElementParenting(t, s[n].parent, r) : t.setHierarchy(r))), n += 1
        }, BaseRenderer.prototype.addPendingElement = function(t) {
            this.pendingElements.push(t)
        }, BaseRenderer.prototype.searchExtraCompositions = function(t) {
            var e, r = t.length;
            for (e = 0; e < r; e += 1)
                if (t[e].xt) {
                    var i = this.createComp(t[e]);
                    i.initExpressions(), this.globalData.projectInterface.registerComposition(i)
                }
        }, BaseRenderer.prototype.getElementById = function(t) {
            var e, r = this.elements.length;
            for (e = 0; e < r; e += 1)
                if (this.elements[e].data.ind === t) return this.elements[e];
            return null
        }, BaseRenderer.prototype.getElementByPath = function(t) {
            var e = t.shift(),
                r;
            if (typeof e == "number") r = this.elements[e];
            else {
                var i, s = this.elements.length;
                for (i = 0; i < s; i += 1)
                    if (this.elements[i].data.nm === e) {
                        r = this.elements[i];
                        break
                    }
            }
            return t.length === 0 ? r : r.getElementByPath(t)
        }, BaseRenderer.prototype.setupGlobalData = function(t, e) {
            this.globalData.fontManager = new FontManager, this.globalData.slotManager = slotFactory(t), this.globalData.fontManager.addChars(t.chars), this.globalData.fontManager.addFonts(t.fonts, e), this.globalData.getAssetData = this.animationItem.getAssetData.bind(this.animationItem), this.globalData.getAssetsPath = this.animationItem.getAssetsPath.bind(this.animationItem), this.globalData.imageLoader = this.animationItem.imagePreloader, this.globalData.audioController = this.animationItem.audioController, this.globalData.frameId = 0, this.globalData.frameRate = t.fr, this.globalData.nm = t.nm, this.globalData.compSize = {
                w: t.w,
                h: t.h
            }
        };
        var effectTypes = {
            TRANSFORM_EFFECT: "transformEFfect"
        };

        function TransformElement() {}
        TransformElement.prototype = {
            initTransform: function() {
                var e = new Matrix;
                this.finalTransform = {
                    mProp: this.data.ks ? TransformPropertyFactory.getTransformProperty(this, this.data.ks, this) : {
                        o: 0
                    },
                    _matMdf: !1,
                    _localMatMdf: !1,
                    _opMdf: !1,
                    mat: e,
                    localMat: e,
                    localOpacity: 1
                }, this.data.ao && (this.finalTransform.mProp.autoOriented = !0), this.data.ty
            },
            renderTransform: function() {
                if (this.finalTransform._opMdf = this.finalTransform.mProp.o._mdf || this._isFirstFrame, this.finalTransform._matMdf = this.finalTransform.mProp._mdf || this._isFirstFrame, this.hierarchy) {
                    var e, r = this.finalTransform.mat,
                        i = 0,
                        s = this.hierarchy.length;
                    if (!this.finalTransform._matMdf)
                        for (; i < s;) {
                            if (this.hierarchy[i].finalTransform.mProp._mdf) {
                                this.finalTransform._matMdf = !0;
                                break
                            }
                            i += 1
                        }
                    if (this.finalTransform._matMdf)
                        for (e = this.finalTransform.mProp.v.props, r.cloneFromProps(e), i = 0; i < s; i += 1) r.multiply(this.hierarchy[i].finalTransform.mProp.v)
                }
                this.finalTransform._matMdf && (this.finalTransform._localMatMdf = this.finalTransform._matMdf), this.finalTransform._opMdf && (this.finalTransform.localOpacity = this.finalTransform.mProp.o.v)
            },
            renderLocalTransform: function() {
                if (this.localTransforms) {
                    var e = 0,
                        r = this.localTransforms.length;
                    if (this.finalTransform._localMatMdf = this.finalTransform._matMdf, !this.finalTransform._localMatMdf || !this.finalTransform._opMdf)
                        for (; e < r;) this.localTransforms[e]._mdf && (this.finalTransform._localMatMdf = !0), this.localTransforms[e]._opMdf && !this.finalTransform._opMdf && (this.finalTransform.localOpacity = this.finalTransform.mProp.o.v, this.finalTransform._opMdf = !0), e += 1;
                    if (this.finalTransform._localMatMdf) {
                        var i = this.finalTransform.localMat;
                        for (this.localTransforms[0].matrix.clone(i), e = 1; e < r; e += 1) {
                            var s = this.localTransforms[e].matrix;
                            i.multiply(s)
                        }
                        i.multiply(this.finalTransform.mat)
                    }
                    if (this.finalTransform._opMdf) {
                        var n = this.finalTransform.localOpacity;
                        for (e = 0; e < r; e += 1) n *= this.localTransforms[e].opacity * .01;
                        this.finalTransform.localOpacity = n
                    }
                }
            },
            searchEffectTransforms: function() {
                if (this.renderableEffectsManager) {
                    var e = this.renderableEffectsManager.getEffects(effectTypes.TRANSFORM_EFFECT);
                    if (e.length) {
                        this.localTransforms = [], this.finalTransform.localMat = new Matrix;
                        var r = 0,
                            i = e.length;
                        for (r = 0; r < i; r += 1) this.localTransforms.push(e[r])
                    }
                }
            },
            globalToLocal: function(e) {
                var r = [];
                r.push(this.finalTransform);
                for (var i = !0, s = this.comp; i;) s.finalTransform ? (s.data.hasMask && r.splice(0, 0, s.finalTransform), s = s.comp) : i = !1;
                var n, a = r.length,
                    h;
                for (n = 0; n < a; n += 1) h = r[n].mat.applyToPointArray(0, 0, 0), e = [e[0] - h[0], e[1] - h[1], 0];
                return e
            },
            mHelper: new Matrix
        };

        function MaskElement(t, e, r) {
            this.data = t, this.element = e, this.globalData = r, this.storedData = [], this.masksProperties = this.data.masksProperties || [], this.maskElement = null;
            var i = this.globalData.defs,
                s, n = this.masksProperties ? this.masksProperties.length : 0;
            this.viewData = createSizedArray(n), this.solidPath = "";
            var a, h = this.masksProperties,
                o = 0,
                l = [],
                u, _, p = createElementID(),
                b, y, d, E, c = "clipPath",
                m = "clip-path";
            for (s = 0; s < n; s += 1)
                if ((h[s].mode !== "a" && h[s].mode !== "n" || h[s].inv || h[s].o.k !== 100 || h[s].o.x) && (c = "mask", m = "mask"), (h[s].mode === "s" || h[s].mode === "i") && o === 0 ? (b = createNS("rect"), b.setAttribute("fill", "#ffffff"), b.setAttribute("width", this.element.comp.data.w || 0), b.setAttribute("height", this.element.comp.data.h || 0), l.push(b)) : b = null, a = createNS("path"), h[s].mode === "n") this.viewData[s] = {
                    op: PropertyFactory.getProp(this.element, h[s].o, 0, .01, this.element),
                    prop: ShapePropertyFactory.getShapeProp(this.element, h[s], 3),
                    elem: a,
                    lastPath: ""
                }, i.appendChild(a);
                else {
                    o += 1, a.setAttribute("fill", h[s].mode === "s" ? "#000000" : "#ffffff"), a.setAttribute("clip-rule", "nonzero");
                    var f;
                    if (h[s].x.k !== 0 ? (c = "mask", m = "mask", E = PropertyFactory.getProp(this.element, h[s].x, 0, null, this.element), f = createElementID(), y = createNS("filter"), y.setAttribute("id", f), d = createNS("feMorphology"), d.setAttribute("operator", "erode"), d.setAttribute("in", "SourceGraphic"), d.setAttribute("radius", "0"), y.appendChild(d), i.appendChild(y), a.setAttribute("stroke", h[s].mode === "s" ? "#000000" : "#ffffff")) : (d = null, E = null), this.storedData[s] = {
                            elem: a,
                            x: E,
                            expan: d,
                            lastPath: "",
                            lastOperator: "",
                            filterId: f,
                            lastRadius: 0
                        }, h[s].mode === "i") {
                        _ = l.length;
                        var v = createNS("g");
                        for (u = 0; u < _; u += 1) v.appendChild(l[u]);
                        var P = createNS("mask");
                        P.setAttribute("mask-type", "alpha"), P.setAttribute("id", p + "_" + o), P.appendChild(a), i.appendChild(P), v.setAttribute("mask", "url(" + getLocationHref() + "#" + p + "_" + o + ")"), l.length = 0, l.push(v)
                    } else l.push(a);
                    h[s].inv && !this.solidPath && (this.solidPath = this.createLayerSolidPath()), this.viewData[s] = {
                        elem: a,
                        lastPath: "",
                        op: PropertyFactory.getProp(this.element, h[s].o, 0, .01, this.element),
                        prop: ShapePropertyFactory.getShapeProp(this.element, h[s], 3),
                        invRect: b
                    }, this.viewData[s].prop.k || this.drawPath(h[s], this.viewData[s].prop.v, this.viewData[s])
                }
            for (this.maskElement = createNS(c), n = l.length, s = 0; s < n; s += 1) this.maskElement.appendChild(l[s]);
            o > 0 && (this.maskElement.setAttribute("id", p), this.element.maskedElement.setAttribute(m, "url(" + getLocationHref() + "#" + p + ")"), i.appendChild(this.maskElement)), this.viewData.length && this.element.addRenderableComponent(this)
        }
        MaskElement.prototype.getMaskProperty = function(t) {
            return this.viewData[t].prop
        }, MaskElement.prototype.renderFrame = function(t) {
            var e = this.element.finalTransform.mat,
                r, i = this.masksProperties.length;
            for (r = 0; r < i; r += 1)
                if ((this.viewData[r].prop._mdf || t) && this.drawPath(this.masksProperties[r], this.viewData[r].prop.v, this.viewData[r]), (this.viewData[r].op._mdf || t) && this.viewData[r].elem.setAttribute("fill-opacity", this.viewData[r].op.v), this.masksProperties[r].mode !== "n" && (this.viewData[r].invRect && (this.element.finalTransform.mProp._mdf || t) && this.viewData[r].invRect.setAttribute("transform", e.getInverseMatrix().to2dCSS()), this.storedData[r].x && (this.storedData[r].x._mdf || t))) {
                    var s = this.storedData[r].expan;
                    this.storedData[r].x.v < 0 ? (this.storedData[r].lastOperator !== "erode" && (this.storedData[r].lastOperator = "erode", this.storedData[r].elem.setAttribute("filter", "url(" + getLocationHref() + "#" + this.storedData[r].filterId + ")")), s.setAttribute("radius", -this.storedData[r].x.v)) : (this.storedData[r].lastOperator !== "dilate" && (this.storedData[r].lastOperator = "dilate", this.storedData[r].elem.setAttribute("filter", null)), this.storedData[r].elem.setAttribute("stroke-width", this.storedData[r].x.v * 2))
                }
        }, MaskElement.prototype.getMaskelement = function() {
            return this.maskElement
        }, MaskElement.prototype.createLayerSolidPath = function() {
            var t = "M0,0 ";
            return t += " h" + this.globalData.compSize.w, t += " v" + this.globalData.compSize.h, t += " h-" + this.globalData.compSize.w, t += " v-" + this.globalData.compSize.h + " ", t
        }, MaskElement.prototype.drawPath = function(t, e, r) {
            var i = " M" + e.v[0][0] + "," + e.v[0][1],
                s, n;
            for (n = e._length, s = 1; s < n; s += 1) i += " C" + e.o[s - 1][0] + "," + e.o[s - 1][1] + " " + e.i[s][0] + "," + e.i[s][1] + " " + e.v[s][0] + "," + e.v[s][1];
            if (e.c && n > 1 && (i += " C" + e.o[s - 1][0] + "," + e.o[s - 1][1] + " " + e.i[0][0] + "," + e.i[0][1] + " " + e.v[0][0] + "," + e.v[0][1]), r.lastPath !== i) {
                var a = "";
                r.elem && (e.c && (a = t.inv ? this.solidPath + i : i), r.elem.setAttribute("d", a)), r.lastPath = i
            }
        }, MaskElement.prototype.destroy = function() {
            this.element = null, this.globalData = null, this.maskElement = null, this.data = null, this.masksProperties = null
        };
        var filtersFactory = function() {
                var t = {};
                t.createFilter = e, t.createAlphaToLuminanceFilter = r;

                function e(i, s) {
                    var n = createNS("filter");
                    return n.setAttribute("id", i), s !== !0 && (n.setAttribute("filterUnits", "objectBoundingBox"), n.setAttribute("x", "0%"), n.setAttribute("y", "0%"), n.setAttribute("width", "100%"), n.setAttribute("height", "100%")), n
                }

                function r() {
                    var i = createNS("feColorMatrix");
                    return i.setAttribute("type", "matrix"), i.setAttribute("color-interpolation-filters", "sRGB"), i.setAttribute("values", "0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 1 1"), i
                }
                return t
            }(),
            featureSupport = function() {
                var t = {
                    maskType: !0,
                    svgLumaHidden: !0,
                    offscreenCanvas: typeof OffscreenCanvas < "u"
                };
                return (/MSIE 10/i.test(navigator.userAgent) || /MSIE 9/i.test(navigator.userAgent) || /rv:11.0/i.test(navigator.userAgent) || /Edge\/\d./i.test(navigator.userAgent)) && (t.maskType = !1), /firefox/i.test(navigator.userAgent) && (t.svgLumaHidden = !1), t
            }(),
            registeredEffects$1 = {},
            idPrefix = "filter_result_";

        function SVGEffects(t) {
            var e, r = "SourceGraphic",
                i = t.data.ef ? t.data.ef.length : 0,
                s = createElementID(),
                n = filtersFactory.createFilter(s, !0),
                a = 0;
            this.filters = [];
            var h;
            for (e = 0; e < i; e += 1) {
                h = null;
                var o = t.data.ef[e].ty;
                if (registeredEffects$1[o]) {
                    var l = registeredEffects$1[o].effect;
                    h = new l(n, t.effectsManager.effectElements[e], t, idPrefix + a, r), r = idPrefix + a, registeredEffects$1[o].countsAsEffect && (a += 1)
                }
                h && this.filters.push(h)
            }
            a && (t.globalData.defs.appendChild(n), t.layerElement.setAttribute("filter", "url(" + getLocationHref() + "#" + s + ")")), this.filters.length && t.addRenderableComponent(this)
        }
        SVGEffects.prototype.renderFrame = function(t) {
            var e, r = this.filters.length;
            for (e = 0; e < r; e += 1) this.filters[e].renderFrame(t)
        }, SVGEffects.prototype.getEffects = function(t) {
            var e, r = this.filters.length,
                i = [];
            for (e = 0; e < r; e += 1) this.filters[e].type === t && i.push(this.filters[e]);
            return i
        };

        function registerEffect$1(t, e, r) {
            registeredEffects$1[t] = {
                effect: e,
                countsAsEffect: r
            }
        }

        function SVGBaseElement() {}
        SVGBaseElement.prototype = {
            initRendererElement: function() {
                this.layerElement = createNS("g")
            },
            createContainerElements: function() {
                this.matteElement = createNS("g"), this.transformedElement = this.layerElement, this.maskedElement = this.layerElement, this._sizeChanged = !1;
                var e = null;
                if (this.data.td) {
                    this.matteMasks = {};
                    var r = createNS("g");
                    r.setAttribute("id", this.layerId), r.appendChild(this.layerElement), e = r, this.globalData.defs.appendChild(r)
                } else this.data.tt ? (this.matteElement.appendChild(this.layerElement), e = this.matteElement, this.baseElement = this.matteElement) : this.baseElement = this.layerElement;
                if (this.data.ln && this.layerElement.setAttribute("id", this.data.ln), this.data.cl && this.layerElement.setAttribute("class", this.data.cl), this.data.ty === 0 && !this.data.hd) {
                    var i = createNS("clipPath"),
                        s = createNS("path");
                    s.setAttribute("d", "M0,0 L" + this.data.w + ",0 L" + this.data.w + "," + this.data.h + " L0," + this.data.h + "z");
                    var n = createElementID();
                    if (i.setAttribute("id", n), i.appendChild(s), this.globalData.defs.appendChild(i), this.checkMasks()) {
                        var a = createNS("g");
                        a.setAttribute("clip-path", "url(" + getLocationHref() + "#" + n + ")"), a.appendChild(this.layerElement), this.transformedElement = a, e ? e.appendChild(this.transformedElement) : this.baseElement = this.transformedElement
                    } else this.layerElement.setAttribute("clip-path", "url(" + getLocationHref() + "#" + n + ")")
                }
                this.data.bm !== 0 && this.setBlendMode()
            },
            renderElement: function() {
                this.finalTransform._localMatMdf && this.transformedElement.setAttribute("transform", this.finalTransform.localMat.to2dCSS()), this.finalTransform._opMdf && this.transformedElement.setAttribute("opacity", this.finalTransform.localOpacity)
            },
            destroyBaseElement: function() {
                this.layerElement = null, this.matteElement = null, this.maskManager.destroy()
            },
            getBaseElement: function() {
                return this.data.hd ? null : this.baseElement
            },
            createRenderableComponents: function() {
                this.maskManager = new MaskElement(this.data, this, this.globalData), this.renderableEffectsManager = new SVGEffects(this), this.searchEffectTransforms()
            },
            getMatte: function(e) {
                if (this.matteMasks || (this.matteMasks = {}), !this.matteMasks[e]) {
                    var r = this.layerId + "_" + e,
                        i, s, n, a;
                    if (e === 1 || e === 3) {
                        var h = createNS("mask");
                        h.setAttribute("id", r), h.setAttribute("mask-type", e === 3 ? "luminance" : "alpha"), n = createNS("use"), n.setAttributeNS("http://www.w3.org/1999/xlink", "href", "#" + this.layerId), h.appendChild(n), this.globalData.defs.appendChild(h), !featureSupport.maskType && e === 1 && (h.setAttribute("mask-type", "luminance"), i = createElementID(), s = filtersFactory.createFilter(i), this.globalData.defs.appendChild(s), s.appendChild(filtersFactory.createAlphaToLuminanceFilter()), a = createNS("g"), a.appendChild(n), h.appendChild(a), a.setAttribute("filter", "url(" + getLocationHref() + "#" + i + ")"))
                    } else if (e === 2) {
                        var o = createNS("mask");
                        o.setAttribute("id", r), o.setAttribute("mask-type", "alpha");
                        var l = createNS("g");
                        o.appendChild(l), i = createElementID(), s = filtersFactory.createFilter(i);
                        var u = createNS("feComponentTransfer");
                        u.setAttribute("in", "SourceGraphic"), s.appendChild(u);
                        var _ = createNS("feFuncA");
                        _.setAttribute("type", "table"), _.setAttribute("tableValues", "1.0 0.0"), u.appendChild(_), this.globalData.defs.appendChild(s);
                        var p = createNS("rect");
                        p.setAttribute("width", this.comp.data.w), p.setAttribute("height", this.comp.data.h), p.setAttribute("x", "0"), p.setAttribute("y", "0"), p.setAttribute("fill", "#ffffff"), p.setAttribute("opacity", "0"), l.setAttribute("filter", "url(" + getLocationHref() + "#" + i + ")"), l.appendChild(p), n = createNS("use"), n.setAttributeNS("http://www.w3.org/1999/xlink", "href", "#" + this.layerId), l.appendChild(n), featureSupport.maskType || (o.setAttribute("mask-type", "luminance"), s.appendChild(filtersFactory.createAlphaToLuminanceFilter()), a = createNS("g"), l.appendChild(p), a.appendChild(this.layerElement), l.appendChild(a)), this.globalData.defs.appendChild(o)
                    }
                    this.matteMasks[e] = r
                }
                return this.matteMasks[e]
            },
            setMatte: function(e) {
                this.matteElement && this.matteElement.setAttribute("mask", "url(" + getLocationHref() + "#" + e + ")")
            }
        };

        function HierarchyElement() {}
        HierarchyElement.prototype = {
            initHierarchy: function() {
                this.hierarchy = [], this._isParent = !1, this.checkParenting()
            },
            setHierarchy: function(e) {
                this.hierarchy = e
            },
            setAsParent: function() {
                this._isParent = !0
            },
            checkParenting: function() {
                this.data.parent !== void 0 && this.comp.buildElementParenting(this, this.data.parent, [])
            }
        };

        function RenderableDOMElement() {}(function() {
            var t = {
                initElement: function(r, i, s) {
                    this.initFrame(), this.initBaseData(r, i, s), this.initTransform(r, i, s), this.initHierarchy(), this.initRenderable(), this.initRendererElement(), this.createContainerElements(), this.createRenderableComponents(), this.createContent(), this.hide()
                },
                hide: function() {
                    if (!this.hidden && (!this.isInRange || this.isTransparent)) {
                        var r = this.baseElement || this.layerElement;
                        r.style.display = "none", this.hidden = !0
                    }
                },
                show: function() {
                    if (this.isInRange && !this.isTransparent) {
                        if (!this.data.hd) {
                            var r = this.baseElement || this.layerElement;
                            r.style.display = "block"
                        }
                        this.hidden = !1, this._isFirstFrame = !0
                    }
                },
                renderFrame: function() {
                    this.data.hd || this.hidden || (this.renderTransform(), this.renderRenderable(), this.renderLocalTransform(), this.renderElement(), this.renderInnerContent(), this._isFirstFrame && (this._isFirstFrame = !1))
                },
                renderInnerContent: function() {},
                prepareFrame: function(r) {
                    this._mdf = !1, this.prepareRenderableFrame(r), this.prepareProperties(r, this.isInRange), this.checkTransparency()
                },
                destroy: function() {
                    this.innerElem = null, this.destroyBaseElement()
                }
            };
            extendPrototype([RenderableElement, createProxyFunction(t)], RenderableDOMElement)
        })();

        function IImageElement(t, e, r) {
            this.assetData = e.getAssetData(t.refId), this.assetData && this.assetData.sid && (this.assetData = e.slotManager.getProp(this.assetData)), this.initElement(t, e, r), this.sourceRect = {
                top: 0,
                left: 0,
                width: this.assetData.w,
                height: this.assetData.h
            }
        }
        extendPrototype([BaseElement, TransformElement, SVGBaseElement, HierarchyElement, FrameElement, RenderableDOMElement], IImageElement), IImageElement.prototype.createContent = function() {
            var t = this.globalData.getAssetsPath(this.assetData);
            this.innerElem = createNS("image"), this.innerElem.setAttribute("width", this.assetData.w + "px"), this.innerElem.setAttribute("height", this.assetData.h + "px"), this.innerElem.setAttribute("preserveAspectRatio", this.assetData.pr || this.globalData.renderConfig.imagePreserveAspectRatio), this.innerElem.setAttributeNS("http://www.w3.org/1999/xlink", "href", t), this.layerElement.appendChild(this.innerElem)
        }, IImageElement.prototype.sourceRectAtTime = function() {
            return this.sourceRect
        };

        function ProcessedElement(t, e) {
            this.elem = t, this.pos = e
        }

        function IShapeElement() {}
        IShapeElement.prototype = {
            addShapeToModifiers: function(e) {
                var r, i = this.shapeModifiers.length;
                for (r = 0; r < i; r += 1) this.shapeModifiers[r].addShape(e)
            },
            isShapeInAnimatedModifiers: function(e) {
                for (var r = 0, i = this.shapeModifiers.length; r < i;)
                    if (this.shapeModifiers[r].isAnimatedWithShape(e)) return !0;
                return !1
            },
            renderModifiers: function() {
                if (this.shapeModifiers.length) {
                    var e, r = this.shapes.length;
                    for (e = 0; e < r; e += 1) this.shapes[e].sh.reset();
                    r = this.shapeModifiers.length;
                    var i;
                    for (e = r - 1; e >= 0 && (i = this.shapeModifiers[e].processShapes(this._isFirstFrame), !i); e -= 1);
                }
            },
            searchProcessedElement: function(e) {
                for (var r = this.processedElements, i = 0, s = r.length; i < s;) {
                    if (r[i].elem === e) return r[i].pos;
                    i += 1
                }
                return 0
            },
            addProcessedElement: function(e, r) {
                for (var i = this.processedElements, s = i.length; s;)
                    if (s -= 1, i[s].elem === e) {
                        i[s].pos = r;
                        return
                    }
                i.push(new ProcessedElement(e, r))
            },
            prepareFrame: function(e) {
                this.prepareRenderableFrame(e), this.prepareProperties(e, this.isInRange)
            }
        };
        var lineCapEnum = {
                1: "butt",
                2: "round",
                3: "square"
            },
            lineJoinEnum = {
                1: "miter",
                2: "round",
                3: "bevel"
            };

        function SVGShapeData(t, e, r) {
            this.caches = [], this.styles = [], this.transformers = t, this.lStr = "", this.sh = r, this.lvl = e, this._isAnimated = !!r.k;
            for (var i = 0, s = t.length; i < s;) {
                if (t[i].mProps.dynamicProperties.length) {
                    this._isAnimated = !0;
                    break
                }
                i += 1
            }
        }
        SVGShapeData.prototype.setAsAnimated = function() {
            this._isAnimated = !0
        };

        function SVGStyleData(t, e) {
            this.data = t, this.type = t.ty, this.d = "", this.lvl = e, this._mdf = !1, this.closed = t.hd === !0, this.pElem = createNS("path"), this.msElem = null
        }
        SVGStyleData.prototype.reset = function() {
            this.d = "", this._mdf = !1
        };

        function DashProperty(t, e, r, i) {
            this.elem = t, this.frameId = -1, this.dataProps = createSizedArray(e.length), this.renderer = r, this.k = !1, this.dashStr = "", this.dashArray = createTypedArray("float32", e.length ? e.length - 1 : 0), this.dashoffset = createTypedArray("float32", 1), this.initDynamicPropertyContainer(i);
            var s, n = e.length || 0,
                a;
            for (s = 0; s < n; s += 1) a = PropertyFactory.getProp(t, e[s].v, 0, 0, this), this.k = a.k || this.k, this.dataProps[s] = {
                n: e[s].n,
                p: a
            };
            this.k || this.getValue(!0), this._isAnimated = this.k
        }
        DashProperty.prototype.getValue = function(t) {
            if (!(this.elem.globalData.frameId === this.frameId && !t) && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties(), this._mdf = this._mdf || t, this._mdf)) {
                var e = 0,
                    r = this.dataProps.length;
                for (this.renderer === "svg" && (this.dashStr = ""), e = 0; e < r; e += 1) this.dataProps[e].n !== "o" ? this.renderer === "svg" ? this.dashStr += " " + this.dataProps[e].p.v : this.dashArray[e] = this.dataProps[e].p.v : this.dashoffset[0] = this.dataProps[e].p.v
            }
        }, extendPrototype([DynamicPropertyContainer], DashProperty);

        function SVGStrokeStyleData(t, e, r) {
            this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.o = PropertyFactory.getProp(t, e.o, 0, .01, this), this.w = PropertyFactory.getProp(t, e.w, 0, null, this), this.d = new DashProperty(t, e.d || {}, "svg", this), this.c = PropertyFactory.getProp(t, e.c, 1, 255, this), this.style = r, this._isAnimated = !!this._isAnimated
        }
        extendPrototype([DynamicPropertyContainer], SVGStrokeStyleData);

        function SVGFillStyleData(t, e, r) {
            this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.o = PropertyFactory.getProp(t, e.o, 0, .01, this), this.c = PropertyFactory.getProp(t, e.c, 1, 255, this), this.style = r
        }
        extendPrototype([DynamicPropertyContainer], SVGFillStyleData);

        function SVGNoStyleData(t, e, r) {
            this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.style = r
        }
        extendPrototype([DynamicPropertyContainer], SVGNoStyleData);

        function GradientProperty(t, e, r) {
            this.data = e, this.c = createTypedArray("uint8c", e.p * 4);
            var i = e.k.k[0].s ? e.k.k[0].s.length - e.p * 4 : e.k.k.length - e.p * 4;
            this.o = createTypedArray("float32", i), this._cmdf = !1, this._omdf = !1, this._collapsable = this.checkCollapsable(), this._hasOpacity = i, this.initDynamicPropertyContainer(r), this.prop = PropertyFactory.getProp(t, e.k, 1, null, this), this.k = this.prop.k, this.getValue(!0)
        }
        GradientProperty.prototype.comparePoints = function(t, e) {
            for (var r = 0, i = this.o.length / 2, s; r < i;) {
                if (s = Math.abs(t[r * 4] - t[e * 4 + r * 2]), s > .01) return !1;
                r += 1
            }
            return !0
        }, GradientProperty.prototype.checkCollapsable = function() {
            if (this.o.length / 2 !== this.c.length / 4) return !1;
            if (this.data.k.k[0].s)
                for (var t = 0, e = this.data.k.k.length; t < e;) {
                    if (!this.comparePoints(this.data.k.k[t].s, this.data.p)) return !1;
                    t += 1
                } else if (!this.comparePoints(this.data.k.k, this.data.p)) return !1;
            return !0
        }, GradientProperty.prototype.getValue = function(t) {
            if (this.prop.getValue(), this._mdf = !1, this._cmdf = !1, this._omdf = !1, this.prop._mdf || t) {
                var e, r = this.data.p * 4,
                    i, s;
                for (e = 0; e < r; e += 1) i = e % 4 === 0 ? 100 : 255, s = Math.round(this.prop.v[e] * i), this.c[e] !== s && (this.c[e] = s, this._cmdf = !t);
                if (this.o.length)
                    for (r = this.prop.v.length, e = this.data.p * 4; e < r; e += 1) i = e % 2 === 0 ? 100 : 1, s = e % 2 === 0 ? Math.round(this.prop.v[e] * 100) : this.prop.v[e], this.o[e - this.data.p * 4] !== s && (this.o[e - this.data.p * 4] = s, this._omdf = !t);
                this._mdf = !t
            }
        }, extendPrototype([DynamicPropertyContainer], GradientProperty);

        function SVGGradientFillStyleData(t, e, r) {
            this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.initGradientData(t, e, r)
        }
        SVGGradientFillStyleData.prototype.initGradientData = function(t, e, r) {
            this.o = PropertyFactory.getProp(t, e.o, 0, .01, this), this.s = PropertyFactory.getProp(t, e.s, 1, null, this), this.e = PropertyFactory.getProp(t, e.e, 1, null, this), this.h = PropertyFactory.getProp(t, e.h || {
                k: 0
            }, 0, .01, this), this.a = PropertyFactory.getProp(t, e.a || {
                k: 0
            }, 0, degToRads, this), this.g = new GradientProperty(t, e.g, this), this.style = r, this.stops = [], this.setGradientData(r.pElem, e), this.setGradientOpacity(e, r), this._isAnimated = !!this._isAnimated
        }, SVGGradientFillStyleData.prototype.setGradientData = function(t, e) {
            var r = createElementID(),
                i = createNS(e.t === 1 ? "linearGradient" : "radialGradient");
            i.setAttribute("id", r), i.setAttribute("spreadMethod", "pad"), i.setAttribute("gradientUnits", "userSpaceOnUse");
            var s = [],
                n, a, h;
            for (h = e.g.p * 4, a = 0; a < h; a += 4) n = createNS("stop"), i.appendChild(n), s.push(n);
            t.setAttribute(e.ty === "gf" ? "fill" : "stroke", "url(" + getLocationHref() + "#" + r + ")"), this.gf = i, this.cst = s
        }, SVGGradientFillStyleData.prototype.setGradientOpacity = function(t, e) {
            if (this.g._hasOpacity && !this.g._collapsable) {
                var r, i, s, n = createNS("mask"),
                    a = createNS("path");
                n.appendChild(a);
                var h = createElementID(),
                    o = createElementID();
                n.setAttribute("id", o);
                var l = createNS(t.t === 1 ? "linearGradient" : "radialGradient");
                l.setAttribute("id", h), l.setAttribute("spreadMethod", "pad"), l.setAttribute("gradientUnits", "userSpaceOnUse"), s = t.g.k.k[0].s ? t.g.k.k[0].s.length : t.g.k.k.length;
                var u = this.stops;
                for (i = t.g.p * 4; i < s; i += 2) r = createNS("stop"), r.setAttribute("stop-color", "rgb(255,255,255)"), l.appendChild(r), u.push(r);
                a.setAttribute(t.ty === "gf" ? "fill" : "stroke", "url(" + getLocationHref() + "#" + h + ")"), t.ty === "gs" && (a.setAttribute("stroke-linecap", lineCapEnum[t.lc || 2]), a.setAttribute("stroke-linejoin", lineJoinEnum[t.lj || 2]), t.lj === 1 && a.setAttribute("stroke-miterlimit", t.ml)), this.of = l, this.ms = n, this.ost = u, this.maskId = o, e.msElem = a
            }
        }, extendPrototype([DynamicPropertyContainer], SVGGradientFillStyleData);

        function SVGGradientStrokeStyleData(t, e, r) {
            this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.w = PropertyFactory.getProp(t, e.w, 0, null, this), this.d = new DashProperty(t, e.d || {}, "svg", this), this.initGradientData(t, e, r), this._isAnimated = !!this._isAnimated
        }
        extendPrototype([SVGGradientFillStyleData, DynamicPropertyContainer], SVGGradientStrokeStyleData);

        function ShapeGroupData() {
            this.it = [], this.prevViewData = [], this.gr = createNS("g")
        }

        function SVGTransformData(t, e, r) {
            this.transform = {
                mProps: t,
                op: e,
                container: r
            }, this.elements = [], this._isAnimated = this.transform.mProps.dynamicProperties.length || this.transform.op.effectsSequence.length
        }
        var buildShapeString = function(e, r, i, s) {
                if (r === 0) return "";
                var n = e.o,
                    a = e.i,
                    h = e.v,
                    o, l = " M" + s.applyToPointStringified(h[0][0], h[0][1]);
                for (o = 1; o < r; o += 1) l += " C" + s.applyToPointStringified(n[o - 1][0], n[o - 1][1]) + " " + s.applyToPointStringified(a[o][0], a[o][1]) + " " + s.applyToPointStringified(h[o][0], h[o][1]);
                return i && r && (l += " C" + s.applyToPointStringified(n[o - 1][0], n[o - 1][1]) + " " + s.applyToPointStringified(a[0][0], a[0][1]) + " " + s.applyToPointStringified(h[0][0], h[0][1]), l += "z"), l
            },
            SVGElementsRenderer = function() {
                var t = new Matrix,
                    e = new Matrix,
                    r = {
                        createRenderFunction: i
                    };

                function i(_) {
                    switch (_.ty) {
                        case "fl":
                            return h;
                        case "gf":
                            return l;
                        case "gs":
                            return o;
                        case "st":
                            return u;
                        case "sh":
                        case "el":
                        case "rc":
                        case "sr":
                            return a;
                        case "tr":
                            return s;
                        case "no":
                            return n;
                        default:
                            return null
                    }
                }

                function s(_, p, b) {
                    (b || p.transform.op._mdf) && p.transform.container.setAttribute("opacity", p.transform.op.v), (b || p.transform.mProps._mdf) && p.transform.container.setAttribute("transform", p.transform.mProps.v.to2dCSS())
                }

                function n() {}

                function a(_, p, b) {
                    var y, d, E, c, m, f, v = p.styles.length,
                        P = p.lvl,
                        C, A, M, I;
                    for (f = 0; f < v; f += 1) {
                        if (c = p.sh._mdf || b, p.styles[f].lvl < P) {
                            for (A = e.reset(), M = P - p.styles[f].lvl, I = p.transformers.length - 1; !c && M > 0;) c = p.transformers[I].mProps._mdf || c, M -= 1, I -= 1;
                            if (c)
                                for (M = P - p.styles[f].lvl, I = p.transformers.length - 1; M > 0;) A.multiply(p.transformers[I].mProps.v), M -= 1, I -= 1
                        } else A = t;
                        if (C = p.sh.paths, d = C._length, c) {
                            for (E = "", y = 0; y < d; y += 1) m = C.shapes[y], m && m._length && (E += buildShapeString(m, m._length, m.c, A));
                            p.caches[f] = E
                        } else E = p.caches[f];
                        p.styles[f].d += _.hd === !0 ? "" : E, p.styles[f]._mdf = c || p.styles[f]._mdf
                    }
                }

                function h(_, p, b) {
                    var y = p.style;
                    (p.c._mdf || b) && y.pElem.setAttribute("fill", "rgb(" + bmFloor(p.c.v[0]) + "," + bmFloor(p.c.v[1]) + "," + bmFloor(p.c.v[2]) + ")"), (p.o._mdf || b) && y.pElem.setAttribute("fill-opacity", p.o.v)
                }

                function o(_, p, b) {
                    l(_, p, b), u(_, p, b)
                }

                function l(_, p, b) {
                    var y = p.gf,
                        d = p.g._hasOpacity,
                        E = p.s.v,
                        c = p.e.v;
                    if (p.o._mdf || b) {
                        var m = _.ty === "gf" ? "fill-opacity" : "stroke-opacity";
                        p.style.pElem.setAttribute(m, p.o.v)
                    }
                    if (p.s._mdf || b) {
                        var f = _.t === 1 ? "x1" : "cx",
                            v = f === "x1" ? "y1" : "cy";
                        y.setAttribute(f, E[0]), y.setAttribute(v, E[1]), d && !p.g._collapsable && (p.of.setAttribute(f, E[0]), p.of.setAttribute(v, E[1]))
                    }
                    var P, C, A, M;
                    if (p.g._cmdf || b) {
                        P = p.cst;
                        var I = p.g.c;
                        for (A = P.length, C = 0; C < A; C += 1) M = P[C], M.setAttribute("offset", I[C * 4] + "%"), M.setAttribute("stop-color", "rgb(" + I[C * 4 + 1] + "," + I[C * 4 + 2] + "," + I[C * 4 + 3] + ")")
                    }
                    if (d && (p.g._omdf || b)) {
                        var V = p.g.o;
                        for (p.g._collapsable ? P = p.cst : P = p.ost, A = P.length, C = 0; C < A; C += 1) M = P[C], p.g._collapsable || M.setAttribute("offset", V[C * 2] + "%"), M.setAttribute("stop-opacity", V[C * 2 + 1])
                    }
                    if (_.t === 1)(p.e._mdf || b) && (y.setAttribute("x2", c[0]), y.setAttribute("y2", c[1]), d && !p.g._collapsable && (p.of.setAttribute("x2", c[0]), p.of.setAttribute("y2", c[1])));
                    else {
                        var R;
                        if ((p.s._mdf || p.e._mdf || b) && (R = Math.sqrt(Math.pow(E[0] - c[0], 2) + Math.pow(E[1] - c[1], 2)), y.setAttribute("r", R), d && !p.g._collapsable && p.of.setAttribute("r", R)), p.e._mdf || p.h._mdf || p.a._mdf || b) {
                            R || (R = Math.sqrt(Math.pow(E[0] - c[0], 2) + Math.pow(E[1] - c[1], 2)));
                            var L = Math.atan2(c[1] - E[1], c[0] - E[0]),
                                O = p.h.v;
                            O >= 1 ? O = .99 : O <= -1 && (O = -.99);
                            var B = R * O,
                                w = Math.cos(L + p.a.v) * B + E[0],
                                x = Math.sin(L + p.a.v) * B + E[1];
                            y.setAttribute("fx", w), y.setAttribute("fy", x), d && !p.g._collapsable && (p.of.setAttribute("fx", w), p.of.setAttribute("fy", x))
                        }
                    }
                }

                function u(_, p, b) {
                    var y = p.style,
                        d = p.d;
                    d && (d._mdf || b) && d.dashStr && (y.pElem.setAttribute("stroke-dasharray", d.dashStr), y.pElem.setAttribute("stroke-dashoffset", d.dashoffset[0])), p.c && (p.c._mdf || b) && y.pElem.setAttribute("stroke", "rgb(" + bmFloor(p.c.v[0]) + "," + bmFloor(p.c.v[1]) + "," + bmFloor(p.c.v[2]) + ")"), (p.o._mdf || b) && y.pElem.setAttribute("stroke-opacity", p.o.v), (p.w._mdf || b) && (y.pElem.setAttribute("stroke-width", p.w.v), y.msElem && y.msElem.setAttribute("stroke-width", p.w.v))
                }
                return r
            }();

        function SVGShapeElement(t, e, r) {
            this.shapes = [], this.shapesData = t.shapes, this.stylesList = [], this.shapeModifiers = [], this.itemsData = [], this.processedElements = [], this.animatedContents = [], this.initElement(t, e, r), this.prevViewData = []
        }
        extendPrototype([BaseElement, TransformElement, SVGBaseElement, IShapeElement, HierarchyElement, FrameElement, RenderableDOMElement], SVGShapeElement), SVGShapeElement.prototype.initSecondaryElement = function() {}, SVGShapeElement.prototype.identityMatrix = new Matrix, SVGShapeElement.prototype.buildExpressionInterface = function() {}, SVGShapeElement.prototype.createContent = function() {
            this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, this.layerElement, 0, [], !0), this.filterUniqueShapes()
        }, SVGShapeElement.prototype.filterUniqueShapes = function() {
            var t, e = this.shapes.length,
                r, i, s = this.stylesList.length,
                n, a = [],
                h = !1;
            for (i = 0; i < s; i += 1) {
                for (n = this.stylesList[i], h = !1, a.length = 0, t = 0; t < e; t += 1) r = this.shapes[t], r.styles.indexOf(n) !== -1 && (a.push(r), h = r._isAnimated || h);
                a.length > 1 && h && this.setShapesAsAnimated(a)
            }
        }, SVGShapeElement.prototype.setShapesAsAnimated = function(t) {
            var e, r = t.length;
            for (e = 0; e < r; e += 1) t[e].setAsAnimated()
        }, SVGShapeElement.prototype.createStyleElement = function(t, e) {
            var r, i = new SVGStyleData(t, e),
                s = i.pElem;
            if (t.ty === "st") r = new SVGStrokeStyleData(this, t, i);
            else if (t.ty === "fl") r = new SVGFillStyleData(this, t, i);
            else if (t.ty === "gf" || t.ty === "gs") {
                var n = t.ty === "gf" ? SVGGradientFillStyleData : SVGGradientStrokeStyleData;
                r = new n(this, t, i), this.globalData.defs.appendChild(r.gf), r.maskId && (this.globalData.defs.appendChild(r.ms), this.globalData.defs.appendChild(r.of), s.setAttribute("mask", "url(" + getLocationHref() + "#" + r.maskId + ")"))
            } else t.ty === "no" && (r = new SVGNoStyleData(this, t, i));
            return (t.ty === "st" || t.ty === "gs") && (s.setAttribute("stroke-linecap", lineCapEnum[t.lc || 2]), s.setAttribute("stroke-linejoin", lineJoinEnum[t.lj || 2]), s.setAttribute("fill-opacity", "0"), t.lj === 1 && s.setAttribute("stroke-miterlimit", t.ml)), t.r === 2 && s.setAttribute("fill-rule", "evenodd"), t.ln && s.setAttribute("id", t.ln), t.cl && s.setAttribute("class", t.cl), t.bm && (s.style["mix-blend-mode"] = getBlendMode(t.bm)), this.stylesList.push(i), this.addToAnimatedContents(t, r), r
        }, SVGShapeElement.prototype.createGroupElement = function(t) {
            var e = new ShapeGroupData;
            return t.ln && e.gr.setAttribute("id", t.ln), t.cl && e.gr.setAttribute("class", t.cl), t.bm && (e.gr.style["mix-blend-mode"] = getBlendMode(t.bm)), e
        }, SVGShapeElement.prototype.createTransformElement = function(t, e) {
            var r = TransformPropertyFactory.getTransformProperty(this, t, this),
                i = new SVGTransformData(r, r.o, e);
            return this.addToAnimatedContents(t, i), i
        }, SVGShapeElement.prototype.createShapeElement = function(t, e, r) {
            var i = 4;
            t.ty === "rc" ? i = 5 : t.ty === "el" ? i = 6 : t.ty === "sr" && (i = 7);
            var s = ShapePropertyFactory.getShapeProp(this, t, i, this),
                n = new SVGShapeData(e, r, s);
            return this.shapes.push(n), this.addShapeToModifiers(n), this.addToAnimatedContents(t, n), n
        }, SVGShapeElement.prototype.addToAnimatedContents = function(t, e) {
            for (var r = 0, i = this.animatedContents.length; r < i;) {
                if (this.animatedContents[r].element === e) return;
                r += 1
            }
            this.animatedContents.push({
                fn: SVGElementsRenderer.createRenderFunction(t),
                element: e,
                data: t
            })
        }, SVGShapeElement.prototype.setElementStyles = function(t) {
            var e = t.styles,
                r, i = this.stylesList.length;
            for (r = 0; r < i; r += 1) this.stylesList[r].closed || e.push(this.stylesList[r])
        }, SVGShapeElement.prototype.reloadShapes = function() {
            this._isFirstFrame = !0;
            var t, e = this.itemsData.length;
            for (t = 0; t < e; t += 1) this.prevViewData[t] = this.itemsData[t];
            for (this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, this.layerElement, 0, [], !0), this.filterUniqueShapes(), e = this.dynamicProperties.length, t = 0; t < e; t += 1) this.dynamicProperties[t].getValue();
            this.renderModifiers()
        }, SVGShapeElement.prototype.searchShapes = function(t, e, r, i, s, n, a) {
            var h = [].concat(n),
                o, l = t.length - 1,
                u, _, p = [],
                b = [],
                y, d, E;
            for (o = l; o >= 0; o -= 1) {
                if (E = this.searchProcessedElement(t[o]), E ? e[o] = r[E - 1] : t[o]._render = a, t[o].ty === "fl" || t[o].ty === "st" || t[o].ty === "gf" || t[o].ty === "gs" || t[o].ty === "no") E ? e[o].style.closed = !1 : e[o] = this.createStyleElement(t[o], s), t[o]._render && e[o].style.pElem.parentNode !== i && i.appendChild(e[o].style.pElem), p.push(e[o].style);
                else if (t[o].ty === "gr") {
                    if (!E) e[o] = this.createGroupElement(t[o]);
                    else
                        for (_ = e[o].it.length, u = 0; u < _; u += 1) e[o].prevViewData[u] = e[o].it[u];
                    this.searchShapes(t[o].it, e[o].it, e[o].prevViewData, e[o].gr, s + 1, h, a), t[o]._render && e[o].gr.parentNode !== i && i.appendChild(e[o].gr)
                } else t[o].ty === "tr" ? (E || (e[o] = this.createTransformElement(t[o], i)), y = e[o].transform, h.push(y)) : t[o].ty === "sh" || t[o].ty === "rc" || t[o].ty === "el" || t[o].ty === "sr" ? (E || (e[o] = this.createShapeElement(t[o], h, s)), this.setElementStyles(e[o])) : t[o].ty === "tm" || t[o].ty === "rd" || t[o].ty === "ms" || t[o].ty === "pb" || t[o].ty === "zz" || t[o].ty === "op" ? (E ? (d = e[o], d.closed = !1) : (d = ShapeModifiers.getModifier(t[o].ty), d.init(this, t[o]), e[o] = d, this.shapeModifiers.push(d)), b.push(d)) : t[o].ty === "rp" && (E ? (d = e[o], d.closed = !0) : (d = ShapeModifiers.getModifier(t[o].ty), e[o] = d, d.init(this, t, o, e), this.shapeModifiers.push(d), a = !1), b.push(d));
                this.addProcessedElement(t[o], o + 1)
            }
            for (l = p.length, o = 0; o < l; o += 1) p[o].closed = !0;
            for (l = b.length, o = 0; o < l; o += 1) b[o].closed = !0
        }, SVGShapeElement.prototype.renderInnerContent = function() {
            this.renderModifiers();
            var t, e = this.stylesList.length;
            for (t = 0; t < e; t += 1) this.stylesList[t].reset();
            for (this.renderShape(), t = 0; t < e; t += 1)(this.stylesList[t]._mdf || this._isFirstFrame) && (this.stylesList[t].msElem && (this.stylesList[t].msElem.setAttribute("d", this.stylesList[t].d), this.stylesList[t].d = "M0 0" + this.stylesList[t].d), this.stylesList[t].pElem.setAttribute("d", this.stylesList[t].d || "M0 0"))
        }, SVGShapeElement.prototype.renderShape = function() {
            var t, e = this.animatedContents.length,
                r;
            for (t = 0; t < e; t += 1) r = this.animatedContents[t], (this._isFirstFrame || r.element._isAnimated) && r.data !== !0 && r.fn(r.data, r.element, this._isFirstFrame)
        }, SVGShapeElement.prototype.destroy = function() {
            this.destroyBaseElement(), this.shapesData = null, this.itemsData = null
        };

        function LetterProps(t, e, r, i, s, n) {
            this.o = t, this.sw = e, this.sc = r, this.fc = i, this.m = s, this.p = n, this._mdf = {
                o: !0,
                sw: !!e,
                sc: !!r,
                fc: !!i,
                m: !0,
                p: !0
            }
        }
        LetterProps.prototype.update = function(t, e, r, i, s, n) {
            this._mdf.o = !1, this._mdf.sw = !1, this._mdf.sc = !1, this._mdf.fc = !1, this._mdf.m = !1, this._mdf.p = !1;
            var a = !1;
            return this.o !== t && (this.o = t, this._mdf.o = !0, a = !0), this.sw !== e && (this.sw = e, this._mdf.sw = !0, a = !0), this.sc !== r && (this.sc = r, this._mdf.sc = !0, a = !0), this.fc !== i && (this.fc = i, this._mdf.fc = !0, a = !0), this.m !== s && (this.m = s, this._mdf.m = !0, a = !0), n.length && (this.p[0] !== n[0] || this.p[1] !== n[1] || this.p[4] !== n[4] || this.p[5] !== n[5] || this.p[12] !== n[12] || this.p[13] !== n[13]) && (this.p = n, this._mdf.p = !0, a = !0), a
        };

        function TextProperty(t, e) {
            this._frameId = initialDefaultFrame, this.pv = "", this.v = "", this.kf = !1, this._isFirstFrame = !0, this._mdf = !1, e.d && e.d.sid && (e.d = t.globalData.slotManager.getProp(e.d)), this.data = e, this.elem = t, this.comp = this.elem.comp, this.keysIndex = 0, this.canResize = !1, this.minimumFontSize = 1, this.effectsSequence = [], this.currentData = {
                ascent: 0,
                boxWidth: this.defaultBoxWidth,
                f: "",
                fStyle: "",
                fWeight: "",
                fc: "",
                j: "",
                justifyOffset: "",
                l: [],
                lh: 0,
                lineWidths: [],
                ls: "",
                of: "",
                s: "",
                sc: "",
                sw: 0,
                t: 0,
                tr: 0,
                sz: 0,
                ps: null,
                fillColorAnim: !1,
                strokeColorAnim: !1,
                strokeWidthAnim: !1,
                yOffset: 0,
                finalSize: 0,
                finalText: [],
                finalLineHeight: 0,
                __complete: !1
            }, this.copyData(this.currentData, this.data.d.k[0].s), this.searchProperty() || this.completeTextData(this.currentData)
        }
        TextProperty.prototype.defaultBoxWidth = [0, 0], TextProperty.prototype.copyData = function(t, e) {
            for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
            return t
        }, TextProperty.prototype.setCurrentData = function(t) {
            t.__complete || this.completeTextData(t), this.currentData = t, this.currentData.boxWidth = this.currentData.boxWidth || this.defaultBoxWidth, this._mdf = !0
        }, TextProperty.prototype.searchProperty = function() {
            return this.searchKeyframes()
        }, TextProperty.prototype.searchKeyframes = function() {
            return this.kf = this.data.d.k.length > 1, this.kf && this.addEffect(this.getKeyframeValue.bind(this)), this.kf
        }, TextProperty.prototype.addEffect = function(t) {
            this.effectsSequence.push(t), this.elem.addDynamicProperty(this)
        }, TextProperty.prototype.getValue = function(t) {
            if (!((this.elem.globalData.frameId === this.frameId || !this.effectsSequence.length) && !t)) {
                this.currentData.t = this.data.d.k[this.keysIndex].s.t;
                var e = this.currentData,
                    r = this.keysIndex;
                if (this.lock) {
                    this.setCurrentData(this.currentData);
                    return
                }
                this.lock = !0, this._mdf = !1;
                var i, s = this.effectsSequence.length,
                    n = t || this.data.d.k[this.keysIndex].s;
                for (i = 0; i < s; i += 1) r !== this.keysIndex ? n = this.effectsSequence[i](n, n.t) : n = this.effectsSequence[i](this.currentData, n.t);
                e !== n && this.setCurrentData(n), this.v = this.currentData, this.pv = this.v, this.lock = !1, this.frameId = this.elem.globalData.frameId
            }
        }, TextProperty.prototype.getKeyframeValue = function() {
            for (var t = this.data.d.k, e = this.elem.comp.renderedFrame, r = 0, i = t.length; r <= i - 1 && !(r === i - 1 || t[r + 1].t > e);) r += 1;
            return this.keysIndex !== r && (this.keysIndex = r), this.data.d.k[this.keysIndex].s
        }, TextProperty.prototype.buildFinalText = function(t) {
            for (var e = [], r = 0, i = t.length, s, n, a = !1, h = !1, o = ""; r < i;) a = h, h = !1, s = t.charCodeAt(r), o = t.charAt(r), FontManager.isCombinedCharacter(s) ? a = !0 : s >= 55296 && s <= 56319 ? FontManager.isRegionalFlag(t, r) ? o = t.substr(r, 14) : (n = t.charCodeAt(r + 1), n >= 56320 && n <= 57343 && (FontManager.isModifier(s, n) ? (o = t.substr(r, 2), a = !0) : FontManager.isFlagEmoji(t.substr(r, 4)) ? o = t.substr(r, 4) : o = t.substr(r, 2))) : s > 56319 ? (n = t.charCodeAt(r + 1), FontManager.isVariationSelector(s) && (a = !0)) : FontManager.isZeroWidthJoiner(s) && (a = !0, h = !0), a ? (e[e.length - 1] += o, a = !1) : e.push(o), r += o.length;
            return e
        }, TextProperty.prototype.completeTextData = function(t) {
            t.__complete = !0;
            var e = this.elem.globalData.fontManager,
                r = this.data,
                i = [],
                s, n, a, h = 0,
                o, l = r.m.g,
                u = 0,
                _ = 0,
                p = 0,
                b = [],
                y = 0,
                d = 0,
                E, c, m = e.getFontByName(t.f),
                f, v = 0,
                P = getFontProperties(m);
            t.fWeight = P.weight, t.fStyle = P.style, t.finalSize = t.s, t.finalText = this.buildFinalText(t.t), n = t.finalText.length, t.finalLineHeight = t.lh;
            var C = t.tr / 1e3 * t.finalSize,
                A;
            if (t.sz)
                for (var M = !0, I = t.sz[0], V = t.sz[1], R, L; M;) {
                    L = this.buildFinalText(t.t), R = 0, y = 0, n = L.length, C = t.tr / 1e3 * t.finalSize;
                    var O = -1;
                    for (s = 0; s < n; s += 1) A = L[s].charCodeAt(0), a = !1, L[s] === " " ? O = s : (A === 13 || A === 3) && (y = 0, a = !0, R += t.finalLineHeight || t.finalSize * 1.2), e.chars ? (f = e.getCharData(L[s], m.fStyle, m.fFamily), v = a ? 0 : f.w * t.finalSize / 100) : v = e.measureText(L[s], t.f, t.finalSize), y + v > I && L[s] !== " " ? (O === -1 ? n += 1 : s = O, R += t.finalLineHeight || t.finalSize * 1.2, L.splice(s, O === s ? 1 : 0, "\r"), O = -1, y = 0) : (y += v, y += C);
                    R += m.ascent * t.finalSize / 100, this.canResize && t.finalSize > this.minimumFontSize && V < R ? (t.finalSize -= 1, t.finalLineHeight = t.finalSize * t.lh / t.s) : (t.finalText = L, n = t.finalText.length, M = !1)
                }
            y = -C, v = 0;
            var B = 0,
                w;
            for (s = 0; s < n; s += 1)
                if (a = !1, w = t.finalText[s], A = w.charCodeAt(0), A === 13 || A === 3 ? (B = 0, b.push(y), d = y > d ? y : d, y = -2 * C, o = "", a = !0, p += 1) : o = w, e.chars ? (f = e.getCharData(w, m.fStyle, e.getFontByName(t.f).fFamily), v = a ? 0 : f.w * t.finalSize / 100) : v = e.measureText(o, t.f, t.finalSize), w === " " ? B += v + C : (y += v + C + B, B = 0), i.push({
                        l: v,
                        an: v,
                        add: u,
                        n: a,
                        anIndexes: [],
                        val: o,
                        line: p,
                        animatorJustifyOffset: 0
                    }), l == 2) {
                    if (u += v, o === "" || o === " " || s === n - 1) {
                        for ((o === "" || o === " ") && (u -= v); _ <= s;) i[_].an = u, i[_].ind = h, i[_].extra = v, _ += 1;
                        h += 1, u = 0
                    }
                } else if (l == 3) {
                if (u += v, o === "" || s === n - 1) {
                    for (o === "" && (u -= v); _ <= s;) i[_].an = u, i[_].ind = h, i[_].extra = v, _ += 1;
                    u = 0, h += 1
                }
            } else i[h].ind = h, i[h].extra = 0, h += 1;
            if (t.l = i, d = y > d ? y : d, b.push(y), t.sz) t.boxWidth = t.sz[0], t.justifyOffset = 0;
            else switch (t.boxWidth = d, t.j) {
                case 1:
                    t.justifyOffset = -t.boxWidth;
                    break;
                case 2:
                    t.justifyOffset = -t.boxWidth / 2;
                    break;
                default:
                    t.justifyOffset = 0
            }
            t.lineWidths = b;
            var x = r.a,
                T, g;
            c = x.length;
            var S, k, F = [];
            for (E = 0; E < c; E += 1) {
                for (T = x[E], T.a.sc && (t.strokeColorAnim = !0), T.a.sw && (t.strokeWidthAnim = !0), (T.a.fc || T.a.fh || T.a.fs || T.a.fb) && (t.fillColorAnim = !0), k = 0, S = T.s.b, s = 0; s < n; s += 1) g = i[s], g.anIndexes[E] = k, (S == 1 && g.val !== "" || S == 2 && g.val !== "" && g.val !== " " || S == 3 && (g.n || g.val == " " || s == n - 1) || S == 4 && (g.n || s == n - 1)) && (T.s.rn === 1 && F.push(k), k += 1);
                r.a[E].s.totalChars = k;
                var D = -1,
                    N;
                if (T.s.rn === 1)
                    for (s = 0; s < n; s += 1) g = i[s], D != g.anIndexes[E] && (D = g.anIndexes[E], N = F.splice(Math.floor(Math.random() * F.length), 1)[0]), g.anIndexes[E] = N
            }
            t.yOffset = t.finalLineHeight || t.finalSize * 1.2, t.ls = t.ls || 0, t.ascent = m.ascent * t.finalSize / 100
        }, TextProperty.prototype.updateDocumentData = function(t, e) {
            e = e === void 0 ? this.keysIndex : e;
            var r = this.copyData({}, this.data.d.k[e].s);
            r = this.copyData(r, t), this.data.d.k[e].s = r, this.recalculate(e), this.setCurrentData(r), this.elem.addDynamicProperty(this)
        }, TextProperty.prototype.recalculate = function(t) {
            var e = this.data.d.k[t].s;
            e.__complete = !1, this.keysIndex = 0, this._isFirstFrame = !0, this.getValue(e)
        }, TextProperty.prototype.canResizeFont = function(t) {
            this.canResize = t, this.recalculate(this.keysIndex), this.elem.addDynamicProperty(this)
        }, TextProperty.prototype.setMinimumFontSize = function(t) {
            this.minimumFontSize = Math.floor(t) || 1, this.recalculate(this.keysIndex), this.elem.addDynamicProperty(this)
        };
        var TextSelectorProp = function() {
            var t = Math.max,
                e = Math.min,
                r = Math.floor;

            function i(n, a) {
                this._currentTextLength = -1, this.k = !1, this.data = a, this.elem = n, this.comp = n.comp, this.finalS = 0, this.finalE = 0, this.initDynamicPropertyContainer(n), this.s = PropertyFactory.getProp(n, a.s || {
                    k: 0
                }, 0, 0, this), "e" in a ? this.e = PropertyFactory.getProp(n, a.e, 0, 0, this) : this.e = {
                    v: 100
                }, this.o = PropertyFactory.getProp(n, a.o || {
                    k: 0
                }, 0, 0, this), this.xe = PropertyFactory.getProp(n, a.xe || {
                    k: 0
                }, 0, 0, this), this.ne = PropertyFactory.getProp(n, a.ne || {
                    k: 0
                }, 0, 0, this), this.sm = PropertyFactory.getProp(n, a.sm || {
                    k: 100
                }, 0, 0, this), this.a = PropertyFactory.getProp(n, a.a, 0, .01, this), this.dynamicProperties.length || this.getValue()
            }
            i.prototype = {
                getMult: function(a) {
                    this._currentTextLength !== this.elem.textProperty.currentData.l.length && this.getValue();
                    var h = 0,
                        o = 0,
                        l = 1,
                        u = 1;
                    this.ne.v > 0 ? h = this.ne.v / 100 : o = -this.ne.v / 100, this.xe.v > 0 ? l = 1 - this.xe.v / 100 : u = 1 + this.xe.v / 100;
                    var _ = BezierFactory.getBezierEasing(h, o, l, u).get,
                        p = 0,
                        b = this.finalS,
                        y = this.finalE,
                        d = this.data.sh;
                    if (d === 2) y === b ? p = a >= y ? 1 : 0 : p = t(0, e(.5 / (y - b) + (a - b) / (y - b), 1)), p = _(p);
                    else if (d === 3) y === b ? p = a >= y ? 0 : 1 : p = 1 - t(0, e(.5 / (y - b) + (a - b) / (y - b), 1)), p = _(p);
                    else if (d === 4) y === b ? p = 0 : (p = t(0, e(.5 / (y - b) + (a - b) / (y - b), 1)), p < .5 ? p *= 2 : p = 1 - 2 * (p - .5)), p = _(p);
                    else if (d === 5) {
                        if (y === b) p = 0;
                        else {
                            var E = y - b;
                            a = e(t(0, a + .5 - b), y - b);
                            var c = -E / 2 + a,
                                m = E / 2;
                            p = Math.sqrt(1 - c * c / (m * m))
                        }
                        p = _(p)
                    } else d === 6 ? (y === b ? p = 0 : (a = e(t(0, a + .5 - b), y - b), p = (1 + Math.cos(Math.PI + Math.PI * 2 * a / (y - b))) / 2), p = _(p)) : (a >= r(b) && (a - b < 0 ? p = t(0, e(e(y, 1) - (b - a), 1)) : p = t(0, e(y - a, 1))), p = _(p));
                    if (this.sm.v !== 100) {
                        var f = this.sm.v * .01;
                        f === 0 && (f = 1e-8);
                        var v = .5 - f * .5;
                        p < v ? p = 0 : (p = (p - v) / f, p > 1 && (p = 1))
                    }
                    return p * this.a.v
                },
                getValue: function(a) {
                    this.iterateDynamicProperties(), this._mdf = a || this._mdf, this._currentTextLength = this.elem.textProperty.currentData.l.length || 0, a && this.data.r === 2 && (this.e.v = this._currentTextLength);
                    var h = this.data.r === 2 ? 1 : 100 / this.data.totalChars,
                        o = this.o.v / h,
                        l = this.s.v / h + o,
                        u = this.e.v / h + o;
                    if (l > u) {
                        var _ = l;
                        l = u, u = _
                    }
                    this.finalS = l, this.finalE = u
                }
            }, extendPrototype([DynamicPropertyContainer], i);

            function s(n, a, h) {
                return new i(n, a)
            }
            return {
                getTextSelectorProp: s
            }
        }();

        function TextAnimatorDataProperty(t, e, r) {
            var i = {
                    propType: !1
                },
                s = PropertyFactory.getProp,
                n = e.a;
            this.a = {
                r: n.r ? s(t, n.r, 0, degToRads, r) : i,
                rx: n.rx ? s(t, n.rx, 0, degToRads, r) : i,
                ry: n.ry ? s(t, n.ry, 0, degToRads, r) : i,
                sk: n.sk ? s(t, n.sk, 0, degToRads, r) : i,
                sa: n.sa ? s(t, n.sa, 0, degToRads, r) : i,
                s: n.s ? s(t, n.s, 1, .01, r) : i,
                a: n.a ? s(t, n.a, 1, 0, r) : i,
                o: n.o ? s(t, n.o, 0, .01, r) : i,
                p: n.p ? s(t, n.p, 1, 0, r) : i,
                sw: n.sw ? s(t, n.sw, 0, 0, r) : i,
                sc: n.sc ? s(t, n.sc, 1, 0, r) : i,
                fc: n.fc ? s(t, n.fc, 1, 0, r) : i,
                fh: n.fh ? s(t, n.fh, 0, 0, r) : i,
                fs: n.fs ? s(t, n.fs, 0, .01, r) : i,
                fb: n.fb ? s(t, n.fb, 0, .01, r) : i,
                t: n.t ? s(t, n.t, 0, 0, r) : i
            }, this.s = TextSelectorProp.getTextSelectorProp(t, e.s, r), this.s.t = e.s.t
        }

        function TextAnimatorProperty(t, e, r) {
            this._isFirstFrame = !0, this._hasMaskedPath = !1, this._frameId = -1, this._textData = t, this._renderType = e, this._elem = r, this._animatorsData = createSizedArray(this._textData.a.length), this._pathData = {}, this._moreOptions = {
                alignment: {}
            }, this.renderedLetters = [], this.lettersChangedFlag = !1, this.initDynamicPropertyContainer(r)
        }
        TextAnimatorProperty.prototype.searchProperties = function() {
            var t, e = this._textData.a.length,
                r, i = PropertyFactory.getProp;
            for (t = 0; t < e; t += 1) r = this._textData.a[t], this._animatorsData[t] = new TextAnimatorDataProperty(this._elem, r, this);
            this._textData.p && "m" in this._textData.p ? (this._pathData = {
                a: i(this._elem, this._textData.p.a, 0, 0, this),
                f: i(this._elem, this._textData.p.f, 0, 0, this),
                l: i(this._elem, this._textData.p.l, 0, 0, this),
                r: i(this._elem, this._textData.p.r, 0, 0, this),
                p: i(this._elem, this._textData.p.p, 0, 0, this),
                m: this._elem.maskManager.getMaskProperty(this._textData.p.m)
            }, this._hasMaskedPath = !0) : this._hasMaskedPath = !1, this._moreOptions.alignment = i(this._elem, this._textData.m.a, 1, 0, this)
        }, TextAnimatorProperty.prototype.getMeasures = function(t, e) {
            if (this.lettersChangedFlag = e, !(!this._mdf && !this._isFirstFrame && !e && (!this._hasMaskedPath || !this._pathData.m._mdf))) {
                this._isFirstFrame = !1;
                var r = this._moreOptions.alignment.v,
                    i = this._animatorsData,
                    s = this._textData,
                    n = this.mHelper,
                    a = this._renderType,
                    h = this.renderedLetters.length,
                    o, l, u, _, p = t.l,
                    b, y, d, E, c, m, f, v, P, C, A, M, I, V, R;
                if (this._hasMaskedPath) {
                    if (R = this._pathData.m, !this._pathData.n || this._pathData._mdf) {
                        var L = R.v;
                        this._pathData.r.v && (L = L.reverse()), b = {
                            tLength: 0,
                            segments: []
                        }, _ = L._length - 1;
                        var O;
                        for (M = 0, u = 0; u < _; u += 1) O = bez.buildBezierData(L.v[u], L.v[u + 1], [L.o[u][0] - L.v[u][0], L.o[u][1] - L.v[u][1]], [L.i[u + 1][0] - L.v[u + 1][0], L.i[u + 1][1] - L.v[u + 1][1]]), b.tLength += O.segmentLength, b.segments.push(O), M += O.segmentLength;
                        u = _, R.v.c && (O = bez.buildBezierData(L.v[u], L.v[0], [L.o[u][0] - L.v[u][0], L.o[u][1] - L.v[u][1]], [L.i[0][0] - L.v[0][0], L.i[0][1] - L.v[0][1]]), b.tLength += O.segmentLength, b.segments.push(O), M += O.segmentLength), this._pathData.pi = b
                    }
                    if (b = this._pathData.pi, y = this._pathData.f.v, f = 0, m = 1, E = 0, c = !0, C = b.segments, y < 0 && R.v.c)
                        for (b.tLength < Math.abs(y) && (y = -Math.abs(y) % b.tLength), f = C.length - 1, P = C[f].points, m = P.length - 1; y < 0;) y += P[m].partialLength, m -= 1, m < 0 && (f -= 1, P = C[f].points, m = P.length - 1);
                    P = C[f].points, v = P[m - 1], d = P[m], A = d.partialLength
                }
                _ = p.length, o = 0, l = 0;
                var B = t.finalSize * 1.2 * .714,
                    w = !0,
                    x, T, g, S, k;
                S = i.length;
                var F, D = -1,
                    N, z, j, H = y,
                    X = f,
                    Y = m,
                    Q = -1,
                    Z, $, U, q, G, et, rt, K, J = "",
                    it = this.defaultPropsArray,
                    tt;
                if (t.j === 2 || t.j === 1) {
                    var W = 0,
                        st = 0,
                        ot = t.j === 2 ? -.5 : -1,
                        nt = 0,
                        ht = !0;
                    for (u = 0; u < _; u += 1)
                        if (p[u].n) {
                            for (W && (W += st); nt < u;) p[nt].animatorJustifyOffset = W, nt += 1;
                            W = 0, ht = !0
                        } else {
                            for (g = 0; g < S; g += 1) x = i[g].a, x.t.propType && (ht && t.j === 2 && (st += x.t.v * ot), T = i[g].s, F = T.getMult(p[u].anIndexes[g], s.a[g].s.totalChars), F.length ? W += x.t.v * F[0] * ot : W += x.t.v * F * ot);
                            ht = !1
                        }
                    for (W && (W += st); nt < u;) p[nt].animatorJustifyOffset = W, nt += 1
                }
                for (u = 0; u < _; u += 1) {
                    if (n.reset(), Z = 1, p[u].n) o = 0, l += t.yOffset, l += w ? 1 : 0, y = H, w = !1, this._hasMaskedPath && (f = X, m = Y, P = C[f].points, v = P[m - 1], d = P[m], A = d.partialLength, E = 0), J = "", K = "", et = "", tt = "", it = this.defaultPropsArray;
                    else {
                        if (this._hasMaskedPath) {
                            if (Q !== p[u].line) {
                                switch (t.j) {
                                    case 1:
                                        y += M - t.lineWidths[p[u].line];
                                        break;
                                    case 2:
                                        y += (M - t.lineWidths[p[u].line]) / 2;
                                        break
                                }
                                Q = p[u].line
                            }
                            D !== p[u].ind && (p[D] && (y += p[D].extra), y += p[u].an / 2, D = p[u].ind), y += r[0] * p[u].an * .005;
                            var at = 0;
                            for (g = 0; g < S; g += 1) x = i[g].a, x.p.propType && (T = i[g].s, F = T.getMult(p[u].anIndexes[g], s.a[g].s.totalChars), F.length ? at += x.p.v[0] * F[0] : at += x.p.v[0] * F), x.a.propType && (T = i[g].s, F = T.getMult(p[u].anIndexes[g], s.a[g].s.totalChars), F.length ? at += x.a.v[0] * F[0] : at += x.a.v[0] * F);
                            for (c = !0, this._pathData.a.v && (y = p[0].an * .5 + (M - this._pathData.f.v - p[0].an * .5 - p[p.length - 1].an * .5) * D / (_ - 1), y += this._pathData.f.v); c;) E + A >= y + at || !P ? (I = (y + at - E) / d.partialLength, z = v.point[0] + (d.point[0] - v.point[0]) * I, j = v.point[1] + (d.point[1] - v.point[1]) * I, n.translate(-r[0] * p[u].an * .005, -(r[1] * B) * .01), c = !1) : P && (E += d.partialLength, m += 1, m >= P.length && (m = 0, f += 1, C[f] ? P = C[f].points : R.v.c ? (m = 0, f = 0, P = C[f].points) : (E -= d.partialLength, P = null)), P && (v = d, d = P[m], A = d.partialLength));
                            N = p[u].an / 2 - p[u].add, n.translate(-N, 0, 0)
                        } else N = p[u].an / 2 - p[u].add, n.translate(-N, 0, 0), n.translate(-r[0] * p[u].an * .005, -r[1] * B * .01, 0);
                        for (g = 0; g < S; g += 1) x = i[g].a, x.t.propType && (T = i[g].s, F = T.getMult(p[u].anIndexes[g], s.a[g].s.totalChars), (o !== 0 || t.j !== 0) && (this._hasMaskedPath ? F.length ? y += x.t.v * F[0] : y += x.t.v * F : F.length ? o += x.t.v * F[0] : o += x.t.v * F));
                        for (t.strokeWidthAnim && (U = t.sw || 0), t.strokeColorAnim && (t.sc ? $ = [t.sc[0], t.sc[1], t.sc[2]] : $ = [0, 0, 0]), t.fillColorAnim && t.fc && (q = [t.fc[0], t.fc[1], t.fc[2]]), g = 0; g < S; g += 1) x = i[g].a, x.a.propType && (T = i[g].s, F = T.getMult(p[u].anIndexes[g], s.a[g].s.totalChars), F.length ? n.translate(-x.a.v[0] * F[0], -x.a.v[1] * F[1], x.a.v[2] * F[2]) : n.translate(-x.a.v[0] * F, -x.a.v[1] * F, x.a.v[2] * F));
                        for (g = 0; g < S; g += 1) x = i[g].a, x.s.propType && (T = i[g].s, F = T.getMult(p[u].anIndexes[g], s.a[g].s.totalChars), F.length ? n.scale(1 + (x.s.v[0] - 1) * F[0], 1 + (x.s.v[1] - 1) * F[1], 1) : n.scale(1 + (x.s.v[0] - 1) * F, 1 + (x.s.v[1] - 1) * F, 1));
                        for (g = 0; g < S; g += 1) {
                            if (x = i[g].a, T = i[g].s, F = T.getMult(p[u].anIndexes[g], s.a[g].s.totalChars), x.sk.propType && (F.length ? n.skewFromAxis(-x.sk.v * F[0], x.sa.v * F[1]) : n.skewFromAxis(-x.sk.v * F, x.sa.v * F)), x.r.propType && (F.length ? n.rotateZ(-x.r.v * F[2]) : n.rotateZ(-x.r.v * F)), x.ry.propType && (F.length ? n.rotateY(x.ry.v * F[1]) : n.rotateY(x.ry.v * F)), x.rx.propType && (F.length ? n.rotateX(x.rx.v * F[0]) : n.rotateX(x.rx.v * F)), x.o.propType && (F.length ? Z += (x.o.v * F[0] - Z) * F[0] : Z += (x.o.v * F - Z) * F), t.strokeWidthAnim && x.sw.propType && (F.length ? U += x.sw.v * F[0] : U += x.sw.v * F), t.strokeColorAnim && x.sc.propType)
                                for (G = 0; G < 3; G += 1) F.length ? $[G] += (x.sc.v[G] - $[G]) * F[0] : $[G] += (x.sc.v[G] - $[G]) * F;
                            if (t.fillColorAnim && t.fc) {
                                if (x.fc.propType)
                                    for (G = 0; G < 3; G += 1) F.length ? q[G] += (x.fc.v[G] - q[G]) * F[0] : q[G] += (x.fc.v[G] - q[G]) * F;
                                x.fh.propType && (F.length ? q = addHueToRGB(q, x.fh.v * F[0]) : q = addHueToRGB(q, x.fh.v * F)), x.fs.propType && (F.length ? q = addSaturationToRGB(q, x.fs.v * F[0]) : q = addSaturationToRGB(q, x.fs.v * F)), x.fb.propType && (F.length ? q = addBrightnessToRGB(q, x.fb.v * F[0]) : q = addBrightnessToRGB(q, x.fb.v * F))
                            }
                        }
                        for (g = 0; g < S; g += 1) x = i[g].a, x.p.propType && (T = i[g].s, F = T.getMult(p[u].anIndexes[g], s.a[g].s.totalChars), this._hasMaskedPath ? F.length ? n.translate(0, x.p.v[1] * F[0], -x.p.v[2] * F[1]) : n.translate(0, x.p.v[1] * F, -x.p.v[2] * F) : F.length ? n.translate(x.p.v[0] * F[0], x.p.v[1] * F[1], -x.p.v[2] * F[2]) : n.translate(x.p.v[0] * F, x.p.v[1] * F, -x.p.v[2] * F));
                        if (t.strokeWidthAnim && (et = U < 0 ? 0 : U), t.strokeColorAnim && (rt = "rgb(" + Math.round($[0] * 255) + "," + Math.round($[1] * 255) + "," + Math.round($[2] * 255) + ")"), t.fillColorAnim && t.fc && (K = "rgb(" + Math.round(q[0] * 255) + "," + Math.round(q[1] * 255) + "," + Math.round(q[2] * 255) + ")"), this._hasMaskedPath) {
                            if (n.translate(0, -t.ls), n.translate(0, r[1] * B * .01 + l, 0), this._pathData.p.v) {
                                V = (d.point[1] - v.point[1]) / (d.point[0] - v.point[0]);
                                var lt = Math.atan(V) * 180 / Math.PI;
                                d.point[0] < v.point[0] && (lt += 180), n.rotate(-lt * Math.PI / 180)
                            }
                            n.translate(z, j, 0), y -= r[0] * p[u].an * .005, p[u + 1] && D !== p[u + 1].ind && (y += p[u].an / 2, y += t.tr * .001 * t.finalSize)
                        } else {
                            switch (n.translate(o, l, 0), t.ps && n.translate(t.ps[0], t.ps[1] + t.ascent, 0), t.j) {
                                case 1:
                                    n.translate(p[u].animatorJustifyOffset + t.justifyOffset + (t.boxWidth - t.lineWidths[p[u].line]), 0, 0);
                                    break;
                                case 2:
                                    n.translate(p[u].animatorJustifyOffset + t.justifyOffset + (t.boxWidth - t.lineWidths[p[u].line]) / 2, 0, 0);
                                    break
                            }
                            n.translate(0, -t.ls), n.translate(N, 0, 0), n.translate(r[0] * p[u].an * .005, r[1] * B * .01, 0), o += p[u].l + t.tr * .001 * t.finalSize
                        }
                        a === "html" ? J = n.toCSS() : a === "svg" ? J = n.to2dCSS() : it = [n.props[0], n.props[1], n.props[2], n.props[3], n.props[4], n.props[5], n.props[6], n.props[7], n.props[8], n.props[9], n.props[10], n.props[11], n.props[12], n.props[13], n.props[14], n.props[15]], tt = Z
                    }
                    h <= u ? (k = new LetterProps(tt, et, rt, K, J, it), this.renderedLetters.push(k), h += 1, this.lettersChangedFlag = !0) : (k = this.renderedLetters[u], this.lettersChangedFlag = k.update(tt, et, rt, K, J, it) || this.lettersChangedFlag)
                }
            }
        }, TextAnimatorProperty.prototype.getValue = function() {
            this._elem.globalData.frameId !== this._frameId && (this._frameId = this._elem.globalData.frameId, this.iterateDynamicProperties())
        }, TextAnimatorProperty.prototype.mHelper = new Matrix, TextAnimatorProperty.prototype.defaultPropsArray = [], extendPrototype([DynamicPropertyContainer], TextAnimatorProperty);

        function ITextElement() {}
        ITextElement.prototype.initElement = function(t, e, r) {
            this.lettersChangedFlag = !0, this.initFrame(), this.initBaseData(t, e, r), this.textProperty = new TextProperty(this, t.t, this.dynamicProperties), this.textAnimator = new TextAnimatorProperty(t.t, this.renderType, this), this.initTransform(t, e, r), this.initHierarchy(), this.initRenderable(), this.initRendererElement(), this.createContainerElements(), this.createRenderableComponents(), this.createContent(), this.hide(), this.textAnimator.searchProperties(this.dynamicProperties)
        }, ITextElement.prototype.prepareFrame = function(t) {
            this._mdf = !1, this.prepareRenderableFrame(t), this.prepareProperties(t, this.isInRange)
        }, ITextElement.prototype.createPathShape = function(t, e) {
            var r, i = e.length,
                s, n = "";
            for (r = 0; r < i; r += 1) e[r].ty === "sh" && (s = e[r].ks.k, n += buildShapeString(s, s.i.length, !0, t));
            return n
        }, ITextElement.prototype.updateDocumentData = function(t, e) {
            this.textProperty.updateDocumentData(t, e)
        }, ITextElement.prototype.canResizeFont = function(t) {
            this.textProperty.canResizeFont(t)
        }, ITextElement.prototype.setMinimumFontSize = function(t) {
            this.textProperty.setMinimumFontSize(t)
        }, ITextElement.prototype.applyTextPropertiesToMatrix = function(t, e, r, i, s) {
            switch (t.ps && e.translate(t.ps[0], t.ps[1] + t.ascent, 0), e.translate(0, -t.ls, 0), t.j) {
                case 1:
                    e.translate(t.justifyOffset + (t.boxWidth - t.lineWidths[r]), 0, 0);
                    break;
                case 2:
                    e.translate(t.justifyOffset + (t.boxWidth - t.lineWidths[r]) / 2, 0, 0);
                    break
            }
            e.translate(i, s, 0)
        }, ITextElement.prototype.buildColor = function(t) {
            return "rgb(" + Math.round(t[0] * 255) + "," + Math.round(t[1] * 255) + "," + Math.round(t[2] * 255) + ")"
        }, ITextElement.prototype.emptyProp = new LetterProps, ITextElement.prototype.destroy = function() {}, ITextElement.prototype.validateText = function() {
            (this.textProperty._mdf || this.textProperty._isFirstFrame) && (this.buildNewText(), this.textProperty._isFirstFrame = !1, this.textProperty._mdf = !1)
        };
        var emptyShapeData = {
            shapes: []
        };

        function SVGTextLottieElement(t, e, r) {
            this.textSpans = [], this.renderType = "svg", this.initElement(t, e, r)
        }
        extendPrototype([BaseElement, TransformElement, SVGBaseElement, HierarchyElement, FrameElement, RenderableDOMElement, ITextElement], SVGTextLottieElement), SVGTextLottieElement.prototype.createContent = function() {
            this.data.singleShape && !this.globalData.fontManager.chars && (this.textContainer = createNS("text"))
        }, SVGTextLottieElement.prototype.buildTextContents = function(t) {
            for (var e = 0, r = t.length, i = [], s = ""; e < r;) t[e] === String.fromCharCode(13) || t[e] === String.fromCharCode(3) ? (i.push(s), s = "") : s += t[e], e += 1;
            return i.push(s), i
        }, SVGTextLottieElement.prototype.buildShapeData = function(t, e) {
            if (t.shapes && t.shapes.length) {
                var r = t.shapes[0];
                if (r.it) {
                    var i = r.it[r.it.length - 1];
                    i.s && (i.s.k[0] = e, i.s.k[1] = e)
                }
            }
            return t
        }, SVGTextLottieElement.prototype.buildNewText = function() {
            this.addDynamicProperty(this);
            var t, e, r = this.textProperty.currentData;
            this.renderedLetters = createSizedArray(r ? r.l.length : 0), r.fc ? this.layerElement.setAttribute("fill", this.buildColor(r.fc)) : this.layerElement.setAttribute("fill", "rgba(0,0,0,0)"), r.sc && (this.layerElement.setAttribute("stroke", this.buildColor(r.sc)), this.layerElement.setAttribute("stroke-width", r.sw)), this.layerElement.setAttribute("font-size", r.finalSize);
            var i = this.globalData.fontManager.getFontByName(r.f);
            if (i.fClass) this.layerElement.setAttribute("class", i.fClass);
            else {
                this.layerElement.setAttribute("font-family", i.fFamily);
                var s = r.fWeight,
                    n = r.fStyle;
                this.layerElement.setAttribute("font-style", n), this.layerElement.setAttribute("font-weight", s)
            }
            this.layerElement.setAttribute("aria-label", r.t);
            var a = r.l || [],
                h = !!this.globalData.fontManager.chars;
            e = a.length;
            var o, l = this.mHelper,
                u = "",
                _ = this.data.singleShape,
                p = 0,
                b = 0,
                y = !0,
                d = r.tr * .001 * r.finalSize;
            if (_ && !h && !r.sz) {
                var E = this.textContainer,
                    c = "start";
                switch (r.j) {
                    case 1:
                        c = "end";
                        break;
                    case 2:
                        c = "middle";
                        break;
                    default:
                        c = "start";
                        break
                }
                E.setAttribute("text-anchor", c), E.setAttribute("letter-spacing", d);
                var m = this.buildTextContents(r.finalText);
                for (e = m.length, b = r.ps ? r.ps[1] + r.ascent : 0, t = 0; t < e; t += 1) o = this.textSpans[t].span || createNS("tspan"), o.textContent = m[t], o.setAttribute("x", 0), o.setAttribute("y", b), o.style.display = "inherit", E.appendChild(o), this.textSpans[t] || (this.textSpans[t] = {
                    span: null,
                    glyph: null
                }), this.textSpans[t].span = o, b += r.finalLineHeight;
                this.layerElement.appendChild(E)
            } else {
                var f = this.textSpans.length,
                    v;
                for (t = 0; t < e; t += 1) {
                    if (this.textSpans[t] || (this.textSpans[t] = {
                            span: null,
                            childSpan: null,
                            glyph: null
                        }), !h || !_ || t === 0) {
                        if (o = f > t ? this.textSpans[t].span : createNS(h ? "g" : "text"), f <= t) {
                            if (o.setAttribute("stroke-linecap", "butt"), o.setAttribute("stroke-linejoin", "round"), o.setAttribute("stroke-miterlimit", "4"), this.textSpans[t].span = o, h) {
                                var P = createNS("g");
                                o.appendChild(P), this.textSpans[t].childSpan = P
                            }
                            this.textSpans[t].span = o, this.layerElement.appendChild(o)
                        }
                        o.style.display = "inherit"
                    }
                    if (l.reset(), _ && (a[t].n && (p = -d, b += r.yOffset, b += y ? 1 : 0, y = !1), this.applyTextPropertiesToMatrix(r, l, a[t].line, p, b), p += a[t].l || 0, p += d), h) {
                        v = this.globalData.fontManager.getCharData(r.finalText[t], i.fStyle, this.globalData.fontManager.getFontByName(r.f).fFamily);
                        var C;
                        if (v.t === 1) C = new SVGCompElement(v.data, this.globalData, this);
                        else {
                            var A = emptyShapeData;
                            v.data && v.data.shapes && (A = this.buildShapeData(v.data, r.finalSize)), C = new SVGShapeElement(A, this.globalData, this)
                        }
                        if (this.textSpans[t].glyph) {
                            var M = this.textSpans[t].glyph;
                            this.textSpans[t].childSpan.removeChild(M.layerElement), M.destroy()
                        }
                        this.textSpans[t].glyph = C, C._debug = !0, C.prepareFrame(0), C.renderFrame(), this.textSpans[t].childSpan.appendChild(C.layerElement), v.t === 1 && this.textSpans[t].childSpan.setAttribute("transform", "scale(" + r.finalSize / 100 + "," + r.finalSize / 100 + ")")
                    } else _ && o.setAttribute("transform", "translate(" + l.props[12] + "," + l.props[13] + ")"), o.textContent = a[t].val, o.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve")
                }
                _ && o && o.setAttribute("d", u)
            }
            for (; t < this.textSpans.length;) this.textSpans[t].span.style.display = "none", t += 1;
            this._sizeChanged = !0
        }, SVGTextLottieElement.prototype.sourceRectAtTime = function() {
            if (this.prepareFrame(this.comp.renderedFrame - this.data.st), this.renderInnerContent(), this._sizeChanged) {
                this._sizeChanged = !1;
                var t = this.layerElement.getBBox();
                this.bbox = {
                    top: t.y,
                    left: t.x,
                    width: t.width,
                    height: t.height
                }
            }
            return this.bbox
        }, SVGTextLottieElement.prototype.getValue = function() {
            var t, e = this.textSpans.length,
                r;
            for (this.renderedFrame = this.comp.renderedFrame, t = 0; t < e; t += 1) r = this.textSpans[t].glyph, r && (r.prepareFrame(this.comp.renderedFrame - this.data.st), r._mdf && (this._mdf = !0))
        }, SVGTextLottieElement.prototype.renderInnerContent = function() {
            if (this.validateText(), (!this.data.singleShape || this._mdf) && (this.textAnimator.getMeasures(this.textProperty.currentData, this.lettersChangedFlag), this.lettersChangedFlag || this.textAnimator.lettersChangedFlag)) {
                this._sizeChanged = !0;
                var t, e, r = this.textAnimator.renderedLetters,
                    i = this.textProperty.currentData.l;
                e = i.length;
                var s, n, a;
                for (t = 0; t < e; t += 1) i[t].n || (s = r[t], n = this.textSpans[t].span, a = this.textSpans[t].glyph, a && a.renderFrame(), s._mdf.m && n.setAttribute("transform", s.m), s._mdf.o && n.setAttribute("opacity", s.o), s._mdf.sw && n.setAttribute("stroke-width", s.sw), s._mdf.sc && n.setAttribute("stroke", s.sc), s._mdf.fc && n.setAttribute("fill", s.fc))
            }
        };

        function ISolidElement(t, e, r) {
            this.initElement(t, e, r)
        }
        extendPrototype([IImageElement], ISolidElement), ISolidElement.prototype.createContent = function() {
            var t = createNS("rect");
            t.setAttribute("width", this.data.sw), t.setAttribute("height", this.data.sh), t.setAttribute("fill", this.data.sc), this.layerElement.appendChild(t)
        };

        function NullElement(t, e, r) {
            this.initFrame(), this.initBaseData(t, e, r), this.initFrame(), this.initTransform(t, e, r), this.initHierarchy()
        }
        NullElement.prototype.prepareFrame = function(t) {
            this.prepareProperties(t, !0)
        }, NullElement.prototype.renderFrame = function() {}, NullElement.prototype.getBaseElement = function() {
            return null
        }, NullElement.prototype.destroy = function() {}, NullElement.prototype.sourceRectAtTime = function() {}, NullElement.prototype.hide = function() {}, extendPrototype([BaseElement, TransformElement, HierarchyElement, FrameElement], NullElement);

        function SVGRendererBase() {}
        extendPrototype([BaseRenderer], SVGRendererBase), SVGRendererBase.prototype.createNull = function(t) {
            return new NullElement(t, this.globalData, this)
        }, SVGRendererBase.prototype.createShape = function(t) {
            return new SVGShapeElement(t, this.globalData, this)
        }, SVGRendererBase.prototype.createText = function(t) {
            return new SVGTextLottieElement(t, this.globalData, this)
        }, SVGRendererBase.prototype.createImage = function(t) {
            return new IImageElement(t, this.globalData, this)
        }, SVGRendererBase.prototype.createSolid = function(t) {
            return new ISolidElement(t, this.globalData, this)
        }, SVGRendererBase.prototype.configAnimation = function(t) {
            this.svgElement.setAttribute("xmlns", "http://www.w3.org/2000/svg"), this.svgElement.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink"), this.renderConfig.viewBoxSize ? this.svgElement.setAttribute("viewBox", this.renderConfig.viewBoxSize) : this.svgElement.setAttribute("viewBox", "0 0 " + t.w + " " + t.h), this.renderConfig.viewBoxOnly || (this.svgElement.setAttribute("width", t.w), this.svgElement.setAttribute("height", t.h), this.svgElement.style.width = "100%", this.svgElement.style.height = "100%", this.svgElement.style.transform = "translate3d(0,0,0)", this.svgElement.style.contentVisibility = this.renderConfig.contentVisibility), this.renderConfig.width && this.svgElement.setAttribute("width", this.renderConfig.width), this.renderConfig.height && this.svgElement.setAttribute("height", this.renderConfig.height), this.renderConfig.className && this.svgElement.setAttribute("class", this.renderConfig.className), this.renderConfig.id && this.svgElement.setAttribute("id", this.renderConfig.id), this.renderConfig.focusable !== void 0 && this.svgElement.setAttribute("focusable", this.renderConfig.focusable), this.svgElement.setAttribute("preserveAspectRatio", this.renderConfig.preserveAspectRatio), this.animationItem.wrapper.appendChild(this.svgElement);
            var e = this.globalData.defs;
            this.setupGlobalData(t, e), this.globalData.progressiveLoad = this.renderConfig.progressiveLoad, this.data = t;
            var r = createNS("clipPath"),
                i = createNS("rect");
            i.setAttribute("width", t.w), i.setAttribute("height", t.h), i.setAttribute("x", 0), i.setAttribute("y", 0);
            var s = createElementID();
            r.setAttribute("id", s), r.appendChild(i), this.layerElement.setAttribute("clip-path", "url(" + getLocationHref() + "#" + s + ")"), e.appendChild(r), this.layers = t.layers, this.elements = createSizedArray(t.layers.length)
        }, SVGRendererBase.prototype.destroy = function() {
            this.animationItem.wrapper && (this.animationItem.wrapper.innerText = ""), this.layerElement = null, this.globalData.defs = null;
            var t, e = this.layers ? this.layers.length : 0;
            for (t = 0; t < e; t += 1) this.elements[t] && this.elements[t].destroy && this.elements[t].destroy();
            this.elements.length = 0, this.destroyed = !0, this.animationItem = null
        }, SVGRendererBase.prototype.updateContainerSize = function() {}, SVGRendererBase.prototype.findIndexByInd = function(t) {
            var e = 0,
                r = this.layers.length;
            for (e = 0; e < r; e += 1)
                if (this.layers[e].ind === t) return e;
            return -1
        }, SVGRendererBase.prototype.buildItem = function(t) {
            var e = this.elements;
            if (!(e[t] || this.layers[t].ty === 99)) {
                e[t] = !0;
                var r = this.createItem(this.layers[t]);
                if (e[t] = r, getExpressionsPlugin() && (this.layers[t].ty === 0 && this.globalData.projectInterface.registerComposition(r), r.initExpressions()), this.appendElementInPos(r, t), this.layers[t].tt) {
                    var i = "tp" in this.layers[t] ? this.findIndexByInd(this.layers[t].tp) : t - 1;
                    if (i === -1) return;
                    if (!this.elements[i] || this.elements[i] === !0) this.buildItem(i), this.addPendingElement(r);
                    else {
                        var s = e[i],
                            n = s.getMatte(this.layers[t].tt);
                        r.setMatte(n)
                    }
                }
            }
        }, SVGRendererBase.prototype.checkPendingElements = function() {
            for (; this.pendingElements.length;) {
                var t = this.pendingElements.pop();
                if (t.checkParenting(), t.data.tt)
                    for (var e = 0, r = this.elements.length; e < r;) {
                        if (this.elements[e] === t) {
                            var i = "tp" in t.data ? this.findIndexByInd(t.data.tp) : e - 1,
                                s = this.elements[i],
                                n = s.getMatte(this.layers[e].tt);
                            t.setMatte(n);
                            break
                        }
                        e += 1
                    }
            }
        }, SVGRendererBase.prototype.renderFrame = function(t) {
            if (!(this.renderedFrame === t || this.destroyed)) {
                t === null ? t = this.renderedFrame : this.renderedFrame = t, this.globalData.frameNum = t, this.globalData.frameId += 1, this.globalData.projectInterface.currentFrame = t, this.globalData._mdf = !1;
                var e, r = this.layers.length;
                for (this.completeLayers || this.checkLayers(t), e = r - 1; e >= 0; e -= 1)(this.completeLayers || this.elements[e]) && this.elements[e].prepareFrame(t - this.layers[e].st);
                if (this.globalData._mdf)
                    for (e = 0; e < r; e += 1)(this.completeLayers || this.elements[e]) && this.elements[e].renderFrame()
            }
        }, SVGRendererBase.prototype.appendElementInPos = function(t, e) {
            var r = t.getBaseElement();
            if (r) {
                for (var i = 0, s; i < e;) this.elements[i] && this.elements[i] !== !0 && this.elements[i].getBaseElement() && (s = this.elements[i].getBaseElement()), i += 1;
                s ? this.layerElement.insertBefore(r, s) : this.layerElement.appendChild(r)
            }
        }, SVGRendererBase.prototype.hide = function() {
            this.layerElement.style.display = "none"
        }, SVGRendererBase.prototype.show = function() {
            this.layerElement.style.display = "block"
        };

        function ICompElement() {}
        extendPrototype([BaseElement, TransformElement, HierarchyElement, FrameElement, RenderableDOMElement], ICompElement), ICompElement.prototype.initElement = function(t, e, r) {
            this.initFrame(), this.initBaseData(t, e, r), this.initTransform(t, e, r), this.initRenderable(), this.initHierarchy(), this.initRendererElement(), this.createContainerElements(), this.createRenderableComponents(), (this.data.xt || !e.progressiveLoad) && this.buildAllItems(), this.hide()
        }, ICompElement.prototype.prepareFrame = function(t) {
            if (this._mdf = !1, this.prepareRenderableFrame(t), this.prepareProperties(t, this.isInRange), !(!this.isInRange && !this.data.xt)) {
                if (this.tm._placeholder) this.renderedFrame = t / this.data.sr;
                else {
                    var e = this.tm.v;
                    e === this.data.op && (e = this.data.op - 1), this.renderedFrame = e
                }
                var r, i = this.elements.length;
                for (this.completeLayers || this.checkLayers(this.renderedFrame), r = i - 1; r >= 0; r -= 1)(this.completeLayers || this.elements[r]) && (this.elements[r].prepareFrame(this.renderedFrame - this.layers[r].st), this.elements[r]._mdf && (this._mdf = !0))
            }
        }, ICompElement.prototype.renderInnerContent = function() {
            var t, e = this.layers.length;
            for (t = 0; t < e; t += 1)(this.completeLayers || this.elements[t]) && this.elements[t].renderFrame()
        }, ICompElement.prototype.setElements = function(t) {
            this.elements = t
        }, ICompElement.prototype.getElements = function() {
            return this.elements
        }, ICompElement.prototype.destroyElements = function() {
            var t, e = this.layers.length;
            for (t = 0; t < e; t += 1) this.elements[t] && this.elements[t].destroy()
        }, ICompElement.prototype.destroy = function() {
            this.destroyElements(), this.destroyBaseElement()
        };

        function SVGCompElement(t, e, r) {
            this.layers = t.layers, this.supports3d = !0, this.completeLayers = !1, this.pendingElements = [], this.elements = this.layers ? createSizedArray(this.layers.length) : [], this.initElement(t, e, r), this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : {
                _placeholder: !0
            }
        }
        extendPrototype([SVGRendererBase, ICompElement, SVGBaseElement], SVGCompElement), SVGCompElement.prototype.createComp = function(t) {
            return new SVGCompElement(t, this.globalData, this)
        };

        function SVGRenderer(t, e) {
            this.animationItem = t, this.layers = null, this.renderedFrame = -1, this.svgElement = createNS("svg");
            var r = "";
            if (e && e.title) {
                var i = createNS("title"),
                    s = createElementID();
                i.setAttribute("id", s), i.textContent = e.title, this.svgElement.appendChild(i), r += s
            }
            if (e && e.description) {
                var n = createNS("desc"),
                    a = createElementID();
                n.setAttribute("id", a), n.textContent = e.description, this.svgElement.appendChild(n), r += " " + a
            }
            r && this.svgElement.setAttribute("aria-labelledby", r);
            var h = createNS("defs");
            this.svgElement.appendChild(h);
            var o = createNS("g");
            this.svgElement.appendChild(o), this.layerElement = o, this.renderConfig = {
                preserveAspectRatio: e && e.preserveAspectRatio || "xMidYMid meet",
                imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice",
                contentVisibility: e && e.contentVisibility || "visible",
                progressiveLoad: e && e.progressiveLoad || !1,
                hideOnTransparent: !(e && e.hideOnTransparent === !1),
                viewBoxOnly: e && e.viewBoxOnly || !1,
                viewBoxSize: e && e.viewBoxSize || !1,
                className: e && e.className || "",
                id: e && e.id || "",
                focusable: e && e.focusable,
                filterSize: {
                    width: e && e.filterSize && e.filterSize.width || "100%",
                    height: e && e.filterSize && e.filterSize.height || "100%",
                    x: e && e.filterSize && e.filterSize.x || "0%",
                    y: e && e.filterSize && e.filterSize.y || "0%"
                },
                width: e && e.width,
                height: e && e.height,
                runExpressions: !e || e.runExpressions === void 0 || e.runExpressions
            }, this.globalData = {
                _mdf: !1,
                frameNum: -1,
                defs: h,
                renderConfig: this.renderConfig
            }, this.elements = [], this.pendingElements = [], this.destroyed = !1, this.rendererType = "svg"
        }
        extendPrototype([SVGRendererBase], SVGRenderer), SVGRenderer.prototype.createComp = function(t) {
            return new SVGCompElement(t, this.globalData, this)
        };

        function ShapeTransformManager() {
            this.sequences = {}, this.sequenceList = [], this.transform_key_count = 0
        }
        ShapeTransformManager.prototype = {
            addTransformSequence: function(e) {
                var r, i = e.length,
                    s = "_";
                for (r = 0; r < i; r += 1) s += e[r].transform.key + "_";
                var n = this.sequences[s];
                return n || (n = {
                    transforms: [].concat(e),
                    finalTransform: new Matrix,
                    _mdf: !1
                }, this.sequences[s] = n, this.sequenceList.push(n)), n
            },
            processSequence: function(e, r) {
                for (var i = 0, s = e.transforms.length, n = r; i < s && !r;) {
                    if (e.transforms[i].transform.mProps._mdf) {
                        n = !0;
                        break
                    }
                    i += 1
                }
                if (n)
                    for (e.finalTransform.reset(), i = s - 1; i >= 0; i -= 1) e.finalTransform.multiply(e.transforms[i].transform.mProps.v);
                e._mdf = n
            },
            processSequences: function(e) {
                var r, i = this.sequenceList.length;
                for (r = 0; r < i; r += 1) this.processSequence(this.sequenceList[r], e)
            },
            getNewKey: function() {
                return this.transform_key_count += 1, "_" + this.transform_key_count
            }
        };
        var lumaLoader = function() {
            var e = "__lottie_element_luma_buffer",
                r = null,
                i = null,
                s = null;

            function n() {
                var o = createNS("svg"),
                    l = createNS("filter"),
                    u = createNS("feColorMatrix");
                return l.setAttribute("id", e), u.setAttribute("type", "matrix"), u.setAttribute("color-interpolation-filters", "sRGB"), u.setAttribute("values", "0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0"), l.appendChild(u), o.appendChild(l), o.setAttribute("id", e + "_svg"), featureSupport.svgLumaHidden && (o.style.display = "none"), o
            }

            function a() {
                r || (s = n(), document.body.appendChild(s), r = createTag("canvas"), i = r.getContext("2d"), i.filter = "url(#" + e + ")", i.fillStyle = "rgba(0,0,0,0)", i.fillRect(0, 0, 1, 1))
            }

            function h(o) {
                return r || a(), r.width = o.width, r.height = o.height, i.filter = "url(#" + e + ")", r
            }
            return {
                load: a,
                get: h
            }
        };

        function createCanvas(t, e) {
            if (featureSupport.offscreenCanvas) return new OffscreenCanvas(t, e);
            var r = createTag("canvas");
            return r.width = t, r.height = e, r
        }
        var assetLoader = function() {
                return {
                    loadLumaCanvas: lumaLoader.load,
                    getLumaCanvas: lumaLoader.get,
                    createCanvas
                }
            }(),
            registeredEffects = {};

        function CVEffects(t) {
            var e, r = t.data.ef ? t.data.ef.length : 0;
            this.filters = [];
            var i;
            for (e = 0; e < r; e += 1) {
                i = null;
                var s = t.data.ef[e].ty;
                if (registeredEffects[s]) {
                    var n = registeredEffects[s].effect;
                    i = new n(t.effectsManager.effectElements[e], t)
                }
                i && this.filters.push(i)
            }
            this.filters.length && t.addRenderableComponent(this)
        }
        CVEffects.prototype.renderFrame = function(t) {
            var e, r = this.filters.length;
            for (e = 0; e < r; e += 1) this.filters[e].renderFrame(t)
        }, CVEffects.prototype.getEffects = function(t) {
            var e, r = this.filters.length,
                i = [];
            for (e = 0; e < r; e += 1) this.filters[e].type === t && i.push(this.filters[e]);
            return i
        };

        function registerEffect(t, e) {
            registeredEffects[t] = {
                effect: e
            }
        }

        function CVMaskElement(t, e) {
            this.data = t, this.element = e, this.masksProperties = this.data.masksProperties || [], this.viewData = createSizedArray(this.masksProperties.length);
            var r, i = this.masksProperties.length,
                s = !1;
            for (r = 0; r < i; r += 1) this.masksProperties[r].mode !== "n" && (s = !0), this.viewData[r] = ShapePropertyFactory.getShapeProp(this.element, this.masksProperties[r], 3);
            this.hasMasks = s, s && this.element.addRenderableComponent(this)
        }
        CVMaskElement.prototype.renderFrame = function() {
            if (this.hasMasks) {
                var t = this.element.finalTransform.mat,
                    e = this.element.canvasContext,
                    r, i = this.masksProperties.length,
                    s, n, a;
                for (e.beginPath(), r = 0; r < i; r += 1)
                    if (this.masksProperties[r].mode !== "n") {
                        this.masksProperties[r].inv && (e.moveTo(0, 0), e.lineTo(this.element.globalData.compSize.w, 0), e.lineTo(this.element.globalData.compSize.w, this.element.globalData.compSize.h), e.lineTo(0, this.element.globalData.compSize.h), e.lineTo(0, 0)), a = this.viewData[r].v, s = t.applyToPointArray(a.v[0][0], a.v[0][1], 0), e.moveTo(s[0], s[1]);
                        var h, o = a._length;
                        for (h = 1; h < o; h += 1) n = t.applyToTriplePoints(a.o[h - 1], a.i[h], a.v[h]), e.bezierCurveTo(n[0], n[1], n[2], n[3], n[4], n[5]);
                        n = t.applyToTriplePoints(a.o[h - 1], a.i[0], a.v[0]), e.bezierCurveTo(n[0], n[1], n[2], n[3], n[4], n[5])
                    }
                this.element.globalData.renderer.save(!0), e.clip()
            }
        }, CVMaskElement.prototype.getMaskProperty = MaskElement.prototype.getMaskProperty, CVMaskElement.prototype.destroy = function() {
            this.element = null
        };

        function CVBaseElement() {}
        var operationsMap = {
            1: "source-in",
            2: "source-out",
            3: "source-in",
            4: "source-out"
        };
        CVBaseElement.prototype = {
            createElements: function() {},
            initRendererElement: function() {},
            createContainerElements: function() {
                if (this.data.tt >= 1) {
                    this.buffers = [];
                    var e = this.globalData.canvasContext,
                        r = assetLoader.createCanvas(e.canvas.width, e.canvas.height);
                    this.buffers.push(r);
                    var i = assetLoader.createCanvas(e.canvas.width, e.canvas.height);
                    this.buffers.push(i), this.data.tt >= 3 && !document._isProxy && assetLoader.loadLumaCanvas()
                }
                this.canvasContext = this.globalData.canvasContext, this.transformCanvas = this.globalData.transformCanvas, this.renderableEffectsManager = new CVEffects(this), this.searchEffectTransforms()
            },
            createContent: function() {},
            setBlendMode: function() {
                var e = this.globalData;
                if (e.blendMode !== this.data.bm) {
                    e.blendMode = this.data.bm;
                    var r = getBlendMode(this.data.bm);
                    e.canvasContext.globalCompositeOperation = r
                }
            },
            createRenderableComponents: function() {
                this.maskManager = new CVMaskElement(this.data, this), this.transformEffects = this.renderableEffectsManager.getEffects(effectTypes.TRANSFORM_EFFECT)
            },
            hideElement: function() {
                !this.hidden && (!this.isInRange || this.isTransparent) && (this.hidden = !0)
            },
            showElement: function() {
                this.isInRange && !this.isTransparent && (this.hidden = !1, this._isFirstFrame = !0, this.maskManager._isFirstFrame = !0)
            },
            clearCanvas: function(e) {
                e.clearRect(this.transformCanvas.tx, this.transformCanvas.ty, this.transformCanvas.w * this.transformCanvas.sx, this.transformCanvas.h * this.transformCanvas.sy)
            },
            prepareLayer: function() {
                if (this.data.tt >= 1) {
                    var e = this.buffers[0],
                        r = e.getContext("2d");
                    this.clearCanvas(r), r.drawImage(this.canvasContext.canvas, 0, 0), this.currentTransform = this.canvasContext.getTransform(), this.canvasContext.setTransform(1, 0, 0, 1, 0, 0), this.clearCanvas(this.canvasContext), this.canvasContext.setTransform(this.currentTransform)
                }
            },
            exitLayer: function() {
                if (this.data.tt >= 1) {
                    var e = this.buffers[1],
                        r = e.getContext("2d");
                    this.clearCanvas(r), r.drawImage(this.canvasContext.canvas, 0, 0), this.canvasContext.setTransform(1, 0, 0, 1, 0, 0), this.clearCanvas(this.canvasContext), this.canvasContext.setTransform(this.currentTransform);
                    var i = this.comp.getElementById("tp" in this.data ? this.data.tp : this.data.ind - 1);
                    if (i.renderFrame(!0), this.canvasContext.setTransform(1, 0, 0, 1, 0, 0), this.data.tt >= 3 && !document._isProxy) {
                        var s = assetLoader.getLumaCanvas(this.canvasContext.canvas),
                            n = s.getContext("2d");
                        n.drawImage(this.canvasContext.canvas, 0, 0), this.clearCanvas(this.canvasContext), this.canvasContext.drawImage(s, 0, 0)
                    }
                    this.canvasContext.globalCompositeOperation = operationsMap[this.data.tt], this.canvasContext.drawImage(e, 0, 0), this.canvasContext.globalCompositeOperation = "destination-over", this.canvasContext.drawImage(this.buffers[0], 0, 0), this.canvasContext.setTransform(this.currentTransform), this.canvasContext.globalCompositeOperation = "source-over"
                }
            },
            renderFrame: function(e) {
                if (!(this.hidden || this.data.hd) && !(this.data.td === 1 && !e)) {
                    this.renderTransform(), this.renderRenderable(), this.renderLocalTransform(), this.setBlendMode();
                    var r = this.data.ty === 0;
                    this.prepareLayer(), this.globalData.renderer.save(r), this.globalData.renderer.ctxTransform(this.finalTransform.localMat.props), this.globalData.renderer.ctxOpacity(this.finalTransform.localOpacity), this.renderInnerContent(), this.globalData.renderer.restore(r), this.exitLayer(), this.maskManager.hasMasks && this.globalData.renderer.restore(!0), this._isFirstFrame && (this._isFirstFrame = !1)
                }
            },
            destroy: function() {
                this.canvasContext = null, this.data = null, this.globalData = null, this.maskManager.destroy()
            },
            mHelper: new Matrix
        }, CVBaseElement.prototype.hide = CVBaseElement.prototype.hideElement, CVBaseElement.prototype.show = CVBaseElement.prototype.showElement;

        function CVShapeData(t, e, r, i) {
            this.styledShapes = [], this.tr = [0, 0, 0, 0, 0, 0];
            var s = 4;
            e.ty === "rc" ? s = 5 : e.ty === "el" ? s = 6 : e.ty === "sr" && (s = 7), this.sh = ShapePropertyFactory.getShapeProp(t, e, s, t);
            var n, a = r.length,
                h;
            for (n = 0; n < a; n += 1) r[n].closed || (h = {
                transforms: i.addTransformSequence(r[n].transforms),
                trNodes: []
            }, this.styledShapes.push(h), r[n].elements.push(h))
        }
        CVShapeData.prototype.setAsAnimated = SVGShapeData.prototype.setAsAnimated;

        function CVShapeElement(t, e, r) {
            this.shapes = [], this.shapesData = t.shapes, this.stylesList = [], this.itemsData = [], this.prevViewData = [], this.shapeModifiers = [], this.processedElements = [], this.transformsManager = new ShapeTransformManager, this.initElement(t, e, r)
        }
        extendPrototype([BaseElement, TransformElement, CVBaseElement, IShapeElement, HierarchyElement, FrameElement, RenderableElement], CVShapeElement), CVShapeElement.prototype.initElement = RenderableDOMElement.prototype.initElement, CVShapeElement.prototype.transformHelper = {
            opacity: 1,
            _opMdf: !1
        }, CVShapeElement.prototype.dashResetter = [], CVShapeElement.prototype.createContent = function() {
            this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, !0, [])
        }, CVShapeElement.prototype.createStyleElement = function(t, e) {
            var r = {
                    data: t,
                    type: t.ty,
                    preTransforms: this.transformsManager.addTransformSequence(e),
                    transforms: [],
                    elements: [],
                    closed: t.hd === !0
                },
                i = {};
            if (t.ty === "fl" || t.ty === "st" ? (i.c = PropertyFactory.getProp(this, t.c, 1, 255, this), i.c.k || (r.co = "rgb(" + bmFloor(i.c.v[0]) + "," + bmFloor(i.c.v[1]) + "," + bmFloor(i.c.v[2]) + ")")) : (t.ty === "gf" || t.ty === "gs") && (i.s = PropertyFactory.getProp(this, t.s, 1, null, this), i.e = PropertyFactory.getProp(this, t.e, 1, null, this), i.h = PropertyFactory.getProp(this, t.h || {
                    k: 0
                }, 0, .01, this), i.a = PropertyFactory.getProp(this, t.a || {
                    k: 0
                }, 0, degToRads, this), i.g = new GradientProperty(this, t.g, this)), i.o = PropertyFactory.getProp(this, t.o, 0, .01, this), t.ty === "st" || t.ty === "gs") {
                if (r.lc = lineCapEnum[t.lc || 2], r.lj = lineJoinEnum[t.lj || 2], t.lj == 1 && (r.ml = t.ml), i.w = PropertyFactory.getProp(this, t.w, 0, null, this), i.w.k || (r.wi = i.w.v), t.d) {
                    var s = new DashProperty(this, t.d, "canvas", this);
                    i.d = s, i.d.k || (r.da = i.d.dashArray, r.do = i.d.dashoffset[0])
                }
            } else r.r = t.r === 2 ? "evenodd" : "nonzero";
            return this.stylesList.push(r), i.style = r, i
        }, CVShapeElement.prototype.createGroupElement = function() {
            var t = {
                it: [],
                prevViewData: []
            };
            return t
        }, CVShapeElement.prototype.createTransformElement = function(t) {
            var e = {
                transform: {
                    opacity: 1,
                    _opMdf: !1,
                    key: this.transformsManager.getNewKey(),
                    op: PropertyFactory.getProp(this, t.o, 0, .01, this),
                    mProps: TransformPropertyFactory.getTransformProperty(this, t, this)
                }
            };
            return e
        }, CVShapeElement.prototype.createShapeElement = function(t) {
            var e = new CVShapeData(this, t, this.stylesList, this.transformsManager);
            return this.shapes.push(e), this.addShapeToModifiers(e), e
        }, CVShapeElement.prototype.reloadShapes = function() {
            this._isFirstFrame = !0;
            var t, e = this.itemsData.length;
            for (t = 0; t < e; t += 1) this.prevViewData[t] = this.itemsData[t];
            for (this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, !0, []), e = this.dynamicProperties.length, t = 0; t < e; t += 1) this.dynamicProperties[t].getValue();
            this.renderModifiers(), this.transformsManager.processSequences(this._isFirstFrame)
        }, CVShapeElement.prototype.addTransformToStyleList = function(t) {
            var e, r = this.stylesList.length;
            for (e = 0; e < r; e += 1) this.stylesList[e].closed || this.stylesList[e].transforms.push(t)
        }, CVShapeElement.prototype.removeTransformFromStyleList = function() {
            var t, e = this.stylesList.length;
            for (t = 0; t < e; t += 1) this.stylesList[t].closed || this.stylesList[t].transforms.pop()
        }, CVShapeElement.prototype.closeStyles = function(t) {
            var e, r = t.length;
            for (e = 0; e < r; e += 1) t[e].closed = !0
        }, CVShapeElement.prototype.searchShapes = function(t, e, r, i, s) {
            var n, a = t.length - 1,
                h, o, l = [],
                u = [],
                _, p, b, y = [].concat(s);
            for (n = a; n >= 0; n -= 1) {
                if (_ = this.searchProcessedElement(t[n]), _ ? e[n] = r[_ - 1] : t[n]._shouldRender = i, t[n].ty === "fl" || t[n].ty === "st" || t[n].ty === "gf" || t[n].ty === "gs") _ ? e[n].style.closed = !1 : e[n] = this.createStyleElement(t[n], y), l.push(e[n].style);
                else if (t[n].ty === "gr") {
                    if (!_) e[n] = this.createGroupElement(t[n]);
                    else
                        for (o = e[n].it.length, h = 0; h < o; h += 1) e[n].prevViewData[h] = e[n].it[h];
                    this.searchShapes(t[n].it, e[n].it, e[n].prevViewData, i, y)
                } else t[n].ty === "tr" ? (_ || (b = this.createTransformElement(t[n]), e[n] = b), y.push(e[n]), this.addTransformToStyleList(e[n])) : t[n].ty === "sh" || t[n].ty === "rc" || t[n].ty === "el" || t[n].ty === "sr" ? _ || (e[n] = this.createShapeElement(t[n])) : t[n].ty === "tm" || t[n].ty === "rd" || t[n].ty === "pb" || t[n].ty === "zz" || t[n].ty === "op" ? (_ ? (p = e[n], p.closed = !1) : (p = ShapeModifiers.getModifier(t[n].ty), p.init(this, t[n]), e[n] = p, this.shapeModifiers.push(p)), u.push(p)) : t[n].ty === "rp" && (_ ? (p = e[n], p.closed = !0) : (p = ShapeModifiers.getModifier(t[n].ty), e[n] = p, p.init(this, t, n, e), this.shapeModifiers.push(p), i = !1), u.push(p));
                this.addProcessedElement(t[n], n + 1)
            }
            for (this.removeTransformFromStyleList(), this.closeStyles(l), a = u.length, n = 0; n < a; n += 1) u[n].closed = !0
        }, CVShapeElement.prototype.renderInnerContent = function() {
            this.transformHelper.opacity = 1, this.transformHelper._opMdf = !1, this.renderModifiers(), this.transformsManager.processSequences(this._isFirstFrame), this.renderShape(this.transformHelper, this.shapesData, this.itemsData, !0)
        }, CVShapeElement.prototype.renderShapeTransform = function(t, e) {
            (t._opMdf || e.op._mdf || this._isFirstFrame) && (e.opacity = t.opacity, e.opacity *= e.op.v, e._opMdf = !0)
        }, CVShapeElement.prototype.drawLayer = function() {
            var t, e = this.stylesList.length,
                r, i, s, n, a, h, o = this.globalData.renderer,
                l = this.globalData.canvasContext,
                u, _;
            for (t = 0; t < e; t += 1)
                if (_ = this.stylesList[t], u = _.type, !((u === "st" || u === "gs") && _.wi === 0 || !_.data._shouldRender || _.coOp === 0 || this.globalData.currentGlobalAlpha === 0)) {
                    for (o.save(), a = _.elements, u === "st" || u === "gs" ? (o.ctxStrokeStyle(u === "st" ? _.co : _.grd), o.ctxLineWidth(_.wi), o.ctxLineCap(_.lc), o.ctxLineJoin(_.lj), o.ctxMiterLimit(_.ml || 0)) : o.ctxFillStyle(u === "fl" ? _.co : _.grd), o.ctxOpacity(_.coOp), u !== "st" && u !== "gs" && l.beginPath(), o.ctxTransform(_.preTransforms.finalTransform.props), i = a.length, r = 0; r < i; r += 1) {
                        for ((u === "st" || u === "gs") && (l.beginPath(), _.da && (l.setLineDash(_.da), l.lineDashOffset = _.do)), h = a[r].trNodes, n = h.length, s = 0; s < n; s += 1) h[s].t === "m" ? l.moveTo(h[s].p[0], h[s].p[1]) : h[s].t === "c" ? l.bezierCurveTo(h[s].pts[0], h[s].pts[1], h[s].pts[2], h[s].pts[3], h[s].pts[4], h[s].pts[5]) : l.closePath();
                        (u === "st" || u === "gs") && (o.ctxStroke(), _.da && l.setLineDash(this.dashResetter))
                    }
                    u !== "st" && u !== "gs" && this.globalData.renderer.ctxFill(_.r), o.restore()
                }
        }, CVShapeElement.prototype.renderShape = function(t, e, r, i) {
            var s, n = e.length - 1,
                a;
            for (a = t, s = n; s >= 0; s -= 1) e[s].ty === "tr" ? (a = r[s].transform, this.renderShapeTransform(t, a)) : e[s].ty === "sh" || e[s].ty === "el" || e[s].ty === "rc" || e[s].ty === "sr" ? this.renderPath(e[s], r[s]) : e[s].ty === "fl" ? this.renderFill(e[s], r[s], a) : e[s].ty === "st" ? this.renderStroke(e[s], r[s], a) : e[s].ty === "gf" || e[s].ty === "gs" ? this.renderGradientFill(e[s], r[s], a) : e[s].ty === "gr" ? this.renderShape(a, e[s].it, r[s].it) : e[s].ty;
            i && this.drawLayer()
        }, CVShapeElement.prototype.renderStyledShape = function(t, e) {
            if (this._isFirstFrame || e._mdf || t.transforms._mdf) {
                var r = t.trNodes,
                    i = e.paths,
                    s, n, a, h = i._length;
                r.length = 0;
                var o = t.transforms.finalTransform;
                for (a = 0; a < h; a += 1) {
                    var l = i.shapes[a];
                    if (l && l.v) {
                        for (n = l._length, s = 1; s < n; s += 1) s === 1 && r.push({
                            t: "m",
                            p: o.applyToPointArray(l.v[0][0], l.v[0][1], 0)
                        }), r.push({
                            t: "c",
                            pts: o.applyToTriplePoints(l.o[s - 1], l.i[s], l.v[s])
                        });
                        n === 1 && r.push({
                            t: "m",
                            p: o.applyToPointArray(l.v[0][0], l.v[0][1], 0)
                        }), l.c && n && (r.push({
                            t: "c",
                            pts: o.applyToTriplePoints(l.o[s - 1], l.i[0], l.v[0])
                        }), r.push({
                            t: "z"
                        }))
                    }
                }
                t.trNodes = r
            }
        }, CVShapeElement.prototype.renderPath = function(t, e) {
            if (t.hd !== !0 && t._shouldRender) {
                var r, i = e.styledShapes.length;
                for (r = 0; r < i; r += 1) this.renderStyledShape(e.styledShapes[r], e.sh)
            }
        }, CVShapeElement.prototype.renderFill = function(t, e, r) {
            var i = e.style;
            (e.c._mdf || this._isFirstFrame) && (i.co = "rgb(" + bmFloor(e.c.v[0]) + "," + bmFloor(e.c.v[1]) + "," + bmFloor(e.c.v[2]) + ")"), (e.o._mdf || r._opMdf || this._isFirstFrame) && (i.coOp = e.o.v * r.opacity)
        }, CVShapeElement.prototype.renderGradientFill = function(t, e, r) {
            var i = e.style,
                s;
            if (!i.grd || e.g._mdf || e.s._mdf || e.e._mdf || t.t !== 1 && (e.h._mdf || e.a._mdf)) {
                var n = this.globalData.canvasContext,
                    a = e.s.v,
                    h = e.e.v;
                if (t.t === 1) s = n.createLinearGradient(a[0], a[1], h[0], h[1]);
                else {
                    var o = Math.sqrt(Math.pow(a[0] - h[0], 2) + Math.pow(a[1] - h[1], 2)),
                        l = Math.atan2(h[1] - a[1], h[0] - a[0]),
                        u = e.h.v;
                    u >= 1 ? u = .99 : u <= -1 && (u = -.99);
                    var _ = o * u,
                        p = Math.cos(l + e.a.v) * _ + a[0],
                        b = Math.sin(l + e.a.v) * _ + a[1];
                    s = n.createRadialGradient(p, b, 0, a[0], a[1], o)
                }
                var y, d = t.g.p,
                    E = e.g.c,
                    c = 1;
                for (y = 0; y < d; y += 1) e.g._hasOpacity && e.g._collapsable && (c = e.g.o[y * 2 + 1]), s.addColorStop(E[y * 4] / 100, "rgba(" + E[y * 4 + 1] + "," + E[y * 4 + 2] + "," + E[y * 4 + 3] + "," + c + ")");
                i.grd = s
            }
            i.coOp = e.o.v * r.opacity
        }, CVShapeElement.prototype.renderStroke = function(t, e, r) {
            var i = e.style,
                s = e.d;
            s && (s._mdf || this._isFirstFrame) && (i.da = s.dashArray, i.do = s.dashoffset[0]), (e.c._mdf || this._isFirstFrame) && (i.co = "rgb(" + bmFloor(e.c.v[0]) + "," + bmFloor(e.c.v[1]) + "," + bmFloor(e.c.v[2]) + ")"), (e.o._mdf || r._opMdf || this._isFirstFrame) && (i.coOp = e.o.v * r.opacity), (e.w._mdf || this._isFirstFrame) && (i.wi = e.w.v)
        }, CVShapeElement.prototype.destroy = function() {
            this.shapesData = null, this.globalData = null, this.canvasContext = null, this.stylesList.length = 0, this.itemsData.length = 0
        };

        function CVTextElement(t, e, r) {
            this.textSpans = [], this.yOffset = 0, this.fillColorAnim = !1, this.strokeColorAnim = !1, this.strokeWidthAnim = !1, this.stroke = !1, this.fill = !1, this.justifyOffset = 0, this.currentRender = null, this.renderType = "canvas", this.values = {
                fill: "rgba(0,0,0,0)",
                stroke: "rgba(0,0,0,0)",
                sWidth: 0,
                fValue: ""
            }, this.initElement(t, e, r)
        }
        extendPrototype([BaseElement, TransformElement, CVBaseElement, HierarchyElement, FrameElement, RenderableElement, ITextElement], CVTextElement), CVTextElement.prototype.tHelper = createTag("canvas").getContext("2d"), CVTextElement.prototype.buildNewText = function() {
            var t = this.textProperty.currentData;
            this.renderedLetters = createSizedArray(t.l ? t.l.length : 0);
            var e = !1;
            t.fc ? (e = !0, this.values.fill = this.buildColor(t.fc)) : this.values.fill = "rgba(0,0,0,0)", this.fill = e;
            var r = !1;
            t.sc && (r = !0, this.values.stroke = this.buildColor(t.sc), this.values.sWidth = t.sw);
            var i = this.globalData.fontManager.getFontByName(t.f),
                s, n, a = t.l,
                h = this.mHelper;
            this.stroke = r, this.values.fValue = t.finalSize + "px " + this.globalData.fontManager.getFontByName(t.f).fFamily, n = t.finalText.length;
            var o, l, u, _, p, b, y, d, E, c, m = this.data.singleShape,
                f = t.tr * .001 * t.finalSize,
                v = 0,
                P = 0,
                C = !0,
                A = 0;
            for (s = 0; s < n; s += 1) {
                o = this.globalData.fontManager.getCharData(t.finalText[s], i.fStyle, this.globalData.fontManager.getFontByName(t.f).fFamily), l = o && o.data || {}, h.reset(), m && a[s].n && (v = -f, P += t.yOffset, P += C ? 1 : 0, C = !1), p = l.shapes ? l.shapes[0].it : [], y = p.length, h.scale(t.finalSize / 100, t.finalSize / 100), m && this.applyTextPropertiesToMatrix(t, h, a[s].line, v, P), E = createSizedArray(y - 1);
                var M = 0;
                for (b = 0; b < y; b += 1)
                    if (p[b].ty === "sh") {
                        for (_ = p[b].ks.k.i.length, d = p[b].ks.k, c = [], u = 1; u < _; u += 1) u === 1 && c.push(h.applyToX(d.v[0][0], d.v[0][1], 0), h.applyToY(d.v[0][0], d.v[0][1], 0)), c.push(h.applyToX(d.o[u - 1][0], d.o[u - 1][1], 0), h.applyToY(d.o[u - 1][0], d.o[u - 1][1], 0), h.applyToX(d.i[u][0], d.i[u][1], 0), h.applyToY(d.i[u][0], d.i[u][1], 0), h.applyToX(d.v[u][0], d.v[u][1], 0), h.applyToY(d.v[u][0], d.v[u][1], 0));
                        c.push(h.applyToX(d.o[u - 1][0], d.o[u - 1][1], 0), h.applyToY(d.o[u - 1][0], d.o[u - 1][1], 0), h.applyToX(d.i[0][0], d.i[0][1], 0), h.applyToY(d.i[0][0], d.i[0][1], 0), h.applyToX(d.v[0][0], d.v[0][1], 0), h.applyToY(d.v[0][0], d.v[0][1], 0)), E[M] = c, M += 1
                    }
                m && (v += a[s].l, v += f), this.textSpans[A] ? this.textSpans[A].elem = E : this.textSpans[A] = {
                    elem: E
                }, A += 1
            }
        }, CVTextElement.prototype.renderInnerContent = function() {
            this.validateText();
            var t = this.canvasContext;
            t.font = this.values.fValue, this.globalData.renderer.ctxLineCap("butt"), this.globalData.renderer.ctxLineJoin("miter"), this.globalData.renderer.ctxMiterLimit(4), this.data.singleShape || this.textAnimator.getMeasures(this.textProperty.currentData, this.lettersChangedFlag);
            var e, r, i, s, n, a, h = this.textAnimator.renderedLetters,
                o = this.textProperty.currentData.l;
            r = o.length;
            var l, u = null,
                _ = null,
                p = null,
                b, y, d = this.globalData.renderer;
            for (e = 0; e < r; e += 1)
                if (!o[e].n) {
                    if (l = h[e], l && (d.save(), d.ctxTransform(l.p), d.ctxOpacity(l.o)), this.fill) {
                        for (l && l.fc ? u !== l.fc && (d.ctxFillStyle(l.fc), u = l.fc) : u !== this.values.fill && (u = this.values.fill, d.ctxFillStyle(this.values.fill)), b = this.textSpans[e].elem, s = b.length, this.globalData.canvasContext.beginPath(), i = 0; i < s; i += 1)
                            for (y = b[i], a = y.length, this.globalData.canvasContext.moveTo(y[0], y[1]), n = 2; n < a; n += 6) this.globalData.canvasContext.bezierCurveTo(y[n], y[n + 1], y[n + 2], y[n + 3], y[n + 4], y[n + 5]);
                        this.globalData.canvasContext.closePath(), d.ctxFill()
                    }
                    if (this.stroke) {
                        for (l && l.sw ? p !== l.sw && (p = l.sw, d.ctxLineWidth(l.sw)) : p !== this.values.sWidth && (p = this.values.sWidth, d.ctxLineWidth(this.values.sWidth)), l && l.sc ? _ !== l.sc && (_ = l.sc, d.ctxStrokeStyle(l.sc)) : _ !== this.values.stroke && (_ = this.values.stroke, d.ctxStrokeStyle(this.values.stroke)), b = this.textSpans[e].elem, s = b.length, this.globalData.canvasContext.beginPath(), i = 0; i < s; i += 1)
                            for (y = b[i], a = y.length, this.globalData.canvasContext.moveTo(y[0], y[1]), n = 2; n < a; n += 6) this.globalData.canvasContext.bezierCurveTo(y[n], y[n + 1], y[n + 2], y[n + 3], y[n + 4], y[n + 5]);
                        this.globalData.canvasContext.closePath(), d.ctxStroke()
                    }
                    l && this.globalData.renderer.restore()
                }
        };

        function CVImageElement(t, e, r) {
            this.assetData = e.getAssetData(t.refId), this.img = e.imageLoader.getAsset(this.assetData), this.initElement(t, e, r)
        }
        extendPrototype([BaseElement, TransformElement, CVBaseElement, HierarchyElement, FrameElement, RenderableElement], CVImageElement), CVImageElement.prototype.initElement = SVGShapeElement.prototype.initElement, CVImageElement.prototype.prepareFrame = IImageElement.prototype.prepareFrame, CVImageElement.prototype.createContent = function() {
            if (this.img.width && (this.assetData.w !== this.img.width || this.assetData.h !== this.img.height)) {
                var t = createTag("canvas");
                t.width = this.assetData.w, t.height = this.assetData.h;
                var e = t.getContext("2d"),
                    r = this.img.width,
                    i = this.img.height,
                    s = r / i,
                    n = this.assetData.w / this.assetData.h,
                    a, h, o = this.assetData.pr || this.globalData.renderConfig.imagePreserveAspectRatio;
                s > n && o === "xMidYMid slice" || s < n && o !== "xMidYMid slice" ? (h = i, a = h * n) : (a = r, h = a / n), e.drawImage(this.img, (r - a) / 2, (i - h) / 2, a, h, 0, 0, this.assetData.w, this.assetData.h), this.img = t
            }
        }, CVImageElement.prototype.renderInnerContent = function() {
            this.canvasContext.drawImage(this.img, 0, 0)
        }, CVImageElement.prototype.destroy = function() {
            this.img = null
        };

        function CVSolidElement(t, e, r) {
            this.initElement(t, e, r)
        }
        extendPrototype([BaseElement, TransformElement, CVBaseElement, HierarchyElement, FrameElement, RenderableElement], CVSolidElement), CVSolidElement.prototype.initElement = SVGShapeElement.prototype.initElement, CVSolidElement.prototype.prepareFrame = IImageElement.prototype.prepareFrame, CVSolidElement.prototype.renderInnerContent = function() {
            this.globalData.renderer.ctxFillStyle(this.data.sc), this.globalData.renderer.ctxFillRect(0, 0, this.data.sw, this.data.sh)
        };

        function CanvasRendererBase() {}
        extendPrototype([BaseRenderer], CanvasRendererBase), CanvasRendererBase.prototype.createShape = function(t) {
            return new CVShapeElement(t, this.globalData, this)
        }, CanvasRendererBase.prototype.createText = function(t) {
            return new CVTextElement(t, this.globalData, this)
        }, CanvasRendererBase.prototype.createImage = function(t) {
            return new CVImageElement(t, this.globalData, this)
        }, CanvasRendererBase.prototype.createSolid = function(t) {
            return new CVSolidElement(t, this.globalData, this)
        }, CanvasRendererBase.prototype.createNull = SVGRenderer.prototype.createNull, CanvasRendererBase.prototype.ctxTransform = function(t) {
            t[0] === 1 && t[1] === 0 && t[4] === 0 && t[5] === 1 && t[12] === 0 && t[13] === 0 || this.canvasContext.transform(t[0], t[1], t[4], t[5], t[12], t[13])
        }, CanvasRendererBase.prototype.ctxOpacity = function(t) {
            this.canvasContext.globalAlpha *= t < 0 ? 0 : t
        }, CanvasRendererBase.prototype.ctxFillStyle = function(t) {
            this.canvasContext.fillStyle = t
        }, CanvasRendererBase.prototype.ctxStrokeStyle = function(t) {
            this.canvasContext.strokeStyle = t
        }, CanvasRendererBase.prototype.ctxLineWidth = function(t) {
            this.canvasContext.lineWidth = t
        }, CanvasRendererBase.prototype.ctxLineCap = function(t) {
            this.canvasContext.lineCap = t
        }, CanvasRendererBase.prototype.ctxLineJoin = function(t) {
            this.canvasContext.lineJoin = t
        }, CanvasRendererBase.prototype.ctxMiterLimit = function(t) {
            this.canvasContext.miterLimit = t
        }, CanvasRendererBase.prototype.ctxFill = function(t) {
            this.canvasContext.fill(t)
        }, CanvasRendererBase.prototype.ctxFillRect = function(t, e, r, i) {
            this.canvasContext.fillRect(t, e, r, i)
        }, CanvasRendererBase.prototype.ctxStroke = function() {
            this.canvasContext.stroke()
        }, CanvasRendererBase.prototype.reset = function() {
            if (!this.renderConfig.clearCanvas) {
                this.canvasContext.restore();
                return
            }
            this.contextData.reset()
        }, CanvasRendererBase.prototype.save = function() {
            this.canvasContext.save()
        }, CanvasRendererBase.prototype.restore = function(t) {
            if (!this.renderConfig.clearCanvas) {
                this.canvasContext.restore();
                return
            }
            t && (this.globalData.blendMode = "source-over"), this.contextData.restore(t)
        }, CanvasRendererBase.prototype.configAnimation = function(t) {
            if (this.animationItem.wrapper) {
                this.animationItem.container = createTag("canvas");
                var e = this.animationItem.container.style;
                e.width = "100%", e.height = "100%";
                var r = "0px 0px 0px";
                e.transformOrigin = r, e.mozTransformOrigin = r, e.webkitTransformOrigin = r, e["-webkit-transform"] = r, e.contentVisibility = this.renderConfig.contentVisibility, this.animationItem.wrapper.appendChild(this.animationItem.container), this.canvasContext = this.animationItem.container.getContext("2d"), this.renderConfig.className && this.animationItem.container.setAttribute("class", this.renderConfig.className), this.renderConfig.id && this.animationItem.container.setAttribute("id", this.renderConfig.id)
            } else this.canvasContext = this.renderConfig.context;
            this.contextData.setContext(this.canvasContext), this.data = t, this.layers = t.layers, this.transformCanvas = {
                w: t.w,
                h: t.h,
                sx: 0,
                sy: 0,
                tx: 0,
                ty: 0
            }, this.setupGlobalData(t, document.body), this.globalData.canvasContext = this.canvasContext, this.globalData.renderer = this, this.globalData.isDashed = !1, this.globalData.progressiveLoad = this.renderConfig.progressiveLoad, this.globalData.transformCanvas = this.transformCanvas, this.elements = createSizedArray(t.layers.length), this.updateContainerSize()
        }, CanvasRendererBase.prototype.updateContainerSize = function(t, e) {
            this.reset();
            var r, i;
            t ? (r = t, i = e, this.canvasContext.canvas.width = r, this.canvasContext.canvas.height = i) : (this.animationItem.wrapper && this.animationItem.container ? (r = this.animationItem.wrapper.offsetWidth, i = this.animationItem.wrapper.offsetHeight) : (r = this.canvasContext.canvas.width, i = this.canvasContext.canvas.height), this.canvasContext.canvas.width = r * this.renderConfig.dpr, this.canvasContext.canvas.height = i * this.renderConfig.dpr);
            var s, n;
            if (this.renderConfig.preserveAspectRatio.indexOf("meet") !== -1 || this.renderConfig.preserveAspectRatio.indexOf("slice") !== -1) {
                var a = this.renderConfig.preserveAspectRatio.split(" "),
                    h = a[1] || "meet",
                    o = a[0] || "xMidYMid",
                    l = o.substr(0, 4),
                    u = o.substr(4);
                s = r / i, n = this.transformCanvas.w / this.transformCanvas.h, n > s && h === "meet" || n < s && h === "slice" ? (this.transformCanvas.sx = r / (this.transformCanvas.w / this.renderConfig.dpr), this.transformCanvas.sy = r / (this.transformCanvas.w / this.renderConfig.dpr)) : (this.transformCanvas.sx = i / (this.transformCanvas.h / this.renderConfig.dpr), this.transformCanvas.sy = i / (this.transformCanvas.h / this.renderConfig.dpr)), l === "xMid" && (n < s && h === "meet" || n > s && h === "slice") ? this.transformCanvas.tx = (r - this.transformCanvas.w * (i / this.transformCanvas.h)) / 2 * this.renderConfig.dpr : l === "xMax" && (n < s && h === "meet" || n > s && h === "slice") ? this.transformCanvas.tx = (r - this.transformCanvas.w * (i / this.transformCanvas.h)) * this.renderConfig.dpr : this.transformCanvas.tx = 0, u === "YMid" && (n > s && h === "meet" || n < s && h === "slice") ? this.transformCanvas.ty = (i - this.transformCanvas.h * (r / this.transformCanvas.w)) / 2 * this.renderConfig.dpr : u === "YMax" && (n > s && h === "meet" || n < s && h === "slice") ? this.transformCanvas.ty = (i - this.transformCanvas.h * (r / this.transformCanvas.w)) * this.renderConfig.dpr : this.transformCanvas.ty = 0
            } else this.renderConfig.preserveAspectRatio === "none" ? (this.transformCanvas.sx = r / (this.transformCanvas.w / this.renderConfig.dpr), this.transformCanvas.sy = i / (this.transformCanvas.h / this.renderConfig.dpr), this.transformCanvas.tx = 0, this.transformCanvas.ty = 0) : (this.transformCanvas.sx = this.renderConfig.dpr, this.transformCanvas.sy = this.renderConfig.dpr, this.transformCanvas.tx = 0, this.transformCanvas.ty = 0);
            this.transformCanvas.props = [this.transformCanvas.sx, 0, 0, 0, 0, this.transformCanvas.sy, 0, 0, 0, 0, 1, 0, this.transformCanvas.tx, this.transformCanvas.ty, 0, 1], this.ctxTransform(this.transformCanvas.props), this.canvasContext.beginPath(), this.canvasContext.rect(0, 0, this.transformCanvas.w, this.transformCanvas.h), this.canvasContext.closePath(), this.canvasContext.clip(), this.renderFrame(this.renderedFrame, !0)
        }, CanvasRendererBase.prototype.destroy = function() {
            this.renderConfig.clearCanvas && this.animationItem.wrapper && (this.animationItem.wrapper.innerText = "");
            var t, e = this.layers ? this.layers.length : 0;
            for (t = e - 1; t >= 0; t -= 1) this.elements[t] && this.elements[t].destroy && this.elements[t].destroy();
            this.elements.length = 0, this.globalData.canvasContext = null, this.animationItem.container = null, this.destroyed = !0
        }, CanvasRendererBase.prototype.renderFrame = function(t, e) {
            if (!(this.renderedFrame === t && this.renderConfig.clearCanvas === !0 && !e || this.destroyed || t === -1)) {
                this.renderedFrame = t, this.globalData.frameNum = t - this.animationItem._isFirstFrame, this.globalData.frameId += 1, this.globalData._mdf = !this.renderConfig.clearCanvas || e, this.globalData.projectInterface.currentFrame = t;
                var r, i = this.layers.length;
                for (this.completeLayers || this.checkLayers(t), r = i - 1; r >= 0; r -= 1)(this.completeLayers || this.elements[r]) && this.elements[r].prepareFrame(t - this.layers[r].st);
                if (this.globalData._mdf) {
                    for (this.renderConfig.clearCanvas === !0 ? this.canvasContext.clearRect(0, 0, this.transformCanvas.w, this.transformCanvas.h) : this.save(), r = i - 1; r >= 0; r -= 1)(this.completeLayers || this.elements[r]) && this.elements[r].renderFrame();
                    this.renderConfig.clearCanvas !== !0 && this.restore()
                }
            }
        }, CanvasRendererBase.prototype.buildItem = function(t) {
            var e = this.elements;
            if (!(e[t] || this.layers[t].ty === 99)) {
                var r = this.createItem(this.layers[t], this, this.globalData);
                e[t] = r, r.initExpressions()
            }
        }, CanvasRendererBase.prototype.checkPendingElements = function() {
            for (; this.pendingElements.length;) {
                var t = this.pendingElements.pop();
                t.checkParenting()
            }
        }, CanvasRendererBase.prototype.hide = function() {
            this.animationItem.container.style.display = "none"
        }, CanvasRendererBase.prototype.show = function() {
            this.animationItem.container.style.display = "block"
        };

        function CanvasContext() {
            this.opacity = -1, this.transform = createTypedArray("float32", 16), this.fillStyle = "", this.strokeStyle = "", this.lineWidth = "", this.lineCap = "", this.lineJoin = "", this.miterLimit = "", this.id = Math.random()
        }

        function CVContextData() {
            this.stack = [], this.cArrPos = 0, this.cTr = new Matrix;
            var t, e = 15;
            for (t = 0; t < e; t += 1) {
                var r = new CanvasContext;
                this.stack[t] = r
            }
            this._length = e, this.nativeContext = null, this.transformMat = new Matrix, this.currentOpacity = 1, this.currentFillStyle = "", this.appliedFillStyle = "", this.currentStrokeStyle = "", this.appliedStrokeStyle = "", this.currentLineWidth = "", this.appliedLineWidth = "", this.currentLineCap = "", this.appliedLineCap = "", this.currentLineJoin = "", this.appliedLineJoin = "", this.appliedMiterLimit = "", this.currentMiterLimit = ""
        }
        CVContextData.prototype.duplicate = function() {
            var t = this._length * 2,
                e = 0;
            for (e = this._length; e < t; e += 1) this.stack[e] = new CanvasContext;
            this._length = t
        }, CVContextData.prototype.reset = function() {
            this.cArrPos = 0, this.cTr.reset(), this.stack[this.cArrPos].opacity = 1
        }, CVContextData.prototype.restore = function(t) {
            this.cArrPos -= 1;
            var e = this.stack[this.cArrPos],
                r = e.transform,
                i, s = this.cTr.props;
            for (i = 0; i < 16; i += 1) s[i] = r[i];
            if (t) {
                this.nativeContext.restore();
                var n = this.stack[this.cArrPos + 1];
                this.appliedFillStyle = n.fillStyle, this.appliedStrokeStyle = n.strokeStyle, this.appliedLineWidth = n.lineWidth, this.appliedLineCap = n.lineCap, this.appliedLineJoin = n.lineJoin, this.appliedMiterLimit = n.miterLimit
            }
            this.nativeContext.setTransform(r[0], r[1], r[4], r[5], r[12], r[13]), (t || e.opacity !== -1 && this.currentOpacity !== e.opacity) && (this.nativeContext.globalAlpha = e.opacity, this.currentOpacity = e.opacity), this.currentFillStyle = e.fillStyle, this.currentStrokeStyle = e.strokeStyle, this.currentLineWidth = e.lineWidth, this.currentLineCap = e.lineCap, this.currentLineJoin = e.lineJoin, this.currentMiterLimit = e.miterLimit
        }, CVContextData.prototype.save = function(t) {
            t && this.nativeContext.save();
            var e = this.cTr.props;
            this._length <= this.cArrPos && this.duplicate();
            var r = this.stack[this.cArrPos],
                i;
            for (i = 0; i < 16; i += 1) r.transform[i] = e[i];
            this.cArrPos += 1;
            var s = this.stack[this.cArrPos];
            s.opacity = r.opacity, s.fillStyle = r.fillStyle, s.strokeStyle = r.strokeStyle, s.lineWidth = r.lineWidth, s.lineCap = r.lineCap, s.lineJoin = r.lineJoin, s.miterLimit = r.miterLimit
        }, CVContextData.prototype.setOpacity = function(t) {
            this.stack[this.cArrPos].opacity = t
        }, CVContextData.prototype.setContext = function(t) {
            this.nativeContext = t
        }, CVContextData.prototype.fillStyle = function(t) {
            this.stack[this.cArrPos].fillStyle !== t && (this.currentFillStyle = t, this.stack[this.cArrPos].fillStyle = t)
        }, CVContextData.prototype.strokeStyle = function(t) {
            this.stack[this.cArrPos].strokeStyle !== t && (this.currentStrokeStyle = t, this.stack[this.cArrPos].strokeStyle = t)
        }, CVContextData.prototype.lineWidth = function(t) {
            this.stack[this.cArrPos].lineWidth !== t && (this.currentLineWidth = t, this.stack[this.cArrPos].lineWidth = t)
        }, CVContextData.prototype.lineCap = function(t) {
            this.stack[this.cArrPos].lineCap !== t && (this.currentLineCap = t, this.stack[this.cArrPos].lineCap = t)
        }, CVContextData.prototype.lineJoin = function(t) {
            this.stack[this.cArrPos].lineJoin !== t && (this.currentLineJoin = t, this.stack[this.cArrPos].lineJoin = t)
        }, CVContextData.prototype.miterLimit = function(t) {
            this.stack[this.cArrPos].miterLimit !== t && (this.currentMiterLimit = t, this.stack[this.cArrPos].miterLimit = t)
        }, CVContextData.prototype.transform = function(t) {
            this.transformMat.cloneFromProps(t);
            var e = this.cTr;
            this.transformMat.multiply(e), e.cloneFromProps(this.transformMat.props);
            var r = e.props;
            this.nativeContext.setTransform(r[0], r[1], r[4], r[5], r[12], r[13])
        }, CVContextData.prototype.opacity = function(t) {
            var e = this.stack[this.cArrPos].opacity;
            e *= t < 0 ? 0 : t, this.stack[this.cArrPos].opacity !== e && (this.currentOpacity !== t && (this.nativeContext.globalAlpha = t, this.currentOpacity = t), this.stack[this.cArrPos].opacity = e)
        }, CVContextData.prototype.fill = function(t) {
            this.appliedFillStyle !== this.currentFillStyle && (this.appliedFillStyle = this.currentFillStyle, this.nativeContext.fillStyle = this.appliedFillStyle), this.nativeContext.fill(t)
        }, CVContextData.prototype.fillRect = function(t, e, r, i) {
            this.appliedFillStyle !== this.currentFillStyle && (this.appliedFillStyle = this.currentFillStyle, this.nativeContext.fillStyle = this.appliedFillStyle), this.nativeContext.fillRect(t, e, r, i)
        }, CVContextData.prototype.stroke = function() {
            this.appliedStrokeStyle !== this.currentStrokeStyle && (this.appliedStrokeStyle = this.currentStrokeStyle, this.nativeContext.strokeStyle = this.appliedStrokeStyle), this.appliedLineWidth !== this.currentLineWidth && (this.appliedLineWidth = this.currentLineWidth, this.nativeContext.lineWidth = this.appliedLineWidth), this.appliedLineCap !== this.currentLineCap && (this.appliedLineCap = this.currentLineCap, this.nativeContext.lineCap = this.appliedLineCap), this.appliedLineJoin !== this.currentLineJoin && (this.appliedLineJoin = this.currentLineJoin, this.nativeContext.lineJoin = this.appliedLineJoin), this.appliedMiterLimit !== this.currentMiterLimit && (this.appliedMiterLimit = this.currentMiterLimit, this.nativeContext.miterLimit = this.appliedMiterLimit), this.nativeContext.stroke()
        };

        function CVCompElement(t, e, r) {
            this.completeLayers = !1, this.layers = t.layers, this.pendingElements = [], this.elements = createSizedArray(this.layers.length), this.initElement(t, e, r), this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : {
                _placeholder: !0
            }
        }
        extendPrototype([CanvasRendererBase, ICompElement, CVBaseElement], CVCompElement), CVCompElement.prototype.renderInnerContent = function() {
            var t = this.canvasContext;
            t.beginPath(), t.moveTo(0, 0), t.lineTo(this.data.w, 0), t.lineTo(this.data.w, this.data.h), t.lineTo(0, this.data.h), t.lineTo(0, 0), t.clip();
            var e, r = this.layers.length;
            for (e = r - 1; e >= 0; e -= 1)(this.completeLayers || this.elements[e]) && this.elements[e].renderFrame()
        }, CVCompElement.prototype.destroy = function() {
            var t, e = this.layers.length;
            for (t = e - 1; t >= 0; t -= 1) this.elements[t] && this.elements[t].destroy();
            this.layers = null, this.elements = null
        }, CVCompElement.prototype.createComp = function(t) {
            return new CVCompElement(t, this.globalData, this)
        };

        function CanvasRenderer(t, e) {
            this.animationItem = t, this.renderConfig = {
                clearCanvas: e && e.clearCanvas !== void 0 ? e.clearCanvas : !0,
                context: e && e.context || null,
                progressiveLoad: e && e.progressiveLoad || !1,
                preserveAspectRatio: e && e.preserveAspectRatio || "xMidYMid meet",
                imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice",
                contentVisibility: e && e.contentVisibility || "visible",
                className: e && e.className || "",
                id: e && e.id || "",
                runExpressions: !e || e.runExpressions === void 0 || e.runExpressions
            }, this.renderConfig.dpr = e && e.dpr || 1, this.animationItem.wrapper && (this.renderConfig.dpr = e && e.dpr || window.devicePixelRatio || 1), this.renderedFrame = -1, this.globalData = {
                frameNum: -1,
                _mdf: !1,
                renderConfig: this.renderConfig,
                currentGlobalAlpha: -1
            }, this.contextData = new CVContextData, this.elements = [], this.pendingElements = [], this.transformMat = new Matrix, this.completeLayers = !1, this.rendererType = "canvas", this.renderConfig.clearCanvas && (this.ctxTransform = this.contextData.transform.bind(this.contextData), this.ctxOpacity = this.contextData.opacity.bind(this.contextData), this.ctxFillStyle = this.contextData.fillStyle.bind(this.contextData), this.ctxStrokeStyle = this.contextData.strokeStyle.bind(this.contextData), this.ctxLineWidth = this.contextData.lineWidth.bind(this.contextData), this.ctxLineCap = this.contextData.lineCap.bind(this.contextData), this.ctxLineJoin = this.contextData.lineJoin.bind(this.contextData), this.ctxMiterLimit = this.contextData.miterLimit.bind(this.contextData), this.ctxFill = this.contextData.fill.bind(this.contextData), this.ctxFillRect = this.contextData.fillRect.bind(this.contextData), this.ctxStroke = this.contextData.stroke.bind(this.contextData), this.save = this.contextData.save.bind(this.contextData))
        }
        extendPrototype([CanvasRendererBase], CanvasRenderer), CanvasRenderer.prototype.createComp = function(t) {
            return new CVCompElement(t, this.globalData, this)
        };

        function HBaseElement() {}
        HBaseElement.prototype = {
            checkBlendMode: function() {},
            initRendererElement: function() {
                this.baseElement = createTag(this.data.tg || "div"), this.data.hasMask ? (this.svgElement = createNS("svg"), this.layerElement = createNS("g"), this.maskedElement = this.layerElement, this.svgElement.appendChild(this.layerElement), this.baseElement.appendChild(this.svgElement)) : this.layerElement = this.baseElement, styleDiv(this.baseElement)
            },
            createContainerElements: function() {
                this.renderableEffectsManager = new CVEffects(this), this.transformedElement = this.baseElement, this.maskedElement = this.layerElement, this.data.ln && this.layerElement.setAttribute("id", this.data.ln), this.data.cl && this.layerElement.setAttribute("class", this.data.cl), this.data.bm !== 0 && this.setBlendMode()
            },
            renderElement: function() {
                var e = this.transformedElement ? this.transformedElement.style : {};
                if (this.finalTransform._matMdf) {
                    var r = this.finalTransform.mat.toCSS();
                    e.transform = r, e.webkitTransform = r
                }
                this.finalTransform._opMdf && (e.opacity = this.finalTransform.mProp.o.v)
            },
            renderFrame: function() {
                this.data.hd || this.hidden || (this.renderTransform(), this.renderRenderable(), this.renderElement(), this.renderInnerContent(), this._isFirstFrame && (this._isFirstFrame = !1))
            },
            destroy: function() {
                this.layerElement = null, this.transformedElement = null, this.matteElement && (this.matteElement = null), this.maskManager && (this.maskManager.destroy(), this.maskManager = null)
            },
            createRenderableComponents: function() {
                this.maskManager = new MaskElement(this.data, this, this.globalData)
            },
            addEffects: function() {},
            setMatte: function() {}
        }, HBaseElement.prototype.getBaseElement = SVGBaseElement.prototype.getBaseElement, HBaseElement.prototype.destroyBaseElement = HBaseElement.prototype.destroy, HBaseElement.prototype.buildElementParenting = BaseRenderer.prototype.buildElementParenting;

        function HSolidElement(t, e, r) {
            this.initElement(t, e, r)
        }
        extendPrototype([BaseElement, TransformElement, HBaseElement, HierarchyElement, FrameElement, RenderableDOMElement], HSolidElement), HSolidElement.prototype.createContent = function() {
            var t;
            this.data.hasMask ? (t = createNS("rect"), t.setAttribute("width", this.data.sw), t.setAttribute("height", this.data.sh), t.setAttribute("fill", this.data.sc), this.svgElement.setAttribute("width", this.data.sw), this.svgElement.setAttribute("height", this.data.sh)) : (t = createTag("div"), t.style.width = this.data.sw + "px", t.style.height = this.data.sh + "px", t.style.backgroundColor = this.data.sc), this.layerElement.appendChild(t)
        };

        function HShapeElement(t, e, r) {
            this.shapes = [], this.shapesData = t.shapes, this.stylesList = [], this.shapeModifiers = [], this.itemsData = [], this.processedElements = [], this.animatedContents = [], this.shapesContainer = createNS("g"), this.initElement(t, e, r), this.prevViewData = [], this.currentBBox = {
                x: 999999,
                y: -999999,
                h: 0,
                w: 0
            }
        }
        extendPrototype([BaseElement, TransformElement, HSolidElement, SVGShapeElement, HBaseElement, HierarchyElement, FrameElement, RenderableElement], HShapeElement), HShapeElement.prototype._renderShapeFrame = HShapeElement.prototype.renderInnerContent, HShapeElement.prototype.createContent = function() {
            var t;
            if (this.baseElement.style.fontSize = 0, this.data.hasMask) this.layerElement.appendChild(this.shapesContainer), t = this.svgElement;
            else {
                t = createNS("svg");
                var e = this.comp.data ? this.comp.data : this.globalData.compSize;
                t.setAttribute("width", e.w), t.setAttribute("height", e.h), t.appendChild(this.shapesContainer), this.layerElement.appendChild(t)
            }
            this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, this.shapesContainer, 0, [], !0), this.filterUniqueShapes(), this.shapeCont = t
        }, HShapeElement.prototype.getTransformedPoint = function(t, e) {
            var r, i = t.length;
            for (r = 0; r < i; r += 1) e = t[r].mProps.v.applyToPointArray(e[0], e[1], 0);
            return e
        }, HShapeElement.prototype.calculateShapeBoundingBox = function(t, e) {
            var r = t.sh.v,
                i = t.transformers,
                s, n = r._length,
                a, h, o, l;
            if (!(n <= 1)) {
                for (s = 0; s < n - 1; s += 1) a = this.getTransformedPoint(i, r.v[s]), h = this.getTransformedPoint(i, r.o[s]), o = this.getTransformedPoint(i, r.i[s + 1]), l = this.getTransformedPoint(i, r.v[s + 1]), this.checkBounds(a, h, o, l, e);
                r.c && (a = this.getTransformedPoint(i, r.v[s]), h = this.getTransformedPoint(i, r.o[s]), o = this.getTransformedPoint(i, r.i[0]), l = this.getTransformedPoint(i, r.v[0]), this.checkBounds(a, h, o, l, e))
            }
        }, HShapeElement.prototype.checkBounds = function(t, e, r, i, s) {
            this.getBoundsOfCurve(t, e, r, i);
            var n = this.shapeBoundingBox;
            s.x = bmMin(n.left, s.x), s.xMax = bmMax(n.right, s.xMax), s.y = bmMin(n.top, s.y), s.yMax = bmMax(n.bottom, s.yMax)
        }, HShapeElement.prototype.shapeBoundingBox = {
            left: 0,
            right: 0,
            top: 0,
            bottom: 0
        }, HShapeElement.prototype.tempBoundingBox = {
            x: 0,
            xMax: 0,
            y: 0,
            yMax: 0,
            width: 0,
            height: 0
        }, HShapeElement.prototype.getBoundsOfCurve = function(t, e, r, i) {
            for (var s = [
                    [t[0], i[0]],
                    [t[1], i[1]]
                ], n, a, h, o, l, u, _, p = 0; p < 2; ++p) a = 6 * t[p] - 12 * e[p] + 6 * r[p], n = -3 * t[p] + 9 * e[p] - 9 * r[p] + 3 * i[p], h = 3 * e[p] - 3 * t[p], a |= 0, n |= 0, h |= 0, n === 0 && a === 0 || (n === 0 ? (o = -h / a, o > 0 && o < 1 && s[p].push(this.calculateF(o, t, e, r, i, p))) : (l = a * a - 4 * h * n, l >= 0 && (u = (-a + bmSqrt(l)) / (2 * n), u > 0 && u < 1 && s[p].push(this.calculateF(u, t, e, r, i, p)), _ = (-a - bmSqrt(l)) / (2 * n), _ > 0 && _ < 1 && s[p].push(this.calculateF(_, t, e, r, i, p)))));
            this.shapeBoundingBox.left = bmMin.apply(null, s[0]), this.shapeBoundingBox.top = bmMin.apply(null, s[1]), this.shapeBoundingBox.right = bmMax.apply(null, s[0]), this.shapeBoundingBox.bottom = bmMax.apply(null, s[1])
        }, HShapeElement.prototype.calculateF = function(t, e, r, i, s, n) {
            return bmPow(1 - t, 3) * e[n] + 3 * bmPow(1 - t, 2) * t * r[n] + 3 * (1 - t) * bmPow(t, 2) * i[n] + bmPow(t, 3) * s[n]
        }, HShapeElement.prototype.calculateBoundingBox = function(t, e) {
            var r, i = t.length;
            for (r = 0; r < i; r += 1) t[r] && t[r].sh ? this.calculateShapeBoundingBox(t[r], e) : t[r] && t[r].it ? this.calculateBoundingBox(t[r].it, e) : t[r] && t[r].style && t[r].w && this.expandStrokeBoundingBox(t[r].w, e)
        }, HShapeElement.prototype.expandStrokeBoundingBox = function(t, e) {
            var r = 0;
            if (t.keyframes) {
                for (var i = 0; i < t.keyframes.length; i += 1) {
                    var s = t.keyframes[i].s;
                    s > r && (r = s)
                }
                r *= t.mult
            } else r = t.v * t.mult;
            e.x -= r, e.xMax += r, e.y -= r, e.yMax += r
        }, HShapeElement.prototype.currentBoxContains = function(t) {
            return this.currentBBox.x <= t.x && this.currentBBox.y <= t.y && this.currentBBox.width + this.currentBBox.x >= t.x + t.width && this.currentBBox.height + this.currentBBox.y >= t.y + t.height
        }, HShapeElement.prototype.renderInnerContent = function() {
            if (this._renderShapeFrame(), !this.hidden && (this._isFirstFrame || this._mdf)) {
                var t = this.tempBoundingBox,
                    e = 999999;
                if (t.x = e, t.xMax = -e, t.y = e, t.yMax = -e, this.calculateBoundingBox(this.itemsData, t), t.width = t.xMax < t.x ? 0 : t.xMax - t.x, t.height = t.yMax < t.y ? 0 : t.yMax - t.y, this.currentBoxContains(t)) return;
                var r = !1;
                if (this.currentBBox.w !== t.width && (this.currentBBox.w = t.width, this.shapeCont.setAttribute("width", t.width), r = !0), this.currentBBox.h !== t.height && (this.currentBBox.h = t.height, this.shapeCont.setAttribute("height", t.height), r = !0), r || this.currentBBox.x !== t.x || this.currentBBox.y !== t.y) {
                    this.currentBBox.w = t.width, this.currentBBox.h = t.height, this.currentBBox.x = t.x, this.currentBBox.y = t.y, this.shapeCont.setAttribute("viewBox", this.currentBBox.x + " " + this.currentBBox.y + " " + this.currentBBox.w + " " + this.currentBBox.h);
                    var i = this.shapeCont.style,
                        s = "translate(" + this.currentBBox.x + "px," + this.currentBBox.y + "px)";
                    i.transform = s, i.webkitTransform = s
                }
            }
        };

        function HTextElement(t, e, r) {
            this.textSpans = [], this.textPaths = [], this.currentBBox = {
                x: 999999,
                y: -999999,
                h: 0,
                w: 0
            }, this.renderType = "svg", this.isMasked = !1, this.initElement(t, e, r)
        }
        extendPrototype([BaseElement, TransformElement, HBaseElement, HierarchyElement, FrameElement, RenderableDOMElement, ITextElement], HTextElement), HTextElement.prototype.createContent = function() {
            if (this.isMasked = this.checkMasks(), this.isMasked) {
                this.renderType = "svg", this.compW = this.comp.data.w, this.compH = this.comp.data.h, this.svgElement.setAttribute("width", this.compW), this.svgElement.setAttribute("height", this.compH);
                var t = createNS("g");
                this.maskedElement.appendChild(t), this.innerElem = t
            } else this.renderType = "html", this.innerElem = this.layerElement;
            this.checkParenting()
        }, HTextElement.prototype.buildNewText = function() {
            var t = this.textProperty.currentData;
            this.renderedLetters = createSizedArray(t.l ? t.l.length : 0);
            var e = this.innerElem.style,
                r = t.fc ? this.buildColor(t.fc) : "rgba(0,0,0,0)";
            e.fill = r, e.color = r, t.sc && (e.stroke = this.buildColor(t.sc), e.strokeWidth = t.sw + "px");
            var i = this.globalData.fontManager.getFontByName(t.f);
            if (!this.globalData.fontManager.chars)
                if (e.fontSize = t.finalSize + "px", e.lineHeight = t.finalSize + "px", i.fClass) this.innerElem.className = i.fClass;
                else {
                    e.fontFamily = i.fFamily;
                    var s = t.fWeight,
                        n = t.fStyle;
                    e.fontStyle = n, e.fontWeight = s
                }
            var a, h, o = t.l;
            h = o.length;
            var l, u, _, p = this.mHelper,
                b, y = "",
                d = 0;
            for (a = 0; a < h; a += 1) {
                if (this.globalData.fontManager.chars ? (this.textPaths[d] ? l = this.textPaths[d] : (l = createNS("path"), l.setAttribute("stroke-linecap", lineCapEnum[1]), l.setAttribute("stroke-linejoin", lineJoinEnum[2]), l.setAttribute("stroke-miterlimit", "4")), this.isMasked || (this.textSpans[d] ? (u = this.textSpans[d], _ = u.children[0]) : (u = createTag("div"), u.style.lineHeight = 0, _ = createNS("svg"), _.appendChild(l), styleDiv(u)))) : this.isMasked ? l = this.textPaths[d] ? this.textPaths[d] : createNS("text") : this.textSpans[d] ? (u = this.textSpans[d], l = this.textPaths[d]) : (u = createTag("span"), styleDiv(u), l = createTag("span"), styleDiv(l), u.appendChild(l)), this.globalData.fontManager.chars) {
                    var E = this.globalData.fontManager.getCharData(t.finalText[a], i.fStyle, this.globalData.fontManager.getFontByName(t.f).fFamily),
                        c;
                    if (E ? c = E.data : c = null, p.reset(), c && c.shapes && c.shapes.length && (b = c.shapes[0].it, p.scale(t.finalSize / 100, t.finalSize / 100), y = this.createPathShape(p, b), l.setAttribute("d", y)), this.isMasked) this.innerElem.appendChild(l);
                    else {
                        if (this.innerElem.appendChild(u), c && c.shapes) {
                            document.body.appendChild(_);
                            var m = _.getBBox();
                            _.setAttribute("width", m.width + 2), _.setAttribute("height", m.height + 2), _.setAttribute("viewBox", m.x - 1 + " " + (m.y - 1) + " " + (m.width + 2) + " " + (m.height + 2));
                            var f = _.style,
                                v = "translate(" + (m.x - 1) + "px," + (m.y - 1) + "px)";
                            f.transform = v, f.webkitTransform = v, o[a].yOffset = m.y - 1
                        } else _.setAttribute("width", 1), _.setAttribute("height", 1);
                        u.appendChild(_)
                    }
                } else if (l.textContent = o[a].val, l.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve"), this.isMasked) this.innerElem.appendChild(l);
                else {
                    this.innerElem.appendChild(u);
                    var P = l.style,
                        C = "translate3d(0," + -t.finalSize / 1.2 + "px,0)";
                    P.transform = C, P.webkitTransform = C
                }
                this.isMasked ? this.textSpans[d] = l : this.textSpans[d] = u, this.textSpans[d].style.display = "block", this.textPaths[d] = l, d += 1
            }
            for (; d < this.textSpans.length;) this.textSpans[d].style.display = "none", d += 1
        }, HTextElement.prototype.renderInnerContent = function() {
            this.validateText();
            var t;
            if (this.data.singleShape) {
                if (!this._isFirstFrame && !this.lettersChangedFlag) return;
                if (this.isMasked && this.finalTransform._matMdf) {
                    this.svgElement.setAttribute("viewBox", -this.finalTransform.mProp.p.v[0] + " " + -this.finalTransform.mProp.p.v[1] + " " + this.compW + " " + this.compH), t = this.svgElement.style;
                    var e = "translate(" + -this.finalTransform.mProp.p.v[0] + "px," + -this.finalTransform.mProp.p.v[1] + "px)";
                    t.transform = e, t.webkitTransform = e
                }
            }
            if (this.textAnimator.getMeasures(this.textProperty.currentData, this.lettersChangedFlag), !(!this.lettersChangedFlag && !this.textAnimator.lettersChangedFlag)) {
                var r, i, s = 0,
                    n = this.textAnimator.renderedLetters,
                    a = this.textProperty.currentData.l;
                i = a.length;
                var h, o, l;
                for (r = 0; r < i; r += 1) a[r].n ? s += 1 : (o = this.textSpans[r], l = this.textPaths[r], h = n[s], s += 1, h._mdf.m && (this.isMasked ? o.setAttribute("transform", h.m) : (o.style.webkitTransform = h.m, o.style.transform = h.m)), o.style.opacity = h.o, h.sw && h._mdf.sw && l.setAttribute("stroke-width", h.sw), h.sc && h._mdf.sc && l.setAttribute("stroke", h.sc), h.fc && h._mdf.fc && (l.setAttribute("fill", h.fc), l.style.color = h.fc));
                if (this.innerElem.getBBox && !this.hidden && (this._isFirstFrame || this._mdf)) {
                    var u = this.innerElem.getBBox();
                    this.currentBBox.w !== u.width && (this.currentBBox.w = u.width, this.svgElement.setAttribute("width", u.width)), this.currentBBox.h !== u.height && (this.currentBBox.h = u.height, this.svgElement.setAttribute("height", u.height));
                    var _ = 1;
                    if (this.currentBBox.w !== u.width + _ * 2 || this.currentBBox.h !== u.height + _ * 2 || this.currentBBox.x !== u.x - _ || this.currentBBox.y !== u.y - _) {
                        this.currentBBox.w = u.width + _ * 2, this.currentBBox.h = u.height + _ * 2, this.currentBBox.x = u.x - _, this.currentBBox.y = u.y - _, this.svgElement.setAttribute("viewBox", this.currentBBox.x + " " + this.currentBBox.y + " " + this.currentBBox.w + " " + this.currentBBox.h), t = this.svgElement.style;
                        var p = "translate(" + this.currentBBox.x + "px," + this.currentBBox.y + "px)";
                        t.transform = p, t.webkitTransform = p
                    }
                }
            }
        };

        function HCameraElement(t, e, r) {
            this.initFrame(), this.initBaseData(t, e, r), this.initHierarchy();
            var i = PropertyFactory.getProp;
            if (this.pe = i(this, t.pe, 0, 0, this), t.ks.p.s ? (this.px = i(this, t.ks.p.x, 1, 0, this), this.py = i(this, t.ks.p.y, 1, 0, this), this.pz = i(this, t.ks.p.z, 1, 0, this)) : this.p = i(this, t.ks.p, 1, 0, this), t.ks.a && (this.a = i(this, t.ks.a, 1, 0, this)), t.ks.or.k.length && t.ks.or.k[0].to) {
                var s, n = t.ks.or.k.length;
                for (s = 0; s < n; s += 1) t.ks.or.k[s].to = null, t.ks.or.k[s].ti = null
            }
            this.or = i(this, t.ks.or, 1, degToRads, this), this.or.sh = !0, this.rx = i(this, t.ks.rx, 0, degToRads, this), this.ry = i(this, t.ks.ry, 0, degToRads, this), this.rz = i(this, t.ks.rz, 0, degToRads, this), this.mat = new Matrix, this._prevMat = new Matrix, this._isFirstFrame = !0, this.finalTransform = {
                mProp: this
            }
        }
        extendPrototype([BaseElement, FrameElement, HierarchyElement], HCameraElement), HCameraElement.prototype.setup = function() {
            var t, e = this.comp.threeDElements.length,
                r, i, s;
            for (t = 0; t < e; t += 1)
                if (r = this.comp.threeDElements[t], r.type === "3d") {
                    i = r.perspectiveElem.style, s = r.container.style;
                    var n = this.pe.v + "px",
                        a = "0px 0px 0px",
                        h = "matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)";
                    i.perspective = n, i.webkitPerspective = n, s.transformOrigin = a, s.mozTransformOrigin = a, s.webkitTransformOrigin = a, i.transform = h, i.webkitTransform = h
                }
        }, HCameraElement.prototype.createElements = function() {}, HCameraElement.prototype.hide = function() {}, HCameraElement.prototype.renderFrame = function() {
            var t = this._isFirstFrame,
                e, r;
            if (this.hierarchy)
                for (r = this.hierarchy.length, e = 0; e < r; e += 1) t = this.hierarchy[e].finalTransform.mProp._mdf || t;
            if (t || this.pe._mdf || this.p && this.p._mdf || this.px && (this.px._mdf || this.py._mdf || this.pz._mdf) || this.rx._mdf || this.ry._mdf || this.rz._mdf || this.or._mdf || this.a && this.a._mdf) {
                if (this.mat.reset(), this.hierarchy)
                    for (r = this.hierarchy.length - 1, e = r; e >= 0; e -= 1) {
                        var i = this.hierarchy[e].finalTransform.mProp;
                        this.mat.translate(-i.p.v[0], -i.p.v[1], i.p.v[2]), this.mat.rotateX(-i.or.v[0]).rotateY(-i.or.v[1]).rotateZ(i.or.v[2]), this.mat.rotateX(-i.rx.v).rotateY(-i.ry.v).rotateZ(i.rz.v), this.mat.scale(1 / i.s.v[0], 1 / i.s.v[1], 1 / i.s.v[2]), this.mat.translate(i.a.v[0], i.a.v[1], i.a.v[2])
                    }
                if (this.p ? this.mat.translate(-this.p.v[0], -this.p.v[1], this.p.v[2]) : this.mat.translate(-this.px.v, -this.py.v, this.pz.v), this.a) {
                    var s;
                    this.p ? s = [this.p.v[0] - this.a.v[0], this.p.v[1] - this.a.v[1], this.p.v[2] - this.a.v[2]] : s = [this.px.v - this.a.v[0], this.py.v - this.a.v[1], this.pz.v - this.a.v[2]];
                    var n = Math.sqrt(Math.pow(s[0], 2) + Math.pow(s[1], 2) + Math.pow(s[2], 2)),
                        a = [s[0] / n, s[1] / n, s[2] / n],
                        h = Math.sqrt(a[2] * a[2] + a[0] * a[0]),
                        o = Math.atan2(a[1], h),
                        l = Math.atan2(a[0], -a[2]);
                    this.mat.rotateY(l).rotateX(-o)
                }
                this.mat.rotateX(-this.rx.v).rotateY(-this.ry.v).rotateZ(this.rz.v), this.mat.rotateX(-this.or.v[0]).rotateY(-this.or.v[1]).rotateZ(this.or.v[2]), this.mat.translate(this.globalData.compSize.w / 2, this.globalData.compSize.h / 2, 0), this.mat.translate(0, 0, this.pe.v);
                var u = !this._prevMat.equals(this.mat);
                if ((u || this.pe._mdf) && this.comp.threeDElements) {
                    r = this.comp.threeDElements.length;
                    var _, p, b;
                    for (e = 0; e < r; e += 1)
                        if (_ = this.comp.threeDElements[e], _.type === "3d") {
                            if (u) {
                                var y = this.mat.toCSS();
                                b = _.container.style, b.transform = y, b.webkitTransform = y
                            }
                            this.pe._mdf && (p = _.perspectiveElem.style, p.perspective = this.pe.v + "px", p.webkitPerspective = this.pe.v + "px")
                        }
                    this.mat.clone(this._prevMat)
                }
            }
            this._isFirstFrame = !1
        }, HCameraElement.prototype.prepareFrame = function(t) {
            this.prepareProperties(t, !0)
        }, HCameraElement.prototype.destroy = function() {}, HCameraElement.prototype.getBaseElement = function() {
            return null
        };

        function HImageElement(t, e, r) {
            this.assetData = e.getAssetData(t.refId), this.initElement(t, e, r)
        }
        extendPrototype([BaseElement, TransformElement, HBaseElement, HSolidElement, HierarchyElement, FrameElement, RenderableElement], HImageElement), HImageElement.prototype.createContent = function() {
            var t = this.globalData.getAssetsPath(this.assetData),
                e = new Image;
            this.data.hasMask ? (this.imageElem = createNS("image"), this.imageElem.setAttribute("width", this.assetData.w + "px"), this.imageElem.setAttribute("height", this.assetData.h + "px"), this.imageElem.setAttributeNS("http://www.w3.org/1999/xlink", "href", t), this.layerElement.appendChild(this.imageElem), this.baseElement.setAttribute("width", this.assetData.w), this.baseElement.setAttribute("height", this.assetData.h)) : this.layerElement.appendChild(e), e.crossOrigin = "anonymous", e.src = t, this.data.ln && this.baseElement.setAttribute("id", this.data.ln)
        };

        function HybridRendererBase(t, e) {
            this.animationItem = t, this.layers = null, this.renderedFrame = -1, this.renderConfig = {
                className: e && e.className || "",
                imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice",
                hideOnTransparent: !(e && e.hideOnTransparent === !1),
                filterSize: {
                    width: e && e.filterSize && e.filterSize.width || "400%",
                    height: e && e.filterSize && e.filterSize.height || "400%",
                    x: e && e.filterSize && e.filterSize.x || "-100%",
                    y: e && e.filterSize && e.filterSize.y || "-100%"
                }
            }, this.globalData = {
                _mdf: !1,
                frameNum: -1,
                renderConfig: this.renderConfig
            }, this.pendingElements = [], this.elements = [], this.threeDElements = [], this.destroyed = !1, this.camera = null, this.supports3d = !0, this.rendererType = "html"
        }
        extendPrototype([BaseRenderer], HybridRendererBase), HybridRendererBase.prototype.buildItem = SVGRenderer.prototype.buildItem, HybridRendererBase.prototype.checkPendingElements = function() {
            for (; this.pendingElements.length;) {
                var t = this.pendingElements.pop();
                t.checkParenting()
            }
        }, HybridRendererBase.prototype.appendElementInPos = function(t, e) {
            var r = t.getBaseElement();
            if (r) {
                var i = this.layers[e];
                if (!i.ddd || !this.supports3d)
                    if (this.threeDElements) this.addTo3dContainer(r, e);
                    else {
                        for (var s = 0, n, a, h; s < e;) this.elements[s] && this.elements[s] !== !0 && this.elements[s].getBaseElement && (a = this.elements[s], h = this.layers[s].ddd ? this.getThreeDContainerByPos(s) : a.getBaseElement(), n = h || n), s += 1;
                        n ? (!i.ddd || !this.supports3d) && this.layerElement.insertBefore(r, n) : (!i.ddd || !this.supports3d) && this.layerElement.appendChild(r)
                    }
                else this.addTo3dContainer(r, e)
            }
        }, HybridRendererBase.prototype.createShape = function(t) {
            return this.supports3d ? new HShapeElement(t, this.globalData, this) : new SVGShapeElement(t, this.globalData, this)
        }, HybridRendererBase.prototype.createText = function(t) {
            return this.supports3d ? new HTextElement(t, this.globalData, this) : new SVGTextLottieElement(t, this.globalData, this)
        }, HybridRendererBase.prototype.createCamera = function(t) {
            return this.camera = new HCameraElement(t, this.globalData, this), this.camera
        }, HybridRendererBase.prototype.createImage = function(t) {
            return this.supports3d ? new HImageElement(t, this.globalData, this) : new IImageElement(t, this.globalData, this)
        }, HybridRendererBase.prototype.createSolid = function(t) {
            return this.supports3d ? new HSolidElement(t, this.globalData, this) : new ISolidElement(t, this.globalData, this)
        }, HybridRendererBase.prototype.createNull = SVGRenderer.prototype.createNull, HybridRendererBase.prototype.getThreeDContainerByPos = function(t) {
            for (var e = 0, r = this.threeDElements.length; e < r;) {
                if (this.threeDElements[e].startPos <= t && this.threeDElements[e].endPos >= t) return this.threeDElements[e].perspectiveElem;
                e += 1
            }
            return null
        }, HybridRendererBase.prototype.createThreeDContainer = function(t, e) {
            var r = createTag("div"),
                i, s;
            styleDiv(r);
            var n = createTag("div");
            if (styleDiv(n), e === "3d") {
                i = r.style, i.width = this.globalData.compSize.w + "px", i.height = this.globalData.compSize.h + "px";
                var a = "50% 50%";
                i.webkitTransformOrigin = a, i.mozTransformOrigin = a, i.transformOrigin = a, s = n.style;
                var h = "matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)";
                s.transform = h, s.webkitTransform = h
            }
            r.appendChild(n);
            var o = {
                container: n,
                perspectiveElem: r,
                startPos: t,
                endPos: t,
                type: e
            };
            return this.threeDElements.push(o), o
        }, HybridRendererBase.prototype.build3dContainers = function() {
            var t, e = this.layers.length,
                r, i = "";
            for (t = 0; t < e; t += 1) this.layers[t].ddd && this.layers[t].ty !== 3 ? (i !== "3d" && (i = "3d", r = this.createThreeDContainer(t, "3d")), r.endPos = Math.max(r.endPos, t)) : (i !== "2d" && (i = "2d", r = this.createThreeDContainer(t, "2d")), r.endPos = Math.max(r.endPos, t));
            for (e = this.threeDElements.length, t = e - 1; t >= 0; t -= 1) this.resizerElem.appendChild(this.threeDElements[t].perspectiveElem)
        }, HybridRendererBase.prototype.addTo3dContainer = function(t, e) {
            for (var r = 0, i = this.threeDElements.length; r < i;) {
                if (e <= this.threeDElements[r].endPos) {
                    for (var s = this.threeDElements[r].startPos, n; s < e;) this.elements[s] && this.elements[s].getBaseElement && (n = this.elements[s].getBaseElement()), s += 1;
                    n ? this.threeDElements[r].container.insertBefore(t, n) : this.threeDElements[r].container.appendChild(t);
                    break
                }
                r += 1
            }
        }, HybridRendererBase.prototype.configAnimation = function(t) {
            var e = createTag("div"),
                r = this.animationItem.wrapper,
                i = e.style;
            i.width = t.w + "px", i.height = t.h + "px", this.resizerElem = e, styleDiv(e), i.transformStyle = "flat", i.mozTransformStyle = "flat", i.webkitTransformStyle = "flat", this.renderConfig.className && e.setAttribute("class", this.renderConfig.className), r.appendChild(e), i.overflow = "hidden";
            var s = createNS("svg");
            s.setAttribute("width", "1"), s.setAttribute("height", "1"), styleDiv(s), this.resizerElem.appendChild(s);
            var n = createNS("defs");
            s.appendChild(n), this.data = t, this.setupGlobalData(t, s), this.globalData.defs = n, this.layers = t.layers, this.layerElement = this.resizerElem, this.build3dContainers(), this.updateContainerSize()
        }, HybridRendererBase.prototype.destroy = function() {
            this.animationItem.wrapper && (this.animationItem.wrapper.innerText = ""), this.animationItem.container = null, this.globalData.defs = null;
            var t, e = this.layers ? this.layers.length : 0;
            for (t = 0; t < e; t += 1) this.elements[t] && this.elements[t].destroy && this.elements[t].destroy();
            this.elements.length = 0, this.destroyed = !0, this.animationItem = null
        }, HybridRendererBase.prototype.updateContainerSize = function() {
            var t = this.animationItem.wrapper.offsetWidth,
                e = this.animationItem.wrapper.offsetHeight,
                r = t / e,
                i = this.globalData.compSize.w / this.globalData.compSize.h,
                s, n, a, h;
            i > r ? (s = t / this.globalData.compSize.w, n = t / this.globalData.compSize.w, a = 0, h = (e - this.globalData.compSize.h * (t / this.globalData.compSize.w)) / 2) : (s = e / this.globalData.compSize.h, n = e / this.globalData.compSize.h, a = (t - this.globalData.compSize.w * (e / this.globalData.compSize.h)) / 2, h = 0);
            var o = this.resizerElem.style;
            o.webkitTransform = "matrix3d(" + s + ",0,0,0,0," + n + ",0,0,0,0,1,0," + a + "," + h + ",0,1)", o.transform = o.webkitTransform
        }, HybridRendererBase.prototype.renderFrame = SVGRenderer.prototype.renderFrame, HybridRendererBase.prototype.hide = function() {
            this.resizerElem.style.display = "none"
        }, HybridRendererBase.prototype.show = function() {
            this.resizerElem.style.display = "block"
        }, HybridRendererBase.prototype.initItems = function() {
            if (this.buildAllItems(), this.camera) this.camera.setup();
            else {
                var t = this.globalData.compSize.w,
                    e = this.globalData.compSize.h,
                    r, i = this.threeDElements.length;
                for (r = 0; r < i; r += 1) {
                    var s = this.threeDElements[r].perspectiveElem.style;
                    s.webkitPerspective = Math.sqrt(Math.pow(t, 2) + Math.pow(e, 2)) + "px", s.perspective = s.webkitPerspective
                }
            }
        }, HybridRendererBase.prototype.searchExtraCompositions = function(t) {
            var e, r = t.length,
                i = createTag("div");
            for (e = 0; e < r; e += 1)
                if (t[e].xt) {
                    var s = this.createComp(t[e], i, this.globalData.comp, null);
                    s.initExpressions(), this.globalData.projectInterface.registerComposition(s)
                }
        };

        function HCompElement(t, e, r) {
            this.layers = t.layers, this.supports3d = !t.hasMask, this.completeLayers = !1, this.pendingElements = [], this.elements = this.layers ? createSizedArray(this.layers.length) : [], this.initElement(t, e, r), this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : {
                _placeholder: !0
            }
        }
        extendPrototype([HybridRendererBase, ICompElement, HBaseElement], HCompElement), HCompElement.prototype._createBaseContainerElements = HCompElement.prototype.createContainerElements, HCompElement.prototype.createContainerElements = function() {
            this._createBaseContainerElements(), this.data.hasMask ? (this.svgElement.setAttribute("width", this.data.w), this.svgElement.setAttribute("height", this.data.h), this.transformedElement = this.baseElement) : this.transformedElement = this.layerElement
        }, HCompElement.prototype.addTo3dContainer = function(t, e) {
            for (var r = 0, i; r < e;) this.elements[r] && this.elements[r].getBaseElement && (i = this.elements[r].getBaseElement()), r += 1;
            i ? this.layerElement.insertBefore(t, i) : this.layerElement.appendChild(t)
        }, HCompElement.prototype.createComp = function(t) {
            return this.supports3d ? new HCompElement(t, this.globalData, this) : new SVGCompElement(t, this.globalData, this)
        };

        function HybridRenderer(t, e) {
            this.animationItem = t, this.layers = null, this.renderedFrame = -1, this.renderConfig = {
                className: e && e.className || "",
                imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice",
                hideOnTransparent: !(e && e.hideOnTransparent === !1),
                filterSize: {
                    width: e && e.filterSize && e.filterSize.width || "400%",
                    height: e && e.filterSize && e.filterSize.height || "400%",
                    x: e && e.filterSize && e.filterSize.x || "-100%",
                    y: e && e.filterSize && e.filterSize.y || "-100%"
                },
                runExpressions: !e || e.runExpressions === void 0 || e.runExpressions
            }, this.globalData = {
                _mdf: !1,
                frameNum: -1,
                renderConfig: this.renderConfig
            }, this.pendingElements = [], this.elements = [], this.threeDElements = [], this.destroyed = !1, this.camera = null, this.supports3d = !0, this.rendererType = "html"
        }
        extendPrototype([HybridRendererBase], HybridRenderer), HybridRenderer.prototype.createComp = function(t) {
            return this.supports3d ? new HCompElement(t, this.globalData, this) : new SVGCompElement(t, this.globalData, this)
        };
        var CompExpressionInterface = function() {
            return function(t) {
                function e(r) {
                    for (var i = 0, s = t.layers.length; i < s;) {
                        if (t.layers[i].nm === r || t.layers[i].ind === r) return t.elements[i].layerInterface;
                        i += 1
                    }
                    return null
                }
                return Object.defineProperty(e, "_name", {
                    value: t.data.nm
                }), e.layer = e, e.pixelAspect = 1, e.height = t.data.h || t.globalData.compSize.h, e.width = t.data.w || t.globalData.compSize.w, e.pixelAspect = 1, e.frameDuration = 1 / t.globalData.frameRate, e.displayStartTime = 0, e.numLayers = t.layers.length, e
            }
        }();

        function _typeof$2(t) {
            "@babel/helpers - typeof";
            return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? _typeof$2 = function(r) {
                return typeof r
            } : _typeof$2 = function(r) {
                return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r
            }, _typeof$2(t)
        }

        function seedRandom(t, e) {
            var r = this,
                i = 256,
                s = 6,
                n = 52,
                a = "random",
                h = e.pow(i, s),
                o = e.pow(2, n),
                l = o * 2,
                u = i - 1,
                _;

            function p(f, v, P) {
                var C = [];
                v = v === !0 ? {
                    entropy: !0
                } : v || {};
                var A = E(d(v.entropy ? [f, m(t)] : f === null ? c() : f, 3), C),
                    M = new b(C),
                    I = function() {
                        for (var R = M.g(s), L = h, O = 0; R < o;) R = (R + O) * i, L *= i, O = M.g(1);
                        for (; R >= l;) R /= 2, L /= 2, O >>>= 1;
                        return (R + O) / L
                    };
                return I.int32 = function() {
                    return M.g(4) | 0
                }, I.quick = function() {
                    return M.g(4) / 4294967296
                }, I.double = I, E(m(M.S), t), (v.pass || P || function(V, R, L, O) {
                    return O && (O.S && y(O, M), V.state = function() {
                        return y(M, {})
                    }), L ? (e[a] = V, R) : V
                })(I, A, "global" in v ? v.global : this == e, v.state)
            }
            e["seed" + a] = p;

            function b(f) {
                var v, P = f.length,
                    C = this,
                    A = 0,
                    M = C.i = C.j = 0,
                    I = C.S = [];
                for (P || (f = [P++]); A < i;) I[A] = A++;
                for (A = 0; A < i; A++) I[A] = I[M = u & M + f[A % P] + (v = I[A])], I[M] = v;
                C.g = function(V) {
                    for (var R, L = 0, O = C.i, B = C.j, w = C.S; V--;) R = w[O = u & O + 1], L = L * i + w[u & (w[O] = w[B = u & B + R]) + (w[B] = R)];
                    return C.i = O, C.j = B, L
                }
            }

            function y(f, v) {
                return v.i = f.i, v.j = f.j, v.S = f.S.slice(), v
            }

            function d(f, v) {
                var P = [],
                    C = _typeof$2(f),
                    A;
                if (v && C == "object")
                    for (A in f) try {
                        P.push(d(f[A], v - 1))
                    } catch {}
                return P.length ? P : C == "string" ? f : f + "\0"
            }

            function E(f, v) {
                for (var P = f + "", C, A = 0; A < P.length;) v[u & A] = u & (C ^= v[u & A] * 19) + P.charCodeAt(A++);
                return m(v)
            }

            function c() {
                try {
                    var f = new Uint8Array(i);
                    return (r.crypto || r.msCrypto).getRandomValues(f), m(f)
                } catch {
                    var v = r.navigator,
                        P = v && v.plugins;
                    return [+new Date, r, P, r.screen, m(t)]
                }
            }

            function m(f) {
                return String.fromCharCode.apply(0, f)
            }
            E(e.random(), t)
        }

        function initialize$2(t) {
            seedRandom([], t)
        }
        var propTypes = {
            SHAPE: "shape"
        };

        function _typeof$1(t) {
            "@babel/helpers - typeof";
            return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? _typeof$1 = function(r) {
                return typeof r
            } : _typeof$1 = function(r) {
                return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r
            }, _typeof$1(t)
        }
        var ExpressionManager = function() {
                var ob = {},
                    Math = BMMath,
                    window = null,
                    document = null,
                    XMLHttpRequest = null,
                    fetch = null,
                    frames = null,
                    _lottieGlobal = {};
                initialize$2(BMMath);

                function resetFrame() {
                    _lottieGlobal = {}
                }

                function $bm_isInstanceOfArray(t) {
                    return t.constructor === Array || t.constructor === Float32Array
                }

                function isNumerable(t, e) {
                    return t === "number" || e instanceof Number || t === "boolean" || t === "string"
                }

                function $bm_neg(t) {
                    var e = _typeof$1(t);
                    if (e === "number" || t instanceof Number || e === "boolean") return -t;
                    if ($bm_isInstanceOfArray(t)) {
                        var r, i = t.length,
                            s = [];
                        for (r = 0; r < i; r += 1) s[r] = -t[r];
                        return s
                    }
                    return t.propType ? t.v : -t
                }
                var easeInBez = BezierFactory.getBezierEasing(.333, 0, .833, .833, "easeIn").get,
                    easeOutBez = BezierFactory.getBezierEasing(.167, .167, .667, 1, "easeOut").get,
                    easeInOutBez = BezierFactory.getBezierEasing(.33, 0, .667, 1, "easeInOut").get;

                function sum(t, e) {
                    var r = _typeof$1(t),
                        i = _typeof$1(e);
                    if (isNumerable(r, t) && isNumerable(i, e) || r === "string" || i === "string") return t + e;
                    if ($bm_isInstanceOfArray(t) && isNumerable(i, e)) return t = t.slice(0), t[0] += e, t;
                    if (isNumerable(r, t) && $bm_isInstanceOfArray(e)) return e = e.slice(0), e[0] = t + e[0], e;
                    if ($bm_isInstanceOfArray(t) && $bm_isInstanceOfArray(e)) {
                        for (var s = 0, n = t.length, a = e.length, h = []; s < n || s < a;)(typeof t[s] == "number" || t[s] instanceof Number) && (typeof e[s] == "number" || e[s] instanceof Number) ? h[s] = t[s] + e[s] : h[s] = e[s] === void 0 ? t[s] : t[s] || e[s], s += 1;
                        return h
                    }
                    return 0
                }
                var add = sum;

                function sub(t, e) {
                    var r = _typeof$1(t),
                        i = _typeof$1(e);
                    if (isNumerable(r, t) && isNumerable(i, e)) return r === "string" && (t = parseInt(t, 10)), i === "string" && (e = parseInt(e, 10)), t - e;
                    if ($bm_isInstanceOfArray(t) && isNumerable(i, e)) return t = t.slice(0), t[0] -= e, t;
                    if (isNumerable(r, t) && $bm_isInstanceOfArray(e)) return e = e.slice(0), e[0] = t - e[0], e;
                    if ($bm_isInstanceOfArray(t) && $bm_isInstanceOfArray(e)) {
                        for (var s = 0, n = t.length, a = e.length, h = []; s < n || s < a;)(typeof t[s] == "number" || t[s] instanceof Number) && (typeof e[s] == "number" || e[s] instanceof Number) ? h[s] = t[s] - e[s] : h[s] = e[s] === void 0 ? t[s] : t[s] || e[s], s += 1;
                        return h
                    }
                    return 0
                }

                function mul(t, e) {
                    var r = _typeof$1(t),
                        i = _typeof$1(e),
                        s;
                    if (isNumerable(r, t) && isNumerable(i, e)) return t * e;
                    var n, a;
                    if ($bm_isInstanceOfArray(t) && isNumerable(i, e)) {
                        for (a = t.length, s = createTypedArray("float32", a), n = 0; n < a; n += 1) s[n] = t[n] * e;
                        return s
                    }
                    if (isNumerable(r, t) && $bm_isInstanceOfArray(e)) {
                        for (a = e.length, s = createTypedArray("float32", a), n = 0; n < a; n += 1) s[n] = t * e[n];
                        return s
                    }
                    return 0
                }

                function div(t, e) {
                    var r = _typeof$1(t),
                        i = _typeof$1(e),
                        s;
                    if (isNumerable(r, t) && isNumerable(i, e)) return t / e;
                    var n, a;
                    if ($bm_isInstanceOfArray(t) && isNumerable(i, e)) {
                        for (a = t.length, s = createTypedArray("float32", a), n = 0; n < a; n += 1) s[n] = t[n] / e;
                        return s
                    }
                    if (isNumerable(r, t) && $bm_isInstanceOfArray(e)) {
                        for (a = e.length, s = createTypedArray("float32", a), n = 0; n < a; n += 1) s[n] = t / e[n];
                        return s
                    }
                    return 0
                }

                function mod(t, e) {
                    return typeof t == "string" && (t = parseInt(t, 10)), typeof e == "string" && (e = parseInt(e, 10)), t % e
                }
                var $bm_sum = sum,
                    $bm_sub = sub,
                    $bm_mul = mul,
                    $bm_div = div,
                    $bm_mod = mod;

                function clamp(t, e, r) {
                    if (e > r) {
                        var i = r;
                        r = e, e = i
                    }
                    return Math.min(Math.max(t, e), r)
                }

                function radiansToDegrees(t) {
                    return t / degToRads
                }
                var radians_to_degrees = radiansToDegrees;

                function degreesToRadians(t) {
                    return t * degToRads
                }
                var degrees_to_radians = radiansToDegrees,
                    helperLengthArray = [0, 0, 0, 0, 0, 0];

                function length(t, e) {
                    if (typeof t == "number" || t instanceof Number) return e = e || 0, Math.abs(t - e);
                    e || (e = helperLengthArray);
                    var r, i = Math.min(t.length, e.length),
                        s = 0;
                    for (r = 0; r < i; r += 1) s += Math.pow(e[r] - t[r], 2);
                    return Math.sqrt(s)
                }

                function normalize(t) {
                    return div(t, length(t))
                }

                function rgbToHsl(t) {
                    var e = t[0],
                        r = t[1],
                        i = t[2],
                        s = Math.max(e, r, i),
                        n = Math.min(e, r, i),
                        a, h, o = (s + n) / 2;
                    if (s === n) a = 0, h = 0;
                    else {
                        var l = s - n;
                        switch (h = o > .5 ? l / (2 - s - n) : l / (s + n), s) {
                            case e:
                                a = (r - i) / l + (r < i ? 6 : 0);
                                break;
                            case r:
                                a = (i - e) / l + 2;
                                break;
                            case i:
                                a = (e - r) / l + 4;
                                break
                        }
                        a /= 6
                    }
                    return [a, h, o, t[3]]
                }

                function hue2rgb(t, e, r) {
                    return r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? t + (e - t) * 6 * r : r < 1 / 2 ? e : r < 2 / 3 ? t + (e - t) * (2 / 3 - r) * 6 : t
                }

                function hslToRgb(t) {
                    var e = t[0],
                        r = t[1],
                        i = t[2],
                        s, n, a;
                    if (r === 0) s = i, a = i, n = i;
                    else {
                        var h = i < .5 ? i * (1 + r) : i + r - i * r,
                            o = 2 * i - h;
                        s = hue2rgb(o, h, e + 1 / 3), n = hue2rgb(o, h, e), a = hue2rgb(o, h, e - 1 / 3)
                    }
                    return [s, n, a, t[3]]
                }

                function linear(t, e, r, i, s) {
                    if ((i === void 0 || s === void 0) && (i = e, s = r, e = 0, r = 1), r < e) {
                        var n = r;
                        r = e, e = n
                    }
                    if (t <= e) return i;
                    if (t >= r) return s;
                    var a = r === e ? 0 : (t - e) / (r - e);
                    if (!i.length) return i + (s - i) * a;
                    var h, o = i.length,
                        l = createTypedArray("float32", o);
                    for (h = 0; h < o; h += 1) l[h] = i[h] + (s[h] - i[h]) * a;
                    return l
                }

                function random(t, e) {
                    if (e === void 0 && (t === void 0 ? (t = 0, e = 1) : (e = t, t = void 0)), e.length) {
                        var r, i = e.length;
                        t || (t = createTypedArray("float32", i));
                        var s = createTypedArray("float32", i),
                            n = BMMath.random();
                        for (r = 0; r < i; r += 1) s[r] = t[r] + n * (e[r] - t[r]);
                        return s
                    }
                    t === void 0 && (t = 0);
                    var a = BMMath.random();
                    return t + a * (e - t)
                }

                function createPath(t, e, r, i) {
                    var s, n = t.length,
                        a = shapePool.newElement();
                    a.setPathData(!!i, n);
                    var h = [0, 0],
                        o, l;
                    for (s = 0; s < n; s += 1) o = e && e[s] ? e[s] : h, l = r && r[s] ? r[s] : h, a.setTripleAt(t[s][0], t[s][1], l[0] + t[s][0], l[1] + t[s][1], o[0] + t[s][0], o[1] + t[s][1], s, !0);
                    return a
                }

                function initiateExpression(elem, data, property) {
                    function noOp(t) {
                        return t
                    }
                    if (!elem.globalData.renderConfig.runExpressions) return noOp;
                    var val = data.x,
                        needsVelocity = /velocity(?![\w\d])/.test(val),
                        _needsRandom = val.indexOf("random") !== -1,
                        elemType = elem.data.ty,
                        transform, $bm_transform, content, effect, thisProperty = property;
                    thisProperty.valueAtTime = thisProperty.getValueAtTime, Object.defineProperty(thisProperty, "value", {
                        get: function() {
                            return thisProperty.v
                        }
                    }), elem.comp.frameDuration = 1 / elem.comp.globalData.frameRate, elem.comp.displayStartTime = 0;
                    var inPoint = elem.data.ip / elem.comp.globalData.frameRate,
                        outPoint = elem.data.op / elem.comp.globalData.frameRate,
                        width = elem.data.sw ? elem.data.sw : 0,
                        height = elem.data.sh ? elem.data.sh : 0,
                        name = elem.data.nm,
                        loopIn, loop_in, loopOut, loop_out, smooth, toWorld, fromWorld, fromComp, toComp, fromCompToSurface, position, rotation, anchorPoint, scale, thisLayer, thisComp, mask, valueAtTime, velocityAtTime, scoped_bm_rt, expression_function = eval("[function _expression_function(){" + val + ";scoped_bm_rt=$bm_rt}]")[0],
                        numKeys = property.kf ? data.k.length : 0,
                        active = !this.data || this.data.hd !== !0,
                        wiggle = (function t(e, r) {
                            var i, s, n = this.pv.length ? this.pv.length : 1,
                                a = createTypedArray("float32", n);
                            e = 5;
                            var h = Math.floor(time * e);
                            for (i = 0, s = 0; i < h;) {
                                for (s = 0; s < n; s += 1) a[s] += -r + r * 2 * BMMath.random();
                                i += 1
                            }
                            var o = time * e,
                                l = o - Math.floor(o),
                                u = createTypedArray("float32", n);
                            if (n > 1) {
                                for (s = 0; s < n; s += 1) u[s] = this.pv[s] + a[s] + (-r + r * 2 * BMMath.random()) * l;
                                return u
                            }
                            return this.pv + a[0] + (-r + r * 2 * BMMath.random()) * l
                        }).bind(this);
                    thisProperty.loopIn && (loopIn = thisProperty.loopIn.bind(thisProperty), loop_in = loopIn), thisProperty.loopOut && (loopOut = thisProperty.loopOut.bind(thisProperty), loop_out = loopOut), thisProperty.smooth && (smooth = thisProperty.smooth.bind(thisProperty));

                    function loopInDuration(t, e) {
                        return loopIn(t, e, !0)
                    }

                    function loopOutDuration(t, e) {
                        return loopOut(t, e, !0)
                    }
                    this.getValueAtTime && (valueAtTime = this.getValueAtTime.bind(this)), this.getVelocityAtTime && (velocityAtTime = this.getVelocityAtTime.bind(this));
                    var comp = elem.comp.globalData.projectInterface.bind(elem.comp.globalData.projectInterface);

                    function lookAt(t, e) {
                        var r = [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
                            i = Math.atan2(r[0], Math.sqrt(r[1] * r[1] + r[2] * r[2])) / degToRads,
                            s = -Math.atan2(r[1], r[2]) / degToRads;
                        return [s, i, 0]
                    }

                    function easeOut(t, e, r, i, s) {
                        return applyEase(easeOutBez, t, e, r, i, s)
                    }

                    function easeIn(t, e, r, i, s) {
                        return applyEase(easeInBez, t, e, r, i, s)
                    }

                    function ease(t, e, r, i, s) {
                        return applyEase(easeInOutBez, t, e, r, i, s)
                    }

                    function applyEase(t, e, r, i, s, n) {
                        s === void 0 ? (s = r, n = i) : e = (e - r) / (i - r), e > 1 ? e = 1 : e < 0 && (e = 0);
                        var a = t(e);
                        if ($bm_isInstanceOfArray(s)) {
                            var h, o = s.length,
                                l = createTypedArray("float32", o);
                            for (h = 0; h < o; h += 1) l[h] = (n[h] - s[h]) * a + s[h];
                            return l
                        }
                        return (n - s) * a + s
                    }

                    function nearestKey(t) {
                        var e, r = data.k.length,
                            i, s;
                        if (!data.k.length || typeof data.k[0] == "number") i = 0, s = 0;
                        else if (i = -1, t *= elem.comp.globalData.frameRate, t < data.k[0].t) i = 1, s = data.k[0].t;
                        else {
                            for (e = 0; e < r - 1; e += 1)
                                if (t === data.k[e].t) {
                                    i = e + 1, s = data.k[e].t;
                                    break
                                } else if (t > data.k[e].t && t < data.k[e + 1].t) {
                                t - data.k[e].t > data.k[e + 1].t - t ? (i = e + 2, s = data.k[e + 1].t) : (i = e + 1, s = data.k[e].t);
                                break
                            }
                            i === -1 && (i = e + 1, s = data.k[e].t)
                        }
                        var n = {};
                        return n.index = i, n.time = s / elem.comp.globalData.frameRate, n
                    }

                    function key(t) {
                        var e, r, i;
                        if (!data.k.length || typeof data.k[0] == "number") throw new Error("The property has no keyframe at index " + t);
                        t -= 1, e = {
                            time: data.k[t].t / elem.comp.globalData.frameRate,
                            value: []
                        };
                        var s = Object.prototype.hasOwnProperty.call(data.k[t], "s") ? data.k[t].s : data.k[t - 1].e;
                        for (i = s.length, r = 0; r < i; r += 1) e[r] = s[r], e.value[r] = s[r];
                        return e
                    }

                    function framesToTime(t, e) {
                        return e || (e = elem.comp.globalData.frameRate), t / e
                    }

                    function timeToFrames(t, e) {
                        return !t && t !== 0 && (t = time), e || (e = elem.comp.globalData.frameRate), t * e
                    }

                    function seedRandom(t) {
                        BMMath.seedrandom(randSeed + t)
                    }

                    function sourceRectAtTime() {
                        return elem.sourceRectAtTime()
                    }

                    function substring(t, e) {
                        return typeof value == "string" ? e === void 0 ? value.substring(t) : value.substring(t, e) : ""
                    }

                    function substr(t, e) {
                        return typeof value == "string" ? e === void 0 ? value.substr(t) : value.substr(t, e) : ""
                    }

                    function posterizeTime(t) {
                        time = t === 0 ? 0 : Math.floor(time * t) / t, value = valueAtTime(time)
                    }
                    var time, velocity, value, text, textIndex, textTotal, selectorValue, index = elem.data.ind,
                        hasParent = !!(elem.hierarchy && elem.hierarchy.length),
                        parent, randSeed = Math.floor(Math.random() * 1e6),
                        globalData = elem.globalData;

                    function executeExpression(t) {
                        return value = t, this.frameExpressionId === elem.globalData.frameId && this.propType !== "textSelector" ? value : (this.propType === "textSelector" && (textIndex = this.textIndex, textTotal = this.textTotal, selectorValue = this.selectorValue), thisLayer || (text = elem.layerInterface.text, thisLayer = elem.layerInterface, thisComp = elem.comp.compInterface, toWorld = thisLayer.toWorld.bind(thisLayer), fromWorld = thisLayer.fromWorld.bind(thisLayer), fromComp = thisLayer.fromComp.bind(thisLayer), toComp = thisLayer.toComp.bind(thisLayer), mask = thisLayer.mask ? thisLayer.mask.bind(thisLayer) : null, fromCompToSurface = fromComp), transform || (transform = elem.layerInterface("ADBE Transform Group"), $bm_transform = transform, transform && (anchorPoint = transform.anchorPoint)), elemType === 4 && !content && (content = thisLayer("ADBE Root Vectors Group")), effect || (effect = thisLayer(4)), hasParent = !!(elem.hierarchy && elem.hierarchy.length), hasParent && !parent && (parent = elem.hierarchy[0].layerInterface), time = this.comp.renderedFrame / this.comp.globalData.frameRate, _needsRandom && seedRandom(randSeed + time), needsVelocity && (velocity = velocityAtTime(time)), expression_function(), this.frameExpressionId = elem.globalData.frameId, scoped_bm_rt = scoped_bm_rt.propType === propTypes.SHAPE ? scoped_bm_rt.v : scoped_bm_rt, scoped_bm_rt)
                    }
                    return executeExpression.__preventDeadCodeRemoval = [$bm_transform, anchorPoint, time, velocity, inPoint, outPoint, width, height, name, loop_in, loop_out, smooth, toComp, fromCompToSurface, toWorld, fromWorld, mask, position, rotation, scale, thisComp, numKeys, active, wiggle, loopInDuration, loopOutDuration, comp, lookAt, easeOut, easeIn, ease, nearestKey, key, text, textIndex, textTotal, selectorValue, framesToTime, timeToFrames, sourceRectAtTime, substring, substr, posterizeTime, index, globalData], executeExpression
                }
                return ob.initiateExpression = initiateExpression, ob.__preventDeadCodeRemoval = [window, document, XMLHttpRequest, fetch, frames, $bm_neg, add, $bm_sum, $bm_sub, $bm_mul, $bm_div, $bm_mod, clamp, radians_to_degrees, degreesToRadians, degrees_to_radians, normalize, rgbToHsl, hslToRgb, linear, random, createPath, _lottieGlobal], ob.resetFrame = resetFrame, ob
            }(),
            Expressions = function() {
                var t = {};
                t.initExpressions = e, t.resetFrame = ExpressionManager.resetFrame;

                function e(r) {
                    var i = 0,
                        s = [];

                    function n() {
                        i += 1
                    }

                    function a() {
                        i -= 1, i === 0 && o()
                    }

                    function h(l) {
                        s.indexOf(l) === -1 && s.push(l)
                    }

                    function o() {
                        var l, u = s.length;
                        for (l = 0; l < u; l += 1) s[l].release();
                        s.length = 0
                    }
                    r.renderer.compInterface = CompExpressionInterface(r.renderer), r.renderer.globalData.projectInterface.registerComposition(r.renderer), r.renderer.globalData.pushExpression = n, r.renderer.globalData.popExpression = a, r.renderer.globalData.registerExpressionProperty = h
                }
                return t
            }(),
            MaskManagerInterface = function() {
                function t(r, i) {
                    this._mask = r, this._data = i
                }
                Object.defineProperty(t.prototype, "maskPath", {
                    get: function() {
                        return this._mask.prop.k && this._mask.prop.getValue(), this._mask.prop
                    }
                }), Object.defineProperty(t.prototype, "maskOpacity", {
                    get: function() {
                        return this._mask.op.k && this._mask.op.getValue(), this._mask.op.v * 100
                    }
                });
                var e = function(i) {
                    var s = createSizedArray(i.viewData.length),
                        n, a = i.viewData.length;
                    for (n = 0; n < a; n += 1) s[n] = new t(i.viewData[n], i.masksProperties[n]);
                    var h = function(l) {
                        for (n = 0; n < a;) {
                            if (i.masksProperties[n].nm === l) return s[n];
                            n += 1
                        }
                        return null
                    };
                    return h
                };
                return e
            }(),
            ExpressionPropertyInterface = function() {
                var t = {
                        pv: 0,
                        v: 0,
                        mult: 1
                    },
                    e = {
                        pv: [0, 0, 0],
                        v: [0, 0, 0],
                        mult: 1
                    };

                function r(a, h, o) {
                    Object.defineProperty(a, "velocity", {
                        get: function() {
                            return h.getVelocityAtTime(h.comp.currentFrame)
                        }
                    }), a.numKeys = h.keyframes ? h.keyframes.length : 0, a.key = function(l) {
                        if (!a.numKeys) return 0;
                        var u = "";
                        "s" in h.keyframes[l - 1] ? u = h.keyframes[l - 1].s : "e" in h.keyframes[l - 2] ? u = h.keyframes[l - 2].e : u = h.keyframes[l - 2].s;
                        var _ = o === "unidimensional" ? new Number(u) : Object.assign({}, u);
                        return _.time = h.keyframes[l - 1].t / h.elem.comp.globalData.frameRate, _.value = o === "unidimensional" ? u[0] : u, _
                    }, a.valueAtTime = h.getValueAtTime, a.speedAtTime = h.getSpeedAtTime, a.velocityAtTime = h.getVelocityAtTime, a.propertyGroup = h.propertyGroup
                }

                function i(a) {
                    (!a || !("pv" in a)) && (a = t);
                    var h = 1 / a.mult,
                        o = a.pv * h,
                        l = new Number(o);
                    return l.value = o, r(l, a, "unidimensional"),
                        function() {
                            return a.k && a.getValue(), o = a.v * h, l.value !== o && (l = new Number(o), l.value = o, r(l, a, "unidimensional")), l
                        }
                }

                function s(a) {
                    (!a || !("pv" in a)) && (a = e);
                    var h = 1 / a.mult,
                        o = a.data && a.data.l || a.pv.length,
                        l = createTypedArray("float32", o),
                        u = createTypedArray("float32", o);
                    return l.value = u, r(l, a, "multidimensional"),
                        function() {
                            a.k && a.getValue();
                            for (var _ = 0; _ < o; _ += 1) u[_] = a.v[_] * h, l[_] = u[_];
                            return l
                        }
                }

                function n() {
                    return t
                }
                return function(a) {
                    return a ? a.propType === "unidimensional" ? i(a) : s(a) : n
                }
            }(),
            TransformExpressionInterface = function() {
                return function(t) {
                    function e(a) {
                        switch (a) {
                            case "scale":
                            case "Scale":
                            case "ADBE Scale":
                            case 6:
                                return e.scale;
                            case "rotation":
                            case "Rotation":
                            case "ADBE Rotation":
                            case "ADBE Rotate Z":
                            case 10:
                                return e.rotation;
                            case "ADBE Rotate X":
                                return e.xRotation;
                            case "ADBE Rotate Y":
                                return e.yRotation;
                            case "position":
                            case "Position":
                            case "ADBE Position":
                            case 2:
                                return e.position;
                            case "ADBE Position_0":
                                return e.xPosition;
                            case "ADBE Position_1":
                                return e.yPosition;
                            case "ADBE Position_2":
                                return e.zPosition;
                            case "anchorPoint":
                            case "AnchorPoint":
                            case "Anchor Point":
                            case "ADBE AnchorPoint":
                            case 1:
                                return e.anchorPoint;
                            case "opacity":
                            case "Opacity":
                            case 11:
                                return e.opacity;
                            default:
                                return null
                        }
                    }
                    Object.defineProperty(e, "rotation", {
                        get: ExpressionPropertyInterface(t.r || t.rz)
                    }), Object.defineProperty(e, "zRotation", {
                        get: ExpressionPropertyInterface(t.rz || t.r)
                    }), Object.defineProperty(e, "xRotation", {
                        get: ExpressionPropertyInterface(t.rx)
                    }), Object.defineProperty(e, "yRotation", {
                        get: ExpressionPropertyInterface(t.ry)
                    }), Object.defineProperty(e, "scale", {
                        get: ExpressionPropertyInterface(t.s)
                    });
                    var r, i, s, n;
                    return t.p ? n = ExpressionPropertyInterface(t.p) : (r = ExpressionPropertyInterface(t.px), i = ExpressionPropertyInterface(t.py), t.pz && (s = ExpressionPropertyInterface(t.pz))), Object.defineProperty(e, "position", {
                        get: function() {
                            return t.p ? n() : [r(), i(), s ? s() : 0]
                        }
                    }), Object.defineProperty(e, "xPosition", {
                        get: ExpressionPropertyInterface(t.px)
                    }), Object.defineProperty(e, "yPosition", {
                        get: ExpressionPropertyInterface(t.py)
                    }), Object.defineProperty(e, "zPosition", {
                        get: ExpressionPropertyInterface(t.pz)
                    }), Object.defineProperty(e, "anchorPoint", {
                        get: ExpressionPropertyInterface(t.a)
                    }), Object.defineProperty(e, "opacity", {
                        get: ExpressionPropertyInterface(t.o)
                    }), Object.defineProperty(e, "skew", {
                        get: ExpressionPropertyInterface(t.sk)
                    }), Object.defineProperty(e, "skewAxis", {
                        get: ExpressionPropertyInterface(t.sa)
                    }), Object.defineProperty(e, "orientation", {
                        get: ExpressionPropertyInterface(t.or)
                    }), e
                }
            }(),
            LayerExpressionInterface = function() {
                function t(l) {
                    var u = new Matrix;
                    if (l !== void 0) {
                        var _ = this._elem.finalTransform.mProp.getValueAtTime(l);
                        _.clone(u)
                    } else {
                        var p = this._elem.finalTransform.mProp;
                        p.applyToMatrix(u)
                    }
                    return u
                }

                function e(l, u) {
                    var _ = this.getMatrix(u);
                    return _.props[12] = 0, _.props[13] = 0, _.props[14] = 0, this.applyPoint(_, l)
                }

                function r(l, u) {
                    var _ = this.getMatrix(u);
                    return this.applyPoint(_, l)
                }

                function i(l, u) {
                    var _ = this.getMatrix(u);
                    return _.props[12] = 0, _.props[13] = 0, _.props[14] = 0, this.invertPoint(_, l)
                }

                function s(l, u) {
                    var _ = this.getMatrix(u);
                    return this.invertPoint(_, l)
                }

                function n(l, u) {
                    if (this._elem.hierarchy && this._elem.hierarchy.length) {
                        var _, p = this._elem.hierarchy.length;
                        for (_ = 0; _ < p; _ += 1) this._elem.hierarchy[_].finalTransform.mProp.applyToMatrix(l)
                    }
                    return l.applyToPointArray(u[0], u[1], u[2] || 0)
                }

                function a(l, u) {
                    if (this._elem.hierarchy && this._elem.hierarchy.length) {
                        var _, p = this._elem.hierarchy.length;
                        for (_ = 0; _ < p; _ += 1) this._elem.hierarchy[_].finalTransform.mProp.applyToMatrix(l)
                    }
                    return l.inversePoint(u)
                }

                function h(l) {
                    var u = new Matrix;
                    if (u.reset(), this._elem.finalTransform.mProp.applyToMatrix(u), this._elem.hierarchy && this._elem.hierarchy.length) {
                        var _, p = this._elem.hierarchy.length;
                        for (_ = 0; _ < p; _ += 1) this._elem.hierarchy[_].finalTransform.mProp.applyToMatrix(u);
                        return u.inversePoint(l)
                    }
                    return u.inversePoint(l)
                }

                function o() {
                    return [1, 1, 1, 1]
                }
                return function(l) {
                    var u;

                    function _(d) {
                        b.mask = new MaskManagerInterface(d, l)
                    }

                    function p(d) {
                        b.effect = d
                    }

                    function b(d) {
                        switch (d) {
                            case "ADBE Root Vectors Group":
                            case "Contents":
                            case 2:
                                return b.shapeInterface;
                            case 1:
                            case 6:
                            case "Transform":
                            case "transform":
                            case "ADBE Transform Group":
                                return u;
                            case 4:
                            case "ADBE Effect Parade":
                            case "effects":
                            case "Effects":
                                return b.effect;
                            case "ADBE Text Properties":
                                return b.textInterface;
                            default:
                                return null
                        }
                    }
                    b.getMatrix = t, b.invertPoint = a, b.applyPoint = n, b.toWorld = r, b.toWorldVec = e, b.fromWorld = s, b.fromWorldVec = i, b.toComp = r, b.fromComp = h, b.sampleImage = o, b.sourceRectAtTime = l.sourceRectAtTime.bind(l), b._elem = l, u = TransformExpressionInterface(l.finalTransform.mProp);
                    var y = getDescriptor(u, "anchorPoint");
                    return Object.defineProperties(b, {
                        hasParent: {
                            get: function() {
                                return l.hierarchy.length
                            }
                        },
                        parent: {
                            get: function() {
                                return l.hierarchy[0].layerInterface
                            }
                        },
                        rotation: getDescriptor(u, "rotation"),
                        scale: getDescriptor(u, "scale"),
                        position: getDescriptor(u, "position"),
                        opacity: getDescriptor(u, "opacity"),
                        anchorPoint: y,
                        anchor_point: y,
                        transform: {
                            get: function() {
                                return u
                            }
                        },
                        active: {
                            get: function() {
                                return l.isInRange
                            }
                        }
                    }), b.startTime = l.data.st, b.index = l.data.ind, b.source = l.data.refId, b.height = l.data.ty === 0 ? l.data.h : 100, b.width = l.data.ty === 0 ? l.data.w : 100, b.inPoint = l.data.ip / l.comp.globalData.frameRate, b.outPoint = l.data.op / l.comp.globalData.frameRate, b._name = l.data.nm, b.registerMaskInterface = _, b.registerEffectsInterface = p, b
                }
            }(),
            propertyGroupFactory = function() {
                return function(t, e) {
                    return function(r) {
                        return r = r === void 0 ? 1 : r, r <= 0 ? t : e(r - 1)
                    }
                }
            }(),
            PropertyInterface = function() {
                return function(t, e) {
                    var r = {
                        _name: t
                    };

                    function i(s) {
                        return s = s === void 0 ? 1 : s, s <= 0 ? r : e(s - 1)
                    }
                    return i
                }
            }(),
            EffectsExpressionInterface = function() {
                var t = {
                    createEffectsInterface: e
                };

                function e(s, n) {
                    if (s.effectsManager) {
                        var a = [],
                            h = s.data.ef,
                            o, l = s.effectsManager.effectElements.length;
                        for (o = 0; o < l; o += 1) a.push(r(h[o], s.effectsManager.effectElements[o], n, s));
                        var u = s.data.ef || [],
                            _ = function(b) {
                                for (o = 0, l = u.length; o < l;) {
                                    if (b === u[o].nm || b === u[o].mn || b === u[o].ix) return a[o];
                                    o += 1
                                }
                                return null
                            };
                        return Object.defineProperty(_, "numProperties", {
                            get: function() {
                                return u.length
                            }
                        }), _
                    }
                    return null
                }

                function r(s, n, a, h) {
                    function o(b) {
                        for (var y = s.ef, d = 0, E = y.length; d < E;) {
                            if (b === y[d].nm || b === y[d].mn || b === y[d].ix) return y[d].ty === 5 ? u[d] : u[d]();
                            d += 1
                        }
                        throw new Error
                    }
                    var l = propertyGroupFactory(o, a),
                        u = [],
                        _, p = s.ef.length;
                    for (_ = 0; _ < p; _ += 1) s.ef[_].ty === 5 ? u.push(r(s.ef[_], n.effectElements[_], n.effectElements[_].propertyGroup, h)) : u.push(i(n.effectElements[_], s.ef[_].ty, h, l));
                    return s.mn === "ADBE Color Control" && Object.defineProperty(o, "color", {
                        get: function() {
                            return u[0]()
                        }
                    }), Object.defineProperties(o, {
                        numProperties: {
                            get: function() {
                                return s.np
                            }
                        },
                        _name: {
                            value: s.nm
                        },
                        propertyGroup: {
                            value: l
                        }
                    }), o.enabled = s.en !== 0, o.active = o.enabled, o
                }

                function i(s, n, a, h) {
                    var o = ExpressionPropertyInterface(s.p);

                    function l() {
                        return n === 10 ? a.comp.compInterface(s.p.v) : o()
                    }
                    return s.p.setGroupProperty && s.p.setGroupProperty(PropertyInterface("", h)), l
                }
                return t
            }(),
            ShapePathInterface = function() {
                return function(e, r, i) {
                    var s = r.sh;

                    function n(h) {
                        return h === "Shape" || h === "shape" || h === "Path" || h === "path" || h === "ADBE Vector Shape" || h === 2 ? n.path : null
                    }
                    var a = propertyGroupFactory(n, i);
                    return s.setGroupProperty(PropertyInterface("Path", a)), Object.defineProperties(n, {
                        path: {
                            get: function() {
                                return s.k && s.getValue(), s
                            }
                        },
                        shape: {
                            get: function() {
                                return s.k && s.getValue(), s
                            }
                        },
                        _name: {
                            value: e.nm
                        },
                        ix: {
                            value: e.ix
                        },
                        propertyIndex: {
                            value: e.ix
                        },
                        mn: {
                            value: e.mn
                        },
                        propertyGroup: {
                            value: i
                        }
                    }), n
                }
            }(),
            ShapeExpressionInterface = function() {
                function t(y, d, E) {
                    var c = [],
                        m, f = y ? y.length : 0;
                    for (m = 0; m < f; m += 1) y[m].ty === "gr" ? c.push(r(y[m], d[m], E)) : y[m].ty === "fl" ? c.push(i(y[m], d[m], E)) : y[m].ty === "st" ? c.push(a(y[m], d[m], E)) : y[m].ty === "tm" ? c.push(h(y[m], d[m], E)) : y[m].ty === "tr" || (y[m].ty === "el" ? c.push(l(y[m], d[m], E)) : y[m].ty === "sr" ? c.push(u(y[m], d[m], E)) : y[m].ty === "sh" ? c.push(ShapePathInterface(y[m], d[m], E)) : y[m].ty === "rc" ? c.push(_(y[m], d[m], E)) : y[m].ty === "rd" ? c.push(p(y[m], d[m], E)) : y[m].ty === "rp" ? c.push(b(y[m], d[m], E)) : y[m].ty === "gf" ? c.push(s(y[m], d[m], E)) : c.push(n(y[m], d[m])));
                    return c
                }

                function e(y, d, E) {
                    var c, m = function(P) {
                        for (var C = 0, A = c.length; C < A;) {
                            if (c[C]._name === P || c[C].mn === P || c[C].propertyIndex === P || c[C].ix === P || c[C].ind === P) return c[C];
                            C += 1
                        }
                        return typeof P == "number" ? c[P - 1] : null
                    };
                    m.propertyGroup = propertyGroupFactory(m, E), c = t(y.it, d.it, m.propertyGroup), m.numProperties = c.length;
                    var f = o(y.it[y.it.length - 1], d.it[d.it.length - 1], m.propertyGroup);
                    return m.transform = f, m.propertyIndex = y.cix, m._name = y.nm, m
                }

                function r(y, d, E) {
                    var c = function(P) {
                        switch (P) {
                            case "ADBE Vectors Group":
                            case "Contents":
                            case 2:
                                return c.content;
                            default:
                                return c.transform
                        }
                    };
                    c.propertyGroup = propertyGroupFactory(c, E);
                    var m = e(y, d, c.propertyGroup),
                        f = o(y.it[y.it.length - 1], d.it[d.it.length - 1], c.propertyGroup);
                    return c.content = m, c.transform = f, Object.defineProperty(c, "_name", {
                        get: function() {
                            return y.nm
                        }
                    }), c.numProperties = y.np, c.propertyIndex = y.ix, c.nm = y.nm, c.mn = y.mn, c
                }

                function i(y, d, E) {
                    function c(m) {
                        return m === "Color" || m === "color" ? c.color : m === "Opacity" || m === "opacity" ? c.opacity : null
                    }
                    return Object.defineProperties(c, {
                        color: {
                            get: ExpressionPropertyInterface(d.c)
                        },
                        opacity: {
                            get: ExpressionPropertyInterface(d.o)
                        },
                        _name: {
                            value: y.nm
                        },
                        mn: {
                            value: y.mn
                        }
                    }), d.c.setGroupProperty(PropertyInterface("Color", E)), d.o.setGroupProperty(PropertyInterface("Opacity", E)), c
                }

                function s(y, d, E) {
                    function c(m) {
                        return m === "Start Point" || m === "start point" ? c.startPoint : m === "End Point" || m === "end point" ? c.endPoint : m === "Opacity" || m === "opacity" ? c.opacity : null
                    }
                    return Object.defineProperties(c, {
                        startPoint: {
                            get: ExpressionPropertyInterface(d.s)
                        },
                        endPoint: {
                            get: ExpressionPropertyInterface(d.e)
                        },
                        opacity: {
                            get: ExpressionPropertyInterface(d.o)
                        },
                        type: {
                            get: function() {
                                return "a"
                            }
                        },
                        _name: {
                            value: y.nm
                        },
                        mn: {
                            value: y.mn
                        }
                    }), d.s.setGroupProperty(PropertyInterface("Start Point", E)), d.e.setGroupProperty(PropertyInterface("End Point", E)), d.o.setGroupProperty(PropertyInterface("Opacity", E)), c
                }

                function n() {
                    function y() {
                        return null
                    }
                    return y
                }

                function a(y, d, E) {
                    var c = propertyGroupFactory(A, E),
                        m = propertyGroupFactory(C, c);

                    function f(M) {
                        Object.defineProperty(C, y.d[M].nm, {
                            get: ExpressionPropertyInterface(d.d.dataProps[M].p)
                        })
                    }
                    var v, P = y.d ? y.d.length : 0,
                        C = {};
                    for (v = 0; v < P; v += 1) f(v), d.d.dataProps[v].p.setGroupProperty(m);

                    function A(M) {
                        return M === "Color" || M === "color" ? A.color : M === "Opacity" || M === "opacity" ? A.opacity : M === "Stroke Width" || M === "stroke width" ? A.strokeWidth : null
                    }
                    return Object.defineProperties(A, {
                        color: {
                            get: ExpressionPropertyInterface(d.c)
                        },
                        opacity: {
                            get: ExpressionPropertyInterface(d.o)
                        },
                        strokeWidth: {
                            get: ExpressionPropertyInterface(d.w)
                        },
                        dash: {
                            get: function() {
                                return C
                            }
                        },
                        _name: {
                            value: y.nm
                        },
                        mn: {
                            value: y.mn
                        }
                    }), d.c.setGroupProperty(PropertyInterface("Color", c)), d.o.setGroupProperty(PropertyInterface("Opacity", c)), d.w.setGroupProperty(PropertyInterface("Stroke Width", c)), A
                }

                function h(y, d, E) {
                    function c(f) {
                        return f === y.e.ix || f === "End" || f === "end" ? c.end : f === y.s.ix ? c.start : f === y.o.ix ? c.offset : null
                    }
                    var m = propertyGroupFactory(c, E);
                    return c.propertyIndex = y.ix, d.s.setGroupProperty(PropertyInterface("Start", m)), d.e.setGroupProperty(PropertyInterface("End", m)), d.o.setGroupProperty(PropertyInterface("Offset", m)), c.propertyIndex = y.ix, c.propertyGroup = E, Object.defineProperties(c, {
                        start: {
                            get: ExpressionPropertyInterface(d.s)
                        },
                        end: {
                            get: ExpressionPropertyInterface(d.e)
                        },
                        offset: {
                            get: ExpressionPropertyInterface(d.o)
                        },
                        _name: {
                            value: y.nm
                        }
                    }), c.mn = y.mn, c
                }

                function o(y, d, E) {
                    function c(f) {
                        return y.a.ix === f || f === "Anchor Point" ? c.anchorPoint : y.o.ix === f || f === "Opacity" ? c.opacity : y.p.ix === f || f === "Position" ? c.position : y.r.ix === f || f === "Rotation" || f === "ADBE Vector Rotation" ? c.rotation : y.s.ix === f || f === "Scale" ? c.scale : y.sk && y.sk.ix === f || f === "Skew" ? c.skew : y.sa && y.sa.ix === f || f === "Skew Axis" ? c.skewAxis : null
                    }
                    var m = propertyGroupFactory(c, E);
                    return d.transform.mProps.o.setGroupProperty(PropertyInterface("Opacity", m)), d.transform.mProps.p.setGroupProperty(PropertyInterface("Position", m)), d.transform.mProps.a.setGroupProperty(PropertyInterface("Anchor Point", m)), d.transform.mProps.s.setGroupProperty(PropertyInterface("Scale", m)), d.transform.mProps.r.setGroupProperty(PropertyInterface("Rotation", m)), d.transform.mProps.sk && (d.transform.mProps.sk.setGroupProperty(PropertyInterface("Skew", m)), d.transform.mProps.sa.setGroupProperty(PropertyInterface("Skew Angle", m))), d.transform.op.setGroupProperty(PropertyInterface("Opacity", m)), Object.defineProperties(c, {
                        opacity: {
                            get: ExpressionPropertyInterface(d.transform.mProps.o)
                        },
                        position: {
                            get: ExpressionPropertyInterface(d.transform.mProps.p)
                        },
                        anchorPoint: {
                            get: ExpressionPropertyInterface(d.transform.mProps.a)
                        },
                        scale: {
                            get: ExpressionPropertyInterface(d.transform.mProps.s)
                        },
                        rotation: {
                            get: ExpressionPropertyInterface(d.transform.mProps.r)
                        },
                        skew: {
                            get: ExpressionPropertyInterface(d.transform.mProps.sk)
                        },
                        skewAxis: {
                            get: ExpressionPropertyInterface(d.transform.mProps.sa)
                        },
                        _name: {
                            value: y.nm
                        }
                    }), c.ty = "tr", c.mn = y.mn, c.propertyGroup = E, c
                }

                function l(y, d, E) {
                    function c(v) {
                        return y.p.ix === v ? c.position : y.s.ix === v ? c.size : null
                    }
                    var m = propertyGroupFactory(c, E);
                    c.propertyIndex = y.ix;
                    var f = d.sh.ty === "tm" ? d.sh.prop : d.sh;
                    return f.s.setGroupProperty(PropertyInterface("Size", m)), f.p.setGroupProperty(PropertyInterface("Position", m)), Object.defineProperties(c, {
                        size: {
                            get: ExpressionPropertyInterface(f.s)
                        },
                        position: {
                            get: ExpressionPropertyInterface(f.p)
                        },
                        _name: {
                            value: y.nm
                        }
                    }), c.mn = y.mn, c
                }

                function u(y, d, E) {
                    function c(v) {
                        return y.p.ix === v ? c.position : y.r.ix === v ? c.rotation : y.pt.ix === v ? c.points : y.or.ix === v || v === "ADBE Vector Star Outer Radius" ? c.outerRadius : y.os.ix === v ? c.outerRoundness : y.ir && (y.ir.ix === v || v === "ADBE Vector Star Inner Radius") ? c.innerRadius : y.is && y.is.ix === v ? c.innerRoundness : null
                    }
                    var m = propertyGroupFactory(c, E),
                        f = d.sh.ty === "tm" ? d.sh.prop : d.sh;
                    return c.propertyIndex = y.ix, f.or.setGroupProperty(PropertyInterface("Outer Radius", m)), f.os.setGroupProperty(PropertyInterface("Outer Roundness", m)), f.pt.setGroupProperty(PropertyInterface("Points", m)), f.p.setGroupProperty(PropertyInterface("Position", m)), f.r.setGroupProperty(PropertyInterface("Rotation", m)), y.ir && (f.ir.setGroupProperty(PropertyInterface("Inner Radius", m)), f.is.setGroupProperty(PropertyInterface("Inner Roundness", m))), Object.defineProperties(c, {
                        position: {
                            get: ExpressionPropertyInterface(f.p)
                        },
                        rotation: {
                            get: ExpressionPropertyInterface(f.r)
                        },
                        points: {
                            get: ExpressionPropertyInterface(f.pt)
                        },
                        outerRadius: {
                            get: ExpressionPropertyInterface(f.or)
                        },
                        outerRoundness: {
                            get: ExpressionPropertyInterface(f.os)
                        },
                        innerRadius: {
                            get: ExpressionPropertyInterface(f.ir)
                        },
                        innerRoundness: {
                            get: ExpressionPropertyInterface(f.is)
                        },
                        _name: {
                            value: y.nm
                        }
                    }), c.mn = y.mn, c
                }

                function _(y, d, E) {
                    function c(v) {
                        return y.p.ix === v ? c.position : y.r.ix === v ? c.roundness : y.s.ix === v || v === "Size" || v === "ADBE Vector Rect Size" ? c.size : null
                    }
                    var m = propertyGroupFactory(c, E),
                        f = d.sh.ty === "tm" ? d.sh.prop : d.sh;
                    return c.propertyIndex = y.ix, f.p.setGroupProperty(PropertyInterface("Position", m)), f.s.setGroupProperty(PropertyInterface("Size", m)), f.r.setGroupProperty(PropertyInterface("Rotation", m)), Object.defineProperties(c, {
                        position: {
                            get: ExpressionPropertyInterface(f.p)
                        },
                        roundness: {
                            get: ExpressionPropertyInterface(f.r)
                        },
                        size: {
                            get: ExpressionPropertyInterface(f.s)
                        },
                        _name: {
                            value: y.nm
                        }
                    }), c.mn = y.mn, c
                }

                function p(y, d, E) {
                    function c(v) {
                        return y.r.ix === v || v === "Round Corners 1" ? c.radius : null
                    }
                    var m = propertyGroupFactory(c, E),
                        f = d;
                    return c.propertyIndex = y.ix, f.rd.setGroupProperty(PropertyInterface("Radius", m)), Object.defineProperties(c, {
                        radius: {
                            get: ExpressionPropertyInterface(f.rd)
                        },
                        _name: {
                            value: y.nm
                        }
                    }), c.mn = y.mn, c
                }

                function b(y, d, E) {
                    function c(v) {
                        return y.c.ix === v || v === "Copies" ? c.copies : y.o.ix === v || v === "Offset" ? c.offset : null
                    }
                    var m = propertyGroupFactory(c, E),
                        f = d;
                    return c.propertyIndex = y.ix, f.c.setGroupProperty(PropertyInterface("Copies", m)), f.o.setGroupProperty(PropertyInterface("Offset", m)), Object.defineProperties(c, {
                        copies: {
                            get: ExpressionPropertyInterface(f.c)
                        },
                        offset: {
                            get: ExpressionPropertyInterface(f.o)
                        },
                        _name: {
                            value: y.nm
                        }
                    }), c.mn = y.mn, c
                }
                return function(y, d, E) {
                    var c;

                    function m(v) {
                        if (typeof v == "number") return v = v === void 0 ? 1 : v, v === 0 ? E : c[v - 1];
                        for (var P = 0, C = c.length; P < C;) {
                            if (c[P]._name === v) return c[P];
                            P += 1
                        }
                        return null
                    }

                    function f() {
                        return E
                    }
                    return m.propertyGroup = propertyGroupFactory(m, f), c = t(y, d, m.propertyGroup), m.numProperties = c.length, m._name = "Contents", m
                }
            }(),
            TextExpressionInterface = function() {
                return function(t) {
                    var e;

                    function r(i) {
                        switch (i) {
                            case "ADBE Text Document":
                                return r.sourceText;
                            default:
                                return null
                        }
                    }
                    return Object.defineProperty(r, "sourceText", {
                        get: function() {
                            t.textProperty.getValue();
                            var s = t.textProperty.currentData.t;
                            return (!e || s !== e.value) && (e = new String(s), e.value = s || new String(s), Object.defineProperty(e, "style", {
                                get: function() {
                                    return {
                                        fillColor: t.textProperty.currentData.fc
                                    }
                                }
                            })), e
                        }
                    }), r
                }
            }();

        function _typeof(t) {
            "@babel/helpers - typeof";
            return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? _typeof = function(r) {
                return typeof r
            } : _typeof = function(r) {
                return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r
            }, _typeof(t)
        }
        var FootageInterface = function() {
                var t = function(i) {
                        var s = "",
                            n = i.getFootageData();

                        function a() {
                            return s = "", n = i.getFootageData(), h
                        }

                        function h(o) {
                            if (n[o]) return s = o, n = n[o], _typeof(n) === "object" ? h : n;
                            var l = o.indexOf(s);
                            if (l !== -1) {
                                var u = parseInt(o.substr(l + s.length), 10);
                                return n = n[u], _typeof(n) === "object" ? h : n
                            }
                            return ""
                        }
                        return a
                    },
                    e = function(i) {
                        function s(n) {
                            return n === "Outline" ? s.outlineInterface() : null
                        }
                        return s._name = "Outline", s.outlineInterface = t(i), s
                    };
                return function(r) {
                    function i(s) {
                        return s === "Data" ? i.dataInterface : null
                    }
                    return i._name = "Data", i.dataInterface = e(r), i
                }
            }(),
            interfaces = {
                layer: LayerExpressionInterface,
                effects: EffectsExpressionInterface,
                comp: CompExpressionInterface,
                shape: ShapeExpressionInterface,
                text: TextExpressionInterface,
                footage: FootageInterface
            };

        function getInterface(t) {
            return interfaces[t] || null
        }
        var expressionHelpers = function() {
            function t(a, h, o) {
                h.x && (o.k = !0, o.x = !0, o.initiateExpression = ExpressionManager.initiateExpression, o.effectsSequence.push(o.initiateExpression(a, h, o).bind(o)))
            }

            function e(a) {
                return a *= this.elem.globalData.frameRate, a -= this.offsetTime, a !== this._cachingAtTime.lastFrame && (this._cachingAtTime.lastIndex = this._cachingAtTime.lastFrame < a ? this._cachingAtTime.lastIndex : 0, this._cachingAtTime.value = this.interpolateValue(a, this._cachingAtTime), this._cachingAtTime.lastFrame = a), this._cachingAtTime.value
            }

            function r(a) {
                var h = -.01,
                    o = this.getValueAtTime(a),
                    l = this.getValueAtTime(a + h),
                    u = 0;
                if (o.length) {
                    var _;
                    for (_ = 0; _ < o.length; _ += 1) u += Math.pow(l[_] - o[_], 2);
                    u = Math.sqrt(u) * 100
                } else u = 0;
                return u
            }

            function i(a) {
                if (this.vel !== void 0) return this.vel;
                var h = -.001,
                    o = this.getValueAtTime(a),
                    l = this.getValueAtTime(a + h),
                    u;
                if (o.length) {
                    u = createTypedArray("float32", o.length);
                    var _;
                    for (_ = 0; _ < o.length; _ += 1) u[_] = (l[_] - o[_]) / h
                } else u = (l - o) / h;
                return u
            }

            function s() {
                return this.pv
            }

            function n(a) {
                this.propertyGroup = a
            }
            return {
                searchExpressions: t,
                getSpeedAtTime: r,
                getVelocityAtTime: i,
                getValueAtTime: e,
                getStaticValueAtTime: s,
                setGroupProperty: n
            }
        }();

        function addPropertyDecorator() {
            function t(p, b, y) {
                if (!this.k || !this.keyframes) return this.pv;
                p = p ? p.toLowerCase() : "";
                var d = this.comp.renderedFrame,
                    E = this.keyframes,
                    c = E[E.length - 1].t;
                if (d <= c) return this.pv;
                var m, f;
                y ? (b ? m = Math.abs(c - this.elem.comp.globalData.frameRate * b) : m = Math.max(0, c - this.elem.data.ip), f = c - m) : ((!b || b > E.length - 1) && (b = E.length - 1), f = E[E.length - 1 - b].t, m = c - f);
                var v, P, C;
                if (p === "pingpong") {
                    var A = Math.floor((d - f) / m);
                    if (A % 2 !== 0) return this.getValueAtTime((m - (d - f) % m + f) / this.comp.globalData.frameRate, 0)
                } else if (p === "offset") {
                    var M = this.getValueAtTime(f / this.comp.globalData.frameRate, 0),
                        I = this.getValueAtTime(c / this.comp.globalData.frameRate, 0),
                        V = this.getValueAtTime(((d - f) % m + f) / this.comp.globalData.frameRate, 0),
                        R = Math.floor((d - f) / m);
                    if (this.pv.length) {
                        for (C = new Array(M.length), P = C.length, v = 0; v < P; v += 1) C[v] = (I[v] - M[v]) * R + V[v];
                        return C
                    }
                    return (I - M) * R + V
                } else if (p === "continue") {
                    var L = this.getValueAtTime(c / this.comp.globalData.frameRate, 0),
                        O = this.getValueAtTime((c - .001) / this.comp.globalData.frameRate, 0);
                    if (this.pv.length) {
                        for (C = new Array(L.length), P = C.length, v = 0; v < P; v += 1) C[v] = L[v] + (L[v] - O[v]) * ((d - c) / this.comp.globalData.frameRate) / 5e-4;
                        return C
                    }
                    return L + (L - O) * ((d - c) / .001)
                }
                return this.getValueAtTime(((d - f) % m + f) / this.comp.globalData.frameRate, 0)
            }

            function e(p, b, y) {
                if (!this.k) return this.pv;
                p = p ? p.toLowerCase() : "";
                var d = this.comp.renderedFrame,
                    E = this.keyframes,
                    c = E[0].t;
                if (d >= c) return this.pv;
                var m, f;
                y ? (b ? m = Math.abs(this.elem.comp.globalData.frameRate * b) : m = Math.max(0, this.elem.data.op - c), f = c + m) : ((!b || b > E.length - 1) && (b = E.length - 1), f = E[b].t, m = f - c);
                var v, P, C;
                if (p === "pingpong") {
                    var A = Math.floor((c - d) / m);
                    if (A % 2 === 0) return this.getValueAtTime(((c - d) % m + c) / this.comp.globalData.frameRate, 0)
                } else if (p === "offset") {
                    var M = this.getValueAtTime(c / this.comp.globalData.frameRate, 0),
                        I = this.getValueAtTime(f / this.comp.globalData.frameRate, 0),
                        V = this.getValueAtTime((m - (c - d) % m + c) / this.comp.globalData.frameRate, 0),
                        R = Math.floor((c - d) / m) + 1;
                    if (this.pv.length) {
                        for (C = new Array(M.length), P = C.length, v = 0; v < P; v += 1) C[v] = V[v] - (I[v] - M[v]) * R;
                        return C
                    }
                    return V - (I - M) * R
                } else if (p === "continue") {
                    var L = this.getValueAtTime(c / this.comp.globalData.frameRate, 0),
                        O = this.getValueAtTime((c + .001) / this.comp.globalData.frameRate, 0);
                    if (this.pv.length) {
                        for (C = new Array(L.length), P = C.length, v = 0; v < P; v += 1) C[v] = L[v] + (L[v] - O[v]) * (c - d) / .001;
                        return C
                    }
                    return L + (L - O) * (c - d) / .001
                }
                return this.getValueAtTime((m - ((c - d) % m + c)) / this.comp.globalData.frameRate, 0)
            }

            function r(p, b) {
                if (!this.k) return this.pv;
                if (p = (p || .4) * .5, b = Math.floor(b || 5), b <= 1) return this.pv;
                var y = this.comp.renderedFrame / this.comp.globalData.frameRate,
                    d = y - p,
                    E = y + p,
                    c = b > 1 ? (E - d) / (b - 1) : 1,
                    m = 0,
                    f = 0,
                    v;
                this.pv.length ? v = createTypedArray("float32", this.pv.length) : v = 0;
                for (var P; m < b;) {
                    if (P = this.getValueAtTime(d + m * c), this.pv.length)
                        for (f = 0; f < this.pv.length; f += 1) v[f] += P[f];
                    else v += P;
                    m += 1
                }
                if (this.pv.length)
                    for (f = 0; f < this.pv.length; f += 1) v[f] /= b;
                else v /= b;
                return v
            }

            function i(p) {
                this._transformCachingAtTime || (this._transformCachingAtTime = {
                    v: new Matrix
                });
                var b = this._transformCachingAtTime.v;
                if (b.cloneFromProps(this.pre.props), this.appliedTransformations < 1) {
                    var y = this.a.getValueAtTime(p);
                    b.translate(-y[0] * this.a.mult, -y[1] * this.a.mult, y[2] * this.a.mult)
                }
                if (this.appliedTransformations < 2) {
                    var d = this.s.getValueAtTime(p);
                    b.scale(d[0] * this.s.mult, d[1] * this.s.mult, d[2] * this.s.mult)
                }
                if (this.sk && this.appliedTransformations < 3) {
                    var E = this.sk.getValueAtTime(p),
                        c = this.sa.getValueAtTime(p);
                    b.skewFromAxis(-E * this.sk.mult, c * this.sa.mult)
                }
                if (this.r && this.appliedTransformations < 4) {
                    var m = this.r.getValueAtTime(p);
                    b.rotate(-m * this.r.mult)
                } else if (!this.r && this.appliedTransformations < 4) {
                    var f = this.rz.getValueAtTime(p),
                        v = this.ry.getValueAtTime(p),
                        P = this.rx.getValueAtTime(p),
                        C = this.or.getValueAtTime(p);
                    b.rotateZ(-f * this.rz.mult).rotateY(v * this.ry.mult).rotateX(P * this.rx.mult).rotateZ(-C[2] * this.or.mult).rotateY(C[1] * this.or.mult).rotateX(C[0] * this.or.mult)
                }
                if (this.data.p && this.data.p.s) {
                    var A = this.px.getValueAtTime(p),
                        M = this.py.getValueAtTime(p);
                    if (this.data.p.z) {
                        var I = this.pz.getValueAtTime(p);
                        b.translate(A * this.px.mult, M * this.py.mult, -I * this.pz.mult)
                    } else b.translate(A * this.px.mult, M * this.py.mult, 0)
                } else {
                    var V = this.p.getValueAtTime(p);
                    b.translate(V[0] * this.p.mult, V[1] * this.p.mult, -V[2] * this.p.mult)
                }
                return b
            }

            function s() {
                return this.v.clone(new Matrix)
            }
            var n = TransformPropertyFactory.getTransformProperty;
            TransformPropertyFactory.getTransformProperty = function(p, b, y) {
                var d = n(p, b, y);
                return d.dynamicProperties.length ? d.getValueAtTime = i.bind(d) : d.getValueAtTime = s.bind(d), d.setGroupProperty = expressionHelpers.setGroupProperty, d
            };
            var a = PropertyFactory.getProp;
            PropertyFactory.getProp = function(p, b, y, d, E) {
                var c = a(p, b, y, d, E);
                c.kf ? c.getValueAtTime = expressionHelpers.getValueAtTime.bind(c) : c.getValueAtTime = expressionHelpers.getStaticValueAtTime.bind(c), c.setGroupProperty = expressionHelpers.setGroupProperty, c.loopOut = t, c.loopIn = e, c.smooth = r, c.getVelocityAtTime = expressionHelpers.getVelocityAtTime.bind(c), c.getSpeedAtTime = expressionHelpers.getSpeedAtTime.bind(c), c.numKeys = b.a === 1 ? b.k.length : 0, c.propertyIndex = b.ix;
                var m = 0;
                return y !== 0 && (m = createTypedArray("float32", b.a === 1 ? b.k[0].s.length : b.k.length)), c._cachingAtTime = {
                    lastFrame: initialDefaultFrame,
                    lastIndex: 0,
                    value: m
                }, expressionHelpers.searchExpressions(p, b, c), c.k && E.addDynamicProperty(c), c
            };

            function h(p) {
                return this._cachingAtTime || (this._cachingAtTime = {
                    shapeValue: shapePool.clone(this.pv),
                    lastIndex: 0,
                    lastTime: initialDefaultFrame
                }), p *= this.elem.globalData.frameRate, p -= this.offsetTime, p !== this._cachingAtTime.lastTime && (this._cachingAtTime.lastIndex = this._cachingAtTime.lastTime < p ? this._caching.lastIndex : 0, this._cachingAtTime.lastTime = p, this.interpolateShape(p, this._cachingAtTime.shapeValue, this._cachingAtTime)), this._cachingAtTime.shapeValue
            }
            var o = ShapePropertyFactory.getConstructorFunction(),
                l = ShapePropertyFactory.getKeyframedConstructorFunction();

            function u() {}
            u.prototype = {
                vertices: function(b, y) {
                    this.k && this.getValue();
                    var d = this.v;
                    y !== void 0 && (d = this.getValueAtTime(y, 0));
                    var E, c = d._length,
                        m = d[b],
                        f = d.v,
                        v = createSizedArray(c);
                    for (E = 0; E < c; E += 1) b === "i" || b === "o" ? v[E] = [m[E][0] - f[E][0], m[E][1] - f[E][1]] : v[E] = [m[E][0], m[E][1]];
                    return v
                },
                points: function(b) {
                    return this.vertices("v", b)
                },
                inTangents: function(b) {
                    return this.vertices("i", b)
                },
                outTangents: function(b) {
                    return this.vertices("o", b)
                },
                isClosed: function() {
                    return this.v.c
                },
                pointOnPath: function(b, y) {
                    var d = this.v;
                    y !== void 0 && (d = this.getValueAtTime(y, 0)), this._segmentsLength || (this._segmentsLength = bez.getSegmentsLength(d));
                    for (var E = this._segmentsLength, c = E.lengths, m = E.totalLength * b, f = 0, v = c.length, P = 0, C; f < v;) {
                        if (P + c[f].addedLength > m) {
                            var A = f,
                                M = d.c && f === v - 1 ? 0 : f + 1,
                                I = (m - P) / c[f].addedLength;
                            C = bez.getPointInSegment(d.v[A], d.v[M], d.o[A], d.i[M], I, c[f]);
                            break
                        } else P += c[f].addedLength;
                        f += 1
                    }
                    return C || (C = d.c ? [d.v[0][0], d.v[0][1]] : [d.v[d._length - 1][0], d.v[d._length - 1][1]]), C
                },
                vectorOnPath: function(b, y, d) {
                    b == 1 ? b = this.v.c : b == 0 && (b = .999);
                    var E = this.pointOnPath(b, y),
                        c = this.pointOnPath(b + .001, y),
                        m = c[0] - E[0],
                        f = c[1] - E[1],
                        v = Math.sqrt(Math.pow(m, 2) + Math.pow(f, 2));
                    if (v === 0) return [0, 0];
                    var P = d === "tangent" ? [m / v, f / v] : [-f / v, m / v];
                    return P
                },
                tangentOnPath: function(b, y) {
                    return this.vectorOnPath(b, y, "tangent")
                },
                normalOnPath: function(b, y) {
                    return this.vectorOnPath(b, y, "normal")
                },
                setGroupProperty: expressionHelpers.setGroupProperty,
                getValueAtTime: expressionHelpers.getStaticValueAtTime
            }, extendPrototype([u], o), extendPrototype([u], l), l.prototype.getValueAtTime = h, l.prototype.initiateExpression = ExpressionManager.initiateExpression;
            var _ = ShapePropertyFactory.getShapeProp;
            ShapePropertyFactory.getShapeProp = function(p, b, y, d, E) {
                var c = _(p, b, y, d, E);
                return c.propertyIndex = b.ix, c.lock = !1, y === 3 ? expressionHelpers.searchExpressions(p, b.pt, c) : y === 4 && expressionHelpers.searchExpressions(p, b.ks, c), c.k && p.addDynamicProperty(c), c
            }
        }

        function initialize$1() {
            addPropertyDecorator()
        }

        function addDecorator() {
            function t() {
                return this.data.d.x ? (this.calculateExpression = ExpressionManager.initiateExpression.bind(this)(this.elem, this.data.d, this), this.addEffect(this.getExpressionValue.bind(this)), !0) : null
            }
            TextProperty.prototype.getExpressionValue = function(e, r) {
                var i = this.calculateExpression(r);
                if (e.t !== i) {
                    var s = {};
                    return this.copyData(s, e), s.t = i.toString(), s.__complete = !1, s
                }
                return e
            }, TextProperty.prototype.searchProperty = function() {
                var e = this.searchKeyframes(),
                    r = this.searchExpressions();
                return this.kf = e || r, this.kf
            }, TextProperty.prototype.searchExpressions = t
        }

        function initialize() {
            addDecorator()
        }

        function SVGComposableEffect() {}
        SVGComposableEffect.prototype = {
            createMergeNode: function t(e, r) {
                var i = createNS("feMerge");
                i.setAttribute("result", e);
                var s, n;
                for (n = 0; n < r.length; n += 1) s = createNS("feMergeNode"), s.setAttribute("in", r[n]), i.appendChild(s), i.appendChild(s);
                return i
            }
        };
        var linearFilterValue = "0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0";

        function SVGTintFilter(t, e, r, i, s) {
            this.filterManager = e;
            var n = createNS("feColorMatrix");
            n.setAttribute("type", "matrix"), n.setAttribute("color-interpolation-filters", "linearRGB"), n.setAttribute("values", linearFilterValue + " 1 0"), this.linearFilter = n, n.setAttribute("result", i + "_tint_1"), t.appendChild(n), n = createNS("feColorMatrix"), n.setAttribute("type", "matrix"), n.setAttribute("color-interpolation-filters", "sRGB"), n.setAttribute("values", "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"), n.setAttribute("result", i + "_tint_2"), t.appendChild(n), this.matrixFilter = n;
            var a = this.createMergeNode(i, [s, i + "_tint_1", i + "_tint_2"]);
            t.appendChild(a)
        }
        extendPrototype([SVGComposableEffect], SVGTintFilter), SVGTintFilter.prototype.renderFrame = function(t) {
            if (t || this.filterManager._mdf) {
                var e = this.filterManager.effectElements[0].p.v,
                    r = this.filterManager.effectElements[1].p.v,
                    i = this.filterManager.effectElements[2].p.v / 100;
                this.linearFilter.setAttribute("values", linearFilterValue + " " + i + " 0"), this.matrixFilter.setAttribute("values", r[0] - e[0] + " 0 0 0 " + e[0] + " " + (r[1] - e[1]) + " 0 0 0 " + e[1] + " " + (r[2] - e[2]) + " 0 0 0 " + e[2] + " 0 0 0 1 0")
            }
        };

        function SVGFillFilter(t, e, r, i) {
            this.filterManager = e;
            var s = createNS("feColorMatrix");
            s.setAttribute("type", "matrix"), s.setAttribute("color-interpolation-filters", "sRGB"), s.setAttribute("values", "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"), s.setAttribute("result", i), t.appendChild(s), this.matrixFilter = s
        }
        SVGFillFilter.prototype.renderFrame = function(t) {
            if (t || this.filterManager._mdf) {
                var e = this.filterManager.effectElements[2].p.v,
                    r = this.filterManager.effectElements[6].p.v;
                this.matrixFilter.setAttribute("values", "0 0 0 0 " + e[0] + " 0 0 0 0 " + e[1] + " 0 0 0 0 " + e[2] + " 0 0 0 " + r + " 0")
            }
        };

        function SVGStrokeEffect(t, e, r) {
            this.initialized = !1, this.filterManager = e, this.elem = r, this.paths = []
        }
        SVGStrokeEffect.prototype.initialize = function() {
            var t = this.elem.layerElement.children || this.elem.layerElement.childNodes,
                e, r, i, s;
            for (this.filterManager.effectElements[1].p.v === 1 ? (s = this.elem.maskManager.masksProperties.length, i = 0) : (i = this.filterManager.effectElements[0].p.v - 1, s = i + 1), r = createNS("g"), r.setAttribute("fill", "none"), r.setAttribute("stroke-linecap", "round"), r.setAttribute("stroke-dashoffset", 1), i; i < s; i += 1) e = createNS("path"), r.appendChild(e), this.paths.push({
                p: e,
                m: i
            });
            if (this.filterManager.effectElements[10].p.v === 3) {
                var n = createNS("mask"),
                    a = createElementID();
                n.setAttribute("id", a), n.setAttribute("mask-type", "alpha"), n.appendChild(r), this.elem.globalData.defs.appendChild(n);
                var h = createNS("g");
                for (h.setAttribute("mask", "url(" + getLocationHref() + "#" + a + ")"); t[0];) h.appendChild(t[0]);
                this.elem.layerElement.appendChild(h), this.masker = n, r.setAttribute("stroke", "#fff")
            } else if (this.filterManager.effectElements[10].p.v === 1 || this.filterManager.effectElements[10].p.v === 2) {
                if (this.filterManager.effectElements[10].p.v === 2)
                    for (t = this.elem.layerElement.children || this.elem.layerElement.childNodes; t.length;) this.elem.layerElement.removeChild(t[0]);
                this.elem.layerElement.appendChild(r), this.elem.layerElement.removeAttribute("mask"), r.setAttribute("stroke", "#fff")
            }
            this.initialized = !0, this.pathMasker = r
        }, SVGStrokeEffect.prototype.renderFrame = function(t) {
            this.initialized || this.initialize();
            var e, r = this.paths.length,
                i, s;
            for (e = 0; e < r; e += 1)
                if (this.paths[e].m !== -1 && (i = this.elem.maskManager.viewData[this.paths[e].m], s = this.paths[e].p, (t || this.filterManager._mdf || i.prop._mdf) && s.setAttribute("d", i.lastPath), t || this.filterManager.effectElements[9].p._mdf || this.filterManager.effectElements[4].p._mdf || this.filterManager.effectElements[7].p._mdf || this.filterManager.effectElements[8].p._mdf || i.prop._mdf)) {
                    var n;
                    if (this.filterManager.effectElements[7].p.v !== 0 || this.filterManager.effectElements[8].p.v !== 100) {
                        var a = Math.min(this.filterManager.effectElements[7].p.v, this.filterManager.effectElements[8].p.v) * .01,
                            h = Math.max(this.filterManager.effectElements[7].p.v, this.filterManager.effectElements[8].p.v) * .01,
                            o = s.getTotalLength();
                        n = "0 0 0 " + o * a + " ";
                        var l = o * (h - a),
                            u = 1 + this.filterManager.effectElements[4].p.v * 2 * this.filterManager.effectElements[9].p.v * .01,
                            _ = Math.floor(l / u),
                            p;
                        for (p = 0; p < _; p += 1) n += "1 " + this.filterManager.effectElements[4].p.v * 2 * this.filterManager.effectElements[9].p.v * .01 + " ";
                        n += "0 " + o * 10 + " 0 0"
                    } else n = "1 " + this.filterManager.effectElements[4].p.v * 2 * this.filterManager.effectElements[9].p.v * .01;
                    s.setAttribute("stroke-dasharray", n)
                }
            if ((t || this.filterManager.effectElements[4].p._mdf) && this.pathMasker.setAttribute("stroke-width", this.filterManager.effectElements[4].p.v * 2), (t || this.filterManager.effectElements[6].p._mdf) && this.pathMasker.setAttribute("opacity", this.filterManager.effectElements[6].p.v), (this.filterManager.effectElements[10].p.v === 1 || this.filterManager.effectElements[10].p.v === 2) && (t || this.filterManager.effectElements[3].p._mdf)) {
                var b = this.filterManager.effectElements[3].p.v;
                this.pathMasker.setAttribute("stroke", "rgb(" + bmFloor(b[0] * 255) + "," + bmFloor(b[1] * 255) + "," + bmFloor(b[2] * 255) + ")")
            }
        };

        function SVGTritoneFilter(t, e, r, i) {
            this.filterManager = e;
            var s = createNS("feColorMatrix");
            s.setAttribute("type", "matrix"), s.setAttribute("color-interpolation-filters", "linearRGB"), s.setAttribute("values", "0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0 1 0"), t.appendChild(s);
            var n = createNS("feComponentTransfer");
            n.setAttribute("color-interpolation-filters", "sRGB"), n.setAttribute("result", i), this.matrixFilter = n;
            var a = createNS("feFuncR");
            a.setAttribute("type", "table"), n.appendChild(a), this.feFuncR = a;
            var h = createNS("feFuncG");
            h.setAttribute("type", "table"), n.appendChild(h), this.feFuncG = h;
            var o = createNS("feFuncB");
            o.setAttribute("type", "table"), n.appendChild(o), this.feFuncB = o, t.appendChild(n)
        }
        SVGTritoneFilter.prototype.renderFrame = function(t) {
            if (t || this.filterManager._mdf) {
                var e = this.filterManager.effectElements[0].p.v,
                    r = this.filterManager.effectElements[1].p.v,
                    i = this.filterManager.effectElements[2].p.v,
                    s = i[0] + " " + r[0] + " " + e[0],
                    n = i[1] + " " + r[1] + " " + e[1],
                    a = i[2] + " " + r[2] + " " + e[2];
                this.feFuncR.setAttribute("tableValues", s), this.feFuncG.setAttribute("tableValues", n), this.feFuncB.setAttribute("tableValues", a)
            }
        };

        function SVGProLevelsFilter(t, e, r, i) {
            this.filterManager = e;
            var s = this.filterManager.effectElements,
                n = createNS("feComponentTransfer");
            (s[10].p.k || s[10].p.v !== 0 || s[11].p.k || s[11].p.v !== 1 || s[12].p.k || s[12].p.v !== 1 || s[13].p.k || s[13].p.v !== 0 || s[14].p.k || s[14].p.v !== 1) && (this.feFuncR = this.createFeFunc("feFuncR", n)), (s[17].p.k || s[17].p.v !== 0 || s[18].p.k || s[18].p.v !== 1 || s[19].p.k || s[19].p.v !== 1 || s[20].p.k || s[20].p.v !== 0 || s[21].p.k || s[21].p.v !== 1) && (this.feFuncG = this.createFeFunc("feFuncG", n)), (s[24].p.k || s[24].p.v !== 0 || s[25].p.k || s[25].p.v !== 1 || s[26].p.k || s[26].p.v !== 1 || s[27].p.k || s[27].p.v !== 0 || s[28].p.k || s[28].p.v !== 1) && (this.feFuncB = this.createFeFunc("feFuncB", n)), (s[31].p.k || s[31].p.v !== 0 || s[32].p.k || s[32].p.v !== 1 || s[33].p.k || s[33].p.v !== 1 || s[34].p.k || s[34].p.v !== 0 || s[35].p.k || s[35].p.v !== 1) && (this.feFuncA = this.createFeFunc("feFuncA", n)), (this.feFuncR || this.feFuncG || this.feFuncB || this.feFuncA) && (n.setAttribute("color-interpolation-filters", "sRGB"), t.appendChild(n)), (s[3].p.k || s[3].p.v !== 0 || s[4].p.k || s[4].p.v !== 1 || s[5].p.k || s[5].p.v !== 1 || s[6].p.k || s[6].p.v !== 0 || s[7].p.k || s[7].p.v !== 1) && (n = createNS("feComponentTransfer"), n.setAttribute("color-interpolation-filters", "sRGB"), n.setAttribute("result", i), t.appendChild(n), this.feFuncRComposed = this.createFeFunc("feFuncR", n), this.feFuncGComposed = this.createFeFunc("feFuncG", n), this.feFuncBComposed = this.createFeFunc("feFuncB", n))
        }
        SVGProLevelsFilter.prototype.createFeFunc = function(t, e) {
            var r = createNS(t);
            return r.setAttribute("type", "table"), e.appendChild(r), r
        }, SVGProLevelsFilter.prototype.getTableValue = function(t, e, r, i, s) {
            for (var n = 0, a = 256, h, o = Math.min(t, e), l = Math.max(t, e), u = Array.call(null, {
                    length: a
                }), _, p = 0, b = s - i, y = e - t; n <= 256;) h = n / 256, h <= o ? _ = y < 0 ? s : i : h >= l ? _ = y < 0 ? i : s : _ = i + b * Math.pow((h - t) / y, 1 / r), u[p] = _, p += 1, n += 256 / (a - 1);
            return u.join(" ")
        }, SVGProLevelsFilter.prototype.renderFrame = function(t) {
            if (t || this.filterManager._mdf) {
                var e, r = this.filterManager.effectElements;
                this.feFuncRComposed && (t || r[3].p._mdf || r[4].p._mdf || r[5].p._mdf || r[6].p._mdf || r[7].p._mdf) && (e = this.getTableValue(r[3].p.v, r[4].p.v, r[5].p.v, r[6].p.v, r[7].p.v), this.feFuncRComposed.setAttribute("tableValues", e), this.feFuncGComposed.setAttribute("tableValues", e), this.feFuncBComposed.setAttribute("tableValues", e)), this.feFuncR && (t || r[10].p._mdf || r[11].p._mdf || r[12].p._mdf || r[13].p._mdf || r[14].p._mdf) && (e = this.getTableValue(r[10].p.v, r[11].p.v, r[12].p.v, r[13].p.v, r[14].p.v), this.feFuncR.setAttribute("tableValues", e)), this.feFuncG && (t || r[17].p._mdf || r[18].p._mdf || r[19].p._mdf || r[20].p._mdf || r[21].p._mdf) && (e = this.getTableValue(r[17].p.v, r[18].p.v, r[19].p.v, r[20].p.v, r[21].p.v), this.feFuncG.setAttribute("tableValues", e)), this.feFuncB && (t || r[24].p._mdf || r[25].p._mdf || r[26].p._mdf || r[27].p._mdf || r[28].p._mdf) && (e = this.getTableValue(r[24].p.v, r[25].p.v, r[26].p.v, r[27].p.v, r[28].p.v), this.feFuncB.setAttribute("tableValues", e)), this.feFuncA && (t || r[31].p._mdf || r[32].p._mdf || r[33].p._mdf || r[34].p._mdf || r[35].p._mdf) && (e = this.getTableValue(r[31].p.v, r[32].p.v, r[33].p.v, r[34].p.v, r[35].p.v), this.feFuncA.setAttribute("tableValues", e))
            }
        };

        function SVGDropShadowEffect(t, e, r, i, s) {
            var n = e.container.globalData.renderConfig.filterSize,
                a = e.data.fs || n;
            t.setAttribute("x", a.x || n.x), t.setAttribute("y", a.y || n.y), t.setAttribute("width", a.width || n.width), t.setAttribute("height", a.height || n.height), this.filterManager = e;
            var h = createNS("feGaussianBlur");
            h.setAttribute("in", "SourceAlpha"), h.setAttribute("result", i + "_drop_shadow_1"), h.setAttribute("stdDeviation", "0"), this.feGaussianBlur = h, t.appendChild(h);
            var o = createNS("feOffset");
            o.setAttribute("dx", "25"), o.setAttribute("dy", "0"), o.setAttribute("in", i + "_drop_shadow_1"), o.setAttribute("result", i + "_drop_shadow_2"), this.feOffset = o, t.appendChild(o);
            var l = createNS("feFlood");
            l.setAttribute("flood-color", "#00ff00"), l.setAttribute("flood-opacity", "1"), l.setAttribute("result", i + "_drop_shadow_3"), this.feFlood = l, t.appendChild(l);
            var u = createNS("feComposite");
            u.setAttribute("in", i + "_drop_shadow_3"), u.setAttribute("in2", i + "_drop_shadow_2"), u.setAttribute("operator", "in"), u.setAttribute("result", i + "_drop_shadow_4"), t.appendChild(u);
            var _ = this.createMergeNode(i, [i + "_drop_shadow_4", s]);
            t.appendChild(_)
        }
        extendPrototype([SVGComposableEffect], SVGDropShadowEffect), SVGDropShadowEffect.prototype.renderFrame = function(t) {
            if (t || this.filterManager._mdf) {
                if ((t || this.filterManager.effectElements[4].p._mdf) && this.feGaussianBlur.setAttribute("stdDeviation", this.filterManager.effectElements[4].p.v / 4), t || this.filterManager.effectElements[0].p._mdf) {
                    var e = this.filterManager.effectElements[0].p.v;
                    this.feFlood.setAttribute("flood-color", rgbToHex(Math.round(e[0] * 255), Math.round(e[1] * 255), Math.round(e[2] * 255)))
                }
                if ((t || this.filterManager.effectElements[1].p._mdf) && this.feFlood.setAttribute("flood-opacity", this.filterManager.effectElements[1].p.v / 255), t || this.filterManager.effectElements[2].p._mdf || this.filterManager.effectElements[3].p._mdf) {
                    var r = this.filterManager.effectElements[3].p.v,
                        i = (this.filterManager.effectElements[2].p.v - 90) * degToRads,
                        s = r * Math.cos(i),
                        n = r * Math.sin(i);
                    this.feOffset.setAttribute("dx", s), this.feOffset.setAttribute("dy", n)
                }
            }
        };
        var _svgMatteSymbols = [];

        function SVGMatte3Effect(t, e, r) {
            this.initialized = !1, this.filterManager = e, this.filterElem = t, this.elem = r, r.matteElement = createNS("g"), r.matteElement.appendChild(r.layerElement), r.matteElement.appendChild(r.transformedElement), r.baseElement = r.matteElement
        }
        SVGMatte3Effect.prototype.findSymbol = function(t) {
            for (var e = 0, r = _svgMatteSymbols.length; e < r;) {
                if (_svgMatteSymbols[e] === t) return _svgMatteSymbols[e];
                e += 1
            }
            return null
        }, SVGMatte3Effect.prototype.replaceInParent = function(t, e) {
            var r = t.layerElement.parentNode;
            if (r) {
                for (var i = r.children, s = 0, n = i.length; s < n && i[s] !== t.layerElement;) s += 1;
                var a;
                s <= n - 2 && (a = i[s + 1]);
                var h = createNS("use");
                h.setAttribute("href", "#" + e), a ? r.insertBefore(h, a) : r.appendChild(h)
            }
        }, SVGMatte3Effect.prototype.setElementAsMask = function(t, e) {
            if (!this.findSymbol(e)) {
                var r = createElementID(),
                    i = createNS("mask");
                i.setAttribute("id", e.layerId), i.setAttribute("mask-type", "alpha"), _svgMatteSymbols.push(e);
                var s = t.globalData.defs;
                s.appendChild(i);
                var n = createNS("symbol");
                n.setAttribute("id", r), this.replaceInParent(e, r), n.appendChild(e.layerElement), s.appendChild(n);
                var a = createNS("use");
                a.setAttribute("href", "#" + r), i.appendChild(a), e.data.hd = !1, e.show()
            }
            t.setMatte(e.layerId)
        }, SVGMatte3Effect.prototype.initialize = function() {
            for (var t = this.filterManager.effectElements[0].p.v, e = this.elem.comp.elements, r = 0, i = e.length; r < i;) e[r] && e[r].data.ind === t && this.setElementAsMask(this.elem, e[r]), r += 1;
            this.initialized = !0
        }, SVGMatte3Effect.prototype.renderFrame = function() {
            this.initialized || this.initialize()
        };

        function SVGGaussianBlurEffect(t, e, r, i) {
            t.setAttribute("x", "-100%"), t.setAttribute("y", "-100%"), t.setAttribute("width", "300%"), t.setAttribute("height", "300%"), this.filterManager = e;
            var s = createNS("feGaussianBlur");
            s.setAttribute("result", i), t.appendChild(s), this.feGaussianBlur = s
        }
        SVGGaussianBlurEffect.prototype.renderFrame = function(t) {
            if (t || this.filterManager._mdf) {
                var e = .3,
                    r = this.filterManager.effectElements[0].p.v * e,
                    i = this.filterManager.effectElements[1].p.v,
                    s = i == 3 ? 0 : r,
                    n = i == 2 ? 0 : r;
                this.feGaussianBlur.setAttribute("stdDeviation", s + " " + n);
                var a = this.filterManager.effectElements[2].p.v == 1 ? "wrap" : "duplicate";
                this.feGaussianBlur.setAttribute("edgeMode", a)
            }
        };

        function TransformEffect() {}
        TransformEffect.prototype.init = function(t) {
            this.effectsManager = t, this.type = effectTypes.TRANSFORM_EFFECT, this.matrix = new Matrix, this.opacity = -1, this._mdf = !1, this._opMdf = !1
        }, TransformEffect.prototype.renderFrame = function(t) {
            if (this._opMdf = !1, this._mdf = !1, t || this.effectsManager._mdf) {
                var e = this.effectsManager.effectElements,
                    r = e[0].p.v,
                    i = e[1].p.v,
                    s = e[2].p.v === 1,
                    n = e[3].p.v,
                    a = s ? n : e[4].p.v,
                    h = e[5].p.v,
                    o = e[6].p.v,
                    l = e[7].p.v;
                this.matrix.reset(), this.matrix.translate(-r[0], -r[1], r[2]), this.matrix.scale(a * .01, n * .01, 1), this.matrix.rotate(-l * degToRads), this.matrix.skewFromAxis(-h * degToRads, (o + 90) * degToRads), this.matrix.translate(i[0], i[1], 0), this._mdf = !0, this.opacity !== e[8].p.v && (this.opacity = e[8].p.v, this._opMdf = !0)
            }
        };

        function SVGTransformEffect(t, e) {
            this.init(e)
        }
        extendPrototype([TransformEffect], SVGTransformEffect);

        function CVTransformEffect(t) {
            this.init(t)
        }
        return extendPrototype([TransformEffect], CVTransformEffect), registerRenderer("canvas", CanvasRenderer), registerRenderer("html", HybridRenderer), registerRenderer("svg", SVGRenderer), ShapeModifiers.registerModifier("tm", TrimModifier), ShapeModifiers.registerModifier("pb", PuckerAndBloatModifier), ShapeModifiers.registerModifier("rp", RepeaterModifier), ShapeModifiers.registerModifier("rd", RoundCornersModifier), ShapeModifiers.registerModifier("zz", ZigZagModifier), ShapeModifiers.registerModifier("op", OffsetPathModifier), setExpressionsPlugin(Expressions), setExpressionInterfaces(getInterface), initialize$1(), initialize(), registerEffect$1(20, SVGTintFilter, !0), registerEffect$1(21, SVGFillFilter, !0), registerEffect$1(22, SVGStrokeEffect, !1), registerEffect$1(23, SVGTritoneFilter, !0), registerEffect$1(24, SVGProLevelsFilter, !0), registerEffect$1(25, SVGDropShadowEffect, !0), registerEffect$1(28, SVGMatte3Effect, !1), registerEffect$1(29, SVGGaussianBlurEffect, !0), registerEffect$1(35, SVGTransformEffect, !1), registerEffect(35, CVTransformEffect), lottie
    })
})(lottie, lottie.exports);
var lottieExports = lottie.exports;
const Lottie = getDefaultExportFromCjs(lottieExports);
gsapWithCSS.registerPlugin(Flip);
class Loader {
    constructor(e, r, i) {
        if (this.app = e, this.main = r, this.isInner = i, this.completeCalled = !1, this.loader = document.querySelector(".loader"), this.nav = document.querySelector(".nav"), !this.loader || !this.nav) {
            console.error("Required DOM elements not found");
            return
        }
        if (this.loaderLogo = this.loader.querySelector(".nav_logo"), this.loaderLogo) {
            const s = this.loaderLogo.querySelector(".svg");
            s && s.remove(), this.url = this.loaderLogo.getAttribute("lottie-path"), this.positionLoaderLogo()
        }
        if (this.navLogoWrapper = this.nav.querySelector(".nav_logo-wrapper"), this.navLogoWrapper) {
            const s = this.navLogoWrapper.querySelector(".nav_logo");
            s && s.remove(), this.navLogo = document.createElement("div"), this.navLogo.className = "nav_logo", this.navLogoWrapper.appendChild(this.navLogo)
        }
        this.rightLogoWrapper = this.nav.querySelector(".right_logo .nav_logo .svg"), this.texturesLoaded = !1, this.transitionComplete = !1, this.app.on("ready", () => {
            this.texturesLoaded = !0, this.completeCalled && !this.transitionComplete && this.playCompletionAnimation()
        }), this.ANIMATION_FPS = 30, this.LOADING_END_FRAME = 50, this.COMPLETION_START_FRAME = 51, this.COMPLETION_END_FRAME = 139, this.REVERSE_START_FRAME = 52, this.PLAYBACK_FPS = 35, this.load()
    }
    load() {
        if (!this.loaderLogo || !this.url) {
            console.error("Loader logo or URL not found");
            return
        }
        this.tl = gsapWithCSS.timeline({
            paused: !0
        }), this.playhead = {
            frame: 0
        }, this.loaderAnimation = Lottie.loadAnimation({
            container: this.loaderLogo,
            renderer: "svg",
            loop: !1,
            autoplay: !1,
            path: this.url
        }), this.navAnimation = Lottie.loadAnimation({
            container: this.navLogo,
            renderer: "svg",
            loop: !1,
            autoplay: !1,
            path: this.url
        }), this.rightLogoWrapper.innerHTML = "", this.rightAnimation = Lottie.loadAnimation({
            container: this.rightLogoWrapper,
            renderer: "svg",
            loop: !1,
            autoplay: !1,
            path: this.url
        }), this.loaderAnimation.addEventListener("DOMLoaded", () => {
            this.isInner ? this.loaderAnimation.goToAndStop(this.COMPLETION_END_FRAME, !0) : this.init()
        }), this.navAnimation.addEventListener("DOMLoaded", () => {
            this.navAnimation.goToAndStop(this.COMPLETION_END_FRAME, !0), gsapWithCSS.set(this.navLogo, {
                opacity: 0
            })
        }), this.rightAnimation.addEventListener("DOMLoaded", () => {
            this.rightAnimation.goToAndStop(this.COMPLETION_END_FRAME, !0), gsapWithCSS.set(this.rightLogoWrapper, {
                opacity: 0
            })
        })
    }
    init() {
        this.tl.to(this.playhead, {
            frame: this.LOADING_END_FRAME,
            duration: this.LOADING_END_FRAME / this.ANIMATION_FPS,
            ease: "none",
            onUpdate: () => this.loaderAnimation.goToAndStop(Math.floor(this.playhead.frame), !0),
            onComplete: () => {
                this.completeCalled || this.complete()
            }
        }), this.tl.play()
    }
    complete() {
        this.completeCalled = !0, this.texturesLoaded && this.playCompletionAnimation()
    }
    playCompletionAnimation() {
        gsapWithCSS.timeline({
            onComplete: () => {
                this.loaderAnimation.goToAndStop(this.COMPLETION_END_FRAME, !0), this.performTransition()
            }
        }).to(this.playhead, {
            frame: this.COMPLETION_END_FRAME,
            duration: (this.COMPLETION_END_FRAME - this.COMPLETION_START_FRAME) / this.ANIMATION_FPS,
            ease: "none",
            onStart: () => {
                this.playhead.frame = this.COMPLETION_START_FRAME
            },
            onUpdate: () => this.loaderAnimation.goToAndStop(Math.floor(this.playhead.frame), !0)
        })
    }
    positionLoaderLogo() {
        const e = () => {
            if (!this.navLogo) return;
            const r = this.loaderLogo.getBoundingClientRect(),
                i = this.navLogo.getBoundingClientRect(),
                s = i.left - r.left,
                n = i.top - r.top;
            window.innerWidth < 768 ? gsapWithCSS.set(this.loaderLogo, {
                x: 0,
                y: n
            }) : gsapWithCSS.set(this.loaderLogo, {
                x: s,
                y: n
            })
        };
        this.navLogo ? e() : setTimeout(e, 100)
    }
    performTransition() {
        if (this.transitionComplete) return;
        this.transitionComplete = !0, gsapWithCSS.set(this.nav, {
            autoAlpha: 1,
            zIndex: 13
        }), gsapWithCSS.set(this.main, {
            autoAlpha: 1
        });
        const e = gsapWithCSS.timeline();
        e.set(this.loaderLogo, {
            opacity: 0
        }), e.set([this.navLogo, this.rightLogoWrapper], {
            opacity: 1
        }, 0), e.to(this.loader, {
            opacity: 0,
            duration: .4,
            onStart: () => this.loader.classList.add("hidden")
        }, .1)
    }
    playReverse() {
        if (!this.transitionComplete) return;
        [this.navAnimation, this.rightAnimation].forEach(r => {
            if (!r) return;
            r.goToAndStop(this.COMPLETION_END_FRAME, !0);
            const i = this.COMPLETION_END_FRAME - this.REVERSE_START_FRAME;
            gsapWithCSS.to(r, {
                currentFrame: this.REVERSE_START_FRAME,
                duration: i / this.PLAYBACK_FPS,
                ease: "power2.out",
                onUpdate: () => {
                    r.goToAndStop(Math.round(r.currentFrame), !0)
                }
            })
        })
    }
    playForward() {
        if (!this.transitionComplete) return;
        [this.navAnimation, this.rightAnimation].forEach(r => {
            if (!r) return;
            r.goToAndStop(this.REVERSE_START_FRAME, !0);
            const i = this.COMPLETION_END_FRAME - this.REVERSE_START_FRAME;
            gsapWithCSS.to(r, {
                currentFrame: this.COMPLETION_END_FRAME,
                duration: i / this.PLAYBACK_FPS,
                ease: "power2.out",
                onUpdate: () => {
                    r.goToAndStop(Math.round(r.currentFrame), !0)
                }
            })
        })
    }
}
const Loader$1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Loader
}, Symbol.toStringTag, {
    value: "Module"
}));
export {
    Loader as L, Lottie as a, getDefaultExportFromCjs as b, Loader$1 as c, getGlobalMatrix as g
};