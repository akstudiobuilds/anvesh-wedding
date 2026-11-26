(() => {
  const replacements = new Map([
    ['Raviteja Raidu', 'Anvesh'],
    ['Manasa', 'Navya'],
    ['2026-12-04', '2026-12-03'],
    ['December 4, 2026', 'December 3, 2026'],
    ['4 December 2026', '3 December 2026'],
    ['Thursday, 4 December 2026', 'Thursday, 3 December 2026'],
    ['Sai Krishna Function Hall', 'Sri Umaeshwari Function Hall'],
    ['Veldurthi Road, Narsapur', 'Village & Mandal : Kamalapur'],
    ['Medak Dist.', 'District : Hannakonda'],
    ['Narsapur', 'Kamalapur'],
    ['Only S/o. Smt. & Sri Hanmayyagari Kanthineni Yadavi - Anand', 'With the blessings of our Parents'],
    ['Youngest D/o. Smt. & Sri Kalvakuntla Kavitha - Ramchander Rao', 'With love and regards'],
    ['Smt. & Sri Kalvakuntla Kavitha - Ramchander Rao', 'With love and regards'],
    ['Marriage', 'Wedding'],
    ['11:35', '11:35'],
    ['Abhijith Lagnam. Lunch follows', 'Sumuhurtam'],
  ]);

  const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Sri+Umaeshwari+Function+Hall+Kamalapur+Hannakonda';

  function replaceText(node) {
    if (!node.nodeValue) return;
    let value = node.nodeValue;
    replacements.forEach((replacement, original) => {
      value = value.split(original).join(replacement);
    });
    if (node.nodeValue !== value) node.nodeValue = value;
  }

  function updatePage() {
    document.title = 'Anvesh weds Navya';

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) replaceText(walker.currentNode);

    document.querySelectorAll('a[href*="maps.app"], a[href*="google.com/maps"]').forEach((link) => {
      link.href = mapUrl;
      link.target = '_blank';
      link.rel = 'noreferrer';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updatePage);
  } else {
    updatePage();
  }

  new MutationObserver(updatePage).observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
  });
})();
