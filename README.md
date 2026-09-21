# qr-menu-site

Public QR menü uygulaması. Misafir `/menu/{publicId}` ve `/menu/{publicId}/content` path'lerini bu servisten alır.

Müşteri QR URL'leri değişmez. Aynı domain'de Traefik / Coolify path prefix ile yönlendirilir.

## Yerel

```bash
cp .env.example .env.local
npm install
npm run dev
```

http://localhost:3002/menu/{publicId}

`algoryqr-web-site` için `MENU_APP_ORIGIN=http://localhost:3002` set edilirse `/menu` istekleri buraya rewrite olur.

## Production proxy

| Path | Hedef |
|---|---|
| `/menu` | qr-menu-site |
| `/menu-assets` | qr-menu-site |
| `/api/menu/public` | qr-menu-site |
| `/api/menu/chef` | qr-menu-site |
| `/api/analytics/menu/*/events` | qr-menu-site |
| diğer | algoryqr-web-site |

`MENU_ASSET_PREFIX=/menu-assets` production build argümanıdır. `basePath` kullanma; QR path'ini kırar.
