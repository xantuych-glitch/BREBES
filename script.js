/* ============================================================
   EXPLORE BREBES - script.js
   Pariwisata & Budaya Kabupaten Brebes, Indonesia
   ============================================================ */

/* ===== PRELOADER ===== */
window.addEventListener('load', function () {
  // Minimal delay so progress bar animation plays
  setTimeout(function () {
    var preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('hidden');
    }
  }, 1900);
});


/* ===== DARK MODE TOGGLE ===== */
(function () {
  var btn       = document.getElementById('darkModeToggle');
  var iconSun   = document.getElementById('iconSun');
  var iconMoon  = document.getElementById('iconMoon');
  var body      = document.body;

  // Persist preference
  if (localStorage.getItem('darkMode') === 'true') {
    body.classList.add('dark-mode');
    iconSun.style.display  = 'none';
    iconMoon.style.display = '';
  }

  if (btn) {
    btn.addEventListener('click', function () {
      body.classList.toggle('dark-mode');
      var isDark = body.classList.contains('dark-mode');
      // Swap SVG icons
      iconSun.style.display  = isDark ? 'none' : '';
      iconMoon.style.display = isDark ? '' : 'none';
      // Save preference
      localStorage.setItem('darkMode', isDark);
    });
  }
}());


/* ===== STICKY NAVBAR ===== */
(function () {
  var navbar = document.getElementById('navbar');
  if (!navbar) return;

  // Start transparent over hero
  navbar.classList.add('transparent');

  function handleScroll() {
    if (window.pageYOffset > 80) {
      navbar.classList.remove('transparent');
      navbar.classList.add('solid');
    } else {
      navbar.classList.remove('solid');
      navbar.classList.add('transparent');
    }
  }

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run on load
}());


/* ===== MOBILE MENU TOGGLE ===== */
(function () {
  var toggle = document.getElementById('menuToggle');
  var links  = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', function () {
    links.classList.toggle('open');
  });

  // Close menu when link is clicked
  var anchors = links.querySelectorAll('a');
  for (var i = 0; i < anchors.length; i++) {
    anchors[i].addEventListener('click', function () {
      links.classList.remove('open');
    });
  }
}());


/* ===== SMOOTH SCROLLING ===== */
(function () {
  var links = document.querySelectorAll('a[href^="#"]');
  var navH  = 72;

  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (e) {
      var href   = this.getAttribute('href');
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - navH;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  }
}());


