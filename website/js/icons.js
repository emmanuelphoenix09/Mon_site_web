/* PhoenixArt — icônes SVG locales, sans police externe. */
(() => {
  const paths = {
  "fa-paper-plane": "<path d=\"M22 2 11 13\"/><path d=\"m22 2-7 20-4-9-9-4Z\"/>",
  "fa-bars": "<path d=\"M4 6h16M4 12h16M4 18h16\"/>",
  "fa-star": "<path d=\"m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z\"/>",
  "fa-headset": "<path d=\"M3 13v-2a9 9 0 0 1 18 0v2\"/><path d=\"M3 13h4v7H5a2 2 0 0 1-2-2Zm18 0h-4v7h2a2 2 0 0 0 2-2ZM17 20a5 5 0 0 1-5 2\"/>",
  "fa-shield-halved": "<path d=\"M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z\"/><path d=\"M12 22V2\"/>",
  "fa-magnifying-glass": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 5 5\"/>",
  "fa-list-check": "<path d=\"m3 6 1.5 1.5L7 5m-4 7 1.5 1.5L7 11m-4 7 1.5 1.5L7 17M10 6h11M10 12h11M10 18h11\"/>",
  "fa-grid-2": "<rect x=\"3\" y=\"3\" width=\"8\" height=\"8\" rx=\"1\"/><rect x=\"13\" y=\"3\" width=\"8\" height=\"8\" rx=\"1\"/><rect x=\"3\" y=\"13\" width=\"8\" height=\"8\" rx=\"1\"/><rect x=\"13\" y=\"13\" width=\"8\" height=\"8\" rx=\"1\"/>",
  "fa-chart-simple": "<path d=\"M4 20h16\"/><rect x=\"5\" y=\"11\" width=\"3\" height=\"7\" rx=\".5\"/><rect x=\"10.5\" y=\"7\" width=\"3\" height=\"11\" rx=\".5\"/><rect x=\"16\" y=\"3\" width=\"3\" height=\"15\" rx=\".5\"/>",
  "fa-windows": "<path d=\"M3 5 10 4v7H3Zm9-1 9-1v8h-9ZM3 13h7v7l-7-1Zm9 0h9v8l-9-1Z\"/>",
  "fa-arrow-right": "<path d=\"M5 12h14m-7-7 7 7-7 7\"/>",
  "fa-screwdriver-wrench": "<path d=\"m14 7 3-3 4 4-3 3M4 20l9-9M4 4l5 5-3 3-5-5V4Zm9 9 7 7-3 3-7-7\"/>",
  "fa-network-wired": "<rect x=\"9\" y=\"2\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7v5M5 17v-5h14v5\"/>",
  "fa-print": "<path d=\"M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><path d=\"M6 14h12v8H6z\"/>",
  "fa-code": "<path d=\"m8 8-5 4 5 4m8-8 5 4-5 4m-3-7-2 10\"/>",
  "fa-image": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1.5\"/><path d=\"m21 15-5-5L5 21\"/>",
  "fa-laptop": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"12\" rx=\"1\"/><path d=\"M2 20h20l-2-4H4Z\"/>",
  "fa-circle-info": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5m0-9h.01\"/>",
  "fa-cart-shopping": "<path d=\"M3 3h2l2.5 12h11l3-9H6\"/><circle cx=\"9\" cy=\"20\" r=\"1\"/><circle cx=\"18\" cy=\"20\" r=\"1\"/>",
  "fa-rocket": "<path d=\"M5 15c-2 1-3 4-3 6 2 0 5-1 6-3m-3-3 7 7m-4-4C5 10 13 2 22 2c0 9-8 17-16 14Z\"/><circle cx=\"16\" cy=\"8\" r=\"2\"/>",
  "fa-clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>",
  "fa-location-dot": "<path d=\"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>",
  "fa-phone": "<path d=\"M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-6-6l3-2Z\"/>",
  "fa-envelope": "<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"m3 6 9 7 9-7\"/>",
  "fa-house": "<path d=\"m3 10 9-7 9 7v10h-6v-6H9v6H3Z\"/>",
  "fa-user": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>",
  "fa-briefcase": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M8 7V4h8v3M3 12h18m-11 0v2h4v-2\"/>",
  "fa-layer-group": "<path d=\"m12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5\"/>",
  "fa-user-cog": "<circle cx=\"10\" cy=\"8\" r=\"3\"/><path d=\"M3 20a7 7 0 0 1 14 0\"/><path d=\"m19 10 1 1 2-.2v2.4l-2 .2-1 1-1-.9-2-.2v-2.4l2-.2Z\"/>",
  "fa-paint-brush": "<path d=\"m14 4 6 6-9 9-6-6Zm-9 9-2 7 7-2M14 4l2-2 6 6-2 2\"/>",
  "fa-hard-hat": "<path d=\"M3 14a9 9 0 0 1 18 0v2H3Zm9-9v9M2 18h20\"/>",
  "fa-book": "<path d=\"M4 4h7a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4Zm16 0h-6v17a3 3 0 0 1 3-3h3Z\"/>",
  "fa-laptop-code": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"12\" rx=\"1\"/><path d=\"m9 8-2 2 2 2m6-4 2 2-2 2m-3-5-1 6M2 20h20l-2-4H4Z\"/>",
  "fa-chevron-up": "<path d=\"m5 15 7-7 7 7\"/>",
  "fa-vector-square": "<rect x=\"5\" y=\"5\" width=\"14\" height=\"14\"/><path d=\"M2 2h4v4H2zm16 0h4v4h-4zM2 18h4v4H2zm16 0h4v4h-4z\"/>",
  "fa-film": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M7 3v18m10-18v18M3 8h4m-4 8h4m10-8h4m-4 8h4\"/>",
  "fa-cube": "<path d=\"m12 2 9 5v10l-9 5-9-5V7Zm0 0v10m9-5-9 5-9-5m9 5v10\"/>",
  "fa-tools": "<path d=\"m14 7 3-3 4 4-3 3M4 20l9-9M4 4l5 5-3 3-5-5V4Zm9 9 7 7\"/>",
  "fa-file-word": "<path d=\"M6 2h9l5 5v15H6zM15 2v5h5M8 11l2 7 2-5 2 5 2-7\"/>",
  "fa-file-excel": "<path d=\"M6 2h9l5 5v15H6zM15 2v5h5M9 11l6 6m0-6-6 6\"/>",
  "fa-file-powerpoint": "<path d=\"M6 2h9l5 5v15H6zM15 2v5h5M9 17v-7h4a2 2 0 0 1 0 4H9\"/>",
  "fa-python": "<path d=\"M12 3c-5 0-5 2-5 5v2h8v2H5c-3 0-3 2-3 5s2 4 5 4h2v-3c0-2 1-3 3-3h4c2 0 3-1 3-3V8c0-3-2-5-7-5Z\"/><circle cx=\"10\" cy=\"6\" r=\".7\"/>",
  "fa-js": "<rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"2\"/><text x=\"12\" y=\"17\" font-size=\"10\">JS</text>",
  "fa-wrench": "<path d=\"M14 6a6 6 0 0 0-8 8L3 17l4 4 3-3a6 6 0 0 0 8-8l-4 4-4-4Z\"/>",
  "fa-file-alt": "<path d=\"M6 2h9l5 5v15H6zM15 2v5h5M9 12h8m-8 4h8\"/>",
  "fa-people-arrows": "<circle cx=\"7\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"8\" r=\"3\"/><path d=\"M2 20a5 5 0 0 1 10 0m0 0a5 5 0 0 1 10 0M10 13l4 2m-4-2 2-2m-2 2 2 2\"/>",
  "fa-crown": "<path d=\"m2 7 5 4 5-7 5 7 5-4-2 13H4Zm2 16h16\"/>",
  "fa-palette": "<path d=\"M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4 2 2 0 0 1 2-3h2a3 3 0 0 0 3-3c0-4-4-8-9-8Z\"/><circle cx=\"7\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"16\" cy=\"8\" r=\"1\"/>",
  "fa-globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18\"/>",
  "fa-whatsapp": "<path d=\"M20 11a8 8 0 0 1-12 7L4 19l1-4a8 8 0 1 1 15-4Z\"/><path d=\"M9 8c0 3 3 6 6 6l1-2-2-1-1 1c-1-1-2-2-2-3l1-1-1-2Z\"/>",
  "fa-linkedin": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><text x=\"12\" y=\"16\" font-size=\"10\">in</text>",
  "fa-facebook": "<path d=\"M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.2v3h2.8v8Z\"/>",
  "fa-youtube": "<rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"4\"/><path d=\"m10 9 5 3-5 3z\"/>",
  "fa-x-twitter": "<path d=\"M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-5-7.1L5.7 22H2.6l7.3-8.4L2.2 2h6.4l4.6 6.5ZM17.8 20h1.7L7.7 3.9H5.9Z\"/>",
  "fa-link": "<path d=\"M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7M8 16l8-8\"/>",
  "fa-instagram": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"18\" cy=\"6\" r=\"1\"/>",
  "fa-behance": "<rect x=\"2\" y=\"6\" width=\"20\" height=\"13\" rx=\"2\"/><text x=\"12\" y=\"15\" font-size=\"8\">Bē</text>",
  "fa-github": "<path d=\"M9 19c-5 1-5-3-7-4m14 7v-3a3 3 0 0 0-1-2c4 0 7-2 7-7a5 5 0 0 0-1-3 5 5 0 0 0-1-4s-2 0-4 2a14 14 0 0 0-8 0C6 3 4 3 4 3a5 5 0 0 0-1 4 5 5 0 0 0-1 3c0 5 3 7 7 7a3 3 0 0 0-1 2v3\"/>",
  "fa-check-circle": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8 12 3 3 5-6\"/>"
};
  const aliases = { 'fa-user-cog':'fa-user-cog', 'fa-screwdriver-wrench':'fa-screwdriver-wrench', 'fa-tools':'fa-tools' };
  const ns = 'http://www.w3.org/2000/svg';
  function renderIcon(node) {
    if (!node || node.dataset.paIconReady === 'true') return;
    const classes = [...node.classList];
    const key = classes.find(name => Object.prototype.hasOwnProperty.call(paths,name));
    if (!key) return;
    const svg = document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('class',['pa-icon',...classes.filter(c => !c.startsWith('fa-') && c !== 'fas' && c !== 'far' && c !== 'fab')].join(' '));
    svg.setAttribute('aria-hidden', node.getAttribute('aria-hidden') || 'true');
    svg.setAttribute('focusable','false');
    svg.innerHTML = paths[key];
    node.replaceWith(svg);
    svg.dataset.paIconReady = 'true';
  }
  function scan(root) {
    if (root.matches && root.matches('i[class*="fa-"]')) renderIcon(root);
    if (root.querySelectorAll) root.querySelectorAll('i[class*="fa-"]').forEach(renderIcon);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',() => scan(document),{once:true});
  else scan(document);
  new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => { if(node.nodeType===1) scan(node); }))).observe(document.documentElement,{childList:true,subtree:true});
})();
