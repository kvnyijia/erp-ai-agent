interface Column<T> {
  key: keyof T;
  header: string;
  render?: (value: T[keyof T], row: T) => string;
}

export const DataTable = <T extends { id: string }>({
  columns,
  rows,
  emptyState
}: {
  columns: Column<T>[];
  rows: T[];
  emptyState: string;
}) => (
  <section className="panel">
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={String(column.key)}>{column.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="empty-state">
                {emptyState}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id}>
                {columns.map((column) => {
                  const value = row[column.key];
                  return (
                    <td key={String(column.key)}>
                      {column.render ? column.render(value, row) : String(value)}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </section>
);

