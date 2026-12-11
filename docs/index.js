/* ===== 0. Font (needs internet) ===== */
/* Pirata One is a pirate style font from Google Fonts.
   If it can't load, the browser uses the fallback fonts further down. */
@import url('https://fonts.googleapis.com/css2?family=Pirata+One&display=swap');

/* ===== 1. Colors as variables ===== */
/* You write a color once here and reuse it with var(--name).
   Want a different look? Change the colors here and the whole site changes. */
:root {
  --sea-dark: #0b2545;      /* deep ocean */
  --sea-light: #1b6ca8;     /* shallow water */
  --hat-yellow: #f6c445;    /* straw hat */
  --luffy-red: #c8102e;     /* Luffy's vest */
  --parchment: #f3e2b3;     /* old treasure map paper */
  --wood: #5c3a1e;          /* ship wood */
  --text-dark: #2b1d0e;
}

/* ===== 2. General page settings ===== */
body {
  font-family: Georgia, serif;
  margin: 0;
  color: var(--text-dark);
  line-height: 1.6;
  /* A gradient from light water at the top to dark ocean at the bottom */
  background: linear-gradient(to bottom, var(--sea-light), var(--sea-dark));
  background-attachment: fixed;      /* the background stays while you scroll */
}

h1, h2, h3, .logo {
  font-family: 'Pirata One', Impact, fantasy;   /* pirate font, with fallbacks */
  letter-spacing: 1px;
}

/* ===== 3. Header ===== */
.site-header {
  background-color: var(--wood);
  border-bottom: 5px solid var(--hat-yellow);
  padding: 15px 30px;
  display: flex;
  justify-content: space-between;    /* logo left, menu right */
  align-items: center;
  position: sticky;                  /* header stays at the top while scrolling */
  top: 0;
  z-index: 10;                       /* makes sure it stays above other elements */
}

.logo {
  color: var(--hat-yellow);
  font-size: 32px;
  text-decoration: none;
}

.menu {
  display: flex;
  gap: 10px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.menu-link {
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: bold;
  transition: 0.3s;                  /* makes the hover effect smooth */
}

.menu-link:hover {
  background-color: var(--hat-yellow);
  color: var(--wood);
}

/* ===== 4. Banner ===== */
.banner {
  background: linear-gradient(135deg, var(--luffy-red), #7a0a1c);
  color: white;
  text-align: center;
  padding: 120px 20px;
  border-bottom: 8px solid var(--hat-yellow);
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.5);   /* shadow under the banner */
}

.banner h1 {
  margin: 0;
  font-size: 56px;
  color: var(--hat-yellow);
  text-shadow: 3px 3px 0 black;      /* black shadow behind the letters */
}

/* ===== 5. Sections ===== */
.section {
  max-width: 900px;
  margin: 50px auto;                 /* auto left and right centers the block */
  padding: 30px;
}

.section h2 {
  text-align: center;
  font-size: 40px;
  margin-top: 0;
  color: var(--hat-yellow);
  text-shadow: 2px 2px 0 black;
}

/* ===== 6. Crew cards ===== */
.crew-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);   /* 2 equal columns */
  gap: 25px;
}

.card {
  background-color: var(--parchment);
  border: 4px solid var(--wood);
  border-radius: 12px;
  padding: 40px 20px;
  text-align: center;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4);
  transition: 0.3s;
}

.card h3 {
  margin: 0;
  font-size: 28px;
  color: var(--luffy-red);
}

/* When you hover, the card lifts up a bit */
.card:hover {
  transform: translateY(-8px);
  border-color: var(--hat-yellow);
}

/* ===== 7. Arcs section (dark) ===== */
.section-dark {
  background-color: rgba(11, 37, 69, 0.85);    /* see-through dark blue */
  border: 4px solid var(--hat-yellow);
  border-radius: 12px;
  color: white;
}

.arc-list {
  max-width: 350px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
  font-size: 20px;
}

.arc-list li {
  background-color: rgba(255, 255, 255, 0.1);
  border-left: 6px solid var(--luffy-red);
  padding: 10px 15px;
  margin-bottom: 10px;
  border-radius: 6px;
  transition: 0.3s;
}

.arc-list li:hover {
  border-left-color: var(--hat-yellow);
  padding-left: 25px;                /* the item slides to the right */
}

/* ===== 8. Footer ===== */
.site-footer {
  background-color: var(--wood);
  border-top: 5px solid var(--hat-yellow);
  color: var(--parchment);
  text-align: center;
  padding: 25px 20px;
}

.site-footer p {
  margin: 0;
}

/* ===== 9. Small screens (phones) ===== */
@media (max-width: 600px) {
  .site-header {
    flex-direction: column;          /* logo above the menu */
    gap: 10px;
  }

  .banner h1 {
    font-size: 36px;
  }

  .crew-grid {
    grid-template-columns: 1fr;      /* 1 column instead of 2 */
  }
}