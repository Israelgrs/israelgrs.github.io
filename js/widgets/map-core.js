// Pure helpers for the architecture map. A selection is { type: 'product' | 'node', id }.
export function litNodes(nodes, selection) {
  const lit = selection.type === 'node'
    ? nodes.filter((n) => n.id === selection.id)
    : nodes.filter((n) => selection.id in n.usedIn);
  return new Set(lit.map((n) => n.id));
}

// A product lights the edges between its pieces; a piece lights every edge it touches.
export function isEdgeLit([from, to], lit, selection) {
  return selection.type === 'node' ? lit.has(from) || lit.has(to) : lit.has(from) && lit.has(to);
}

// Straight or elbow line between two centres.
export function edgePath(a, b) {
  if (a.x === b.x || a.y === b.y) return `M${a.x} ${a.y} L${b.x} ${b.y}`;
  // Going up, turn halfway so the line does not run over the piece above.
  if (b.y < a.y && a.id === 'api') return `M${a.x} ${a.y} H${(a.x + b.x) / 2} V${b.y} H${b.x}`;
  return `M${a.x} ${a.y} H${b.x} V${b.y}`;
}
