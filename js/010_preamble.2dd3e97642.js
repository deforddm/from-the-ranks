const VERSION = '13.101.21';



if ((() => { try {
  const s = document.currentScript, m = s && /[?&]v=([^&#]+)/.exec(s.src || ''), k = 'ftr-pagecode';
  if (!m || decodeURIComponent(m[1]) === VERSION) { sessionStorage.removeItem(k); return false; }
  if (sessionStorage.getItem(k) === VERSION) return false;
  sessionStorage.setItem(k, VERSION); location.reload(); return true;
} catch(e) { return false; } })()) throw new Error('From the Ranks: this page belongs to another version; loading it again');
