(function () {
  var originalText = null;

  function buildLines() {
    var p = document.querySelector('.about-text');
    if (!p) return;

    // Save original text once
    if (originalText === null) {
      originalText = p.textContent.trim();
    }

    var words = originalText.split(/\s+/);

    // Make paragraph a positioning context so offsetTop works on children
    p.style.position = 'relative';

    // Wrap each word in a span
    p.innerHTML = words.map(function (w) {
      return '<span class="word">' + w + '</span>';
    }).join(' ');

    var wordEls = Array.from(p.querySelectorAll('.word'));
    var lineGroups = [];
    var lastTop = null;

    wordEls.forEach(function (el) {
      var top = el.offsetTop;
      if (lastTop === null || Math.abs(top - lastTop) > 3) {
        lineGroups.push([]);
        lastTop = top;
      }
      lineGroups[lineGroups.length - 1].push(el.textContent);
    });

    // Rebuild with one <span class="about-line"> per visual line
    p.innerHTML = '';
    lineGroups.forEach(function (lineWords, i) {
      var span = document.createElement('span');
      span.className = 'about-line';
      span.textContent = lineWords.join(' ') + (i < lineGroups.length - 1 ? ' ' : '');
      p.appendChild(span);
    });
  }

  function activateLines() {
    var lines = document.querySelectorAll('.about-line');
    if (!lines.length) return;

    var trigger = window.innerHeight * 0.60; // activate when line crosses 65% from top

    lines.forEach(function (line) {
      var top = line.getBoundingClientRect().top;
      line.style.opacity = top < trigger ? '1' : '0.2';
    });
  }

  function activateImages() {
    var imgs = document.querySelectorAll('.work-img-wrap img');
    var trigger = window.innerHeight * 0.70;
    imgs.forEach(function (img) {
      var top = img.getBoundingClientRect().top;
      if (top < trigger) {
        img.classList.add('in-view');
      }
    });
  }

  window.addEventListener('load', function () {
    // Double rAF: first frame applies CSS, second frame has stable layout
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        buildLines();
        activateLines();
        activateImages();
        window.addEventListener('scroll', function () {
          activateLines();
          activateImages();
        }, { passive: true });
        window.addEventListener('resize', function () {
          buildLines();
          activateLines();
          activateImages();
        });
      });
    });
  });
})();
