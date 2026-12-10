/* Play tracking for the free games (GA4).
   Sends one "game_click" event per button per page view, so we can see how far people play.
   No personal data: only the game name and which button was pressed.
   Uses the page's own gtag, so ?notrack=1 (owner's browser) is respected. */
(function () {
  if (typeof window.gtag !== 'function') return;
  var game = (document.body && document.body.getAttribute('data-game')) ||
    ((/^\/ja\//.test(location.pathname) ? 'ja-' : 'en-') +
     (location.pathname.replace(/\/+$/, '').split('/').pop() || 'unknown'));
  var sent = {};
  var started = false;
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button') : null;
    if (!b) return;
    var text = (b.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 30);
    var label = (b.id || 'button') + (text ? ':' + text : '');
    if (!started) {
      started = true;
      try { gtag('event', 'game_start', { game_name: game }); } catch (err) {}
    }
    if (sent[label]) return;
    sent[label] = true;
    try { gtag('event', 'game_click', { game_name: game, button: label }); } catch (err) {}
  }, true);
})();
