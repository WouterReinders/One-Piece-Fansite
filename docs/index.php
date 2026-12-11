<!DOCTYPE html>
<html lang="nl">

<!-- ===== HEAD: information about the page (not shown on the page itself) ===== -->
<head>
  <meta charset="UTF-8"> <!-- lets the browser show special characters -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0"> <!-- makes the page work on phones -->
  <title>One Piece Fansite</title> <!-- the text in the browser tab -->

  <!-- Links the CSS file. The name must be exactly the same as your CSS file. -->
  <link rel="stylesheet" href="style.css">
</head>

<!-- ===== BODY: everything you see on the page ===== -->
<body>

  <!-- ===== 1. HEADER: logo and menu ===== -->
  <header class="site-header">
    <a class="logo" href="index.html">☠ One Piece</a>

    <nav>
      <ul class="menu">
        <!-- href="#crew" jumps to the element with id="crew" further down -->
        <li><a class="menu-link" href="index.html">Home</a></li>
        <li><a class="menu-link" href="#crew">Crew</a></li>
        <li><a class="menu-link" href="#arcs">Arcs</a></li>
        <li><a class="menu-link" href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <!-- ===== 2. MAIN: the main content of the page ===== -->
  <main>

    <!-- Banner -->
    <section class="banner">
      <h1>Op zoek naar de One Piece</h1>
    </section>

    <!-- Crew section. id="crew" is the target of the menu link above. -->
    <section id="crew" class="section">
      <h2>De Strawhat Pirates</h2>

      <!-- The grid holds all the cards -->
      <div class="crew-grid">
        <article class="card">
          <h3>Monkey D. Luffy</h3>
        </article>

        <article class="card">
          <h3>Roronoa Zoro</h3>
        </article>

        <article class="card">
          <h3>Nami</h3>
        </article>

        <article class="card">
          <h3>Sanji</h3>
        </article>
      </div>
    </section>

    <!-- Arcs section. It uses two classes: "section" and "section-dark". -->
    <section id="arcs" class="section section-dark">
      <h2>Bekende arcs</h2>

      <ul class="arc-list">
        <li>Sabaody Archipelago</li>
        <li>Alabasta</li>
        <li>Enies Lobby</li>
        <li>Marineford</li>
        <li>Wano</li>
      </ul>
    </section>

  </main>

  <!-- ===== 3. FOOTER: bottom of the page. id="contact" is the target of the Contact link. ===== -->
  <footer id="contact" class="site-footer">
    <p>Fansite voor een schoolproject. One Piece is van Eiichiro Oda.</p>
  </footer>

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>One Piece Fansite</title>
  <link rel="stylesheet" href="index.css">
</head>

</html>