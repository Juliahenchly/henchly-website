/* Henchly analytics. Paste the Google Analytics Measurement ID between the quotes. */
var GA_ID = 'G-MN939FVVW7';
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments)}
(function () {
  var off = false;
  /* Founders: open any page once with ?notrack=1 so your own visits on that device aren't counted (?notrack=0 undoes it). */
  try {
    var m = /[?&]notrack=([01])/.exec(location.search);
    if (m) localStorage.setItem('henchly-notrack', m[1]);
    off = localStorage.getItem('henchly-notrack') === '1';
  } catch (x) {}
  window.track = function (name, params) { if (!off) gtag('event', name, params || {}); };
  if (off) return;
  gtag('js', new Date());
  /* Applicant emails contain private links (#id.token). Never send that part to Google. */
  gtag('config', GA_ID, {page_location: location.origin + location.pathname + location.search, allow_google_signals: false, allow_ad_personalization_signals: false});
  var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(s);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    if (a.href.indexOf('https://calendar.google.com/calendar/appointments/') === 0) {
      var t = a.cloneNode(true); t.querySelectorAll('.sr').forEach(function (n) { n.remove(); });
      track('book_call_click', {button_text: t.textContent.trim(), page_path: location.pathname});
    } else if (a.protocol === 'mailto:') track('email_click', {page_path: location.pathname});
  });
})();
