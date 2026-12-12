export default function Ticker({ items }) {
  const doubled = [...items, ...items]
  return (
    <div className="ticker" aria-hidden="true" role="presentation">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <div className="ticker-item" key={i}>
            {item}
            <span className="ticker-sep" aria-hidden="true">✦</span>
          </div>
        ))}
      </div>
    </div>
  )
}
