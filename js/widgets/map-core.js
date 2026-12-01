// Pure helpers for the architecture map. A selection is { type: 'product' | 'node', id }.

// Tools of a piece used in a product. Only pieces with `toolUse` know this.
export function toolsFor(node, product) {
  return node.toolUse ? node.tools.filter((tool) => node.toolUse[tool]?.includes(product)) : [];
}

export function isUsed(node, product) {
  return product in node.usedIn || toolsFor(node, product).length > 0;
}

export function litNodes(nodes, selection) {
  const lit = selection.type === 'node'
    ? nodes.filter((n) => n.id === selection.id)
    : nodes.filter((n) => isUsed(n, selection.id));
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
