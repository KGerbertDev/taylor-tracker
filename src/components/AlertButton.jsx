import { useEffect, useState } from "react";
import { PUBLIC_KEY } from "../utils/publicKey.js";

const canAlert = "Notification" in window && "PushManager" in window;

function AlertButton() {
  const [status, setStatus] = useState("off");

  useEffect(() => {
    async function checkPhone() {
      const helper = await navigator.serviceWorker.ready;
      const address = await helper.pushManager.getSubscription();
      if (address) setStatus("on");
    }

    if (canAlert) checkPhone();
  }, []);

  async function turnOn() {
    setStatus("working");
    let address;

    try {
      const answer = await Notification.requestPermission();
      if (answer !== "granted") {
        setStatus("blocked");
        return;
      }

      const helper = await navigator.serviceWorker.ready;
      address = await helper.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: PUBLIC_KEY,
      });

      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(address),
      });
      if (!response.ok) throw new Error("Not saved");

      setStatus("on");
    } catch (error) {
      console.error(error);
      if (address) await address.unsubscribe();
      setStatus("failed");
    }
  }

  if (!canAlert) return null;
  if (status === "on") {
    return <p className="alerts">Alerts are on for this device.</p>;
  }
  if (status === "blocked") {
    return <p className="alerts">Alerts are blocked in your settings.</p>;
  }

  return (
    <div className="alerts">
      <button onClick={turnOn} disabled={status === "working"}>
        Alert me before red folder news
      </button>
      {status === "failed" && <p>That did not work. Please try again.</p>}
    </div>
  );
}

export default AlertButton;