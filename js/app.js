/* SGMASPATECH · Prototipo de interfaz
   Los datos viven en el navegador (localStorage); no hay base de datos ni servidor. */

const KEY_EMPRESAS = 'sgm_empresas';
const KEY_OPS = 'sgm_oportunidades';
const ETAPAS = ['Prospección', 'Propuesta', 'Negociación', 'Ganada', 'Perdida'];
const TAG = { 'Prospecto': 't2', 'En negociación': 't3', 'Cliente': 't1' };

const SEED_EMPRESAS = [
  { id: 1, nombre: 'Constructora Del Valle', ciudad: 'Hermosillo', estatus: 'Prospecto' },
  { id: 2, nombre: 'Ferretería El Pino', ciudad: 'Caborca', estatus: 'Cliente' },
  { id: 3, nombre: 'Baterías del Norte', ciudad: 'Hermosillo', estatus: 'Prospecto' },
  { id: 4, nombre: 'Logística Sonorense', ciudad: 'Cd. Obregón', estatus: 'En negociación' },
  { id: 5, nombre: 'Agrícola San Pedro', ciudad: 'Navojoa', estatus: 'Cliente' },
  { id: 6, nombre: 'Muebles Pitic', ciudad: 'Hermosillo', estatus: 'Prospecto' }
];
const SEED_OPS = [
  { id: 1, empresaId: 3, nombre: 'Control de servicios a domicilio', etapa: 'Prospección', monto: 40000 },
  { id: 2, empresaId: 6, nombre: 'Catálogo en línea', etapa: 'Prospección', monto: 25000 },
  { id: 3, empresaId: 1, nombre: 'Sistema de cotizaciones', etapa: 'Propuesta', monto: 120000 },
  { id: 4, empresaId: 2, nombre: 'Punto de venta', etapa: 'Propuesta', monto: 60000 },
  { id: 5, empresaId: 4, nombre: 'Rastreo de unidades', etapa: 'Negociación', monto: 95000 },
  { id: 6, empresaId: 5, nombre: 'Control de cosecha', etapa: 'Ganada', monto: 45000 }
];

function cargar(clave, semilla) {
  try {
    const v = JSON.parse(localStorage.getItem(clave));
    if (Array.isArray(v)) return v;
  } catch (e) { /* sin almacenamiento disponible */ }
  return semilla.map(x => ({ ...x }));
}
function guardar() {
  try {
    localStorage.setItem(KEY_EMPRESAS, JSON.stringify(empresas));
    localStorage.setItem(KEY_OPS, JSON.stringify(ops));
  } catch (e) { /* sin almacenamiento disponible */ }
}

let empresas = cargar(KEY_EMPRESAS, SEED_EMPRESAS);
let ops = cargar(KEY_OPS, SEED_OPS);
let vistaActual = 'panel';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dinero = n => (typeof n === 'number' && isFinite(n)) ? '$' + n.toLocaleString('es-MX') + ' MXN' : '—';
const nombreEmpresa = id => (empresas.find(e => e.id === id) || {}).nombre || '—';

/* ---------- Navegación entre pantallas ---------- */
function mostrar(vista) {
  vistaActual = vista;
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('hidden', v.id !== 'view-' + vista));
  document.querySelectorAll('#nav a[data-view]').forEach(a => a.classList.toggle('on', a.dataset.view === vista));
  const rutas = { panel: 'Inicio', empresas: 'Inicio › Empresas', oportunidad: 'Inicio › Oportunidades › Nueva' };
  $('crumb').textContent = rutas[vista];
  if (vista === 'panel') renderPanel();
  if (vista === 'empresas') renderEmpresas();
  if (vista === 'oportunidad') prepararOportunidad();
}
function ruta() {
  const v = (location.hash || '#panel').slice(1);
  mostrar(['panel', 'empresas', 'oportunidad'].includes(v) ? v : 'panel');
}
window.addEventListener('hashchange', ruta);

