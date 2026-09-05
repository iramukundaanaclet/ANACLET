import { componentLibrary } from './components.js'
import { NODE_HEIGHT, NODE_WIDTH } from '../utils/circuitLogic.js'

// --- Layout helper -----------------------------------------------------
// Every diagram in this MVP is a simplified chain of components.
// The helper places the chain in rows that "snake" left to right, then
// right to left, so long circuits still fit inside the drawing area.

const COLUMNS = 4
const COL_GAP = 220
const ROW_GAP = 130
const MARGIN_X = 30
const MARGIN_Y = 34

function layoutChain(steps) {
  const nodes = steps.map((step, index) => {
    const row = Math.floor(index / COLUMNS)
    const positionInRow = index % COLUMNS
    const column = row % 2 === 0 ? positionInRow : COLUMNS - 1 - positionInRow
    const base = componentLibrary[step.component] ?? {}
    return {
      id: step.id,
      label: step.label ?? base.label ?? step.id,
      component: step.component,
      kind: base.type ?? 'load',
      note: step.note ?? null,
      x: MARGIN_X + column * COL_GAP,
      y: MARGIN_Y + row * ROW_GAP,
      w: NODE_WIDTH,
      h: NODE_HEIGHT,
      row,
    }
  })

  const wires = []
  for (let index = 0; index < nodes.length - 1; index += 1) {
    const from = nodes[index]
    const to = nodes[index + 1]
    const kind = steps[index + 1].wire ?? 'power'
    if (from.row === to.row) {
      const leftToRight = from.row % 2 === 0
      wires.push({
        id: `${from.id}-${to.id}`,
        from: from.id,
        to: to.id,
        kind,
        fromSide: leftToRight ? 'right' : 'left',
        toSide: leftToRight ? 'left' : 'right',
      })
    } else {
      wires.push({
        id: `${from.id}-${to.id}`,
        from: from.id,
        to: to.id,
        kind,
        fromSide: 'bottom',
        toSide: 'top',
      })
    }
  }

  const rows = Math.max(1, Math.ceil(steps.length / COLUMNS))
  const width = MARGIN_X * 2 + (COLUMNS - 1) * COL_GAP + NODE_WIDTH
  const height = MARGIN_Y * 2 + (rows - 1) * ROW_GAP + NODE_HEIGHT
  return { nodes, wires, width, height }
}

function buildDiagram(meta, steps) {
  const { nodes, wires, width, height } = layoutChain(steps)
  return {
    ...meta,
    nodes,
    wires,
    width,
    height,
    trace: nodes.map((node) => node.id),
  }
}

// --- Diagram definitions ----------------------------------------------

