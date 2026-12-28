# Sito di Clan delle Bestie

Le pagine del sito del gioco. Qui non c'è codice del gioco.

| Pagina | File | Indirizzo |
|---|---|---|
| Pagina iniziale | `index.html`, `stile.css`, `img/`, `font/` | https://web.roma-or.de/clan-delle-bestie/ |
| Informativa sulla privacy | `privacy/index.html` | https://web.roma-or.de/clan-delle-bestie/privacy/ |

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

Lilita One e Nunito, tutti e due con licenza SIL Open Font License 1.1 (`font/LICENZA-lilita.txt`).
