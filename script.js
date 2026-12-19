(function () {
    // Menu mobile
    var b = document.getElementById('burger'), n = document.getElementById('nav');
    function set(open) {
        n.classList.toggle('open', open);
        b.setAttribute('aria-expanded', open);
        b.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    }
    b.onclick = function () { set(!n.classList.contains('open')); };
    n.addEventListener('click', function (e) { if (e.target.tagName === 'A') set(false); });
    document.getElementById('yr').textContent = new Date().getFullYear();
})();
