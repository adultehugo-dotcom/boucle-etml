export function ResultTable({
  columns,
  rows,
  emptyLabel = 'Aucune ligne renvoyée.',
}: {
  columns: string[];
  rows: (string | number | null)[][];
  emptyLabel?: string;
}) {
  if (!columns.length) return <div className="result-empty">{emptyLabel}</div>;
  return (
    <div className="result-scroll">
      <table className="result-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="result-empty-cell">
                {emptyLabel}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{cell === null ? <span className="null-cell">NULL</span> : String(cell)}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
