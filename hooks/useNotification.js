'use client';

/**
 * useNotification — hook for dispatching and reading notifications.
 */

import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import {
  selectNotifications,
  addNotification,
  removeNotification,
  clearAllNotifications,
} from '@/store/slices/notificationSlice';
import { NOTIFICATION_SEVERITY } from '@/config/constants';

export function useNotification() {
  const dispatch = useDispatch();
  const notifications = useSelector(selectNotifications);

  const notify = useCallback(
    (message, severity = NOTIFICATION_SEVERITY.INFO, duration) => {
      dispatch(addNotification({ message, severity, duration }));
    },
    [dispatch]
  );

  const success = useCallback(
    (message, duration) =>
      dispatch(addNotification({ message, severity: NOTIFICATION_SEVERITY.SUCCESS, duration })),
    [dispatch]
  );

  const error = useCallback(
    (message, duration) =>
      dispatch(addNotification({ message, severity: NOTIFICATION_SEVERITY.ERROR, duration })),
    [dispatch]
  );

  const info = useCallback(
    (message, duration) =>
      dispatch(addNotification({ message, severity: NOTIFICATION_SEVERITY.INFO, duration })),
    [dispatch]
  );

  const warning = useCallback(
    (message, duration) =>
      dispatch(addNotification({ message, severity: NOTIFICATION_SEVERITY.WARNING, duration })),
    [dispatch]
  );

  const dismiss = useCallback(
    (id) => dispatch(removeNotification(id)),
    [dispatch]
  );

  const clearAll = useCallback(
    () => dispatch(clearAllNotifications()),
    [dispatch]
  );

  return { notifications, notify, success, error, info, warning, dismiss, clearAll };
}
