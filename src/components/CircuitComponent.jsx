const kindStyles = {
  source: { fill: '#13273f', stroke: '#f97316' },
  protection: { fill: '#13273f', stroke: '#facc15' },
  switch: { fill: '#13273f', stroke: '#38d0ff' },
  control: { fill: '#13273f', stroke: '#38d0ff' },
  load: { fill: '#13273f', stroke: '#a78bfa' },
  actuator: { fill: '#13273f', stroke: '#a78bfa' },
  sensor: { fill: '#13273f', stroke: '#34d399' },
  ground: { fill: '#13273f', stroke: '#94a3b8' },
  passive: { fill: '#13273f', stroke: '#94a3b8' },
}

/** One clickable component box inside an SVG wiring diagram. */
export default function CircuitComponent({ node, selected, active, faulty, onSelect }) {
  const style = kindStyles[node.kind] ?? kindStyles.load
  const stroke = faulty ? '#f87171' : active ? '#38d0ff' : selected ? '#f97316' : style.stroke
  const strokeWidth = active || selected || faulty ? 3 : 1.8

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect(node.id)
    }
  }

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`${node.label}. ${selected ? 'Selected. ' : ''}Show component information.`}
      aria-pressed={selected}
      className="cursor-pointer focus:outline-none"
      onClick={() => onSelect(node.id)}
      onKeyDown={handleKeyDown}
    >
      <rect
        x={node.x}
        y={node.y}
        width={node.w}
        height={node.h}
        rx="12"
        fill={style.fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
      {active ? (
        <rect
          x={node.x - 4}
          y={node.y - 4}
          width={node.w + 8}
          height={node.h + 8}
          rx="16"
          fill="none"
          stroke="#38d0ff"
          strokeWidth="1"
          opacity="0.5"
        />
      ) : null}
      <text
        x={node.x + node.w / 2}
        y={node.y + node.h / 2 + 5}
        textAnchor="middle"
        fill="#e8eef7"
        fontSize="13"
        fontWeight="600"
      >
        {node.label.length > 18 ? `${node.label.slice(0, 17)}…` : node.label}
      </text>
    </g>
  )
}
