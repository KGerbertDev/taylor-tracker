import { useState } from "react";

function AlertButton() {
  const [permission, setPermission] = useState(
    "Notification" in window ? Notification.permission : "unsupported"
  );

  async function askPermission() {
    const answer = await Notification.requestPermission();
    setPermission(answer);
  }

  if (permission === "unsupported") return null;
  if (permission === "granted") {
    return <p className="alerts">Alerts are allowed on this device.</p>;
  }
  if (permission === "denied") {
    return <p className="alerts">Alerts are blocked in your settings.</p>;
  }

  return (
    <p className="alerts">
      <button onClick={askPermission}>Alert me before red folder news</button>
    </p>
  );
}

export default AlertButton;