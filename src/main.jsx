import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// index.js or main.jsx
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { Provider } from 'react-redux';
import counterStorage from './redux/counterStorage.js';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={counterStorage}>
      <App />
    </Provider>
  </StrictMode>,
)
