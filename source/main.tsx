import React from './react-shim';
import {QuranReader} from './QuranReader';
import './style.css';
window.ReactDOM.createRoot(document.getElementById('root')).render(<div className="qr-standalone"><QuranReader /></div>);
