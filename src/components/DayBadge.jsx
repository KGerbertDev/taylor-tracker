
function DayBadge({ day }) {
  const color = day.toLowerCase().replaceAll(" ", "-");

  return (
    <div className={`day-badge ${color}`} tabIndex="0">
      {day}
      <img className="rhythm" src="/taylor-rhythm.png" alt="Taylor Rhythm chart" />
    </div>
  );
}

export default DayBadge;