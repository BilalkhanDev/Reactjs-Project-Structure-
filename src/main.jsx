// /src/index.js
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { persistor, store } from './store/index.js'; // Import Redux store and persistor
import FullScreenLoader from './theme/components/loaders/fullScreenLoader.jsx';
import { PersistGate } from 'redux-persist/integration/react';  // Import PersistGate

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* Wrap PersistGate with Redux Provider */}
      <Provider store={store}>
        {/* PersistGate will delay the rendering of the app until the persisted state is rehydrated */}
        <PersistGate loading={null} persistor={persistor}>
          <App />
        </PersistGate>
      </Provider>
    </BrowserRouter>
  </StrictMode>
);