/* ---------- Pantalla 1: Panel ---------- */
function renderPanel() {
  const abiertas = ops.filter(o => !['Ganada', 'Perdida'].includes(o.etapa));
  const monto = abiertas.reduce((s, o) => s + (typeof o.monto === 'number' && isFinite(o.monto) ? o.monto : 0), 0);
  const clientes = empresas.filter(e => e.estatus === 'Cliente').length;
  $('kpis').innerHTML = [
    ['Empresas registradas', empresas.length],
    ['Oportunidades abiertas', abiertas.length],
    ['Monto en negociación', dinero(monto)],
    ['Clientes', clientes]
  ].map(([t, v]) => `<div class="card kpi"><small>${t}</small><b>${v}</b></div>`).join('');

  $('kanban').innerHTML = ETAPAS.map(etapa => {
    const lista = ops.filter(o => o.etapa === etapa);
    const tarjetas = lista.map(o => `<div class="deal">${esc(nombreEmpresa(o.empresaId))}<span>${esc(o.nombre)}</span><i>${dinero(o.monto)}</i></div>`).join('');
    return `<div class="stage"><h4>${etapa.toUpperCase()} (${lista.length})</h4>${tarjetas || '<p class="vacio">Sin oportunidades</p>'}</div>`;
  }).join('');
}

/* ---------- Pantalla 2: Empresas ---------- */
function renderEmpresas() {
  let lista = empresas;
  const q = $('q').value.trim().toLowerCase();
  const f = $('fEstatus').value;
  lista = lista.filter(e => (!q || (e.nombre + ' ' + e.ciudad).toLowerCase().includes(q)) && (!f || e.estatus === f));
  $('tblEmpresas').innerHTML = lista.map(e => `
    <tr>
      <td><b>${esc(e.nombre)}</b></td>
      <td>${esc(e.ciudad)}</td>
      <td><span class="tag ${TAG[e.estatus] || 't2'}">${esc(e.estatus)}</span></td>
      <td>${ops.filter(o => o.empresaId === e.id).length}</td>
      <td><button class="btn sec small" data-borrar="${e.id}">Eliminar</button></td>
    </tr>`).join('');
  $('sinResultados').classList.toggle('hidden', lista.length > 0);
}

$('btnNuevaEmpresa').addEventListener('click', () => {
  $('formEmpresa').classList.remove('hidden');
  $('empNombre').focus();
});
$('btnCancelarEmpresa').addEventListener('click', () => {
  $('formEmpresa').reset();
  $('formEmpresa').classList.add('hidden');
});

$('tblEmpresas').addEventListener('click', ev => {
  const b = ev.target.closest('[data-borrar]');
  if (!b) return;
  pedirConfirmacion(Number(b.dataset.borrar));
});

function eliminarEmpresa(id) {
  empresas = empresas.filter(e => e.id !== id);
  ops = ops.filter(o => o.empresaId !== id);
  guardar();
  renderEmpresas();
  aviso('Empresa eliminada');
}

/* Validación por campo: marca el campo y explica qué corregir. */
function error(id, mensaje) {
  $(id).classList.toggle('err', !!mensaje);
  const m = document.querySelector('.msg.e[data-for="' + id + '"]');
  if (m) m.textContent = mensaje || '';
  return !mensaje;
}
function aviso(texto) {
  const t = $('toast');
  t.textContent = '✔ ' + texto;
  t.classList.remove('hidden');
  clearTimeout(aviso.timer);
  aviso.timer = setTimeout(() => t.classList.add('hidden'), 3000);
}

$('formEmpresa').addEventListener('submit', ev => {
  ev.preventDefault();
  let ok = error('empNombre', $('empNombre').value.trim() ? '' : 'Escribe el nombre de la empresa.');
  ok = error('empCiudad', $('empCiudad').value.trim() ? '' : 'Escribe la ciudad donde se ubica.') && ok;
  if (!ok) return;
  const nombre = $('empNombre').value.trim();
  empresas.push({ id: Date.now(), nombre, ciudad: $('empCiudad').value.trim(), estatus: $('empEstatus').value });
  guardar();
  $('formEmpresa').reset();
  $('formEmpresa').classList.add('hidden');
  renderEmpresas();
  aviso('Empresa “' + nombre + '” guardada correctamente');
});

$('q').addEventListener('input', renderEmpresas);
$('fEstatus').addEventListener('change', renderEmpresas);

