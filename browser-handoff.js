(function () {
  const userAgent = navigator.userAgent || '';
  const referrer = document.referrer || '';
  const isAndroid = /Android/i.test(userAgent);
  const launchedFromWhatsApp = /whatsapp/i.test(referrer);
  const isIntentUrl = /^intent:/i.test(location.href);

  if (!isAndroid || !launchedFromWhatsApp || isIntentUrl) return;

  const currentUrl = new URL(location.href);
  if (!/^https?:$/.test(currentUrl.protocol)) return;

  const target = 'intent://' +
    currentUrl.host +
    currentUrl.pathname +
    currentUrl.search +
    '#Intent;scheme=' +
    currentUrl.protocol.replace(':', '') +
    ';action=android.intent.action.VIEW' +
    ';category=android.intent.category.BROWSABLE;end';

  location.replace(target);
})();
