import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './styles/main.css';
import { initAddEditPage } from './pages/addEditPage';
import { initCarPage } from './pages/carPage';
import { initCatalogPage } from './pages/catalogPage';
import { registerTemplateHelpers } from './templates/helpers';
import { initBootstrapValidation } from './ui/formValidation';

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
