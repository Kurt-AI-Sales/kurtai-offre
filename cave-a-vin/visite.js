// The tour: one idea a screen, one thing shown large. faire(id, root, url) draws a scene in root and gives render(t).
window.W ||= {};
W.durees = [['doubt', 9.5], ['shelf', 13], ['duck', 16], ['where', 9], ['resto', 15], ['buy', 13], ['empties', 11], ['end', 8.5]];
W.faire = (() => {
  const U = (t, a, d) => Math.max(0, Math.min(1, (t - a) / d)), O = (p) => 1 - (1 - p) ** 3, S = (p) => p * p * (3 - 2 * p), L = (a, b, p) => a + (b - a) * p;
  const X = {};
  const fond = '<div class="ground v-fond"></div>';
  const titre = (k, n, a, b) => '<div class="words v-titre ' + k + '">' + (n ? '<p class="v-num">' + n + '</p>' : '') + '<h2 class="line">' + a + '</h2>' + (b ? '<p class="sub">' + b + '</p>' : '') + '</div>';
  // comes in from below at a, leaves at b
  const vue = (el, t, a, b = 1e9, dy = 46) => { const i = O(U(t, a, 0.6)), o = S(U(t, b, 0.35)), v = i * (1 - o); el.style.opacity = v; el.style.visibility = v > 0.001 ? 'visible' : 'hidden'; el.style.translate = '0 ' + (dy * (1 - i) - 20 * o) + 'px'; return v; };
  const doigt = (el, t, at, x, y) => { const v = S(U(t, at - 0.7, 0.3)) * (1 - S(U(t, at + 0.35, 0.3))), p = Math.max(0, 1 - Math.abs(t - at) / 0.16); el.style.opacity = v; el.style.transform = 'translate(' + (x - 75) + 'px,' + (y - 75) + 'px) scale(' + (1 - 0.24 * p) + ')'; };
  const presse = (el, t, at) => { el.style.scale = 1 - 0.035 * Math.max(0, 1 - Math.abs(t - at) / 0.16); };
  const Q = (r) => (s) => r.querySelector(s), QA = (r) => (s) => [...r.querySelectorAll(s)];

  X.doubt = (r, u) => {
    r.insertAdjacentHTML('beforeend', '<div class="ground"></div><img class="v-plein" src="' + u('rack.webp') + '" alt=""><i class="v-rond"></i><div class="v-voile"></div>'
      + '<div class="words v-d1" style="left:80px;right:80px;top:1250px;text-align:center"><h1 class="line" style="font-size:176px">Cave à vin</h1></div>'
      + '<div class="words v-d2" style="left:80px;right:80px;top:1230px;text-align:center"><h2 class="line">Laquelle ouvrir ce soir\u00A0?</h2><p class="sub">Cette app te le dit.</p></div>');
    const q = Q(r), B = [[222, 194], [429, 281], [134, 379], [523, 297], [422, 458]].map(([x, y]) => [(x * 2.074 - 150) * 1.0284, y * 2.133]), H = [0, 1.15, 2.3, 3.45, 4.6];
    return (t) => {
      let i = 0; while (i < 4 && t >= H[i + 1]) i++;
      const a = B[Math.max(0, i - 1)], b = B[i], p = i ? S(U(t, H[i], 0.5)) : 1, k = q('.v-rond');
      k.style.transform = 'translate(' + (L(a[0], b[0], p) - 98) + 'px,' + (L(a[1], b[1], p) - 98) + 'px)';
      const o = 1 - S(U(t, 3.7, 0.4)); q('.v-d1').style.opacity = o; vue(q('.v-d2'), t, 4.15);
    };
  };

  X.shelf = (r, u) => {
    const E = [[0.002, 0.625, 0.199, 0.266], [0.215, 0.603, 0.185, 0.261], [0.411, 0.633, 0.167, 0.2], [0.574, 0.666, 0.167, 0.209], [0.787, 0.703, 0.167, 0.206]];
    r.insertAdjacentHTML('beforeend', fond + titre('v-a', '1', 'Photographie tes bouteilles', 'L\'app lit les étiquettes.') + titre('v-b', '', 'L\'app connaît le vin')
      + '<div class="v-carte v-ca" style="top:760px"><img src="' + u('n-photo.webp') + '" alt="">' + E.map((e) => '<i class="v-cadre" style="left:' + e[0] * 900 + 'px;top:' + e[1] * 716.5 + 'px;width:' + e[2] * 900 + 'px;height:' + e[3] * 716.5 + 'px"></i>').join('') + '</div>'
      + '<div class="v-carte v-cb" style="top:580px"><img src="' + u('n-tete.webp') + '" alt=""></div>'
      + '<div class="v-carte v-c1" style="top:1190px;border-radius:32px"><img src="' + u('n-note.webp') + '" alt=""></div>'
      + '<div class="v-carte v-c2" style="top:1436px;width:420px;border-radius:32px"><img src="' + u('n-prix.webp') + '" alt=""></div>'
      + '<div class="v-carte v-c3" style="top:1436px;left:540px;width:450px;height:178px;border-radius:32px;padding:26px 36px"><p style="font-size:36px;color:var(--soft)">À boire</p><p class="v-nom" style="font-size:52px;white-space:nowrap">jusqu\'en 2029</p></div>');
    const q = Q(r), C = QA(r)('.v-cadre');
    return (t) => {
      vue(q('.v-a'), t, -1, 4.55); vue(q('.v-ca'), t, -0.7, 4.55); vue(q('.v-b'), t, 4.85); vue(q('.v-cb'), t, 4.85);
      C.forEach((c, i) => { const p = O(U(t, 1.5 + i * 0.5, 0.35)); c.style.opacity = p; c.style.scale = L(1.25, 1, p); });
      vue(q('.v-c1'), t, 5.35); vue(q('.v-c2'), t, 6.1); vue(q('.v-c3'), t, 7.2);
    };
  };

  X.duck = (r, u) => {
    r.insertAdjacentHTML('beforeend', fond + titre('v-a', '2', 'Dis ce que tu manges', 'Et ton prix, si tu veux.') + titre('v-b', '', 'Trois vins, le meilleur en premier') + titre('v-c', '', 'Il est prêt à boire ce soir')
      + '<div class="v-carte v-sombre v-ca" style="top:640px"><div><p class="v-label">Quel plat\u00A0?</p><div class="v-champ"><span class="v-mot"></span></div></div><div style="position:relative;height:248px"><img class="v-s4" src="' + u('n-s40.webp') + '" alt="" style="position:absolute;left:0;top:0;width:800px"><img class="v-s6" src="' + u('n-s60.webp') + '" alt="" style="position:absolute;left:0;top:0;width:800px"></div><div class="v-bouton">Trouve-moi un vin</div></div>'
      + [['n-v0', 'Monthélie 1er Cru', '2019', '16,4', 560], ['n-v1', 'Sotanum', '2018', '15,7', 890], ['n-v2', 'Côte-Rôtie Les Triotes', '2018', '15,1', 1220]].map((v, i) => '<div class="v-rang v-r' + i + '" style="top:' + v[4] + 'px"><img src="' + u(v[0] + '.webp') + '" alt=""><div>' + (i ? '' : '<span class="v-tag">Le meilleur ce soir</span>') + '<p class="v-nom">' + v[1] + '</p><p class="v-an">' + v[2] + '</p></div><p class="v-note">' + v[3] + '</p></div>').join('')
      + '<div class="v-carte v-cc" style="top:620px"><img src="' + u('n-carte0.webp') + '" alt=""></div><img class="v-doigt" src="' + u('touche.png') + '" alt="">');
    const q = Q(r), M = 'Magret de canard';
    return (t) => {
      vue(q('.v-a'), t, -1, 5.15); const f = q('.v-ca'); vue(f, t, -0.7, 5.15);
      const n = Math.round(M.length * U(t, 1.6, 1.3)); q('.v-mot').textContent = M.slice(0, n) + (t > 1.3 && t < 3.2 && (t * 1.8) % 1 < 0.6 ? '|' : '');
      const p = S(U(t, 3.3, 0.9)); q('.v-s4').style.opacity = p < 0.5 ? 1 : 0; q('.v-s6').style.opacity = p < 0.5 ? 0 : 1;
      const d = q('.v-doigt'); if (t < 4.55) { doigt(d, t, 9, 0, 0); d.style.opacity = S(U(t, 2.95, 0.3)) * (1 - S(U(t, 4.2, 0.25))); d.style.transform = 'translate(' + (L(482, 590, p) - 75) + 'px,1051px)'; } else doigt(d, t, 4.95, 540, 1382);
      presse(q('.v-bouton'), t, 4.95);
      vue(q('.v-b'), t, 5.5, 10); [0, 1, 2].forEach((i) => { const e = q('.v-r' + i); vue(e, t, 5.5 + i * 0.35, 10); if (i) e.style.opacity *= 1 - 0.55 * S(U(t, 6.3, 0.6)); else e.style.outline = L(0, 10, O(U(t, 6.3, 0.4))) + 'px solid var(--accent)'; });
      vue(q('.v-c'), t, 10.35); vue(q('.v-cc'), t, 10.35);
    };
  };

  X.where = (r, u) => {
    r.insertAdjacentHTML('beforeend', fond + titre('v-a', '3', 'L\'app te montre où elle est') + '<div class="v-carte v-ca" style="top:560px;left:130px;width:820px;height:1093px"><img src="' + u('c-photo.webp') + '" alt=""></div>');
    const q = Q(r), i = q('.v-ca img'); i.style.transformOrigin = '76.3% 95.9%';
    return (t) => { vue(q('.v-a'), t, -1); vue(q('.v-ca'), t, -0.7); i.style.scale = L(1, 2.1, S(U(t, 3, 1.6))); };
  };

  X.resto = (r, u) => {
    r.insertAdjacentHTML('beforeend', fond + titre('v-a', '4', 'Tu es au resto\u00A0?', 'Photographie la carte des vins.') + titre('v-b', '', 'L\'app choisit et vérifie le prix')
      + '<div class="v-carte v-ca" style="top:600px;left:150px;width:780px;height:1040px"><img src="' + u('n-menu.webp') + '" alt=""><i class="v-cadre" style="left:100px;top:250px;width:570px;height:58px;rotate:-2deg"></i></div>'
      + '<div class="v-carte v-r1" style="top:510px;left:130px;width:820px"><img src="' + u('n-r1.webp') + '" alt=""></div><div class="v-carte v-r2" style="top:1260px;left:130px;width:820px;border-radius:32px;padding:16px 10px 8px"><img src="' + u('n-r2.webp') + '" alt=""></div><div class="v-carte v-r3" style="top:1524px;left:130px;width:820px;border-radius:32px"><img src="' + u('n-r3.webp') + '" alt=""></div>');
    const q = Q(r);
    return (t) => {
      vue(q('.v-a'), t, -1, 4); vue(q('.v-ca'), t, -0.7, 4); const p = O(U(t, 2.6, 0.4)), c = q('.v-cadre'); c.style.opacity = p; c.style.scale = L(1.15, 1, p);
      vue(q('.v-b'), t, 4.3); vue(q('.v-r1'), t, 4.3); vue(q('.v-r2'), t, 5.3); vue(q('.v-r3'), t, 7);
    };
  };

  X.buy = (r, u) => {
    r.insertAdjacentHTML('beforeend', fond + titre('v-a', '5', 'Une offre par mail\u00A0?', 'Colle-la dans l\'app.') + titre('v-b', '', 'L\'app tranche pour toi')
      + '<div class="v-carte v-mail v-ca" style="top:640px"><p class="v-objet">Offre de Noël</p><p>Clos des Cessieux 2023, 45 €</p><p>Saint-Péray Version 2024, 22 €</p><p>Bordeaux Supérieur 2020, 9 €</p></div>'
      + '<div class="v-verdict v-v0" style="top:560px"><span class="v-tag" style="font-size:44px">J\'achète</span><p class="v-nom" style="font-size:64px">Clos des Cessieux 2023</p><p style="font-size:46px;line-height:1.35;margin-top:18px">Rare, et sous son prix habituel.</p><p style="font-size:52px;font-weight:700;margin-top:22px">Prends-en 3, à 45 €</p></div>'
      + '<div class="v-verdict v-non v-v1" style="top:1060px"><p class="v-nom">Saint-Péray Version</p><b>Je laisse</b></div><div class="v-verdict v-non v-v2" style="top:1240px"><p class="v-nom">Bordeaux Supérieur</p><b>Je laisse</b></div>');
    const q = Q(r);
    return (t) => { vue(q('.v-a'), t, -1, 3.1); vue(q('.v-ca'), t, -0.7, 3.1); vue(q('.v-b'), t, 3.4); vue(q('.v-v0'), t, 3.4); vue(q('.v-v1'), t, 4.5); vue(q('.v-v2'), t, 4.9); };
  };

  X.empties = (r, u) => {
    r.insertAdjacentHTML('beforeend', fond + titre('v-a', '6', 'Le dîner est fini\u00A0?', 'Photographie les bouteilles vides.') + titre('v-b', '', 'Elles sortent de ta cave')
      + [80, 400, 720].map((x, i) => '<img class="v-bout" src="' + u('n-b' + i + '.webp') + '" alt="" style="left:' + x + 'px">').join('')
      + '<div class="words v-compte" style="gap:10px"><p class="v-chiffre">422</p><p class="sub">bouteilles en cave</p></div>');
    const q = Q(r), B = QA(r)('.v-bout'), n = q('.v-chiffre');
    return (t) => {
      vue(q('.v-a'), t, -1, 3.4); B.forEach((b, i) => { vue(b, t, -0.7 + i * 0.18, 3.4 + i * 0.12); });
      vue(q('.v-b'), t, 3.9); vue(q('.v-compte'), t, 3.9); const v = String(426 - Math.min(4, Math.floor(4.999 * U(t, 4.9, 1.8)))); if (n.textContent !== v) n.textContent = v;
    };
  };

  X.end = (r, u, mail) => {
    r.insertAdjacentHTML('beforeend', '<div class="ground"></div><img src="' + u('rack-fin.webp') + '" alt="" style="position:absolute;left:0;top:-180px;width:1080px;height:1440px"><i class="v-rond"></i><div class="v-panneau"></div>'
      + '<div class="words v-e1" style="left:60px;right:60px;top:1290px;text-align:center;gap:6px"><h2 class="line" style="font-size:132px">Cave à vin</h2><p class="sub" style="font-size:42px;color:color-mix(in srgb, var(--second) 78%, var(--ground))">Created by KurtAI</p></div>'
      + '<div class="words v-e2" style="left:60px;right:60px;top:1535px;text-align:center;gap:8px"><p class="sub" style="font-size:56px;font-weight:700;color:var(--accent)">Ce skill t\'intéresse\u00A0? Écris-nous.</p>' + (mail ? '<p class="sub">' + mail + '</p>' : '') + '</div>');
    const q = Q(r);
    return (t) => { const p = O(U(t, 0.5, 0.6)), k = q('.v-rond'); k.style.opacity = p; k.style.transform = 'translate(' + (824 - 98) + 'px,' + (1201 - 98 - 20) + 'px) scale(' + L(1.8, 0.85, p) + ')'; vue(q('.v-e1'), t, -0.4); vue(q('.v-e2'), t, 1.3); };
  };
  // a scene with less in it sits lower, so that the frame stays balanced
  const BAS = { shelf: 40, duck: 80, where: 40, buy: 150, empties: 130 };
  return (id, r, u, o) => { const s = document.createElement('div'); s.className = 'v-scene'; s.style.transform = 'translateY(' + (BAS[id] || 0) + 'px)'; r.append(s); return X[id](s, u, o); };
})();
