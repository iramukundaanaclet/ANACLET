// Learning modules. The text is written for beginners and is intentionally
// manufacturer-neutral: real specifications must always come from the
// vehicle manufacturer's service information.

export const modules = [
  {
    id: 'basic-electricity',
    title: 'Basic Automotive Electricity',
    description:
      'Voltage, current, resistance and the idea of a complete circuit, explained with vehicle examples.',
    difficulty: 'Beginner',
    duration: '25 min',
    diagramId: 'basic-lamp-circuit',
    quizCategory: 'basic-electricity',
    intro:
      'Everything electrical on a vehicle follows the same few rules. Once you understand voltage, current, resistance and the complete circuit, every wiring diagram becomes easier to read.',
    objectives: [
      'Explain voltage, current and resistance in simple words',
      'Describe what makes a circuit "complete"',
      'Recognise an open circuit and a short circuit',
      'Understand why a bad ground causes strange faults',
    ],
    theory: [
      {
        heading: 'Voltage, current and resistance',
        body: 'Voltage is electrical pressure, current is the flow of electricity, and resistance is anything that opposes that flow. If the pressure is there but the flow is missing, something in the path is blocking it.',
      },
      {
        heading: 'A circuit must be complete',
        body: 'Current has to leave the source, pass through the load and return to the source. On a vehicle the return path is usually the body metal, which we call ground.',
      },
      {
        heading: 'Open circuit and short circuit',
        body: 'An open circuit is a broken path, so nothing works. A short circuit is an unwanted path, so too much current flows and the fuse normally blows.',
      },
      {
        heading: 'Voltage drop',
        body: 'When current flows through a bad connection, some voltage is "used up" there instead of at the load. Measuring voltage drop while the circuit is working is one of the most useful tests in automotive electrics.',
      },
    ],
    componentKeys: ['battery', 'fuse', 'switch', 'lamp', 'ground'],
    practical: {
      title: 'Practical example',
      body: 'A lamp is dim. The supply voltage at the battery looks fine, but a corroded ground connection adds resistance. Under load, part of the voltage is lost at that connection, so the lamp cannot get the full voltage it needs.',
    },
    faults: [
      'Blown fuse caused by a short circuit',
      'Corroded or loose ground connection',
      'Broken wire inside the insulation',
      'High resistance in a connector',
    ],
    testing: [
      'Confirm the complaint and check the fuse first.',
      'Measure voltage at the load supply side with the circuit switched on.',
      'Measure voltage drop on the ground side while the circuit is working.',
      'Compare the readings with what a healthy circuit should show for that vehicle.',
    ],
    check: {
      question: 'A lamp does not light. You measure supply voltage at the lamp, and it is normal. What should you check next?',
      options: ['The battery state of charge', 'The ground (return) path of the lamp', 'The ignition switch', 'The alternator output'],
      answerIndex: 1,
      explanation:
        'Supply voltage is present, so the fault is most likely in the return path. A missing or high-resistance ground stops the circuit from being complete.',
    },
  },
  {
    id: 'battery-system',
    title: 'Battery System',
    description: 'What the battery does, how it is connected, and how to think about testing it.',
    difficulty: 'Beginner',
    duration: '20 min',
    diagramId: 'basic-lamp-circuit',
    quizCategory: 'battery',
    intro:
      'The battery is the reference point for the whole electrical system. Many "electronic" faults are really battery or connection faults.',
    objectives: [
      'Describe the job of the battery',
      'Identify the main battery connections',
      'Understand state of charge versus capacity',
      'Describe a safe testing approach',
    ],
    theory: [
      {
        heading: 'What the battery does',
        body: 'It stores energy chemically, supplies the very high current needed for starting, and supports the system when the alternator cannot cover the demand.',
      },
      {
        heading: 'Connections matter',
        body: 'Battery cables and terminals carry very high current when starting. A small amount of corrosion can create a large voltage drop.',
      },
      {
        heading: 'State of charge and capacity',
        body: 'State of charge is how full the battery is right now. Capacity is how much it can hold and deliver. A battery can be fully charged and still be too weak to crank the engine.',
      },
    ],
    componentKeys: ['battery', 'ground', 'fuse'],
    practical: {
      title: 'Practical example',
      body: 'The engine cranks slowly. The battery voltage looks acceptable with everything off, but during cranking it falls sharply. That behaviour under load points towards the battery or its cables rather than the starter itself.',
    },
    faults: ['Low state of charge', 'Corroded terminals', 'Loose cable clamps', 'Internally failed cell'],
    testing: [
      'Inspect terminals and cables before any measurement.',
      'Measure resting DC voltage with everything switched off.',
      'Watch how the voltage behaves while the engine is cranked.',
      'Compare results with the specification for that vehicle and battery type.',
    ],
    check: {
      question: 'Why is a battery test under load more useful than a simple voltage reading?',
      options: [
        'Because voltage only exists under load',
        'Because a weak battery can show acceptable voltage until current is drawn',
        'Because the multimeter is more accurate under load',
        'Because the alternator is charging',
      ],
      answerIndex: 1,
      explanation:
        'Resting voltage tells you about state of charge only. Weakness usually appears when the battery has to deliver real current.',
    },
  },
  {
    id: 'starting-system',
    title: 'Starting System',
    description: 'From the ignition switch to the starter motor: control circuit versus power circuit.',
    difficulty: 'Intermediate',
    duration: '30 min',
    diagramId: 'starting-system',
    quizCategory: 'starting',
    intro:
      'The starting system is the clearest example of a small control circuit switching a very large power circuit. Understanding this split makes diagnosis much easier.',
    objectives: [
      'Follow the path from the ignition switch to the starter motor',
      'Explain why a relay and a solenoid are used',
      'Separate control-circuit faults from power-circuit faults',
      'Describe a logical test sequence',
    ],
    theory: [
      {
        heading: 'Two circuits, one system',
        body: 'The control circuit carries a small current from the ignition switch to the relay and solenoid. The power circuit carries the very large current from the battery to the starter motor.',
      },
      {
        heading: 'Why not switch it directly?',
        body: 'The current a starter needs would destroy a dash switch. The relay and solenoid let a small switch control a large load safely.',
      },
      {
        heading: 'Symptoms tell you where to look',
        body: 'A single click usually means the control side worked but the power side did not. Complete silence often points to the control side.',
      },
    ],
    componentKeys: ['battery', 'fuse', 'ignitionSwitch', 'relay', 'starterSolenoid', 'starterMotor', 'ground'],
    practical: {
      title: 'Practical example',
      body: 'Turning the key gives one click and nothing else. The relay and solenoid were energised, so the control circuit is doing its job. The next checks belong on the power side: battery condition, cables and the solenoid contacts.',
    },
    faults: [
      'Open control circuit (switch, wiring or relay)',
      'Faulty relay',
      'Burnt solenoid contacts',
      'High resistance in the heavy cables',
      'Poor engine-to-body ground',
    ],
    testing: [
      'Check battery condition first: everything else depends on it.',
      'Check for control voltage at the relay and solenoid while cranking is requested.',
      'Measure voltage available at the starter while cranking.',
      'Measure voltage drop on both the supply cable and the ground path.',
    ],
    check: {
      question: 'The starter clicks once but does not turn. Which area is most likely still to be checked?',
      options: ['The control circuit from the ignition switch', 'The high-current power circuit and battery', 'The instrument cluster', 'The charging system'],
      answerIndex: 1,
      explanation:
        'A click shows the solenoid was energised, so the control circuit worked. The fault is more likely on the high-current side.',
    },
  },
  {
    id: 'charging-system',
    title: 'Charging System',
    description: 'How the alternator supplies the vehicle and keeps the battery charged.',
    difficulty: 'Intermediate',
    duration: '25 min',
    diagramId: 'charging-system',
    quizCategory: 'charging',
    intro:
      'The charging system has to supply every load on the vehicle and still put energy back into the battery. Charging faults often show up first as strange electrical behaviour.',
    objectives: [
      'Describe the job of the alternator',
      'Explain regulation in simple terms',
      'Recognise typical charging complaints',
      'Describe how charging performance is checked',
    ],
    theory: [
      {
        heading: 'Generating and regulating',
        body: 'The alternator generates alternating current, which is rectified into direct current. A regulator keeps the output voltage inside a safe range for the battery and the electronics.',
      },
      {
        heading: 'Supply and recharge',
        body: 'While the engine runs, the alternator should carry the vehicle loads and still have capacity left to recharge the battery.',
      },
      {
        heading: 'Undercharging and overcharging',
        body: 'Undercharging slowly flattens the battery. Overcharging damages the battery and can affect other components. Both are checked by observing system voltage under controlled conditions.',
      },
    ],
    componentKeys: ['alternator', 'fuse', 'fuseBox', 'battery', 'ground'],
    practical: {
      title: 'Practical example',
      body: 'A battery keeps going flat overnight. Before replacing the battery, the charging system and any current draw with everything switched off should be checked, otherwise the new battery will fail the same way.',
    },
    faults: ['Slipping or worn drive belt', 'Faulty regulator', 'Failed rectifier diodes', 'High resistance in the charging cable', 'Poor ground'],
    testing: [
      'Inspect the drive belt and connections.',
      'Measure system voltage with the engine running.',
      'Repeat the measurement with electrical loads switched on.',
      'Compare results with the manufacturer specification for that vehicle.',
    ],
    check: {
      question: 'Which statement is correct about charging voltage?',
      options: [
        'Every vehicle must show exactly 14.0 V',
        'The correct range depends on the vehicle and charging strategy',
        'Charging voltage should equal battery resting voltage',
        'Charging voltage cannot be measured with a multimeter',
      ],
      answerIndex: 1,
      explanation:
        'Modern charging strategies vary the voltage. Always compare with the specification for the vehicle you are working on.',
    },
  },
  {
    id: 'ignition-system',
    title: 'Ignition System',
    description: 'How a low-voltage control signal becomes the high voltage needed for a spark.',
    difficulty: 'Intermediate',
    duration: '25 min',
    diagramId: 'ignition-circuit',
    quizCategory: 'basic-electricity',
    intro:
      'The ignition system turns the vehicle supply voltage into the high voltage required to jump the spark plug gap, at exactly the right moment.',
    objectives: [
      'Describe the primary and secondary circuits',
      'Explain the control unit’s role in switching the coil',
      'List common ignition-related electrical faults',
      'Describe a safe testing approach',
    ],
    theory: [
      {
        heading: 'Primary and secondary',
        body: 'The primary circuit is the low-voltage side that is switched on and off. The secondary circuit is the high-voltage side that feeds the spark plug.',
      },
      {
        heading: 'Timing comes from sensors',
        body: 'Crankshaft and camshaft position signals tell the control unit where the engine is, so it can switch the coil at the right moment.',
      },
      {
        heading: 'Electrical faults look like engine faults',
        body: 'A poor connector or a broken control wire can cause a misfire that feels mechanical. Checking supply, ground and control signal avoids replacing good parts.',
      },
    ],
    componentKeys: ['battery', 'fuse', 'ignitionSwitch', 'ignitionCoil', 'ecu', 'ground'],
    practical: {
      title: 'Practical example',
      body: 'One cylinder misfires. The coil supply is present, but the control connection is corroded, so the control unit cannot switch that coil properly. Repairing the connector fixes the misfire.',
    },
    faults: ['Damaged coil windings', 'Corroded connector', 'Broken control wire', 'Poor coil supply', 'Damaged secondary insulation'],
    testing: [
      'Confirm the coil has its supply voltage.',
      'Confirm the control unit is switching the primary circuit.',
      'Inspect connectors and wiring for damage or corrosion.',
      'Compare any resistance measurement with the specification for that coil.',
    ],
    check: {
      question: 'What does the control unit switch in a modern coil circuit?',
      options: ['The secondary high-voltage output', 'The primary (low-voltage) circuit', 'The spark plug gap', 'The battery ground cable'],
      answerIndex: 1,
      explanation:
        'The control unit switches the primary circuit. The high voltage is produced in the secondary winding as a result.',
    },
  },
  {
    id: 'lighting-system',
    title: 'Lighting System',
    description: 'Relay-controlled lighting circuits, shared grounds and why one fault affects several lamps.',
    difficulty: 'Beginner',
    duration: '20 min',
    diagramId: 'lighting-circuit',
    quizCategory: 'basic-electricity',
    intro:
      'Lighting circuits are a great place to practise reading wiring diagrams, because the circuits are simple but they show relays, shared supplies and shared grounds.',
    objectives: [
      'Read a relay-controlled lighting circuit',
      'Explain why relays are used for lamps',
      'Understand shared ground points',
      'Diagnose a lamp that does not work',
    ],
    theory: [
      {
        heading: 'Switch versus relay',
        body: 'The dash switch normally carries only the relay control current. The relay contacts carry the lamp current, which keeps heat and voltage drop away from the switch.',
      },
      {
        heading: 'Shared grounds',
        body: 'Several lamps often share one ground point. If that point corrodes, more than one lamp behaves strangely at the same time.',
      },
      {
        heading: 'Dim lamps mean resistance',
        body: 'A lamp that works but is dim usually has voltage being lost somewhere in the supply or ground path.',
      },
    ],
    componentKeys: ['battery', 'fuse', 'switch', 'relay', 'lamp', 'ground'],
    practical: {
      title: 'Practical example',
      body: 'Both rear lamps are dim and the dash warning behaves oddly. A shared, corroded ground point explains all three symptoms at once, which is faster than chasing each lamp separately.',
    },
    faults: ['Blown bulb', 'Failed relay', 'Corroded shared ground', 'Damaged wiring in a door or boot hinge', 'Poor bulb holder contact'],
    testing: [
      'Check whether one lamp or several lamps are affected.',
      'Check the fuse and relay for that circuit.',
      'Check supply voltage at the lamp holder.',
      'Check the ground path with a voltage drop test.',
    ],
    check: {
      question: 'Several lamps become dim at the same time. What is the most likely single cause?',
      options: ['All bulbs failed together', 'A shared ground connection with high resistance', 'The ignition switch', 'A blown fuse'],
      answerIndex: 1,
      explanation:
        'When several circuits are affected together, look for something they share: usually a common supply or a common ground.',
    },
  },
  {
    id: 'sensors',
    title: 'Sensors',
    description: 'How sensors tell the control unit what is happening, and how they are wired.',
    difficulty: 'Intermediate',
    duration: '30 min',
    diagramId: 'sensor-circuit',
    quizCategory: 'sensors',
    showSensorLibrary: true,
    intro:
      'A sensor turns a physical condition into an electrical signal. The control unit can only be as good as the signals it receives.',
    objectives: [
      'Describe the typical sensor wiring arrangement',
      'Explain reference voltage, sensor ground and signal',
      'Recognise the difference between a sensor fault and a wiring fault',
      'Describe a basic diagnostic approach for sensors',
    ],
    theory: [
      {
        heading: 'Two-wire and three-wire sensors',
        body: 'Some sensors change resistance and need only two wires. Others need a reference voltage, a ground and a signal wire, which is the common three-wire arrangement.',
      },
      {
        heading: 'Signal types',
        body: 'Signals can be a slowly changing voltage, a switching square wave, or a small alternating voltage generated by the sensor itself.',
      },
      {
        heading: 'Wiring first',
        body: 'Reference and ground problems produce readings that look like a failed sensor. Always confirm the supply and ground before condemning the part.',
      },
    ],
    componentKeys: ['ecu', 'sensor', 'ground'],
    practical: {
      title: 'Practical example',
      body: 'A temperature reading is stuck at an extreme value. Before replacing the sensor, the signal wire and ground are checked, because an open circuit in the wiring can produce exactly the same reading.',
    },
    faults: ['Open or shorted signal wire', 'Corroded connector', 'Missing reference voltage', 'Poor sensor ground', 'Drifted sensing element'],
    testing: [
      'Check the reference voltage at the sensor connector where the design uses one.',
      'Check the sensor ground quality.',
      'Watch how the signal changes when the measured condition changes.',
      'Compare with the specification and with a known-good comparison where available.',
    ],
    check: {
      question: 'A three-wire sensor gives no signal. What should you check first?',
      options: ['Replace the sensor immediately', 'Reference voltage and ground at the sensor connector', 'The battery capacity', 'The starter motor'],
      answerIndex: 1,
      explanation:
        'Without a correct reference and ground, even a perfect sensor cannot produce a correct signal.',
    },
  },
  {
    id: 'actuators',
    title: 'Actuators',
    description: 'How the control unit turns decisions into physical action.',
    difficulty: 'Intermediate',
    duration: '25 min',
    diagramId: 'fuel-injection-circuit',
    quizCategory: 'actuators',
    showActuatorLibrary: true,
    intro:
      'Actuators are the "doing" devices: injectors, coils, pumps, fans and solenoids. Most are controlled by switching one side of their circuit.',
    objectives: [
      'Describe the control path from the ECU to an actuator',
      'Explain high-side and low-side switching in simple words',
      'Understand why relays are used for high-current actuators',
      'Describe a basic test approach',
    ],
    theory: [
      {
        heading: 'The control chain',
        body: 'Control unit → control circuit → actuator → power or ground return. If any link is broken, the actuator cannot work.',
      },
      {
        heading: 'Switching the ground side',
        body: 'Many actuators receive a permanent supply while the system is on, and the control unit completes the circuit to ground when the device should operate.',
      },
      {
        heading: 'Relays for heavy loads',
        body: 'Fans and pumps draw too much current for a control unit output, so the control unit switches a relay and the relay carries the load.',
      },
    ],
    componentKeys: ['ecu', 'relay', 'injector', 'fuelPump', 'fanMotor', 'solenoid', 'ground'],
    practical: {
      title: 'Practical example',
      body: 'A cooling fan never runs. The relay is commanded correctly, and the supply reaches the fan connector, but the fan ground connection is corroded. Repairing the ground restores operation.',
    },
    faults: ['Open actuator coil or winding', 'Failed relay', 'Damaged control wire', 'Corroded connector', 'Poor ground'],
    testing: [
      'Confirm the actuator has its supply.',
      'Confirm the control unit or relay is switching the control side.',
      'Check the ground path under load.',
      'Only then consider the actuator itself.',
    ],
    check: {
      question: 'Why is a relay used to operate a cooling fan?',
      options: [
        'To increase the fan speed',
        'Because the fan current is too high for a control unit output',
        'To measure fan current',
        'To provide the fan ground',
      ],
      answerIndex: 1,
      explanation:
        'The relay lets a small control signal switch a heavy load, protecting the control unit and the wiring.',
    },
  },
  {
    id: 'ecu-basics',
    title: 'ECU / PCM Basics',
    description: 'What a control unit does, what it needs to work, and how to approach it safely.',
    difficulty: 'Advanced',
    duration: '25 min',
    diagramId: 'fuel-injection-circuit',
    quizCategory: 'actuators',
    intro:
      'A control unit reads inputs, applies its programming, and drives outputs. It is rarely the first thing to suspect, but understanding it helps you interpret the whole system.',
    objectives: [
      'Describe inputs, processing and outputs',
      'List what a control unit needs to operate',
      'Explain why wiring faults are more common than module failures',
      'Describe a responsible diagnostic approach',
    ],
    theory: [
      {
        heading: 'Inputs, processing, outputs',
        body: 'Sensors provide inputs. The control unit processes them. Actuators are the outputs. Fault codes describe circuits and conditions, not necessarily broken parts.',
      },
      {
        heading: 'Power supplies and grounds',
        body: 'A control unit needs stable supplies and clean grounds. Many strange faults come from a single poor ground shared by a module.',
      },
      {
        heading: 'Communication networks',
        body: 'Modules share information over communication lines. A network fault can make several unrelated systems behave strangely at once.',
      },
    ],
    componentKeys: ['ecu', 'sensor', 'injector', 'ground'],
    practical: {
      title: 'Practical example',
      body: 'A control unit stores several unrelated fault codes at the same time. Rather than replacing the module, the shared power supply and ground connections are checked first.',
    },
    faults: ['Poor module ground', 'Low or unstable supply voltage', 'Corroded connector pins', 'Damaged network wiring', 'Water ingress'],
    testing: [
      'Read fault codes and record freeze-frame information where available.',
      'Check module supplies and grounds.',
      'Inspect connectors carefully.',
      'Test the affected circuit before suspecting the module.',
    ],
    check: {
      question: 'A stored fault code for a sensor circuit usually means:',
      options: [
        'The sensor is definitely faulty',
        'The circuit or the signal is out of the expected range',
        'The control unit must be replaced',
        'The battery is flat',
      ],
      answerIndex: 1,
      explanation:
        'Codes describe circuits and conditions. Wiring, connectors and grounds must be checked before replacing parts.',
    },
  },
  {
    id: 'electrical-diagnosis',
    title: 'Automotive Electrical Diagnosis',
    description: 'A repeatable method for finding electrical faults instead of guessing.',
    difficulty: 'Advanced',
    duration: '35 min',
    diagramId: 'starting-system',
    quizCategory: 'diagnostics',
    intro:
      'Good diagnosis is a process, not a lucky guess. The same sequence works for almost every electrical complaint.',
    objectives: [
      'Follow a logical diagnostic sequence',
      'Choose the right test for the symptom',
      'Use voltage drop testing correctly',
      'Confirm the repair properly',
    ],
    theory: [
      {
        heading: 'Verify the complaint',
        body: 'Reproduce the fault yourself. A fault you cannot see is a fault you cannot confirm you fixed.',
      },
      {
        heading: 'Divide the circuit',
        body: 'Test in the middle of the circuit to decide which half contains the fault, then repeat. This finds faults far faster than testing every connection in order.',
      },
      {
        heading: 'Voltage drop beats resistance',
        body: 'Resistance measurements are taken with the circuit switched off and a tiny test current. Voltage drop is measured while the circuit is working, so it reveals connections that only fail under load.',
      },
      {
        heading: 'Confirm the repair',
        body: 'Operate the system again under the same conditions that produced the fault, and make sure nothing else was disturbed.',
      },
    ],
    componentKeys: ['battery', 'fuse', 'relay', 'ground', 'ecu'],
    practical: {
      title: 'Practical example',
      body: 'A fuel pump only fails when the vehicle is hot. A resistance check finds nothing, but a voltage drop test taken while the pump runs shows a large loss at one connector. The connector is the fault.',
    },
    faults: ['Open circuit', 'Short to ground', 'Short to power', 'High resistance connection', 'Intermittent wiring damage'],
    testing: [
      'Verify the complaint and gather symptoms.',
      'Study the circuit and identify supply, control, load and ground.',
      'Test at a convenient midpoint to split the circuit in half.',
      'Use voltage drop tests on suspect connections under load.',
      'Repair, then re-test under the original conditions.',
    ],
    check: {
      question: 'Why is voltage drop testing preferred for finding high-resistance connections?',
      options: [
        'It is faster to set up',
        'It tests the circuit while normal current is flowing',
        'It does not need a multimeter',
        'It works only on new vehicles',
      ],
      answerIndex: 1,
      explanation:
        'Some connections only show their resistance when real current flows. Voltage drop testing reproduces that condition.',
    },
  },
]

export function getModule(id) {
  return modules.find((module) => module.id === id) ?? null
}

export function getNextModule(id) {
  const index = modules.findIndex((module) => module.id === id)
  if (index === -1 || index === modules.length - 1) return null
  return modules[index + 1]
}
