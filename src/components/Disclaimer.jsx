export default function Disclaimer({ className = '' }) {
  return (
    <p
      className={`rounded-xl border border-ember-500/25 bg-ember-500/5 p-3 text-xs leading-relaxed text-ember-400 ${className}`}
    >
      AutoWire Academy provides simplified educational simulations. Always follow the vehicle
      manufacturer&apos;s service information and appropriate safety procedures when working on a
      real vehicle.
    </p>
  )
}
