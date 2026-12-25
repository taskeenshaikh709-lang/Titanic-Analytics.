export default function ChartTooltip({ active, payload, label, suffix = '', extraFormatter }) {
  if (!active || !payload || !payload.length) {
    return null;
  }

  return (
    <div className="chart-tooltip">
      {label !== undefined && label !== null && (
        <div className="chart-tooltip-title">{label}</div>
      )}
      {payload.map((entry, idx) => (
        <div key={`${entry.name}-${idx}`} className="chart-tooltip-row">
          <span>
            <span
              className="chart-tooltip-dot"
              style={{ backgroundColor: entry.color || entry.fill || '#22d3ee' }}
            />
            {entry.name}
          </span>
          <strong style={{ color: '#ffffff' }}>
            {entry.value}
            {suffix}
          </strong>
        </div>
      ))}
      {extraFormatter && extraFormatter(payload[0]?.payload)}
    </div>
  );
}
