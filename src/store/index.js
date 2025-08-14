import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist'; 
import storage from 'redux-persist/lib/storage';  // Using localStorage as the default storage
import userReducer from './slices/userSlice'; 
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['user'],
};

const persistedUserReducer = persistReducer(persistConfig, userReducer);

const store = configureStore({
  reducer: {
    user: persistedUserReducer,  // Add user reducer with persistence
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

// Create persistor for the store
const persistor = persistStore(store);

export { store, persistor };  // Export both store and persistor
