// Diagnostics Lab scenarios.
// All readings are SIMULATED educational values. They are not measurements
// from a real vehicle and real values vary between vehicles.

export const diagnosticScenarios = [
  {
    id: 'starter-no-crank',
    title: 'Starter motor does not operate',
    difficulty: 'Beginner',
    diagramId: 'starting-system',
    complaint:
      'The driver turns the key to start. The dash lights stay on, but the starter motor does not turn and there is no click.',
    symptoms: [
      'Dash warning lamps stay on when the key is turned to start',
      'No click from the starter area',
      'Headlights do not dim when starting is attempted',
    ],
    testPoints: [
      {
        id: 'battery-pos',
        label: 'Battery positive terminal',
        readings: { voltage: '12.6 V', resistance: '—', continuity: 'Continuity' },
      },
      {
        id: 'fuse-in',
        label: 'Starter circuit fuse — supply side',
        readings: { voltage: '12.6 V', resistance: '—', continuity: 'Continuity' },
      },
      {
        id: 'fuse-out',
        label: 'Starter circuit fuse — load side',
        readings: { voltage: '0.0 V', resistance: 'OL', continuity: 'No continuity' },
      },
      {
        id: 'relay-control',
        label: 'Starter relay control terminal',
        readings: { voltage: '0.0 V', resistance: 'OL', continuity: 'No continuity' },
      },
      {
        id: 'solenoid-control',
        label: 'Starter solenoid control terminal (key in start)',
        readings: { voltage: '0.0 V', resistance: 'OL', continuity: 'No continuity' },
      },
      {
        id: 'ground-point',
        label: 'Engine ground point',
        readings: { voltage: '0.0 V', resistance: '0.1 Ω', continuity: 'Continuity' },
      },
    ],
    candidates: [
      { id: 'blown-fuse', label: 'Blown fuse in the starter control circuit' },
      { id: 'bad-ground', label: 'Poor engine ground connection' },
      { id: 'faulty-motor', label: 'Faulty starter motor' },
      { id: 'flat-battery', label: 'Discharged battery' },
    ],
    answerId: 'blown-fuse',
    hints: [
      'Compare the supply side and the load side of the fuse.',
      'The battery voltage is healthy, so the source is not the problem.',
      'A missing voltage after a protection device usually means the device is open.',
    ],
    explanation: {
      what: 'The fuse protecting the starter control circuit is open (blown).',
      why: 'Voltage is present on the supply side of the fuse but not on the load side, so the control circuit never reaches the relay and solenoid. Nothing is energised, which is why there is no click.',
      test: 'Comparing voltage on both sides of the fuse identified the open. A continuity check on the removed fuse would confirm it.',
      repair:
        'Find why the fuse failed before fitting a new one of the correct rating, then re-test the starting function.',
    },
  },
  {
    id: 'headlamp-dim',
    title: 'Headlamp is dim on one side',
    difficulty: 'Intermediate',
    diagramId: 'lighting-circuit',
    complaint: 'One headlamp works but is clearly dimmer than the other side.',
    symptoms: ['One lamp noticeably dimmer', 'No fault when the lamp is swapped to the other side', 'Corrosion visible near a body ground point'],
    testPoints: [
      { id: 'battery-pos', label: 'Battery positive terminal', readings: { voltage: '12.6 V', resistance: '—', continuity: 'Continuity' } },
      { id: 'lamp-supply', label: 'Lamp supply terminal (lights on)', readings: { voltage: '12.3 V', resistance: '—', continuity: 'Continuity' } },
      {
        id: 'lamp-ground',
        label: 'Voltage drop: lamp ground terminal to battery negative (lights on)',
        readings: { voltage: '3.8 V', resistance: '4.2 Ω', continuity: 'Continuity (high resistance)' },
      },
      { id: 'relay-out', label: 'Headlamp relay switched output', readings: { voltage: '12.4 V', resistance: '—', continuity: 'Continuity' } },
      { id: 'fuse-out', label: 'Lighting fuse — load side', readings: { voltage: '12.5 V', resistance: '—', continuity: 'Continuity' } },
    ],
    candidates: [
      { id: 'bad-ground', label: 'High resistance in the lamp ground connection' },
      { id: 'faulty-relay', label: 'Faulty headlamp relay' },
      { id: 'blown-fuse', label: 'Blown lighting fuse' },
      { id: 'faulty-switch', label: 'Faulty light switch' },
    ],
    answerId: 'bad-ground',
    hints: [
      'The lamp works, so the circuit is complete. Something is using up voltage.',
      'Measure voltage drop while the lamp is switched on.',
      'Compare how much voltage arrives at the lamp with how much is lost on the return path.',
    ],
    explanation: {
      what: 'The ground connection for that lamp has high resistance, most likely from corrosion.',
      why: 'A large voltage drop appears across the ground path while current flows, so the lamp never receives the full supply voltage and glows dimly.',
      test: 'A voltage drop test between the lamp ground terminal and the battery negative terminal, taken with the lamp switched on, exposed the loss.',
      repair: 'Clean and secure the ground connection, protect it against corrosion, then repeat the voltage drop test.',
    },
  },
  {
    id: 'fuel-pump-no-run',
    title: 'Engine cranks but does not start',
    difficulty: 'Intermediate',
    diagramId: 'fuel-pump-circuit',
    complaint: 'The engine cranks normally but does not start. No fuel pump sound is heard when the ignition is switched on.',
    symptoms: ['Normal cranking speed', 'No pump priming sound', 'No fuel pressure at the rail'],
    testPoints: [
      { id: 'fuse-out', label: 'Pump fuse — load side', readings: { voltage: '12.5 V', resistance: '—', continuity: 'Continuity' } },
      { id: 'relay-coil', label: 'Relay coil control (ignition on)', readings: { voltage: '12.4 V', resistance: '78 Ω', continuity: 'Continuity' } },
      { id: 'relay-out', label: 'Relay switched output', readings: { voltage: '0.0 V', resistance: 'OL', continuity: 'No continuity' } },
      { id: 'pump-supply', label: 'Pump connector supply', readings: { voltage: '0.0 V', resistance: 'OL', continuity: 'No continuity' } },
      { id: 'pump-ground', label: 'Pump connector ground', readings: { voltage: '0.0 V', resistance: '0.2 Ω', continuity: 'Continuity' } },
    ],
    candidates: [
      { id: 'faulty-relay', label: 'Faulty relay: coil energised but contacts not closing' },
      { id: 'faulty-pump', label: 'Faulty fuel pump' },
      { id: 'bad-ground', label: 'Poor pump ground connection' },
      { id: 'blown-fuse', label: 'Blown pump fuse' },
    ],
    answerId: 'faulty-relay',
    hints: [
      'The control side and the load side of a relay are two different circuits.',
      'The coil is receiving its control voltage.',
      'Check whether the switched output follows the control.',
    ],
    explanation: {
      what: 'The pump relay is faulty: the coil is energised but the contacts are not passing current.',
      why: 'The supply and the coil control are both correct, yet the switched output stays at zero volts, so the pump never receives power.',
      test: 'Comparing the relay coil control with the relay switched output separated the control circuit from the load circuit.',
      repair: 'Replace the relay with the correct type and confirm the pump runs and pressure builds.',
    },
  },
  {
    id: 'fan-open-wire',
    title: 'Cooling fan never runs',
    difficulty: 'Advanced',
    diagramId: 'cooling-fan-circuit',
    complaint: 'The engine temperature rises in traffic and the cooling fan never runs.',
    symptoms: ['Temperature rises when stationary', 'Fan never heard', 'Fan circuit fault code stored'],
    testPoints: [
      { id: 'fuse-out', label: 'Fan fuse — load side', readings: { voltage: '12.5 V', resistance: '—', continuity: 'Continuity' } },
      { id: 'relay-out', label: 'Relay switched output', readings: { voltage: '12.4 V', resistance: '—', continuity: 'Continuity' } },
      { id: 'fan-supply', label: 'Fan connector supply', readings: { voltage: '0.0 V', resistance: 'OL', continuity: 'No continuity' } },
      { id: 'wire-check', label: 'Continuity: relay output to fan connector (disconnected)', readings: { voltage: '—', resistance: 'OL', continuity: 'No continuity' } },
      { id: 'fan-ground', label: 'Fan connector ground', readings: { voltage: '0.0 V', resistance: '0.2 Ω', continuity: 'Continuity' } },
    ],
    candidates: [
      { id: 'broken-wire', label: 'Broken wire between the relay output and the fan' },
      { id: 'faulty-relay', label: 'Faulty fan relay' },
      { id: 'faulty-motor', label: 'Seized fan motor' },
      { id: 'bad-ground', label: 'Poor fan ground connection' },
    ],
    answerId: 'broken-wire',
    hints: [
      'Voltage is leaving the relay but not arriving at the fan.',
      'Test the wire itself with the circuit disconnected.',
      'An "OL" reading on a wire means the path is broken.',
    ],
    explanation: {
      what: 'The wire between the relay output and the fan connector is broken (open circuit).',
      why: 'The relay switches correctly and voltage is present at its output, but nothing reaches the fan, so the motor can never run.',
      test: 'A continuity check on the disconnected wire showed "OL", which confirms a broken path rather than a component fault.',
      repair: 'Locate the damage, repair or replace the wiring section properly, and protect it from the original cause of damage.',
    },
  },
  {
    id: 'switch-fault',
    title: 'Lamp only works sometimes',
    difficulty: 'Advanced',
    diagramId: 'basic-lamp-circuit',
    complaint: 'A lamp works intermittently. Moving the switch sometimes brings it back on.',
    symptoms: ['Intermittent operation', 'Fuse is good', 'Lamp and ground both test fine'],
    testPoints: [
      { id: 'fuse-out', label: 'Fuse — load side', readings: { voltage: '12.5 V', resistance: '—', continuity: 'Continuity' } },
      { id: 'switch-in', label: 'Switch input terminal', readings: { voltage: '12.5 V', resistance: '—', continuity: 'Continuity' } },
      { id: 'switch-out', label: 'Switch output terminal (switch closed)', readings: { voltage: '4.1 V', resistance: '—', continuity: 'Intermittent continuity' } },
      { id: 'switch-drop', label: 'Voltage drop across the switch (lamp on)', readings: { voltage: '8.4 V', resistance: '6.8 Ω', continuity: 'Intermittent continuity' } },
      { id: 'lamp-ground', label: 'Voltage drop: lamp ground to battery negative', readings: { voltage: '0.1 V', resistance: '0.2 Ω', continuity: 'Continuity' } },
    ],
    candidates: [
      { id: 'faulty-switch', label: 'Faulty switch with burnt internal contacts' },
      { id: 'bad-ground', label: 'Poor lamp ground connection' },
      { id: 'blown-fuse', label: 'Blown fuse' },
      { id: 'faulty-lamp', label: 'Faulty lamp' },
    ],
    answerId: 'faulty-switch',
    hints: [
      'Voltage arrives at the switch correctly.',
      'Measure across the switch while the circuit is working.',
      'A large voltage drop across a closed switch is not normal.',
    ],
    explanation: {
      what: 'The switch has high resistance across its internal contacts.',
      why: 'A large part of the supply voltage is lost inside the switch, so the lamp receives too little voltage and the fault comes and goes as the contacts move.',
      test: 'A voltage drop measurement taken across the closed switch while the lamp was on showed the loss clearly.',
      repair: 'Replace the switch, then confirm that the voltage drop across the new switch is very small under load.',
    },
  },
]

export function getScenario(id) {
  return diagnosticScenarios.find((scenario) => scenario.id === id) ?? null
}
