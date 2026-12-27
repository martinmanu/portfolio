// Illustrative support-ticket workflow drawn with @zenode/designer.
import * as Zenode from '@zenode/designer';

const host = document.getElementById('zenode');
const W = 1120, H = 520;
const style = (id, extra) => ({ id, color: '#ffffff', stroke: { width: 1.6, color: '#121c36', strokeDasharray: [] },
  textColor: '#121c36', transparency: 1, ...extra });
const card = style('card', { width: 156, height: 62, borderRadius: { leftTop: 8, leftBottom: 8, rightTop: 8, rightBottom: 8 } });

Zenode.initializeCanvas('#zenode', {
  canvas: { width: W, height: H, backgroundColor: '#ffffff', grid: { gridEnabled: true, gridType: 'dotted', gridColor: '#c3cce0', gridTransparency: 1, gridSize: 20, gridShape: 'circle', gridDimension: 1 } },
  canvasProperties: { zoomEnabled: false, zoomOnScroll: false, zoomOnDoubleClick: false, panEnabled: false, snapToGrid: true,
    keyboardShortcuts: { enabled: false }, contextPad: { enabled: false } },
  connections: { default: Object.fromEntries(['straight', 'l-bent'].map(k => [k, { type: k === 'straight' ? 'line' : 'l-bent', style: k === 'straight' ? 'solid' : 'cornered', color: '#121c36', width: 1.6, lineStyle: { dashArray: [], markerEnd: 'arrow', innerTextEnabled: false } }])) },
  shapes: { default: { rectangle: [card], circle: [style('event', { radius: 30 })], rhombus: [style('gate', { width: 118, height: 96, color: '#fff4d6' })] } },
});

Zenode.clear(); // the engine seeds a sample diagram on start

// id, shape, variant, x, y, label
const nodes = [
  ['in', 'circle', 'event', 60, 100, 'Ticket'],
  ['classify', 'rectangle', 'card', 230, 100, 'Classify intent'],
  ['search', 'rectangle', 'card', 450, 100, 'Search knowledge'],
  ['draft', 'rectangle', 'card', 670, 100, 'Draft a reply'],
  ['sure', 'rhombus', 'gate', 900, 100, 'Confident?'],
  ['review', 'rectangle', 'card', 900, 260, 'Human review'],
  ['ok', 'rhombus', 'gate', 670, 260, 'Approved?'],
  ['send', 'rectangle', 'card', 450, 260, 'Send reply'],
  ['done', 'circle', 'event', 230, 260, 'Solved'],
  ['engineer', 'rectangle', 'card', 900, 420, 'Engineer debugs'],
  ['fix', 'rectangle', 'card', 670, 420, 'Ship the fix'],
  ['learn', 'rectangle', 'card', 450, 420, 'Update knowledge'],
];
for (const [id, type, shapeVariantId, x, y, label] of nodes)
  Zenode.addNode({ id, type, shapeVariantId, x, y, content: { layout: 'text-only', items: [{ kind: 'text', value: label, fontSize: 14, fontWeight: '600', color: '#121c36' }] } });

const edge = (a, ap, b, bp, type = 'straight') => Zenode.addEdge({ sourceNodeId: a, sourcePortId: ap, targetNodeId: b, targetPortId: bp, type });
[['in','right','classify','left'], ['classify','right','search','left'], ['search','right','draft','left'], ['draft','right','sure','left'],
 ['sure','bottom','review','top'], ['review','left','ok','right'], ['ok','left','send','right'], ['send','left','done','right'],
 ['engineer','left','fix','right'], ['fix','left','learn','right'], ['ok','top','draft','bottom']].forEach(e => edge(...e));
edge('ok', 'bottom', 'engineer', 'top', 'l-bent');
edge('learn', 'left', 'done', 'bottom', 'l-bent');

// Branch labels, added to the same zoom layer as the Zenode nodes.
const layer = host.querySelector('g.placed-nodes');
for (const [text, x, y] of [['yes', 910, 185], ['yes', 565, 250], ['redraft', 678, 185], ['escalate', 678, 335]]) {
  const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  Object.entries({ x, y, 'font-size': 13, fill: '#4d5874' }).forEach(([k, v]) => t.setAttribute(k, v));
  t.textContent = text; layer.parentNode.appendChild(t);
}

const path = ['in','classify','search','draft','sure','review','ok','send','done'];
const run = document.getElementById('run');
run.addEventListener('click', async () => {
  run.disabled = true;
  const wait = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450;
  for (const id of path) {
    Zenode.updateNodeVisualState(id, { status: 'running' });
    await new Promise(r => setTimeout(r, wait));
    Zenode.updateNodeVisualState(id, { status: 'success' });
  }
  await new Promise(r => setTimeout(r, 1500));
  path.forEach(id => Zenode.updateNodeVisualState(id, { status: 'idle' }));
  run.disabled = false;
});
document.getElementById('reset').addEventListener('click', () => location.reload());
