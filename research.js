(() => {
  const papers = [...document.querySelectorAll('.paper[data-area]')];
  const toolbar = document.querySelector('.research-toolbar');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const status = document.querySelector('.filter-status');
  function filterPapers(area) {
    let count = 0;
    papers.forEach(paper => {
      paper.hidden = area !== 'all' && paper.dataset.area !== area;
      if (!paper.hidden) count++;
    });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === area)));
    status.textContent = `${count} ${count === 1 ? 'project' : 'projects'}`;
  }
  if (toolbar) {
    toolbar.hidden = false;
    filters.forEach(button => button.addEventListener('click', () => filterPapers(button.dataset.filter)));
    function revealLinkedPaper() {
      const target = papers.find(paper => `#${paper.id}` === window.location.hash);
      if (target && target.hidden) {
        filterPapers('all');
        target.scrollIntoView({ block: 'start' });
      }
    }
    window.addEventListener('hashchange', revealLinkedPaper);
    document.querySelectorAll('.map-entry').forEach(link => link.addEventListener('click', () => filterPapers('all')));
    revealLinkedPaper();
  }

  const explorer = document.querySelector('.benchmark-explorer');
  const select = document.querySelector('#benchmark-metric');
  const chart = document.querySelector('#benchmark-chart');
  const table = document.querySelector('#qure-vl table');
  if (explorer && table) {
    const records = [];
    [...table.tBodies].forEach((group, groupIndex) => {
      [...group.rows].forEach(row => {
        if (row.cells.length !== 4) return;
        records.push({
          name: groupIndex === 0 ? 'Qure-VL · Classification → FIR' : row.cells[0].textContent.trim(),
          group: ['ours', 'open', 'closed'][groupIndex],
          scores: [...row.cells].slice(1).map(cell => Number(cell.textContent.trim()))
        });
      });
    });
    function renderComparison() {
      const metric = Number(select.value);
      const label = select.options[select.selectedIndex].text;
      chart.replaceChildren();
      chart.setAttribute('aria-label', `${label} comparison, scale 0 to 1`);
      [...records].sort((a, b) => b.scores[metric] - a.scores[metric]).forEach(record => {
        const row = document.createElement('div');
        row.className = `chart-row chart-${record.group}`;
        row.setAttribute('role', 'listitem');
        const name = document.createElement('span'); name.className = 'chart-name'; name.textContent = record.name;
        const track = document.createElement('span'); track.className = 'chart-track'; track.setAttribute('aria-hidden', 'true');
        const bar = document.createElement('span'); bar.style.width = `${record.scores[metric] * 100}%`; track.append(bar);
        const value = document.createElement('span'); value.className = 'chart-value'; value.textContent = record.scores[metric].toFixed(3);
        row.append(name, track, value); chart.append(row);
      });
    }
    renderComparison(); explorer.hidden = false;
    select.addEventListener('change', renderComparison);
  }
})();