/* ===== BACK TO TOP BUTTON ===== */
(function () {
  var btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    if (window.pageYOffset > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}());


/* ===== SCROLL REVEAL ===== */
(function () {
  var items = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if (!items.length) return;

  var revealed = []; // track already revealed

  function onScroll() {
    var windowH = window.innerHeight || document.documentElement.clientHeight;

    for (var i = 0; i < items.length; i++) {
      if (revealed.indexOf(i) !== -1) continue; // skip already revealed
      var rect = items[i].getBoundingClientRect();
      if (rect.top < windowH - 80) {
        items[i].classList.add('revealed');
        revealed.push(i);
      }
    }
  }

  window.addEventListener('scroll', onScroll);
  onScroll(); // Run on load to reveal visible items
}());


/* ===== BUDAYA MODAL DATA ===== */
var modalData = {
  sintren: {
    title:   'Sintren',
    tag:     'Tarian Ritual',
    img:     'assets/sintren-brebes.jpg',
    content: '<p>Sintren adalah kesenian tari tradisional pesisiran yang berasal dari pantai utara Jawa Tengah, termasuk Brebes. Tarian ini memiliki unsur magis yang kuat, di mana penarinya—biasanya seorang gadis yang belum menikah—memasuki keadaan trans untuk diyakini dirasuki roh bidadari.</p><p>Pertunjukan Sintren diringi oleh musik tradisional gamelan dan syair-syair berbahasa Jawa yang mengisahkan cinta antara Sulasih dan Sulandono. Penari dikurung dalam kurungan bambu dalam keadaan terikat, lalu keluar dengan mengenakan kostum lengkap dalam hitungan menit.</p><p>Kesenian ini terus dijaga dan dilestarikan oleh komunitas budaya Brebes sebagai warisan takbenda yang berharga.</p>'
  },
  wayang: {
    title:   'Wayang Golek',
    tag:     'Seni Pertunjukan',
    img:     'assets/wayang-golek.jpg',
    content: '<p>Wayang Golek merupakan seni pertunjukan boneka tiga dimensi terbuat dari kayu yang berkembang pesat di Jawa Barat dan pesisir utara Jawa Tengah, termasuk Brebes. Pertunjukan ini memadukan seni suara, sastra, musik, drama, dan filsafat dalam satu panggung utuh.</p><p>Dalang sebagai pemimpin pertunjukan tidak hanya memainkan boneka, tetapi juga menjadi narator dan pengisi suara semua karakter. Lakon yang dimainkan umumnya berasal dari kisah Mahabharata dan Ramayana yang diadaptasi dengan nilai-nilai lokal.</p><p>Di Brebes, pertunjukan wayang sering digelar dalam acara syukuran, pernikahan, dan peringatan hari-hari besar untuk menghibur sekaligus mendidik masyarakat.</p>'
  },
  kuda: {
    title:   'Kuda Lumping',
    tag:     'Kesenian Rakyat',
    img:     'assets/kuda-lumping.jpg',
    content: '<p>Kuda Lumping atau Jaran Kepang adalah pertunjukan seni tari tradisional Jawa yang menggunakan properti berupa kuda-kudaan dari anyaman bambu yang pipih. Penari menunggangi "kuda" ini sambil melakukan gerakan-gerakan dinamis dan atraktif dengan iringan gamelan yang rancak.</p><p>Salah satu bagian paling mengesankan adalah saat para penari memasuki kondisi trance dan melakukan hal-hal di luar batas normal manusia, seperti memakan beling, sabut kelapa, atau bara api—yang diyakini sebagai manifestasi kekuatan spiritual.</p><p>Pertunjukan Kuda Lumping di Brebes biasanya digelar di alun-alun atau lapangan terbuka dan selalu berhasil menarik ribuan penonton dari berbagai penjuru daerah.</p>'
  },
  batik: {
    title:   'Batik Brebes',
    tag:     'Seni Kriya',
    img:     'assets/batik-brebes.jpg',
    content: '<p>Batik Brebes merupakan salah satu kekayaan budaya khas Kabupaten Brebes, Jawa Tengah. Motifnya terinspirasi dari potensi daerah seperti bawang merah, telur asin, serta unsur pesisir dan pertanian. Motif bawang merah menjadi ikon utama yang melambangkan kerja keras dan kesejahteraan masyarakat Brebes.</p><p>Dengan warna-warna yang tegas dan proses pembuatan yang masih mempertahankan teknik tradisional, Batik Brebes tidak hanya menjadi identitas budaya daerah, tetapi juga terus berkembang mengikuti tren modern tanpa meninggalkan nilai tradisinya.</p>'
  }
};


(function () {
  var overlay = document.getElementById('budayaModal');
  var content = document.getElementById('modalContent');
  var closeBtn = document.getElementById('modalClose');
  var cards = document.querySelectorAll('.budaya-card[data-modal]');

  if (!overlay || !content) return;

  function openModal(key) {
    var data = modalData[key];
    if (!data) return;

    content.innerHTML =
      '<span class="modal-tag">' + data.tag + '</span>' +
      '<h2>' + data.title + '</h2>' +
      '<img src="' + data.img + '" alt="' + data.title + '">' +
      data.content;

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }


  for (var i = 0; i < cards.length; i++) {
    cards[i].addEventListener('click', function () {
      var key = this.getAttribute('data-modal');
      openModal(key);
    });
  }

  // Close on X button
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  // Close on overlay click
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeModal();
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.keyCode === 27) {
      if (overlay.classList.contains('open')) closeModal();
    }
  });
}());


