/* Opens a memory-jar map photo by activating the matching map pin. */
(function () {
  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var photo = target.closest('.mj-map-photo');
    if (!photo || photo.dataset.mjMapOpen === '1') return;
    var captionEl = photo.querySelector('figcaption');
    var caption = captionEl && captionEl.textContent ? captionEl.textContent.trim() : '';
    if (!caption) return;
    var pins = document.querySelectorAll('.gift-map-pin');
    for (var i = 0; i < pins.length; i++) {
      var label = pins[i].getAttribute('aria-label') || '';
      if (label.trim() === caption) {
        pins[i].click();
        break;
      }
    }
  });
})();
