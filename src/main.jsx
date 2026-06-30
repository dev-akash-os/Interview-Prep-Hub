import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { QuestionProvider } from './context/QuestionContext.jsx'

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./index.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QuestionProvider>
    <BrowserRouter>
    <App />
    </BrowserRouter>
    </QuestionProvider>
  </StrictMode>,
)
