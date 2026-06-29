// copy-to-clipboard for flags
document.querySelectorAll('.copy').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const flag = btn.getAttribute('data-flag');
    navigator.clipboard.writeText(flag).then(function () {
      const orig = btn.textContent;
      btn.textContent = 'copied';
      btn.classList.add('done');
      setTimeout(function () {
        btn.textContent = orig;
        btn.classList.remove('done');
      }, 1400);
    }).catch(function () {
      btn.textContent = 'failed';
      setTimeout(function () { btn.textContent = 'copy'; }, 1400);
    });
  });
});

// scroll-spy: highlight the active section in the sidebar
const links = Array.from(document.querySelectorAll('.nav-link'));
const sections = links
  .map(function (l) { return document.getElementById(l.dataset.target); })
  .filter(Boolean);

const spy = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      links.forEach(function (l) {
        l.classList.toggle('active', l.dataset.target === id);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

sections.forEach(function (s) { spy.observe(s); });
