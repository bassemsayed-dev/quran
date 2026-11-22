import React from './react-shim';
import {QuranReader} from './components/QuranReader';

// Styles are split by concern; the import order preserves the cascade.
import './styles/base.css';
import './styles/theme-shared.css';
import './styles/theme-dark.css';
import './styles/footer-credits.css';
import './styles/theme-light.css';
import './styles/dedication.css';
import './styles/string-lights.css';

window.ReactDOM.createRoot(document.getElementById('root')).render(
  <div className="qr-standalone">
    <QuranReader />
  </div>
);
