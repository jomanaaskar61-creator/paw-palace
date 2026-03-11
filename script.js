ذ<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Privacy Policy | Pet Hotel</title>

<link rel="stylesheet" href="style.css">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
</head>

<body class="privacy-page">
  <div id="pageWrapper">
    <div class="accessibility-controls">
  <button onclick="zoomPage(1)">A+</button>
  <button onclick="zoomPage(-1)">A-</button>
  <button onclick="toggleDarkMode()">🌙</button>
</div>

<!-- Progress Bar -->
<div class="progress-bar" id="progressBar"></div>

<!-- NAVBAR -->
<nav class="navbar">
  <div class="logo">Pet Hotel</div>
  <div class="nav-links">
    <a href="index.html">Home</a>
    <a href="why-us.html">Why Us</a>
    <a href="reviews.html">Reviews</a>
    <a href="privacy.html" class="active">Privacy</a>
    <a href="contact.html">Contact</a>
  </div>
</nav>

<!-- HERO -->
<section class="privacy-hero">
  <span class="privacy-tag">Legal & Transparency</span>
  <h1>Privacy Policy</h1>
  <p>Your trust defines our responsibility.</p>

  <!-- Animated Stats -->
  <div class="privacy-stats">
    <div>
      <h3 class="counter" data-target="100">0</h3>
      <span>Data Confidentiality</span>
    </div>
    <div>
      <h3>256-bit</h3>
      <span>Encryption</span>
    </div>
    <div>
      <h3 class="counter" data-target="24">0</h3>
      <span>Security Monitoring</span>
    </div>
  </div>
</section>

<!-- SEARCH -->
<div class="policy-search">
  <input type="text" id="searchInput" placeholder="Search within this policy...">
</div>

<!-- MAIN LAYOUT -->
<section class="privacy-layout">

  <!-- SIDEBAR -->
  <aside class="privacy-sidebar">
    <h4>Contents</h4>
    <a href="#information">Information</a>
    <a href="#usage">Usage</a>
    <a href="#security">Security</a>
    <a href="#rights">Rights</a>
    <a href="#retention">Retention</a>
    <a href="#contact">Contact</a>
  </aside>

  <!-- CONTENT -->
  <div class="privacy-content">

    <!-- Expandable Section -->
    <div class="policy-block expandable" id="information">
      <h2>Information We Collect</h2>
      <div class="policy-body">
        <p>We collect personal data required to provide seamless services and booking management.</p>
      </div>
    </div>

    <div class="policy-block expandable" id="usage">
      <h2>How We Use Your Data</h2>
      <div class="policy-body">
        <p>Your information is used for communication, reservations, and service improvement.</p>
      </div>
    </div>

    <div class="policy-block expandable highlight" id="security">
      <h2>Security Measures</h2>
      <div class="policy-body">
        <p>We apply encryption standards and continuous monitoring to protect your data.</p>
      </div>
    </div>

    <div class="policy-block expandable" id="rights">
      <h2>Your Rights</h2>
      <div class="policy-body">
        <ul>
          <li>Access your personal data</li>
          <li>Request corrections</li>
          <li>Request deletion</li>
        </ul>
      </div>
    </div>

    <div class="policy-block expandable" id="retention">
      <h2>Data Retention</h2>
      <div class="policy-body">
        <p>We retain data only as long as necessary for legal and service purposes.</p>
      </div>
    </div>

    <div class="policy-block expandable" id="contact">
      <h2>Contact Us</h2>
      <div class="policy-body">
        <p>Email us at info@pethotel.com</p>
      </div>
    </div>

    <!-- Acceptance Toggle -->
    <div class="policy-accept">
      <input type="checkbox" id="acceptPolicy">
      <label for="acceptPolicy">I have read and agree to this Privacy Policy</label>
    </div>

    <!-- Download Button -->
    <div class="policy-download">
      <button>Download PDF Version</button>
    </div>

  </div>

</section>

<!-- CTA -->
<section class="privacy-cta">
  <h2>Your Trust Matters</h2>
  <a href="contact.html" class="cta-button">Contact Support</a>
</section>

<!-- Floating Contact Button -->
<a href="contact.html" class="floating-btn">?</a>

<script>

/* Scroll Progress */
window.addEventListener('scroll', ()=>{
  let winScroll = document.documentElement.scrollTop;
  let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  let scrolled = (winScroll / height) * 100;
  document.getElementById("progressBar").style.width = scrolled + "%";
});

/* Animated Counters */
document.querySelectorAll('.counter').forEach(counter=>{
  let target = +counter.dataset.target;
  let count = 0;
  let step = target / 100;
  let update = ()=>{
    count += step;
    if(count < target){
      counter.innerText = Math.ceil(count);
      requestAnimationFrame(update);
    } else {
      counter.innerText = target;
    }
  };
  update();
});

/* Expandable Sections */
document.querySelectorAll('.expandable h2').forEach(title=>{
  title.addEventListener('click', ()=>{
    title.parentElement.classList.toggle('open');
  });
});

/* Search Filter */
document.getElementById("searchInput").addEventListener("input", function(){
  let value = this.value.toLowerCase();
  document.querySelectorAll(".policy-block").forEach(block=>{
    block.style.display = block.innerText.toLowerCase().includes(value) ? "block" : "none";
  });
});

</script>
<script>
/* Reveal Sections on Load */
window.addEventListener("load", function(){
  document.querySelectorAll(".policy-block").forEach(block=>{
    block.classList.add("show");
  });
});
</script>
<script src="script.js"></script>

</body>
</html>
