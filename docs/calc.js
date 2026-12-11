/* Calculateurs de aidermesparents.fr : tout se calcule dans le navigateur, rien n'est envoyé.
   Paramètres 2026 : fiche CNSA « Montants applicables à l'APA au 1er janvier 2026 », service-public.gouv.fr. */
(function () {
  var MTP = 1288.13, PLAF = {1: 2080.33, 2: 1682.30, 3: 1215.99, 4: 811.52}, SEUIL_NV = 37.53;
  var eur = function (x) { return x.toLocaleString('fr-FR', {minimumFractionDigits: 2, maximumFractionDigits: 2}) + ' €'; };
  var num = function (v) { v = parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); return isNaN(v) ? 0 : v; };
  var mem = {};
  try { mem = JSON.parse(localStorage.getItem('amp-calc') || '{}'); } catch (e) {}
  var save = function (k, v) { mem[k] = v; try { localStorage.setItem('amp-calc', JSON.stringify(mem)); } catch (e) {} };

  function participationAPA(A, R) {
    var S = MTP, lo = 0.725 * S, hi = 2.67 * S;
    if (R <= lo) return 0;
    if (R > hi) return 0.9 * A;
    var x = (R - lo) / (hi - lo), base = 0.9 * x;
    var A1 = Math.min(A, 0.317 * S), A2 = Math.max(0, Math.min(A, 0.498 * S) - 0.317 * S), A3 = Math.max(0, A - 0.498 * S);
    return A1 * base + A2 * base * (1 - 0.6 * (1 - x)) + A3 * base * (1 - 0.8 * (1 - x));
  }

  var CTA = '<p class="calc-cta">Ce n’est qu’une partie des aides possibles. <a href="/quelles-aides/">Voir toutes les aides de votre parent →</a></p>';

  var W = {
    apa: {
      titre: 'Simulateur : combien d’APA pour votre parent ?',
      html: '<label>Niveau de dépendance (GIR)<select name="gir"><option value="1">GIR 1</option><option value="2">GIR 2</option><option value="3">GIR 3</option><option value="4" selected>GIR 4</option></select></label>' +
        '<label>Ressources mensuelles de votre parent<input name="res" inputmode="decimal" placeholder="ex. 1 400"></label>' +
        '<label class="chk"><input type="checkbox" name="couple"> Il vit en couple (ressources du couple)</label>' +
        '<label>Montant du plan d’aide (laissez vide = plafond du GIR)<input name="plan" inputmode="decimal" placeholder="plafond"></label>',
      calc: function (f) {
        var gir = +f.gir.value, R = num(f.res.value), couple = f.couple.checked;
        save('res', f.res.value); save('gir', f.gir.value); save('couple', couple);
        var Rr = couple ? R / 1.7 : R, A = num(f.plan ? f.plan.value : '') || PLAF[gir];
        A = Math.min(A, PLAF[gir]);
        var P = participationAPA(A, Rr), apa = A - P;
        if (apa < SEUIL_NV) apa = 0;
        var t = A ? Math.round(P / A * 100) : 0;
        return '<p class="big">' + (apa ? eur(apa) + ' <small>d’APA par mois</small>' : 'Pas d’APA versée') + '</p>' +
          '<ul><li>Plan d’aide retenu : ' + eur(A) + ' (plafond ' + eur(PLAF[gir]) + ' en GIR ' + gir + ')</li>' +
          '<li>Participation de votre parent : ' + eur(P) + ' par mois (' + t + ' %)</li>' +
          (couple ? '<li>Ressources prises en compte : ' + eur(Rr) + ' (ressources du couple divisées par 1,7)</li>' : '') +
          '</ul><p class="note">Estimation selon le barème national 2026. Le montant réel dépend du plan d’aide décidé par le département après la visite d’évaluation.</p>';
      }
    },
    aspa: {
      titre: 'Simulateur : montant d’ASPA possible',
      html: '<label>Ressources mensuelles actuelles (retraites et autres revenus)<input name="res" inputmode="decimal" placeholder="ex. 750"></label>' +
        '<label class="chk"><input type="checkbox" name="couple"> En couple (ressources du couple)</label>' +
        '<label>Si en couple, qui peut avoir l’ASPA ?<select name="qui"><option value="1">Un seul des deux</option><option value="2">Les deux</option></select></label>',
      calc: function (f) {
        var R = num(f.res.value), c = f.couple.checked, deux = c && f.qui.value === '2', plaf = c ? 1620.18 : 1043.59;
        save('res', f.res.value); save('couple', c);
        var a = Math.max(0, plaf - R);
        if (c && !deux) a = Math.min(a, 1043.59);  // un seul membre du couple : 1 043,59 € au maximum (service-public F16871)
        return '<p class="big">' + (a ? eur(a) + ' <small>par mois</small>' : 'Pas d’ASPA') + '</p><ul><li>Plafond de ressources 2026 : ' + eur(plaf) + ' par mois ' + (c ? 'pour un couple' : 'pour une personne seule') + '</li><li>L’ASPA complète les ressources jusqu’à ce plafond.</li>' + (c && !deux ? '<li>Un seul des deux y a droit : 1 043,59 € par mois au maximum.</li>' : '') + '</ul>' +
          '<p class="note">Estimation. La caisse de retraite tient compte de toutes les ressources des 3 derniers mois (ou des 12 derniers).</p>';
      }
    },
    credit: {
      titre: 'Calculateur : votre crédit d’impôt pour l’aide à domicile',
      html: '<label>Dépenses d’aide à domicile sur l’année<input name="dep" inputmode="decimal" placeholder="ex. 6 000"></label>' +
        '<label>Aides reçues pour ces dépenses (APA, caisse de retraite…)<input name="aides" inputmode="decimal" placeholder="ex. 2 400"></label>' +
        '<label>Personnes de plus de 65 ans dans le foyer<select name="p65"><option value="0">Aucune</option><option value="1" selected>1</option><option value="2">2</option></select></label>' +
        '<label class="chk"><input type="checkbox" name="inv"> Titulaire d’une carte d’invalidité à 80 % (plafond 20 000 €)</label>',
      calc: function (f) {
        var net = Math.max(0, num(f.dep.value) - num(f.aides.value));
        var plaf = f.inv.checked ? 20000 : Math.min(15000, 12000 + 1500 * +f.p65.value);
        var c = 0.5 * Math.min(net, plaf);
        return '<p class="big">' + eur(c) + ' <small>de crédit d’impôt</small></p><ul><li>Dépenses restant à votre charge : ' + eur(net) + '</li><li>Plafond retenu : ' + eur(plaf) + '</li><li>Coût réel après crédit : ' + eur(net - c) + '</li></ul>' +
          '<p class="note">C’est un crédit d’impôt : il est remboursé même si vous n’êtes pas imposable. Plafond majoré la première année d’emploi direct.</p>';
      }
    },
    ehpad: {
      titre: 'Calculateur : reste à charge en EHPAD',
      html: '<label>Facture mensuelle de l’EHPAD (hébergement + dépendance)<input name="fact" inputmode="decimal" placeholder="ex. 2 600"></label>' +
        '<label>Aide au logement (APL ou ALS) par mois<input name="apl" inputmode="decimal" placeholder="ex. 150"></label>' +
        '<label>APA en établissement versée à l’EHPAD par mois<input name="apa" inputmode="decimal" placeholder="ex. 300"></label>' +
        '<label>Ressources mensuelles de votre parent<input name="res" inputmode="decimal" placeholder="ex. 1 500"></label>',
      calc: function (f) {
        var fact = num(f.fact.value), apl = num(f.apl.value), apa = num(f.apa.value), R = num(f.res.value);
        save('res', f.res.value);
        var net = Math.max(0, fact - apl - apa), red = Math.min(0.25 * Math.min(net * 12, 10000), 2500) / 12;
        var reste = net - red, manque = net - R;
        return '<p class="big">' + eur(net) + ' <small>par mois après APL et APA</small></p><ul><li>S’il est imposable, la réduction d’impôt (25 %, 2 500 € par an au maximum) ramène ce coût à environ ' + eur(reste) + ' par mois, soit environ ' + eur(red) + ' de moins. S’il n’est pas imposable, il n’y a pas de réduction : comptez ' + eur(net) + '.</li>' +
          '<li>Dans les 23 départements de l’expérimentation EHPAD (Seine-Saint-Denis, Haute-Garonne, Finistère…), il n’y a pas d’APA en établissement : laissez la case APA à 0.</li>' +
          (R ? '<li>' + (manque > 0 ? 'Il manque environ ' + eur(manque) + ' par mois par rapport à ses ressources : regardez <a href="/aide-sociale-hebergement/">l’aide sociale à l’hébergement</a>.' : 'Ses ressources couvrent la facture.') + '</li>' : '') +
          '</ul><p class="note">Estimation. Le tarif exact figure dans le contrat de séjour de l’établissement.</p>';
      }
    },
    ajpa: {
      titre: 'Calculateur : votre allocation de proche aidant (AJPA)',
      html: '<label>Jours complets de congé par mois<input name="j" inputmode="numeric" placeholder="ex. 8"></label><label>Demi-journées par mois<input name="d" inputmode="numeric" placeholder="ex. 2"></label>',
      calc: function (f) {
        var j = Math.max(0, Math.round(num(f.j.value))), d = Math.max(0, Math.round(num(f.d.value)));
        var jours = j + d / 2, cap = Math.min(jours, 22), m = Math.min(j, 22) * 66.64 + Math.max(0, Math.min(d, (22 - Math.min(j, 22)) * 2)) * 33.32;
        return '<p class="big">' + eur(m) + ' <small>par mois</small></p><ul><li>66,64 € par jour et 33,32 € par demi-journée en 2026</li><li>22 jours au maximum par mois, 66 jours par personne aidée</li>' + (jours > 22 ? '<li>Au-delà de 22 jours dans le mois, l’AJPA n’est pas versée.</li>' : '') + '</ul><p class="note">Montant net de prélèvements sociaux à vérifier sur votre notification CAF ou MSA.</p>';
      }
    },
    c2s: {
      titre: 'Simulateur : la mutuelle gratuite (complémentaire santé solidaire)',
      html: '<label>Personnes dans le foyer<select name="n"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select></label>' +
        '<label>Ressources du foyer sur les 12 derniers mois<input name="r" inputmode="decimal" placeholder="ex. 13 000"></label>' +
        '<label>Âge de votre parent<select name="age"><option value="60">60 à 69 ans</option><option value="70" selected>70 ans ou plus</option><option value="0">moins de 60 ans</option></select></label>',
      calc: function (f) {
        var n = +f.n.value, r = num(f.r.value), G = [0, 10421, 15632, 18758, 21885], P = [0, 14069, 21103, 25324, 29544];
        var g = n <= 4 ? G[n] : G[4] + 4169 * (n - 4), pay = n <= 4 ? P[n] : P[4] + 5628 * (n - 4), age = +f.age.value;
        var cout = age >= 70 ? 30 : age >= 60 ? 25 : 0;
        if (r <= g) return '<p class="big">Gratuite</p><ul><li>Plafond 2026 pour ' + n + ' personne' + (n > 1 ? 's' : '') + ' : ' + eur(g) + ' par an</li><li>La complémentaire santé solidaire rembourse comme une bonne mutuelle, sans cotisation.</li></ul><p class="note">Estimation. La caisse d’assurance maladie vérifie les ressources des 12 derniers mois.</p>';
        if (r <= pay) return '<p class="big">' + (cout ? eur(cout) + ' <small>par mois et par personne</small>' : 'Payante') + '</p><ul><li>Vos ressources sont entre ' + eur(g) + ' et ' + eur(pay) + ' : la C2S est payante, à un prix fixé selon l’âge</li></ul><p class="note">Estimation, montant selon l’âge de chaque personne couverte.</p>';
        return '<p class="big">Pas de C2S</p><ul><li>Les ressources dépassent ' + eur(pay) + ' par an pour ' + n + ' personne' + (n > 1 ? 's' : '') + '.</li><li>Regardez plutôt <a href="/mutuelle-senior/">comment bien choisir une mutuelle senior</a>.</li></ul>';
      }
    },
    mpa: {
      titre: 'Simulateur : MaPrimeAdapt pour adapter le logement',
      html: '<label>Personnes dans le foyer<select name="n"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select></label>' +
        '<label>Revenu fiscal de référence (dernier avis d’impôt)<input name="r" inputmode="decimal" placeholder="ex. 19 000"></label>' +
        '<label class="chk"><input type="checkbox" name="idf"> Le logement est en Île-de-France</label>' +
        '<label>Situation<select name="s"><option value="70">70 ans ou plus</option><option value="60">60 à 69 ans avec un GIR (perte d’autonomie)</option><option value="h">Taux d’incapacité d’au moins 50 %</option><option value="0">Aucune de ces situations</option></select></label>',
      calc: function (f) {
        if (f.s.value === '0') return '<p class="big">Non éligible</p><ul><li>MaPrimeAdapt est réservée aux 70 ans et plus, aux 60 à 69 ans classés en GIR, et aux personnes ayant au moins 50 % d’incapacité.</li></ul>';
        var n = +f.n.value, r = num(f.r.value), idf = f.idf.checked;
        var TM = idf ? [0, 24031, 35270, 42357, 49455, 56580] : [0, 17363, 25393, 30540, 35676, 40835], M = idf ? [0, 29253, 42933, 51564, 60208, 68877] : [0, 22259, 32553, 39148, 45735, 52348];
        var t = r <= TM[n] ? 0.7 : r <= M[n] ? 0.5 : 0;
        if (!t) return '<p class="big">Revenus trop élevés</p><ul><li>Le plafond « modestes » est de ' + eur(M[n]) + ' pour ' + n + ' personne' + (n > 1 ? 's' : '') + (idf ? ' en Île-de-France' : ' hors Île-de-France') + '.</li><li>Les caisses de retraite et certaines communes ont d’autres aides : voir <a href="/maprimeadapt/">le guide</a>.</li></ul>';
        return '<p class="big">' + Math.round(t * 100) + ' % <small>des travaux, jusqu’à ' + eur(22000 * t) + ' d’aide</small></p><ul><li>Profil « ' + (t === 0.7 ? 'très modestes' : 'modestes') + ' » : plafond de travaux de 22 000 € HT</li><li>Un assistant à maîtrise d’ouvrage (AMO) est obligatoire avant le dépôt sur France Rénov’</li></ul><p class="note">Estimation selon les plafonds 2026. Ne commencez aucun travaux avant l’accord de l’Anah.</p>';
      }
    },
    apaetab: {
      titre: 'Simulateur : l’APA en EHPAD',
      html: '<label>Tarif dépendance du GIR de votre parent (par jour)<input name="a" inputmode="decimal" placeholder="ex. 22,60"></label>' +
        '<label>Tarif dépendance GIR 5-6 de l’établissement (par jour)<input name="t" inputmode="decimal" placeholder="ex. 6,10"></label>' +
        '<label>Ressources mensuelles de votre parent<input name="res" inputmode="decimal" placeholder="ex. 1 600"></label>',
      calc: function (f) {
        var J = 30.42, A = num(f.a.value) * J, T = num(f.t.value) * J, R = num(f.res.value), S = MTP;
        save('res', f.res.value);
        var P = R < 2.21 * S ? T : R <= 3.4 * S ? T + (A - T) * (R - 2.21 * S) / (1.19 * S) * 0.8 : T + (A - T) * 0.8;
        var apa = Math.max(0, A - P);
        return '<p class="big">' + eur(apa) + ' <small>d’APA par mois, versés à l’EHPAD</small></p><ul><li>Tarif dépendance du GIR : ' + eur(A) + ' par mois</li><li>Reste à la charge de votre parent sur la dépendance : ' + eur(P) + ' par mois</li><li>' + (R < 2.21 * S ? 'Sous ' + eur(2.21 * S) + ' de ressources, il ne paie que le tarif GIR 5-6.' : 'Au-delà de ' + eur(2.21 * S) + ' de ressources, sa participation augmente progressivement.') + '</li><li>Dans les 23 départements de l’expérimentation EHPAD, ce calcul ne s’applique pas : pas d’APA en établissement, participation forfaitaire de 6,16 € par jour en 2026.</li></ul><p class="note">Barème national 2026 (fiche CNSA). Les tarifs de l’établissement figurent dans son contrat de séjour ou sur pour-les-personnes-agees.gouv.fr.</p>';
      }
    }
  };

  /* 11/12/2026 : offre du plan juste après chaque résultat, et mesure du tunnel (GoatCounter, sans aucune donnée saisie).
     Le lien Stripe est injecté par build.py (vide si la vente est suspendue). */
  var PLAN = 'https://buy.stripe.com/14AbIUcRefiy41Faw1cQU00';
  var OFFRE = {
    apa: 'Vous avez une première estimation. Le plan refait le calcul avec les ressources exactes de votre parent, puis ajoute les autres aides possibles, les pièces du dossier et les lettres.',
    aspa: 'L’ASPA n’est qu’une des aides possibles. Le plan vérifie aussi l’APA, le crédit d’impôt, la carte mobilité inclusion et Sortir Plus pour votre parent, avec les pièces et un calendrier.',
    credit: 'Le crédit d’impôt n’est qu’une des aides. Le plan estime aussi l’APA, l’ASPA et MaPrimeAdapt pour votre parent, avec l’ordre des démarches et les pièces à réunir.',
    ehpad: 'Pour faire baisser ce reste à charge, le plan liste les aides possibles en EHPAD pour votre parent (APA, aide sociale à l’hébergement, réduction d’impôt), avec les dates limites et les pièces.',
    apaetab: 'Le plan reprend l’APA et les autres aides possibles en EHPAD pour votre parent (aide sociale à l’hébergement, réduction d’impôt), avec les dates limites et les pièces.',
    mpa: 'MaPrimeAdapt se cumule souvent avec d’autres aides. Le plan les estime pour votre parent, avec l’ordre des démarches, les pièces et un calendrier daté.',
    c2s: 'La mutuelle n’est qu’une des aides. Le plan estime aussi l’APA, l’ASPA et le crédit d’impôt pour votre parent, avec les pièces et un calendrier daté.',
    ajpa: 'Le plan réunit vos droits d’aidant et les aides de votre parent (AJPA, APA, crédit d’impôt), avec la lettre de demande de congé de proche aidant prête à envoyer.'
  };
  var RENONCE = 'Je demande l’accès immédiat à mon plan et renonce à mon droit de rétractation une fois le plan affiché (art. L221-28 du code de la consommation). Le remboursement sous 14 jours reste valable.';
  var nOffre = 0;
  function offreHtml(k) {
    if (!PLAN) return '';
    var id = 'or' + (++nOffre);
    return '<aside class="offre-sim" data-offre="calc-' + k + '" aria-label="Offre payante facultative"><p class="lab">Étape suivante, si vous voulez gagner du temps</p>' +
      '<p class="ctat">Votre plan personnalisé pour votre parent, 7,99 €</p><p>' + (OFFRE[k] || OFFRE.apa) + '</p>' +
      '<ul class="os-l"><li>Les aides possibles et leur <b>montant estimé</b>, avec les barèmes 2026</li><li><b>L’ordre des démarches</b> et un calendrier daté</li>' +
      '<li>Pour chaque aide : <b>où envoyer</b> la demande et <b>la liste des pièces</b></li><li><b>Des lettres prêtes</b> : recours et révision de l’APA, congé de proche aidant</li></ul>' +
      '<form class="vform" method="get" action="' + PLAN + '" data-href="' + PLAN + '"><label class="chk vchk" for="' + id + '"><input type="checkbox" id="' + id + '" required><span>' + RENONCE + ' <a href="/conditions-de-vente/">Conditions de vente</a>.</span></label>' +
      '<p class="vmsg" role="alert" hidden>Cochez la case ci-dessus pour continuer vers le paiement.</p><button class="btn warm vpay" type="submit">Payer 7,99 € et recevoir mon plan</button></form>' +
      '<p class="ho-sur">Paiement sécurisé par Stripe · paiement unique · remboursé sous 14 jours sur simple demande</p>' +
      '<p class="aide">Les démarches restent gratuites auprès des organismes : ce plan vous fait seulement gagner du temps. Après le paiement, 5 questions rapides et votre plan s’affiche. <a href="/plan-d-action/">Voir un extrait du plan</a></p></aside>';
  }

  /* Mesure : « offre-vue/<source><page> » quand un encart d'offre est vu, « offre-clic/<source><page> » quand on clique.
     GoatCounter se charge en asynchrone : on garde les événements en file jusqu'à ce qu'il soit prêt. */
  var file = [], essais = 0;
  function gc(p) { file.push(p); vider(); }
  function vider() {
    if (window.goatcounter && goatcounter.count) { while (file.length) { var p = file.shift(); try { goatcounter.count({path: p, title: location.pathname, event: true}); } catch (x) {} } return; }
    if (essais++ < 20) setTimeout(vider, 500);
  }
  var vus = {};
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var src = e.target.getAttribute('data-offre'); io.unobserve(e.target);
      if (vus[src]) return; vus[src] = 1; gc('offre-vue/' + src + location.pathname);
    });
  }, {threshold: 0.5}) : null;
  function watch(root) { if (io) (root || document).querySelectorAll('[data-offre]:not([data-offre=menu])').forEach(function (el) { io.observe(el); }); }
  window.AMP_watch = watch;
  function origine(el) { var o = el.closest('[data-offre]'); return (o ? o.getAttribute('data-offre') : 'lien') + location.pathname; }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    var a = e.target.closest && e.target.closest('a[href^="/plan-d-action/"],a[href*="buy.stripe.com"]'); if (!a) return;
    var o = origine(a); gc('offre-clic/' + o);
    try { sessionStorage.setItem('amp-orig', o); } catch (x) {}
  });
  /* Formulaires de paiement des encarts (la page de vente a déjà les siens) */
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f.matches || !f.matches('.offre-sim .vform')) return;
    e.preventDefault();
    var c = f.querySelector('input[type=checkbox]'), m = f.querySelector('.vmsg');
    if (!c.checked) { m.hidden = false; c.parentNode.classList.add('flash'); c.focus(); return; }
    var o = origine(f); gc('offre-clic/' + o); gc('clic-paiement-plan-sim');
    try { sessionStorage.setItem('amp-orig', o); } catch (x) {}
    setTimeout(function () { location.href = f.getAttribute('data-href'); }, 250);
  });
  document.addEventListener('invalid', function (e) {
    var c = e.target; if (!c.closest || !c.closest('.offre-sim .vform')) return;
    e.preventDefault(); var f = c.closest('form'); f.querySelector('.vmsg').hidden = false; c.parentNode.classList.add('flash'); c.focus();
  }, true);
  document.addEventListener('change', function (e) {
    var c = e.target; if (!c.closest || !c.closest('.offre-sim .vform')) return;
    var f = c.closest('form'); f.classList.toggle('ok', c.checked);
    if (c.checked) { f.querySelector('.vmsg').hidden = true; c.parentNode.classList.remove('flash'); }
  });

  document.querySelectorAll('[data-calc]').forEach(function (box) {
    var k = box.getAttribute('data-calc'), w = W[k]; if (!w) return;
    var dep = box.getAttribute('data-dep'), depNom = box.getAttribute('data-dep-nom');
    box.innerHTML = '<p class="lab">Calculateur gratuit</p><h2 class="ct">' + w.titre + '</h2>' +
      (dep ? '<p class="calc-dep">Département de votre parent : <b>' + depNom + '</b>. Le barème de l’APA est national : le calcul est le même partout, seul le département instruit le dossier.</p>' : '') +
      '<form class="calc-f">' + w.html + '<button class="btn" type="submit">Calculer</button></form><div class="calc-r" aria-live="polite"></div><div class="calc-o"></div>' + CTA;
    var f = box.querySelector('form'), out = box.querySelector('.calc-r'), oo = box.querySelector('.calc-o');
    if (box.hasAttribute('data-compact') && f.plan) f.plan.parentNode.remove();
    if (dep) try { localStorage.setItem('amp-dep', dep); } catch (x) {}
    if (f.res && mem.res) f.res.value = mem.res;
    if (f.gir && mem.gir) f.gir.value = mem.gir;
    if (f.couple && mem.couple) f.couple.checked = true;
    var fait = false;
    var run = function (e) {
      if (e) e.preventDefault();
      out.innerHTML = w.calc(f);
      if (!oo.innerHTML) { oo.innerHTML = offreHtml(k); watch(oo); }  /* une seule fois : un recalcul ne doit pas effacer la case cochée */
      if (!fait && window.goatcounter) try { goatcounter.count({path: 'calc-' + k, event: true}); } catch (x) {}
      if (e && !fait) { var r = out.getBoundingClientRect(); if (r.top > innerHeight * 0.7) out.scrollIntoView({behavior: 'smooth', block: 'start'}); }
      fait = true;
    };
    f.addEventListener('submit', run);
    f.addEventListener('change', function () { if (out.innerHTML) run(); });
  });
  watch();

  /* Barre basse mobile vers le simulateur : visible après défilement, masquée quand le simulateur est à l'écran, fermable (7 jours). */
  var b = document.getElementById('stks');
  if (b) {
    var K = 'amp-stks', t0 = 0, cible = document.getElementById('simulateur'), voit = false;
    try { t0 = +localStorage.getItem(K) || 0; } catch (x) {}
    if (Date.now() - t0 > 6048e5) {
      if (cible && io) new IntersectionObserver(function (es) { voit = es[0].isIntersecting; maj(); }).observe(cible);
      var maj = function () { var on = scrollY > 700 && innerWidth <= 900 && !voit; b.hidden = !on; document.body.classList.toggle('stk-on', on); };
      addEventListener('scroll', maj, {passive: true});
      b.querySelector('button').addEventListener('click', function () { b.remove(); document.body.classList.remove('stk-on'); try { localStorage.setItem(K, Date.now()); } catch (x) {} });
      b.querySelector('a').addEventListener('click', function () { gc('barre-mobile' + location.pathname); });
    }
  }
})();
