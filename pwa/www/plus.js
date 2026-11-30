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

  var pont = window.MonOxygeneAchats || null;
  var ecouteurs = [];

  var Plus = {
    android: !!pont,
    actif: false,
    source: null,        // 'google' ou 'cadeau'
    finCadeau: null,     // date de fin d'un code cadeau ; null pour un code à vie
    messageCadeau: null, // pourquoi un code cadeau s'est refermé sur cet appareil
    google: { pret: false, actif: false, aVie: false, enAttente: false, offres: [], erreur: null },
    cadeau: null,        // { fin: Date | null }
    voeux: null          // le message de l'occasion du cadeau (texte), ou null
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
    Plus.actif = Plus.google.actif || cadeauValide;
    Plus.source = Plus.google.actif ? 'google' : (cadeauValide ? 'cadeau' : null);
    Plus.finCadeau = cadeauValide ? Plus.cadeau.fin : null;
    prevenir();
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

  // Démarrage : code cadeau déjà enregistré, puis état des achats Google.
  if (pont && lire(CLE_INDICE) === '1') Plus.google.actif = true;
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
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') { recalculer(); verifierEnLigne(); verifierEssai(); }
  });

  window.MonOxygenePlus = Plus;
})();
