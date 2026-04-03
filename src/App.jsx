import { useEffect } from "react";
import EnableNotifications from "./components/EnableNotifications";
import { onForegroundMessage } from "./fcm";
import "./App.css";

function App() {
  useEffect(() => {
    // Listen for foreground messages
    const unsubscribe = onForegroundMessage((payload) => {
      const title = payload.notification?.title || "New Notification";
      const body = payload.notification?.body || "";

      // Show a browser notification for foreground messages
      if (Notification.permission === "granted") {
        new Notification(title, { body, icon: "/vite.svg" });
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: "600px", margin: "2rem auto", padding: "1rem" }}>
      <h1 style={{ textAlign: "center" }}>FCM Push Notifications</h1>
      <p style={{ textAlign: "center", color: "#666" }}>
        Click the button below to enable push notifications for this app.
      </p>
      <EnableNotifications />
    </div>
  );
}

export default App;