export const diagrams = [
  buildDiagram(
    {
      id: 'basic-lamp-circuit',
      title: 'Basic Lamp Circuit',
      system: 'Basic Circuits',
      difficulty: 'Beginner',
      description:
        'The smallest complete circuit: a source, protection, a switch, a load and a return path to ground.',
      summary:
        'Current leaves the battery, passes through the fuse and switch, does work in the lamp, and returns to the battery through the ground path.',
    },
    [
      { id: 'battery', component: 'battery' },
      { id: 'fuse', component: 'fuse' },
      { id: 'switch', component: 'switch' },
      { id: 'lamp', component: 'lamp' },
      { id: 'ground', component: 'ground', wire: 'ground' },
    ],
  ),
  buildDiagram(
    {
      id: 'starting-system',
      title: 'Starting System (Simplified)',
      system: 'Starting',
      difficulty: 'Intermediate',
      description:
        'How a small control current from the ignition switch lets heavy battery current reach the starter motor.',
      summary:
        'The ignition switch energises the starter relay. The relay closes and feeds the starter solenoid, which then connects heavy current to the starter motor.',
    },
    [
      { id: 'battery', component: 'battery' },
      { id: 'fuse', component: 'fuse' },
      { id: 'ignition', component: 'ignitionSwitch', wire: 'signal' },
      { id: 'relay', component: 'relay', label: 'Starter Relay', wire: 'signal' },
      { id: 'solenoid', component: 'starterSolenoid' },
      { id: 'starter', component: 'starterMotor' },
      { id: 'ground', component: 'ground', wire: 'ground' },
    ],
  ),
  buildDiagram(
    {
      id: 'charging-system',
      title: 'Charging System (Simplified)',
      system: 'Charging',
      difficulty: 'Intermediate',
      description:
        'How the alternator supplies the electrical system and recharges the battery while the engine runs.',
      summary:
        'The alternator output feeds the main fuse and distribution point, which supplies the vehicle loads and recharges the battery.',
    },
    [
      { id: 'alternator', component: 'alternator' },
      { id: 'mainfuse', component: 'fuse', label: 'Main Fuse' },
      { id: 'fusebox', component: 'fuseBox' },
      { id: 'battery', component: 'battery' },
      { id: 'ground', component: 'ground', wire: 'ground' },
    ],
  ),
  buildDiagram(
    {
      id: 'lighting-circuit',
      title: 'Headlamp Circuit (Simplified)',
      system: 'Lighting',
      difficulty: 'Beginner',
      description:
        'A relay-controlled lighting circuit, the classic example of using a relay to keep heavy current out of the dash switch.',
      summary:
        'The light switch only carries the small relay control current. The relay carries the heavier lamp current.',
    },
    [
      { id: 'battery', component: 'battery' },
      { id: 'fuse', component: 'fuse', label: 'Lighting Fuse' },
      { id: 'switch', component: 'switch', label: 'Light Switch', wire: 'signal' },
      { id: 'relay', component: 'relay', label: 'Headlamp Relay', wire: 'signal' },
      { id: 'lamp', component: 'lamp', label: 'Headlamp' },
      { id: 'ground', component: 'ground', wire: 'ground' },
    ],
  ),
  buildDiagram(
    {
      id: 'ignition-circuit',
      title: 'Ignition Coil Circuit (Simplified)',
      system: 'Ignition',
      difficulty: 'Intermediate',
      description:
        'How the control unit switches the primary side of an ignition coil to create a spark.',
      summary:
        'The coil receives a supply. The control unit switches the primary circuit on and off, and the coil produces high voltage on its secondary side.',
    },
    [
      { id: 'battery', component: 'battery' },
      { id: 'fuse', component: 'fuse', label: 'Ignition Fuse' },
      { id: 'ignition', component: 'ignitionSwitch' },
      { id: 'coil', component: 'ignitionCoil' },
      { id: 'ecu', component: 'ecu', label: 'ECU (driver)', wire: 'signal' },
      { id: 'ground', component: 'ground', wire: 'ground' },
    ],
  ),
  buildDiagram(
    {
      id: 'fuel-injection-circuit',
      title: 'Fuel Injector Control (Simplified)',
      system: 'Fuel Injection',
      difficulty: 'Advanced',
      description:
        'A typical arrangement where the injector receives a supply and the control unit switches the ground side.',
      summary:
        'The injector always has a supply when the system is on. The control unit decides when to complete the circuit to ground, which decides how long the injector opens.',
    },
    [
      { id: 'battery', component: 'battery' },
      { id: 'relay', component: 'relay', label: 'Main Relay' },
      { id: 'injector', component: 'injector' },
      { id: 'ecu', component: 'ecu', label: 'ECU (driver)', wire: 'signal' },
      { id: 'ground', component: 'ground', wire: 'ground' },
    ],
  ),
  buildDiagram(
    {
      id: 'cooling-fan-circuit',
      title: 'Cooling Fan Circuit (Simplified)',
      system: 'Cooling Fan',
      difficulty: 'Intermediate',
      description:
        'A fan circuit where the control unit provides the relay control and the relay carries the fan current.',
      summary:
        'The control unit grounds the relay coil. The relay contacts then feed the fan motor from a fused supply.',
    },
    [
      { id: 'battery', component: 'battery' },
      { id: 'fuse', component: 'fuse', label: 'Fan Fuse' },
      { id: 'relay', component: 'relay', label: 'Fan Relay' },
      { id: 'ecu', component: 'ecu', label: 'ECU (coil control)', wire: 'signal' },
      { id: 'fan', component: 'fanMotor' },
      { id: 'ground', component: 'ground', wire: 'ground' },
    ],
  ),
  buildDiagram(
    {
      id: 'sensor-circuit',
      title: 'Three-Wire Sensor Circuit (Simplified)',
      system: 'Sensors',
      difficulty: 'Intermediate',
      description:
        'The common sensor arrangement: a reference voltage, a sensor ground and a signal wire back to the control unit.',
      summary:
        'The control unit supplies a reference voltage, provides a ground, and reads the signal wire to understand what the sensor is measuring.',
    },
    [
      { id: 'ecu-ref', component: 'ecu', label: 'ECU Reference', wire: 'signal' },
      { id: 'sensor', component: 'sensor', wire: 'signal' },
      { id: 'ecu-signal', component: 'ecu', label: 'ECU Signal Input', wire: 'signal' },
      { id: 'ground', component: 'ground', label: 'Sensor Ground', wire: 'ground' },
    ],
  ),
  buildDiagram(
    {
      id: 'fuel-pump-circuit',
      title: 'Fuel Pump Circuit (Simplified)',
      system: 'Actuators',
      difficulty: 'Beginner',
      description: 'A relay-controlled pump circuit, controlled by the engine management system.',
      summary:
        'The control unit energises the pump relay, and the relay feeds the pump from a fused supply.',
    },
    [
      { id: 'battery', component: 'battery' },
      { id: 'fuse', component: 'fuse', label: 'Pump Fuse' },
      { id: 'relay', component: 'relay', label: 'Fuel Pump Relay' },
      { id: 'pump', component: 'fuelPump' },
      { id: 'ground', component: 'ground', wire: 'ground' },
    ],
  ),
]

export const diagramCategories = [
  'All',
  ...Array.from(new Set(diagrams.map((diagram) => diagram.system))),
]

export const difficultyLevels = ['All', 'Beginner', 'Intermediate', 'Advanced']

export function getDiagram(id) {
  return diagrams.find((diagram) => diagram.id === id) ?? null
}
