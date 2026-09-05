// Reusable, manufacturer-neutral descriptions of common electrical components.
// Values are described as "typical" because real values vary between vehicles.

export const componentLibrary = {
  battery: {
    label: 'Battery',
    type: 'source',
    function: 'Stores chemical energy and supplies electrical energy to the vehicle.',
    purpose:
      'It powers the starting system and supports the electrical system when the engine is off or at idle.',
    terminals: 'Positive (+) and negative (-) terminals. The negative terminal is normally connected to the vehicle body (ground).',
    role: 'The source of voltage for the circuit.',
    faults: [
      'Low state of charge',
      'Corroded or loose terminals',
      'Internal failure causing voltage drop under load',
    ],
    testing:
      'Measure DC voltage across the terminals with the engine off, then watch how the voltage behaves under load. Typical values vary depending on the vehicle and battery condition.',
  },
  fuse: {
    label: 'Fuse',
    type: 'protection',
    function: 'Protects the circuit and wiring from excessive current.',
    purpose:
      'A thin element inside the fuse melts when current is too high, which opens the circuit before the wiring is damaged.',
    terminals: 'Two terminals: supply side and load side.',
    role: 'Circuit protection between the power source and the load.',
    faults: ['Blown (open) fuse', 'Poor contact in the fuse holder', 'Wrong rating fitted'],
    testing:
      'Check for voltage on both sides of the fuse with the circuit switched on, or test the removed fuse for continuity.',
  },
  ignitionSwitch: {
    label: 'Ignition Switch',
    type: 'switch',
    function: 'Lets the driver connect and disconnect power to different circuits.',
    purpose:
      'Different switch positions feed different circuits, for example accessory, run and start.',
    terminals: 'A battery feed terminal plus output terminals for the different switch positions.',
    role: 'Driver-operated control point in the circuit.',
    faults: ['Worn internal contacts', 'Intermittent operation', 'High resistance causing voltage drop'],
    testing:
      'Compare voltage at the switch input and output in each position, or check voltage drop across the switch while the circuit is loaded.',
  },
  switch: {
    label: 'Switch',
    type: 'switch',
    function: 'Opens or closes the circuit so the load can be turned on and off.',
    purpose: 'A simple mechanical control point for the operator.',
    terminals: 'Input (supply) and output (to load).',
    role: 'Manual control of current flow.',
    faults: ['Burnt or dirty contacts', 'Broken mechanism', 'High resistance connection'],
    testing: 'Check continuity with the switch closed, and check voltage drop across it under load.',
  },
  relay: {
    label: 'Relay',
    type: 'control',
    function: 'Uses a small control current to switch a larger load current.',
    purpose:
      'It keeps heavy current away from switches and control modules, and allows a control unit to operate a high-current device.',
    terminals:
      'A control (coil) circuit and a switched (load) circuit. Terminal numbering depends on the relay and the vehicle.',
    role: 'Electrically operated switch between the supply and the load.',
    faults: ['Open coil', 'Burnt or stuck contacts', 'Weak contact causing voltage drop'],
    testing:
      'Check that the coil receives its control voltage and ground, then check the switched output while the relay is energised.',
  },
  starterSolenoid: {
    label: 'Starter Solenoid',
    type: 'actuator',
    function: 'Engages the starter drive and connects heavy battery current to the starter motor.',
    purpose: 'It performs two jobs: a mechanical movement and a high-current switch.',
    terminals: 'Battery terminal, starter motor terminal and a control terminal.',
    role: 'High-current switch inside the starting system.',
    faults: ['Open control circuit', 'Burnt contacts', 'Sticking plunger'],
    testing:
      'Check for control voltage at the solenoid while cranking, then compare voltage on each side of the solenoid contacts.',
  },
  starterMotor: {
    label: 'Starter Motor',
    type: 'load',
    function: 'Turns the engine over so it can start.',
    purpose: 'It converts electrical energy into rotating mechanical energy.',
    terminals: 'Main power connection plus its ground path through the mounting or a cable.',
    role: 'The high-current load of the starting system.',
    faults: ['Worn brushes', 'Internal short', 'Poor ground connection', 'Seized bearings'],
    testing:
      'Compare battery voltage with the voltage available at the starter while cranking, and check the voltage drop in the supply and ground cables.',
  },
  alternator: {
    label: 'Alternator',
    type: 'source',
    function: 'Generates electrical energy while the engine runs.',
    purpose: 'It recharges the battery and supplies the electrical system.',
    terminals: 'Main output terminal plus control/sensing connections that vary by system.',
    role: 'The charging source of the vehicle.',
    faults: ['Worn brushes or slip rings', 'Faulty rectifier diodes', 'Faulty regulator', 'Loose drive belt'],
    testing:
      'Measure system voltage with the engine running and compare it with the manufacturer specification for that vehicle.',
  },
  ignitionCoil: {
    label: 'Ignition Coil',
    type: 'actuator',
    function: 'Raises the low system voltage to the high voltage needed for a spark.',
    purpose: 'The control unit or ignition module switches the primary circuit; the secondary side produces the high voltage.',
    terminals: 'Primary supply, primary control (switched) and the secondary high-voltage output.',
    role: 'High-voltage generator of the ignition system.',
    faults: ['Open or shorted windings', 'Cracked insulation', 'Poor connector contact'],
    testing:
      'Check the primary supply voltage and the control signal. Resistance checks must be compared with the specification for that coil.',
  },
  lamp: {
    label: 'Lamp',
    type: 'load',
    function: 'Converts electrical energy into light.',
    purpose: 'A simple resistive load, useful for learning circuit behaviour.',
    terminals: 'Supply side and ground side.',
    role: 'The load of the circuit.',
    faults: ['Blown filament / failed LED', 'Corroded socket', 'Poor ground'],
    testing:
      'Check for voltage at the supply side with the circuit switched on, then check the ground side for a good return path.',
  },
  motor: {
    label: 'Motor',
    type: 'load',
    function: 'Converts electrical energy into rotation.',
    purpose: 'Used for fans, pumps, wipers and many other vehicle functions.',
    terminals: 'Supply and ground connections.',
    role: 'The load of the circuit.',
    faults: ['Worn brushes', 'Seized bearings', 'Open winding', 'Poor ground'],
    testing:
      'Check that the motor receives supply voltage and has a good ground while it is commanded on.',
  },
  fanMotor: {
    label: 'Cooling Fan Motor',
    type: 'load',
    function: 'Moves air through the radiator to help control engine temperature.',
    purpose: 'It is usually switched by a relay under control of the engine control unit or a temperature switch.',
    terminals: 'Supply and ground; some fans use several speed circuits.',
    role: 'High-current load of the cooling system.',
    faults: ['Seized motor', 'Failed relay', 'Poor ground', 'Damaged wiring near the fan shroud'],
    testing:
      'Confirm the relay is commanded on, then check for supply voltage and a good ground at the fan connector.',
  },
  fuelPump: {
    label: 'Fuel Pump',
    type: 'load',
    function: 'Delivers fuel from the tank to the fuel system at working pressure.',
    purpose: 'It is normally controlled through a relay so that it only runs when the engine management system allows it.',
    terminals: 'Supply and ground, often through a connector in or near the tank.',
    role: 'Electrically driven load of the fuel system.',
    faults: ['Worn pump', 'Corroded connector', 'Failed relay', 'Poor ground'],
    testing:
      'Check for supply voltage and ground at the pump connector while the pump should be running.',
  },
  injector: {
    label: 'Fuel Injector',
    type: 'actuator',
    function: 'Sprays a controlled amount of fuel when its coil is energised.',
    purpose: 'The control unit switches the ground side (in many systems) to control how long the injector stays open.',
    terminals: 'Supply from the system and a control connection to the control unit.',
    role: 'Controlled actuator of the fuel system.',
    faults: ['Open coil', 'Blocked nozzle', 'Damaged wiring or connector'],
    testing:
      'Check supply voltage at the injector connector and confirm the control unit is switching the control circuit.',
  },
  solenoid: {
    label: 'Solenoid',
    type: 'actuator',
    function: 'Converts electrical current into a straight-line mechanical movement.',
    purpose: 'Used for valves, locks and engagement mechanisms.',
    terminals: 'Coil supply and coil control/ground.',
    role: 'Electro-mechanical actuator.',
    faults: ['Open coil', 'Sticking plunger', 'Poor ground'],
    testing: 'Check for supply and control at the connector, and listen or feel for operation when commanded.',
  },
  ecu: {
    label: 'ECU / Control Unit',
    type: 'control',
    function: 'Reads sensor signals, makes decisions and controls actuators.',
    purpose: 'It is the "decision maker" of an electronic system.',
    terminals: 'Power supplies, grounds, sensor inputs, actuator outputs and communication lines.',
    role: 'Central control of the system.',
    faults: ['Poor power supply or ground', 'Corroded connector pins', 'Internal failure (less common than wiring faults)'],
    testing:
      'Before suspecting the control unit, confirm its power supplies and grounds are good and inspect the connectors.',
  },
  sensor: {
    label: 'Sensor',
    type: 'sensor',
    function: 'Measures a physical condition and sends a signal to the control unit.',
    purpose: 'It gives the control unit the information it needs to make decisions.',
    terminals: 'Typically a reference or supply wire, a ground wire and a signal wire.',
    role: 'Input device of the system.',
    faults: ['Damaged wiring', 'Corroded connector', 'Drifted or dead sensing element'],
    testing:
      'Check the reference voltage and ground first, then watch how the signal changes when the measured condition changes.',
  },
  ground: {
    label: 'Ground',
    type: 'ground',
    function: 'Provides the return path back to the negative side of the battery.',
    purpose:
      'Without a good return path the circuit cannot work, even when the supply side looks correct.',
    terminals: 'A bolted connection to the body, engine or a ground distribution point.',
    role: 'Return path of every circuit.',
    faults: ['Corrosion', 'Loose bolt', 'Paint or dirt under the connection'],
    testing:
      'Perform a voltage drop test between the load ground terminal and the battery negative terminal while the circuit is working.',
  },
  fuseBox: {
    label: 'Fuse Box',
    type: 'protection',
    function: 'Groups fuses and relays and distributes power to circuits.',
    purpose: 'It is a central point for protection and distribution.',
    terminals: 'Main feed plus many protected outputs.',
    role: 'Power distribution point.',
    faults: ['Corroded contacts', 'Water ingress', 'Loose terminals'],
    testing: 'Check for supply at the input and at each protected output.',
  },
  resistor: {
    label: 'Resistor',
    type: 'passive',
    function: 'Limits current or drops voltage in a circuit.',
    purpose: 'Used in speed control circuits and in some signal circuits.',
    terminals: 'Two connections.',
    role: 'Passive component that controls current.',
    faults: ['Open element', 'Overheating', 'Corroded connections'],
    testing: 'Measure resistance with the component disconnected and compare with the specification.',
  },
}

export function getComponent(key) {
  return componentLibrary[key] ?? null
}
