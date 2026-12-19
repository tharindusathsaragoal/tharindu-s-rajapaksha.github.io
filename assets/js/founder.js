(function () {
    var nav = document.getElementById('nav');
    var menuBtn = document.getElementById('menuBtn');
    var themeBtn = document.getElementById('themeBtn');

    function setMenu(open) {
        nav.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
    }

    menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

    themeBtn.addEventListener('click', function () {
        var light = document.documentElement.classList.toggle('light');
        try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) { }
    });

    // Highlight the section being read.
    var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });

    function markActive() {
        var current = 0;
        sections.forEach(function (s, i) { if (s.getBoundingClientRect().top < window.innerHeight * 0.4) current = i; });
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = links.length - 1;
        links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
    }

    window.addEventListener('scroll', markActive, { passive: true });
    markActive();

    // The site has no server, so the form opens WhatsApp or the visitor's email app.
    document.getElementById('contactForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var name = this.elements.name.value.trim();
        var message = this.elements.message.value.trim();
        var text = 'Hello Tharindu, this is ' + name + '.\n\n' + message;

        if (e.submitter && e.submitter.value === 'email') {
            window.location.href = 'mailto:info@chakralabsai.com?subject=' +
                encodeURIComponent('Message for Tharindu from ' + name) + '&body=' + encodeURIComponent(text);
        } else {
            window.open('https://wa.me/94720635341?text=' + encodeURIComponent(text), '_blank', 'noopener');
        }
    });

    document.getElementById('year').textContent = new Date().getFullYear();
})();
