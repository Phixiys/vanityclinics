// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router';
import { Provider } from 'react-redux';
import store from './redux/store.jsx';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    {/* "homepage": "https://51.21.137.155/", */}
    <BrowserRouter basename='/'>
      <App />
    </BrowserRouter>
  </Provider>
);
