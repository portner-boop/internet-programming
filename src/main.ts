import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './styles/main.css';
import { StrictMode, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { initAddEditPage } from './pages/addEditPage';
import { initCarPage } from './pages/carPage';
import { initCatalogPage } from './pages/catalogPage';
import { App } from './react/App';
import { registerTemplateHelpers } from './templates/helpers';
import { initBootstrapValidation } from './ui/formValidation';

const reactRootElement = document.getElementById('root');

if (reactRootElement) {
  createRoot(reactRootElement).render(
    createElement(
      StrictMode,
      null,
      createElement(HashRouter, null, createElement(App)),
    ),
  );
} else {
  registerTemplateHelpers();
  initBootstrapValidation();

  const path = window.location.pathname;

  if (path.endsWith('/catalog.html') || path === '/catalog.html') {
    void initCatalogPage();
  }

  if (path.endsWith('/add.html') || path === '/add.html') {
    void initAddEditPage();
  }

  if (path.endsWith('/car.html') || path === '/car.html') {
    void initCarPage();
  }
}
