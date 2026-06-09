# Portofoliu Web Dinamic (GitHub API Integration)

Un portofoliu profesional de tip Single Page Application (SPA), dezvoltat nativ cu tehnologii de bază (Vanilla Web Technologies), capabil să interogheze asincron API-ul public GitHub pentru a prelua, filtra și afișa în timp real repozitoriile personale.

## Funcționalități Implementate

- Integrare GitHub API: Extragerea asincronă (`fetch / async-await`) a proiectelor și afișarea metadatelor (limbi de programare, stele, descrieri).
- Tratarea Erorilor & Fallback Local: Dacă limita de API GitHub (Rate Limit) este atinsă sau conexiunea cade, aplicația comută elegant și invizibil pe o bază de date locală de siguranță (`fallback-projects.json`).
- Filtrare Client-Side: Căutare live text (fără reîncărcarea paginii) și filtrare după limbajul de programare, cu resetarea dinamică a stării DOM-ului.
- Excludere Fork-uri: Extragerea automată din listă a repozitoriilor care nu sunt create nativ de utilizator (`repo.fork === false`).
-Sistem de Paginare: Limitarea randării inițiale la 6 carduri, cu buton funcțional de "Load More" pentru performanță sporită pe ecrane mici.
- Design Full-Responsive: Layout flexibil construit pe standarde moderne (CSS Grid & Flexbox), incluzând animații optimizate cu `cubic-bezier`.

## Tehnologii Folosite

* HTML5 (Structură semantică și componente accesibile)
* CSS (Variabile CSS, Grid, Flexbox, Animații Keyframes, pseudo-clase)
* JavaScript

## Autor
Avătăjiței Marcus Andrei - [GitHub Profile](https://github.com/marcusavata)

🔗Live Demo: [Vizualizează Portofoliul Live](https://marcusavata.github.io/Portofoliu-Web/
)