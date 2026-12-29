// Doubly linked list: same logic as the C program (struct Node { url, prev, next }).
class Node {
  constructor(url) { this.url = url; this.prev = null; this.next = null; }
}

let current = null; // struct Node *current = NULL;

const $ = (id) => document.getElementById(id);
const out = (msg) => { const l = $('log'); l.textContent += msg + '\n'; l.scrollTop = l.scrollHeight; };

function visitWebsite(url) {
  const newNode = new Node(url);
  newNode.prev = current;
  newNode.next = null;
  if (current !== null) {
    // free every node after current (forward history is deleted)
    let temp = current.next;
    while (temp !== null) { const del = temp; temp = temp.next; del.prev = del.next = null; }
    current.next = newNode;
  }
  current = newNode;
  out('Website visited: ' + current.url);
}

function goBack() {
  if (current === null || current.prev === null) { out('No previous website!'); return; }
  current = current.prev;
  out('Current website: ' + current.url);
}

function goForward() {
  if (current === null || current.next === null) { out('No next website!'); return; }
  current = current.next;
  out('Current website: ' + current.url);
}

function displayHistory() {
  if (current === null) { out('Browser history is empty!'); return; }
  let temp = current;
  while (temp.prev !== null) temp = temp.prev;
  out('\nBrowser History:');
  while (temp !== null) { out(temp.url + (temp === current ? '   <- current' : '')); temp = temp.next; }
}

function render() {
  $('pageUrl').textContent = current ? current.url : 'None yet';
  $('backBtn').disabled = !(current && current.prev);
  $('fwdBtn').disabled = !(current && current.next);

  const track = $('track');
  track.innerHTML = '';
  if (!current) {
    track.innerHTML = '<span class="end">current = NULL</span><span class="empty">The list is empty. Visit a website to create the first node.</span>';
    return;
  }
  let head = current;
  while (head.prev) head = head.prev;

  track.insertAdjacentHTML('beforeend', '<span class="end">NULL</span>');
  for (let n = head; n; n = n.next) {
    track.insertAdjacentHTML('beforeend', '<div class="link"><i></i></div>');
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.innerHTML = '<div class="tagspace">' + (n === current ? '<span class="tag">current</span>' : '') + '</div>';
    const card = document.createElement('div');
    card.className = 'node' + (n === current ? ' current' : '');
    const u = document.createElement('div'); u.className = 'url'; u.textContent = n.url;
    const p = document.createElement('div'); p.className = 'ptrs';
    p.innerHTML = '<div>prev</div><div>next</div>';
    card.append(u, p);
    slot.appendChild(card);
    track.appendChild(slot);
  }
  track.insertAdjacentHTML('beforeend', '<div class="link"><i></i></div><span class="end">NULL</span>');
  const cur = track.querySelector('.node.current');
  if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'center' });
}

$('visitForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('urlInput');
  const url = input.value.trim().split(/\s+/)[0]; // scanf("%99s") reads one word
  if (!url) { out('Enter a website URL first.'); input.focus(); return; }
  visitWebsite(url.slice(0, 99));
  input.value = '';
  render();
});
$('backBtn').addEventListener('click', () => { goBack(); render(); });
$('fwdBtn').addEventListener('click', () => { goForward(); render(); });
$('historyBtn').addEventListener('click', displayHistory);
$('clearBtn').addEventListener('click', () => { current = null; $('log').textContent = ''; render(); });

out('--- Browser History Management ---');
render();
