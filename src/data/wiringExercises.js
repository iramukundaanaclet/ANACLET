// Wiring Lab exercises.
// The learner builds the circuit by adding components in the correct order.

export const wiringExercises = [
  {
    id: 'lamp-circuit',
    title: 'Make the lamp work',
    difficulty: 'Beginner',
    brief: 'Connect the circuit so that the lamp operates when the switch is closed.',
    toolbox: ['battery', 'fuse', 'switch', 'lamp', 'relay', 'motor', 'sensor', 'ecu', 'ground'],
    componentLabels: {
      battery: 'Battery',
      fuse: 'Fuse',
      switch: 'Switch',
      lamp: 'Lamp',
      relay: 'Relay',
      motor: 'Motor',
      sensor: 'Sensor',
      ecu: 'ECU',
      ground: 'Ground',
    },
    solution: ['battery', 'fuse', 'switch', 'lamp', 'ground'],
    hint: 'Protect the circuit first, then control it, then do the work, and finally return to ground.',
    successNote:
      'This is the pattern behind almost every vehicle circuit: source, protection, control, load, return path.',
  },
  {
    id: 'relay-lamp-circuit',
    title: 'Use a relay to run a headlamp',
    difficulty: 'Intermediate',
    brief:
      'Build a relay-controlled lighting circuit so that the switch only carries the small control current.',
    toolbox: ['battery', 'fuse', 'switch', 'relay', 'lamp', 'motor', 'sensor', 'ecu', 'ground'],
    componentLabels: {
      battery: 'Battery',
      fuse: 'Fuse',
      switch: 'Light Switch',
      relay: 'Relay',
      lamp: 'Headlamp',
      motor: 'Motor',
      sensor: 'Sensor',
      ecu: 'ECU',
      ground: 'Ground',
    },
    solution: ['battery', 'fuse', 'switch', 'relay', 'lamp', 'ground'],
    hint: 'The switch operates the relay, and the relay feeds the lamp.',
    successNote: 'Relays keep heavy current away from dash switches and control units.',
  },
  {
    id: 'starter-control-circuit',
    title: 'Build the starting circuit',
    difficulty: 'Intermediate',
    brief: 'Connect the starting system so that the ignition switch can operate the starter motor.',
    toolbox: ['battery', 'fuse', 'ignition', 'relay', 'solenoid', 'starter', 'lamp', 'sensor', 'ground'],
    componentLabels: {
      battery: 'Battery',
      fuse: 'Fuse',
      ignition: 'Ignition Switch',
      relay: 'Starter Relay',
      solenoid: 'Starter Solenoid',
      starter: 'Starter Motor',
      lamp: 'Lamp',
      sensor: 'Sensor',
      ground: 'Ground',
    },
    solution: ['battery', 'fuse', 'ignition', 'relay', 'solenoid', 'starter', 'ground'],
    hint: 'A small control current from the ignition switch operates the relay, which then feeds the solenoid.',
    successNote:
      'The control circuit is small; the solenoid contacts carry the heavy current to the starter motor.',
  },
  {
    id: 'ecu-actuator-circuit',
    title: 'Control an actuator with the ECU',
    difficulty: 'Advanced',
    brief: 'Build a circuit where the ECU switches an actuator through a relay.',
    toolbox: ['battery', 'fuse', 'relay', 'ecu', 'motor', 'lamp', 'sensor', 'switch', 'ground'],
    componentLabels: {
      battery: 'Battery',
      fuse: 'Fuse',
      relay: 'Relay',
      ecu: 'ECU',
      motor: 'Fan Motor',
      lamp: 'Lamp',
      sensor: 'Sensor',
      switch: 'Switch',
      ground: 'Ground',
    },
    solution: ['battery', 'fuse', 'relay', 'ecu', 'motor', 'ground'],
    hint: 'The ECU controls the relay coil; the relay contacts then feed the motor.',
    successNote:
      'Control units switch small control circuits. Relays carry the current that would damage a control unit output.',
  },
]

export function getExercise(id) {
  return wiringExercises.find((exercise) => exercise.id === id) ?? null
}
