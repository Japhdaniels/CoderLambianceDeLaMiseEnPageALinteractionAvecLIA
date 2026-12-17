(function () {
    var root = document.documentElement;
    var btn = document.getElementById('toggle');
    var label = document.getElementById('toggle-label');
    var mq = window.matchMedia('(prefers-color-scheme: dark)');

    function effective() {
        return root.getAttribute('data-theme') || (mq.matches ? 'dark' : 'light');
    }
    function sync() {
        var t = effective();
        btn.setAttribute('data-mode', t);
        label.textContent = t === 'dark' ? 'Sombre' : 'Clair';
        btn.setAttribute('aria-label', t === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre');
    }

    try {
        var saved = localStorage.getItem('atelier-cerise-theme');
        if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
    } catch (e) { }

    btn.addEventListener('click', function () {
        var next = effective() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('atelier-cerise-theme', next); } catch (e) { }
        sync();
    });
    if (mq.addEventListener) mq.addEventListener('change', sync);
    sync();

    var count = document.getElementById('count');
    var n = 0;
    document.querySelectorAll('.add').forEach(function (b) {
        b.addEventListener('click', function () {
            var on = b.getAttribute('aria-pressed') !== 'true';
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
            b.querySelector('.lbl').textContent = on ? 'Ajouté' : 'Ajouter';
            n += on ? 1 : -1;
            count.textContent = n;
        });
    });
})();
