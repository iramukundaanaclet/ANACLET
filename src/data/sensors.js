// Sensor learning cards. Descriptions are generic on purpose:
// wiring arrangements and signal values differ between manufacturers.

export const sensors = [
  {
    id: 'ckp',
    name: 'Crankshaft Position Sensor (CKP)',
    function: 'Tells the control unit the position and speed of the crankshaft.',
    principle:
      'Usually magnetic or Hall-effect. A toothed wheel passes the sensor and produces a repeating signal.',
    wiring: 'Two or three wires depending on the sensor type. Shielded wiring is common.',
    signal: 'A repeating waveform whose frequency rises with engine speed. A gap in the pattern marks a reference position.',
    symptoms: ['Engine cranks but does not start', 'Sudden stalling', 'Intermittent misfire'],
    diagnosis:
      'Check wiring, connector and air gap first, then confirm a signal is produced while cranking. Compare with the specification for the vehicle.',
  },
  {
    id: 'cmp',
    name: 'Camshaft Position Sensor (CMP)',
    function: 'Identifies camshaft position so the control unit knows engine phase.',
    principle: 'Commonly Hall-effect, triggered by a target on the camshaft.',
    wiring: 'Typically supply, ground and signal.',
    signal: 'A switching signal that changes state as the target passes.',
    symptoms: ['Long cranking time', 'Loss of sequential injection strategy', 'Stored phase-related fault codes'],
    diagnosis: 'Confirm supply and ground, then confirm the signal switches while cranking.',
  },
  {
    id: 'tps',
    name: 'Throttle Position Sensor (TPS)',
    function: 'Reports the throttle opening to the control unit.',
    principle: 'A potentiometer or contactless sensor whose output changes with throttle angle.',
    wiring: 'Reference voltage, sensor ground and signal.',
    signal: 'A voltage that changes smoothly as the throttle moves.',
    symptoms: ['Hesitation', 'Erratic idle', 'Unexpected changes in engine response'],
    diagnosis:
      'Confirm reference and ground, then watch the signal sweep for dropouts as the throttle is moved slowly.',
  },
  {
    id: 'ect',
    name: 'Engine Coolant Temperature Sensor (ECT)',
    function: 'Reports engine coolant temperature.',
    principle: 'Usually a thermistor: its resistance changes with temperature.',
    wiring: 'Commonly two wires: signal and sensor ground.',
    signal: 'A voltage that changes as the sensor resistance changes with temperature.',
    symptoms: ['Hard starting when cold', 'Cooling fan running at the wrong time', 'Incorrect temperature display'],
    diagnosis:
      'Compare the reported temperature with the actual temperature, and check the wiring for open or short circuits.',
  },
  {
    id: 'map',
    name: 'Manifold Absolute Pressure Sensor (MAP)',
    function: 'Reports pressure in the intake manifold, which indicates engine load.',
    principle: 'A pressure-sensitive element converts pressure into an electrical signal.',
    wiring: 'Reference voltage, sensor ground and signal.',
    signal: 'A voltage (or frequency in some designs) that changes with manifold pressure.',
    symptoms: ['Poor fuel economy', 'Rough running', 'Load-related fault codes'],
    diagnosis: 'Check the vacuum connection and wiring, then compare the signal with actual engine load conditions.',
  },
  {
    id: 'maf',
    name: 'Mass Air Flow Sensor (MAF)',
    function: 'Measures the mass of air entering the engine.',
    principle: 'Commonly a heated element: the cooling effect of airflow is converted into a signal.',
    wiring: 'Supply, ground and signal; some designs include an intake air temperature signal.',
    signal: 'A voltage or frequency that increases with airflow.',
    symptoms: ['Lack of power', 'Stalling', 'Air-fuel mixture fault codes'],
    diagnosis:
      'Inspect for intake leaks and contamination first, then compare the signal with expected airflow for that engine.',
  },
  {
    id: 'o2',
    name: 'Oxygen Sensor',
    function: 'Reports information about the exhaust gas so mixture control can be corrected.',
    principle: 'Different designs exist; most compare exhaust gas with a reference and need to reach operating temperature.',
    wiring: 'Signal and ground plus a heater circuit in most modern sensors.',
    signal: 'A changing signal that reflects the mixture condition once the sensor is hot.',
    symptoms: ['Increased fuel consumption', 'Mixture-related fault codes', 'Emission test failure'],
    diagnosis:
      'Confirm the heater circuit works, check for exhaust leaks, then observe the signal behaviour with the engine at operating temperature.',
  },
  {
    id: 'vss',
    name: 'Vehicle Speed Sensor (VSS)',
    function: 'Reports road speed to the control units that need it.',
    principle: 'Magnetic or Hall-effect sensing of a rotating target.',
    wiring: 'Two or three wires depending on type.',
    signal: 'A repeating signal whose frequency increases with speed.',
    symptoms: ['Speedometer not working', 'Transmission shift problems', 'Cruise control not available'],
    diagnosis: 'Check wiring and connector, then confirm the signal changes with road speed.',
  },
  {
    id: 'wss',
    name: 'Wheel Speed Sensor',
    function: 'Reports individual wheel speed, used by braking and stability systems.',
    principle: 'Magnetic or Hall-effect sensing of a toothed or magnetic ring.',
    wiring: 'Two wires in most designs, routed in an area exposed to damage.',
    signal: 'A repeating signal that increases in frequency with wheel speed.',
    symptoms: ['ABS warning lamp on', 'Stability system disabled', 'Fault code for one wheel'],
    diagnosis:
      'Inspect the sensor, ring and wiring for damage or contamination, then compare the signal of all wheels while driving or rotating the wheel.',
  },
]
