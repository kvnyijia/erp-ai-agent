export const PageHeader = ({
  title,
  description
}: {
  title: string;
  description: string;
}) => (
  <div className="page-header">
    <div>
      <p className="eyebrow">Operations</p>
      <h2>{title}</h2>
    </div>
    <p className="page-description">{description}</p>
  </div>
);

