/* ---------- control: undo, moving, turning, choosing designs and drawing streets ---------- */
/* each step is plain data, so the whole history is saved with the city */
const undoStack = []; const rec = (label, op, ...args) => { undoStack.push([label, op, args]); if (undoStack.length > 1000) undoStack.shift(); undoState(); };
const clearUndo = () => { undoStack.length = 0; undoState(); };
const OPS = {
  move(a, c, o) { const q = at(a, c); if (q) relocate(q, o.i, o.j, o.r); },
  turn(i, j) { const q = at(i, j); if (q) turn(q, -1); },
  design(i, j, v) { const q = at(i, j); if (q) { q.clear(); q.v = v; q.show(q.e); } },
  streets({ back, out, roads }) { S.roads = { ...S.roads }; for (const [k, o] of roads.slice().reverse()) o === undefined || o === null ? delete S.roads[k] : S.roads[k] = o; putWays([...S.ways.filter(w => !out.includes(w.n)), ...back]); },
  allstreets(roads, ways) { S.roads = roads; putWays(ways); },
  placed(i, j, mat, lore) { const q = at(i, j); if (!q) return; const e = q.type === 'wonder' ? q.e0 : -1; takeOut(q); pay(mat, lore); if (e >= 0) { if (S.era > e || S.done) return backTo(e); drawBar(); } },
  rebuild(list) { unbuild(list); },
  cleared(o, refund, stood) { if (stood) putBack(o); else { const n = addEnt(o.type, o.e, o.i, o.j, o.v, false, o.r); n.onDone = builtOne; order(n, o.e, o.v); } pay(-refund); },
  merged(i, j, olds, c) { const b = at(i, j); if (b) takeOut(b); olds.forEach(putBack); pay(c); },
  found(id, k) { delete S.disc[id]; pay(0, k); },
  closed(x, z) { const q = pits.find(q => Math.hypot(q.x - x, q.z - z) < .1); if (q && q.dug < 1) { q.st = 'open'; puffDirty = true; } } };
/* taking back a wonder takes back the age it opened */
function backTo(e) { S.era = e; S.done = false; setEra(e, true); spaceWant = e === 7 ? 1 : 0; ringWant = e >= 6 ? 1 : 0; toolV = null; noCard(); drawBar(); drawOpts(); return `Back to the ${ERAS[e].name}.`; }
function undo() { const u = undoStack.pop(); if (!u) return say('Nothing to undo.', 1800); if (tool && tool !== 'road') pickTool(null); closeInfo(); if (tool === 'road') wayStop(); const more = OPS[u[1]](...u[2]); undoState(); showGrid(); drawEdges(); say(`Undone: ${u[0]}.${more ? ' ' + more : ''}`, 2200); snd('tick'); store(); }
const pay = (mat, lore = 0) => { if (!S.free) { S.res.mat += mat; S.res.lore += lore; } };
/* undo steps find buildings by plot, because merging and undoing create new objects */
function takeOut(b) { S.b.splice(S.b.indexOf(b), 1); register(b, true); b.dispose(); relayStreets(); }
const copyOf = b => ({ type: b.type, e: b.e, i: b.i, j: b.j, v: b.v, r: b.r });
function putBack(o) { const b = addEnt(o.type, o.e, o.i, o.j, o.v, true, o.r); b.onDone = builtOne; return b; }
function unbuild(list) { for (const [i, j, e, v, c] of list) { const b = at(i, j); if (!b) continue; b.wait = null; b.clear(); b.v = v; b.show(e); pay(c); } relayStreets(); }
const autoR = (type, v, i, j) => type === 'wonder' ? 0 : v === QV ? facing(i | 1, j | 1) : facing(i, j);
const idle = b => b.built && !b.job && !b.wait;

/* moving: the building is lifted, set down on the new plot and settles */
function relocate(b, i, j, r) { register(b, true); if (b.big) { i &= ~1; j &= ~1; } b.i = i; b.j = j; b.r = r; b.x = b.big ? (plotX(i) + plotX(i | 1)) / 2 : plotX(i); b.z = b.big ? (plotX(j) + plotX(j | 1)) / 2 : plotX(j); b.g.position.set(b.x, GROUND, b.z); b.g.rotation.y = r * PI / 2; register(b); b.show(b.e); relayStreets(); if (!calm) { const t0 = clock.t; tails.push(() => { const k = clamp((clock.t - t0) / .42); b.g.position.y = GROUND + (1 - k) ** 2 * 5; if (k >= 1) { snd('thud'); return true; } }); } }
function moveTo(b, i, j) { const o = copyOf(b), r = toolR ?? autoR(b.type, b.v, i, j); relocate(b, i, j, r); const { i: a, j: c } = b; rec('move', 'move', a, c, o); }
function turn(b, by = 1) { b.r = (b.r + by + 4) % 4; b.g.rotation.y = b.r * PI / 2; if (b.now && !b.job) b.emit = b._world(b.now.md.emit, 1, b.tall(b.e)); puffDirty = true; }
function redesign(b, v) { if (!idle(b) || b.v === v || b.v === QV) return; const { i, j, v: old, e } = copyOf(b); b.onDone = builtOne; b.begin(e, 2.4, v); rec('design change', 'design', i, j, old); }

