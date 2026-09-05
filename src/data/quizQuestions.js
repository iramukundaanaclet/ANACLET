// Quiz content. Question types: 'multiple', 'truefalse', 'component', 'fault'.

export const quizCategories = [
  { id: 'basic-electricity', name: 'Basic Electricity', description: 'Voltage, current, resistance and complete circuits.' },
  { id: 'battery', name: 'Battery', description: 'Battery function, connections and testing ideas.' },
  { id: 'starting', name: 'Starting', description: 'Control circuit and power circuit of the starting system.' },
  { id: 'charging', name: 'Charging', description: 'Alternator operation and charging behaviour.' },
  { id: 'sensors', name: 'Sensors', description: 'Sensor wiring, signals and failure symptoms.' },
  { id: 'actuators', name: 'Actuators', description: 'Injectors, relays, pumps, fans and coils.' },
  { id: 'diagnostics', name: 'Diagnostics', description: 'Test methods and fault-finding logic.' },
]

export const quizQuestions = [
  // Basic electricity
  {
    id: 'be-1',
    category: 'basic-electricity',
    type: 'multiple',
    question: 'Which statement best describes current?',
    options: ['Electrical pressure', 'The flow of electricity', 'Opposition to flow', 'Stored chemical energy'],
    answerIndex: 1,
    explanation: 'Current is the flow. Voltage is the pressure that pushes it, resistance opposes it.',
  },
  {
    id: 'be-2',
    category: 'basic-electricity',
    type: 'truefalse',
    question: 'A circuit can work without a return path to the source.',
    options: ['True', 'False'],
    answerIndex: 1,
    explanation: 'Current must return to its source. On a vehicle the return path is usually the ground connection.',
  },
  {
    id: 'be-3',
    category: 'basic-electricity',
    type: 'component',
    question: 'Which component protects the wiring from excessive current?',
    options: ['Relay', 'Fuse', 'Sensor', 'Ground strap'],
    answerIndex: 1,
    explanation: 'The fuse element melts and opens the circuit before the wiring is damaged.',
  },
  {
    id: 'be-4',
    category: 'basic-electricity',
    type: 'fault',
    question: 'A fuse blows immediately every time it is replaced. What is the most likely fault?',
    options: ['Open circuit', 'Short circuit', 'High resistance connection', 'Weak battery'],
    answerIndex: 1,
    explanation: 'An unwanted low-resistance path lets far too much current flow, so the fuse opens immediately.',
  },
  // Battery
  {
    id: 'bat-1',
    category: 'battery',
    type: 'multiple',
    question: 'What is the main job of the battery?',
    options: [
      'To generate electricity while driving',
      'To store energy and supply it when needed',
      'To regulate charging voltage',
      'To control the injectors',
    ],
    answerIndex: 1,
    explanation: 'The battery stores energy. The alternator generates energy while the engine runs.',
  },
  {
    id: 'bat-2',
    category: 'battery',
    type: 'truefalse',
    question: 'A battery with normal resting voltage is always able to crank the engine.',
    options: ['True', 'False'],
    answerIndex: 1,
    explanation: 'Resting voltage shows state of charge only. Weakness usually appears under load.',
  },
  {
    id: 'bat-3',
    category: 'battery',
    type: 'fault',
    question: 'Cranking is slow and the headlights dim heavily. Which check comes first?',
    options: ['Replace the starter motor', 'Check battery condition and cable connections', 'Replace the ignition switch', 'Replace the alternator'],
    answerIndex: 1,
    explanation: 'Everything in the starting system depends on the battery and its cables, so they are checked first.',
  },
  // Starting
  {
    id: 'st-1',
    category: 'starting',
    type: 'multiple',
    question: 'Why does the starting system use a relay and a solenoid?',
    options: [
      'To increase the battery voltage',
      'So a small switch can control a very large current',
      'To reduce engine noise',
      'To measure the starter current',
    ],
    answerIndex: 1,
    explanation: 'The control circuit stays small while the relay and solenoid handle the heavy current.',
  },
  {
    id: 'st-2',
    category: 'starting',
    type: 'fault',
    question: 'Turning the key produces no sound at all. Which area is most suspect?',
    options: ['The control circuit', 'The starter motor brushes', 'The alternator', 'The cooling fan relay'],
    answerIndex: 0,
    explanation: 'With no click at all, the solenoid was probably never energised, which points at the control circuit.',
  },
  {
    id: 'st-3',
    category: 'starting',
    type: 'component',
    question: 'Which component connects heavy battery current directly to the starter motor?',
    options: ['Ignition switch', 'Starter solenoid', 'Fuse box', 'ECU'],
    answerIndex: 1,
    explanation: 'The solenoid contains the high-current contacts and also engages the starter drive.',
  },
  // Charging
  {
    id: 'ch-1',
    category: 'charging',
    type: 'multiple',
    question: 'What does the alternator do while the engine runs?',
    options: [
      'Only charges the battery',
      'Supplies the electrical loads and recharges the battery',
      'Stores energy chemically',
      'Controls the ignition timing',
    ],
    answerIndex: 1,
    explanation: 'It has to cover the running loads and still recharge the battery.',
  },
  {
    id: 'ch-2',
    category: 'charging',
    type: 'truefalse',
    question: 'Every vehicle must show exactly the same charging voltage.',
    options: ['True', 'False'],
    answerIndex: 1,
    explanation: 'Charging strategies differ. Always compare with the specification for that vehicle.',
  },
  {
    id: 'ch-3',
    category: 'charging',
    type: 'fault',
    question: 'The battery goes flat overnight although the charging voltage is correct. What should be investigated?',
    options: ['Excessive current draw with everything switched off', 'The starter motor', 'The headlamp relay only', 'The spark plugs'],
    answerIndex: 0,
    explanation: 'If charging is good, something is consuming energy while the vehicle is parked.',
  },
  // Sensors
  {
    id: 'sn-1',
    category: 'sensors',
    type: 'multiple',
    question: 'What are the three connections of a typical three-wire sensor?',
    options: [
      'Supply, ground and signal',
      'Supply, supply and ground',
      'Signal, signal and shield',
      'Ground, ground and shield',
    ],
    answerIndex: 0,
    explanation: 'A reference/supply voltage, a sensor ground and a signal wire back to the control unit.',
  },
  {
    id: 'sn-2',
    category: 'sensors',
    type: 'component',
    question: 'Which sensor tells the control unit the position and speed of the crankshaft?',
    options: ['MAP sensor', 'CKP sensor', 'ECT sensor', 'Oxygen sensor'],
    answerIndex: 1,
    explanation: 'The crankshaft position sensor provides position and speed information.',
  },
  {
    id: 'sn-3',
    category: 'sensors',
    type: 'fault',
    question: 'A temperature reading is stuck at an extreme value. What should be checked before replacing the sensor?',
    options: ['The tyre pressure', 'The signal wire and ground for open or short circuits', 'The alternator belt', 'The starter solenoid'],
    answerIndex: 1,
    explanation: 'Wiring faults can produce exactly the same extreme reading as a failed sensor.',
  },
  // Actuators
  {
    id: 'ac-1',
    category: 'actuators',
    type: 'multiple',
    question: 'In many systems the control unit operates an injector by:',
    options: [
      'Supplying high voltage to it',
      'Completing the circuit to ground',
      'Changing its resistance',
      'Increasing fuel pressure',
    ],
    answerIndex: 1,
    explanation: 'The injector has a supply and the control unit switches the ground side to control opening time.',
  },
  {
    id: 'ac-2',
    category: 'actuators',
    type: 'component',
    question: 'Which component lets a small control signal switch a heavy load?',
    options: ['Relay', 'Sensor', 'Resistor', 'Fuse'],
    answerIndex: 0,
    explanation: 'A relay uses a small coil current to close contacts that carry the load current.',
  },
  {
    id: 'ac-3',
    category: 'actuators',
    type: 'fault',
    question: 'A fan does not run. The relay is commanded and supply reaches the fan connector. What is most likely?',
    options: ['Blown main fuse', 'Poor fan ground connection', 'Faulty ignition switch', 'Faulty crankshaft sensor'],
    answerIndex: 1,
    explanation: 'Supply is present, so the missing part of the circuit is the return path to ground.',
  },
  // Diagnostics
  {
    id: 'dg-1',
    category: 'diagnostics',
    type: 'multiple',
    question: 'Why is a voltage drop test useful?',
    options: [
      'It works only with the circuit switched off',
      'It shows losses while normal current is flowing',
      'It replaces the need for a wiring diagram',
      'It measures fuel pressure',
    ],
    answerIndex: 1,
    explanation: 'Some connections only reveal their resistance when they carry real current.',
  },
  {
    id: 'dg-2',
    category: 'diagnostics',
    type: 'truefalse',
    question: 'A fault code always identifies the failed component.',
    options: ['True', 'False'],
    answerIndex: 1,
    explanation: 'A code describes a circuit or condition. Wiring, connectors and grounds must still be tested.',
  },
  {
    id: 'dg-3',
    category: 'diagnostics',
    type: 'fault',
    question: 'A multimeter set to resistance shows "OL" across a wire. What does that suggest?',
    options: ['A short circuit', 'An open circuit', 'A good connection', 'Excessive current'],
    answerIndex: 1,
    explanation: '"OL" means the resistance is above the range of the meter, which normally indicates a broken path.',
  },
]

export function questionsForCategory(categoryId) {
  return quizQuestions.filter((question) => question.category === categoryId)
}

export function recommendationFor(percent, categoryName) {
  if (percent >= 90) {
    return `Excellent. You are ready for the advanced diagnosis exercises in the Diagnostics Lab.`
  }
  if (percent >= 70) {
    return `Good job. Review the ${categoryName} module once more, then try a Diagnostics Lab scenario.`
  }
  if (percent >= 50) {
    return `A reasonable start. Work through the ${categoryName} module again and repeat this quiz.`
  }
  return `Take your time with the ${categoryName} module and the interactive diagrams before repeating this quiz.`
}
