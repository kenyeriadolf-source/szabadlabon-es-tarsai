# Szabadlábon és Társai — Roleplay ügyvédi iroda

## Vercel deploy
1. GitHubon hozz létre új repot: szabadlabon-es-tarsai
2. Töltsd fel EZT a .zip-et kicsomagolva (vagy GitHub weben: Add file > Upload files > húzd be a kicsomagolt mappát)
3. vercel.com > Add New > Project > Import Git Repository > válaszd a repot
4. Framework: Next.js (auto) > Deploy

## Használat
- Ügyvédi jelszó: tavolalanera9936 (lib/store.js-ben változtatható)
- Ügyfél: Név*, Telefonszám*, Ügy leírása*, Bizonyíték (opcionális)
- Ügyvéd: státuszolás: Beérkezett / Folyamatban / Lezárva / Elutasítva
- Adatok: böngésző localStorage-ban. Több eszközös, közös adatbázishoz Vercel KV/Postgres kell.
