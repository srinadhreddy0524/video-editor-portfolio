import { useRef, useState } from 'react'

export default function BeforeAfter({ before, after }) {
  const containerRef = useRef(null)
  const [percent, setPercent] = useState(50)

  const handleMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.min(
      Math.max(0, e.clientX - rect.left),
      rect.width
    )
    setPercent((x / rect.width) * 100)
  }

  return (
    <div
      className="ba-container"
      ref={containerRef}
      onMouseMove={handleMove}
    >
      {/* BEFORE */}
      <video
        src={before}
        autoPlay
        loop
        muted
        playsInline
        className="ba-video"
      />

      {/* AFTER */}
      <div
        className="ba-after"
        style={{ width: `${percent}%` }}
      >
        <video
          src={after}
          autoPlay
          loop
          muted
          playsInline
          className="ba-video"
        />
      </div>

      {/* SLIDER */}
      <div
        className="ba-slider"
        style={{ left: `${percent}%` }}
      >
        <span />
      </div>
    </div>
  )
}
