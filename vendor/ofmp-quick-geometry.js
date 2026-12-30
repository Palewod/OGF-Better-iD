// OFMP 68d8295b, Copyright (c) 2026 ofoa, MIT (licenses/ofmp.txt).
var ogfOfmpGeometry = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // entry.mjs
  var entry_exports = {};
  __export(entry_exports, {
    arcSweep: () => arcSweep,
    eulerEnd: () => eulerEnd,
    quickContinuationPreviews: () => quickContinuationPreviews,
    quickRayEnd: () => quickRayEnd,
    quickSegment: () => quickSegment,
    quickSnap: () => quickSnap
  });

  // src/editor/geometry/alignment/transition-length.js
  function transitionLength(delta, control) {
    const change = Math.abs(delta);
    if (typeof control === "number") return change / control;
    if (control.transitionControl === "length") {
      const { maximumTransitionLength: limit, minimumRadius } = control;
      return Math.min(limit, change * minimumRadius * limit);
    }
    return change / control.curvatureRate;
  }

  // src/editor/geometry/alignment/radius-step.js
  function steppedRadius(radius, step, minimum = 0) {
    if (!step) return Math.max(radius, minimum);
    const count = Math.max(1, Math.ceil(minimum / step - 1e-10), Math.round(radius / step));
    return Number((count * step).toPrecision(14));
  }

  // src/editor/geometry/engineering-alignment.js
  var TAU = Math.PI * 2;
  var positive = (angle) => (angle % TAU + TAU) % TAU;
  var isCircularGuide = (guide) => guide?.type === "circle" || guide?.type === "arc";
  function arcSweep(guide) {
    return guide.clockwise ? positive(guide.endAngle - guide.startAngle) : positive(guide.startAngle - guide.endAngle);
  }
  function angleOnArc(guide, angle) {
    if (guide.type !== "arc") return true;
    const along = guide.clockwise ? positive(angle - guide.startAngle) : positive(guide.startAngle - angle);
    return along <= arcSweep(guide) + 1e-7;
  }

  // src/editor/geometry/engineering-connector.js
  var TAU2 = Math.PI * 2;
  var GL = [
    [-0.9602898564975363, 0.1012285362903763],
    [-0.7966664774136267, 0.2223810344533745],
    [-0.525532409916329, 0.3137066458778873],
    [-0.1834346424956498, 0.362683783378362],
    [0.1834346424956498, 0.362683783378362],
    [0.525532409916329, 0.3137066458778873],
    [0.7966664774136267, 0.2223810344533745],
    [0.9602898564975363, 0.1012285362903763]
  ];
  var length = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  function guidePose(guide, parameter, direction2 = 1) {
    if (guide.type === "spiral") {
      const pieces = guide.pieces || [];
      const total2 = pieces.reduce((sum, piece) => sum + piece.length, 0);
      if (!pieces.length || !guide.points?.length) return null;
      const first = guide.points[0], next = guide.points[1] || first;
      const firstStep = length(first, next), initial = pieces[0];
      let pose = guide.startPose || {
        x: first.x,
        y: first.y,
        angle: Math.atan2(next.y - first.y, next.x - first.x) - initial.k0 * firstStep / 2 - (initial.k1 - initial.k0) * firstStep ** 2 / (6 * initial.length)
      };
      if (parameter < 0 || parameter > total2) {
        const edge = parameter < 0 ? guidePose(guide, 0) : guidePose(guide, total2);
        const delta = parameter < 0 ? parameter : parameter - total2;
        pose = {
          x: edge.x + Math.cos(edge.angle) * delta,
          y: edge.y + Math.sin(edge.angle) * delta,
          angle: edge.angle,
          curvature: edge.curvature
        };
      } else {
        let remaining = parameter;
        for (const piece of pieces) {
          const step = Math.min(remaining, piece.length);
          if (step > 0) pose = eulerEnd(
            pose,
            step,
            piece.k0,
            piece.k0 + (piece.k1 - piece.k0) * step / piece.length
          );
          if (remaining <= piece.length) {
            pose = { ...pose, curvature: piece.k0 + (piece.k1 - piece.k0) * step / piece.length };
            break;
          }
          remaining -= piece.length;
        }
      }
      return {
        ...pose,
        angle: pose.angle + (direction2 < 0 ? Math.PI : 0),
        curvature: pose.curvature * direction2
      };
    }
    if (isCircularGuide(guide)) {
      const angle = parameter / guide.radius;
      return {
        x: guide.center.x + guide.radius * Math.cos(angle),
        y: guide.center.y + guide.radius * Math.sin(angle),
        angle: angle + direction2 * Math.PI / 2,
        curvature: direction2 / guide.radius
      };
    }
    const d = length(guide.a, guide.b);
    if (d < 1e-9) return null;
    const ux = (guide.b.x - guide.a.x) / d;
    const uy = (guide.b.y - guide.a.y) / d;
    return {
      x: guide.a.x + ux * parameter,
      y: guide.a.y + uy * parameter,
      angle: Math.atan2(uy, ux) + (direction2 < 0 ? Math.PI : 0),
      curvature: 0
    };
  }
  function guideContains(guide, parameter, tolerance = 1e-5) {
    if (guide.type === "spiral") return parameter >= -tolerance && parameter <= guide.pieces.reduce((sum, piece) => sum + piece.length, 0) + tolerance;
    if (guide.type === "circle") return true;
    if (guide.type === "arc") return angleOnArc(guide, parameter / guide.radius);
    return parameter >= -tolerance && parameter <= length(guide.a, guide.b) + tolerance;
  }
  function eulerEnd(start, distance2, k0, k1) {
    const count = Math.max(1, Math.ceil(distance2 * Math.max(Math.abs(k0), Math.abs(k1)) / Math.PI));
    let x = start.x, y = start.y;
    for (let segment = 0; segment < count; segment++) {
      const from = distance2 * segment / count, to = distance2 * (segment + 1) / count;
      for (const [node, weight] of GL) {
        const s = from + (node + 1) * (to - from) / 2;
        const angle = start.angle + k0 * s + (k1 - k0) * s * s / (2 * distance2);
        x += weight * (to - from) * Math.cos(angle) / 2;
        y += weight * (to - from) * Math.sin(angle) / 2;
      }
    }
    return { x, y, angle: start.angle + distance2 * (k0 + k1) / 2 };
  }

  // src/editor/geometry/engineering-quick.js
  var TAU3 = 2 * Math.PI;
  var EPS = 1e-6;
  var point = ({ x, y }) => ({ x, y });
  var minus = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
  var direction = (angle) => ({ x: Math.cos(angle), y: Math.sin(angle) });
  var dot = (a, b) => a.x * b.x + a.y * b.y;
  var cross = (a, b) => a.x * b.y - a.y * b.x;
  var bearing = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
  var distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  var positive2 = (angle) => (angle % TAU3 + TAU3) % TAU3;
  var wrap = (angle) => Math.atan2(Math.sin(angle), Math.cos(angle));
  var FREE_SWEEP = Math.PI + 1e-6;
  function advance(pose, length2, curvature) {
    if (length2 <= EPS) return pose;
    const k = pose.curvature;
    if (k !== curvature)
      return { ...eulerEnd(pose, length2, k, curvature), curvature };
    const angle = pose.angle + k * length2;
    const chord = k ? 2 * Math.sin(k * length2 / 2) / k : length2;
    const u = direction((pose.angle + angle) / 2);
    return { x: pose.x + chord * u.x, y: pose.y + chord * u.y, angle, curvature };
  }
  function add(route, length2, curvature) {
    if (length2 <= EPS) return;
    const start = route.end;
    const end = advance(start, length2, curvature);
    route.pieces.push({ start, end, length: length2 });
    route.end = end;
  }
  var quickTransition = (delta, options) => transitionLength(
    delta,
    options.transitionControl === "length" ? { ...options, minimumRadius: options.radius } : options.rate
  );
  function approach(start, k, options, relaxTurn = false) {
    const route = { end: start, pieces: [] };
    const from = start.curvature;
    const change = (target) => {
      const initial = route.end.curvature;
      const length2 = quickTransition(target - initial, options);
      const limit = Math.PI / Math.abs(initial + target);
      if (length2 > limit + 1e-10 && !relaxTurn) return false;
      add(route, Math.min(length2, limit), target);
      return true;
    };
    if (from * k < 0) {
      if (!change(0)) return null;
      add(route, options.tangent, 0);
    }
    return change(k) ? route : null;
  }
  var transitionHeading = (a, b, options) => a * b < 0 ? (a * quickTransition(a, options) + b * quickTransition(b, options)) / 2 : (a + b) * quickTransition(b - a, options) / 2;
  function centerOf(pose) {
    const u = direction(pose.angle);
    return { x: pose.x - u.y / pose.curvature, y: pose.y + u.x / pose.curvature };
  }
  function arcTo(route, target, maximum = FREE_SWEEP) {
    const start = route.end, delta = minus(target, start);
    if (Math.hypot(delta.x, delta.y) < 1e-6) return { ...route, sweep: 0 };
    const tangent = direction(start.angle);
    const k = start.curvature;
    const sweep = positive2(Math.sign(k) * Math.atan2(k * dot(tangent, delta), 1 - k * cross(tangent, delta)));
    if (sweep > maximum) return null;
    add(route, sweep / Math.abs(start.curvature), start.curvature);
    return { ...route, sweep };
  }
  function bisect(lower, upper, measure) {
    let left = lower, right = upper;
    const sign = Math.sign(measure(left));
    if (!sign) return left;
    if (!measure(right)) return right;
    for (let i = 0; i < 52; i++) {
      const middle = (left + right) / 2;
      const value = measure(middle);
      if (!value || middle === left || middle === right) return middle;
      if (Math.sign(value) === sign) left = middle;
      else right = middle;
    }
    return (left + right) / 2;
  }
  function roots(limit, evaluate, knots = []) {
    const result = [];
    let left = 0, previous = evaluate(0);
    const divisions = [.../* @__PURE__ */ new Set([
      ...knots.filter((k) => k > 0 && k < limit),
      ...Array.from({ length: 48 }, (_, i) => limit * ((i + 1) / 48) ** 2)
    ])].sort((a, b) => a - b);
    for (const right of divisions) {
      const value = evaluate(right);
      if (Number.isFinite(value)) {
        if (Math.abs(value) < 1e-9) result.push(right);
        if (Number.isFinite(previous) && value * previous < 0) {
          let lo = left, hi = right;
          for (let j = 0; j < 42; j++) {
            const mid = (lo + hi) / 2;
            if (evaluate(mid) * previous > 0) lo = mid;
            else hi = mid;
          }
          result.push((lo + hi) / 2);
        }
      }
      left = right;
      previous = value;
    }
    return result;
  }
  var total = (route) => route.pieces.reduce((sum, piece) => sum + piece.length, 0);
  function engineeringTrafficScore(pose, inside, drivingSide) {
    if (pose.flow) return 4 * pose.flow;
    if (!pose.road) return 0;
    const u = direction(pose.angle);
    for (const p of inside) {
      const side = cross(u, minus(p, pose));
      if (Math.abs(side) > 1e-4) return Math.sign(side) * (drivingSide === "left" ? -1 : 1);
    }
    return 0;
  }
  function best(routes, options = {}) {
    const score = (route) => {
      const { pieces } = route;
      const first = { ...route.source, ...pieces[0].start };
      const atEnd = route.target && { ...route.target, angle: route.end.angle };
      const forward = engineeringTrafficScore(first, pieces.map(({ end }) => end), options.drivingSide);
      return forward + (atEnd ? engineeringTrafficScore(
        atEnd,
        pieces.slice().reverse().map(({ start }) => start),
        options.drivingSide
      ) : 0);
    };
    const major = (route) => Number(Math.max(route.sweep, route.arcSweep || 0) > FREE_SWEEP);
    const order = options.branch === "large" ? 1 : -1;
    return routes.map((route) => ({ route, length: total(route), traffic: score(route) })).sort((a, b) => (options.branch === "auto" ? b.traffic - a.traffic : 0) || order * (major(b.route) - major(a.route)) || (a.route.contactShift || 0) - (b.route.contactShift || 0) || order * ((b.route.arcSweep ?? b.route.sweep) - (a.route.arcSweep ?? a.route.sweep)) || a.length - b.length)[0]?.route;
  }
  function freeRoutes(starts, target, options, limit, lock = null) {
    const routes = [];
    for (const start of starts) {
      const straight = !lock && approach(start, 0, options);
      if (straight) {
        const delta = minus(target, straight.end), u = direction(straight.end.angle);
        if (dot(u, delta) > EPS && Math.abs(cross(u, delta)) < EPS) {
          add(straight, dot(u, delta), 0);
          routes.push({ ...straight, sweep: 0 });
        }
      }
      for (const sign of [-1, 1]) {
        const prefixAt = (abs) => approach(start, sign * (abs || 1e-14), options);
        const fit = (abs) => {
          const prefix = prefixAt(abs);
          if (!prefix) return NaN;
          const delta = minus(target, prefix.end);
          return sign * abs * dot(delta, delta) - 2 * cross(direction(prefix.end.angle), delta);
        };
        const from = Math.abs(start.curvature);
        const squared = sign * start.curvature < 0 ? 0 : from ** 2;
        const lower = Math.sqrt(Math.max(0, squared - Math.PI * options.rate));
        const upper = Math.min(limit, Math.sqrt(squared + Math.PI * options.rate));
        const take = (abs) => {
          if (abs < 1e-10) return false;
          const prefix = prefixAt(abs);
          if (!prefix) return false;
          const route = arcTo(prefix, target, options.branch === "large" ? TAU3 - 1e-5 : FREE_SWEEP);
          if (!route?.pieces.length || distance(route.end, target) >= 1e-4) return false;
          routes.push(route);
          return true;
        };
        if (lock) {
          take(1 / lock);
          continue;
        }
        if (upper < lower) continue;
        const left = fit(lower), right = fit(upper);
        if (!Number.isFinite(left) || !Number.isFinite(right)) continue;
        if (Math.abs(left) < 1e-7 && take(lower) || Math.abs(right) < 1e-7 && take(upper) || left * right < 0 && take(bisect(lower, upper, fit))) continue;
        const intervals = squared && from > lower && from < upper ? [lower, from, upper] : [lower, upper];
        for (let i = 1; i < intervals.length; i++) {
          const a = intervals[i - 1], b = intervals[i];
          const first = prefixAt(a).end, last = prefixAt(b).end;
          const axis = minus(last, first);
          if (dot(axis, axis) < 1e-14) continue;
          const station = (k) => dot(minus(prefixAt(k).end, target), axis);
          if (station(a) > 0 || station(b) < 0) continue;
          const prefix = prefixAt(bisect(a, b, station));
          if (prefix.pieces.length && distance(prefix.end, target) < 1e-6) {
            routes.push({ ...prefix, sweep: 0 });
            break;
          }
        }
      }
    }
    return routes;
  }
  function connectionShape(start, target, k, winding, options) {
    const lead = approach(start, k, options);
    const tail = approach(reversePose(target), -k, options);
    if (!lead || !tail) return null;
    const turn = wrap(target.angle - start.angle) + winding * TAU3;
    const used = lead.end.angle - start.angle - (tail.end.angle - target.angle - Math.PI);
    const sweep = (turn - used) * Math.sign(k);
    if (sweep < -EPS || sweep >= TAU3 - EPS) return null;
    add(lead, sweep / Math.abs(k), k);
    for (const piece of [...tail.pieces].reverse())
      add(lead, piece.length, -piece.start.curvature);
    return { ...lead, sweep: Math.abs(turn), arcSweep: Math.max(0, sweep), target };
  }
  function reversePose({ angle, curvature, ...p }) {
    return {
      ...p,
      angle: angle + Math.PI,
      curvature: -curvature,
      flow: -(p.flow || 0),
      ...p.contact && { contact: { ...p.contact, direction: -p.contact.direction } }
    };
  }
  function shiftedPose(pose, shift) {
    const { guide, previous, parameter, direction: direction2 } = pose.contact;
    const at = parameter + shift;
    if (previous) {
      if (at < previous.min || at > previous.max) return null;
      const next2 = advance(previous.piece.start, at, previous.piece.start.curvature);
      return {
        ...pose,
        ...next2,
        angle: next2.angle + (direction2 < 0 ? Math.PI : 0),
        curvature: next2.curvature * direction2,
        contact: { ...pose.contact, parameter: at }
      };
    }
    if (!guideContains(guide, at)) return null;
    const next = guidePose(guide, at, direction2);
    return next && { ...pose, ...next, contact: { guide, parameter: at, direction: direction2 } };
  }
  function overlapLength(pose, travel, length2) {
    const contact = pose.contact;
    if (contact?.guide?.type !== "line") return 0;
    const { a, b } = contact.guide;
    const available = travel * contact.direction > 0 ? distance(a, b) - contact.parameter : contact.parameter;
    return Math.max(0, Math.min(length2, available));
  }
  function shoot(shape, first, second, stepFirst, stepSecond) {
    let route = shape(first, second);
    for (let i = 0; route && i < 20; i++) {
      const error = minus(route.end, route.target);
      const gap = Math.hypot(error.x, error.y);
      if (gap < 1e-5) return { route, second };
      const x = shape(first + stepFirst, second);
      const y = shape(first, second + stepSecond);
      const otherX = x || shape(first - stepFirst, second);
      const otherY = y || shape(first, second - stepSecond);
      if (!otherX || !otherY) break;
      const u = minus(minus(otherX.end, otherX.target), error);
      const v = minus(minus(otherY.end, otherY.target), error);
      const divisor = cross(u, v);
      if (Math.abs(divisor) < 1e-13) break;
      const dx = -(x ? stepFirst : -stepFirst) * cross(error, v) / divisor;
      const dy = -(y ? stepSecond : -stepSecond) * cross(u, error) / divisor;
      let improved = false;
      for (const scale of [1, 0.5, 0.25, 0.125, 0.0625]) {
        const nextX = Math.min(1, first + dx * scale), nextY = second + dy * scale;
        const next = shape(nextX, nextY);
        if (!next || distance(next.end, next.target) >= gap) continue;
        first = nextX;
        second = nextY;
        route = next;
        improved = true;
        break;
      }
      if (!improved) break;
    }
    return null;
  }
  function slidingRoutes(starts, ends, options, limit, span) {
    const result = [];
    const spanLimit = Math.max(2 * span, options.tangent * 2);
    for (const start of starts) for (const end of ends) {
      if (!end.contact) continue;
      const determinant = cross(direction(start.angle), direction(end.angle));
      if (Math.abs(determinant) < EPS && !start.curvature && !end.curvature) {
        for (const offset of [span / 4, span / 2, span, -span / 4, -span / 2]) {
          const target = shiftedPose(end, offset * end.contact.direction);
          if (!target) continue;
          for (const route of terminalRoutes([start], [target], options, limit, null))
            result.push({ ...route, contactShift: Math.abs(offset) });
        }
      }
      for (const sign of [-1, 1]) {
        const small = wrap(end.angle - start.angle);
        const winding = options.branch === "large" && small * sign < -EPS ? sign : 0;
        const shape = (fraction, offset) => {
          if (!(fraction > 1e-8 && fraction <= 1) || Math.abs(offset) > spanLimit) return null;
          const target = shiftedPose(end, offset);
          return target && connectionShape(start, target, sign * fraction * limit, winding, options);
        };
        for (const seed of [1, 0.7, 0.35, 0.12, 0.03]) {
          const fit = shoot(shape, seed, 0, 1e-5, Math.max(2e-3, span * 1e-5));
          if (fit) result.push({ ...fit.route, source: start, contactShift: Math.abs(fit.second) });
        }
      }
    }
    return result;
  }
  function compoundRoutes(starts, ends, options, limit) {
    const routes = [];
    for (const start of starts) for (const target of ends) {
      const chord = bearing(start, target);
      for (const bias of [-0.7, -0.35, 0, 0.35, 0.7]) {
        const heading = chord + bias;
        const firstTurn = wrap(heading - start.angle), secondTurn = wrap(target.angle - heading);
        if (firstTurn * secondTurn >= 0 || Math.abs(firstTurn) + Math.abs(secondTurn) > Math.PI) continue;
        const shape = (a, b) => {
          if (!(a > 1e-6 && a <= 1 && b > 1e-6 && b <= 1)) return null;
          const middle = { ...start, angle: heading, curvature: 0 };
          const lead = connectionShape(start, middle, Math.sign(firstTurn) * a * limit, 0, options);
          if (!lead) return null;
          add(lead, options.tangent, 0);
          const tail = connectionShape(lead.end, target, Math.sign(secondTurn) * b * limit, 0, options);
          if (!tail) return null;
          return {
            pieces: [...lead.pieces, ...tail.pieces],
            end: tail.end,
            source: start,
            target,
            sweep: Math.abs(firstTurn) + Math.abs(secondTurn)
          };
        };
        for (const seed of [1, 0.65, 0.3]) {
          const fit = shoot(shape, seed, seed, 1e-5, 1e-5);
          if (fit) {
            routes.push(fit.route);
            break;
          }
        }
      }
    }
    return routes;
  }
  var RATE_RANGE = Math.log(2);
  var curvatureLimit = (rate, poses) => Math.sqrt(Math.PI * rate + Math.max(0, ...poses.map((pose) => pose.curvature ** 2)));
  function reverseRoute(route) {
    const pieces = [...route.pieces].reverse().map((piece) => ({ start: reversePose(piece.end), end: reversePose(piece.start), length: piece.length }));
    if (route.target?.contact)
      pieces[0].start = { ...pieces[0].start, ...reversePose(route.target) };
    return {
      ...route,
      pieces,
      end: pieces.at(-1).end,
      source: pieces[0].start,
      target: pieces.at(-1).end
    };
  }
  function rateRoutes(starts, ends, options) {
    if (options.transitionControl === "length") return [];
    const routes = [];
    for (const start of starts) for (const target of ends) {
      const turn = wrap(target.angle - start.angle);
      for (const sign of [-1, 1]) for (const winding of turn * sign < -EPS ? [0, sign] : [0]) {
        if (winding && options.branch === "small") continue;
        const shape = (fraction, logRate) => {
          if (!(fraction > 1e-8 && fraction <= 1) || Math.abs(logRate) > RATE_RANGE) return null;
          const rate = options.rate * Math.exp(logRate);
          const k = sign * fraction * curvatureLimit(rate, [start, target]);
          const route = connectionShape(start, target, k, winding, { ...options, rate });
          return route && { ...route, rate, source: start };
        };
        for (const seed of [0.82, 0.5, 0.18, 0.05]) {
          const fit = shoot(shape, seed, 0, 1e-5, 1e-5);
          if (fit) routes.push(fit.route);
        }
      }
    }
    return routes;
  }
  function nearestRate(options, solve, bestChange = Infinity) {
    if (options.transitionControl === "length") return null;
    let chosen;
    for (const direction2 of [1, -1]) {
      let lower = 0;
      for (const magnitude of [0.08, 0.2, 0.4, RATE_RANGE]) {
        let upper = magnitude;
        let rate = options.rate * Math.exp(direction2 * upper);
        let route = solve({ ...options, rate });
        if (!route) {
          lower = upper;
          continue;
        }
        for (let i = 0; i < 9; i++) {
          const middle = (lower + upper) / 2;
          const nextRate = options.rate * Math.exp(direction2 * middle);
          const next = solve({ ...options, rate: nextRate });
          if (next) {
            upper = middle;
            route = next;
            rate = nextRate;
          } else lower = middle;
        }
        const change = Math.abs(rate - options.rate);
        if (change < bestChange) {
          chosen = { ...route, rate };
          bestChange = change;
        }
        break;
      }
    }
    return chosen;
  }
  function terminalRoutes(starts, ends, options, limit, lock) {
    const routes = [];
    for (const start of starts) for (const target of ends) {
      const a = direction(start.angle), b = direction(target.angle);
      const determinant = cross(a, b);
      if (Math.abs(start.curvature - target.curvature) < 1e-10 && start.curvature && (!lock || Math.abs(start.curvature * lock) - 1 < 1e-8)) {
        const route = arcTo({ end: start, pieces: [] }, target);
        if (route && distance(route.end, target) < 1e-5 && Math.abs(wrap(route.end.angle - target.angle)) < 1e-6)
          routes.push({ ...route, target });
      }
      if (Math.abs(determinant) < EPS) {
        if (!lock && dot(a, b) > 0 && !start.curvature && !target.curvature) {
          const delta = minus(target, start), along = dot(a, delta), side = cross(a, delta);
          if (along > EPS && Math.abs(side) < EPS) {
            const route = { end: start, pieces: [], sweep: 0 };
            add(route, along, 0);
            routes.push({ ...route, target });
          } else if (along > EPS) {
            const sign = Math.sign(side);
            const upper = Math.min(limit, Math.sqrt(options.rate * Math.PI / 2));
            for (const fraction of [1, 0.8, 0.6, 0.4, 0.25, 0.125, 0.0625]) {
              const abs = upper * fraction;
              const k = sign * abs, transition = quickTransition(abs, options);
              const minimumAngle = abs * transition;
              const offset = (turn) => {
                const route2 = { end: start, pieces: [], sweep: turn * 2 };
                for (const curvature of [k, -k]) {
                  add(route2, transition, curvature);
                  add(route2, (turn - minimumAngle) / abs, curvature);
                  add(route2, transition, 0);
                  if (curvature === k) add(route2, options.tangent, 0);
                }
                return route2;
              };
              let lo = minimumAngle, hi = Math.PI / 2;
              const lateral = (turn) => sign * cross(a, minus(offset(turn).end, start));
              if (lo >= hi || lateral(lo) > Math.abs(side) || lateral(hi) < Math.abs(side)) continue;
              for (let i = 0; i < 36; i++) {
                const mid = (lo + hi) / 2;
                if (lateral(mid) < Math.abs(side)) lo = mid;
                else hi = mid;
              }
              const route = offset((lo + hi) / 2);
              const extra = dot(a, minus(target, route.end));
              if (extra >= -EPS) {
                add(route, extra, 0);
                routes.push({ ...route, target });
              }
            }
          }
        }
      }
      const angleChange = wrap(target.angle - start.angle);
      for (const sign of [-1, 1]) for (const winding of angleChange * sign < -EPS ? [0, sign] : [0]) {
        const turn = angleChange + winding * TAU3;
        const shape = (abs, origin = start) => abs >= 1e-10 ? connectionShape(origin, target, abs * sign, winding, options) : null;
        const probes = /* @__PURE__ */ new Map();
        const at = (abs) => {
          if (!probes.has(abs)) probes.set(abs, shape(abs));
          return probes.get(abs);
        };
        const residual = (abs, axis) => {
          const k = abs || 1e-9;
          const route = at(k);
          return route ? k * cross(axis, minus(target, route.end)) : NaN;
        };
        const turnBudget = (abs) => {
          const k = abs * sign;
          return sign * (turn - transitionHeading(start.curvature, k, options) - transitionHeading(k, target.curvature, options));
        };
        const knots = [
          Math.abs(start.curvature),
          Math.abs(target.curvature),
          ...!lock ? roots(limit, turnBudget, [Math.abs(start.curvature), Math.abs(target.curvature)]).flatMap((k) => [k * (1 - 1e-8), k * (1 + 1e-8)]) : []
        ];
        const trials = lock ? [1 / lock] : [
          limit,
          ...roots(limit, (k) => residual(k, a), knots),
          ...roots(limit, (k) => residual(k, b), knots)
        ];
        for (const abs of trials) {
          const base = at(abs);
          if (!base) continue;
          const rest = minus(target, base.end);
          const parallel = Math.abs(determinant) < EPS;
          if (parallel && Math.abs(cross(a, rest)) > 1e-5) continue;
          const along = dot(a, rest);
          const sameDirection = dot(a, b) > 0;
          const useEndTangent = parallel && sameDirection && start.curvature && !target.curvature;
          const before = parallel ? useEndTangent ? 0 : Math.max(0, along) : cross(rest, b) / determinant;
          const after = parallel ? useEndTangent ? along : sameDirection ? Math.min(0, along) : Math.max(0, -along) : cross(a, rest) / determinant;
          if (before < -EPS || after < -EPS || start.curvature && before > EPS || target.curvature && after > EPS) continue;
          const lead = { end: start, pieces: [] };
          add(lead, before, 0);
          const route = shape(abs, lead.end);
          route.pieces.unshift(...lead.pieces);
          add(route, after, 0);
          const hiddenStart = overlapLength(start, 1, before);
          if (hiddenStart > EPS) {
            const piece = route.pieces[0];
            if (piece.length - hiddenStart <= EPS) route.pieces.shift();
            else route.pieces[0] = {
              ...piece,
              start: advance(start, hiddenStart, 0),
              length: piece.length - hiddenStart
            };
          }
          const hiddenEnd = overlapLength(target, -1, after);
          if (hiddenEnd > EPS) {
            const piece = route.pieces.at(-1);
            if (piece.length - hiddenEnd <= EPS) route.pieces.pop();
            else route.pieces[route.pieces.length - 1] = {
              ...piece,
              end: advance(piece.start, piece.length - hiddenEnd, 0),
              length: piece.length - hiddenEnd
            };
            route.end = route.pieces.at(-1)?.end || start;
          }
          routes.push({ ...route, source: start, target, contactShift: hiddenStart + hiddenEnd });
        }
      }
    }
    return routes;
  }
  function quickSnap(starts, target, options, tolerance, lock) {
    if (options.transitionControl === "length")
      options = { ...options, rate: 1 / (options.radius * options.maximumTransitionLength) };
    let best2 = null;
    const test = (p, kind, start) => {
      const d = distance(p, target);
      const priority = options.branch === "auto" ? start.flow || 0 : 0;
      if (d <= tolerance && (!best2 || priority > best2.priority || priority === best2.priority && d < best2.d)) best2 = { ...p, kind, d, priority };
    };
    for (const start of starts) {
      const straight = !lock && approach(start, 0, options);
      if (straight) {
        const u = direction(straight.end.angle);
        const along = dot(u, minus(target, straight.end));
        if (along > EPS) test({
          x: straight.end.x + u.x * along,
          y: straight.end.y + u.y * along
        }, "quick-line", start);
      }
      for (const sign of [-1, 1]) {
        const radius = lock || options.radius;
        const route = approach(start, sign / radius, options, !!lock);
        if (!route || distance(route.end, target) < EPS) continue;
        const center = centerOf(route.end);
        const radial = bearing(center, target);
        const sweep = positive2(sign * (radial - bearing(center, route.end)));
        const maximum = options.branch === "large" ? Math.PI * 1.95 : FREE_SWEEP;
        if (sweep > EPS && sweep < maximum)
          test({ x: center.x + radius * Math.cos(radial), y: center.y + radius * Math.sin(radial) }, "quick-radius", start);
        else if (lock) for (const bound of [1e-4, maximum]) {
          const angle = bearing(center, route.end) + sign * bound;
          test({ x: center.x + radius * Math.cos(angle), y: center.y + radius * Math.sin(angle) }, "quick-radius", start);
        }
      }
    }
    return best2;
  }
  function pointOnPiece(piece, length2) {
    const { start, end } = piece;
    return advance(start, length2, start.curvature + (end.curvature - start.curvature) * length2 / piece.length);
  }
  function nearestLength(piece, target) {
    const { start, end, length: length2 } = piece;
    if (!start.curvature && !end.curvature)
      return Math.max(0, Math.min(length2, dot(direction(start.angle), minus(target, start))));
    if (start.curvature === end.curvature) {
      const center = centerOf(start);
      const s = positive2(Math.sign(start.curvature) * (bearing(center, target) - bearing(center, start))) / Math.abs(start.curvature);
      return s <= length2 ? s : distance(start, target) < distance(end, target) ? 0 : length2;
    }
    const error = (s) => distance(pointOnPiece(piece, s), target);
    let best2 = 0;
    for (let i = 1; i <= 12; i++) if (error(length2 * i / 12) < error(best2)) best2 = length2 * i / 12;
    return minimize(Math.max(0, best2 - length2 / 12), Math.min(length2, best2 + length2 / 12), error);
  }
  function minimize(lo, hi, score) {
    for (let i = 0; i < 20; i++) {
      const a = (2 * lo + hi) / 3, b = (lo + 2 * hi) / 3;
      if (score(a) <= score(b)) hi = b;
      else lo = a;
    }
    return (lo + hi) / 2;
  }
  function prefixOf(route, length2) {
    const result = {
      end: route.pieces[0].start,
      pieces: [],
      previous: route.previous,
      rate: route.rate,
      fallback: "projected"
    };
    for (const piece of route.pieces) {
      if (length2 >= piece.length) {
        result.pieces.push(piece);
        result.end = piece.end;
        length2 -= piece.length;
      } else {
        const end = pointOnPiece(piece, length2);
        if (length2 > EPS) result.pieces.push({ ...piece, end, length: length2 });
        result.end = end;
        break;
      }
    }
    return result;
  }
  function trackPreview(route, target, budget) {
    const last = route.pieces.at(-1);
    const base = total(route) - last.length;
    const sweepLimit = last.start.curvature === last.end.curvature && last.end.curvature ? Math.max(last.length, Math.PI / Math.abs(last.end.curvature)) : Infinity;
    const maxLength = last.start.curvature === last.end.curvature ? Math.min(last.length + budget, sweepLimit) : last.length;
    const extended = { ...last, length: maxLength };
    if (maxLength !== last.length) extended.end = pointOnPiece(extended, maxLength);
    const at = Math.min(maxLength, Math.max(EPS * 2, last.length - budget, nearestLength(extended, target)));
    return prefixOf({ ...route, pieces: [...route.pieces.slice(0, -1), extended] }, base + at);
  }
  function sameGeometry(a, b) {
    const al = total(a), bl = total(b);
    return Math.max(Math.abs(al - bl) / 2, ...[0, 0.25, 0.5, 0.75, 1].map((t) => distance(prefixOf(a, t * al).end, prefixOf(b, t * bl).end)));
  }
  function projectContinuation(starts, target, options, lock) {
    let nearest = null, nearestScore = Infinity;
    const span = Math.min(...starts.map((pose) => distance(pose, target)));
    const minLength = Math.max(EPS * 10, Math.min(0.15, span / 15));
    const consider = (route) => {
      if (!route.pieces.length) return Infinity;
      const score = distance(route.end, target);
      if (score < nearestScore) {
        nearest = route;
        nearestScore = score;
      }
      return score;
    };
    for (const start of starts) {
      const along = (k, maxAngle2) => {
        const route = approach(start, k, options, !!lock);
        if (!route) return Infinity;
        const length2 = k ? Math.min(maxAngle2 / Math.abs(k), 4 * span + options.tangent) : Math.max(minLength, 2 * span + options.tangent);
        const piece = { start: route.end, length: length2, end: advance(route.end, length2, k) };
        const s = nearestLength(piece, target);
        add(route, Math.max(route.pieces.length && !lock ? 0 : minLength, s), k);
        return consider(route);
      };
      const maxAngle = options.branch === "large" ? 1.95 * Math.PI : Math.PI;
      if (!lock) along(0, maxAngle);
      for (const sign of [-1, 1]) {
        const squared = start.curvature * sign < 0 ? 0 : start.curvature ** 2;
        const lo = Math.sqrt(Math.max(0, squared - Math.PI * options.rate));
        const hi = Math.sqrt(squared + Math.PI * options.rate);
        const score = (k) => along(sign * k, maxAngle);
        if (lock) {
          score(1 / lock);
          continue;
        }
        const samples = Array.from({ length: 13 }, (_, i) => lo + (hi - lo) * i / 12).concat(Math.abs(start.curvature)).filter((k) => k >= lo && k <= hi).sort((a, b) => a - b);
        const errors = samples.map(score);
        for (let i = 0; i < samples.length; i++) {
          if (errors[i] > (errors[i - 1] ?? Infinity) || errors[i] > (errors[i + 1] ?? Infinity)) continue;
          score(minimize(samples[i - 1] ?? lo, samples[i + 1] ?? hi, score));
        }
      }
      const transitionLength2 = quickTransition(start.curvature, options);
      if (!lock && transitionLength2 > EPS) {
        const length2 = Math.min(transitionLength2, Math.PI / Math.abs(start.curvature));
        const k = start.curvature * (1 - length2 / transitionLength2);
        const piece = { start, end: advance(start, length2, k), length: length2 };
        const s = Math.min(length2, Math.max(minLength, nearestLength(piece, target)));
        consider(prefixOf({ pieces: [piece] }, s));
      }
    }
    if (!nearest) {
      const start = starts[0];
      const length2 = start.curvature ? Math.min(minLength, Math.PI / Math.abs(start.curvature)) : minLength;
      const route = { end: start, pieces: [] };
      add(route, length2, start.curvature);
      nearest = route;
    }
    return { ...nearest, fallback: "projected" };
  }
  function solveQuickSegment(startPoint, starts, target, ends, options, lock, previous) {
    const span = distance(startPoint, target);
    const limitFor = (settings) => curvatureLimit(settings.rate, [...starts, ...ends]);
    const limit = limitFor(options);
    const maxLength = Math.max(span * (ends.length ? 10 : 6), options.tangent * 2);
    const usable = (routes) => routes.filter((route) => route.pieces.length && (lock || total(route) <= maxLength) && (options.branch === "large" || Math.max(route.sweep, route.arcSweep || 0) <= FREE_SWEEP || options.branch === "auto" && starts.some((pose) => pose.contact || pose.road)));
    const choose = (routes) => {
      const candidates = usable(routes);
      const withFlow = options.branch === "auto" ? candidates.filter((route) => (route.pieces[0].start.flow || 0) >= 0 && (route.target?.flow || 0) >= 0) : candidates;
      return best(withFlow.length ? withFlow : candidates, options);
    };
    const withTransition = (routes) => routes.filter((route) => route.pieces.some(
      (piece) => Math.abs(piece.start.curvature - piece.end.curvature) > 1e-10
    ));
    if (!starts.length) {
      const route = {
        end: { ...startPoint, angle: bearing(startPoint, target), curvature: 0 },
        pieces: [],
        sweep: 0
      };
      add(route, span, 0);
      return route;
    }
    if (ends.length) {
      const fixed = (settings) => choose(terminalRoutes(starts, ends, settings, limitFor(settings), lock));
      const exact2 = fixed(options);
      if (exact2) return exact2;
      if (!lock) {
        const compound = choose(compoundRoutes(starts, ends, options, limit));
        if (compound) return compound;
      }
      const rates = lock ? [] : withTransition(rateRoutes(starts, ends, options)).filter((route) => usable([route]).length).sort((a, b) => Math.abs(a.rate - options.rate) - Math.abs(b.rate - options.rate));
      const sample = nearestRate(
        options,
        (settings) => choose(withTransition(terminalRoutes(starts, ends, settings, limitFor(settings), lock))),
        rates.length ? Math.abs(rates[0].rate - options.rate) : Infinity
      );
      const adjusted2 = sample || rates[0];
      if (adjusted2) return { ...adjusted2, fallback: "rate" };
      if (lock) return null;
      const k = previous?.start.curvature;
      const adjustable = previous && k === previous.end.curvature ? starts.map((pose) => ({ ...pose, contact: {
        parameter: previous.length,
        direction: 1,
        previous: {
          piece: previous,
          min: Math.max(0.05, previous.length - span),
          max: Math.max(previous.length, Math.min(
            previous.length + span,
            k ? Math.PI / Math.abs(k) : Infinity
          ))
        }
      } })) : starts.filter((pose) => pose.contact?.guide && ["line", "arc", "circle"].includes(pose.contact.guide.type));
      const resized = (settings) => {
        if (!adjustable.length) return null;
        const candidates = slidingRoutes(
          ends.map(reversePose),
          adjustable.map(reversePose),
          settings,
          limitFor(settings),
          span
        ).filter((route2) => route2.contactShift > 1e-5);
        const route = choose(withTransition(candidates.map(reverseRoute)));
        if (!route) return null;
        const length2 = route.pieces[0].start.contact?.parameter;
        return adjustable[0].contact.previous && Number.isFinite(length2) ? { ...route, previous: {
          ...previous,
          length: length2,
          end: advance(previous.start, length2, previous.start.curvature)
        } } : route;
      };
      const moved = resized(options);
      if (moved) return { ...moved, fallback: "length" };
      const combined = nearestRate(options, resized);
      if (combined) return { ...combined, fallback: "both" };
      const sliding = choose(withTransition(slidingRoutes(starts, ends, options, limit, span)));
      if (sliding) return { ...sliding, fallback: "other" };
      const reverse = slidingRoutes(ends.map(reversePose), starts.filter((pose) => pose.contact?.guide.type === "spiral").map(reversePose), options, limit, span).map(reverseRoute);
      const other = choose(withTransition(reverse));
      return other && { ...other, fallback: "other" };
    }
    const free = (settings) => choose(freeRoutes(starts, target, settings, limitFor(settings), lock));
    const exact = free(options);
    if (exact) return exact;
    const adjusted = nearestRate(options, free);
    return adjusted && { ...adjusted, fallback: "rate" };
  }
  function quickSegment(startPoint, starts, target, ends, options, lock = null, previous = null, tracking = null) {
    if (distance(startPoint, target) < EPS) return null;
    const advisorySnap = !lock && !ends.length && target.kind === "quick-radius";
    if (advisorySnap) lock = options.radius;
    if (lock === "straight" && starts.length) {
      let nearest = null;
      for (const start of starts) {
        const straight = approach(start, 0, options, true);
        const along = dot(direction(straight.end.angle), minus(target, straight.end));
        add(straight, Math.max(0.05, along), 0);
        const error = distance(straight.end, target);
        if (!nearest || error < nearest.error) nearest = { ...straight, error, sweep: 0 };
      }
      return nearest;
    }
    if (options.transitionControl === "length")
      options = { ...options, rate: 1 / (options.radius * options.maximumTransitionLength) };
    const solved = solveQuickSegment(startPoint, starts, target, ends, options, lock, previous);
    if (!starts.length) return solved;
    const candidate = solved || projectContinuation(starts, target, options, lock);
    if (!lock && options.radiusStep > 0) {
      const arc = candidate?.pieces.findLast((piece) => piece.start.curvature && piece.start.curvature === piece.end.curvature);
      if (arc) {
        const radius = steppedRadius(1 / Math.abs(arc.start.curvature), options.radiusStep);
        const snapped = quickSnap(starts, target, options, Infinity, radius);
        return quickSegment(
          startPoint,
          starts,
          snapped || target,
          snapped ? [] : ends,
          options,
          radius,
          previous,
          null
        );
      }
    }
    const prior = tracking?.route;
    if (advisorySnap || !prior?.pieces.length) return candidate;
    const budget = Math.max(tracking.tolerance, tracking.movement * 3);
    const changed = prior.fallback !== candidate.fallback || (prior.target?.contact?.guide?.id || null) !== (candidate.target?.contact?.guide?.id || null);
    if ((changed || prior.fallback || candidate.fallback) && sameGeometry(prior, candidate) > budget) {
      const tracked = trackPreview(prior, target, budget);
      if (tracking.endpointTolerance == null || distance(tracked.end, target) <= distance(candidate.end, target) + tracking.endpointTolerance) return tracked;
    }
    return candidate;
  }
  function quickGuide(piece, spacing) {
    const { start, end, length: length2 } = piece;
    const k = start.curvature;
    if (k !== end.curvature) {
      const count = Math.max(8, Math.min(256, Math.ceil(length2 / spacing)));
      const points = Array.from({ length: count + 1 }, (_, i) => point(advance(start, length2 * i / count, k + (end.curvature - k) * i / count)));
      return {
        type: "spiral",
        kind: "quick",
        points,
        startPose: { ...point(start), angle: start.angle },
        pieces: [{ length: length2, k0: k, k1: end.curvature }]
      };
    }
    if (!k) return { type: "line", a: point(start), b: point(end) };
    const center = centerOf(start);
    return {
      type: "arc",
      center,
      radius: 1 / Math.abs(k),
      startAngle: bearing(center, start),
      endAngle: bearing(center, end),
      clockwise: k > 0
    };
  }
  function quickStraightContinuation(segment, options, spacing) {
    if (!segment?.pieces.some((piece) => piece.start.curvature && piece.start.curvature === piece.end.curvature)) return null;
    const tail = approach(segment.end, 0, options, true);
    return { end: tail.end, transitions: tail.pieces.map((piece) => quickGuide(piece, spacing)) };
  }
  function quickArcContinuations(segment, options, radius, spacing, directions = [-1, 1]) {
    if (!segment?.pieces.length) return [];
    return directions.map((sign) => {
      const curvature = sign / radius;
      const route = approach(segment.end, curvature, options, true);
      add(route, radius * Math.PI * 0.75, curvature);
      return { direction: sign, guides: route.pieces.map((piece) => quickGuide(piece, spacing)) };
    });
  }
  function quickContinuationPreviews(segment, options, spacing, preferences, explicitRadius = null) {
    if (!segment?.pieces.length) return { continuation: null, arcs: [] };
    const arc = segment.pieces.findLast((piece) => piece.start.curvature && piece.start.curvature === piece.end.curvature);
    const currentDirection = Math.sign(arc?.start.curvature || segment.end.curvature || 0);
    const automatic = preferences.quickPreviewContinuations;
    const directions = [-1, 1].filter((sign) => explicitRadius !== null || automatic && (currentDirection === 0 ? preferences.quickPreviewLineToArc : sign === currentDirection ? preferences.quickPreviewSameArc : preferences.quickPreviewReverseArc));
    return {
      continuation: automatic && preferences.quickPreviewArcToLine ? quickStraightContinuation(segment, options, spacing) : null,
      arcs: quickArcContinuations(segment, options, explicitRadius ?? options.radius, spacing, directions)
    };
  }
  function quickRayEnd(start, view, margin = 0) {
    const u = direction(start.angle);
    const corners = [
      { x: view.x, y: view.y },
      { x: view.x + view.w, y: view.y },
      { x: view.x, y: view.y + view.h },
      { x: view.x + view.w, y: view.y + view.h }
    ];
    const reach = Math.max(...corners.map((corner) => dot(minus(corner, start), u))) + margin;
    return reach > EPS ? { x: start.x + u.x * reach, y: start.y + u.y * reach } : null;
  }
  return __toCommonJS(entry_exports);
})();