/* ===== WISATA FILTER ===== */
(function () {
  var filterBtns = document.querySelectorAll('.filter-btn');
  var wisataCards = document.querySelectorAll('.wisata-card');
  if (!filterBtns.length) return;

  for (var i = 0; i < filterBtns.length; i++) {
    filterBtns[i].addEventListener('click', function () {
      // Update active button
      for (var j = 0; j < filterBtns.length; j++) {
        filterBtns[j].classList.remove('active');
      }
      this.classList.add('active');

      var filter = this.getAttribute('data-filter');

      // Show/hide cards
      for (var k = 0; k < wisataCards.length; k++) {
        var card = wisataCards[k];
        var category = card.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          card.classList.add('fade-in');
          // Remove fade-in class after animation
          (function (c) {
            setTimeout(function () { c.classList.remove('fade-in'); }, 400);
          }(card));
        } else {
          card.classList.add('hidden');
          card.classList.remove('fade-in');
        }
      }
    });
  }
}());


/* ===== LIGHTBOX GALLERY ===== */
(function () {
  var overlay = document.getElementById('lightbox');
  var lbImage  = document.getElementById('lbImage');
  var lbCaption = document.getElementById('lbCaption');
  var lbClose  = document.getElementById('lbClose');
  var lbPrev   = document.getElementById('lbPrev');
  var lbNext   = document.getElementById('lbNext');
  var items    = document.querySelectorAll('.galeri-item');

  if (!overlay || !items.length) return;

  var currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    var item = items[index];
    lbImage.src   = item.getAttribute('data-src');
    lbCaption.textContent = item.getAttribute('data-caption') || '';
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    lbImage.src = '';
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    lbImage.src   = items[currentIndex].getAttribute('data-src');
    lbCaption.textContent = items[currentIndex].getAttribute('data-caption') || '';
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % items.length;
    lbImage.src   = items[currentIndex].getAttribute('data-src');
    lbCaption.textContent = items[currentIndex].getAttribute('data-caption') || '';
  }

  // Attach click handlers to gallery items
  for (var i = 0; i < items.length; i++) {
    (function (index) {
      items[index].addEventListener('click', function () {
        openLightbox(index);
      });
    }(i));
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev)  lbPrev.addEventListener('click', showPrev);
  if (lbNext)  lbNext.addEventListener('click', showNext);

  // Close on overlay backdrop click
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'ArrowLeft'  || e.keyCode === 37) showPrev();
    if (e.key === 'ArrowRight' || e.keyCode === 39) showNext();
    if (e.key === 'Escape'     || e.keyCode === 27) closeLightbox();
  });
}());


/* ===== ANIMATED COUNTER ===== */
(function () {
  var counters = document.querySelectorAll('.fakta-num[data-target]');
  if (!counters.length) return;

  var started = false;

  function formatNumber(num) {
    // Format numbers >= 1,000,000 as X Juta, >= 1000 with dots
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1).replace('.', ',') + ' Juta';
    }
    return num.toLocaleString('id-ID');
  }

  function animateCounter(el) {
    var target   = parseInt(el.getAttribute('data-target'), 10);
    var duration = 2000; // ms
    var stepTime  = 20;
    var steps     = duration / stepTime;
    var increment = target / steps;
    var current   = 0;
    var timer;

    timer = setInterval(function () {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = formatNumber(Math.floor(current));
    }, stepTime);
  }

  function onScroll() {
    if (started) return;
    var section = document.getElementById('fakta');
    if (!section) return;

    var rect = section.getBoundingClientRect();
    if (rect.top < (window.innerHeight || document.documentElement.clientHeight)) {
      started = true;
      for (var i = 0; i < counters.length; i++) {
        animateCounter(counters[i]);
      }
    }
  }

  window.addEventListener('scroll', onScroll);
  onScroll(); // Check on load
}());


/* ===== ACTIVE NAV LINK ON SCROLL ===== */
(function () {
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-links a');

  function onScroll() {
    var scrollY = window.pageYOffset;

    for (var i = 0; i < sections.length; i++) {
      var section = sections[i];
      var sTop    = section.offsetTop - 100;
      var sBot    = sTop + section.offsetHeight;

      if (scrollY >= sTop && scrollY < sBot) {
        for (var j = 0; j < navLinks.length; j++) {
          navLinks[j].style.color = '';
          navLinks[j].style.fontWeight = '';
        }
        var activeLink = document.querySelector('.nav-links a[href="#' + section.id + '"]');
        if (activeLink) {
          activeLink.style.color = 'var(--accent)';
        }
      }
    }
  }

  window.addEventListener('scroll', onScroll);
}());
