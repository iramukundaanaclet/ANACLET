// Small helpers used by the SVG wiring diagrams and the Wiring Lab.
// The diagrams are simplified educational drawings, not real vehicle schematics.

export const NODE_WIDTH = 138
export const NODE_HEIGHT = 58

export const WIRE_STYLES = {
  power: { color: '#f97316', label: 'Power (supply)', dash: null },
  ground: { color: '#94a3b8', label: 'Ground (return)', dash: null },
  signal: { color: '#38d0ff', label: 'Control / signal', dash: '6 5' },
}

function nodeBox(node) {
  return {
    x: node.x,
    y: node.y,
    w: node.w ?? NODE_WIDTH,
    h: node.h ?? NODE_HEIGHT,
  }
}

export function anchorPoint(node, side) {
  const { x, y, w, h } = nodeBox(node)
  switch (side) {
    case 'left':
      return { x, y: y + h / 2 }
    case 'top':
      return { x: x + w / 2, y }
    case 'bottom':
      return { x: x + w / 2, y: y + h }
    case 'right':
    default:
      return { x: x + w, y: y + h / 2 }
  }
}

const isHorizontal = (side) => side === 'left' || side === 'right'

/** Builds an orthogonal ("right angle") SVG path between two components. */
export function buildWirePath(wire, nodesById) {
  const from = nodesById[wire.from]
  const to = nodesById[wire.to]
  if (!from || !to) return ''

  const fromSide = wire.fromSide ?? 'right'
  const toSide = wire.toSide ?? 'left'
  const a = anchorPoint(from, fromSide)
  const b = anchorPoint(to, toSide)

  if (isHorizontal(fromSide) && isHorizontal(toSide)) {
    const midX = wire.via ?? (a.x + b.x) / 2
    return `M ${a.x} ${a.y} H ${midX} V ${b.y} H ${b.x}`
  }
  if (!isHorizontal(fromSide) && !isHorizontal(toSide)) {
    const midY = wire.via ?? (a.y + b.y) / 2
    return `M ${a.x} ${a.y} V ${midY} H ${b.x} V ${b.y}`
  }
  if (isHorizontal(fromSide)) {
    return `M ${a.x} ${a.y} H ${b.x} V ${b.y}`
  }
  return `M ${a.x} ${a.y} V ${b.y} H ${b.x}`
}

export function indexNodes(nodes) {
  return nodes.reduce((map, node) => {
    map[node.id] = node
    return map
  }, {})
}

/**
 * Builds the ordered list of steps used by "Trace Current".
 * Each step highlights one component and the wire that feeds it.
 */
export function buildTraceSteps(diagram) {
  const order = diagram.trace ?? diagram.nodes.map((node) => node.id)
  return order.map((nodeId, index) => {
    const previousId = index === 0 ? null : order[index - 1]
    const wire = previousId
      ? diagram.wires.find((item) => item.from === previousId && item.to === nodeId)
      : null
    return { nodeId, wireId: wire ? wire.id : null }
  })
}

/** Plain-language description of a circuit, used for screen readers. */
export function describeCircuit(diagram) {
  const nodesById = indexNodes(diagram.nodes)
  const order = diagram.trace ?? diagram.nodes.map((node) => node.id)
  const path = order.map((id) => nodesById[id]?.label ?? id).join(', then ')
  return `Simplified educational circuit: ${diagram.title}. Current path: ${path}.`
}

/**
 * Wiring Lab check.
 * `attempt` and `solution` are arrays of component ids in connection order.
 */
export function checkCircuitOrder(attempt, exercise) {
  const solution = exercise.solution
  if (attempt.length === 0) {
    return { status: 'empty', message: 'Add components to the circuit before checking.' }
  }
  if (attempt.length < solution.length) {
    return {
      status: 'incomplete',
      message: `The circuit is not finished yet. A working circuit here needs ${solution.length} connection points.`,
    }
  }
  if (attempt.length > solution.length) {
    return {
      status: 'incorrect',
      message: 'There are more components than this circuit needs. Remove the extra ones.',
    }
  }

  const firstMistake = attempt.findIndex((id, index) => id !== solution[index])
  if (firstMistake === -1) {
    return { status: 'correct', message: 'Correct! You completed the circuit.' }
  }

  const expected = exercise.componentLabels[solution[firstMistake]] ?? solution[firstMistake]
  const previous =
    firstMistake === 0
      ? 'the start of the circuit'
      : exercise.componentLabels[solution[firstMistake - 1]] ?? solution[firstMistake - 1]

  return {
    status: 'incorrect',
    message: `Check the connection after ${previous}. In this exercise the current should reach the ${expected} next.`,
  }
}
