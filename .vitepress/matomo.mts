// Matomo (site 5) + OpenReplay (projeto 5): visitas, fluxo, erros de JS e gravação da sessão.
// Entra no <head> de todas as páginas pelo `head` do config.mts.
export const matomo = `
(function () {
  if (['docs.fabroku.fabricadesoftware.ifc.edu.br'].indexOf(location.hostname) < 0) return; // só em produção
  var _paq = (window._paq = window._paq || []);
  var u = 'https://metricas.fabricadesoftware.ifc.edu.br/';
  var d = document;
  // dados no corpo do POST: os bloqueadores reconhecem o Matomo pelos parâmetros da URL
  _paq.push(['setRequestMethod', 'POST']);
  _paq.push(['enableJSErrorTracking']);
  _paq.push(['enableHeartBeatTimer']);
  _paq.push(['trackPageView']);
  _paq.push(['enableLinkTracking']);
  _paq.push(['setTrackerUrl', u + 'm.php']);
  _paq.push(['setSiteId', '5']);
  var g = d.createElement('script'), s = d.getElementsByTagName('script')[0];
  g.async = true; g.src = u + 'm.js'; s.parentNode.insertBefore(g, s);
  // depois que o m.js carrega, window._paq vira outro objeto: sempre usar window._paq.push
  var ultima = location.href;
  function rota() {
    setTimeout(function () {
      if (location.href === ultima) return;
      window._paq.push(['setReferrerUrl', ultima]);
      ultima = location.href;
      window._paq.push(['setCustomUrl', ultima]);
      window._paq.push(['setDocumentTitle', document.title]);
      window._paq.push(['trackPageView']);
      window._paq.push(['enableLinkTracking']);
    }, 100);
  }
  ['pushState', 'replaceState'].forEach(function (m) {
    var original = history[m];
    history[m] = function () { var r = original.apply(this, arguments); rota(); return r; };
  });
  window.addEventListener('popstate', rota);
  // promessa rejeitada sem catch (ex.: chamada de API que falhou) também vira erro
  window.addEventListener('unhandledrejection', function (e) {
    var r = e.reason;
    var msg = r && (r.stack || r.message) ? (r.stack || r.message) : String(r);
    window._paq.push(['trackEvent', 'JavaScript Errors', location.href, 'Promise: ' + String(msg).slice(0, 500)]);
  });
  // usuário logado (o store de login do app chama com o id, ou null no logout):
  // junta as visitas da pessoa no Matomo e as gravações dela no OpenReplay. Só o id, nada de nome ou e-mail.
  window.__metricasUsuario = function (id) {
    window._paq.push(id ? ['setUserId', String(id)] : ['resetUserId']);
    var o = window.OpenReplay;
    if (!o || !id) return;
    if (Array.isArray(o)) o.push([2, String(id)]); else if (o.setUserID) o.setUserID(String(id));
  };
  // OpenReplay: grava a sessão (campos de formulário e e-mails mascarados) e manda o link para o Matomo (dimensão 1)
  var sessoes = 'https://sessoes.fabricadesoftware.ifc.edu.br/';
  var fila = (window.OpenReplay = ['N4gTUVQJNLifbAv1V7kY', null, { defaultInputMode: 1, obscureTextEmails: true, obscureInputEmails: true }]);
  fila.i = sessoes + 'ingest';
  fila.push([0]);
  var sr = d.createElement('script');
  sr.async = true; sr.src = sessoes + 's.js';
  sr.onload = function () {
    var tentativas = 0, espera = setInterval(function () {
      var o = window.OpenReplay, link = o && o.getSessionURL && o.getSessionURL();
      if (link) {
        clearInterval(espera);
        window._paq.push(['setCustomDimension', 1, link]);
        window._paq.push(['ping']);
        window._paq.push([function () {
          try { o.setMetadata('matomo', this.getVisitorId()); var id = this.getUserId(); if (id) o.setUserID(id); } catch (err) {}
        }]);
      } else if (++tentativas > 30) clearInterval(espera);
    }, 1000);
  };
  d.head.appendChild(sr);
})();
`
