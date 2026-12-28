# Sito di Clan delle Bestie

Le pagine del sito del gioco. Qui non c'è codice del gioco.

| Pagina | File | Indirizzo |
|---|---|---|
| Pagina iniziale in italiano | `index.html`, `stile.css`, `img/`, `font/` | https://web.roma-or.de/clan-delle-bestie/ |
| Pagina iniziale nelle altre lingue | `<lingua>/index.html` | https://web.roma-or.de/clan-delle-bestie/en/ e così via |
| Informativa sulla privacy, italiano e inglese | `privacy/index.html` | https://web.roma-or.de/clan-delle-bestie/privacy/ |
| Termini di servizio, italiano e inglese | `terms/index.html` | https://web.roma-or.de/clan-delle-bestie/terms/ |
| Informativa sulla privacy nelle altre lingue | `<lingua>/privacy/index.html` | https://web.roma-or.de/clan-delle-bestie/en/privacy/ e così via |

Le lingue sono le dodici del gioco: it, en, de, es, fr, pt, pl, tr, ru, ja, ko, zh.

## Cambiare i testi

Le pagine non si scrivono a mano. I testi stanno in `strumenti/testi.mjs` (pagina iniziale) e
`strumenti/privacy.mjs` (privacy) e `strumenti/termini.mjs` (termini di servizio). Dopo una modifica:

```
node strumenti/genera.mjs
```

riscrive tutte le pagine. Le schermate di ogni lingua sono in `img/<lingua>/` e si rifanno dal repository del gioco
con `prove/negozio.cjs`. Le traduzioni non sono state rilette da madrelingua: nella privacy tradotta c'è scritto
che in caso di differenze vale la versione italiana.

## Come va online

Il sito è un Worker di Cloudflare di soli file statici, chiamato `clan-delle-bestie` (`wrangler.jsonc`).
Risponde solo sotto `web.roma-or.de/clan-delle-bestie` e non tocca gli altri percorsi del dominio.
Cloudflare lo ripubblica a ogni modifica del ramo `main`, con il comando `npx wrangler deploy`.

I file elencati in `.assetsignore` non vengono pubblicati.

## Provarlo sul computer

```
npx wrangler dev
```

Poi apri http://localhost:8787/clan-delle-bestie/

## Caratteri

Lilita One e Nunito, tutti e due con licenza SIL Open Font License 1.1 (`font/LICENZA-lilita.txt`,
`font/LICENZA-nunito.txt`). Lilita One non ha le lettere polacche, turche, cirilliche e asiatiche: in quelle lingue i
titoli usano Nunito o il carattere del telefono.
