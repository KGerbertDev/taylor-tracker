const COLUMNS = ["open", "high", "low", "close", "rally", "decline"];

function PriceTable({ rows }) {
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            <th>date</th>
            <th>cycle day</th>
            {COLUMNS.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((day) => (
            <tr key={day.date}>
              <td>{day.date}</td>
              <td className={day.label.split(" ")[0].toLowerCase()}>
                {day.label || "-"}
              </td>
              {COLUMNS.map((column) => (
                <td key={column}>{day[column]?.toLocaleString() ?? "-"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PriceTable;
