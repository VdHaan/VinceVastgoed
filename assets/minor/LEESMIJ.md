# Foto's voor de minor-sectie op leertraject.html

Het fotoraster onderaan "Minor Transformatie en Renovatie" leest deze drie bestanden:

| Bestandsnaam | Plek in het raster |
|---|---|
| `delftsestraat-gevel.jpg` | 1 — de bestaande gevel op de hoek van het Delftseplein |
| `delftsestraat-luchtfoto.jpg` | 2 — het bouwblok van boven |
| `renovatiecasus.jpg` | 3 — de renovatiecasus in de bestaande situatie |

Zet de foto's hier neer onder precies deze namen; de pagina pakt ze dan vanzelf op.
Zolang een bestand ontbreekt blijft de streepjestegel "Foto volgt" staan.

## Een foto vervangen of toevoegen

De lijst staat in `leertraject.html`, in `function Minor()`, onder `const fotos`:
`{ foto:'assets/minor/naam.jpg', positie:'center 40%', bijschrift:'...' }`

De tegel snijdt naar 4:3. Valt bij een staande foto het belangrijkste deel weg,
speel dan met `positie` — een lager percentage laat meer van de bovenkant zien.
