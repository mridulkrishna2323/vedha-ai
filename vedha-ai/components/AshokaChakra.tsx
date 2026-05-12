export default function AshokaChakra({ size = 24, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="50" cy="50" r="48" fill="none" stroke="#000080" strokeWidth="3" />
      <circle cx="50" cy="50" r="8" fill="#000080" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 15 * Math.PI) / 180
        const x1 = 50 + 8 * Math.cos(angle)
        const y1 = 50 + 8 * Math.sin(angle)
        const x2 = 50 + 42 * Math.cos(angle)
        const y2 = 50 + 42 * Math.sin(angle)
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#000080"
            strokeWidth="2.5"
          />
        )
      })}
    </svg>
  )
}
