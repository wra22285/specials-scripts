// === EXPIRES MARCH 31, 2026 at 11:59 PM Eastern ===
var expiration = new Date('2026-04-31T23:59:00-04:00');

if (new Date() >= expiration) {
  var style = document.createElement('style');
  style.textContent = '[aria-label="ImageDetail"] { display: none !important; }';
  document.head.appendChild(style);
}
