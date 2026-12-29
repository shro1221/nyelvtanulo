# Nyelvtanuló – kínai és arab, saját szerveren

A szerver kiszolgálja az appot, és **elmenti, hol tartasz**, így telefonon és gépen is ugyanott folytatod.
A tárolót a Claude frissíti; a szerver 5 percenként magától letölti az új verziót.

## Első telepítés (Ubuntu + Docker)

```
cd ~
git clone https://github.com/shro1221/nyelvtanulo.git
cd nyelvtanulo
docker compose up -d --build
```

Megnyitás: `http://SZERVER-IP:8484`

## Automatikus frissítés

```
chmod +x ~/nyelvtanulo/update.sh
(crontab -l 2>/dev/null; echo "*/5 * * * * $HOME/nyelvtanulo/update.sh >> $HOME/nyelvtanulo/update.log 2>&1") | crontab -
```

Ha csak az app változik, azonnal él (a `public` mappa közvetlenül a konténerbe van kötve). Ha a szerver is változik, a szkript újraépíti a konténert. A haladás (`data/`) sosem íródik felül.

## iPhone: app a főképernyőn

Safariban nyisd meg a címet → **Megosztás** → **Hozzáadás a főképernyőhöz**.

## Elérés otthonon kívül

- Ajánlott: **Tailscale** a szerveren és a telefonon, portnyitás nélkül.
- Ha portot nyitsz, a `docker-compose.yml`-ben állíts be `APP_PASSWORD`-öt.

## Másik port

A `docker-compose.yml`-ben a `"8484:8080"` sor első számát írd át, majd `docker compose up -d`.

## Felépítés

- `public/index.html`, `public/style.css`, `public/js/*.js` – az app (a `js` fájlok sorrendben töltődnek be)
- `server.js` – kiszolgálás + mentés (`/api/state/<nyelv>`)
- `data/` – a haladásod (nincs a tárolóban)
