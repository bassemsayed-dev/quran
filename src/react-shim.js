// index.html loads React and ReactDOM from vendor/ scripts. This shim maps
// bare "react" imports onto those globals so the bundle needs no CDN copy.
export default window.React;
export const {useState, useEffect, useRef} = window.React;