/* ---- streets: every side of every block can be drawn or removed by hand ---- */
const ekey = (i, j, d) => d * 100 + j * 10 + i; const EDGES = []; for (let j = 0; j <= NB; j++) for (let i = 0; i <= NB; i++) { if (i < NB) EDGES.push([i, j, 0]); if (j < NB) EDGES.push([i, j, 1]); }
const ecells = (i, j, d) => d ? [(3 * j + 1) * CELLS + 3 * i, (3 * j + 2) * CELLS + 3 * i] : [3 * j * CELLS + 3 * i + 1, 3 * j * CELLS + 3 * i + 2];
const steep = (i, j, d) => ecells(i, j, d).some(k => cellHigh[k]) || heightAt((netX(i) + netX(i + (d ? 0 : 1))) / 2, (netX(j) + netX(j + (d ? 1 : 0))) / 2) < -3;
const edgeLit = (i, j, d) => ecells(i, j, d).every(k => cellWant[k] === 1);
function handStreets() { const ed = S.roads || {}; for (const [i, j, d] of EDGES) { const o = ed[ekey(i, j, d)]; if (o === undefined) continue; for (const k of ecells(i, j, d)) cellWant[k] = o && !cellHigh[k] ? 1 : 0; } for (let j = 0; j <= NB; j++) for (let i = 0; i <= NB; i++) { let on = 0; for (const [a, c, d] of [[i, j, 0], [i - 1, j, 0], [i, j, 1], [i, j - 1, 1]]) if (a >= 0 && c >= 0 && a <= NB && c <= NB && (d ? c < NB : a < NB) && ecells(a, c, d).some(k => cellWant[k] === 1)) on = 1; cellWant[3 * j * CELLS + 3 * i] = on; } }
let penOn = 1, stroke = null, hotEdge = null;
function edgeUnder(x, y) { ndc.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); ray.setFromCamera(ndc, camera); if (!ray.ray.intersectPlane(plane, hit)) return null; const g = v => (v - netX(0)) / PITCH, a = g(hit.x), c = g(hit.z), i = Math.round(a), j = Math.round(c), dx = Math.abs(a - i), dz = Math.abs(c - j); const v = [i, Math.floor(c), 1], h = [Math.floor(a), j, 0], ok = ([p, q, d]) => p >= 0 && q >= 0 && p <= NB && q <= NB && (d ? q < NB : p < NB); const l = (dx < dz ? [v, h] : [h, v]).filter((e, n) => ok(e) && Math.min(dx, dz) < .4 && (n === 0 || Math.max(dx, dz) < .3)); return l[0] || null; }
function pen(e) { if (!e || !stroke) return; const k = ekey(...e); if (stroke.done.has(k)) return; stroke.done.add(k); if (penOn && steep(...e)) { say('Too steep or too deep for a street.', 1800); return; } if (edgeLit(...e) === !!penOn) return; stroke.list.push([k, S.roads[k]]); S.roads[k] = penOn; relayStreets(); drawEdges(); snd('tick'); }
function endStroke() { const l = stroke && stroke.list; stroke = null; if (!l || !l.length) return; rec(penOn ? 'streets drawn' : 'streets removed', 'streets', { back: [], out: [], roads: l }); store(); }
const roadI = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 vU;varying vec3 vC;void main(){vU=uv-.5;vC=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 vU;varying vec3 vC;void main(){vec2 p=abs(vU)*vec2(15.4,2.6)-vec2(6.7,.3);float d=length(max(p,0.))-1.;float w=fwidth(d);gl_FragColor=vec4(vC,smoothstep(w,-w,d)*(min(vC.r,vC.b)>.95?.2:.62));}' }), EDGES.length); roadI.setColorAt(0, C('#fff')); roadI.count = 0; roadI.frustumCulled = false; roadI.renderOrder = 3; roadI.position.y = GROUND + .14; scene.add(roadI);
function drawEdges() { let n = 0; if (tool === 'road' && (penMode === 'block' || penMode === 'cut')) { const m = new THREE.Matrix4(), off = C('#ffffff'), on = C('#ffcf7a'), add = C('#ffa52e'), cut = C('#ff4a36'), hk = hotEdge && ekey(...hotEdge); for (const e of EDGES) { const [i, j, d] = e, hot = ekey(i, j, d) === hk, lit = edgeLit(i, j, d); if (steep(i, j, d) || (penMode === 'cut' && !lit && !hot)) continue; m.makeScale(d ? 2.6 : 15.4, 1, d ? 15.4 : 2.6); if (d) m.makeRotationY(PI / 2).scale(new V3(15.4, 1, 2.6)); m.setPosition((netX(i) + netX(i + (d ? 0 : 1))) / 2, 0, (netX(j) + netX(j + (d ? 1 : 0))) / 2); roadI.setMatrixAt(n, m); roadI.setColorAt(n++, hot ? (penOn ? add : cut) : lit ? on : off); } } roadI.count = n; roadI.instanceMatrix.needsUpdate = true; roadI.instanceColor.needsUpdate = true; }

/* ---- the strip above the build bar ---- */
let toolV = null, toolR = null, moveB = null; const PENS = [['free', 'Draw', 'Drag anywhere to draw a street in any shape. Ends snap to nearby streets.'], ['bend', 'Bend', 'Press on any street and drag it into a new shape.'], ['block', 'Block edge', 'Drag along the edges of blocks to fill them in.'], ['cut', 'Remove', 'Tap a street to remove it, or drag to rub out part of it.']];
function chip(txt, on, fn, title) { const b = document.createElement('button'); b.className = 'c' + (on ? ' on' : ''); b.textContent = txt; b.setAttribute('aria-pressed', !!on); if (title) b.title = title; b.onclick = fn; return b; }
function swatch(type, e, v, on, fn) { const b = document.createElement('button'); b.className = 'w' + (on ? ' on' : ''); b.setAttribute('aria-pressed', !!on); b.setAttribute('aria-label', `Design ${v + 1}`); b.title = `Design ${v + 1}`; b.append(thumbCanvas(type, e, v)); b.onclick = fn; return b; }
const spin = () => { toolR = ((toolR ?? (hover ? (tool === 'move' ? moveB.r : autoR(tool, 0, ...hover)) : 0)) + 1) % 4; showGrid(); drawOpts(); snd('tick'); };
function drawOpts() { const o = $('opts'); o.textContent = ''; o.hidden = !tool || tool === 'quarry' || mode !== 'play'; ctl.mouseButtons.LEFT = tool === 'road' ? -1 : THREE.MOUSE.PAN; ctl.touches.ONE = tool === 'road' ? -1 : THREE.TOUCH.PAN; drawEdges(); if (o.hidden) return;
  if (tool === 'road') { for (const [k, t, h] of PENS) o.append(chip(t, penMode === k, () => { wayStop(); penMode = k; hotEdge = null; drawOpts(); say(h, 3600); }, h)); o.append(chip('Reset all', 0, () => { const old = S.roads, was = S.ways; if (!Object.keys(old).length && !was.length) return say('Streets are already automatic.', 2000); S.roads = {}; putWays([]); rec('street reset', 'allstreets', old, was); say('Streets follow your buildings again.', 2400); store(); }, 'Remove hand-made streets and let them follow your buildings again')); }
  else { if (KINDS[tool] && variants(tool, S.era) > 1) { o.append(chip('Any design', toolV === null, () => { toolV = null; showGrid(); drawOpts(); }, 'The city picks a design that suits the spot')); for (let v = 0; v < variants(tool, S.era); v++) o.append(swatch(tool, S.era, v, toolV === v, () => { toolV = v; showGrid(); drawOpts(); })); } o.append(chip('Turn', toolR !== null, spin, 'Turn before placing (R)')); if (toolR !== null) o.append(chip('Face the street', 0, () => { toolR = null; showGrid(); drawOpts(); })); }
  o.append(chip('Done', 0, () => pickTool(null))); }
function undoState() { const b = $('kundo'); b.disabled = !undoStack.length; b.title = undoStack.length ? `Undo ${undoStack[undoStack.length - 1][0]} (Ctrl+Z)` : 'Nothing to undo'; }
function startMove(b) { pickTool('move', b); say(b.big ? 'Choose an open block for it.' : 'Choose an open plot for it.', 4000); }
