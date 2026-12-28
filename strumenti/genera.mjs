// Scrive tutte le pagine del sito a partire dai testi: node strumenti/genera.mjs
// Pagina iniziale: index.html (italiano) e <lingua>/index.html.
// Privacy e termini: privacy/index.html e terms/index.html (italiano e inglese insieme, sono gli
// indirizzi dati a Google Play), poi <lingua>/privacy/index.html e <lingua>/terms/index.html.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LINGUE, TESTI } from './testi.mjs';
import { PRIVACY } from './privacy.mjs';
import { TERMINI } from './termini.mjs';

const RADICE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITO = 'https://web.roma-or.de/clan-delle-bestie/';
const EMAIL = 'info@roma-or.de', TITOLARE = 'Emanuele Romano';
const NORME = { P: 'https://policies.google.com/technologies/partner-sites', G: 'https://policies.google.com/privacy' };
const e = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const casa = l => (l == 'it' ? '' : l + '/');
const scrivi = (f, s) => { f = path.join(RADICE, f); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
// quale schermata va con quale carta: villaggio, bestia, sbarco, mappa, difese, assedio
const FOTO = [1, 3, 2, 4, 5, 6];

const alternative = pagina => LINGUE.map(l => `<link rel="alternate" hreflang="${TESTI[l].codice}" href="${SITO}${pagina(l)}">`).join('\n')
  + `\n<link rel="alternate" hreflang="x-default" href="${SITO}${pagina('en')}">`;

function iniziale(l) {
  const t = TESTI[l], su = l == 'it' ? '' : '../', qui = SITO + casa(l);
  const scelta = LINGUE.map(x => `<li><a href="${su}${casa(x)}" lang="${TESTI[x].codice}" hreflang="${TESTI[x].codice}"${x == l ? ' aria-current="page"' : ''}>${TESTI[x].lingua}</a></li>`).join('');
  const carte = t.carte.map(([h, p], i) => `
    <article class="carta">
      <img class="telefono" src="${su}img/${l}/${FOTO[i]}.png" width="720" height="1280" loading="lazy" alt="${e(t.nome)}: ${e(h)}">
      <h3>${e(h)}</h3>
      <p>${e(p)}</p>
    </article>`).join('\n');
  const n = [20, 12, 5, 9, 12];
  return `<!DOCTYPE html>
<html lang="${t.codice}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(t.nome)}</title>
<meta name="description" content="${e(t.descrizione)}">
<meta name="theme-color" content="#2f8fd0">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(t.nome)}">
<meta property="og:description" content="${e(t.descrizione)}">
<meta property="og:image" content="${SITO}img/grafica-1024x500.png">
<meta property="og:url" content="${qui}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${qui}">
${alternative(casa)}
<link rel="icon" type="image/png" href="${su}img/icona-192.png">
<link rel="apple-touch-icon" href="${su}img/icona-192.png">
<link rel="stylesheet" href="${su}stile.css">
</head>
<body>

<header class="cima">
  <div class="dentro cima-barra">
    <details class="lingue">
      <summary aria-label="${e(t.lingue)}">${t.lingua}</summary>
      <ul>${scelta}</ul>
    </details>
  </div>
  <div class="dentro cima-griglia">
    <div class="cima-testo">
      <img class="icona" src="${su}img/icona-512.png" width="96" height="96" alt="">
      <h1>${e(t.nome).replace(/・/g, '・<wbr>')}</h1>
      <p class="motto">${e(t.motto)}</p>
      <p class="intro">${e(t.intro)}</p>
      <p class="presto"><span class="presto-punto" aria-hidden="true"></span>${e(t.presto)}</p>
    </div>
    <div class="cima-telefoni" aria-hidden="true">
      <img class="telefono dietro" src="${su}img/${l}/2.png" width="720" height="1280" alt="">
      <img class="telefono" src="${su}img/${l}/1.png" width="720" height="1280" alt="">
    </div>
  </div>
  <div class="onda" aria-hidden="true"></div>
</header>

<main>

<section class="numeri">
  <ul class="dentro numeri-fila">
${t.numeri.map((x, i) => `    <li><b>${n[i]}</b> ${e(x)}</li>`).join('\n')}
  </ul>
</section>

<section class="dentro parti">
  <h2>${e(t.cosa)}</h2>
  <div class="griglia">
${carte}
  </div>
</section>

<section class="fascia">
  <div class="dentro fascia-griglia">
    <div>
      <h2>${e(t.ogniGiorno)}</h2>
      <p>${e(t.ogniGiornoTesto)}</p>
    </div>
    <ul class="promesse">
${t.promesse.map(x => `      <li>${e(x)}</li>`).join('\n')}
    </ul>
  </div>
</section>

</main>

<footer class="fondo">
  <div class="dentro fondo-fila">
    <p class="fondo-nome"><img src="${su}img/icona-192.png" width="36" height="36" alt="">${e(t.nome)}</p>
    <nav class="fondo-voci">
      <a href="${su}${casa(l)}privacy/">${e(t.privacy)}</a>
      <a href="${su}${casa(l)}terms/">${e(TERMINI[l].voce)}</a>
      <a href="mailto:${EMAIL}">${EMAIL}</a>
    </nav>
  </div>
  <nav class="dentro fondo-lingue" aria-label="${e(t.lingue)}">
    <ul>${scelta}</ul>
  </nav>
  <p class="dentro piccolo">© 2026 ${TITOLARE}. ${e(t.marchio)}</p>
</footer>

</body>
</html>
`;
}

const STILE_PRIVACY = 'body{font:17px/1.6 system-ui,sans-serif;color:#3a2a26;background:#fff6e0;margin:0}main{max-width:720px;margin:auto;padding:24px 18px 60px}h1{font-size:28px;line-height:1.2}h2{font-size:20px;margin-top:1.6em}hr{border:0;border-top:3px solid #5a3a2a;margin:40px 0}a{color:#1f6a98}.t{background:#f3dfb6;border:3px solid #5a3a2a;border-radius:14px;padding:10px 14px}.l{display:flex;flex-wrap:wrap;gap:6px 14px;list-style:none;padding:0;margin:0 0 8px;font-size:15px}.l [aria-current]{font-weight:700;color:inherit;text-decoration:none}.n{font-size:15px;opacity:.8}';

// i due documenti: cartella, testi e nome della voce in ogni lingua
const DOC = {
  privacy: { testi: PRIVACY, voce: l => TESTI[l].privacy },
  terms: { testi: TERMINI, voce: l => TERMINI[l].voce },
};

function corpo(l, tipo, su) {
  const d = DOC[tipo].testi[l], posta = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;
  const ricco = s => e(s).replace(/\{([PG])\}(.*?)\{\/\}/g, (_, k, x) => `<a href="${NORME[k]}">${x}</a>`)
    .replace(/\{V\}(.*?)\{\/\}/g, (_, x) => `<a href="${su}${casa(l)}privacy/">${x}</a>`).replace(/\{E\}/g, posta);
  return `<h1>${e(d.titolo)}</h1>
<p>${e(d.aggiornato)}</p>
${d.titolare ? `<p class="t"><b>${e(d.titolare)}:</b> ${TITOLARE}. ${e(d.contatto)}: ${posta}</p>\n` : ''}${d.nota ? `<p class="n">${e(d.nota)}</p>\n` : ''}${d.sezioni.map(([h, ...pp]) => `<h2>${e(h)}</h2>\n${pp.map(x => `<p>${ricco(x)}</p>`).join('\n')}`).join('\n')}`;
}

function documento(l, tipo) {
  const t = TESTI[l], d = DOC[tipo].testi[l], su = l == 'it' ? '../' : '../../', qui = SITO + casa(l) + tipo + '/';
  const altro = tipo == 'privacy' ? 'terms' : 'privacy';
  const scelta = LINGUE.map(x => `<li><a href="${su}${casa(x)}${tipo}/" lang="${TESTI[x].codice}" hreflang="${TESTI[x].codice}"${x == l ? ' aria-current="page"' : ''}>${TESTI[x].lingua}</a></li>`).join('');
  // la pagina italiana porta anche l'inglese, come quella consegnata a Google Play
  const testo = l == 'it' ? `${corpo('it', tipo, su)}\n<hr>\n<div lang="en">\n${corpo('en', tipo, su)}\n</div>` : corpo(l, tipo, su);
  return `<!DOCTYPE html>
<html lang="${t.codice}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(t.nome)} · ${e(DOC[tipo].voce(l))}</title>
<link rel="canonical" href="${qui}">
${alternative(x => casa(x) + tipo + '/')}
<link rel="icon" type="image/png" href="${su}img/icona-192.png">
<style>${STILE_PRIVACY}</style></head><body><main>
<nav aria-label="${e(t.lingue)}"><ul class="l">${scelta}</ul></nav>
<p><a href="${su}${casa(l)}">← ${e(d.torna)}</a> · <a href="${su}${casa(l)}${altro}/">${e(DOC[altro].voce(l))}</a></p>
${testo}
</main></body></html>
`;
}

for (const l of LINGUE) {
  scrivi(casa(l) + 'index.html', iniziale(l));
  scrivi(casa(l) + 'privacy/index.html', documento(l, 'privacy'));
  scrivi(casa(l) + 'terms/index.html', documento(l, 'terms'));
}
console.log('scritte', LINGUE.length * 3, 'pagine');
