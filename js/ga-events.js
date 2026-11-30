/* sosacleans.com: anonymous GA4 click events.
 * click_email on mailto: links, click_call on tel: links.
 * Never send the href, address or number (visible link text that is an
 * email or phone is also omitted). Fires after the click; links keep working.
 */
(function () {
  'use strict';

  function send(name, params) {
    try {
      window.dataLayer = window.dataLayer || [];
      if (typeof window.gtag !== 'function') {
        window.gtag = function () { window.dataLayer.push(arguments); };
      }
      window.gtag('event', name, params);
    } catch (e) {}
  }

  function placement(a) {
    if (a.closest('header, .site-header')) return 'header';
    if (a.closest('footer, .site-footer')) return 'footer';
    if (a.closest('#contact, section.contact')) return 'contact';
    return 'page';
  }

  function scheme(href) {
    var s = (href || '').trim().toLowerCase();
    if (s.indexOf('mailto:') === 0) return 'mailto';
    if (s.indexOf('tel:') === 0) return 'tel';
    return '';
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var kind = scheme(a.getAttribute('href'));
    if (!kind) return;
    var params = { link_placement: placement(a) };
    if (kind === 'mailto') send('click_email', params);
    else send('click_call', params);
  }, true);
})();
