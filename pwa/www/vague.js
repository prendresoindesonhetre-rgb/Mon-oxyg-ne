// La ligne de la séance : SON dessin de vague (assets/vague-fine.png), dessiné colonne par colonne sur un canvas.
// La montée de son dessin = l'inspiration, la descente = l'expiration, chacune étirée selon sa durée ;
// toujours le même nombre de vagues à l'écran, et le trait garde son épaisseur dans les pentes.
(function () {
  'use strict';

  var R = window.Respiration;
  // Repères mesurés sur son image : premier creux, sommet, second creux (x), leurs hauteurs (y), bande du trait (y0 → y1).
  var VAGUE = { creux1: 574, sommet: 1070, creux2: 1583, yCreux1: 497.75, ySommet: 217.39, yCreux2: 501.87, y0: 190, y1: 525 };
  // Hauteur du milieu du trait, colonne par colonne, du premier creux au second.
  var PROFIL = [497.7,497.7,497.7,497.7,497.6,497.6,497.5,497.5,497.4,497.4,497.3,497.2,497.1,497,496.9,496.8,496.7,496.7,496.6,496.5,496.4,496.2,496.1,496,495.9,495.8,495.6,495.5,495.4,495.2,495.1,494.9,494.8,494.6,494.4,494.2,494,493.8,493.6,493.4,493.2,493.1,492.9,492.6,492.4,492.3,492,491.8,491.5,491.2,491,490.7,490.4,490.1,489.8,489.5,489.2,488.9,488.6,488.3,488,487.7,487.3,487,486.6,486.2,485.9,485.6,485.2,484.8,484.4,484,483.6,483.2,482.8,482.4,482,481.6,481.2,480.8,480.4,479.9,479.5,479,478.6,478.1,477.6,477.2,476.7,476.3,475.8,475.4,474.9,474.4,473.9,473.3,472.8,472.2,471.7,471.1,470.6,470.1,469.5,469,468.4,467.9,467.4,466.8,466.2,465.6,465,464.4,463.8,463.2,462.6,462.1,461.5,460.9,460.3,459.7,459.1,458.4,457.8,457.1,456.4,455.8,455.1,454.4,453.7,453,452.3,451.6,450.9,450.1,449.4,448.6,447.8,447.1,446.4,445.7,445,444.2,443.5,442.7,442,441.2,440.4,439.6,438.7,438,437.2,436.4,435.6,434.8,434,433.2,432.4,431.5,430.7,429.9,429.1,428.2,427.3,426.5,425.7,424.8,424,423.1,422.2,421.3,420.5,419.6,418.8,417.8,416.9,416,415.1,414.1,413.2,412.2,411.3,410.4,409.5,408.6,407.7,406.7,405.8,404.9,404,403.1,402.1,401.2,400.2,399.2,398.2,397.2,396.3,395.3,394.4,393.4,392.4,391.4,390.4,389.4,388.5,387.5,386.5,385.6,384.6,383.5,382.4,381.4,380.5,379.6,378.6,377.6,376.6,375.5,374.5,373.5,372.6,371.6,370.5,369.5,368.5,367.5,366.5,365.5,364.5,363.6,362.7,361.7,360.7,359.7,358.6,357.6,356.6,355.6,354.6,353.6,352.6,351.6,350.6,349.6,348.6,347.6,346.7,345.7,344.7,343.8,342.8,341.9,341,340.1,339.2,338.2,337.2,336.3,335.4,334.5,333.6,332.7,331.8,330.8,329.9,329,328.2,327.2,326.3,325.5,324.6,323.8,322.9,322,321.1,320.1,319.2,318.3,317.4,316.5,315.7,314.9,314,313.2,312.3,311.4,310.6,309.7,308.9,308,307.2,306.3,305.4,304.6,303.8,302.9,302.1,301.2,300.4,299.7,298.9,298,297.3,296.5,295.7,294.9,294,293.2,292.5,291.7,291,290.2,289.4,288.6,287.8,287.1,286.3,285.6,284.8,284,283.4,282.7,282,281.2,280.5,279.7,278.9,278.2,277.4,276.6,275.9,275.3,274.6,273.9,273.2,272.5,271.9,271.2,270.6,269.9,269.3,268.7,268,267.4,266.7,266,265.4,264.8,264.2,263.5,262.9,262.3,261.6,261,260.4,259.8,259.3,258.7,258.1,257.4,256.7,256.1,255.5,254.9,254.4,253.9,253.4,252.8,252.3,251.8,251.4,250.9,250.4,249.8,249.3,248.7,248.2,247.6,247,246.6,246.1,245.7,245.3,244.8,244.3,243.9,243.4,242.9,242.5,242,241.5,241,240.5,240,239.5,239.1,238.7,238.3,237.9,237.5,237.2,236.7,236.4,236,235.6,235.2,234.8,234.4,234.1,233.7,233.4,233,232.8,232.4,232,231.6,231.2,230.8,230.5,230.3,230,229.7,229.4,229.1,228.9,228.5,228.2,227.9,227.7,227.4,227.1,226.8,226.5,226.3,226,225.8,225.5,225.3,225.1,224.8,224.5,224.2,224,223.8,223.6,223.3,223.1,222.9,222.7,222.5,222.3,222.1,221.9,221.7,221.5,221.3,221.1,221,220.8,220.6,220.4,220.3,220.2,220.1,219.9,219.8,219.7,219.5,219.4,219.3,219.2,219.1,219,218.9,218.7,218.7,218.6,218.5,218.4,218.3,218.3,218.2,218.2,218.1,218.1,218,217.9,217.8,217.8,217.7,217.6,217.6,217.5,217.5,217.4,217.4,217.4,217.4,217.4,217.4,217.5,217.4,217.4,217.4,217.4,217.4,217.5,217.5,217.5,217.6,217.6,217.6,217.7,217.8,217.9,217.9,218,218.1,218.1,218.2,218.3,218.3,218.4,218.5,218.5,218.6,218.7,218.8,218.9,219,219.1,219.3,219.4,219.5,219.6,219.8,219.9,220,220.2,220.4,220.6,220.7,220.9,221.1,221.3,221.5,221.7,221.9,222.1,222.3,222.4,222.6,222.9,223.1,223.3,223.5,223.8,224,224.3,224.5,224.8,225.1,225.3,225.6,225.9,226.2,226.5,226.9,227.2,227.5,227.8,228.1,228.4,228.7,229.1,229.5,229.7,230,230.3,230.6,231,231.4,231.7,232,232.4,232.7,233.1,233.4,233.8,234.2,234.6,235,235.4,235.8,236.2,236.6,237,237.5,237.9,238.4,238.8,239.2,239.7,240.2,240.7,241.1,241.7,242.2,242.6,243.1,243.6,244.1,244.6,245,245.6,246.2,246.7,247.1,247.6,248.2,248.8,249.4,250,250.5,251.1,251.6,252.2,252.8,253.4,254,254.6,255.1,255.7,256.4,257.1,257.7,258.3,259,259.7,260.2,260.8,261.4,262.1,262.7,263.3,264,264.7,265.4,266.1,266.8,267.5,268.2,268.9,269.6,270.4,271,271.8,272.6,273.3,274.1,274.8,275.5,276.3,276.9,277.6,278.4,279.2,279.9,280.7,281.5,282.4,283.2,283.9,284.8,285.7,286.5,287.3,288.1,288.9,289.8,290.6,291.4,292.3,293.2,294,294.8,295.7,296.6,297.5,298.5,299.4,300.4,301.3,302.2,303.1,304,304.9,305.7,306.6,307.6,308.5,309.4,310.3,311.3,312.3,313.1,314,315,316,317.1,318.1,319.1,320,320.8,321.7,322.7,323.7,324.7,325.6,326.7,327.7,328.7,329.7,330.7,331.7,332.6,333.6,334.6,335.6,336.6,337.6,338.7,339.7,340.6,341.6,342.7,343.7,344.7,345.7,346.7,347.7,348.7,349.7,350.7,351.7,352.6,353.6,354.6,355.6,356.6,357.6,358.7,359.7,360.6,361.6,362.6,363.7,364.6,365.7,366.7,367.7,368.6,369.6,370.7,371.7,372.7,373.6,374.6,375.6,376.5,377.3,378.3,379.2,380.2,381.3,382.4,383.4,384.3,385.3,386.3,387.3,388.3,389.2,390.2,391.1,392,392.9,393.8,394.8,395.7,396.6,397.6,398.5,399.4,400.3,401.2,402.2,403.1,404.1,405.1,405.9,406.8,407.6,408.4,409.3,410.2,411,411.9,412.8,413.7,414.5,415.4,416.3,417.2,418.1,419,419.8,420.6,421.4,422.2,423,423.8,424.7,425.5,426.3,427.2,428,428.8,429.7,430.5,431.4,432.3,433.1,433.8,434.5,435.3,436,436.8,437.6,438.4,439.1,439.8,440.5,441.2,442,442.7,443.5,444.3,445,445.7,446.4,447.1,447.8,448.5,449.2,449.9,450.5,451.2,451.9,452.5,453.3,454,454.6,455.3,456,456.6,457.2,457.8,458.4,459.1,459.7,460.3,461,461.6,462.2,462.8,463.4,464,464.6,465.1,465.7,466.3,466.9,467.5,468,468.6,469.1,469.6,470.2,470.7,471.1,471.7,472.2,472.7,473.2,473.7,474.2,474.8,475.3,475.8,476.3,476.8,477.3,477.7,478.2,478.6,479,479.4,479.9,480.4,480.8,481.3,481.7,482.1,482.6,483,483.4,483.9,484.2,484.6,485,485.4,485.8,486.1,486.5,486.9,487.2,487.6,487.9,488.3,488.7,489,489.3,489.7,490,490.3,490.7,490.9,491.3,491.6,491.9,492.1,492.4,492.8,493.1,493.4,493.7,494,494.2,494.4,494.7,494.8,495,495.3,495.5,495.7,495.9,496.1,496.4,496.6,496.8,497.1,497.3,497.5,497.7,497.9,498.1,498.4,498.5,498.6,498.8,498.9,499.1,499.2,499.3,499.5,499.6,499.8,499.9,500,500.1,500.2,500.3,500.4,500.4,500.5,500.6,500.7,500.9,501,501.1,501.2,501.3,501.3,501.4,501.5,501.5,501.5,501.6,501.6,501.7,501.7,501.7,501.7,501.8,501.8,501.8,501.8,501.9,501.9];
  var NB_VAGUES = 4;          // vagues visibles à l'écran
  // La vague occupe AMPLEUR de la hauteur de l'écran (du sommet au creux). Sa place (HAUT) est calculée
  // par l'écran de séance pour que les écarts soient égaux (app.js, placerSeance) ; 34 % en attendant.
  var AMPLEUR = 0.37;          // choix de Yoann le 26 nov. 2026 (entre 34 % et 40 %), vu en mouvement
  var HAUT = 0.34, BAS = HAUT + AMPLEUR;

  var image = new Image();
  image.src = './assets/vague-fine.png';

  function hauteurProfil(xImage) { return PROFIL[Math.max(0, Math.min(PROFIL.length - 1, Math.round(xImage - VAGUE.creux1)))]; }
  function penteProfil(xImage) { return (hauteurProfil(xImage + 3) - hauteurProfil(xImage - 3)) / 6; }

  // Où en est le souffle à l'instant t : la colonne de son dessin et la vitesse de lecture du dessin.
  function point(plan, t, debutInspire) {
    var p = R.phaseA(plan, t, debutInspire);
    if (p.montee) return { x: VAGUE.creux1 + p.q * (VAGUE.sommet - VAGUE.creux1), yCreux: VAGUE.yCreux1, srcParSec: (VAGUE.sommet - VAGUE.creux1) / p.duree };
    return { x: VAGUE.sommet + p.q * (VAGUE.creux2 - VAGUE.sommet), yCreux: VAGUE.yCreux2, srcParSec: (VAGUE.creux2 - VAGUE.sommet) / p.duree };
  }
  // Quel instant correspond à un point de l'écran situé à dx pixels du milieu (où est le lotus) ?
  // Une vague (un cycle) prend toujours le quart de la largeur, même quand le rythme change d'une étape à l'autre
  // (Personnaliser) : on avance étape par étape, chacune à sa propre vitesse — la courbe glisse sans saut
  // (Yoann, 28 nov. 2026). Avec un seul rythme, c'est exactement le dessin d'avant.
  function instantPour(plan, t, dx, largeurCycle) {
    var i = R.rythmeA(plan, t).index, tt = t, reste = dx, e, vitesse, borne, dispo;
    for (var garde = 0; garde < 200; garde++) {
      e = plan[i]; vitesse = largeurCycle / (Number(e.inhaleSec) + Number(e.exhaleSec));
      if (reste >= 0) {
        borne = i < plan.length - 1 ? e.endSec : Infinity;
        dispo = (borne - tt) * vitesse;
        if (reste <= dispo) return tt + reste / vitesse;
        reste -= dispo; tt = borne; i++;
      } else {
        borne = i > 0 ? e.startSec : -Infinity;
        dispo = (tt - borne) * vitesse;
        if (-reste <= dispo) return tt + reste / vitesse;
        reste += dispo; tt = borne; i--;
      }
    }
    return tt;
  }
  function versEcran(yImage, yCreux, H) { return (HAUT + (yImage - VAGUE.ySommet) / (yCreux - VAGUE.ySommet) * (BAS - HAUT)) * H; }

  // Dessine la ligne sur le canvas ; renvoie la hauteur du trait au milieu (en fraction de la hauteur), pour le lotus.
  function dessiner(toile, plan, t, debutInspire) {
    var ratio = window.devicePixelRatio || 1;
    var W = Math.round(toile.clientWidth * ratio), H = Math.round(toile.clientHeight * ratio);
    if (toile.width !== W || toile.height !== H) { toile.width = W; toile.height = H; }
    var ctx = toile.getContext('2d');
    ctx.clearRect(0, 0, W, H);
    var largeurCycle = W / NB_VAGUES, milieu = W / 2;
    if (image.complete && image.naturalWidth) {
      var pas = Math.max(1, Math.round(2 * ratio));
      for (var x = 0; x < W; x += pas) {
        var instant = instantPour(plan, t, x + pas / 2 - milieu, largeurCycle);
        var rx = R.rythmeA(plan, instant), pps = largeurCycle / (rx.inhaleSec + rx.exhaleSec);
        var p = point(plan, instant, debutInspire);
        var yc = hauteurProfil(p.x), Y = versEcran(yc, p.yCreux, H);
        var sv = (BAS - HAUT) * H / (p.yCreux - VAGUE.ySommet);
        var largeurSrc = Math.max(0.5, p.srcParSec * pas / pps);
        var penteAvant = penteProfil(p.x), penteEcran = penteAvant * sv * p.srcParSec / pps;
        var sh = sv * Math.min(4, Math.sqrt(1 + penteEcran * penteEcran) / Math.sqrt(1 + penteAvant * penteAvant));
        ctx.drawImage(image, p.x - largeurSrc / 2, VAGUE.y0, largeurSrc, VAGUE.y1 - VAGUE.y0,
          x, Y + (VAGUE.y0 - yc) * sh, pas + 0.6, (VAGUE.y1 - VAGUE.y0) * sh);
      }
    }
    var pm = point(plan, t, debutInspire);
    return versEcran(hauteurProfil(pm.x), pm.yCreux, 1);
  }

  function placer(haut) { HAUT = haut; BAS = haut + AMPLEUR; }
  // Tablette debout : la vague garde la forme qu’elle a couchée (hauteur et nombre de vagues adaptés à la largeur).
  function regler(ampleur, nombre) { AMPLEUR = ampleur; NB_VAGUES = nombre; BAS = HAUT + AMPLEUR; api.ampleur = ampleur; }

  var api = window.LigneVague = { dessiner: dessiner, placer: placer, regler: regler, ampleur: AMPLEUR };
})();
