const V = 'videos/';
const COURSES = [
  { id: 'intro', size: [1600, 900], title: '1. Introduction', pages: 81, chapters: [
    [1, 'Généralités'], [15, 'La parole'], [41, 'Le texte'], [68, 'Tâches et évaluation']] },
  { id: 'mt', size: [1600, 1200], title: '2. Traduction automatique', pages: 158, chapters: [
    [1, 'Histoire et difficultés'], [27, 'Évaluation'], [52, 'Approches à règles'],
    [62, 'Traduction statistique'], [114, 'Traduction neuronale'], [129, 'Conclusion'], [150, 'Bonus']] },
  { id: 'tts', size: [1600, 900], title: '3. Synthèse vocale', pages: 179, chapters: [
    [1, 'Bases'], [20, 'Débuts et concaténation'], [29, 'Corpus et sélection d’unités'],
    [35, 'Synthèse HMM'], [59, 'Synthèse DNN'], [68, 'WaveNet et vocodeurs'],
    [87, 'Bout en bout'], [105, 'Évaluation'], [147, 'Blizzard, limites, éthique']],
    videos: { 22: [V + 'kempelen_machine.mp4', V + 'Salvete_articulatory.mp4'], 23: [V + 'voder.mp4'] } },
  { id: 'annexes', size: [2400, 696], sizes: { 8: [2282, 2400] }, title: 'Annexes', pages: 8, chapters: [
    [1, 'TTS in a nutshell'], [8, 'Vue d’ensemble ASR / TTS']] },
];

// Format d'une note : "@page étoiles titre", puis du texte.
// "## " intertitre, "- " puce, "| a | b" tableau, "! " piège, bloc entre ~~~ = formule, **gras**.
function NOTE(course, src) {
  const notes = ((window.NOTES ||= {})[course] ||= {});
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  for (const block of src.split(/^@/m).slice(1)) {
    const [head, ...lines] = block.trimEnd().split('\n');
    const [, page, stars, title] = head.match(/^(\d+) (\d) (.*)$/);
    let html = '', open = '', code = false;
    const wrap = tag => {
      if (open === tag) return;
      if (open) html += `</${open}>`;
      if (tag) html += `<${tag}>`;
      open = tag;
    };
    for (const l of lines) {
      if (l.startsWith('~~~')) { wrap(''); html += code ? '</pre>' : '<pre>'; code = !code; }
      else if (code) html += esc(l) + '\n';
      else if (l.startsWith('- ')) { wrap('ul'); html += `<li>${inline(l.slice(2))}</li>`; }
      else if (l.startsWith('| ')) { wrap('table'); html += `<tr>${l.slice(2).split(' | ').map(c => `<td>${inline(c)}</td>`).join('')}</tr>`; }
      else {
        wrap('');
        if (l.startsWith('## ')) html += `<h3>${inline(l.slice(3))}</h3>`;
        else if (l.startsWith('! ')) html += `<p class="trap">⚠ ${inline(l.slice(2))}</p>`;
        else if (l.trim()) html += `<p>${inline(l)}</p>`;
      }
    }
    wrap('');
    notes[page] = { stars: +stars, title: esc(title), html };
  }
}
