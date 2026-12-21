// Optional live content. The page above is complete without this file: if the content service is down, slow or
// has nothing published, the built-in text stays exactly as it is. Content arrives as plain data and is only ever
// written with textContent (never as HTML).
(function () {
  var URL_ = 'https://admin.tarraananda.com/api/public/recruitment'
  var $ = function (s, r) { return (r || document).querySelector(s) }
  function h(tag, cls, text, kids) {
    var e = document.createElement(tag)
    if (cls) e.className = cls
    if (text != null) e.textContent = text
    ;(kids || []).forEach(function (k) { if (k) e.appendChild(k) })
    return e
  }
  function setText(sel, t) { var e = $(sel); if (e && typeof t === 'string' && t.trim()) e.textContent = t }
  function ul(cls, items) { return h('ul', cls, null, items.map(function (t) { return h('li', null, t) })) }
  function num(i) { return ('0' + (i + 1)).slice(-2) }
  function fill(el, kids) { el.textContent = ''; kids.forEach(function (k) { el.appendChild(k) }) }
  var R = 'reveal in' // new nodes are shown straight away (the scroll-reveal has already run for the originals)

  function hero(c) {
    if (!c.label || !c.intro) return
    var lab = $('#top .lab'); fill(lab, [h('i', null, '●'), document.createTextNode(' ' + c.label)])
    var t = $('#top h1'); fill(t, [document.createTextNode(c.pre), h('em', null, c.em), document.createTextNode(c.post), h('span', null, c.tail)])
    setText('#top .intro', c.intro)
    var a = document.querySelectorAll('#top .cta a'); if (a[0] && c.cta1) a[0].textContent = c.cta1; if (a[1] && c.cta2) a[1].textContent = c.cta2
  }
  function about(c) {
    if (!c.title || !c.p1) return
    setText('#about h2', c.title)
    var col = $('#about .about > div')
    fill(col, [h('p', null, c.p1), h('p', 'statement', c.statement), h('p', null, c.p2)])
    var dl = $('#about .profile dl'); var kids = []
    c.profile.forEach(function (r) { kids.push(h('dt', null, r.k)); kids.push(h('dd', null, r.v)) })
    if (kids.length) fill(dl, kids)
  }
  function expertise(c) {
    if (!c.cards.length) return
    setText('#expertise h2', c.title)
    fill($('#expertise .cards'), c.cards.map(function (k, i) { return h('article', 'card hud ' + R, null, [h('div', 'n', num(i)), h('h3', null, k.title), ul(null, k.items)]) }))
  }
  function process(c) {
    if (!c.steps.length) return
    setText('#process h2', c.title); setText('#process .head p', c.intro)
    fill($('#process .flow'), c.steps.map(function (s, i) { return h('div', 'step ' + R, null, [h('div', 'dot', num(i)), h('h3', null, s.title), h('p', null, s.text)]) }))
  }
  function cases(c) {
    if (!c.items.length) return
    setText('#cases h2', c.title); setText('#cases .head p', c.intro)
    var w = $('#cases .w'); document.querySelectorAll('#cases .case').forEach(function (e) { e.remove() })
    c.items.forEach(function (k) {
      w.appendChild(h('article', 'case hud ' + R, null, [
        k.tag ? h('span', 'tag', k.tag) : null, h('h3', null, k.title),
        h('p', 'sub', 'Client requirement'), h('p', 'req', k.requirement),
        h('div', 'cols', null, [
          h('div', null, null, [h('h4', null, 'My approach'), h('ol', null, null, k.approach.map(function (t) { return h('li', null, t) }))]),
          h('div', null, null, [h('h4', null, 'Deliverables'), ul('dl', k.deliverables)]),
        ]),
        k.note ? h('p', 'note', k.note) : null,
      ]))
    })
  }
  function pill(v) { return h('span', /^strong$/i.test(v) ? 'pill hi' : 'pill', v) }
  function sourcing(c) {
    if (!c.boolean && !c.matrix.length) return
    setText('#sourcing h2', c.title); setText('#sourcing .head p', c.intro)
    var pre = h('pre', 'code'); pre.id = 'bool'
    c.boolean.split('\n').forEach(function (l, i) { if (i) pre.appendChild(document.createTextNode('\n')); pre.appendChild(h('span', 'k', l)) })
    var copy = h('button', 'copy', 'COPY SEARCH'); copy.id = 'copy'; copy.type = 'button'
    var rows = c.matrix.map(function (r) { return h('tr', null, null, [h('td', null, r.name), h('td', null, null, [pill(r.fit)]), h('td', null, null, [pill(r.sector)]), h('td', null, r.availability), h('td', null, r.rec)]) })
    var table = h('table', null, null, [
      h('thead', null, null, [h('tr', null, null, ['Candidate', 'Role fit', 'Sector experience', 'Availability', 'Recommendation'].map(function (t) { return h('th', null, t) }))]),
      h('tbody', null, null, rows),
    ])
    fill($('#sourcing .src'), [
      h('div', 'panel hud ' + R + ' span2', null, [h('h3', null, c.boolTitle), pre, copy]),
      h('div', 'panel hud ' + R, null, [h('h3', null, c.criteriaTitle), ul('crit', c.criteria), h('h3', 'h3gap', c.alsoTitle), ul('crit', c.also)]),
      h('div', 'panel hud ' + R, null, [h('h3', null, c.outreachTitle), h('pre', 'msg', c.outreach), h('p', 'note', c.outreachNote)]),
      h('div', 'panel hud ' + R + ' span2', null, [h('h3', null, c.matrixTitle), h('div', 'scroll', null, [table]), h('p', 'note', c.matrixNote)]),
    ])
  }
  function experience(c) {
    if (!c.items.length) return
    setText('#experience h2', c.title); setText('#experience .head p', c.intro)
    fill($('#experience .xp'), c.items.map(function (k) {
      return h('article', 'card hud ' + R, null, [h('h3', null, k.title), h('p', null, k.text), h('div', 'chips', null, k.chips.map(function (t) { return h('span', 'chip', t) }))])
    }))
  }
  function contact(c) {
    if (c.pre || c.em) { var t = $('#contact h2'); fill(t, [document.createTextNode(c.pre), h('em', null, c.em)]) }
    var p = $('#contact .contact > p:not(.meta)'); if (p && c.text) p.textContent = c.text
    // the contact details come only from what is saved: a blank email or link hides that button
    window.SITE = { name: (window.SITE || {}).name, email: c.email, linkedin: c.linkedin, location: c.location }
    if (window.buildContact) window.buildContact()
  }

  function apply(c) {
    ;[['hero', hero], ['about', about], ['expertise', expertise], ['process', process], ['cases', cases], ['sourcing', sourcing], ['experience', experience], ['contact', contact]]
      .forEach(function (p) { try { if (c[p[0]]) p[1](c[p[0]]) } catch (e) { /* one bad section never breaks the page */ } })
  }

  if (!window.fetch || !window.AbortController) return
  var ctl = new AbortController(), timer = setTimeout(function () { ctl.abort() }, 5000)
  fetch(URL_, { credentials: 'omit', signal: ctl.signal })
    .then(function (r) { return r.ok ? r.json() : null })
    .then(function (d) { clearTimeout(timer); if (d && d.content) apply(d.content) })
    .catch(function () { /* keep the built-in content */ })
})()
