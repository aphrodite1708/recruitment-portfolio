(function () {
  // year
  document.getElementById('yr').textContent = new Date().getFullYear()
  // contact links: only real details are shown. Re-runnable, because the editable content can replace the details after load.
  function buildContact() {
    var cfg = window.SITE || {}
    var box = document.getElementById('links-box'), any = false
    box.textContent = ''
    function link(href, text, cls) { var a = document.createElement('a'); a.className = 'btn ' + (cls || ''); a.href = href; a.textContent = text; box.appendChild(a); any = true }
    if (cfg.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.email)) link('mailto:' + cfg.email, 'Email me →')
    if (cfg.linkedin && /^https:\/\//.test(cfg.linkedin)) { var a = document.createElement('a'); a.className = 'btn o'; a.href = cfg.linkedin; a.rel = 'noopener noreferrer'; a.target = '_blank'; a.textContent = 'LinkedIn'; box.appendChild(a); any = true }
    if (!any) { var d = document.createElement('div'); d.className = 'soon'; d.textContent = 'Contact details coming soon.'; box.appendChild(d) }
    document.getElementById('loc').textContent = cfg.location ? 'Location: ' + cfg.location + (/remote/i.test(cfg.location) ? ' · available for remote work' : '') : ''
  }
  buildContact()
  window.buildContact = buildContact
  // mobile menu
  var nav = document.getElementById('nav'), menu = document.getElementById('menu')
  menu.addEventListener('click', function () { var o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o ? 'true' : 'false') })
  document.querySelectorAll('#links a').forEach(function (l) { l.addEventListener('click', function () { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false') }) })
  // reveal on scroll
  var els = document.querySelectorAll('.reveal')
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }) }, { threshold: 0.12 })
    els.forEach(function (e) { io.observe(e) })
  } else els.forEach(function (e) { e.classList.add('in') })
  // active nav link
  var links = document.querySelectorAll('#links a'), map = {}
  links.forEach(function (l) { map[l.getAttribute('href').slice(1)] = l })
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { links.forEach(function (l) { l.classList.remove('on') }); var l = map[e.target.id]; if (l) l.classList.add('on') } }) }, { rootMargin: '-40% 0px -55% 0px' })
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s) })
  }
  // copy boolean search (delegated, so it keeps working if the section is re-rendered)
  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest && ev.target.closest('#copy')
    if (!btn) return
    var t = document.getElementById('bool').innerText
    function done() { btn.textContent = 'COPIED ✓'; setTimeout(function () { btn.textContent = 'COPY SEARCH' }, 1800) }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () {})
  })
})()
