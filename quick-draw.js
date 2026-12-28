"use strict";
const ogfQuickDraw = (() => {
  const { quickSegment, quickSnap, quickContinuationPreviews, quickRayEnd, eulerEnd, arcSweep } = ogfOfmpGeometry;
  const radians = Math.PI / 180;
  const defaultTolerance = 0.15;
  const mercatorY = latitude => Math.asinh(Math.tan(latitude * radians));
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const preferences = {
    quickPreviewContinuations: true,
    quickPreviewLineToArc: true,
    quickPreviewArcToLine: true,
    quickPreviewReverseArc: true,
    quickPreviewSameArc: false,
  };

  // Use a fixed local metre scale on iD's conformal projection. A pan or zoom
  // must move only the screen projection, not re-solve the confirmed geometry.
  function metreFrame([longitude, latitude]) {
    const scale = 6371008.8 * Math.cos(latitude * radians);
    const y0 = mercatorY(latitude);
    return {
      toPoint: loc => ({ x: (loc[0] - longitude) * radians * scale, y: (y0 - mercatorY(loc[1])) * scale }),
      toLoc: p => [longitude + p.x / (radians * scale), Math.atan(Math.sinh(y0 - p.y / scale)) / radians],
    };
  }

  function options(payload) {
    function number(value, fallback, min, max) {
      const n = Number(value);
      return Number.isFinite(n) && n >= min && n <= max ? n : fallback;
    }
    return {
      radius: number(payload.radius, 90, 0.2, 100000),
      radiusStep: number(payload.quickRadiusStep, 0, 0, 100000),
      rate: number(payload.quickRate, 1e6 / 3600, 0.001, 1e6) / 1e6,
      transitionControl: payload.quickControl === "length" ? "length" : "rate",
      maximumTransitionLength: number(payload.quickLength, 40, 0.1, 10000),
      tangent: number(payload.quickTangent, 0, 0, 10000),
      branch: ["small", "large"].includes(payload.quickBranch) ? payload.quickBranch : "auto",
      drivingSide: "right",
    };
  }

  // OFMP radius syntax. Keeping the input as text preserves the space and
  // partially typed entry while the mouse is moving.
  function radiusEntry(text) {
    const match = /^(\S*)(?: +(\S*))?$/.exec(text);
    const valid = value => !value || (Number(value) >= 0.2 && Number(value) <= 1e8);
    if (!match || !valid(match[1]) || !valid(match[2])) return null;
    return { lock: match[1] ? Number(match[1]) : match[2] == null ? null : "straight", next: Number(match[2]) || null };
  }

  function density(value) {
    return value === "sparse" ? { angle: Math.PI / 8, deviation: 3 } :
      { angle: Math.PI / 12, deviation: Number(value) > 0 ? Number(value) : defaultTolerance };
  }

  function samplePieces(pieces, tolerance, limit = 2000) {
    if (!pieces.length) return [];
    const { angle, deviation } = density(tolerance);
    const result = [pieces[0].start];
    for (const { start, end, length } of pieces) {
      const k = Math.max(Math.abs(start.curvature), Math.abs(end.curvature));
      const count = Math.max(1, Math.ceil(length * k / angle), Math.ceil(length * Math.sqrt(k / (8 * deviation))));
      if (result.length + count > limit) throw Error("节点超过 2000 个，请降低密度或分段绘制。");
      for (let i = 1; i < count; i++) {
        const fraction = i / count;
        result.push(eulerEnd(start, length * fraction, start.curvature,
          start.curvature + (end.curvature - start.curvature) * fraction));
      }
      result.push(end);
    }
    return result;
  }

  function guidePoints(guide) {
    if (guide.type === "line") return [guide.a, guide.b];
    if (guide.type === "spiral") return guide.points;
    const sweep = (guide.clockwise ? 1 : -1) * arcSweep(guide);
    return Array.from({ length: 49 }, (_, i) => {
      const angle = guide.startAngle + sweep * i / 48;
      return { x: guide.center.x + Math.cos(angle) * guide.radius, y: guide.center.y + Math.sin(angle) * guide.radius };
    });
  }

  function continuations(segment, settings, next, view) {
    const { continuation, arcs } = quickContinuationPreviews(segment, settings, 3, preferences, next);
    return [
      ...arcs.map(arc => arc.guides.flatMap(guidePoints)),
      ...(continuation ? [
        [...continuation.transitions.flatMap(guidePoints), continuation.end, quickRayEnd(continuation.end, view)].filter(Boolean),
      ] : []),
    ];
  }

  const snapPixels = 10;

  function targetEntity(datum) {
    const entity = datum?.properties?.entity ?? datum;
    return entity?.type === "way" || entity?.type === "node" ? entity : null;
  }

  function closestContact(graph, entities, project, [px, py], sx, sy) {
    let best = null;
    const consider = (contact, distance, layer, preferVertex = false) => {
      if (distance > snapPixels) return;
      const score = distance - (preferVertex ? 6 : 0);
      if (!best || score < best.score - 1e-4 ||
          (Math.abs(score - best.score) <= 1e-4 &&
            (layer > best.layer || (layer === best.layer && contact.id && !best.id)))) {
        best = { ...contact, score, layer };
      }
    };
    for (const entity of entities) {
      if (entity.type === "node" && entity.loc) {
        const [x, y] = project(entity.loc);
        consider({ loc: entity.loc.slice(), id: entity.id }, Math.hypot((x - px) * sx, (y - py) * sy), 0);
        continue;
      }
      if (entity.type !== "way" || !entity.nodes || entity.geometry?.(graph) === "area" || entity.tags?.area === "yes") continue;
      const layer = Number(entity.layer?.() ?? entity.tags?.layer) || 0;
      let from = null;
      for (const nodeId of entity.nodes) {
        const node = graph.hasEntity(nodeId);
        const to = node?.loc ? { node, xy: project(node.loc) } : null;
        if (to) {
          const [x, y] = to.xy;
          const d = Math.hypot((x - px) * sx, (y - py) * sy);
          // Prefer an existing vertex of this way within a small target.
          // This supports shared OSM vertices that have no SVG symbol.
          if (d <= 6) consider({ loc: node.loc.slice(), id: node.id }, d, layer, true);
        }
        if (from && to && from.node.id !== to.node.id && typeof graph.parentWays === "function") {
          const [x, y] = from.xy;
          const dx = (to.xy[0] - x) * sx, dy = (to.xy[1] - y) * sy;
          const lengthSquared = dx * dx + dy * dy;
          const fraction = ((px - x) * sx * dx + (py - y) * sy * dy) / lengthSquared;
          if (fraction > 0 && fraction < 1) {
            const hit = [x + dx * fraction / sx, y + dy * fraction / sy];
            const distance = Math.hypot((hit[0] - px) * sx, (hit[1] - py) * sy);
            const edge = {
              way: entity.id,
              nodes: [from.node.id, to.node.id],
              locs: [from.node.loc.slice(), to.node.loc.slice()],
              fraction,
            };
            consider({ screen: hit, edge }, distance, layer);
          } else if (Number.isFinite(fraction)) {
            const endpoint = fraction <= 0 ? from : to;
            const d = Math.hypot((endpoint.xy[0] - px) * sx, (endpoint.xy[1] - py) * sy);
            consider({ loc: endpoint.node.loc.slice(), id: endpoint.node.id }, d, layer);
          }
        }
        from = to;
      }
    }
    return best;
  }

  const sameLocation = (first, second) => first?.[0] === second[0] && first?.[1] === second[1];

  function edgeKey(a, b) {
    return a < b ? a + "," + b : b + "," + a;
  }

  function midpointKey(edge) {
    const [a, b] = edge.nodes;
    return edgeKey(a, b) + ":" + (a < b ? edge.fraction : 1 - edge.fraction).toPrecision(14);
  }

  // An OSM edge is a pair of adjacent node IDs. The same edge may occur with
  // reversed orientation in another way. Insert one shared midpoint ID, and
  // keep each way's ID so its relation memberships are preserved.
  function midpointWays(graph, contacts, limit) {
    const edges = new Map(), ways = new Map();
    for (const { edge, node } of contacts) {
      const [a, b] = edge.nodes;
      const source = graph.hasEntity(edge.way);
      const current = edge.nodes.map(id => graph.hasEntity(id));
      if (!current.every((entity, i) => sameLocation(entity?.loc, edge.locs[i])) ||
          !source?.nodes?.some((id, i) => id === a && source.nodes[i + 1] === b)) {
        throw Error("吸附的线段已变化，请重新绘制。");
      }
      const key = edgeKey(a, b);
      if (!edges.has(key)) {
        edges.set(key, []);
        for (const way of graph.parentWays(current[0])) ways.set(way.id, way);
        ways.set(source.id, source);
      }
      edges.get(key).push({ node, fraction: a < b ? edge.fraction : 1 - edge.fraction });
    }
    for (const entries of edges.values()) entries.sort((a, b) => a.fraction - b.fraction);
    const updates = [];
    for (const way of ways.values()) {
      const nodes = [way.nodes[0]], inserted = new Set();
      for (let i = 1; i < way.nodes.length; i++) {
        const a = way.nodes[i - 1], b = way.nodes[i], key = edgeKey(a, b);
        const entries = edges.get(key);
        if (entries && !inserted.has(key)) {
          nodes.push(...(a < b ? entries : entries.slice().reverse()).map(entry => entry.node.id));
          inserted.add(key);
        }
        nodes.push(b);
      }
      if (!inserted.size) continue;
      if (nodes.length > limit) throw Error("吸附的原线会超过 2000 个节点，请先拆分原线。");
      updates.push(way.update({ nodes }));
    }
    return updates;
  }

  const contactTolerance = 0.0005;
  function linePoses(edge, frame, point, flow, road, slide) {
    const [a, b] = edge.locs.map(frame.toPoint);
    const length = distance(a, b);
    if (length < 0.001) return [];
    const ux = (b.x - a.x) / length, uy = (b.y - a.y) / length;
    const parameter = Math.max(0, Math.min(length, (point.x - a.x) * ux + (point.y - a.y) * uy));
    const guide = { id: edgeKey(...edge.nodes), type: "line", a, b };
    const angle = Math.atan2(uy, ux);
    return (flow ? [flow] : [1, -1]).map(direction => ({
      ...point,
      angle: angle + (direction === -1 ? Math.PI : 0),
      curvature: 0,
      road,
      flow: flow ? 1 : 0,
      ...(slide ? { contact: { guide, parameter, direction } } : {}),
    }));
  }

  function resolvedContact(anchor, endpoint, poses, frame) {
    if (!anchor.id && !anchor.edge) return null;
    if (!endpoint) return null;
    const onTangent = poses.some(pose =>
      Math.cos(pose.angle - endpoint.angle) > 1 - 1e-8 && Math.abs(endpoint.curvature) < 1e-8);
    if (poses.length && !onTangent) return null;
    if (distance(endpoint, anchor.point) <= contactTolerance) return anchor;
    if (!anchor.edge || !onTangent) return null;
    const { edge } = anchor;
    const [a, b] = edge.locs.map(frame.toPoint);
    const length = distance(a, b);
    const fraction = ((endpoint.x - a.x) * (b.x - a.x) + (endpoint.y - a.y) * (b.y - a.y)) / (length * length);
    if (!(fraction >= 0 && fraction <= 1)) return null;
    const point = { x: a.x + (b.x - a.x) * fraction, y: a.y + (b.y - a.y) * fraction };
    if (distance(endpoint, point) > contactTolerance) return null;
    const index = fraction * length <= contactTolerance ? 0 :
      (1 - fraction) * length <= contactTolerance ? 1 : null;
    if (index !== null) return { id: edge.nodes[index], loc: edge.locs[index], point: index === 0 ? a : b };
    return { edge: { ...edge, fraction }, loc: frame.toLoc(point), point };
  }

  function solve({ start, starts, target, ends, settings, lock, previous, prior, pixelsPerMetre, snapping, anchored }) {
    const raw = target;
    if (!anchored && !ends.length && starts.length && lock !== "straight" && (snapping || lock)) {
      target = quickSnap(starts, raw, settings, lock ? Infinity : 10 / pixelsPerMetre, lock) || raw;
    }
    const movement = prior ? distance(raw, prior.raw) : Infinity;
    const tracking = prior && movement <= 18 / pixelsPerMetre ? {
      route: prior.segment, movement, tolerance: 4 / pixelsPerMetre, endpointTolerance: 2 / pixelsPerMetre,
    } : null;
    // Tracking avoids jumps under a moving free cursor. When snapped, use
    // the actual tangent solution so an approximate preview cannot be saved.
    const segment = quickSegment(start, starts, target, ends, settings, lock, previous, anchored ? null : tracking);
    if (!segment?.pieces.length) return { raw, segment: null, radius: null };
    const arc = segment.pieces.findLast(piece =>
      piece.start.curvature !== 0 && piece.start.curvature === piece.end.curvature);
    return { raw, segment, radius: arc ? 1 / Math.abs(arc.end.curvature) : null };
  }

  return { metreFrame, options, radiusEntry, samplePieces, continuations, solve, distance, defaultTolerance,
    snapPixels, targetEntity, closestContact, midpointKey, midpointWays, linePoses, resolvedContact, contactTolerance };
})();
