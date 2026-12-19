(function () {
    // === Configurazione: inserire qui l'ID di misurazione di Google Analytics 4 ===
    var GA_ID = 'G-XXXXXXXXXX';
    var KEY = 'ulivo_consent_v1', MAX_AGE = 365 * 24 * 3600 * 1000;

    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    window.gtag = gtag;
    // Consent Mode v2: tutto negato di default, prima di qualsiasi caricamento
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500 });

    var loaded = false;
    function loadGA() {
        if (loaded || !/^G-[A-Z0-9]+$/.test(GA_ID) || GA_ID === 'G-XXXXXXXXXX') return;
        loaded = true;
        var s = document.createElement('script');
        s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        document.head.appendChild(s);
        gtag('js', new Date());
        gtag('config', GA_ID, { anonymize_ip: true });
    }
    function apply(stat) {
        gtag('consent', 'update', { analytics_storage: stat ? 'granted' : 'denied' });
        if (stat) loadGA();
    }
    function read() {
        try { var c = JSON.parse(localStorage.getItem(KEY)); if (c && Date.now() - c.t < MAX_AGE) return c; } catch (e) {}
        return null;
    }
    function save(stat) {
        try { localStorage.setItem(KEY, JSON.stringify({ stat: !!stat, t: Date.now() })); } catch (e) {}
        apply(stat); close();
    }

    var box = document.getElementById('ck'), stat = document.getElementById('ck-stat');
    function open() {
        var c = read(); stat.checked = !!(c && c.stat);
        box.classList.add('open');
    }
    function close() { box.classList.remove('open', 'prefs'); }

    document.getElementById('ck-all').onclick = function () { save(true); };
    document.getElementById('ck-reject').onclick = function () { save(false); };
    document.getElementById('ck-custom').onclick = function () {
        if (!box.classList.contains('prefs')) { box.classList.add('prefs'); this.textContent = 'Salva la selezione'; }
        else { save(stat.checked); }
    };
    document.getElementById('ck-open').onclick = function () {
        box.classList.remove('prefs');
        document.getElementById('ck-custom').textContent = 'Personalizza';
        open();
    };

    var saved = read();
    if (saved) apply(saved.stat); else open();

    // Menu mobile
    var b = document.getElementById('burger'), n = document.getElementById('nav');
    b.onclick = function () { var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Chiudi il menu' : 'Apri il menu'); };
    n.addEventListener('click', function (e) { if (e.target.tagName === 'A') { n.classList.remove('open'); b.setAttribute('aria-expanded', false); b.setAttribute('aria-label', 'Apri il menu'); } });
    document.getElementById('yr').textContent = new Date().getFullYear();
})();
