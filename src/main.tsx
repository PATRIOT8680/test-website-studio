import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from "./store/store.ts";

import NotifyProvider from "./components/All/Notify/NotifyProvider.tsx";
import { HamburgerProvider } from "./hooks/HamburgerContext.tsx";

import App from './App'
import './assets/styles/compiled-css/main.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <HamburgerProvider>
        <NotifyProvider>
          <App />
        </NotifyProvider>
      </HamburgerProvider>
    </Provider>
  </React.StrictMode>
)
