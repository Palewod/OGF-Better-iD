const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const manifest = require("../manifest.json");
const sandbox = vm.createContext({});
for (const file of manifest.content_scripts.find(script => script.world === "MAIN").js) {
  if (file === "editor.js") break;
  vm.runInContext(fs.readFileSync(require.resolve("../" + file), "utf8"), sandbox);
}
const api = vm.runInContext("ogfQuickDraw", sandbox);
const geometry = vm.runInContext("ogfOfmpGeometry", sandbox);
const defaults = api.options({});

test("map projection round-trips and the scale at the origin is in metres", () => {
  const transform = api.metreFrame([120, 50]);
  const point = { x: 330, y: 120 };
  const result = transform.toPoint(transform.toLoc(point));
  assert.ok(api.distance(result, point) < 1e-7);
  assert.ok(Math.abs(transform.toLoc({ x: 1, y: 0 })[0] - 120 - 180 / (Math.PI * 6371008.8 * Math.cos(50 * Math.PI / 180))) < 1e-10);
});

test("radius input preserves current and next-radius semantics while typing", () => {
  const check = (text, lock, next) => {
    const entry = api.radiusEntry(text);
    assert.equal(entry.lock, lock);
    assert.equal(entry.next, next);
  };
  check("", null, null);
  check(" ", "straight", null);
  check(" 300", "straight", 300);
  check("5", 5, null);
  check("50", 50, null);
  check("500", 500, null);
  check("500 300", 500, 300);
  assert.equal(api.radiusEntry("500 300 20"), null);
  assert.equal(api.radiusEntry("-5"), null);
});

test("live alignment uses the same OFMP geometry and retains the confirmed radius", () => {
  const start = { x: 0, y: 0, angle: 0, curvature: 0 };
  const straight = api.solve({ start, starts: [], target: { x: 100, y: 0 }, ends: [],
    settings: defaults, lock: null, pixelsPerMetre: 1, snapping: true }).segment;
  assert.equal(straight.pieces.length, 1);
  assert.equal(straight.end.curvature, 0);
  const opts = { ...defaults, rate: 1 / (500 * 30) };
  const transition = geometry.eulerEnd(straight.end, 30, 0, 1 / 500);
  const target = geometry.eulerEnd(transition, 210, 1 / 500, 1 / 500);
  const curve = api.solve({ start: straight.end, starts: [straight.end], target, ends: [],
    settings: opts, lock: 500, previous: straight.pieces.at(-1), pixelsPerMetre: 1 });
  assert.ok(Math.abs(curve.radius - 500) < 1e-8);
  assert.ok(api.distance(curve.segment.end, target) < 1e-4);
  assert.ok(curve.segment.pieces.some(p => p.start.curvature !== p.end.curvature));
  const next = api.solve({ start: curve.segment.end, starts: [curve.segment.end], target: { x: 520, y: 150 },
    ends: [], settings: opts, lock: "straight", previous: curve.segment.pieces.at(-1), pixelsPerMetre: 1 });
  assert.equal(next.segment.end.curvature, 0);
  assert.ok(Math.abs(curve.segment.end.curvature - 1 / 500) < 1e-10);
  const pieces = [...straight.pieces, ...curve.segment.pieces];
  const nodes = api.samplePieces(pieces, .15);
  assert.deepEqual(api.samplePieces(pieces), nodes);
  assert.ok(nodes.length > api.samplePieces(pieces, .5).length);
  assert.ok(nodes.length > 6);
  assert.equal(nodes.at(-1), curve.segment.end);
  assert.throws(() => api.samplePieces(curve.segment.pieces, .04, 2), /2000/);
});

test("blue previews offer left and right arcs after a straight, with the correct sweep", () => {
  const pose = { x: 0, y: 0, angle: 0, curvature: 0 };
  const segment = { pieces: [{ start: { ...pose, x: -20 }, end: pose, length: 20 }], end: pose };
  const arcs = api.continuations(segment, defaults, 200, { x: -100, y: -100, w: 500, h: 500 });
  assert.equal(arcs.length, 2);
  assert.ok(arcs[0].at(-1).x > 0 && arcs[0].at(-1).y < 0);
  assert.ok(arcs[1].at(-1).x > 0 && arcs[1].at(-1).y > 0);
  assert.ok(Math.abs(arcs[0].at(-1).x - arcs[1].at(-1).x) < 1e-8);
});

function osmFixture() {
  const nodes = [
    { type: "node", id: "n1", loc: [0, 0] },
    { type: "node", id: "n2", loc: [100, 0] },
    { type: "node", id: "n3", loc: [0, 0] },
    { type: "node", id: "n4", loc: [100, 0] },
    { type: "node", id: "n5", loc: [110, 40] },
  ];
  const way = (id, nodes) => ({
    type: "way", id, nodes, tags: { highway: "primary" },
    update(data) { return { ...this, ...data }; },
  });
  const ways = [way("w1", ["n1", "n2", "n5"]), way("w2", ["n2", "n1"]), way("w3", ["n3", "n4"])];
  const entities = new Map([...nodes, ...ways].map(entity => [entity.id, entity]));
  const graph = {
    hasEntity: id => entities.get(id),
    parentWays: node => ways.filter(way => way.nodes.includes(node.id)),
  };
  return { graph, ways, nodes };
}

