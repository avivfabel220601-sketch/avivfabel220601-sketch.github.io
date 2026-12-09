(function () {
  if (!window.fbq) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '374966489882050');
    fbq('track', 'PageView');
  }

  // Contact with the page title tells us which article produced the WhatsApp lead.
  document.addEventListener('click', function (event) {
    const whatsappLink = event.target.closest('a[href*="wa.me/"]');
    if (whatsappLink) fbq('track', 'Contact', { content_name: document.title });
  });
})();
