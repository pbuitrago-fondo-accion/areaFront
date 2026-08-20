import { configureStore } from '@reduxjs/toolkit';
import { generalApiSlice } from './generalApiSlice';

export const store = configureStore({
  reducer: {
    [generalApiSlice.reducerPath]: generalApiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(generalApiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
