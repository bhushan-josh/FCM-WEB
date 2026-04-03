import { getToken, onMessage } from "firebase/messaging";
import { messaging } from "./firebase-config";

// TODO: Replace with your VAPID key from Firebase Console
// Firebase Console → Project Settings → Cloud Messaging → Web Push certificates
const VAPID_KEY = "BI69Yu3MfD5F3Tc2r0l0wpZUYDpL-mUej3f88pFWBfpk6aTgYZkZSuRj9OBzwJ0siZOyYP-dcyNkPcl6r7XF7u4";

/**
 * Request notification permission and get FCM token
 * @returns {Promise<string|null>} The FCM token or null if permission denied
 */
export async function requestNotificationPermission() {
  try {
    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      console.log("Notification permission granted.");
      const token = await getToken(messaging, { vapidKey: VAPID_KEY });

      if (token) {
        console.log("FCM Token:", token);
        // TODO: Send this token to your backend server to target this device
        return token;
      } else {
        console.warn("No FCM token available. Request permission to generate one.");
        return null;
      }
    } else {
      console.warn("Notification permission denied by user.");
      return null;
    }
  } catch (error) {
    console.error("Error getting notification permission or token:", error);
    return null;
  }
}

/**
 * Listen for foreground messages
 * @param {Function} callback - Called with the message payload when a message arrives
 * @returns {Function} Unsubscribe function
 */
export function onForegroundMessage(callback) {
  return onMessage(messaging, (payload) => {
    console.log("Foreground message received:", payload);
    callback(payload);
  });
}
