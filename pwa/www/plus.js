// Mon Oxygène Plus : qui y a droit (achat Google Play ou code cadeau), et les offres à afficher.
// Les paiements passent par l'appli Android (pont MonOxygeneAchats). Un code cadeau est vérifié ici
// grâce à sa signature, puis activé une fois en ligne : il ne marche que sur le nombre d'appareils
// prévu (15 nov. 2026). Ensuite tout marche sans internet ; l'appli revérifie toutes les 12 h si
// elle le peut (code annulé, ou appareil retiré par Yoann). Rien d'autre n'est envoyé que le code
// et un numéro tiré au hasard pour cet appareil.
(function () {
  'use strict';

  // Clé publique des codes cadeaux (ECDSA P-256). La clé privée reste dans le générateur privé.
  var CLE_PUBLIQUE = 'BFp_yLsAnnESeqvvPyzONNNsLEWxbe3S7kv0eOwcL47mkEXNkS9z1uuBoP4w9xV-dtsHqVz0IivmJLhrFnznnPA';
  var CLE_CODE = 'mon-oxygene-code-cadeau';
  // Dernier état connu des achats Google : évite d'afficher les cadenas le temps que Google Play réponde.
  var CLE_INDICE = 'mon-oxygene-plus-google';
  var SERVEUR = 'https://issedanlnadbhidlymnc.supabase.co/rest/v1/rpc/oxygene_code';
  // Clé PUBLIQUE (rôle anon) : elle ne permet que d'appeler oxygene_code, rien d'autre.
  var CLE_SERVEUR = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlzc2VkYW5sbmFkYmhpZGx5bW5jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExOTAzNjUsImV4cCI6MjA5Njc2NjM2NX0.vTpXYfaMOt1BUAXKgQdq0rWP4AMLMPdnux41SLeSXF4';
  var CLE_APPAREIL = 'mon-oxygene-appareil';
  var CLE_VERIFIE = 'mon-oxygene-code-verifie';
  // Le message de Yoann pour l'occasion du cadeau (anniversaire, Noël…), reçu du serveur avec « ok » (30 nov. 2026)
  var CLE_VOEUX = 'mon-oxygene-code-voeux';
  var VOEUX_MAX = 600;
  var VERIFIER_TOUS_LES = 12 * 3600000;
  // Les versions d'essai (APK donnés à la main) peuvent être arrêtées depuis Les cadeaux de l'Être.
  var SERVEUR_ESSAIS = 'https://issedanlnadbhidlymnc.supabase.co/rest/v1/rpc/oxygene_essais_arretes';
  var CLE_ESSAI_FINI = 'mon-oxygene-essai-fini';
  var LIEN_PLAY_STORE = 'https://play.google.com/store/apps/details?id=fr.prendresoindesonhetre.monoxygene';
  var JOUR_ZERO = Date.UTC(2026, 0, 1);
  var MS_JOUR = 86400000;

  // Mon Oxygène Plus acheté sur le site (iPhone, iPad, ordinateur), avec Stripe (1er déc. 2026).
  // Sur Android, Plus passe par Google Play (pont MonOxygeneAchats) : rien de cette partie ne sert.
  // La personne paie sur la page sécurisée de Stripe ; l'achat est lié au numéro de cet appareil
  // (le même que pour les codes cadeaux), sans compte ni code à taper. Un code de secours, reçu par
  // e-mail, rouvre Plus sur un nouveau téléphone. Rien n'est envoyé tant qu'on n'a rien acheté ici.
  var PAIEMENT = 'https://rendez-vous.prendresoindesonhetre.fr/api/paiement?oxygene=';
  // false tant que Stripe est en mode essai : les offres n'apparaissent que sur un appareil d'essai
  // (« ESSAI-PAIEMENT » tapé dans « J'ai un code cadeau », ou ?essai-paiement). true le jour du vrai.
  var VENTE_OUVERTE = false;
  var CLE_SITE = 'mon-oxygene-plus-site';          // dernier état connu de l'achat fait sur le site
  var CLE_SITE_VU = 'mon-oxygene-plus-site-vu';    // quand le serveur a répondu pour la dernière fois
  var CLE_COMMANDE = 'mon-oxygene-plus-commande';  // une page de paiement a été ouverte (heure)
  var CLE_ESSAI_PAIEMENT = 'mon-oxygene-essai-paiement';
  // Mêmes offres et mêmes textes que sur Google Play (texteOffre dans app.js)
  var OFFRES_SITE = [
    { offre: 'mois', type: 'abonnement', periode: 'P1M', essai: 'P1W', prix: '3,99 €' },
    { offre: 'an', type: 'abonnement', periode: 'P1Y', essai: 'P1W', prix: '29,99 €' },
    { offre: 'vie', type: 'unique', prix: '69,99 €' }
  ];

  var pont = window.MonOxygeneAchats || null;
  var ecouteurs = [];

  var Plus = {
    android: !!pont,
    actif: false,
    source: null,        // 'google', 'site' (Stripe) ou 'cadeau'
    finCadeau: null,     // date de fin d'un code cadeau ; null pour un code à vie
    messageCadeau: null, // pourquoi un code cadeau s'est refermé sur cet appareil
    google: { pret: false, actif: false, aVie: false, enAttente: false, offres: [], erreur: null },
    cadeau: null,        // { fin: Date | null }
    voeux: null,         // le message de l'occasion du cadeau (texte), ou null
    // achat sur le site : ouvert = offres affichées ; attente = 'mois' | 'an' | 'vie' | 'gerer' | 'paiement' | 'restaurer' | false
    site: { ouvert: false, actif: false, offre: null, fin: null, gerer: false, attente: false, message: null, retour: null },
    offresSite: OFFRES_SITE
  };

  function lire(cle) { try { return localStorage.getItem(cle); } catch (_) { return null; } }
  function ecrire(cle, valeur) {
    try { if (valeur === null) localStorage.removeItem(cle); else localStorage.setItem(cle, valeur); } catch (_) {}
  }

  function versOctets(texte) {
    var b = texte.replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) b += '=';
    var binaire = atob(b);
    var octets = new Uint8Array(binaire.length);
    for (var i = 0; i < binaire.length; i++) octets[i] = binaire.charCodeAt(i);
    return octets;
  }
  function versTexte(octets) {
    var binaire = '';
    for (var i = 0; i < octets.length; i++) binaire += String.fromCharCode(octets[i]);
    return btoa(binaire).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function jourActuel() { return Math.floor((Date.now() - JOUR_ZERO) / MS_JOUR); }

  function dateLisible(date) {
    try { return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); }
    catch (_) { return date.toISOString().slice(0, 10); }
  }

  // Un code : « OXY- » puis 72 octets en base64url = 8 octets de contenu + 64 octets de signature.
  // Contenu : version (1), mois offerts (0 = à vie), jour de fin (2 octets, compté depuis le 1er janvier 2026), 4 octets au hasard.
  function extraire(texte) {
    var trouve = String(texte || '').replace(/\s+/g, '').match(/OXY-([A-Za-z0-9_-]{96})/i);
    if (!trouve) return null;
    var octets;
    try { octets = versOctets(trouve[1]); } catch (_) { return null; }
    if (octets.length !== 72) return null;
    return { texte: 'OXY-' + trouve[1], contenu: octets.slice(0, 8), signature: octets.slice(8) };
  }

  function verifierSignature(contenu, signature) {
    if (pont && typeof pont.verifierCode === 'function') {
      try { return Promise.resolve(!!pont.verifierCode(versTexte(contenu), versTexte(signature))); } catch (_) {}
    }
    if (window.crypto && crypto.subtle) {
      return crypto.subtle.importKey('raw', versOctets(CLE_PUBLIQUE), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
        .then(function (cle) { return crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, cle, signature, contenu); })
        .catch(function () { return false; });
    }
    return Promise.resolve(false);
  }

  // Résultat : { ok, fin (Date ou null pour à vie), message }
  function examiner(texte) {
    var code = extraire(texte);
    var inconnu = { ok: false, message: 'Ce code n’est pas reconnu. Vérifie qu’il est copié en entier.' };
    if (!code || code.contenu[0] !== 1) return Promise.resolve(inconnu);
    return verifierSignature(code.contenu, code.signature).then(function (valide) {
      if (!valide) return inconnu;
      var mois = code.contenu[1];
      if (mois === 0) return { ok: true, code: code.texte, fin: null, message: 'Mon Oxygène Plus t’est offert à vie. Belle respiration !' };
      var jourFin = (code.contenu[2] << 8) | code.contenu[3];
      var fin = new Date(JOUR_ZERO + jourFin * MS_JOUR);
      if (jourActuel() > jourFin) return { ok: false, message: 'Ce code cadeau a expiré le ' + dateLisible(fin) + '.' };
      return { ok: true, code: code.texte, fin: fin, message: 'Mon Oxygène Plus t’est offert jusqu’au ' + dateLisible(fin) + '.' };
    });
  }

  // Un numéro au hasard, propre à cet appareil (il change si l'on réinstalle l'appli).
  function appareil() {
    var a = lire(CLE_APPAREIL);
    if (a && /^[A-Za-z0-9-]{8,64}$/.test(a)) return a;
    var o = new Uint8Array(12);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(o);
    else for (var i = 0; i < o.length; i++) o[i] = Math.floor(Math.random() * 256);
    a = 'oxy-' + Array.prototype.map.call(o, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    ecrire(CLE_APPAREIL, a);
    return a;
  }
  // Le message de l'occasion, tel que le serveur le renvoie avec « ok » (texte vide : pas d'occasion).
  // Un serveur qui n'en parle pas (avant la mise à jour) : on garde ce qu'on avait.
  function retenirVoeux(v) {
    if (typeof v !== 'string') return false;
    v = v.replace(/\r/g, '').trim().slice(0, VOEUX_MAX) || null;
    if (v === Plus.voeux) return false;
    Plus.voeux = v; ecrire(CLE_VOEUX, v);
    return true;
  }
  // Réponse du serveur : { etat: 'ok' | 'complet' | 'retire' | 'inconnu', voeux }. Pas d'internet ou serveur muet : erreur.
  function demanderServeur(code, activer) {
    if (!window.fetch) return Promise.reject(new Error('reseau'));
    var ctrl = window.AbortController ? new AbortController() : null;
    var minuteur = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    return fetch(SERVEUR, {
      method: 'POST',
      headers: { apikey: CLE_SERVEUR, Authorization: 'Bearer ' + CLE_SERVEUR, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_code: code, p_appareil: appareil(), p_activer: !!activer }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      clearTimeout(minuteur);
      if (!r.ok) throw new Error('serveur ' + r.status);
      return r.json();
    }, function (e) { clearTimeout(minuteur); throw e; }).then(function (d) {
      var e = d && d.etat;
      if (e !== 'ok' && e !== 'complet' && e !== 'retire' && e !== 'inconnu') throw new Error('reponse');
      return { etat: e, voeux: e === 'ok' ? d.voeux : undefined };
    });
  }
  function refermerCadeau(message) {
    Plus.cadeau = null; Plus.messageCadeau = message; Plus.voeux = null;
    ecrire(CLE_CODE, null); ecrire(CLE_VERIFIE, null); ecrire(CLE_VOEUX, null);
    recalculer();
  }
  // De temps en temps : le code vaut-il toujours sur cet appareil ?
  function verifierEnLigne() {
    var code = lire(CLE_CODE);
    if (!code || !Plus.cadeau) return;
    var vu = Number(lire(CLE_VERIFIE) || 0);
    if (vu && Date.now() - vu < VERIFIER_TOUS_LES) return;
    // Jamais vérifié (code entré avant cette version) : on l'active, s'il reste une place.
    demanderServeur(code, !vu).then(function (r) {
      var e = r.etat;
      // le message a pu être changé par Yoann depuis : on prend le dernier
      if (e === 'ok') { ecrire(CLE_VERIFIE, String(Date.now())); if (retenirVoeux(r.voeux)) recalculer(); return; }
      refermerCadeau(e === 'complet'
        ? 'Ton code cadeau est déjà utilisé sur tous les appareils prévus. Si tu as changé de téléphone, écris à Yoann : il libérera la place.'
        : e === 'retire'
          ? 'Ton code cadeau a été retiré de cet appareil. Si c’est une erreur, écris à Yoann.'
          : 'Ton code cadeau n’est plus valable. Si c’est une erreur, écris à Yoann.');
    }, function () { /* pas d'internet : on garde, on réessaiera */ });
  }

  // Une version d'essai : l'appli Android installée depuis un fichier APK (pas le Play Store, pas le site).
  function versionEssai() {
    var e = window.MonOxygeneEcran;
    if (!e || typeof e.depuisPlayStore !== 'function') return false;
    try { return !e.depuisPlayStore(); } catch (_) { return false; }
  }
  function montrerFinEssai(oui) {
    var el = document.getElementById('essai-fini');
    if (!oui) { if (el) el.remove(); return; }
    if (el || !document.body) return;
    el = document.createElement('div');
    el.id = 'essai-fini';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;' +
      'background:linear-gradient(160deg,#f7f4fc,#e8f4f6);color:#4f4b90;text-align:center;font-family:inherit';
    el.innerHTML = '<div style="max-width:520px;background:#fff;border:2px solid #c9c2ee;border-radius:22px;padding:28px 26px;box-shadow:0 10px 40px rgba(79,75,144,.15)">' +
      '<h2 style="margin:0 0 12px;color:#4e3f93;font-size:22px">Merci d’avoir essayé Mon Oxygène</h2>' +
      '<p style="margin:0 0 18px;line-height:1.5;font-size:16px">Cette version d’essai est terminée. Pour continuer à respirer avec Mon Oxygène, installe l’appli depuis le Play Store (pense à supprimer d’abord cette version d’essai).</p>' +
      '<a href="' + LIEN_PLAY_STORE + '" style="display:inline-block;padding:12px 22px;border-radius:999px;background:linear-gradient(90deg,#4fb7c4,#8f86d8);color:#fff;font-weight:700;text-decoration:none">Ouvrir le Play Store</a></div>';
    document.body.appendChild(el);
  }
  function appliquerEssai() {
    Plus.essaiFini = versionEssai() && lire(CLE_ESSAI_FINI) === '1';
    if (document.body) montrerFinEssai(Plus.essaiFini);
    else document.addEventListener('DOMContentLoaded', function () { montrerFinEssai(Plus.essaiFini); });
  }
  function verifierEssai() {
    if (!versionEssai() || !window.fetch) return;
    fetch(SERVEUR_ESSAIS, { method: 'POST', headers: { apikey: CLE_SERVEUR, Authorization: 'Bearer ' + CLE_SERVEUR, 'Content-Type': 'application/json' }, body: '{}' })
      .then(function (r) { if (!r.ok) throw new Error('serveur'); return r.json(); })
      .then(function (arrete) {
        if (arrete !== true && arrete !== false) return;
        ecrire(CLE_ESSAI_FINI, arrete ? '1' : null);
        appliquerEssai();
      }).catch(function () { /* pas d'internet : on garde le dernier état connu */ });
  }

  function prevenir() {
    for (var i = 0; i < ecouteurs.length; i++) {
      try { ecouteurs[i](Plus); } catch (_) {}
    }
  }

  function recalculer() {
    var cadeauValide = !!Plus.cadeau && (!Plus.cadeau.fin || jourActuel() <= Math.floor((Plus.cadeau.fin - JOUR_ZERO) / MS_JOUR));
    if (Plus.cadeau && !cadeauValide) { Plus.cadeau = null; Plus.voeux = null; ecrire(CLE_CODE, null); ecrire(CLE_VOEUX, null); }
    var siteActif = !pont && !!Plus.site.actif;
    Plus.actif = Plus.google.actif || siteActif || cadeauValide;
    Plus.source = Plus.google.actif ? 'google' : (siteActif ? 'site' : (cadeauValide ? 'cadeau' : null));
    Plus.finCadeau = cadeauValide ? Plus.cadeau.fin : null;
    prevenir();
  }

  // ─── Achat sur le site (Stripe) ───────────────────────────────────────────
  function lireSite() { try { var s = JSON.parse(lire(CLE_SITE) || 'null'); return s && /^(mois|an|vie)$/.test(s.offre) ? s : null; } catch (_) { return null; } }
  // La réponse du serveur : { offre, fin, essai, arret, gerer } quand Plus est ouvert par un achat, sinon null.
  function appliquerSite(plus) {
    if (plus && typeof plus === 'object' && /^(mois|an|vie)$/.test(plus.offre)) {
      Plus.site.actif = true; Plus.site.offre = plus.offre; Plus.site.fin = plus.fin || null; Plus.site.gerer = !!plus.gerer;
      ecrire(CLE_SITE, JSON.stringify({ offre: plus.offre, fin: plus.fin || null, gerer: !!plus.gerer }));
    } else {
      Plus.site.actif = false; Plus.site.offre = null; Plus.site.fin = null; Plus.site.gerer = false;
      ecrire(CLE_SITE, null);
    }
    ecrire(CLE_SITE_VU, String(Date.now()));
    recalculer();
  }
  // Une question au serveur du site. Texte simple (pas de question préalable du navigateur), 20 s au plus.
  function serveurSite(action, corps) {
    if (!window.fetch) return Promise.reject(new Error('reseau'));
    var ctrl = window.AbortController ? new AbortController() : null;
    var minuteur = setTimeout(function () { if (ctrl) ctrl.abort(); }, 20000);
    return fetch(PAIEMENT + action, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(corps),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      clearTimeout(minuteur);
      return r.json().then(function (d) {
        if (r.status >= 500 || r.status === 429) throw new Error('serveur ' + r.status);
        return { code: r.status, d: d || {} };
      });
    }, function (e) { clearTimeout(minuteur); throw e; });
  }
  // De temps en temps : l'achat vaut-il toujours ? (renouvelé, arrêté, remboursé). Seulement si l'on a
  // acheté ici, ou ouvert une page de paiement. force : tout de suite. Renvoie l'état reçu (undefined : pas de réponse).
  function verifierSite(force) {
    if (pont) return Promise.resolve(undefined);
    var connu = lireSite();
    var commande = Number(lire(CLE_COMMANDE) || 0);
    if (commande && Date.now() - commande > 2 * MS_JOUR) { ecrire(CLE_COMMANDE, null); commande = 0; }
    if (!force && !connu && !commande) return Promise.resolve(undefined);
    var vu = Number(lire(CLE_SITE_VU) || 0);
    var finPassee = connu && connu.fin && Date.parse(connu.fin) < Date.now();
    var delai = commande ? 15000 : finPassee ? 60000 : VERIFIER_TOUS_LES;
    if (!force && vu && Date.now() - vu < delai) return Promise.resolve(undefined);
    return serveurSite('statut', { appareil: appareil() }).then(function (r) {
      if (r.code !== 200) return undefined;
      if (r.d.plus) ecrire(CLE_COMMANDE, null);
      appliquerSite(r.d.plus || null);
      return r.d.plus || null;
    }, function () { return undefined; /* pas d'internet : on garde le dernier état connu */ });
  }
  // De retour de la page de paiement : le serveur demande à Stripe si c'est payé (quelques essais).
  function attendrePaiement(session, essai) {
    Plus.site.attente = 'paiement'; prevenir();
    serveurSite('retour', { session: session, appareil: appareil() }).then(function (r) {
      var d = r.d;
      if (r.code === 200 && d.etat === 'ok' && d.pourMoi && d.plus) {
        ecrire(CLE_COMMANDE, null); Plus.site.attente = false; Plus.site.message = null; appliquerSite(d.plus); return;
      }
      if (r.code === 200 && d.etat === 'ok') {
        // payé depuis une autre mémoire (Safari au lieu de l'icône, par exemple)
        Plus.site.attente = false;
        Plus.site.message = 'Ton paiement est bien reçu, merci ! Ouvre Mon Oxygène depuis son icône : Plus s’y ouvre tout seul.';
        prevenir(); return;
      }
      if (r.code === 200 && d.etat === 'attente' && essai < 10) { setTimeout(function () { attendrePaiement(session, essai + 1); }, 3000); return; }
      throw new Error('attente');
    }).catch(function () {
      if (essai < 3) { setTimeout(function () { attendrePaiement(session, essai + 1); }, 3000); return; }
      Plus.site.attente = false;
      Plus.site.message = 'Ton paiement est en cours de vérification : Plus s’ouvrira tout seul dans quelques instants.';
      prevenir();
    });
  }
  // Au démarrage : de retour de Stripe (paiement, page quittée, ou « Gérer mon abonnement ») ?
  function retourDeStripe() {
    var q = location.search;
    if (/[?&]essai-paiement=non\b/.test(q)) ecrire(CLE_ESSAI_PAIEMENT, null);
    else if (/[?&]essai-paiement\b/.test(q)) ecrire(CLE_ESSAI_PAIEMENT, '1');
    var m = /[?&]plus=(merci|annule|gestion)\b/.exec(q);
    if (!m) return;
    var session = (/[?&]session=(cs_(?:test|live)_[A-Za-z0-9]+)/.exec(q) || [])[1];
    // l'adresse redevient celle de l'appli (dans un onglet du navigateur, on garde ?appli)
    var installee = window.navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
    try { history.replaceState(null, '', location.pathname + (!installee && /[?&]appli\b/.test(q) ? '?appli' : '')); } catch (_) {}
    Plus.site.retour = m[1];   // app.js rouvre la fenêtre Plus
    if (m[1] === 'annule') ecrire(CLE_COMMANDE, null);   // page quittée sans payer
    if (m[1] === 'merci' && session) attendrePaiement(session, 0);
    else verifierSite(true);
  }
  // Le code de secours (PLUS-XXXX-XXXX, reçu par e-mail) : rouvre Plus sur ce nouvel appareil.
  function activerSecours(code) {
    return serveurSite('secours', { code: code, appareil: appareil() }).then(function (r) {
      var e = r.d.etat;
      if (r.code === 200 && e === 'ok' && r.d.plus) {
        Plus.site.message = null; appliquerSite(r.d.plus);
        return { ok: true, message: 'Mon Oxygène Plus est ouvert sur cet appareil. Belle respiration !' };
      }
      if (e === 'complet') return { ok: false, message: 'Ce code est déjà utilisé sur 3 appareils. Si tu as changé de téléphone, écris à Yoann : il libérera la place.' };
      if (e === 'fini') return { ok: false, message: 'L’abonnement lié à ce code est terminé.' };
      return { ok: false, message: 'Ce code n’est pas reconnu. Vérifie qu’il est copié en entier.' };
    }, function () {
      return { ok: false, message: 'Pour utiliser ton code de secours, connecte-toi à internet.' };
    });
  }

  // Appelé par l'appli Android avec l'état des achats et des offres Google Play.
  window.MonOxygenePlusAndroid = function (donnees) {
    var d = typeof donnees === 'string' ? JSON.parse(donnees) : donnees;
    Plus.google = {
      pret: !!d.pret,
      // Google Play injoignable : on garde le dernier état connu plutôt que de couper l'accès.
      actif: d.pret ? !!d.actif : Plus.google.actif,
      aVie: !!d.aVie,
      enAttente: !!d.enAttente,
      offres: Array.isArray(d.offres) ? d.offres : [],
      erreur: d.erreur || null
    };
    if (d.pret) ecrire(CLE_INDICE, d.actif ? '1' : '0');
    recalculer();
  };

  Plus.surChangement = function (fonction) { ecouteurs.push(fonction); };

  Plus.activerCode = function (texte) {
    var compact = String(texte || '').replace(/\s+/g, '').toUpperCase();
    if (!pont && compact === 'ESSAI-PAIEMENT') {
      // appareil d'essai : les offres Stripe (mode essai, fausses cartes) s'affichent, ou plus
      var oui = lire(CLE_ESSAI_PAIEMENT) !== '1';
      ecrire(CLE_ESSAI_PAIEMENT, oui ? '1' : null);
      Plus.site.ouvert = VENTE_OUVERTE || oui;
      prevenir();
      return Promise.resolve({ ok: true, message: oui ? 'Essai du paiement : les offres s’affichent (cartes de test seulement).' : 'Essai du paiement arrêté.' });
    }
    if (!pont && /^PLUS-?[A-Z0-9]{4}-?[A-Z0-9]{4}$/.test(compact)) return activerSecours(compact);
    return examiner(texte).then(function (resultat) {
      if (!resultat.ok) return resultat;
      return demanderServeur(resultat.code, true).then(function (r) {
        var e = r.etat;
        if (e === 'ok') {
          Plus.cadeau = { fin: resultat.fin }; Plus.messageCadeau = null;
          ecrire(CLE_CODE, resultat.code); ecrire(CLE_VERIFIE, String(Date.now()));
          // un nouveau code : le message de son occasion (ou aucun) remplace celui d'avant
          Plus.voeux = null; ecrire(CLE_VOEUX, null); retenirVoeux(r.voeux);
          recalculer();
          return resultat;
        }
        if (e === 'complet') return { ok: false, message: 'Ce code est déjà utilisé sur tous les appareils prévus. Si tu as changé de téléphone, écris à Yoann : il libérera la place.' };
        return { ok: false, message: 'Ce code n’est plus valable. Si c’est une erreur, écris à Yoann.' };
      }, function () {
        return { ok: false, message: 'Pour activer ton code, connecte-toi à internet (une seule fois). Ensuite, Mon Oxygène marche aussi sans internet.' };
      });
    });
  };

  Plus.acheter = function (offre) { if (pont) pont.acheter(offre.produit, offre.plan || ''); };
  Plus.restaurer = function () { if (pont) pont.restaurer(); };
  Plus.gerer = function () { if (pont) pont.gerer(); };
  Plus.dateLisible = dateLisible;

  // Sur le site : la page de paiement sécurisée de Stripe, pour cette offre et cet appareil.
  Plus.acheterSite = function (offre) {
    if (pont || Plus.site.attente || !/^(mois|an|vie)$/.test(offre)) return;
    Plus.site.attente = offre; Plus.site.message = null; prevenir();
    serveurSite('commande', { offre: offre, appareil: appareil() }).then(function (r) {
      if (r.code === 200 && r.d.deja) { Plus.site.attente = false; appliquerSite(r.d.plus); return; }
      if (r.code === 200 && /^https:\/\/checkout\.stripe\.com\//.test(String(r.d.adresse || ''))) {
        ecrire(CLE_COMMANDE, String(Date.now()));
        window.location.href = r.d.adresse;
        return;
      }
      throw new Error('reponse');
    }).catch(function () {
      Plus.site.attente = false;
      Plus.site.message = 'La page de paiement n’a pas pu s’ouvrir. Vérifie ta connexion à internet, puis réessaie.';
      prevenir();
    });
  };
  // « Gérer mon abonnement » : la page Stripe de la personne (arrêter, changer de carte, factures).
  Plus.gererSite = function () {
    if (pont || Plus.site.attente) return;
    Plus.site.attente = 'gerer'; Plus.site.message = null; prevenir();
    serveurSite('gerer', { appareil: appareil() }).then(function (r) {
      if (r.code === 200 && /^https:\/\/billing\.stripe\.com\//.test(String(r.d.adresse || ''))) { window.location.href = r.d.adresse; return; }
      throw new Error('reponse');
    }).catch(function () {
      Plus.site.attente = false;
      Plus.site.message = 'La page de ton abonnement n’a pas pu s’ouvrir. Vérifie ta connexion à internet, puis réessaie.';
      prevenir();
    });
  };
  // « Restaurer mes achats » : redemande au serveur ce qui a été acheté avec cet appareil.
  Plus.restaurerSite = function () {
    if (pont || Plus.site.attente) return;
    Plus.site.attente = 'restaurer'; Plus.site.message = null; prevenir();
    verifierSite(true).then(function (plus) {
      Plus.site.attente = false;
      if (!Plus.site.actif) {
        Plus.site.message = plus === undefined
          ? 'Pas de réponse : vérifie ta connexion à internet, puis réessaie.'
          : 'Aucun achat sur cet appareil. Tu as payé sur un autre ? Tape ci-dessus le code de secours reçu par e-mail.';
      }
      prevenir();
    });
  };
  Plus.oublierMessageSite = function () { Plus.site.message = null; };

  // Démarrage : code cadeau déjà enregistré, puis état des achats Google.
  if (pont && lire(CLE_INDICE) === '1') Plus.google.actif = true;
  // Sur le site : le dernier état connu de l'achat (marche sans internet), le retour de Stripe, les offres.
  if (!pont) {
    retourDeStripe();
    var connu = lireSite();
    if (connu) { Plus.site.actif = true; Plus.site.offre = connu.offre; Plus.site.fin = connu.fin; Plus.site.gerer = connu.gerer; }
    Plus.site.ouvert = VENTE_OUVERTE || lire(CLE_ESSAI_PAIEMENT) === '1';
  }
  recalculer();
  var codeEnregistre = lire(CLE_CODE);
  if (codeEnregistre) {
    Plus.voeux = lire(CLE_VOEUX) || null;
    examiner(codeEnregistre).then(function (resultat) {
      Plus.cadeau = resultat.ok ? { fin: resultat.fin } : null;
      if (!resultat.ok) { ecrire(CLE_CODE, null); Plus.voeux = null; ecrire(CLE_VOEUX, null); }
      recalculer();
      verifierEnLigne();
    });
  }
  window.addEventListener('online', verifierEnLigne);
  window.addEventListener('online', verifierEssai);
  appliquerEssai();
  verifierEssai();
  if (pont) {
    try { pont.demarrer(); } catch (_) {}
  } else {
    if (!Plus.site.retour) verifierSite(false);
    window.addEventListener('online', function () { verifierSite(false); });
    // revenu en arrière depuis la page de Stripe (page gardée en mémoire par le navigateur)
    window.addEventListener('pageshow', function (e) {
      if (e.persisted && Plus.site.attente) { Plus.site.attente = false; prevenir(); verifierSite(true); }
    });
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') { recalculer(); verifierEnLigne(); verifierEssai(); verifierSite(false); }
  });

  window.MonOxygenePlus = Plus;
})();