/* Confirmación antes de eliminar */
let porEliminar = null;
function pedirConfirmacion(id) {
  const e = empresas.find(x => x.id === id);
  if (!e) return;
  const n = ops.filter(o => o.empresaId === id).length;
  porEliminar = id;
  $('modalTitulo').textContent = '¿Eliminar “' + e.nombre + '”?';
  $('modalTexto').textContent = (n ? 'También se eliminarán sus ' + n + ' oportunidad(es). ' : '') + 'Esta acción no se puede deshacer.';
  $('modal').classList.remove('hidden');
  $('modalCancelar').focus();
}
function cerrarModal() {
  porEliminar = null;
  $('modal').classList.add('hidden');
}
$('modalCancelar').addEventListener('click', cerrarModal);
$('modalConfirmar').addEventListener('click', () => {
  const id = porEliminar;
  cerrarModal();
  if (id !== null) eliminarEmpresa(id);
});
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') cerrarModal(); });

/* ---------- Pantalla 3: Nueva oportunidad ---------- */
function prepararOportunidad() {
  $('opEmpresa').innerHTML = '<option value="">Seleccione…</option>' +
    empresas.map(e => `<option value="${e.id}">${esc(e.nombre)}</option>`).join('');
}

$('formOp').addEventListener('submit', ev => {
  ev.preventDefault();
  const montoTxt = $('opMonto').value.trim().replace(/[$,\s]/g, '');
  let ok = error('opEmpresa', $('opEmpresa').value ? '' : 'Selecciona la empresa a la que pertenece la oportunidad.');
  ok = error('opNombre', $('opNombre').value.trim() ? '' : 'Escribe un nombre para identificar la oportunidad.') && ok;
  ok = error('opMonto', (montoTxt === '' || /^\d+(\.\d{1,2})?$/.test(montoTxt)) ? '' : 'Escribe solo números, por ejemplo 85000.') && ok;
  if (!ok) return;
  const monto = montoTxt === '' ? null : Number(montoTxt);
  const nombre = $('opNombre').value.trim();
  const empresaId = Number($('opEmpresa').value);
  const etapa = $('opEtapa').value;
  ops.push({ id: Date.now(), empresaId, nombre, etapa, monto, fecha: $('opFecha').value });
  if (etapa === 'Ganada') {
    const e = empresas.find(x => x.id === empresaId);
    if (e) e.estatus = 'Cliente';
  }
  guardar();
  $('formOp').reset();
  aviso('Oportunidad “' + nombre + '” guardada correctamente');
  location.hash = '#panel';
});

/* ---------- Ayuda en contexto ---------- */
const AYUDA = {
  panel: ['Panel de seguimiento', [
    'Los indicadores de arriba resumen empresas, oportunidades abiertas y el monto en negociación.',
    'Cada columna es una etapa de venta. Las tarjetas muestran la empresa, la oportunidad y su monto.',
    'Usa “+ Nueva oportunidad” para registrar un trato.'
  ]],
  empresas: ['Empresas', [
    'Busca por nombre o ciudad y filtra por estatus con los controles de arriba de la tabla.',
    '“+ Nueva empresa” abre el formulario. Nombre y ciudad son obligatorios.',
    '“Eliminar” pide confirmación y también borra las oportunidades de esa empresa.'
  ]],
  oportunidad: ['Nueva oportunidad', [
    'Elige la empresa y escribe un nombre que identifique el trato.',
    'Etapas: Prospección → Propuesta → Negociación → Ganada / Perdida.',
    'Si la marcas como Ganada, la empresa pasa automáticamente a Cliente.',
    'El monto es opcional; escríbelo solo con números (85000).'
  ]]
};
function abrirAyuda(vista) {
  const [titulo, puntos] = AYUDA[vista] || AYUDA.panel;
  $('ayudaTitulo').textContent = 'Ayuda · ' + titulo;
  $('ayudaContenido').innerHTML = '<ul>' + puntos.map(p => `<li>${esc(p)}</li>`).join('') + '</ul>';
  $('ayuda').classList.remove('hidden');
}
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-help]');
  if (b) abrirAyuda(b.dataset.help);
});
$('navAyuda').addEventListener('click', ev => { ev.preventDefault(); abrirAyuda(vistaActual); });
$('cerrarAyuda').addEventListener('click', () => $('ayuda').classList.add('hidden'));

ruta();
