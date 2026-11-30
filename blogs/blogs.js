const PER_PAGE = 50;

const list = document.getElementById('list');
const more = document.getElementById('more');
let files = [];
let shown = 0;

async function init() {
  const res = await fetch('/blogs/posts.json');
  files = (await res.json()).sort().reverse();
  await loadMore();
}

async function loadMore() {
  const batch = files.slice(shown, shown + PER_PAGE);
  shown += batch.length;

  const items = await Promise.all(batch.map(async name => {
    const html = await (await fetch('/blogs/posts/' + name)).text();
    const title = new DOMParser().parseFromString(html, 'text/html').title || name;
    const date = name.slice(0, 10) + ' ' + name.slice(11, 16).replace('-', ':');
    return { name, title, date };
  }));

  items.forEach(p => {
    const div = document.createElement('div');
    div.className = 'item';
    const a = document.createElement('a');
    a.href = '/blogs/posts/' + p.name;
    a.textContent = p.title;
    const line = document.createElement('span');
    line.className = 'line';
    const small = document.createElement('small');
    small.textContent = p.date;
    div.append(a, line, small);
    list.appendChild(div);
  });

  more.style.display = shown < files.length ? 'block' : 'none';
}

more.addEventListener('click', e => {
  e.preventDefault();
  loadMore();
});

init();