test("unwrap native iD drawing targets and find geometry beside the rendered stroke", () => {
  const { graph, ways, nodes } = osmFixture();
  assert.equal(api.targetEntity({type:"Feature",properties:{target:true,entity:ways[0]}}),ways[0]);
  assert.equal(api.targetEntity({type:"Feature",properties:{target:true,entity:nodes[0]}}),nodes[0]);
  const contact = api.closestContact(graph, [ways[0]], point => point, [50,8], 1, 1);
  assert.deepEqual([...contact.edge.nodes], ["n1", "n2"]);
  assert.equal(contact.screen[1], 0);
  assert.equal(api.closestContact(graph,[ways[0]],point=>point,[50,11],1,1),null);
  const vertex = api.closestContact(graph, [ways[0]], point => point, [4,2], 1, 1);
  assert.equal(vertex.id, "n1");
  assert.equal(api.closestContact(graph,[ways[0]],point=>point,[-9,0],1,1).id,"n1");
});

test("one midpoint ID is used in both directions of a shared OSM edge, preserving relation members", () => {
  const { graph, ways } = osmFixture();
  const edge = { way: "w1", nodes: ["n1", "n2"], locs: [[0,0],[100,0]], fraction: .25 };
  const reversed = { way: "w2", nodes: ["n2", "n1"], locs: [[100,0],[0,0]], fraction: .75 };
  assert.equal(api.midpointKey(edge), api.midpointKey(reversed));
  assert.notEqual(api.midpointKey(edge), api.midpointKey({ ...edge, nodes: ["n3","n4"] }));
  const relation = { members: [{ id:"w1", role:"outer" }, { id:"w2", role:"route" }] };
  const result = api.midpointWays(graph, [
    { edge: { ...reversed, fraction: .2 }, node: {id:"n11"} },
    { edge, node: {id:"n10"} },
    { edge: { ...edge, nodes:["n2","n5"],locs:[[100,0],[110,40]] }, node: {id:"n12"} },
  ], 2000);
  const resultById = new Map([...result].map(way=>[way.id,[...way.nodes]]));
  assert.equal(resultById.size,2);
  assert.deepEqual(resultById.get("w2"),["n2","n11","n10","n1"]);
  assert.deepEqual(resultById.get("w1"),["n1","n10","n11","n2","n12","n5"]);
  assert.deepEqual(ways[2].nodes,["n3","n4"]);
  assert.ok(relation.members.every(member=>result.some(way=>way.id===member.id)));
  assert.deepEqual(ways[0].nodes,["n1","n2","n5"]);
  assert.throws(()=>api.midpointWays(graph,[{edge:{...edge,locs:[[2,0],[100,0]]},node:{id:"n10"}}],2000),/已变化/);
});

test("an off-axis first click after a contact runs the OFMP curve solver; a standalone start stays straight", () => {
  const start = { x: 0, y: 0, angle: 0, curvature: 0 };
  const target = { x: 240, y: 130 };
  const args = { start, starts:[start], target, ends:[], settings:defaults, lock:null, pixelsPerMetre:1 };
  const joined = api.solve(args).segment;
  assert.ok(api.distance(joined.end,target)<0.001);
  assert.ok(joined.pieces.some(p=>p.start.curvature!==p.end.curvature));
  assert.equal(joined.pieces[0].start.angle,0);
  const standalone = api.solve({...args,starts:[]}).segment;
  assert.equal(standalone.pieces.length,1);
  assert.equal(standalone.end.curvature,0);
});

test("skewed divided-highway contacts generate a tangent loop along both signed directions", () => {
  const frame = { toPoint: ([x,y]) => ({x,y}), toLoc: ({x,y}) => [x,y] };
  function contact(id, point, angle, backward) {
    const x = Math.cos(angle), y = Math.sin(angle);
    const edge = {
      way:"w"+id, nodes:["n"+id+"a","n"+id+"b"],
      locs: [[point.x-x*190,point.y-y*190],[point.x+x*280,point.y+y*280]],
      fraction:190/470,
    };
    if(backward){
      edge.nodes.reverse();
      edge.locs.reverse();
      edge.fraction=1-edge.fraction;
    }
    return { point, edge, loc:frame.toLoc(point), poses:api.linePoses(edge,frame,point,backward?-1:1,true,true) };
  }
  const angleError = (a,b) => Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
  for (const scale of [.4,.6,1.5]) for (const rotation of [0,.51,1.67]) {
    const a = contact("1",{x:0,y:0},-1.486+rotation,false);
    const b = contact("2",{x:scale*(66.8*Math.cos(rotation)-16.3*Math.sin(rotation)),
      y:scale*(66.8*Math.sin(rotation)+16.3*Math.cos(rotation))},2.983+rotation,true);
    const route = api.solve({start:a.point,starts:a.poses,target:b.point,ends:b.poses,
      settings:defaults,lock:null,pixelsPerMetre:1,anchored:true}).segment;
    const first = route.pieces[0].start;
    assert.ok(route.sweep>Math.PI*1.35,"must take the long loop");
    assert.ok(angleError(first.angle,a.poses[0].angle)<1e-6);
    assert.ok(angleError(route.end.angle,b.poses[0].angle)<1e-6);
    assert.ok(route.pieces.some(p=>p.start.curvature!==p.end.curvature));
    const start = api.resolvedContact(a,first,a.poses,frame);
    const end = api.resolvedContact(b,route.end,b.poses,frame);
    assert.equal(start.edge.way,a.edge.way);
    assert.equal(end.edge.way,b.edge.way);
    assert.ok(Math.abs(start.edge.fraction-a.edge.fraction)>.02,"overlap lead moves the actual contact along the same way");
  }
});
