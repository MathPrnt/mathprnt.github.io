(() => {
  const skip = ['.tool__title', '.footer__copyright', '.navigation__tagline'];

  const glueLastWord = (el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const texts = [];

    while (walker.nextNode()) {
      texts.push(walker.currentNode);
    }

    for (let i = texts.length - 1; i >= 0; i -= 1) {
      const node = texts[i];
      const raw = node.nodeValue;
      if (!raw || !raw.trim()) continue;

      const trailing = raw.match(/\s*$/)[0];
      const value = raw.slice(0, raw.length - trailing.length);
      const match = value.match(/^(.*[ \u00A0])(\S+)$/s);
      if (!match) continue;
      if (match[1].endsWith('\u00A0')) return;

      node.nodeValue = `${match[1].slice(0, -1)}\u00A0${match[2]}${trailing}`;
      return;
    }
  };

  document.querySelectorAll('main p, .content-quote, .content-text li').forEach((el) => {
    if (skip.some((selector) => el.matches(selector))) return;
    glueLastWord(el);
  });
})();
