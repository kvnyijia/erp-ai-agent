export const MetricCard = ({
  label,
  value
}: {
  label: string;
  value: string;
}) => (
  <article className="metric-card">
    <span className="metric-label">{label}</span>
    <strong className="metric-value">{value}</strong>
  </article>
);

