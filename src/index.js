// Importaciones base de React
import React from 'react';
import ReactDOM from 'react-dom/client';

// Importa estilos globales
import './index.css';

// Importa Bootstrap para estilizar componentes
import 'bootstrap/dist/css/bootstrap.min.css';

// Importa el componente principal
import App from './App';

// Importa herramienta de medición de rendimiento
import reportWebVitals from './reportWebVitals';

// Renderiza la aplicación en el DOM
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Medición opcional de rendimiento
reportWebVitals();