// Mon Oxygène : les écrans (accueil web, introduction, réglages, séance) et la fenêtre Mon Oxygène Plus.
(function () {
  'use strict';

  var R = window.Respiration;
  var LigneVague = window.LigneVague;
  var Baton = window.BatonDePluie;
  var Plus = window.MonOxygenePlus;
  var app = document.getElementById('app');
  var toast = document.getElementById('toast');

  var DIAPOS = [
    {
      surtitre: 'Respirer en conscience',
      titre: 'Mon Oxygène',
      corps:
        '<p><strong>Respirer est la seule fonction du corps à la fois automatique et que l’on peut contrôler.<br>Lorsqu’on y met de la conscience et du sens, chaque souffle devient un retour à soi.</strong></p>' +
        '<p>Mon Oxygène est une application de respiration guidée pensée comme un espace intérieur.</p>' +
        '<p>Un moment pour accueillir ce qui est là, et laisser un peu plus de place à ce que l’on ressent.</p>' +
        '<p>Nous ne contrôlons pas ce qui nous entoure.</p>' +
        '<p>Mais nous pouvons contrôler deux choses :<br>nos actions… et nos réactions.</p>' +
        '<p class="citation"><strong>On ne respire pas pour changer le monde,</strong><br><strong>mais pour retrouver un peu plus de liberté dans la manière d’y répondre.</strong></p>'
    },
    {
      surtitre: 'Créer un espace intérieur',
      titre: 'La respiration crée un espace de retour à soi',
      corps:
        '<p>Respirer, ce n’est pas chercher à effacer ce que l’on ressent.</p>' +
        '<p>C’est une façon de revenir doucement à soi, de prendre un peu de recul, et de laisser les choses se poser.</p>' +
        '<p>Cela permet de reconnaître ce que l’on vit, sans se juger, et de lui redonner sa juste place.</p>' +
        '<p><strong>Dans les moments d’inconfort, la respiration devient un chemin simple pour se recentrer et retrouver un peu de sécurité intérieure.</strong></p>' +
        '<p>Et pour y parvenir, il est important d’engager le ventre quand on respire. C’est ici que se situe le cerveau émotionnel, l’endroit où se logent tous les inconforts. Respirer par le ventre permet de les nettoyer.</p>' +
        '<p class="citation-fin"><em>Le temps d’inspiration ou d’expiration joue également un rôle important.</em></p>'
    },
    {
      surtitre: 'Laisser le souffle circuler',
      titre: 'À l’inspiration',
      corps:
        '<div class="carte carte-souffle"><img class="souffle-grand" src="./assets/souffle-inspiration.png" alt=""><div><p>Inspire doucement par le nez.<br>Laisse le ventre se gonfler naturellement.</p></div></div>' +
        '<p class="citation"><strong>L’inspiration active le corps : <u>elle apporte de l’énergie</u>.</strong><br>Un temps d’inspiration plus long que celui de l’expiration permet de retrouver du dynamisme.</p>' +
        '<p>Si cela t’aide, tu peux imaginer que tu inspires une <strong>lumière douce</strong>, qui vient apporter un peu d’espace, de chaleur ou de calme à l’intérieur de toi.</p>'
    },
    {
      surtitre: 'Laisser le souffle circuler',
      titre: 'À l’expiration',
      corps:
        '<div class="carte carte-souffle"><img class="souffle-grand" src="./assets/souffle-expiration.png" alt=""><div><p>Expire doucement par la bouche.<br>Le ventre redescend sans effort.</p></div></div>' +
        '<p class="citation"><strong>L’expiration apaise le corps : <u>elle ramène le calme</u>.</strong><br>Un temps d’expiration plus long que celui de l’inspiration permet de retrouver de l’apaisement.</p>' +
        '<p>Si cela t’aide, tu peux imaginer que tu expires un <strong>petit nuage sombre</strong>, qui emporte avec lui ce qui te pèse, sans chercher à faire disparaître ce que tu ressens.</p>'
    },
    {
      surtitre: 'Écouter son besoin du moment',
      titre: 'Choisir son juste rythme',
      corps:
        '<div class="trois-cartes">' +
          '<div class="carte"><img class="carte-dessin" src="./assets/presets/ralentir.png" alt=""><h3>Ralentir</h3><span class="mots"><span class="ligne-r">Inspire <em>4 s</em> · Expire <em>6 s</em><span class="court">(4 / 6)</span></span></span><p>Pour retrouver le calme.</p></div>' +
          '<div class="carte"><img class="carte-dessin" src="./assets/presets/equilibre.png" alt=""><h3>Équilibre</h3><span class="mots"><span class="ligne-r">Inspire <em>5 s</em> · Expire <em>5 s</em><span class="court">(5 / 5)</span></span></span><p>Pour retrouver de l’équilibre.</p></div>' +
          '<div class="carte"><img class="carte-dessin" src="./assets/presets/dynamiser.png" alt=""><h3>Dynamiser</h3><span class="mots"><span class="ligne-r">Inspire <em>6 s</em> · Expire <em>4 s</em><span class="court">(6 / 4)</span></span></span><p>Pour retrouver de l’énergie.</p></div>' +
        '</div>' +
        '<p>Commence par écouter ton besoin du moment : t’apaiser, retrouver ton équilibre ou te dynamiser. Puis adapte la durée de ton inspiration et de ton expiration en fonction de cela, en respectant tes capacités.</p>' +
        '<p>L’idéal est de faire la respiration <strong>Équilibre</strong> <u>3 fois par jour</u>, et les autres en fonction des ressentis et des besoins.</p>' +
        '<p><strong>Il n’existe pas de bon rythme universel.</strong><br><strong>Il y a seulement celui dans lequel ta respiration reste fluide et confortable.</strong></p>' +
        '<p>Prends le temps d’expérimenter pour trouver ton rythme le plus juste.</p>'
    },
    {
      surtitre: 'D’un outil vers une ressource',
      titre: 'Avec le temps',
      corps:
        '<p>Au fil des séances, ta respiration t’apporte bien plus qu’un simple moment de détente.</p>' +
        '<p>Peu à peu, tu apprends à mieux te connaître, à sentir plus tôt ce qui se passe en toi, et à t’offrir un espace avant d’agir ou de réagir.</p>' +
        '<p>Ton souffle devient alors un repère naturel : un refuge intérieur que tu sauras retrouver sans effort.</p>' +
        '<p>Une manière de <strong>prendre soin de ton Être</strong> : revenir à toi avec douceur, t’écouter, et accueillir ce qui est là.</p>' +
        '<p><strong>La respiration ne change pas forcément ce qui se passe autour de toi. Mais elle peut changer ta manière de vivre et de percevoir les événements du quotidien.</strong></p>' +
        '<p class="citation citation-fin">Ici, tu n’as rien à réussir, rien à forcer. Laisse simplement faire, de la manière la plus juste et la plus confortable pour toi, en faisant confiance à tes ressentis.</p>'
    }
  ];

  var PRESELECTIONS = [
    { id: 'ralentir', nom: 'Ralentir', rythme: '4 / 6', icone: 'ralentir', mode: 'simple', inspire: 4, expire: 6 },
    { id: 'calme', nom: 'Retrouver le calme', rythme: '4 / 6 → 5 / 5', icone: 'retrouver-calme', mode: 'calme' },
    { id: 'equilibre', nom: 'Équilibre', rythme: '5 / 5', icone: 'equilibre', mode: 'simple', inspire: 5, expire: 5 },
    { id: 'dynamisme', nom: 'Retrouver du dynamisme', rythme: '6 / 4 → 5 / 5', icone: 'retrouver-dynamisme', mode: 'dynamisme' },
    { id: 'dynamiser', nom: 'Dynamiser', rythme: '6 / 4', icone: 'dynamiser', mode: 'simple', inspire: 6, expire: 4 }
  ];

  var AVANTAGES = [
    'La durée de ta séance, de 1 à 20 minutes',
    'Ton rythme, de 2 à 8 secondes pour inspirer et pour expirer',
    'Commencer par l’expiration',
    'Les préréglages Ralentir et Dynamiser',
    'Les enchaînements Retrouver le calme et Retrouver du dynamisme',
    'Tes propres étapes avec Personnaliser',
    'Le bâton de pluie qui accompagne ton souffle'
  ];

  var CONFIDENTIALITE = 'https://prendresoindesonhetre-rgb.github.io/Mon-oxyg-ne/confidentialite.html';
  var CONDITIONS = 'https://prendresoindesonhetre-rgb.github.io/Mon-oxyg-ne/conditions.html';
  // « Signaler un problème » (Yoann, 28 nov. 2026) : le message part vers son petit programme Google
  // (Mon-Oxygene/signalements), qui le lui envoie par e-mail depuis son Gmail. Tant que l'adresse n'est pas
  // renseignée, le lien n'apparaît pas. VERSION_APPLI : à changer avec le cache de sw.js.
  var URL_SIGNALEMENT = 'https://script.google.com/macros/s/AKfycbzWikXETAbdghXnKcFbgkkYyhYKgqE4ss1i5uKaziPdfi3yqLpPguhBcOZcLG8xMZJn/exec';
  var JETON_SIGNALEMENT = 'mon-oxygene-signalement-2026';
  var VERSION_APPLI = 'v134-diagnostic-3';
  // Les dernières erreurs techniques de l'appli, jointes à un signalement (jamais envoyées autrement).
  var erreursRecentes = (function () { try { return JSON.parse(localStorage.getItem('mon-oxygene-erreurs') || '[]').slice(-5); } catch (_) { return []; } })();
  function noterErreur(texte) {
    erreursRecentes.push(new Date().toLocaleString('fr-FR') + ' — ' + String(texte).slice(0, 300));
    erreursRecentes = erreursRecentes.slice(-5);
    try { localStorage.setItem('mon-oxygene-erreurs', JSON.stringify(erreursRecentes)); } catch (_) {}
  }
  window.addEventListener('error', function (e) { noterErreur((e.message || 'erreur') + (e.filename ? ' (' + String(e.filename).split('/').pop() + ':' + e.lineno + ')' : '')); });
  window.addEventListener('unhandledrejection', function (e) { noterErreur('promesse : ' + ((e.reason && e.reason.message) || e.reason)); });
  // De combien le lotus est posé au-dessus de la ligne (en % de sa hauteur) : au départ (posé dans le creux),
  // puis pendant la séance (sa place la plus basse) — choix de Yoann le 18 nov. 2026.
  // Pendant « Installe-toi », on le voit posé LOTUS_ATTENTE secondes, puis il descend en LOTUS_DESCENTE secondes ;
  // le 3·2·1 démarre dès qu'il est arrivé, sans temps d'arrêt.
  var LOTUS_POSE = 30;
  var LOTUS_REPOS = 9;
  var LOTUS_ATTENTE = 0.6;
  var LOTUS_DESCENTE = 3;
  var LOTUS_AVANCE = 0;
  // Avant la séance : le temps de s'installer (celui de la descente du lotus), puis un décompte doux 3, 2, 1.
  var INSTALLATION = LOTUS_ATTENTE + LOTUS_DESCENTE;
  var DECOMPTE = 3;
  var PREPARATION = INSTALLATION + DECOMPTE;

  // Séance offerte : la cohérence cardiaque de base.
  var GRATUIT = { mode: 'simple', durationMin: 5, inhaleSec: 5, exhaleSec: 5, startWithInhale: true, etapes: [] };

  var ICONES = {
    cadenas: '<svg class="cadenas" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><rect x="5.5" y="10.5" width="13" height="10" rx="2.6"/></svg>',
    etoile: '<svg class="etoile" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 4.6 2.9 6.9 7.5 7.5-4.6.6-6.9 2.9-7.5 7.5-.6-4.6-2.9-6.9-7.5-7.5 4.6-.6 6.9-2.9 7.5-7.5Z"/><path d="M19 15.5c.25 1.9 1.1 2.75 3 3-1.9.25-2.75 1.1-3 3-.25-1.9-1.1-2.75-3-3 1.9-.25 2.75-1.1 3-3Z"/></svg>',
    coche: '<svg class="coche" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>',
    personnaliser: '<svg class="icone-perso" viewBox="0 0 32 32" aria-hidden="true"><path d="M9 7c6 1 10 5 10 11-5 1-10-2-12-6-1-2-1-4-1-5h3Z"/><path d="M11 9c3 3 5 6 6 10"/><path d="M20 9h8M22 16h6M19 23h9"/><circle cx="23" cy="9" r="1.7"/><circle cx="25" cy="16" r="1.7"/><circle cx="22" cy="23" r="1.7"/></svg>',
    pause: '<rect x="8" y="5" width="8" height="30" rx="3"></rect><rect x="24" y="5" width="8" height="30" rx="3"></rect>',
    lecture: '<path d="M11 6 L32 20 L11 34 Z"></path>'
  };

  // La petite onde du temps (6 ondulations très douces, repère 1000 × 20).
  var CHEMIN_ONDE = (function () {
    var d = '';
    for (var x = 0; x <= 1000; x += 10) d += (x ? ' L' : 'M') + x + ' ' + (10 + 3.2 * Math.sin(x / 1000 * Math.PI * 12)).toFixed(2);
    return d;
  })();

  // « Mon Oxygène » : son écriture (image), en haut à gauche de chaque écran.
  var LOGO = '<img class="marque" src="./assets/logo.png" alt="Mon Oxygène" draggable="false">';

  var dansAppli = !!(window.MonOxygeneEcran || window.MonOxygeneAchats) ||
    window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  var estIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  var introVue = false;
  try { introVue = !!localStorage.getItem('mon-oxygene-intro-seen'); } catch (_) {}

  var etat = {
    ecran: dansAppli ? (introVue ? 'reglages' : 'intro') : 'accueil',
    diapo: 0,
    reglages: {
      mode: 'simple', durationMin: 5, inhaleSec: 5, exhaleSec: 5, startWithInhale: true,
      etapes: lireEtapes() || [{ durationMin: 2.5, inhaleSec: 4, exhaleSec: 6 }, { durationMin: 2.5, inhaleSec: 5, exhaleSec: 5 }]
    },
    seance: null,
    relecture: false,
    plusOuvert: false,
    quiOuvert: false,
    signalementOuvert: false,
    signalement: { texte: '', contact: '', statut: null },
    etapesOuvert: false,
    codeSaisi: '',
    messageCode: null,
    installation: null,
    verrouEcran: null
  };

  // Personnaliser : l'enchaînement est gardé sur le téléphone, on le retrouve tel qu'on l'a laissé,
  // même après avoir fermé l'appli (Yoann, 28 nov. 2026). Les préréglages, eux, restent tels quels.
  function lireEtapes() {
    try {
      var e = JSON.parse(localStorage.getItem('mon-oxygene-etapes') || 'null');
      if (!Array.isArray(e) || e.length < 2 || e.length > 50) return null;
      var valide = e.every(function (x) {
        return x && Number(x.inhaleSec) >= 2 && Number(x.inhaleSec) <= 8 && Number(x.exhaleSec) >= 2 && Number(x.exhaleSec) <= 8 &&
          Number(x.durationMin) > 0 && Number(x.durationMin) <= 20;
      });
      return valide ? e.map(function (x) { return caleSurCycles({ durationMin: Number(x.durationMin), inhaleSec: Number(x.inhaleSec), exhaleSec: Number(x.exhaleSec) }); }) : null;
    } catch (_) { return null; }
  }
  function enregistrerEtapes() {
    try { localStorage.setItem('mon-oxygene-etapes', JSON.stringify(etat.reglages.etapes)); } catch (_) {}
  }

  function reglagesEnCours() { return Plus.actif ? etat.reglages : GRATUIT; }

  // ---------- Petits morceaux d'interface ----------

  function compteur(cle, valeur, texte, min, max, verrouille) {
    if (verrouille) {
      return '<button class="compteur verrouille" data-action="plus-requis" aria-label="' + texte + ', disponible avec Mon Oxygène Plus">' +
        ICONES.cadenas + '<span class="compteur-valeur">' + texte + '</span></button>';
    }
    return '<div class="compteur">' +
      '<button data-action="pas" data-cle="' + cle + '" data-sens="-1" aria-label="Diminuer"' + (valeur <= min ? ' disabled' : '') + '>−</button>' +
      '<span class="compteur-valeur">' + texte + '</span>' +
      '<button data-action="pas" data-cle="' + cle + '" data-sens="1" aria-label="Augmenter"' + (valeur >= max ? ' disabled' : '') + '>+</button>' +
    '</div>';
  }

  // Une petite icône devant chaque ligne de réglage (choix de Yoann, 26 nov. 2026) :
  // les souffles dessinés de l'introduction pour l'inspiration et l'expiration, des traits fins pour le reste.
  var ICONES_LIGNES = {
    'Durée de la séance': '<svg viewBox="0 0 24 24"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4.2l2.8 1.8M9.5 3.5h5"/></svg>',
    'Inspiration': '<img class="souffle" src="./assets/souffle-inspiration-fleche.png" alt="">',
    'Expiration': '<img class="souffle" src="./assets/souffle-expiration-fleche.png" alt="">',
    'Rythme': '<svg viewBox="0 0 24 24"><path d="M2.5 12c2.2-4.5 4.3-4.5 6.4 0s4.3 4.5 6.4 0 4.3-4.5 6.2 0"/></svg>',
    'Commencer par': '<svg viewBox="0 0 24 24"><path d="M6.5 21V4M6.5 5h10.5l-2.4 3.7L17 12.4H6.5"/></svg>',
    'Bâton de pluie': '<svg viewBox="0 0 24 24"><path d="M8.5 4.5C6.3 7.7 5.2 9.6 5.2 11.1a3.3 3.3 0 0 0 6.6 0c0-1.5-1.1-3.4-3.3-6.6Z"/><path d="M16.5 10.5c-1.6 2.3-2.4 3.7-2.4 4.8a2.4 2.4 0 0 0 4.8 0c0-1.1-.8-2.5-2.4-4.8Z"/></svg>'
  };
  function ligne(nom, contenu, classe) {
    var icone = ICONES_LIGNES[nom] ? '<span class="ligne-icone" aria-hidden="true">' + ICONES_LIGNES[nom] + '</span>' : '';
    return '<div class="ligne' + (classe ? ' ' + classe : '') + '"><span class="ligne-nom">' + icone + '<span>' + nom + '&nbsp;:</span></span>' + contenu + '</div>';
  }

  function minicompteur(index, cle, valeur, texte, min, max) {
    return '<div class="mini"><button data-action="etape-pas" data-index="' + index + '" data-cle="' + cle + '" data-sens="-1" aria-label="Diminuer"' + (valeur <= min ? ' disabled' : '') + '>−</button>' +
      '<b>' + texte + '</b>' +
      '<button data-action="etape-pas" data-index="' + index + '" data-cle="' + cle + '" data-sens="1" aria-label="Augmenter"' + (valeur >= max ? ' disabled' : '') + '>+</button></div>';
  }

  // En-tête des étapes (cadre et grande fenêtre) : Durée, Inspire, Expire avec les mêmes icônes que les lignes
  // de « Créer ma respiration » (Yoann, 30 nov. 2026)
  // premier : ce qui va dans la première case (le titre « Mon enchaînement » dans le cadre, rien dans la grande fenêtre)
  function enteteEtapes(classe, premier, avecCroix) {
    var ic = function (nom, sorte) { return '<span class="ligne-icone entete-icone entete-icone-' + sorte + '" aria-hidden="true">' + ICONES_LIGNES[nom] + '</span>'; };
    return '<div class="' + classe + '">' + (premier || '<span></span>') +
      '<span class="col-entete">' + ic('Durée de la séance', 'duree') + '<i>Durée</i></span><span class="col-entete">' + ic('Inspiration', 'inspire') + '<i>Inspire</i></span><span class="col-entete">' + ic('Expiration', 'expire') + '<i>Expire</i></span>' +
      (avecCroix ? '<span></span>' : '') + '</div>';
  }
  // La durée totale en bas, comme le résultat d'une addition : sous la colonne Durée, avec un trait au-dessus (Yoann, 30 nov. 2026)
  function totalEtapes(classe, etapes, avecCroix) {
    return '<div class="' + classe + ' etape-total"><strong>Durée totale&nbsp;:</strong>' +
      '<span class="total-valeur"><b>' + R.formaterDuree(dureeTotaleEtapes(etapes)) + '</b></span><span></span><span></span>' +
      (avecCroix ? '<span></span>' : '') + '</div>';
  }

  function dureeTotaleEtapes(etapes) {
    var total = 0;
    for (var i = 0; i < etapes.length; i++) total += Math.round(Number(etapes[i].durationMin || 0) * 60);
    return total;
  }

  function lignesRespiration(r, verrouille) {
    if (r.mode === 'perso') {
      // 30 nov. 2026 (Yoann) : dans le cadre, le tableau des étapes comme avant (Durée, Inspire, Expire),
      // à lire seulement, sans les − / + ; « Modifier mon enchaînement » ouvre la grande fenêtre (fenetreEtapes).
      // Beaucoup d'étapes : elles défilent dans leur cadre, comme avant.
      var lignes = '';
      for (var i = 0; i < r.etapes.length; i++) {
        var e = r.etapes[i];
        lignes += '<div class="etape etape-lue"><strong>Étape ' + (i + 1) + '</strong>' +
          '<span class="mini mini-lue"><b>' + R.formaterDuree(Math.round(e.durationMin * 60)) + '</b></span>' +
          '<span class="mini mini-lue"><b>' + R.formaterDuree(e.inhaleSec) + '</b></span>' +
          '<span class="mini mini-lue"><b>' + R.formaterDuree(e.exhaleSec) + '</b></span>' +
        '</div>';
      }
      // le titre sur la ligne des colonnes, la durée totale en bas sous la colonne Durée (30 nov. 2026)
      return '<div class="enchainement enchainement-lu">' +
        enteteEtapes('etape etapes-entete etape-lue', '<strong class="titre-enchainement" data-action="ouvrir-etapes" role="button" aria-label="Ouvrir Mon enchaînement en grand">Mon enchaînement&nbsp;:</strong>') +
        '<div class="etapes" data-action="ouvrir-etapes">' + lignes + '</div>' +
        totalEtapes('etape etape-lue', r.etapes) +
        '<button class="ajouter-etape modifier-etapes" data-action="ouvrir-etapes">Modifier mon enchaînement</button>' +
      '</div>';
    }
    var html = ligne('Durée de la séance', compteur('durationMin', r.durationMin, r.durationMin + ' min', 1, 20, verrouille));
    // Les enchaînements gardent les mêmes lignes Inspiration et Expiration que les autres préréglages :
    // l'écran ne bouge pas quand on passe de l'un à l'autre (Yoann, 28 nov. 2026).
    if (r.mode === 'calme' || r.mode === 'dynamisme') {
      var inspire = r.mode === 'calme' ? '4 s puis 5 s' : '6 s puis 5 s';
      var expire = r.mode === 'calme' ? '6 s puis 5 s' : '4 s puis 5 s';
      return html +
        ligne('Inspiration', '<span class="rythme-fixe">' + inspire + '</span>') +
        ligne('Expiration', '<span class="rythme-fixe">' + expire + '</span>');
    }
    return html +
      ligne('Inspiration', compteur('inhaleSec', r.inhaleSec, R.formaterDuree(r.inhaleSec), 2, 8, verrouille)) +
      ligne('Expiration', compteur('exhaleSec', r.exhaleSec, R.formaterDuree(r.exhaleSec), 2, 8, verrouille));
  }

  // Le texte d'un bouton prend toujours la place de sa version la plus large en gras (style.css, .texte-fixe) :
  // choisir un bouton, ou passer de « Activé » à « Sans son », ne décale rien à côté.
  function texteFixe(texte, a, b) {
    return '<span class="texte-fixe" data-a="' + (a || texte) + '" data-b="' + (b || texte) + '">' + texte + '</span>';
  }

  function ligneDebut(r, verrouille) {
    var inspire = r.startWithInhale;
    function pilule(valeur, texte, actif) {
      if (verrouille && !actif) return '<button class="pilule verrouillee" data-action="plus-requis">' + ICONES.cadenas + texteFixe(texte) + '</button>';
      return '<button class="pilule' + (actif ? ' active' : '') + '" data-action="debut" data-valeur="' + valeur + '" aria-pressed="' + actif + '">' + texteFixe(texte) + '</button>';
    }
    return ligne('Commencer par', '<div class="choix-debut">' + pilule('inspire', 'Inspire', inspire) + pilule('expire', 'Expire', !inspire) + '</div>');
  }

  function preselectionChoisie(r) {
    if (r.mode === 'calme' || r.mode === 'dynamisme' || r.mode === 'perso') return r.mode;
    for (var i = 0; i < PRESELECTIONS.length; i++) {
      var p = PRESELECTIONS[i];
      if (p.mode === 'simple' && p.inspire === r.inhaleSec && p.expire === r.exhaleSec) return p.id;
    }
    return null;
  }

  function tuiles(r, verrouille) {
    var choisie = preselectionChoisie(r);
    var html = '';
    function tuile(id, icone, nom, rythme, action) {
      var bloquee = verrouille && id !== 'equilibre';
      return '<button class="tuile' + (choisie === id ? ' choisie' : '') + (bloquee ? ' verrouillee' : '') + '" data-action="' + (bloquee ? 'plus-requis' : action) + '" data-id="' + id + '" aria-pressed="' + (choisie === id) + '">' +
        '<span class="tuile-icone">' + icone + '</span>' +
        '<span class="tuile-texte"><strong>' + nom + '</strong><span>' + rythme + '</span></span>' +
        (bloquee ? ICONES.cadenas : '') +
      '</button>';
    }
    for (var i = 0; i < PRESELECTIONS.length; i++) {
      var p = PRESELECTIONS[i];
      html += tuile(p.id, '<img src="./assets/presets/' + p.icone + '.png" alt="" draggable="false">', p.nom, p.rythme, 'preselection');
    }
    return '<div class="tuiles">' + html + '</div>';
  }

  // « Personnaliser » : un petit bouton à côté du titre des préréglages.
  function pastillePerso(r, verrouille) {
    var actif = r.mode === 'perso';
    return '<button class="pilule pastille-perso' + (actif ? ' active' : '') + (verrouille ? ' verrouillee' : '') + '" data-action="' + (verrouille ? 'plus-requis' : 'perso') + '" aria-pressed="' + actif + '">' +
      (verrouille ? ICONES.cadenas : ICONES.personnaliser) + texteFixe('Personnaliser') + '</button>';
  }

  function ligneBaton(verrouille) {
    if (verrouille) {
      return ligne('Bâton de pluie', '<button class="pilule verrouillee" data-action="plus-requis">' + ICONES.cadenas + 'Plus</button>', 'ligne-baton');
    }
    var pourcent = Math.round(Baton.volume * 100);
    return ligne('Bâton de pluie',
      '<div class="baton' + (Baton.actif ? '' : ' eteint') + '">' +
        '<button class="pilule' + (Baton.actif ? ' active' : '') + '" data-action="baton-basculer" aria-pressed="' + Baton.actif + '">' + texteFixe(Baton.actif ? 'Activé' : 'Sans son', 'Activé', 'Sans son') + '</button>' +
        '<input class="baton-volume" type="range" min="0" max="100" step="1" style="--rempli:' + pourcent + '%" value="' + pourcent + '" aria-label="Volume du bâton de pluie">' +
        '<span class="baton-pourcent">' + pourcent + '&nbsp;%</span>' +
      '</div>', 'ligne-baton');
  }

  function pastillePlus() {
    return '<button class="pastille-plus' + (Plus.actif ? ' active' : '') + '" data-action="ouvrir-plus">' +
      ICONES.etoile + (Plus.actif ? 'Plus' : 'Débloquer Plus') + '</button>';
  }

  // ---------- Écrans ----------

  function ecranAccueil() {
    var conseil = 'Tu peux aussi ouvrir Mon Oxygène directement dans ton navigateur.';
    if (estIOS) conseil = 'Sur iPhone : ouvre ce lien dans Safari, touche le bouton Partager, puis « Ajouter à l’écran d’accueil ».';
    else if (!etat.installation) conseil = 'Sur Android : ouvre le menu du navigateur puis choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ».';
    return '<section class="ecran fond-arbre">' + LOGO +
      '<div class="panneau panneau-accueil" data-ajuster>' +
        '<div class="surtitre">Prendre un temps pour soi</div>' +
        '<h1 class="grand-titre">Mon Oxygène</h1>' +
        '<p class="accueil-texte">Un espace de respiration guidée que tu peux installer simplement sur ton téléphone, puis retrouver comme une application.</p>' +
        '<div class="accueil-boutons">' +
          '<button class="bouton-principal" data-action="installer">Installer Mon Oxygène</button>' +
          '<button class="bouton-secondaire" data-action="ouvrir">Ouvrir l’application</button>' +
        '</div>' +
        '<p class="accueil-conseil">' + conseil + '</p>' +
      '</div></section>';
  }

  function ecranIntro() {
    var d = DIAPOS[etat.diapo];
    var derniere = etat.diapo === DIAPOS.length - 1;
    var points = '';
    for (var i = 0; i < DIAPOS.length; i++) {
      points += '<button class="point' + (i === etat.diapo ? ' actif' : '') + '" data-action="diapo" data-index="' + i + '" aria-label="Page ' + (i + 1) + '"></button>';
    }
    return '<section class="ecran fond-arbre">' + LOGO +
      '<div class="panneau panneau-intro" data-ajuster>' +
        (etat.relecture ? '<button class="fermer" data-action="fermer-intro" aria-label="Revenir à ma respiration">×</button>' : '') +
        '<div class="intro-texte">' +
          '<div class="surtitre">' + d.surtitre + '</div>' +
          '<h1 class="grand-titre">' + d.titre + '</h1>' +
          '<div class="intro-corps">' + d.corps + '</div>' +
        '</div>' +
        '<nav class="intro-nav">' +
          '<button class="bouton-nav" data-action="precedent"' + (etat.diapo === 0 ? ' disabled' : '') + '>Précédent</button>' +
          '<div class="points">' + points + '</div>' +
          '<button class="bouton-nav suivant" data-action="suivant">' + (derniere ? (etat.relecture ? 'Ma respiration' : 'Configurer') : 'Suivant') + '</button>' +
        '</nav>' +
      '</div></section>';
  }

  function ecranReglages() {
    var verrouille = !Plus.actif;
    var r = reglagesEnCours();
    return '<section class="ecran fond-arbre">' + LOGO +
      '<button class="relire" data-action="relire" data-index="0" aria-label="Comprendre le pouvoir de ma respiration" title="Comprendre le pouvoir de ma respiration">' +
        '<img src="./assets/lotus.png" alt="">' +
      '</button>' +
      '<div class="panneau panneau-reglages" data-ajuster>' +
        '<header class="reglages-tete"><h1 class="titre-reglages">Créer ma respiration</h1>' + pastillePlus() + '</header>' +
        '<div class="reglages-corps' + (r.mode === 'perso' ? ' mode-perso' : '') + '">' +
          '<section class="bloc zone-respiration" aria-label="Ma respiration">' +
            lignesRespiration(r, verrouille) +
          '</section>' +
          '<div class="bloc zone-debut">' + ligneDebut(r, verrouille) + '</div>' +
          '<section class="bloc zone-choix">' +
            '<div class="choix-tete"><h2 class="bloc-titre">Préréglages de respiration&nbsp;:</h2>' + pastillePerso(r, verrouille) + '</div>' +
            tuiles(r, verrouille) +
          '</section>' +
          '<section class="bloc zone-baton" aria-label="Bâton de pluie">' +
            ligneBaton(verrouille) +
          '</section>' +
        '</div>' +
        '<div class="reglages-pied">' +
          '<button class="bouton-commencer" data-action="commencer">Commencer ma séance</button>' +
        '</div>' +
      '</div></section>';
  }

  function ecranSeance() {
    var r = etat.seance.plan[0];
    var total = Math.ceil(R.dureePlan(etat.seance.plan));
    return '<section class="ecran fond-lac seance">' + LOGO +
      '<div class="seance-boutons">' +
        '<button class="rond" data-action="pause" aria-label="Pause"><svg id="iconePause" viewBox="0 0 40 40">' + ICONES.pause + '</svg></button>' +
        '<button class="rond" data-action="arreter" aria-label="Arrêter"><svg viewBox="0 0 40 40"><rect x="8" y="8" width="24" height="24" rx="4"></rect></svg></button>' +
      '</div>' +
      '<div class="phase">' +
        '<div class="phase-titre fondu" id="phaseTitre"></div>' +
        '<div class="phase-consigne fondu" id="phaseConsigne"></div>' +
        '<div class="phase-compte" id="phaseCompte"></div>' +
      '</div>' +
      // Sa ligne aquarelle, dessinée sur toute la largeur de l'écran, et le lotus qui la suit
      '<div class="scene-vague" id="sceneVague"' + (etat.seance.commencee ? '' : ' style="opacity:0"') + '>' +
        '<canvas class="toile-vague" id="toileVague" aria-hidden="true"></canvas>' +
        '<img src="./assets/lotus.png" class="lotus" id="lotus" alt="">' +
      '</div>' +
      // Le temps, posé sur l'eau comme un reflet : une petite onde qui se colore au fil de la séance
      '<div class="progression">' +
        '<div class="progression-gauche">' +
          '<div class="rythme" id="rythme">' + texteRythme(etat.seance.plan, r) + '</div>' +
          '<div class="onde-zone">' +
          '<svg class="onde" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true">' +
            // le dégradé court sur toute la ligne du temps (turquoise au début de la séance, lavande à la fin)
            '<defs><linearGradient id="ondeCouleur" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0"><stop offset="0" stop-color="#7fd0dc"></stop><stop offset=".5" stop-color="#8fb1ec"></stop><stop offset="1" stop-color="#b39be6"></stop></linearGradient></defs>' +
            // les vagues étant liées, on dessine par couches (tous les reflets, puis les lignes blanches, puis les couleurs) :
            // le blanc d'une étape ne passe jamais devant la couleur de la précédente (« un petit espace blanc entre les étapes »)
            (function (ondes) {
              return '<path class="onde-reflet" d="' + ondes.map(function (o, i) { return i ? o.d.replace(/^M/, 'L') : o.d; }).join(' ') + '"></path>' +
                ondes.map(function (o) { return '<path class="onde-calme" d="' + o.d + '"></path>'; }).join('') +
                ondes.map(function (o, i) {
                  // la couleur est découpée pile à la largeur du temps écoulé (exact quelle que soit la hauteur des vagues)
                  return '<clipPath id="ondeCoupe' + i + '" clipPathUnits="userSpaceOnUse"><rect class="onde-coupe" x="' + (o.x - 4).toFixed(1) + '" y="-40" width="4" height="100"></rect></clipPath>' +
                    '<path class="onde-faite"' + (i ? ' style="visibility:hidden"' : ' id="ondeFaite"') + ' clip-path="url(#ondeCoupe' + i + ')" d="' + o.d + '"></path>';
                }).join('');
            })(ondesDuTemps(etat.seance)) +
          '</svg>' +
          // plusieurs étapes : le rythme de chaque étape en tout petit sous sa vague, et une petite perle qui avance (idée B, 30 nov. 2026)
          (etat.seance.ondes.length > 1 ? etat.seance.ondes.map(function (o, i) {
            return '<span class="onde-rythme' + (i ? '' : ' en-cours') + '" style="left:' + (o.centre / 10).toFixed(2) + '%">' + o.rythme + '</span>';
          }).join('') + '<span class="onde-perle" id="ondePerle" aria-hidden="true"></span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="minuteur" id="minuteur">' + Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0') + '</div>' +
      '</div>' +
    '</section>';
  }

  // La ligne du temps en bas de la séance (Yoann, 30 nov. 2026, « une vague par étape ») : quand la séance a plusieurs
  // étapes, la petite onde est faite d'une vague par étape — sa longueur suit la durée de l'étape, ses ondulations suivent
  // son rythme (au début : naissance et extinction douces à ses bords, un petit espace entre deux étapes — retirés, voir plus bas).
  // Chaque ondulation a la forme de son souffle (Yoann, 30 nov. 2026 : « une forme particulière en fonction des temps »),
  // comme la grande vague : elle monte pendant l'inspiration et redescend pendant l'expiration — en 4 / 6 elle monte vite
  // et redescend lentement, en 6 / 4 l'inverse, en 5 / 5 elle est régulière. Pour qu'on voie bien la montée et la descente
  // (Yoann, 30 nov. 2026 : « si une inspire est plus longue que l'expire, la montée est plus grande que la descente »),
  // les ondulations sont plus hautes et TOUTES les étapes d'une séance en ont le même nombre, toujours impair (« toujours le
  // même nombre et un nombre impair ») ; ce nombre suit la place : les ondulations de l'étape la plus courte gardent la taille
  // de l'enchaînement à 6 étapes qu'il a aimé (3 par étape), donc plus de vagues quand il y a peu d'étapes ou une
  // respiration prédéfinie (« il faut mettre plus de vagues »), mais pas trop (« il y a un peu trop de lignes », puis SON
  // choix « j'aime bien 11 ») : environ VAGUES_LIGNE sur toute la ligne, et au moins 3 par étape quand la place le permet —
  // une seule étape : 11, deux étapes : 5 dans chacune, 3 étapes (1-2-1 min) : 3, 6 étapes : 3.
  // Les vagues sont LIÉES d'une étape à l'autre (« est-ce que tu peux lier les vagues entre les étapes ? ») : plus d'espace
  // ni de fondu aux bords ; comme chaque étape a un nombre entier d'ondulations, elle finit au même point du souffle qu'elle
  // a commencé (en bas, au début d'une inspiration) et la suivante repart de là, sans cassure.
  var TAILLE_ONDULATION = 42, VAGUES_LIGNE = 11; // taille sur 1000 (largeur de la ligne)
  function impairProche(v) { return Math.max(1, 2 * Math.round((v - 1) / 2) + 1); }
  function formeSouffle(phase, partInspire) {
    return phase < partInspire ? -Math.cos(Math.PI * phase / partInspire) : Math.cos(Math.PI * (phase - partInspire) / (1 - partInspire));
  }
  // hauteur du trait (sur 20) à une phase du souffle : 10 au milieu, ondulation de ± 7
  function hauteurOnde(phase, partInspire) { return 10 - 7 * formeSouffle(phase, partInspire); }
  function ondesDuTemps(seance) {
    var plan = seance.plan, total = R.dureePlan(plan), n = plan.length;
    var place = 1000, x = 0, chemins = [], plusCourte = Infinity;
    plan.forEach(function (e) { plusCourte = Math.min(plusCourte, place * e.durationSec / total); });
    var nombre = Math.min(impairProche(plusCourte / TAILLE_ONDULATION), Math.max(3, impairProche(VAGUES_LIGNE / n)));
    seance.ondes = [];
    plan.forEach(function (e) {
      var largeur = place * e.durationSec / total, cycle = e.inhaleSec + e.exhaleSec;
      var onde = largeur / nombre; // longueur d'une ondulation : le même nombre dans chaque étape
      var partInspire = e.inhaleSec / cycle, depart = seance.debutInspire === false ? partInspire : 0;
      var points = Math.max(8, Math.ceil(largeur / 2)), d = '';
      for (var k = 0; k <= points; k++) {
        var u = largeur * k / points;
        var phase = ((u / onde + depart) % 1 + 1) % 1;
        var y = hauteurOnde(phase, partInspire);
        d += (k ? ' L' : 'M') + (x + u).toFixed(1) + ' ' + y.toFixed(2);
      }
      chemins.push({ d: d, x: x });
      seance.ondes.push({ debut: e.startSec, duree: e.durationSec, x: x, largeur: largeur, onde: onde, depart: depart, partInspire: partInspire, centre: x + largeur / 2, rythme: e.inhaleSec + ' / ' + e.exhaleSec });
      x += largeur;
    });
    return chemins;
  }
  // « Étape 2 sur 3 · Inspire 5 s · Expire 5 s » (le numéro seulement s'il y a plusieurs étapes)
  function texteRythme(plan, r) {
    return (plan.length > 1 ? 'Étape ' + ((r.index || 0) + 1) + ' sur ' + plan.length + '   ·   ' : '') +
      'Inspire ' + R.formaterDuree(r.inhaleSec) + '   ·   Expire ' + R.formaterDuree(r.exhaleSec);
  }

  function texteEssai(periode) {
    var m = /^P(\d+)([DWMY])$/.exec(periode || '');
    if (!m) return 'Essai gratuit';
    var n = Number(m[1]);
    var unite = { D: ['jour', 'jours'], W: ['semaine', 'semaines'], M: ['mois', 'mois'], Y: ['an', 'ans'] }[m[2]];
    if (m[2] === 'W') return n + ' ' + unite[n > 1 ? 1 : 0] + (n > 1 ? ' gratuites' : ' gratuite');
    return n + ' ' + unite[n > 1 ? 1 : 0] + (n > 1 ? ' gratuits' : ' gratuit');
  }

  function texteOffre(o) {
    if (o.type === 'unique') return { titre: 'À vie', detail: o.prix + ' en une seule fois' };
    var annuel = o.periode === 'P1Y';
    var prix = o.prix + (annuel ? ' par an' : ' par mois');
    return { titre: annuel ? 'À l’année' : 'Au mois', detail: o.essai ? texteEssai(o.essai) + ', puis ' + prix : prix };
  }

  // Plus actif : la phrase va dans l'en-tête de la fenêtre, entre la ligne du titre et celle du sous-titre,
  // alignée sur la colonne de droite (Yoann, 30 nov. 2026 : « encore plus haut… entre les deux »)
  function etatPlus() {
    if (!Plus.actif) return '';
    if (Plus.source === 'cadeau') {
      return '<p class="plus-etat">' + ICONES.coche + (Plus.finCadeau ? 'Mon Oxygène Plus t’est offert jusqu’au ' + Plus.dateLisible(Plus.finCadeau) + '.' : 'Mon Oxygène Plus t’est offert à vie.') + '</p>';
    }
    return '<p class="plus-etat">' + ICONES.coche + 'Mon Oxygène Plus est actif. Merci pour ton soutien !</p>';
  }

  function zoneOffres() {
    var g = Plus.google;
    if (Plus.actif) {
      return (Plus.source !== 'cadeau' && !g.aVie) ? '<button class="bouton-secondaire" data-action="gerer">Gérer mon abonnement</button>' : '';
    }
    if (!Plus.android) {
      return '<p class="plus-info">L’abonnement se prend dans l’appli Android Mon Oxygène, sur Google Play.</p>';
    }
    if (!g.pret) {
      return g.erreur
        ? '<p class="plus-info">Les offres ne sont pas disponibles pour le moment. Vérifie ta connexion et que Google Play est à jour.</p><button class="bouton-secondaire" data-action="restaurer">Réessayer</button>'
        : '<p class="plus-info">Chargement des offres…</p>';
    }
    var html = '';
    var abonnement = false;
    for (var i = 0; i < g.offres.length; i++) {
      var t = texteOffre(g.offres[i]);
      if (g.offres[i].type !== 'unique') abonnement = true;
      html += '<button class="offre" data-action="acheter" data-index="' + i + '"><strong>' + t.titre + '</strong><span>' + t.detail + '</span></button>';
    }
    if (!html) html = '<p class="plus-info">Les offres arrivent très bientôt.</p>';
    if (g.enAttente) html += '<p class="plus-info">Ton paiement est en attente de validation par Google Play.</p>';
    if (abonnement) html += '<p class="mentions">Renouvellement automatique, sans engagement : tu peux annuler à tout moment dans Google Play, rubrique Abonnements. L’essai gratuit est réservé à une première souscription.</p>';
    return '<div class="offres">' + html + '</div>';
  }

  function fenetrePlus() {
    var avantages = '';
    for (var i = 0; i < AVANTAGES.length; i++) avantages += '<li>' + ICONES.coche + '<span>' + AVANTAGES[i] + '</span></li>';
    // « Qui suis-je ? » : sa carte, calée en bas à droite de la fenêtre (choix de Yoann, 28 nov. 2026)
    // les deux politiques, toujours visibles en bas de la fenêtre (en bas à gauche ; avec ou sans offres, avec ou sans code)
    // « Restaurer mes achats » rejoint les deux politiques en bas à gauche (quand les offres Google Play sont là)
    var restaurer = (!Plus.actif && Plus.android && Plus.google.pret) ? '<button class="lien" data-action="restaurer">Restaurer mes achats</button>' : '';
    // « Signaler un problème » sur la même ligne que les deux politiques, tout en bas (Yoann, 29 nov. 2026)
    var signaler = URL_SIGNALEMENT ? '<button class="lien-mention" data-action="ouvrir-signalement">Signaler un problème</button> · ' : ''; // en gras (style.css, Yoann 30 nov. 2026)
    var liensPolitiques = '<p class="mentions mentions-liens">' + signaler + '<a href="' + CONDITIONS + '" target="_blank" rel="noopener">Conditions d’utilisation</a> · <a href="' + CONFIDENTIALITE + '" target="_blank" rel="noopener">Politique de confidentialité</a></p>';
    var carteQui = '<div class="carte-qui" data-action="ouvrir-qui" role="button" tabindex="0"><img src="./assets/logo-hetre-enfant.png" alt=""><div><strong>Qui suis-je ?</strong><span>Yoann · Prendre soin de son Hêtre</span></div></div>';
    var code = '';
    // Le cadre « J'ai un code cadeau » seulement quand Plus n'est pas actif (Yoann, 30 nov. 2026 : offert à vie, il n'a plus
    // lieu d'être) ; quand un code arrive à sa fin, Plus se recalcule tout seul (plus.js) et le cadre revient.
    if (!Plus.actif) {
      code = '<div class="code">' +
        '<label for="codeCadeau">J’ai un code cadeau</label>' +
        '<div class="code-ligne"><input id="codeCadeau" placeholder="OXY-…" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="' + etat.codeSaisi.replace(/"/g, '&quot;') + '">' +
        '<button class="bouton-principal" data-action="activer-code">Activer</button></div>' +
        (etat.messageCode ? '<p class="code-message' + (etat.messageCode.ok ? ' reussi' : '') + '">' + etat.messageCode.message + '</p>'
          : Plus.messageCadeau && !Plus.actif ? '<p class="code-message">' + Plus.messageCadeau + '</p>'
          // la ligne du message est gardée même vide : la fenêtre ne change pas de taille quand un message apparaît
          : '<p class="code-message vide" aria-hidden="true">&nbsp;</p>') +
      '</div>';
    }
    // 30 nov. 2026 (choix de Yoann, « bande en bas ») : un trait fin sépare une bande sur toute la largeur de la fenêtre :
    // à gauche les liens (Restaurer, Signaler en gras, les deux politiques), à droite « Qui suis-je ? », sur la même ligne.
    // Au-dessus : les avantages à gauche, l'offre ou le code cadeau à droite, centrés en hauteur (plus de grand vide).
    return '<div class="voile" data-action="fermer-plus-fond">' +
      '<div class="panneau fenetre-plus" role="dialog" aria-modal="true" aria-label="Mon Oxygène Plus" data-ajuster>' +
        '<button class="fermer" data-action="fermer-plus" aria-label="Fermer">×</button>' +
        '<header class="plus-tete' + (Plus.actif ? ' avec-etat' : '') + '"><div class="plus-tete-g">' + ICONES.etoile + '<div><h2>Mon Oxygène Plus</h2><p>Ta respiration, entièrement à ta mesure.</p></div></div>' + etatPlus() + '</header>' +
        '<div class="plus-corps">' +
          '<div class="plus-gauche"><ul class="avantages">' + avantages + '</ul></div>' +
          '<div class="plus-actions">' + zoneOffres() + code + '</div>' +
        '</div>' +
        '<div class="plus-pied"><div class="plus-bas">' + restaurer + liensPolitiques + '</div>' + carteQui + '</div>' +
      '</div></div>';
  }

  function echapper(texte) { return String(texte || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  // « Signaler un problème » : on écrit, on envoie, le message arrive chez Yoann par e-mail (avec quelques détails techniques).
  function fenetreSignalement() {
    var s = etat.signalement;
    var message = {
      envoi: 'Envoi en cours…',
      envoye: 'Merci pour ton retour.',
      erreur: 'L’envoi n’a pas marché. Vérifie ta connexion à internet, puis réessaie.',
      vide: 'Écris d’abord ton message.'
    }[s.statut] || '';
    return '<div class="voile voile-signalement" data-action="fermer-signalement-fond">' +
      '<div class="signalement-page" role="dialog" aria-modal="true" aria-label="Signaler un problème">' +
        '<button class="qui-fermer" data-action="fermer-signalement" aria-label="Fermer">×</button>' +
        '<h2 class="signalement-titre">Signaler un problème</h2>' +
        '<p class="signalement-intro">Raconte ce qui s’est passé : ce que tu faisais, ce que tu as vu. Ton message part directement chez moi, avec quelques détails techniques (version de l’appli, modèle de téléphone, réglages de la séance) pour m’aider à&nbsp;corriger.</p>' +
        '<textarea id="signalementTexte" rows="4" maxlength="4000" placeholder="Par exemple : pendant la séance « Ralentir », le son s’est arrêté…">' + echapper(s.texte) + '</textarea>' +
        '<div class="signalement-ligne"><input id="signalementContact" type="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="Ton e-mail, si tu veux une réponse (facultatif)" value="' + echapper(s.contact) + '">' +
          '<button class="bouton-principal" data-action="envoyer-signalement"' + (s.statut === 'envoi' ? ' disabled' : '') + '>Envoyer</button></div>' +
        // la ligne du message est toujours là (invisible sans message) : la fenêtre ne change pas de taille
        '<p class="signalement-message' + (s.statut === 'envoye' ? ' reussi' : '') + (message ? '' : ' vide') + '"' + (message ? '' : ' aria-hidden="true"') + '>' + (message || '&nbsp;') + '</p>' +
      '</div></div>';
  }

  // « Personnaliser » en grand (Yoann, 29 nov. 2026 : « pas facile de gérer les temps ») : une fenêtre rien que pour les étapes,
  // avec de gros boutons − / + (la taille des croix). Le cadre des réglages, derrière, ne change pas ;
  // toucher « Personnaliser » ou « Mon enchaînement » ouvre cette fenêtre.
  function fenetreEtapes() {
    var r = etat.reglages, lignes = '';
    for (var i = 0; i < r.etapes.length; i++) {
      var e = r.etapes[i];
      var cycle = e.inhaleSec + e.exhaleSec;
      lignes += '<div class="g-etape">' +
        '<strong>Étape ' + (i + 1) + '</strong>' +
        minicompteur(i, 'durationMin', Math.round(e.durationMin * 60), R.formaterDuree(Math.round(e.durationMin * 60)), cycle, 1200) +
        minicompteur(i, 'inhaleSec', e.inhaleSec, R.formaterDuree(e.inhaleSec), 2, 8) +
        minicompteur(i, 'exhaleSec', e.exhaleSec, R.formaterDuree(e.exhaleSec), 2, 8) +
        (r.etapes.length > 2 ? '<button class="g-retirer" data-action="etape-retirer" data-index="' + i + '" aria-label="Retirer l’étape ' + (i + 1) + '">×</button>' : '<span></span>') +
      '</div>';
    }
    return '<div class="voile voile-etapes" data-action="fermer-etapes-fond">' +
      '<div class="etapes-page" role="dialog" aria-modal="true" aria-label="Mon enchaînement">' +
        '<button class="qui-fermer" data-action="fermer-etapes" aria-label="Fermer">×</button>' +
        '<div class="etapes-tete"><h2 class="etapes-titre">Mon enchaînement&nbsp;:</h2></div>' +
        enteteEtapes('g-etape g-entete', '', true) +
        '<div class="g-etapes">' + lignes + '</div>' +
        totalEtapes('g-etape g-total', r.etapes, true) +
        '<div class="etapes-pied"><button class="ajouter-etape" data-action="etape-ajouter">+ Ajouter une étape</button>' +
          '<button class="bouton-principal" data-action="fermer-etapes">C’est prêt</button></div>' +
      '</div></div>';
  }

  // « Signaler un problème » se remplit debout (Yoann, 30 nov. 2026) : couché, le clavier du téléphone prend presque tout
  // l'écran, et aucune appli ne peut le rétrécir. L'appli Android passe l'écran debout tant que la fenêtre est ouverte
  // (MonOxygeneEcran.ecrireDebout) ; sur le site, « Tourne ton téléphone » ne s'affiche pas pendant ce temps.
  var ecritureDebout = false;
  function ecrireDebout(oui) {
    document.documentElement.classList.toggle('signalement-ouvert', oui);
    if (oui === ecritureDebout) return;
    ecritureDebout = oui;
    try { if (window.MonOxygeneEcran && MonOxygeneEcran.ecrireDebout) MonOxygeneEcran.ecrireDebout(oui); } catch (_) {}
  }

  function decrireReglages() {
    var r = etat.reglages;
    if (!Plus.actif) return 'séance offerte (Équilibre 5 min)';
    var debut = r.startWithInhale ? 'commence par inspirer' : 'commence par expirer';
    if (r.mode === 'perso') return 'Personnaliser : ' + r.etapes.map(function (e) { return R.formaterDuree(Math.round(e.durationMin * 60)) + ' en ' + e.inhaleSec + ' / ' + e.exhaleSec; }).join(', ') + ' — ' + debut;
    var nom = r.mode === 'calme' ? 'Retrouver le calme' : r.mode === 'dynamisme' ? 'Retrouver du dynamisme' : r.inhaleSec + ' s / ' + r.exhaleSec + ' s';
    return nom + ', ' + r.durationMin + ' min — ' + debut;
  }

  function envoyerSignalement() {
    var s = etat.signalement;
    var texte = String(s.texte || '').trim();
    if (texte.length < 3) { s.statut = 'vide'; afficher(); return; }
    if (s.statut === 'envoi') return;
    s.statut = 'envoi'; afficher();
    var details = {
      'Version': VERSION_APPLI + (window.MonOxygeneEcran ? ' (appli Android)' : ' (site)'),
      'Téléphone': navigator.userAgent,
      'Écran': window.innerWidth + ' × ' + window.innerHeight + ' (densité ' + (window.devicePixelRatio || 1) + ')',
      'Mon Oxygène Plus': Plus.actif ? 'actif' + (Plus.source ? ' (' + Plus.source + ')' : '') : 'version gratuite',
      'Réglages': decrireReglages(),
      'Bâton de pluie': Baton.actif ? 'activé, ' + Math.round(Baton.volume * 100) + ' %' : 'sans son',
      'Dernières erreurs techniques': erreursRecentes.length ? erreursRecentes.join(' | ') : 'aucune',
      'Envoyé le': new Date().toLocaleString('fr-FR')
    };
    var corps = JSON.stringify({ jeton: JETON_SIGNALEMENT, message: texte, contact: String(s.contact || '').trim(), details: details });
    var fini = false;
    function terminer(ok) {
      if (fini) return; fini = true; clearTimeout(minuterie);
      s.statut = ok ? 'envoye' : 'erreur';
      if (ok) s.texte = '';
      if (etat.signalementOuvert) afficher();
    }
    var minuterie = setTimeout(function () { terminer(false); }, 20000);
    // Un seul envoi, sans lire la réponse de Google (certaines WebView n'en ont pas le droit) :
    // s'il atteint Google, le programme envoie l'e-mail ; sans connexion, il échoue et on le dit.
    try {
      fetch(URL_SIGNALEMENT, { method: 'POST', mode: 'no-cors', body: corps }).then(function () { terminer(true); }, function () { terminer(false); });
    } catch (_) { terminer(false); }
  }

  // « Qui suis-je ? » : la page de Yoann (ses mots), ouverte depuis la fenêtre Plus
  var SITE_HETRE = 'https://prendresoindesonhetre.fr';
  function fenetreQui() {
    var nbsp = '&nbsp;';
    return '<div class="voile voile-qui" data-action="fermer-qui-fond">' +
      '<div class="qui-page" role="dialog" aria-modal="true" aria-label="Qui suis-je ?">' +
        '<button class="qui-fermer" data-action="fermer-qui" aria-label="Fermer">×</button>' +
        '<div class="qui-tete"><div class="qui-logo"><img src="./assets/logo-hetre-enfant.png" alt=""></div><div>' +
          '<h2 class="qui-titre">Qui suis-je ?</h2>' +
          '<p class="qui-pres">Je m’appelle <strong>Yoann</strong>. Je suis le fondateur de Prendre soin de son' + nbsp + 'Hêtre. Initialement <strong>moniteur éducateur diplômé d’État</strong>, je suis également <strong>hypnocoach</strong>. J’accompagne depuis 8' + nbsp + 'ans petits et grands qui vivent des inconforts au' + nbsp + 'quotidien. Je suis convaincu que nos émotions ne sont pas des ennemies à faire taire, mais des messages à écouter : ce sont notre boussole' + nbsp + 'intérieure.</p>' +
        '</div></div>' +
        '<div class="qui-filet"></div>' +
        '<div class="qui-colonnes">' +
          '<div><h3>Pourquoi j’ai créé Mon Oxygène</h3><p>Lors de mes accompagnements individuels ou en groupe, j’ai pu voir combien la respiration, en y remettant du sens, peut changer les inconforts du quotidien. J’ai donc voulu que chaque personne puisse réapprendre ce pouvoir afin de rendre plus confortables et gérables les moments d’inconfort, peu importe où l’on se' + nbsp + 'trouve.</p></div>' +
          '<div><h3>Mes accompagnements</h3><p>Au quotidien, j’accompagne enfants et adultes en individuel ou en groupe, grâce à des <strong>séances d’accompagnement émotionnel</strong> individuelles, des <strong>ateliers de relaxation et/ou de méditation</strong>, où je guide la respiration grâce au bâton de pluie que tu retrouveras dans l’application.</p></div>' +
        '</div>' +
        '<div class="qui-pied"><p class="qui-mention">Ces accompagnements relèvent du bien-être et ne remplacent pas un suivi médical ou psychologique.</p>' +
          '<a class="qui-bouton" href="' + SITE_HETRE + '" target="_blank" rel="noopener">Pour en découvrir plus</a></div>' +
      '</div></div>';
  }

  // Mise en page de « Qui suis-je ? » (validée par Yoann le 27 nov. 2026) : le texte prend la plus grande taille qui tient ;
  // les deux colonnes finissent sur la même ligne ; UN SEUL écart vertical partout (haut de page, autour des deux traits,
  // bas de page), mesuré sur le texte réel ; logo centré sur le titre + la présentation ; croix dans la ligne du titre.
  // Toutes les croix ont la même taille (explications, Plus, Qui suis-je, Signaler un problème, Mon enchaînement).
  // 29 nov. 2026 (Yoann : « plus grosses ») : environ 7,3 % de la hauteur de l'écran, sans dépasser 4 % de la largeur
  // (avant : 4,4 % et 2,4 %). Les boutons − / + de la fenêtre « Mon enchaînement » ont la même taille.
  function tailleCroix() {
    var h = window.innerHeight, l = window.innerWidth;
    // téléphone debout (« Signaler un problème », 30 nov. 2026) : la même croix que couché
    if (l < 600 && h > l) { var t = h; h = l; l = t; }
    return Math.floor(Math.min(h * .073, l * .04));
  }
  // Une croix dans la ligne du titre de sa fenêtre : centrée sur le titre, bord droit aligné sur le contenu
  function placerCroix(croix, page, titre, contenu) {
    if (!croix || !page || !titre) return;
    var cote = tailleCroix();
    croix.style.width = croix.style.height = croix.style.lineHeight = cote + 'px'; croix.style.fontSize = (cote / 1.6) + 'px';
    var P = page.getBoundingClientRect(), T = titre.getBoundingClientRect(), C = (contenu || page).getBoundingClientRect();
    var droite = contenu ? P.right - C.right : parseFloat(getComputedStyle(page).paddingRight) || 0;
    croix.style.right = droite + 'px';
    croix.style.top = (T.top + T.height / 2 - cote / 2 - P.top + page.scrollTop) + 'px';
  }

  function ajusterQui() {
    var pg = app.querySelector('.qui-page');
    if (!pg) return;
    var tete = pg.querySelector('.qui-tete'), f1 = pg.querySelector('.qui-filet'), cols = pg.querySelector('.qui-colonnes'),
        pied = pg.querySelector('.qui-pied'), bt = pied.querySelector('a'), x = pg.querySelector('.qui-fermer'), img = tete.querySelector('img');
    var encre = function (e) {
      var rg = document.createRange(); rg.selectNodeContents(e);
      var rc = [].filter.call(rg.getClientRects(), function (q) { return q.width > 1; });
      return { top: Math.min.apply(null, rc.map(function (q) { return q.top; })), bottom: Math.max.apply(null, rc.map(function (q) { return q.bottom; })) };
    };
    function equilibrer() {
      var ps = cols.querySelectorAll('p'), meilleur = null;
      for (var k = 38; k <= 62; k++) {
        cols.style.gridTemplateColumns = k + 'fr ' + (100 - k) + 'fr';
        var a = ps[0].getBoundingClientRect().bottom, b = ps[1].getBoundingClientRect().bottom, d = Math.abs(a - b), m = Math.max(a, b);
        if (!meilleur || d < meilleur.d - .5 || (Math.abs(d - meilleur.d) <= .5 && m < meilleur.m)) meilleur = { k: k, d: d, m: m };
      }
      cols.style.gridTemplateColumns = meilleur.k + 'fr ' + (100 - meilleur.k) + 'fr';
      return meilleur.d;
    }
    function espacer() {
      var E = Math.round(.95 * parseFloat(getComputedStyle(pg).fontSize));
      pg.style.paddingTop = pg.style.paddingBottom = E + 'px'; f1.style.margin = E + 'px 0'; pied.style.marginTop = pied.style.paddingTop = E + 'px';
      img.style.transform = '';
      for (var passe = 0; passe < 4; passe++) {
        var h2a = encre(tete.querySelector('.qui-titre')), pra = encre(tete.querySelector('.qui-pres')), L1 = img.getBoundingClientRect();
        img.style.transform = 'translateY(' + ((parseFloat((img.style.transform.match(/-?[0-9.]+/) || [0])[0]) || 0) + ((h2a.top + pra.bottom) / 2 - (L1.top + L1.bottom) / 2)) + 'px)';
        var P = pg.getBoundingClientRect(), L = img.getBoundingClientRect(), h2 = encre(tete.querySelector('.qui-titre')), pr = encre(tete.querySelector('.qui-pres'));
        var hautTete = Math.min(L.top, h2.top), basTete = Math.max(L.bottom, pr.bottom);
        var h3 = [].map.call(cols.querySelectorAll('h3'), encre), ps = [].map.call(cols.querySelectorAll('p'), encre);
        var hautCols = Math.min(h3[0].top, h3[1].top), basCols = Math.max(ps[0].bottom, ps[1].bottom), F1 = f1.getBoundingClientRect(), PI = pied.getBoundingClientRect(), B = bt.getBoundingClientRect();
        var ajuste = function (el, prop, ecart) { el.style[prop] = Math.max(0, (parseFloat(el.style[prop]) || 0) + (E - ecart)) + 'px'; };
        ajuste(pg, 'paddingTop', hautTete - P.top);
        ajuste(f1, 'marginTop', F1.top - basTete);
        ajuste(f1, 'marginBottom', hautCols - F1.bottom);
        ajuste(pied, 'marginTop', PI.top - basCols);
        ajuste(pied, 'paddingTop', B.top - PI.top);
        ajuste(pg, 'paddingBottom', P.bottom - B.bottom);
        // croix : dans la ligne du titre, centrée sur lui, bord droit aligné sur le bord droit du texte
        var T = tete.querySelector('.qui-titre').getBoundingClientRect(), cote = tailleCroix(), droite = P.right - cols.getBoundingClientRect().right;
        x.style.width = x.style.height = x.style.lineHeight = cote + 'px'; x.style.fontSize = (cote / 1.6) + 'px';
        x.style.right = droite + 'px'; x.style.top = (T.top + T.height / 2 - cote / 2 - P.top) + 'px';
        var XB = x.getBoundingClientRect();
        x.style.right = (droite + (XB.right - (P.right - droite))) + 'px';
        x.style.top = (parseFloat(x.style.top) - ((XB.top + XB.bottom) / 2 - (T.top + T.bottom) / 2)) + 'px';
      }
    }
    pg.style.fontSize = '';
    var taille = parseFloat(getComputedStyle(pg).fontSize), essais = 0;
    var depart = taille, reste = equilibrer(); espacer();
    while (((pg.scrollHeight > pg.clientHeight + 1) || (reste > 1 && taille > depart * .88)) && taille > TAILLE_MINI_INTRO && essais < 80) {
      taille -= 0.25; pg.style.fontSize = taille + 'px'; reste = equilibrer(); espacer(); essais++;
    }
  }

  // ---------- Affichage et ajustement à l'écran ----------

  // Typographie française sur tout ce qui s'affiche : une espace insécable avant : ; ! ? » et après «,
  // pour que ces signes ne se retrouvent jamais seuls en début ou en fin de ligne (Yoann, 28 nov. 2026).
  // Seul le texte est touché (jamais les attributs ni le code de la page).
  function typoFrancaise(texte) {
    return texte.replace(/ ([:;!?\u00bb])/g, '\u00a0$1').replace(/\u00ab /g, '\u00ab\u00a0');
  }
  function appliquerTypo(racine) {
    var marcheur = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT), noeud;
    while ((noeud = marcheur.nextNode())) {
      if (noeud.parentNode && noeud.parentNode.nodeName === 'TEXTAREA') continue;
      var avant = noeud.nodeValue, apres = typoFrancaise(avant);
      if (apres !== avant) noeud.nodeValue = apres;
    }
  }

  function afficher() {
    annulerImage();
    var html = '';
    if (etat.ecran === 'accueil') html = ecranAccueil();
    else if (etat.ecran === 'intro') html = ecranIntro();
    else if (etat.ecran === 'reglages') html = ecranReglages();
    else if (etat.ecran === 'seance') html = ecranSeance();
    if (etat.plusOuvert && etat.ecran !== 'seance') html += fenetrePlus();
    if (etat.quiOuvert && etat.plusOuvert && etat.ecran !== 'seance') html += fenetreQui();
    if (etat.signalementOuvert && etat.plusOuvert && etat.ecran !== 'seance') html += fenetreSignalement();
    ecrireDebout(!!(etat.signalementOuvert && etat.plusOuvert && etat.ecran !== 'seance'));
    if (!(etat.ecran === 'reglages' && Plus.actif && etat.reglages.mode === 'perso')) etat.etapesOuvert = false;
    if (etat.etapesOuvert && !etat.plusOuvert) html += fenetreEtapes();
    app.innerHTML = html;
    appliquerTypo(app);
    ajuster();
    if (etat.ecran === 'seance') animer(performance.now());
  }

  // Largeur du cadre blanc, comme dans la v83 : de 49 % de la largeur sur un écran très allongé
  // à 64 % sur un écran presque carré (tablette), sans jamais être plus étroit que la mise en page téléphone.
  function ajusterLargeur() {
    var l = window.innerWidth, h = window.innerHeight;
    var long = Math.max(l, h), allonge = long / Math.max(1, Math.min(l, h));
    var carre = R.bornes((1.82 - allonge) / 0.49, 0, 1);
    var commeAvant = R.bornes(long * (0.49 + 0.15 * carre), 300, 820);
    var telephone = Math.min(l * 0.8 - 28, R.bornes(l * 0.3 + 220, 380, 880));
    var largeur = Math.min(Math.max(commeAvant, telephone), l * 0.82 - 28);
    document.documentElement.style.setProperty('--largeur-cadre', Math.round(largeur) + 'px');
  }

  // Chaque panneau garde la plus grande taille de texte qui tient entièrement à l'écran.
  var TAILLE_MINI_INTRO = 11;
  function deborde(el) {
    if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) return true;
    // Un bouton qui dépasse dans la marge intérieure du cadre compte aussi.
    var cadre = el.getBoundingClientRect();
    var limite = cadre.right - parseFloat(getComputedStyle(el).paddingRight) + 1;
    var controles = el.querySelectorAll('button:not(.fermer), input, .compteur');
    for (var i = 0; i < controles.length; i++) {
      if (controles[i].getBoundingClientRect().right > limite) return true;
    }
    return false;
  }
  // L'arbre est équilibré sur chaque écran : même écart entre le haut de l'écran et le sommet du feuillage
  // qu'entre ses racines et le bas de l'écran (repères mesurés sur son image 1448 × 1086 : 255 px et 749 px).
  // L'image prend toute la largeur ; un petit zoom seulement si l'écran est presque carré.
  var SOMMET_ARBRE = 255 / 1086, RACINE_ARBRE = 749 / 1086, MILIEU_ARBRE = (SOMMET_ARBRE + RACINE_ARBRE) / 2;
  // Debout (tablette) : une version de son aquarelle préparée pour l’écran debout (assets/fond-arbre-debout.jpg,
  // 1968 × 2230) : l’arbre au centre, le côté gauche = reflet du côté droit de sa peinture (axe = le tronc),
  // la prairie prolongée vers le bas. L’arbre garde sa taille, ses racines juste au-dessus du cadre (38 % de la hauteur).
  var ARBRE_DEBOUT = 0.38, DEBOUT = { largeur: 1968, hauteur: 2230, troncX: 520 + 297, racineY: 749 };
  function estDebout() { return window.innerHeight > window.innerWidth && window.innerWidth >= 600; }
  // Téléphones moins hauts (360 à 400 px couchés : la plupart des Samsung, les iPhone) : le cadre blanc commence
  // un peu plus tôt (36 % au lieu de 39 %) pour que les explications tiennent sans défiler, et l'arbre se décale
  // d'autant vers la gauche pour garder le même espace avec le cadre (Yoann, 28 nov. 2026).
  var HAUTEUR_ECRAN_BAS = 400, DECALAGE_ECRAN_BAS = 0.03;
  function ecranBas() { return window.innerHeight <= HAUTEUR_ECRAN_BAS && !estDebout(); }

  function cadrerArbre() {
    document.documentElement.classList.toggle('ecran-bas', ecranBas());
    var fonds = app.querySelectorAll('.fond-arbre');
    for (var i = 0; i < fonds.length; i++) {
      var W = fonds[i].clientWidth, H = fonds[i].clientHeight;
      if (!W || !H) continue;
      if (estDebout()) {
        var racine = ARBRE_DEBOUT * H * 0.97;
        var s = Math.max(racine / DEBOUT.racineY, (W / 2) / DEBOUT.troncX, (W / 2) / (DEBOUT.largeur - DEBOUT.troncX));
        fonds[i].style.backgroundImage = 'url(./assets/fond-arbre-debout.jpg)';
        fonds[i].style.backgroundSize = Math.round(DEBOUT.largeur * s) + 'px ' + Math.round(DEBOUT.hauteur * s) + 'px';
        fonds[i].style.backgroundPosition = Math.round(W / 2 - DEBOUT.troncX * s) + 'px ' + Math.round(racine - DEBOUT.racineY * s) + 'px';
        fonds[i].style.backgroundColor = '#ecf4fc';
        continue;
      }
      fonds[i].style.backgroundImage = ''; fonds[i].style.backgroundColor = '';
      var z = Math.max(1, (H / 2) / (MILIEU_ARBRE * 0.75 * W), (H / 2) / ((1 - MILIEU_ARBRE) * 0.75 * W));
      var hauteurImage = 0.75 * W * z;
      var y = hauteurImage > H + 0.5 ? (MILIEU_ARBRE * hauteurImage - H / 2) / (hauteurImage - H) : 0.5;
      fonds[i].style.backgroundSize = (z * 100).toFixed(2) + '% auto';
      var decale = ecranBas() ? DECALAGE_ECRAN_BAS * W : 0;
      fonds[i].style.backgroundPosition = (decale ? 'calc(50% - ' + decale.toFixed(1) + 'px)' : '50%') + ' ' + (R.bornes(y, 0, 1) * 100).toFixed(2) + '%';
    }
  }

  // Le lac : toute la largeur ; on le place pour que le temps (en bas, vers 92 % de la hauteur de l'écran)
  // soit toujours posé sur l'eau (vers 78 % de la hauteur de son image), quelle que soit la forme de l'écran.
  var EAU_IMAGE = 0.78, EAU_ECRAN = 0.92;
  function cadrerLac() {
    var fonds = app.querySelectorAll('.fond-lac');
    for (var i = 0; i < fonds.length; i++) {
      var W = fonds[i].clientWidth, H = fonds[i].clientHeight;
      if (!W || !H) continue;
      var hauteurImage = Math.max(H, 0.75 * W), largeurImage = hauteurImage / 0.75;
      var y = hauteurImage > H + 0.5 ? (EAU_IMAGE * hauteurImage - EAU_ECRAN * H) / (hauteurImage - H) : 0.5;
      fonds[i].style.backgroundSize = Math.round(largeurImage) + 'px ' + Math.round(hauteurImage) + 'px';
      fonds[i].style.backgroundPosition = '50% ' + (R.bornes(y, 0, 1) * 100).toFixed(2) + '%';
    }
  }

  // Introduction : la même taille de titre et de texte sur toutes les pages (choix de Yoann, 26 nov. 2026).
  // On cherche la plus grande taille qui tient sur CHAQUE page, en essayant les pages une à une dans le cadre ;
  // le résultat est gardé pour cette taille d'écran.
  var memoireIntro = { cle: '', taille: 0 };
  function tailleCommuneIntro(el) {
    var cle = window.innerWidth + 'x' + window.innerHeight + (etat.relecture ? 'r' : '');
    if (memoireIntro.cle === cle) return memoireIntro.taille;
    var sur = el.querySelector('.surtitre'), titre = el.querySelector('.grand-titre'), corps = el.querySelector('.intro-corps');
    var avant = [sur.innerHTML, titre.innerHTML, corps.innerHTML];
    // on repart des réglages d'origine (une mesure précédente a pu fixer des tailles et des écarts)
    var nav0 = el.querySelector('.intro-nav');
    sur.style.fontSize = ''; titre.style.fontSize = ''; corps.style.lineHeight = ''; corps.style.removeProperty('--ecart-p');
    if (nav0) { nav0.style.fontSize = ''; nav0.style.paddingTop = ''; }
    el.style.fontSize = '';
    var depart = parseFloat(getComputedStyle(el).fontSize), taille = depart;
    for (var d = 0; d < DIAPOS.length; d++) {
      sur.innerHTML = DIAPOS[d].surtitre; titre.innerHTML = DIAPOS[d].titre; corps.innerHTML = insecables(DIAPOS[d].corps);
      el.style.fontSize = taille + 'px';
      var essais = 0;
      while (deborde(el) && taille > TAILLE_MINI_INTRO && essais < 80) { taille -= 0.25; el.style.fontSize = taille + 'px'; essais++; }
    }
    sur.innerHTML = avant[0]; titre.innerHTML = avant[1]; corps.innerHTML = avant[2];
    memoireIntro = { cle: cle, taille: taille };
    return taille;
  }

  // Taille de texte que prend la page la plus chargée de l'introduction (mesurée une fois par taille d'écran).
  var ECART_TEXTE_INTRO = 1.05, memoireTexte = { cle: '', taille: 0 };
  function texteMiniIntro(el, plafond) {
    var cle = window.innerWidth + 'x' + window.innerHeight + (etat.relecture ? 'r' : '') + '|' + plafond.toFixed(2);
    if (memoireTexte.cle === cle) return memoireTexte.taille;
    var sur = el.querySelector('.surtitre'), titre = el.querySelector('.grand-titre'), corps = el.querySelector('.intro-corps');
    var avant = [sur.innerHTML, titre.innerHTML, corps.innerHTML, el.style.fontSize, corps.style.lineHeight, corps.style.getPropertyValue('--ecart-p')];
    corps.style.lineHeight = ''; corps.style.removeProperty('--ecart-p');
    var ecarts = [corps.style.gap, corps.style.paddingTop, corps.style.marginTop];
    corps.style.gap = corps.style.paddingTop = corps.style.marginTop = '';
    var mini = plafond;
    for (var d = 0; d < DIAPOS.length; d++) {
      sur.innerHTML = DIAPOS[d].surtitre; titre.innerHTML = DIAPOS[d].titre; corps.innerHTML = DIAPOS[d].corps;
      var taille = plafond, essais = 0; el.style.fontSize = taille + 'px';
      while (deborde(el) && taille > TAILLE_MINI_INTRO && essais < 120) { taille -= 0.25; el.style.fontSize = taille + 'px'; essais++; }
      mini = Math.min(mini, taille);
    }
    sur.innerHTML = avant[0]; titre.innerHTML = avant[1]; corps.innerHTML = avant[2]; el.style.fontSize = avant[3];
    corps.style.lineHeight = avant[4]; if (avant[5]) corps.style.setProperty('--ecart-p', avant[5]);
    corps.style.gap = ecarts[0]; corps.style.paddingTop = ecarts[1]; corps.style.marginTop = ecarts[2];
    // petite marge (1,5 %) : sur la vraie page, la plus chargée finit parfois un cran plus petite que mesuré ici ;
    // ainsi l'écart entre les pages reste bien sous 5 %
    mini = mini * 0.985;
    memoireTexte = { cle: cle, taille: mini };
    return mini;
  }

  // Séance : quatre écarts, de haut en bas. Le bord du haut (écran → consignes) égale le bord du bas (temps → écran) ;
  // l'écart consignes → vague égale l'écart vague → temps ; les bords valent le tiers des écarts du milieu.
  // « Mon Oxygène » et les boutons Pause / Stop sont centrés sur la ligne du titre. Choix de Yoann, 26 nov. 2026.
  var BORD_SUR_ECART = 1 / 3;
  var HAUTEUR_MARQUE = 30.4 / 412;
  // Le minuteur garde la même largeur pendant toute la séance. Dans cette écriture, les chiffres n'ont pas tous la même
  // largeur (« 1 » étroit, « 0 » large) : le minuteur s'élargissait ou rétrécissait à chaque seconde et poussait la ligne
  // du temps à côté de lui, qui sautait — surtout aux changements d'étape, qui tombent sur « 2:00 », « 1:00 »…
  // (Yoann, 29 nov. 2026 : « au changement d'étape, cela fait un petit saut »). On lui réserve la largeur du nombre
  // le plus large possible pour la séance ; ses chiffres restent calés à droite, comme avant.
  function figerMinuteur(prog) {
    var m = prog && prog.querySelector('.minuteur');
    if (!m || !etat.seance) return;
    var essai = document.createElement('span'), large = 0, total = Math.ceil(R.dureePlan(etat.seance.plan));
    essai.style.cssText = 'position:absolute;visibility:hidden;white-space:pre';
    m.appendChild(essai);
    for (var c = 0; c <= 9; c++) { essai.textContent = String(c); large = Math.max(large, essai.getBoundingClientRect().width); }
    essai.textContent = ':';
    var deuxPoints = essai.getBoundingClientRect().width;
    m.removeChild(essai);
    var chiffres = String(Math.floor(total / 60)).length + 2;
    m.style.minWidth = Math.ceil(chiffres * large + deuxPoints + 1) + 'px';
  }

  function placerSeance() {
    var ecran = app.querySelector('.seance');
    if (!ecran || !ecran.clientHeight) return;
    var H = ecran.clientHeight, W = ecran.clientWidth;
    // Debout (tablette), tout est dimensionné comme sur l’écran couché de même largeur ;
    // le logo et Pause/Stop restent seuls sur la ligne du haut, les consignes passent en dessous.
    var debout = estDebout(), Href = debout ? Math.min(H, 0.75 * W) : H;
    LigneVague.regler(0.37 * Href / H, debout ? 3 : 4);
    var taille = Href * HAUTEUR_MARQUE, zone = debout ? Math.round(0.035 * W + taille) : 0;
    var phase = ecran.querySelector('.phase'), prog = ecran.querySelector('.progression');
    figerMinuteur(prog);
    // Hauteur du bloc des consignes quand il est complet (titre, consigne, secondes), mesurée sur une copie invisible :
    // le bloc garde ainsi la même place pendant toute la séance, même quand la consigne ou les secondes disparaissent.
    var essai = document.createElement('div');
    essai.className = 'phase';
    essai.setAttribute('aria-hidden', 'true');
    essai.style.visibility = 'hidden';
    essai.style.top = '0px';
    essai.innerHTML = '<div class="phase-titre">Inspire</div><div class="phase-consigne">Par le nez</div><div class="phase-compte">2.5 s</div>';
    ecran.appendChild(essai);
    var debut = essai.getBoundingClientRect().top, haut = Infinity, bas = -Infinity;
    for (var i = 0; i < essai.children.length; i++) {
      var r = essai.children[i].getBoundingClientRect();
      haut = Math.min(haut, r.top); bas = Math.max(bas, r.bottom);
    }
    var titre = essai.children[0].getBoundingClientRect();
    ecran.removeChild(essai);
    var hc = bas - haut;
    // Bloc du temps : de « Inspire 5 s · Expire 5 s » jusqu'au bas de la barre et du minuteur.
    var rp = prog.getBoundingClientRect(), rythme = prog.querySelector('.rythme');
    var hautTemps = rythme ? Math.min(rp.top, rythme.getBoundingClientRect().top) : rp.top;
    var ht = rp.bottom - hautTemps;
    var hv = LigneVague.ampleur * H;
    var ecart = Math.max(0, (H - zone - hc - hv - ht) / (2 + 2 * BORD_SUR_ECART)), bord = BORD_SUR_ECART * ecart;
    phase.style.top = (zone + bord - (haut - debut)) + 'px';
    prog.style.bottom = bord + 'px';
    LigneVague.placer((zone + bord + hc + ecart) / H);
    // « Mon Oxygène » et les boutons (halo compris) ont la même hauteur, proportionnelle à celle de l'écran
    // (7,4 % : 30 px sur un téléphone couché, 59 px sur une tablette), centrés sur la ligne du titre.
    var ligneTitre = debout ? 0.0175 * W + taille / 2 : bord + (titre.top - haut) + titre.height / 2;
    var logo = ecran.querySelector('img.marque'), boutons = ecran.querySelector('.seance-boutons');
    if (logo) {
      logo.style.width = 'auto';
      logo.style.height = taille + 'px';
      logo.style.top = (ligneTitre - taille / 2) + 'px';
      centrerLogo(logo, ecran);
    }
    if (boutons) {
      var ronds = boutons.querySelectorAll('.rond');
      for (var j = 0; j < ronds.length; j++) { ronds[j].style.width = taille + 'px'; ronds[j].style.height = taille + 'px'; }
      boutons.style.top = (ligneTitre - boutons.offsetHeight / 2) + 'px';
    }
  }

  function ajuster() {
    remettreCamera();
    cadrerArbre();
    cadrerLac();
    placerSeance();
    ajusterLargeur();
    var panneaux = app.querySelectorAll('[data-ajuster]');
    for (var i = 0; i < panneaux.length; i++) {
      var el = panneaux[i];
      // Introduction : le surtitre et le titre gardent la même taille sur toutes les pages ;
      // le texte grandit pour bien remplir la page (jusqu'à 80 % du titre), ou rapetisse si la page est chargée.
      var plafond = 0;
      if (el.classList.contains('panneau-intro')) {
        // une page qui défilait (affichage précédent) ne doit pas fausser les mesures : sinon tout paraît tenir
        // et le texte des autres pages grossit (pages Inspiration / Expiration plus grosses sur petit téléphone)
        el.classList.remove('defile');
        var commune = tailleCommuneIntro(el);
        var sur = el.querySelector('.surtitre'), grand = el.querySelector('.grand-titre');
        sur.style.fontSize = ''; grand.style.fontSize = '';
        el.style.fontSize = commune + 'px';
        var tailleSur = parseFloat(getComputedStyle(sur).fontSize), tailleTitre = parseFloat(getComputedStyle(grand).fontSize);
        sur.style.fontSize = tailleSur + 'px'; grand.style.fontSize = tailleTitre + 'px';
        // les marges et l'arrondi du cadre aussi, mesurés sur la taille commune : sinon ils suivaient la taille du texte
        // de chaque page et le titre bougeait d'un cheveu d'une page à l'autre (Yoann, 30 nov. 2026 : « la page 1 est décalée »)
        el.style.padding = ''; el.style.borderRadius = '';
        var csCadre = getComputedStyle(el);
        el.style.padding = csCadre.paddingTop + ' ' + csCadre.paddingRight + ' ' + csCadre.paddingBottom + ' ' + csCadre.paddingLeft;
        el.style.borderRadius = csCadre.borderTopLeftRadius;
        // les boutons du bas (Précédent, points, Suivant) gardent aussi la même taille sur toutes les pages
        var nav = el.querySelector('.intro-nav'), fermer = el.querySelector('.fermer');
        if (nav) {
          nav.style.fontSize = commune + 'px';
        }
        if (fermer) fermer.style.fontSize = (tailleCroix() / 1.6) + 'px'; // même croix que la fenêtre Plus et « Qui suis-je ? »
        plafond = tailleTitre * 0.8; // le texte grandit pour remplir chaque page (choix de Yoann : la taille unique faisait trop vide)
        // … mais sans trop d'écart d'une page à l'autre (27 nov. 2026 : « on voit trop la différence ») : au plus 5 %
        // au-dessus de la page la plus chargée ; le reste de la place est rempli en aérant les lignes (remplirPage).
        plafond = Math.min(plafond, texteMiniIntro(el, plafond) * ECART_TEXTE_INTRO);
      }
      // Réglages en « Personnaliser » : tout est calculé avec les trois lignes habituelles (Durée, Inspiration, Expiration),
      // puis l'enchaînement prend exactement leur place : rien ne bouge quand on choisit Personnaliser
      // ou qu'on ajoute une étape ; s'il y a beaucoup d'étapes, elles défilent dans leur cadre (Yoann, 28 nov. 2026).
      var persoGarde = el.classList.contains('panneau-reglages') ? mettreLignesDeReference(el) : null;
      el.style.fontSize = '';
      var taille = plafond || parseFloat(getComputedStyle(el).fontSize);
      if (plafond) el.style.fontSize = taille + 'px';
      var essais = 0, intro = el.classList.contains('panneau-intro'), mini = intro ? TAILLE_MINI_INTRO : 9;
      el.classList.remove('defile');
      var corpsIntro = el.querySelector('.intro-corps');
      if (corpsIntro) { corpsIntro.style.gap = ''; corpsIntro.style.paddingTop = ''; corpsIntro.style.marginTop = ''; }
      var navIntro = intro ? el.querySelector('.intro-nav') : null;
      if (navIntro) navIntro.style.paddingTop = '';
      if (intro) eviterLignesCourtes(el, false);
      while (deborde(el) && taille > mini && essais < 120) {
        taille -= 0.25;
        el.style.fontSize = taille + 'px';
        essais++;
      }
      // Très petit écran (téléphone de 4 pouces) : le texte ne descend pas sous 11 px pour rester lisible ;
      // s'il ne tient toujours pas, il défile dans le cadre, les boutons restent en bas (26 nov. 2026).
      // les derniers mots liés ne doivent pas faire rapetisser le texte : si un paragraphe y gagne une ligne de trop, on le laisse tel quel
      if (intro) eviterLignesCourtes(el, true);
      if (intro) ajusterRythmes(el);
      if (intro && deborde(el)) el.classList.add('defile');
      // Introduction : s'il reste de la place, les lignes s'écartent doucement jusqu'à remplir la page
      // (le texte occupe toute la hauteur entre le titre et les boutons, sans grand vide en bas).
      else {
        // le blanc du bas se mesure jusqu'aux boutons eux-mêmes (pas jusqu'au cadre invisible au-dessus d'eux) :
        // la même marge en haut (sous le titre) et en bas (au-dessus des boutons) — Yoann, 28 nov. 2026
        if (plafond && navIntro) navIntro.style.paddingTop = '0px';
        if (plafond && el.querySelector('.carte-souffle, .trois-cartes, .citation-fin')) egaliserBlocs(el);
        else if (plafond) remplirPage(el);
      }
      if (el.classList.contains('panneau-reglages')) {
        equilibrerReglages(el);
        if (persoGarde) remettreEnchainement(persoGarde);
      }
    }
    placerMarque();
    eviterCamera();
    var croixPlus = app.querySelector('.fenetre-plus .fermer');
    if (croixPlus) {
      // même taille que les autres croix ; centrée sur le titre « Mon Oxygène Plus », bord droit aligné sur le contenu de la fenêtre
      croixPlus.style.fontSize = (tailleCroix() / 1.6) + 'px'; croixPlus.style.top = croixPlus.style.right = '';
      var fen = croixPlus.closest('.fenetre-plus'), titre = fen.querySelector('.plus-tete h2'), corps = fen.querySelector('.plus-corps');
      if (titre && corps) {
        var F = fen.getBoundingClientRect(), Tt = titre.getBoundingClientRect(), C = corps.getBoundingClientRect(), X = croixPlus.getBoundingClientRect();
        croixPlus.style.right = (F.right - C.right) + 'px';
        croixPlus.style.top = (Tt.top + Tt.height / 2 - X.height / 2 - F.top) + 'px';
      }
    }
    ajusterQui();
    // Fenêtre Plus : les avantages, un juste milieu entre « serrés au centre » et « étalés sur toute la hauteur »
    // (Yoann, 30 nov. 2026) : la moitié de la place libre va entre les lignes, l'autre moitié en haut et en bas.
    var avantagesPlus = app.querySelector('.fenetre-plus .avantages');
    if (avantagesPlus) {
      avantagesPlus.style.gap = '0px';
      var lis = avantagesPlus.children, occupe = 0;
      for (var k = 0; k < lis.length; k++) occupe += lis[k].getBoundingClientRect().height;
      var libre = avantagesPlus.getBoundingClientRect().height - occupe;
      if (lis.length > 1 && libre > 0) avantagesPlus.style.gap = (libre / 2 / (lis.length - 1)).toFixed(2) + 'px';
    }
    // la taille des croix sert aussi aux boutons − / + de « Mon enchaînement » en grand (le texte de la fenêtre suit)
    document.documentElement.style.setProperty('--croix', tailleCroix() + 'px');
    var pageEtapes = app.querySelector('.etapes-page');
    if (pageEtapes) {
      var listeG = pageEtapes.querySelector('.g-etapes');
      if (listeG) { listeG.scrollTop = etat.defilementGrand || 0; fonduListe(listeG); }
      placerCroix(pageEtapes.querySelector('.qui-fermer'), pageEtapes, pageEtapes.querySelector('.etapes-titre'), listeG);
    }
    placerClavier();
  }

  // Beaucoup d'étapes : la liste défile ; un léger fondu seulement du côté où des étapes sont cachées
  function fonduListe(liste) {
    var reste = liste.scrollHeight - liste.clientHeight - liste.scrollTop;
    liste.classList.toggle('cache-haut', liste.scrollTop > 1);
    liste.classList.toggle('cache-bas', reste > 1);
  }

  // ---------- Le clavier du téléphone (29 nov. 2026, Yoann : « le clavier prend presque tout l'écran ») ----------
  // La hauteur de l'écran que le clavier laisse libre : donnée par l'appli Android (MonOxygeneEcran.clavier, en px de la page),
  // ou par le navigateur (visualViewport) pour le site.
  function zoneSansClavier() {
    var haut = 0, hauteur = window.innerHeight, vv = window.visualViewport;
    if (vv && vv.height > 0) { haut = vv.offsetTop || 0; hauteur = Math.min(hauteur - haut, vv.height); }
    var clavier = 0;
    try { clavier = window.MonOxygeneEcran && MonOxygeneEcran.clavier ? Number(MonOxygeneEcran.clavier()) || 0 : 0; } catch (_) {}
    if (clavier > 0) hauteur = Math.min(hauteur, window.innerHeight - clavier - haut);
    return { haut: haut, hauteur: Math.max(80, hauteur), ouvert: hauteur < window.innerHeight * .82 };
  }
  function placerClavier() {
    var z = zoneSansClavier();
    // « Signaler un problème » : clavier ouvert, la fenêtre se range dans la place qui reste au-dessus du clavier
    // (sans la phrase d'explication, le temps d'écrire) : le titre, ce qu'on écrit et « Envoyer » restent visibles.
    var voileS = app.querySelector('.voile-signalement');
    if (voileS) {
      var pageS = voileS.querySelector('.signalement-page');
      voileS.classList.toggle('clavier', z.ouvert);
      voileS.style.top = z.ouvert ? z.haut + 'px' : '';
      voileS.style.height = z.ouvert ? z.hauteur + 'px' : '';
      voileS.style.bottom = z.ouvert ? 'auto' : '';
      // téléphone debout : la fenêtre passe sous la caméra (trou ou encoche en haut de l'écran), jamais derrière
      // (Yoann, 30 nov. 2026 : « Signaler un problème » était caché par son appareil photo)
      var sousCamera = 0;
      if (window.innerHeight > window.innerWidth) {
        decoupesCamera().forEach(function (t) { if (t.h < window.innerHeight / 3) sousCamera = Math.max(sousCamera, t.b + 8); });
      }
      voileS.style.paddingTop = sousCamera ? Math.max(z.ouvert ? 8 : 12, Math.ceil(sousCamera - (z.ouvert ? z.haut : 0))) + 'px' : '';
      placerCroix(pageS.querySelector('.qui-fermer'), pageS, pageS.querySelector('.signalement-titre'), pageS.querySelector('#signalementTexte'));
      var actif = document.activeElement;
      if (z.ouvert && actif && pageS.contains(actif) && actif.scrollIntoView) actif.scrollIntoView({ block: 'nearest' });
    }
    // Fenêtre Plus (code cadeau) : si le clavier cache la case où l'on écrit, la fenêtre remonte juste assez
    var fen = app.querySelector('.fenetre-plus');
    if (fen) {
      fen.style.top = '';
      var champ = document.activeElement;
      if (z.ouvert && champ && fen.contains(champ) && /INPUT|TEXTAREA/.test(champ.nodeName)) {
        var monte = champ.getBoundingClientRect().bottom + 10 - (z.haut + z.hauteur);
        if (monte > 0) fen.style.top = 'calc(50% - ' + Math.round(monte) + 'px)';
      }
    }
  }
  window.addEventListener('monoxygene-clavier', placerClavier);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', placerClavier);
  document.addEventListener('focusin', function () { setTimeout(placerClavier, 50); });
  document.addEventListener('focusout', function () { setTimeout(placerClavier, 50); });

  // Caméra dans l’écran (trou ou encoche) : l’appli Android donne sa place exacte (MonOxygeneEcran.decoupes, en px CSS).
  // « Mon Oxygène », le lotus et Pause/Stop restent collés aux coins et ne s’écartent que si la caméra les touche
  // (choix de Yoann, 26 nov. 2026 : Mon Oxygène doit s’adapter à chaque téléphone).
  var ELEMENTS_COINS = 'img.marque, .relire, .seance-boutons';
  function decoupesCamera() {
    try {
      var texte = window.MonOxygeneEcran && MonOxygeneEcran.decoupes ? MonOxygeneEcran.decoupes() : '';
      return texte ? JSON.parse(texte) : [];
    } catch (e) { return []; }
  }
  function remettreCamera() {
    var els = app.querySelectorAll(ELEMENTS_COINS);
    for (var i = 0; i < els.length; i++) els[i].style.transform = '';
  }
  function eviterCamera() {
    var trous = decoupesCamera();
    if (!trous.length) return;
    var MARGE = 8, els = app.querySelectorAll(ELEMENTS_COINS);
    for (var i = 0; i < els.length; i++) {
      var e = els[i].getBoundingClientRect(), dx = 0, aGauche = (e.left + e.right) / 2 < window.innerWidth / 2;
      if (!e.width) continue;
      for (var k = 0; k < trous.length; k++) {
        var t = trous[k];
        if (e.right < t.g - MARGE || e.left > t.d + MARGE || e.bottom < t.h - MARGE || e.top > t.b + MARGE) continue;
        // on pousse vers l’intérieur de l’écran, juste assez pour passer la caméra
        dx = aGauche ? Math.max(dx, t.d + MARGE - e.left) : Math.min(dx, t.g - MARGE - e.right);
      }
      if (dx) els[i].style.transform = 'translateX(' + dx + 'px)';
    }
  }

  // Debout (tablette), « Mon Oxygène » est centré en haut, au-dessus de l’arbre (choix de Yoann, 26 nov. 2026).
  function centrerLogo(logo, ecran) {
    logo.style.left = estDebout() ? Math.round((ecran.clientWidth - logo.getBoundingClientRect().width) / 2) + 'px' : '';
  }

  // Introduction et réglages : « Mon Oxygène » a la même taille que pendant la séance (7,4 % de la hauteur de l'écran).
  // Sur les réglages, il est centré sur la ligne de « Créer ma respiration », et le bouton lotus a la hauteur de
  // « Commencer ma séance », centré sur sa ligne (choix de Yoann, 26 nov. 2026).
  function placerMarque() {
    var ecran = app.querySelector('.ecran');
    if (!ecran || ecran.classList.contains('seance') || !ecran.clientHeight) return;
    var logo = ecran.querySelector('img.marque');
    if (!logo) return;
    var origine = ecran.getBoundingClientRect().top, taille = ecran.clientHeight * HAUTEUR_MARQUE;
    logo.style.width = 'auto'; logo.style.height = taille + 'px';
    var titre = ecran.querySelector('.titre-reglages');
    logo.style.top = '';
    centrerLogo(logo, ecran);
    if (titre && !estDebout()) {
      var t = titre.getBoundingClientRect();
      logo.style.top = (t.top - origine + t.height / 2 - taille / 2) + 'px';
    }
    // Le bouton lotus (retour à l’introduction) va dans le coin en bas à gauche, en miroir de « Mon Oxygène » :
    // même écart avec le bord gauche, et le même écart avec le bas que le logo avec le haut (choix de Yoann, 26 nov. 2026).
    var lotus = ecran.querySelector('.relire'), go = ecran.querySelector('.bouton-commencer');
    if (lotus && go) {
      var g = go.getBoundingClientRect(), l = logo.getBoundingClientRect(), cadre = ecran.getBoundingClientRect();
      lotus.style.width = g.height + 'px'; lotus.style.height = g.height + 'px';
      lotus.style.top = 'auto'; lotus.style.bottom = (l.top - cadre.top) + 'px';
      lotus.style.left = (l.left - cadre.left) + 'px';
      var panneau = ecran.querySelector('.panneau-reglages');
      if (panneau && estDebout()) {
        // debout, le cadre occupe le bas : le lotus reste à gauche (aligné sur le logo), posé juste au-dessus du cadre
        var p = panneau.getBoundingClientRect();
        lotus.style.bottom = (cadre.bottom - p.top + (l.top - cadre.top)) + 'px';
        lotus.style.left = (p.left - cadre.left) + 'px';
      }
    }
  }

  // Réglages : l'écart entre « Préréglages de respiration : » et les cases est le même qu'entre les cases
  // et « Commencer ma séance » (choix de Yoann, 26 nov. 2026). La place en trop aère les lignes de réglages.
  function mettreLignesDeReference(el) {
    var zone = el.querySelector('.zone-respiration');
    if (!zone) return null;
    zone.style.height = '';
    zone.classList.remove('zone-fixe');
    // (aussi pour Retrouver le calme / du dynamisme : sans les boutons − +, la taille serait calculée un peu plus grande)
    if (!zone.querySelector('.enchainement, .rythme-fixe')) return null;
    var html = zone.innerHTML;
    zone.innerHTML = lignesRespiration({ mode: 'simple', durationMin: 5, inhaleSec: 5, exhaleSec: 5 }, false);
    return { zone: zone, html: html };
  }
  function remettreEnchainement(garde) {
    var hauteur = garde.zone.offsetHeight;
    // chaque ligne garde aussi sa hauteur (avec les boutons − +, une ligne est un peu plus haute qu'avec « 4 s puis 5 s ») :
    // les traits entre les lignes restent exactement à leur place
    var hauteurs = Array.prototype.map.call(garde.zone.querySelectorAll('.ligne'), function (l) { return l.getBoundingClientRect().height; });
    garde.zone.innerHTML = garde.html;
    garde.zone.style.height = hauteur + 'px';
    garde.zone.classList.add('zone-fixe');
    var lignes = garde.zone.querySelectorAll('.ligne');
    if (lignes.length === hauteurs.length) Array.prototype.forEach.call(lignes, function (l, i) { l.style.height = hauteurs[i] + 'px'; });
    // la liste des étapes reste là où on l'a laissée ; après « + Ajouter une étape », elle montre la nouvelle
    var etapes = garde.zone.querySelector('.etapes');
    if (etapes) {
      // toutes les étapes se voient : la liste ne glisse pas (seules les zones de toucher des boutons dépassent)
      // tableau à lire (cadre) : les lignes se partagent la place (aérées), trois au plus à la fois, les autres défilent
      var lues = etapes.querySelectorAll('.etape-lue');
      if (lues.length) { var hl = etapes.clientHeight / Math.min(lues.length, 3); Array.prototype.forEach.call(lues, function (l) { l.style.height = hl + 'px'; }); }
      var derniere = etapes.lastElementChild;
      var toutVisible = !derniere || derniere.getBoundingClientRect().bottom <= etapes.getBoundingClientRect().bottom + 0.5;
      etapes.style.overflowY = toutVisible ? 'hidden' : '';
      etapes.scrollTop = toutVisible ? 0 : (etat.defilementEtapes || 0);
      fonduListe(etapes); // un fondu doux du côté où des étapes sont cachées (30 nov. 2026)
    }
  }

  function equilibrerReglages(el) {
    var tete = el.querySelector('.choix-tete'), tuiles = el.querySelector('.tuiles'), bouton = el.querySelector('.bouton-commencer');
    if (!tete || !tuiles || !bouton) return;
    el.style.removeProperty('--pad-ligne');
    tuiles.style.marginTop = '';
    var haut = function () { return tuiles.getBoundingClientRect().top - tete.getBoundingClientRect().bottom; };
    var bas = function () { return bouton.getBoundingClientRect().top - tuiles.getBoundingClientRect().bottom; };
    var pad = 0.6, essais = 0;
    // la place en trop au-dessus du bouton va d'abord aux lignes de réglages
    while (bas() - haut() > 1 && essais < 80) {
      pad += 0.02;
      el.style.setProperty('--pad-ligne', pad.toFixed(2) + 'em');
      if (deborde(el)) { pad -= 0.02; el.style.setProperty('--pad-ligne', pad.toFixed(2) + 'em'); break; }
      essais++;
    }
    // puis on égalise exactement les deux écarts autour des cases
    var ecart = bas() - haut();
    if (Math.abs(ecart) > 0.5) {
      var marge = parseFloat(getComputedStyle(tuiles).marginTop) + ecart / 2;
      tuiles.style.marginTop = Math.max(0, marge) + 'px';
    }
    // jamais rien qui dépasse du cadre : on resserre les lignes si besoin, et on rééquilibre
    essais = 0;
    while (deborde(el) && pad > 0.2 && essais < 40) {
      pad -= 0.02;
      el.style.setProperty('--pad-ligne', pad.toFixed(2) + 'em');
      tuiles.style.marginTop = '';
      var e2 = bas() - haut();
      tuiles.style.marginTop = Math.max(0, parseFloat(getComputedStyle(tuiles).marginTop) + e2 / 2) + 'px';
      essais++;
    }
  }

  // S'il reste de la place, les lignes puis les paragraphes s'écartent doucement pour occuper la page ;
  // le petit reste se partage à parts égales au-dessus et en dessous du texte (style.css, .intro-texte).
  // Le texte commence à la même hauteur sur toutes les pages (Yoann, 30 nov. 2026 : « cela ne commence pas à la même hauteur ») :
  // le même petit écart sous le titre partout (un quart de la taille du titre, l'écart de la page la plus remplie),
  // mesuré sur ce qu'on voit (l'encre d'un paragraphe, le bord d'un cadre).
  function ecartSousTitre(el) { return parseFloat(getComputedStyle(el.querySelector('.grand-titre')).fontSize) * 0.5; } // 0,3 → 0,5 : « un peu trop haut » (Yoann, 30 nov. 2026)
  // le bas des lettres du titre (sans l'interligne), pour mesurer l'écart que l'on voit
  function basTitre(titre) {
    var rg = document.createRange(); rg.selectNodeContents(titre);
    var rs = [].filter.call(rg.getClientRects(), function (q) { return q.width > 1; });
    return rs.length ? Math.max.apply(null, rs.map(function (q) { return q.bottom; })) : titre.getBoundingClientRect().bottom;
  }
  function hautVisible(bloc) {
    if (bloc.nodeName === 'P' && getComputedStyle(bloc).backgroundImage === 'none' && getComputedStyle(bloc).borderTopWidth === '0px') {
      var rg = document.createRange(); rg.selectNodeContents(bloc);
      var rs = [].filter.call(rg.getClientRects(), function (q) { return q.width > 1; });
      if (rs.length) return Math.min.apply(null, rs.map(function (q) { return q.top; }));
    }
    return bloc.getBoundingClientRect().top;
  }
  function calerSousTitre(el, corps) {
    var titre = el.querySelector('.grand-titre'), premier = corps.children[0];
    if (!titre || !premier) return;
    var ecart = hautVisible(premier) - basTitre(titre);
    corps.style.marginTop = (parseFloat(getComputedStyle(corps).marginTop) + ecartSousTitre(el) - ecart).toFixed(2) + 'px';
  }

  function remplirPage(el) {
    var corps = el.querySelector('.intro-corps'), nav = el.querySelector('.intro-nav');
    if (!corps || !nav) return;
    corps.style.lineHeight = '';
    corps.style.removeProperty('--ecart-p');
    corps.style.position = ''; corps.style.top = ''; corps.style.marginTop = '';
    // d'abord le départ du texte, au même écart sous le titre que sur les autres pages ; la place qui reste aère le texte
    calerSousTitre(el, corps);
    var taille = parseFloat(getComputedStyle(corps).fontSize);
    var interligne = parseFloat(getComputedStyle(corps).lineHeight) / taille;
    var libre = function () { return nav.getBoundingClientRect().top - corps.getBoundingClientRect().bottom; };
    var essais = 0;
    while (libre() > taille * 0.9 && interligne < 1.7 && essais < 80) {
      interligne += 0.02;
      corps.style.lineHeight = interligne.toFixed(2);
      if (deborde(el)) { interligne -= 0.02; corps.style.lineHeight = interligne.toFixed(2); break; }
      essais++;
    }
    var ecart = 0.5;
    while (libre() > taille * 0.9 && ecart < 1.4 && essais < 160) {
      ecart += 0.03;
      corps.style.setProperty('--ecart-p', ecart.toFixed(2) + 'em');
      if (deborde(el)) { ecart -= 0.03; corps.style.setProperty('--ecart-p', ecart.toFixed(2) + 'em'); break; }
      essais++;
    }
    // (avant le 30 nov. 2026, le reste se partageait au-dessus et au-dessous du texte : le départ changeait d'une page à l'autre)
    calerSousTitre(el, corps);
  }

  // Un paragraphe dont la dernière ligne n'a qu'un ou deux mots (règle de Yoann : pas de mot seul en bout de ligne) :
  // ses derniers mots sont liés entre eux pour descendre ensemble ; les autres lignes restent pleines.
  // typographie française : « : ; ! ? » jamais seuls en début de ligne, et une durée « 5 s / 5 s » jamais coupée
  function insecables(html) {
    return html.replace(/ ([:;!?\u00bb])/g, '\u00a0$1').replace(/\u00ab /g, '\u00ab\u00a0')
      .replace(/(\d+) s \/ (\d+) s/g, '$1\u00a0s\u00a0/\u00a0$2\u00a0s');
  }
  function lignesDe(p) {
    var r = document.createRange(); r.selectNodeContents(p);
    var lignes = [], rects = r.getClientRects();
    for (var k = 0; k < rects.length; k++) {
      var t = Math.round(rects[k].top), d = lignes[lignes.length - 1];
      if (d && Math.abs(d.top - t) < 3) { d.gauche = Math.min(d.gauche, rects[k].left); d.droite = Math.max(d.droite, rects[k].right); }
      else lignes.push({ top: t, gauche: rects[k].left, droite: rects[k].right });
    }
    return lignes;
  }
  function lierDerniersMots(html, n) {
    var lies = 0, dansBalise = false, s = html.split('');
    for (var k = s.length - 1; k >= 0 && lies < n; k--) {
      if (s[k] === '>') dansBalise = true;
      else if (s[k] === '<') dansBalise = false;
      else if (!dansBalise && s[k] === ' ') { s[k] = ' '; lies++; }
    }
    return s.join('');
  }
  function eviterLignesCourtes(el, lier) {
    Array.prototype.forEach.call(el.querySelectorAll('.intro-corps p'), function (p) {
      if (p.dataset.texte === undefined) p.dataset.texte = insecables(p.innerHTML);
      p.innerHTML = p.dataset.texte;
      if (!lier) return;
      var largeur = p.getBoundingClientRect().width;
      // une page déjà trop pleine (elle défilera) garde aussi ses derniers mots liés
      var dejaPlein = deborde(el);
      // texte justifié : on ne lie que les deux derniers mots (en lier plus ferait de grands trous dans la ligne d'avant)
      var maxi = getComputedStyle(p).textAlign === 'justify' ? 1 : 3;
      for (var n = 1; n <= maxi; n++) {
        var lignes = lignesDe(p);
        if (lignes.length < 2) return;
        var der = lignes[lignes.length - 1];
        if (der.droite - der.gauche >= largeur * 0.22) return;
        var avantLien = p.innerHTML;
        p.innerHTML = lierDerniersMots(p.dataset.texte, n);
        if (!dejaPlein && deborde(el)) { p.innerHTML = avantLien; return; }
      }
    });
  }

  // « Choisir son juste rythme » : chaque ligne « Inspire 4 s · Expire 6 s → 4/6 » (avec son « ou ») tient dans son cadre ;
  // sinon les lignes de ce cadre rapetissent juste assez (la marge du cadre est gardée de chaque côté)
  function ajusterRythmes(el) {
    Array.prototype.forEach.call(el.querySelectorAll('.trois-cartes .carte'), function (carte) {
      var mots = carte.querySelector('.mots');
      if (!mots) return;
      mots.style.fontSize = '';
      var cs = getComputedStyle(carte), r = carte.getBoundingClientRect();
      var gauche = r.left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth), droite = r.right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth);
      var taille = parseFloat(getComputedStyle(mots).fontSize), essais = 0;
      var deborde = function () {
        var g = 1e9, d = -1e9;
        Array.prototype.forEach.call(mots.querySelectorAll('.ligne-r, .ou'), function (x) { var q = x.getBoundingClientRect(); g = Math.min(g, q.left); d = Math.max(d, q.right); });
        return g < gauche - 0.5 || d > droite + 0.5;
      };
      while (deborde() && essais < 40) { taille -= 0.25; mots.style.fontSize = taille + 'px'; essais++; }
    });
  }

  // Pages faites de blocs (carte, citation, cadres) : le même écart sous le titre, entre chaque bloc et au-dessus des boutons.
  function egaliserBlocs(el) {
    var corps = el.querySelector('.intro-corps'), titre = el.querySelector('.grand-titre'), nav = el.querySelector('.intro-nav');
    if (!corps || !titre || !nav) return;
    corps.style.gap = ''; corps.style.paddingTop = '0px'; corps.style.marginTop = '';
    // un dessin pas encore chargé n'a pas de hauteur : on recalcule quand il arrive
    Array.prototype.forEach.call(corps.querySelectorAll('img'), function (im) {
      if (!im.complete && !im.dataset.attendu) { im.dataset.attendu = '1'; im.addEventListener('load', ajusterPlusTard, { once: true }); }
    });
    // la page peut être en train de s'animer (agrandie ou rapetissée) : on ramène les mesures à sa vraie taille
    var echelle = el.getBoundingClientRect().height / el.offsetHeight || 1;
    // « À l'inspiration » et « À l'expiration » : le cadre et son dessin restent exactement à la même place sur les deux pages
    // (la phrase du cadre prend la largeur de la plus longue des deux)
    var hauteurPaire = 0;
    if (corps.querySelector('.carte-souffle')) {
      var html = corps.innerHTML, largeur = 0;
      DIAPOS.forEach(function (d) {
        if (d.corps.indexOf('carte-souffle') < 0) return;
        corps.innerHTML = insecables(d.corps);
        largeur = Math.max(largeur, corps.querySelector('.carte-souffle .souffle-grand + div').getBoundingClientRect().width / echelle);
      });
      // … et les deux pages prennent les mêmes écarts, calculés sur la plus haute des deux
      DIAPOS.forEach(function (d) {
        if (d.corps.indexOf('carte-souffle') < 0) return;
        corps.innerHTML = insecables(d.corps);
        corps.querySelector('.carte-souffle').style.gridTemplateColumns = 'auto ' + (Math.ceil(largeur) + 1) + 'px';
        var h = 0;
        Array.prototype.forEach.call(corps.children, function (b) { h += b.getBoundingClientRect().height / echelle; });
        hauteurPaire = Math.max(hauteurPaire, h);
      });
      corps.innerHTML = html;
      // 1 px de marge : à la largeur exacte de la phrase, un arrondi la faisait passer à la ligne (« naturellement. » seul, 29 nov. 2026)
      corps.querySelector('.carte-souffle').style.gridTemplateColumns = 'auto ' + (Math.ceil(largeur) + 1) + 'px';
    }
    var blocs = Array.prototype.slice.call(corps.children), hauteur = 0;
    blocs.forEach(function (b) { hauteur += b.getBoundingClientRect().height / echelle; });
    hauteur = Math.max(hauteur, hauteurPaire);
    var bas = titre.getBoundingClientRect().bottom, depart = (corps.getBoundingClientRect().top - bas) / echelle;
    var libre = (nav.getBoundingClientRect().top - bas) / echelle - hauteur;
    // 30 nov. 2026 : le premier bloc commence au même écart sous le titre que sur toutes les pages ;
    // la place qui reste se partage à parts égales entre les blocs et au-dessus des boutons
    var haut = (ecartSousTitre(el) - (titre.getBoundingClientRect().bottom - basTitre(titre))) / echelle;
    // un paragraphe en premier : on vise son encre (le haut des lettres), pas sa boîte
    if (blocs[0]) haut -= (hautVisible(blocs[0]) - blocs[0].getBoundingClientRect().top) / echelle;
    var ecart = Math.max(0, (libre - haut) / blocs.length);
    // « À l'inspiration » et « À l'expiration » (pages légères) : les blocs resserrés et le premier cadre un peu plus bas
    // sous le titre — le même écart au-dessus du cadre et entre les blocs, 75 % de l’écart égal d’avant (Yoann, 30 nov. 2026)
    if (corps.querySelector('.carte-souffle')) {
      ecart = Math.max(0, libre / (blocs.length + 1) * 0.75); // 0,6 → 0,75 : « descends légèrement et augmente un peu les marges »
      haut = Math.max(haut, ecart * 1.2); // un peu plus d’air au-dessus du cadre que entre les blocs, titres inchangés (Yoann, 30 nov. 2026 : 1,4 puis « remonte légèrement »)
    }
    corps.style.gap = ecart.toFixed(2) + 'px';
    if (haut >= depart) corps.style.paddingTop = (haut - depart).toFixed(2) + 'px';
    else corps.style.marginTop = (parseFloat(getComputedStyle(corps).marginTop) + haut - depart).toFixed(2) + 'px';
  }

  var minuterieAjustement = 0;
  function ajusterPlusTard() {
    clearTimeout(minuterieAjustement);
    minuterieAjustement = setTimeout(ajuster, 80);
  }
  window.addEventListener('resize', ajusterPlusTard);
  window.addEventListener('monoxygene-decoupes', ajusterPlusTard); // la caméra a changé de place (téléphone retourné)
  window.addEventListener('orientationchange', function () { setTimeout(ajuster, 250); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { memoireIntro.cle = ''; memoireTexte.cle = ''; ajuster(); });

  function montrerToast(message) {
    toast.textContent = typoFrancaise(message);
    toast.classList.add('visible');
    clearTimeout(montrerToast.minuterie);
    montrerToast.minuterie = setTimeout(function () { toast.classList.remove('visible'); }, 2600);
  }

  // ---------- Séance ----------

  // Pendant toute la séance, l'écran reste allumé, sans baisser sa luminosité ni se verrouiller (Yoann, 28 nov. 2026).
  // Dans l'appli Android : directement par Android (garderAllume), sans dépendre de la version du téléphone.
  // Sur le site (iPhone, ordinateur) : par le navigateur, redemandé à chaque retour dans l'appli.
  function ecranAndroid(allume) {
    try { if (window.MonOxygeneEcran && typeof MonOxygeneEcran.garderAllume === 'function') MonOxygeneEcran.garderAllume(allume); } catch (_) {}
  }
  function demanderVerrou() {
    ecranAndroid(true);
    try {
      if ('wakeLock' in navigator && !(etat.verrouEcran && !etat.verrouEcran.released)) {
        navigator.wakeLock.request('screen').then(function (v) {
          if (etat.ecran !== 'seance') { try { v.release(); } catch (_) {} return; }
          etat.verrouEcran = v;
        }).catch(function () {});
      }
    } catch (_) {}
  }
  function libererVerrou() {
    ecranAndroid(false);
    if (etat.verrouEcran) {
      try { etat.verrouEcran.release().catch(function () {}); } catch (_) {}
      etat.verrouEcran = null;
    }
  }

  function commencerSeance() {
    var r = reglagesEnCours();
    etat.seance = {
      plan: R.construirePlan(r),
      debutInspire: !!r.startWithInhale,
      sonAutorise: Plus.actif,
      // Le temps de la séance commence après la préparation : il est négatif pendant celle-ci.
      debut: performance.now() + PREPARATION * 1000,
      pauseTotale: 0,
      pauseDebut: 0,
      enPause: false,
      image: 0
    };
    etat.ecran = 'seance';
    etat.plusOuvert = false;
    diagReset();
    demanderVerrou();
    if (Plus.actif) Baton.precharger();
    afficher();
  }

  function annulerImage() {
    if (etat.seance && etat.seance.image) cancelAnimationFrame(etat.seance.image);
    if (etat.seance) etat.seance.image = 0;
  }

  function arreterSeance() {
    annulerImage();
    Baton.arreter();
    libererVerrou();
    etat.seance = null;
    etat.ecran = 'reglages';
    afficher();
  }

  function basculerPause() {
    var s = etat.seance;
    if (!s) return;
    var maintenant = performance.now();
    if (!s.enPause) {
      s.enPause = true;
      s.pauseDebut = maintenant;
      Baton.arreter();
    } else {
      s.enPause = false;
      s.pauseTotale += maintenant - s.pauseDebut;
      s.pauseDebut = 0;
    }
    var icone = document.getElementById('iconePause');
    if (icone) icone.innerHTML = s.enPause ? ICONES.lecture : ICONES.pause;
  }

  function tempsEcoule(s, maintenant) {
    var instant = s.enPause ? s.pauseDebut : maintenant;
    return (instant - s.debut - s.pauseTotale) / 1000;
  }

  // Change un texte de la séance, avec un fondu quand il change vraiment.
  function ecrire(id, texte) {
    var el = document.getElementById(id);
    if (el.textContent === texte) return;
    el.textContent = texte;
    if (el.classList.contains('fondu')) {
      el.classList.remove('apparition');
      void el.offsetWidth;
      el.classList.add('apparition');
    }
  }

  // Préparation : la courbe apparaît en fondu, le lotus attend là où le souffle va commencer
  // et respire tout doucement ; rien ne défile et le minuteur ne compte pas encore.
  function animerPreparation(s, avantDepart) {
    var titre = document.getElementById('phaseTitre');
    var installation = avantDepart > DECOMPTE;
    titre.classList.toggle('compte', !installation);
    titre.classList.toggle('installation', installation);
    // « Installe-toi confortablement », sur une seule ligne, sans phrase en dessous
    ecrire('phaseTitre', installation ? 'Installe-toi confortablement' : String(Math.ceil(avantDepart)));
    ecrire('phaseConsigne', installation
      ? ''
      : (s.debutInspire ? 'Prépare-toi à inspirer par le nez' : 'Prépare-toi à expirer par la bouche'));
    ecrire('phaseCompte', '');

    var ecouleDepuisDebut = PREPARATION - avantDepart;
    document.getElementById('sceneVague').style.opacity = Math.min(1, Math.max(0, ecouleDepuisDebut / 1.6)).toFixed(3);
    var hauteur = LigneVague.dessiner(document.getElementById('toileVague'), s.plan, 0, s.debutInspire);

    var lotus = document.getElementById('lotus');
    var echelle = 0.82 + 0.18 * R.ampleur(s.plan, 0, s.debutInspire) + 0.035 * (1 - Math.cos(ecouleDepuisDebut * Math.PI * 2 / 3)) / 2;
    // Pendant « Installe-toi », le lotus apparaît posé dans le creux, puis descend tout doucement jusqu'à sa place
    // de séance, juste au-dessus du trait ; une fois bien placé, le 3·2·1 se fait sans qu'il bouge.
    var reste = installation ? Math.max(0, Math.min(1, (avantDepart - DECOMPTE - LOTUS_AVANCE) / LOTUS_DESCENTE)) : 0;
    var doux = reste * reste * (3 - 2 * reste);
    var leve = LOTUS_REPOS + (LOTUS_POSE - LOTUS_REPOS) * doux;
    lotus.style.top = (hauteur * 100).toFixed(3) + '%';
    lotus.style.transform = 'translate(-50%,' + (-50 - leve).toFixed(2) + '%) scale(' + echelle.toFixed(4) + ')';
  }

  // ---------- DIAGNOSTIC (APK d'essai seulement, 29 nov. 2026) ----------
  // Mesure chaque image de la séance sur le téléphone : le calcul (son, textes, grande vague, ligne du temps) et
  // l'écart entre deux images (calcul + dessin). Les pires moments et les changements d'étape s'affichent en haut à gauche.
  var DIAG = null;
  function diagReset() {
    DIAG = { prec: 0, precInfo: null, index: -1, inspi: null, ecarts: [], pires: [], longues: [], etapes: [], suivi: null, majA: 0, son: [], loafAbsent: DIAG ? DIAG.loafAbsent : false };
    var el = document.getElementById('diag');
    if (!el) {
      el = document.createElement('div'); el.id = 'diag';
      el.style.cssText = 'position:fixed;left:4px;top:4px;z-index:99999;max-width:58vw;padding:4px 7px;border-radius:6px;background:rgba(255,255,255,.9);color:#222;font:10px/1.3 sans-serif;white-space:pre-wrap;pointer-events:none;box-shadow:0 0 0 1px rgba(0,0,0,.15)';
      document.body.appendChild(el);
    }
    el.textContent = 'DIAGNOSTIC : séance en cours…';
  }

  function diagSon(quoi, ms) {
    if (!DIAG || !etat.seance) return;
    DIAG.son.push({ t: tempsEcoule(etat.seance, performance.now()), quoi: quoi, ms: ms });
    if (DIAG.son.length > 400) DIAG.son.shift();
  }
  (function () {
    var P = HTMLMediaElement.prototype;
    ['play', 'pause', 'load'].forEach(function (nom) {
      var orig = P[nom];
      P[nom] = function () { var d = performance.now(); try { return orig.apply(this, arguments); } finally { diagSon(nom === 'play' ? 'lance' : nom === 'pause' ? 'arrête' : 'RECHARGE', performance.now() - d); } };
    });
    var temps = Object.getOwnPropertyDescriptor(P, 'currentTime');
    if (temps && temps.set) Object.defineProperty(P, 'currentTime', { configurable: true, enumerable: temps.enumerable, get: temps.get,
      set: function (v) { var d = performance.now(); temps.set.call(this, v); diagSon('se place', performance.now() - d); } });
    var AudioOrig = window.Audio;
    window.Audio = function (src) {
      var a = new AudioOrig(src);
      ['waiting', 'stalled', 'seeked', 'playing', 'suspend', 'emptied', 'error'].forEach(function (ev) { a.addEventListener(ev, function () { diagSon('→ ' + ev, 0); }); });
      return a;
    };
    window.Audio.prototype = AudioOrig.prototype;
  })();
  function diagSonAutour(t0) {
    return DIAG.son.filter(function (x) { return x.t > t0 - 1.5 && x.t < t0 + 3; }).map(function (x) {
      return diagSec(x.t).replace(' s', '') + ' ' + x.quoi + (x.ms >= 0.05 ? ' ' + diagMs(x.ms) + ' ms' : '');
    }).join(' · ');
  }
  function diagMs(v) { return v < 10 ? v.toFixed(1).replace('.', ',') : String(Math.round(v)); }
  function diagSec(t) { return t.toFixed(1).replace('.', ',') + ' s'; }
  function diagCalcul(i) { return 'calcul ' + diagMs(i.calc) + ' ms (son ' + diagMs(i.son) + ' · textes ' + diagMs(i.textes) + ' · vague ' + diagMs(i.vague) + ' · ligne ' + diagMs(i.ligne) + ')'; }

  var DIAG_ESSAIS = [['A', 2, 'texte « Étape 2 »'], ['B', 4, 'rythme en gras'], ['C', 6, "couleur de l'étape 2"]];
  function diagEssais(s, ecoule, ondes, faites, coupes) {
    var d = DIAG; if (!d || ondes.length < 2 || ecoule >= ondes[1].debut - 0.5) return;
    d.essais = d.essais || {};
    DIAG_ESSAIS.forEach(function (e) {
      var cle = e[0], t0 = e[1], etat_ = d.essais[cle];
      if (ecoule < t0) return;
      if (!etat_) { etat_ = d.essais[cle] = { images: 0 }; d.essaiEnCours = cle + ' (' + e[2] + ')'; }
      if (etat_.images >= 3) return;
      etat_.images++;
      if (cle === 'A') document.getElementById('rythme').textContent = texteRythme(s.plan, R.rythmeA(s.plan, ondes[1].debut + 0.01));
      if (cle === 'B') { var ry = app.querySelectorAll('.onde-rythme'); if (ry[0]) ry[0].classList.remove('en-cours'); if (ry[1]) ry[1].classList.add('en-cours'); }
      if (cle === 'C') { faites[1].style.visibility = ''; if (coupes[1]) coupes[1].setAttribute('width', (4 + 0.25 * ondes[1].largeur).toFixed(2)); }
    });
  }
  function diagImage(maintenant, ecoule, index, inspi, son, textes, vague, ligne, reste) {
    var d = DIAG; if (!d) return;
    var ev = [];
    if (d.index !== -1 && index !== d.index) ev.push('ÉTAPE');
    if (d.inspi !== null && inspi !== d.inspi) ev.push(inspi ? 'inspire' : 'expire');
    d.index = index; d.inspi = inspi;
    var info = { t: ecoule, ev: ev.join('+'), calc: son + textes + vague + ligne + reste, son: son, textes: textes, vague: vague, ligne: ligne };
    if (d.prec) {
      var ecart = maintenant - d.prec;
      d.ecarts.push(ecart); if (d.ecarts.length > 900) d.ecarts.shift();
      // l'écart entre l'image d'avant et celle-ci = le calcul et le dessin de l'image d'avant
      if (ecart > 34) {
        d.pires.push({ ecart: ecart, avant: d.precInfo });
        d.pires.sort(function (a, b) { return b.ecart - a.ecart; }); if (d.pires.length > 6) d.pires.length = 6;
      }
      if (d.suivi) { d.suivi.ecarts.push(ecart); if (d.suivi.ecarts.length >= 12) d.suivi = null; }
    }
    if (d.essaiEnCours) { info.ev = 'ESSAI ' + d.essaiEnCours; ev.push('ESSAI'); d.essaiEnCours = null; }
    if (ev.indexOf('ÉTAPE') >= 0 || ev.indexOf('ESSAI') >= 0) { d.suivi = { info: info, ecarts: [] }; d.etapes.push(d.suivi); if (d.etapes.length > 6) d.etapes.shift(); }
    d.prec = maintenant; d.precInfo = info;
    if (maintenant - d.majA > 500) { d.majA = maintenant; diagAfficher(); }
  }
  function diagAfficher() {
    var d = DIAG, el = document.getElementById('diag'); if (!d || !el) return;
    var tri = d.ecarts.slice().sort(function (a, b) { return a - b; }), med = tri.length ? tri[Math.floor(tri.length / 2)] : 0;
    var chrome = (navigator.userAgent.match(/Chrome\/(\d+)/) || [])[1] || '?';
    var toile = document.getElementById('toileVague');
    var l = ['DIAGNOSTIC · Chrome ' + chrome + ' · écran ' + innerWidth + '×' + innerHeight + ' ×' + (window.devicePixelRatio || 1).toFixed(2) +
      (toile ? ' · vague ' + toile.width + '×' + toile.height : '') + ' · son ' + (Baton.actif && etat.seance && etat.seance.sonAutorise ? 'oui' : 'non'),
      'image normale : ' + diagMs(med) + ' ms entre deux images'];
    var grands = d.pires.filter(function (p) { return p.ecart > 300; });
    if (grands.length) l.splice(1, 0, '⚠ GRAND ARRÊT : ' + grands.map(function (p) { return diagMs(p.ecart) + ' ms à ' + diagSec(p.avant.t); }).join(', '));
    if (d.etapes.length) {
      l.push("Essais et changements d'étape :");
      d.etapes.forEach(function (e) { l.push(' ' + diagSec(e.info.t) + (e.info.ev && e.info.ev.indexOf('ESSAI') === 0 ? ' ' + e.info.ev : ' CHANGEMENT') + ' : écarts suivants ' + e.ecarts.map(diagMs).join(' · ') + ' ms | ' + diagCalcul(e.info)); var so = diagSonAutour(e.info.t); if (so) l.push('   son : ' + so); });
    }
    if (d.pires.length) {
      l.push('Pires écarts :');
      d.pires.forEach(function (p) { l.push(' ' + diagMs(p.ecart) + ' ms à ' + diagSec(p.avant.t) + (p.avant.ev ? ' [' + p.avant.ev + ']' : '') + " — image d'avant : " + diagCalcul(p.avant)); });
    }
    if (d.longues.length) {
      l.push('Longues images (navigateur) :');
      d.longues.forEach(function (x) { l.push(' ' + diagMs(x.duree) + ' ms à ' + diagSec(x.t) + ' : script ' + diagMs(x.script) + ' · style+mise en page+dessin ' + diagMs(x.dessin) + (x.qui ? ' (' + x.qui + ')' : '')); });
    } else if (d.loafAbsent) l.push('(mesure « longues images » indisponible sur ce téléphone)');
    var lents = d.son.filter(function (x) { return x.ms > 4; }).sort(function (a, b) { return b.ms - a.ms; }).slice(0, 4);
    if (lents.length) l.push('Son, actions les plus longues : ' + lents.map(function (x) { return x.quoi + ' ' + diagMs(x.ms) + ' ms à ' + diagSec(x.t); }).join(' · '));
    el.textContent = l.join('\n');
  }
  try {
    new PerformanceObserver(function (liste) {
      liste.getEntries().forEach(function (x) {
        if (!DIAG || !etat.seance || x.duration < 50 || tempsEcoule(etat.seance, x.startTime) < 0) return;
        var script = 0, qui = '', plus = 0;
        (x.scripts || []).forEach(function (sc) { script += sc.duration; if (sc.duration > plus) { plus = sc.duration; qui = String(sc.sourceFunctionName || sc.invoker || '').slice(0, 40); } });
        DIAG.longues.push({ t: tempsEcoule(etat.seance, x.startTime), duree: x.duration, script: script,
          dessin: x.styleAndLayoutStart ? x.startTime + x.duration - x.styleAndLayoutStart : 0, qui: qui });
        DIAG.longues.sort(function (a, b) { return b.duree - a.duree; }); if (DIAG.longues.length > 5) DIAG.longues.length = 5;
      });
    }).observe({ type: 'long-animation-frame', buffered: false });
  } catch (_) { setTimeout(function () { if (DIAG) DIAG.loafAbsent = true; }, 0); }

  function animer(maintenant) {
    var s = etat.seance;
    if (!s || etat.ecran !== 'seance') return;
    var ecoule = tempsEcoule(s, maintenant);
    var total = R.dureePlan(s.plan);

    if (ecoule < 0) {
      animerPreparation(s, -ecoule);
      s.image = requestAnimationFrame(animer);
      return;
    }
    if (!s.commencee) {
      s.commencee = true;
      document.getElementById('sceneVague').style.opacity = '';
      document.getElementById('phaseTitre').classList.remove('compte');
    }

    var D0 = performance.now();
    Baton.synchroniser({ ecoule: ecoule, plan: s.plan, debutInspire: s.debutInspire, enPause: s.enPause, sonAutorise: s.sonAutorise });
    var D1 = performance.now();

    var reste = Math.max(0, total - ecoule);
    if (reste <= 0) {
      arreterSeance();
      montrerToast('Séance terminée.');
      return;
    }

    var r = R.rythmeA(s.plan, ecoule);
    var inspiration = R.estInspiration(s.plan, ecoule, s.debutInspire);
    ecrire('phaseTitre', inspiration ? 'Inspire' : 'Expire');
    ecrire('phaseConsigne', R.consigne(s.plan, ecoule, inspiration));
    document.getElementById('phaseCompte').textContent = R.resteDePhase(s.plan, ecoule, s.debutInspire).toFixed(1) + ' s';
    document.getElementById('rythme').textContent = texteRythme(s.plan, r);
    var D2 = performance.now();

    // Sa ligne aquarelle ; le lotus suit le trait, au milieu de l'écran, posé juste un peu au-dessus
    var hauteur = LigneVague.dessiner(document.getElementById('toileVague'), s.plan, ecoule, s.debutInspire);
    var lotus = document.getElementById('lotus');
    var echelle = 0.82 + 0.18 * R.ampleur(s.plan, ecoule, s.debutInspire);
    lotus.style.top = (hauteur * 100).toFixed(3) + '%';
    lotus.style.transform = 'translate(-50%,' + (-50 - LOTUS_REPOS) + '%) scale(' + echelle.toFixed(4) + ')';
    var D3 = performance.now();

    // L'onde du temps se colore jusqu'au bout de la séance ; avec plusieurs étapes, les vagues se colorent l'une après l'autre.
    // La couleur est découpée (clipPath) pile à la largeur du temps écoulé : la largeur suit le temps exactement, quelle que
    // soit la hauteur des vagues (29 nov. 2026 ; avant, une longueur de trait — en retard sur les pentes raides).
    var faites = app.querySelectorAll('.onde-faite'), coupes = app.querySelectorAll('.onde-coupe'), ondes = s.ondes || [{ debut: 0, duree: total }];
    for (var k = 0; k < faites.length && k < ondes.length; k++) {
      var part = Math.max(0, Math.min(1, (ecoule - ondes[k].debut) / ondes[k].duree));
      faites[k].style.visibility = (k === 0 || part > 0) ? '' : 'hidden';
      if (coupes[k]) coupes[k].setAttribute('width', (4 + part * (ondes[k].largeur || 1000)).toFixed(2));
    }
    // plusieurs étapes : le rythme de l'étape en cours plus foncé, la perle qui avance dessus (même épaisseur de trait partout)
    var perle = document.getElementById('ondePerle');
    if (perle && ondes.length > 1) {
      var enCours = Math.max(0, R.rythmeA(s.plan, ecoule).index || 0);
      var rythmes = app.querySelectorAll('.onde-rythme');
      for (var j = 0; j < ondes.length; j++) {
        var marque = j === enCours;
        if (rythmes[j]) rythmes[j].classList.toggle('en-cours', marque);
      }
      // la perle se place par le calcul, sans rien mesurer : au changement d'étape, mesurer la nouvelle vague faisait
      // « freezer » le téléphone (29 nov. 2026). La zone a exactement la taille du dessin (1000 × 20) : on place en %.
      var o = ondes[enCours], u = Math.max(0, Math.min(1, (ecoule - o.debut) / o.duree)) * o.largeur;
      var phasePerle = ((u / o.onde + o.depart) % 1 + 1) % 1;
      perle.style.left = ((o.x + u) / 10).toFixed(3) + '%';
      perle.style.top = (hauteurOnde(phasePerle, o.partInspire) * 5).toFixed(3) + '%';
    }

    diagEssais(s, ecoule, ondes, faites, coupes);
    var D4 = performance.now();
    var secondes = Math.ceil(reste);
    document.getElementById('minuteur').textContent = Math.floor(secondes / 60) + ':' + String(secondes % 60).padStart(2, '0');
    diagImage(maintenant, ecoule, r.index || 0, inspiration, D1 - D0, D2 - D1, D3 - D2, D4 - D3, performance.now() - D4);

    s.image = requestAnimationFrame(animer);
  }

  // Appli réduite, appel, écran éteint : la séance se met en pause (Yoann, 28 nov. 2026) ; on la reprend avec le bouton lecture.
  function mettreEnPause() {
    if (etat.ecran === 'seance' && etat.seance && !etat.seance.enPause) basculerPause();
  }
  window.MonOxygenePause = mettreEnPause; // appelé aussi par l'appli Android quand elle passe en arrière-plan
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') mettreEnPause();
    else if (etat.ecran === 'seance') demanderVerrou();
  });
  window.addEventListener('pagehide', mettreEnPause);

  // Bouton (ou geste) « retour » d'Android : il ne fait jamais quitter l'appli (Yoann, 28 nov. 2026).
  // Il ferme la fenêtre ouverte, revient à la page d'avant dans les explications, met la séance en pause ;
  // sur l'écran des réglages, il ne fait rien. Il passe par les mêmes actions que les boutons de l'écran.
  window.MonOxygeneRetour = function () {
    var faire = function (nom) { var b = document.createElement('button'); b.setAttribute('data-action', nom); action(b); };
    if (etat.etapesOuvert && !etat.plusOuvert) faire('fermer-etapes');
    else if (etat.signalementOuvert && etat.plusOuvert) faire('fermer-signalement');
    else if (etat.quiOuvert && etat.plusOuvert) faire('fermer-qui');
    else if (etat.plusOuvert) faire('fermer-plus');
    else if (etat.ecran === 'seance') mettreEnPause();
    else if (etat.ecran === 'intro') {
      if (etat.diapo > 0) faire('precedent');
      else if (etat.relecture) faire('fermer-intro');
    }
    return true;
  };

  // ---------- Réglages ----------

  function changerReglage(cle, sens) {
    var r = etat.reglages;
    if (cle === 'durationMin') r.durationMin = R.bornes(r.durationMin + sens, 1, 20);
    else r[cle] = R.bornes(r[cle] + sens, 2, 8);
  }

  // Une étape compte toujours un nombre entier de respirations (inspire + expire) : le rythme change à la fin
  // d'une respiration, au creux de la vague, jamais au milieu d'un souffle (Yoann, 28 nov. 2026).
  function caleSurCycles(e) {
    var cycle = Math.max(4, Number(e.inhaleSec || 5) + Number(e.exhaleSec || 5));
    var secondes = Math.round(Number(e.durationMin || 0) * 60);
    var n = R.bornes(Math.round(secondes / cycle), 1, Math.floor(1200 / cycle));
    e.durationMin = n * cycle / 60;
    return e;
  }

  function changerEtape(index, cle, sens) {
    var e = etat.reglages.etapes[index];
    if (!e) return;
    if (cle === 'durationMin') {
      // La durée d'une étape avance d'un cycle complet (inspire + expire) à la fois.
      var cycle = Math.max(4, Number(e.inhaleSec || 5) + Number(e.exhaleSec || 5));
      var actuelle = Math.max(cycle, Math.round(Number(e.durationMin || 0) * 60));
      e.durationMin = R.bornes(actuelle + (sens > 0 ? cycle : -cycle), cycle, 1200) / 60;
    } else {
      e[cle] = R.bornes(e[cle] + sens, 2, 8);
    }
    caleSurCycles(e);
    etat.reglages.durationMin = dureeTotaleEtapes(etat.reglages.etapes) / 60;
  }

  function choisirPreselection(id) {
    var r = etat.reglages;
    for (var i = 0; i < PRESELECTIONS.length; i++) {
      var p = PRESELECTIONS[i];
      if (p.id !== id) continue;
      // en revenant de Personnaliser : la durée d'avant (pas le total des étapes)
      if (r.mode === 'perso') r.durationMin = r.dureeAvantPerso || Math.max(1, Math.min(20, Math.round(r.durationMin)));
      r.mode = p.mode;
      if (p.mode === 'simple') { r.inhaleSec = p.inspire; r.exhaleSec = p.expire; }
    }
  }

  // ---------- Événements ----------

  function action(cible) {
    var a = cible.getAttribute('data-action');
    var d = cible.dataset;
    switch (a) {
      case 'installer': installer(); return;
      case 'ouvrir': etat.ecran = 'intro'; break;
      case 'precedent': if (etat.diapo > 0) etat.diapo--; break;
      case 'suivant':
        if (etat.diapo === DIAPOS.length - 1) {
          try { localStorage.setItem('mon-oxygene-intro-seen', '1'); } catch (_) {}
          etat.ecran = 'reglages';
          etat.relecture = false;
        } else etat.diapo++;
        break;
      case 'diapo': etat.diapo = Number(d.index); break;
      case 'relire': etat.diapo = Number(d.index); etat.relecture = true; etat.ecran = 'intro'; break;
      case 'fermer-intro': etat.relecture = false; etat.ecran = 'reglages'; break;
      case 'pas': if (!Plus.actif) return ouvrirPlus(); changerReglage(d.cle, Number(d.sens)); break;
      case 'debut': if (!Plus.actif) return ouvrirPlus(); etat.reglages.startWithInhale = d.valeur === 'inspire'; break;
      case 'preselection': if (!Plus.actif) return ouvrirPlus(); choisirPreselection(d.id); break;
      case 'perso':
        if (!Plus.actif) return ouvrirPlus();
        // on garde la durée choisie avant, pour la retrouver en revenant sur un préréglage
        if (etat.reglages.mode !== 'perso') etat.reglages.dureeAvantPerso = etat.reglages.durationMin;
        etat.reglages.mode = 'perso';
        etat.reglages.durationMin = dureeTotaleEtapes(etat.reglages.etapes) / 60;
        etat.etapesOuvert = true; // les étapes s'ouvrent en grand (29 nov. 2026)
        break;
      case 'ouvrir-etapes': if (!Plus.actif) return ouvrirPlus(); etat.etapesOuvert = true; break;
      case 'fermer-etapes': etat.etapesOuvert = false; break;
      case 'etape-pas': changerEtape(Number(d.index), d.cle, Number(d.sens)); enregistrerEtapes(); break;
      case 'etape-retirer':
        if (etat.reglages.etapes.length > 2) etat.reglages.etapes.splice(Number(d.index), 1);
        etat.reglages.durationMin = dureeTotaleEtapes(etat.reglages.etapes) / 60;
        enregistrerEtapes();
        break;
      case 'etape-ajouter':
        etat.reglages.etapes.push({ durationMin: 1, inhaleSec: 5, exhaleSec: 5 });
        etat.defilementEtapes = 1e6;
        etat.defilementGrand = 1e6; // la grande fenêtre montre aussi la nouvelle étape
        enregistrerEtapes();
        etat.reglages.durationMin = dureeTotaleEtapes(etat.reglages.etapes) / 60;
        break;
      case 'baton-basculer':
        Baton.basculer();
        if (etat.seance) Baton.relancer();
        break;
      case 'commencer': commencerSeance(); return;
      case 'pause': basculerPause(); return;
      case 'arreter': arreterSeance(); return;
      case 'plus-requis':
      case 'ouvrir-plus': return ouvrirPlus();
      case 'fermer-plus': etat.plusOuvert = false; etat.quiOuvert = false; etat.signalementOuvert = false; etat.messageCode = null; break;
      case 'ouvrir-qui': etat.quiOuvert = true; break;
      case 'ouvrir-signalement':
        etat.signalementOuvert = true;
        if (etat.signalement.statut !== 'envoi') etat.signalement.statut = null;
        break;
      case 'fermer-signalement': etat.signalementOuvert = false; break;
      case 'envoyer-signalement': envoyerSignalement(); return;
      case 'fermer-qui': etat.quiOuvert = false; break;
      case 'acheter': Plus.acheter(Plus.google.offres[Number(d.index)]); return;
      case 'restaurer': Plus.restaurer(); return;
      case 'gerer': Plus.gerer(); return;
      case 'activer-code': activerCode(); return;
      default: return;
    }
    afficher();
  }

  function ouvrirPlus() {
    etat.plusOuvert = true;
    etat.messageCode = null;
    afficher();
  }

  function activerCode() {
    var saisie = document.getElementById('codeCadeau');
    etat.codeSaisi = saisie ? saisie.value : etat.codeSaisi;
    Plus.activerCode(etat.codeSaisi).then(function (resultat) {
      etat.messageCode = resultat;
      if (resultat.ok) etat.codeSaisi = '';
      afficher();
    });
  }

  app.addEventListener('click', function (evenement) {
    var cible = evenement.target.closest('[data-action]');
    if (!cible || cible.disabled) return;
    // Un clic sur le voile ferme la fenêtre Plus, pas un clic à l'intérieur.
    if (cible.getAttribute('data-action') === 'fermer-signalement-fond') {
      if (evenement.target !== cible) return;
      etat.signalementOuvert = false;
      afficher();
      return;
    }
    if (cible.getAttribute('data-action') === 'fermer-etapes-fond') {
      if (evenement.target !== cible) return;
      etat.etapesOuvert = false;
      afficher();
      return;
    }
    if (cible.getAttribute('data-action') === 'fermer-qui-fond') {
      if (evenement.target !== cible) return;
      etat.quiOuvert = false;
      afficher();
      return;
    }
    if (cible.getAttribute('data-action') === 'fermer-plus-fond') {
      if (evenement.target !== cible) return;
      etat.plusOuvert = false;
      etat.quiOuvert = false;
      etat.signalementOuvert = false;
      etat.messageCode = null;
      afficher();
      return;
    }
    action(cible);
  });

  // la place du défilement de la liste des étapes (Personnaliser), gardée d'un affichage à l'autre
  app.addEventListener('scroll', function (evenement) {
    if (evenement.target.classList && evenement.target.classList.contains('etapes')) { etat.defilementEtapes = evenement.target.scrollTop; fonduListe(evenement.target); }
    if (evenement.target.classList && evenement.target.classList.contains('g-etapes')) { etat.defilementGrand = evenement.target.scrollTop; fonduListe(evenement.target); }
  }, true);

  app.addEventListener('input', function (evenement) {
    var cible = evenement.target;
    if (cible.classList.contains('baton-volume')) {
      Baton.changerVolume(Number(cible.value) / 100);
      cible.style.setProperty('--rempli', cible.value + '%');
      var etiquette = app.querySelector('.baton-pourcent');
      if (etiquette) etiquette.innerHTML = Math.round(Baton.volume * 100) + '&nbsp;%';
    } else if (cible.id === 'codeCadeau') {
      etat.codeSaisi = cible.value;
    } else if (cible.id === 'signalementTexte') {
      etat.signalement.texte = cible.value;
      if (etat.signalement.statut === 'vide' || etat.signalement.statut === 'envoye') {
        etat.signalement.statut = null;
        var ligne = app.querySelector('.signalement-message');
        if (ligne) { ligne.className = 'signalement-message vide'; ligne.innerHTML = '&nbsp;'; }
      }
    } else if (cible.id === 'signalementContact') {
      etat.signalement.contact = cible.value;
    }
  });

  app.addEventListener('keydown', function (evenement) {
    if (evenement.target.id === 'codeCadeau' && evenement.key === 'Enter') activerCode();
  });
  document.addEventListener('keydown', function (evenement) {
    if (evenement.key === 'Escape' && etat.etapesOuvert) { etat.etapesOuvert = false; afficher(); return; }
    if (evenement.key === 'Escape' && etat.signalementOuvert) { etat.signalementOuvert = false; afficher(); return; }
    if (evenement.key === 'Escape' && etat.quiOuvert) { etat.quiOuvert = false; afficher(); return; }
    if (evenement.key === 'Escape' && etat.plusOuvert) { etat.plusOuvert = false; afficher(); }
    if ((evenement.key === 'Enter' || evenement.key === ' ') && evenement.target.classList && evenement.target.classList.contains('carte-qui')) { evenement.preventDefault(); action(evenement.target); }
  });

  // Achats ou code cadeau : les réglages et la fenêtre Plus se mettent à jour (pas pendant une séance).
  Plus.surChangement(function () {
    if (etat.ecran === 'reglages' || etat.plusOuvert) {
      var saisie = document.getElementById('codeCadeau');
      if (saisie) etat.codeSaisi = saisie.value;
      var ecrit = document.getElementById('signalementTexte');
      if (ecrit) etat.signalement.texte = ecrit.value;
      afficher();
    }
  });

  // ---------- Installation de la version web ----------

  window.addEventListener('beforeinstallprompt', function (evenement) {
    evenement.preventDefault();
    etat.installation = evenement;
    if (etat.ecran === 'accueil') afficher();
  });
  window.addEventListener('appinstalled', function () {
    etat.installation = null;
    montrerToast('Mon Oxygène est installé sur ton appareil.');
  });

  function installer() {
    if (etat.installation) {
      var invite = etat.installation;
      invite.prompt();
      invite.userChoice.then(function (choix) {
        if (choix.outcome === 'accepted') {
          etat.installation = null;
          montrerToast('Installation lancée.');
        }
      });
      return;
    }
    montrerToast(estIOS ? 'Safari → Partager → Ajouter à l’écran d’accueil' : 'Menu du navigateur → Installer l’application');
  }

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('./sw.js').catch(function () {}); });
  }

  // Verrouille le paysage quand l'appli web est installée (le navigateur l'ignore sinon).
  function verrouillerPaysage() {
    try {
      if (dansAppli && screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(function () {});
    } catch (_) {}
  }
  verrouillerPaysage();
  document.addEventListener('pointerdown', verrouillerPaysage, { once: true, passive: true });

  afficher();
})();
