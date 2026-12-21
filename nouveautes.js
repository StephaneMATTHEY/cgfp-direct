// Seule la fiche française publique alimente cette rubrique.
async function afficherNouveautes() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch('https://itunes.apple.com/lookup?id=6762562677&country=fr', {
      credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-cache', signal: controller.signal
    });
    if (!response.ok) return;
    const {results} = await response.json();
    const app = results.find(item => item.trackId === 6762562677);
    if (!app || !/^\d+(\.\d+){1,2}$/.test(app.version) || typeof app.releaseNotes !== 'string') return;
    const lines = app.releaseNotes.split(/\r?\n/).map(line => line.replace(/^\s*[•-]?\s*/, '')).filter(Boolean);
    if (!lines.length) return;
    const notes = document.getElementById('notes');
    for (const line of lines) {
      const item = document.createElement('li');
      item.textContent = line;
      notes.append(item);
    }
    document.getElementById('version').textContent = app.version;
    notes.hidden = false;
  } catch {
    // Le lien vers la fiche reste visible si Apple est inaccessible.
  } finally {
    clearTimeout(timer);
  }
}
afficherNouveautes();
