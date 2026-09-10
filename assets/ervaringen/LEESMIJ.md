# Foto's voor "Vaardigheden en ervaringen"

De foto's van de kaarten op werkervaring.html staan hier:

| Bestandsnaam | Kaart |
|---|---|
| `laurentiuskerk.jpg` | Onderhoud in kaart gebracht |
| `balklaag.jpg` | Kruipruimte en balklaag |
| `vloer-gestort.jpg` | Vloer gestort |
| `villa-las-palmeras.jpg` | Website voor Villa Las Palmeras |
| `airco-stroom.jpg` | Stroom getrokken voor airco's |
| `uitbouw-demonteren.jpg` | Uitbouw gedemonteerd |

## Een ervaring toevoegen

1. Foto hier neerzetten (jpg, staand of liggend mag — de kaart snijdt zelf naar 4:3).
2. In `werkervaring.html` een regel toevoegen aan de lijst `ERVARINGEN`:
   `{ foto:'assets/ervaringen/naam.jpg', label:'Uitvoering · Vloer', titel:'...', tekst:'...' }`
   De volgorde in die lijst is de volgorde op de pagina.

Valt het belangrijkste deel van een staande foto buiten de uitsnede? Zet er dan
`positie:'center 22%'` bij — lager percentage laat meer van de bovenkant zien.
Ontbreekt een bestand, dan toont de kaart vanzelf een "Foto volgt"-tegel.
