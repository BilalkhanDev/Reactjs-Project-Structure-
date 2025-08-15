import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice'; 

const store = configureStore({
  reducer: {
    user: userReducer,  
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          'persist/PERSIST',
          'persist/REHYDRATE',
          'persist/PAUSE',
          'persist/PURGE',
          'persist/REGISTER',
        ],
        ignoredPaths: ['meta.arg', 'payload.timestamp'],
      },
    }),
});

export { store }; 
