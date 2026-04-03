import { useState } from "react";
import { requestNotificationPermission } from "../fcm";

export default function EnableNotifications() {
  const [token, setToken] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | granted | denied | error

  const handleEnable = async () => {
    setStatus("loading");
    try {
      const fcmToken = await requestNotificationPermission();
      if (fcmToken) {
        setToken(fcmToken);
        setStatus("granted");
      } else {
        setStatus("denied");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div style={{ padding: "1rem", textAlign: "center" }}>
      {status === "idle" && (
        <button
          onClick={handleEnable}
          style={{
            padding: "10px 24px",
            fontSize: "16px",
            backgroundColor: "#4285f4",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Enable Notifications
        </button>
      )}

      {status === "loading" && <p>Requesting permission...</p>}

      {status === "granted" && (
        <div>
          <p style={{ color: "green" }}>Notifications enabled!</p>
          <p style={{ fontSize: "12px", wordBreak: "break-all", maxWidth: "500px", margin: "0 auto" }}>
            <strong>FCM Token:</strong> {token}
          </p>
        </div>
      )}

      {status === "denied" && (
        <p style={{ color: "orange" }}>
          Notification permission was denied. Please enable it in your browser settings.
        </p>
      )}

      {status === "error" && (
        <p style={{ color: "red" }}>
          Something went wrong. Check the console for details.
        </p>
      )}
    </div>
  );
}
