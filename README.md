# Freefall Tournament – hordozható nézegető

Ez a repó a Freefall Tournament exportált modelljeit nézi meg a böngészőben.
Minden fájl benne van, semmi nem kell hozzá a hálózatról. A `vendor/` mappa
tartalmazza a Three.js-t, a `packs/` mappa pedig a kész ZIP csomagokat.

## Felépítés

| Fájl / mappa | Tartalom |
| --- | --- |
| `index.html` | Kezdőlap: linkek az olvasóhoz és a csomagkatalógushoz. |
| `packs/index.html` | Csomagkatalógus. Minden csomagnál van megnyitó és letöltő gomb, jobb felül az „Összes letöltése”. |
| `reader.html` | A 3D olvasó. ZIP csomagot tölt be: modell, textúrák, mentett nézet. |
| `zip.js` | ZIP olvasó és író, külső könyvtár nélkül. |
| `nav.js`, `nav.css` | Közös fejléc a három oldalon. |
| `serve.sh` | Indítószkript Linuxra és macOS-re. |
| `vendor/` | Helyi Three.js (`three.module.js`) és a szükséges addonok. |
| `packs/` | Kész csomagok, kategóriákba rendezve. |

### Csomag-kategóriák (`packs/`)

| Mappa | Darab | Tartalom |
| --- | --- | --- |
| `maps/` | 5 | Teljes pályák (KOTH, DumbBell, MoonBase, Training Arena, Tutorial Z). |
| `heroes/` | 122 | Hőskarakterek modelljei. |
| `weapons/` | 64 | Fegyverek. |
| `classes/` | 65 | Kaszt-testek (`classBodies`). |
| `props/` | 37 | Kiegészítők (`weapons/meshes`). |
| `ui/` | 2 | UI ikonok és buff ikonok. |
| `koth.zip` | 1 | Korábbi KOTH csomag, változatlanul működik. |

Összesen 296 ZIP, körülbelül 74 MB.

### Egy csomag felépítése

Minden ZIP gyökerében van egy `manifest.json`:

- `format: "fft-package"`, `version: 1`
- `kind`: `map`, `hero`, `weapon`, `class`, `prop` vagy `ui`
- `model`: a modell fájlneve (`model.glb` vagy `model.obj`)
- `material`: az MTL fájl neve (csak OBJ csomagnál)
- `textures[]`: `path`, `name`, `type` a `textures/` mappából
- `views`: mentett nézet (`mode`, `gates`, `vents`)

## Indítás más gépen

A nézegetőt helyi web szerverről kell megnyitni. Válassz egy lehetőséget.

### 1. Indítószkript (Linux / macOS)

```sh
chmod +x serve.sh
./serve.sh
```

### 2. Python 3

Linux és macOS:

```sh
python3 -m http.server 8095 --bind 127.0.0.1
```

Windows (Parancssor vagy PowerShell):

```bat
py -m http.server 8095 --bind 127.0.0.1
```

### 3. Node.js, telepítés nélkül

```sh
npx serve -l 8095
```

### 4. PHP beépített szerverrel

```sh
php -S 127.0.0.1:8095
```

## Megnyitás

A szerver indítása után nyisd meg a böngészőben:

- Kezdőlap: <http://127.0.0.1:8095/>
- Csomagkatalógus: <http://127.0.0.1:8095/packs/index.html>
- Olvasó egy csomaggal: <http://127.0.0.1:8095/reader.html?pack=maps/koth.zip>

## Miért kell helyi szerver?

Ne nyisd meg az `index.html` fájlt dupla kattintással (`file://` cím). Így a
böngésző blokkolja a szükséges működést:

- az ES modulokat (`<script type="module">`) a `file://` címről nem tölti be,
- a `fetch()` nem olvashatja a ZIP fájlokat,
- a ZIP kibontása (`DecompressionStream`) és a textúrák betöltése elakad.

Ezért mindig `http://127.0.0.1:8095/` címen nyisd meg az oldalt.

## Az olvasó használata

1. Nyisd meg az olvasót, vagy válassz csomagot a katalógusból.
2. Saját ZIP-et is betölthetsz: húzd rá az olvasó ablakára, vagy használd a
   „Másik csomag” gombot.
3. A fejléc gombjai: „Textúra”, „Textúra nélkül”, „Wire”, „Kamera reset”,
   „Orbit” és „Spectator (Fly)”. A Fly módban WASD a mozgás, E/Space fel,
   Q/C le, Shift gyorsítás, görgő a sebesség.
4. A „ZIP letöltése” gomb az éppen betöltött csomagot adja le újra.
5. A „Kapupajzs nélküli” és a „Szellőzők elrejtése” gomb csak akkor jelenik
   meg, ha a csomagban van ilyen elem.
6. „Teljes képernyő” gomb vagy `F`: a böngésző és az operációs rendszer sávjai
   eltűnnek. „Felület elrejtése” gomb vagy `H`: a fejléc, az eszközsáv és a
   státuszsor eltűnik, a 3D kép kitölti a képernyőt. Vissza: `H`, vagy a sarokban
   lévő apró „UI vissza” gomb.

## Letöltés

- Egy csomag: a katalógus sorában a „Letöltés” gomb, vagy az olvasóban a
  „ZIP letöltése”.
- Minden csomag: a katalógus jobb felső sarkában az „Összes letöltése” gomb.
  Ez egyetlen `freefall_packs.zip` fájlt készít a `packs/` szerkezettel.

## GitHub-ra feltöltés

```sh
git remote add origin https://github.com/<felhasznalo>/<repo>.git
git branch -M main
git push -u origin main
```
