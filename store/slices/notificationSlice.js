/**
 * notificationSlice — manages toast/snackbar notifications.
 */

import { createSlice } from '@reduxjs/toolkit';
import { NOTIFICATION_SEVERITY } from '@/config/constants';

const initialState = {
  /** @type {Array<{ id: string, message: string, severity: string, duration?: number }>} */
  notifications: [],
};

let notificationIdCounter = 0;

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    /**
     * Add a notification to the queue.
     * @param {{ message: string, severity?: string, duration?: number }} action.payload
     */
    addNotification(state, action) {
      const id = `notif_${++notificationIdCounter}_${Date.now()}`;
      state.notifications.push({
        id,
        message: action.payload.message,
        severity: action.payload.severity ?? NOTIFICATION_SEVERITY.INFO,
        duration: action.payload.duration ?? 4000,
      });
    },

    /**
     * Remove a notification by id.
     * @param {string} action.payload - Notification id
     */
    removeNotification(state, action) {
      state.notifications = state.notifications.filter(
        (n) => n.id !== action.payload
      );
    },

    clearAllNotifications(state) {
      state.notifications = [];
    },
  },
});

export const { addNotification, removeNotification, clearAllNotifications } =
  notificationSlice.actions;

// Convenience action creators
export const notifySuccess = (message, duration) =>
  addNotification({ message, severity: NOTIFICATION_SEVERITY.SUCCESS, duration });

export const notifyError = (message, duration) =>
  addNotification({ message, severity: NOTIFICATION_SEVERITY.ERROR, duration });

export const notifyInfo = (message, duration) =>
  addNotification({ message, severity: NOTIFICATION_SEVERITY.INFO, duration });

export const notifyWarning = (message, duration) =>
  addNotification({ message, severity: NOTIFICATION_SEVERITY.WARNING, duration });

// Selectors
export const selectNotifications = (state) => state.notification.notifications;

export default notificationSlice.reducer;
