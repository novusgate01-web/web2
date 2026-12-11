// Adds the visit source (the URL query string, e.g. ?GoogleAds) to every WhatsApp link,
// the same way as the old site: "... your services (from GoogleAds)".
// The source is kept for the browser tab so it survives moving between pages.
{
  const base = "Hi Novus Internet, I'm interested in your services";
  let src = location.search.slice(1);
  try {
    if (src) sessionStorage.setItem('novus_src', src);
    else src = sessionStorage.getItem('novus_src') || '';
  } catch (e) {}
  let tag = src;
  try { tag = decodeURIComponent(src.replace(/\+/g, ' ')); } catch (e) {}
  const text = tag ? base + ' (from ' + tag + ')' : base;
  const url = 'https://wa.me/31686389275?text=' + encodeURIComponent(text);
  for (const a of document.querySelectorAll('a[href^="https://wa.me/"]')) a.href = url;
}
