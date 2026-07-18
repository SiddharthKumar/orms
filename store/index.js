/**
 * Redux Store — configureStore with all slices.
 */

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import menuReducer from './slices/menuSlice';
import uiReducer from './slices/uiSlice';
import notificationReducer from './slices/notificationSlice';

export const makeStore = () =>
  configureStore({
    reducer: {
      auth: authReducer,
      menu: menuReducer,
      ui: uiReducer,
      notification: notificationReducer,
    },
    devTools: process.env.NODE_ENV !== 'production',
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          // Ignore non-serializable values in these action types
          ignoredActions: ['ui/openModal'],
        },
      }),
  });

// Export type of root state and dispatch for use in hooks
// (JSDoc for editor autocomplete)

/**
 * @typedef {ReturnType<typeof makeStore>} AppStore
 * @typedef {ReturnType<AppStore['getState']>} RootState
 * @typedef {AppStore['dispatch']} AppDispatch
 */
