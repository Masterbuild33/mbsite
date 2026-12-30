# Latin Concept

Site-ul proiectului rezidențial [Latin Concept din Bragadiru](https://latinconcept.ro/), în zona Cartier Latin, cu acces din Prelungirea Ghencea.

- [Planurile vilei și ale curții](https://latinconcept.ro/caracteristici)
- [Fotografii din timpul construcției și randări de amenajare](https://latinconcept.ro/galerie)
- [Preț, finisaje și finanțare](https://latinconcept.ro/achizitie)
- [Harta și accesul](https://latinconcept.ro/localizare)

## Publicare

Cloudflare Pages publică ramura `main`. Adresa de pe banner folosește GitHub Pages. Păstrează verificarea din `index.html` și legăturile relative pentru ca site-ul să funcționeze și dacă domeniul principal este indisponibil.

La adăugarea fotografiilor în `galerie.html`, actualizează și lista `ImageGallery.image` din aceeași pagină și intrarea galeriei din `sitemap-images.xml`. Folosește fotografia la dimensiune completă în ambele liste.

## Statistici

Contorul de pe domeniul principal măsoară apăsările pe numărul de telefon. Un clic nu confirmă un apel. Totalurile se grupează după ziua din România și pagina de origine. Tabelul privat D1 nu conține identificatori ai vizitatorilor.

Pentru totalurile zilnice, în consola D1 a proiectului rulează

```sql
SELECT zi, pagina, total
FROM clicuri_telefon
ORDER BY zi DESC, total DESC;
```
