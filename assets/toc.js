// 长文档的目录高亮。没有它页面照样完整可读 —— 纯锦上添花，不构成依赖。
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc-inner a'));
  if (!links.length || !('IntersectionObserver' in window)) return;

  var byId = {};
  var targets = links.map(function (a) {
    var el = document.getElementById(a.hash.slice(1));
    if (el) byId[el.id] = a;
    return el;
  }).filter(Boolean);

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove('is-current'); });
      var current = byId[entry.target.id];
      if (current) current.classList.add('is-current');
    });
  }, { rootMargin: '-72px 0px -70% 0px' });

  targets.forEach(function (el) { observer.observe(el); });
})();
