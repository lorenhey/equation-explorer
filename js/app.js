/**
 * EQUATION EXPLORER - Coordinador de Interfaz de Usuario / UI Coordinator
 * Orquesta idioma (ES/EN), tema (Sistema/Claro/Oscuro), grafo interactivo, resolvedor y catálogo.
 * Dedicado al dominio público / Dedicated to the public domain (CC0 1.0 Universal).
 */

document.addEventListener('DOMContentLoaded', () => {
  const data = window.PHYSICS_DATA;
  const MF = window.MathFormat;
  if (!data || !MF) {
    console.error('Faltan dependencias locales (PHYSICS_DATA o MathFormat).');
    return;
  }

  const escapeHtml = MF.escapeHtml;

  // 1. Inicializar motores
  const engine = new PhysicsGraphEngine(data);
  const solver = new EquationSolver(data);

  const canvas = document.getElementById('graph-canvas');
  let renderer = null;
  if (canvas) {
    renderer = new PhysicsGraphRenderer(canvas, engine, {
      onNodeSelect: handleNodeSelected
    });
  }

  // 2. Control de tema: Sistema (default) / Claro (#ffffff) / Oscuro (#000000)
  const THEME_STORAGE_KEY = 'eqx-theme-mode';
  const themeButtons = document.querySelectorAll('[data-theme-choice]');
  const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function getSavedThemeMode() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
    } catch (_) {
      // Sin acceso a localStorage
    }
    return 'system';
  }

  function applyThemeMode(mode, persist = true) {
    const valid = (mode === 'light' || mode === 'dark') ? mode : 'system';
    document.documentElement.setAttribute('data-theme-mode', valid);
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, valid);
      } catch (_) {}
    }
    themeButtons.forEach(btn => {
      const isActive = btn.getAttribute('data-theme-choice') === valid;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      btn.classList.toggle('active', isActive);
    });
    if (renderer) {
      // Esperar un frame para que CSS recalcule variables y redibujar el Canvas
      requestAnimationFrame(() => renderer.refreshTheme());
    }
  }

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      applyThemeMode(btn.getAttribute('data-theme-choice'), true);
    });
  });

  if (systemDarkQuery.addEventListener) {
    systemDarkQuery.addEventListener('change', () => {
      if (document.documentElement.getAttribute('data-theme-mode') === 'system' && renderer) {
        requestAnimationFrame(() => renderer.refreshTheme());
      }
    });
  }

  applyThemeMode(getSavedThemeMode(), false);

  // 2b. Internacionalización offline (ES por defecto / EN)
  const LANG_STORAGE_KEY = 'eqx-lang';
  const langButtons = document.querySelectorAll('[data-lang-choice]');

  const I18N = {
    es: {
      page_title: 'Equation Explorer — Grafo computable de ecuaciones físicas',
      masthead_sub: 'v1.8.0 · SI · 137 ecuaciones',
      nav_graph: 'Grafo causal',
      nav_solver: 'Resolvedor e inferencia',
      nav_catalog: 'Catálogo del corpus',
      nav_treatise: 'Modelo formal',
      nav_cli: 'CLI y Python (eqx)',
      theme_label: 'Tema',
      theme_system: 'Sistema',
      theme_light: 'Claro',
      theme_dark: 'Oscuro',
      corpus_loaded: 'Corpus cargado',
      stat_equations: 'Ecuaciones',
      stat_quantities: 'Magnitudes',
      stat_constants: 'Constantes',
      stat_assumptions: 'Hipótesis',
      link_source: 'Código fuente (GitHub)',
      link_license: 'Licencia CC0 1.0',
      filter_domain_aria: 'Filtrar por dominio',
      domain_all: 'Todos (137)',
      domain_mech: 'Mecánica',
      domain_thermo: 'Termodinámica',
      domain_em: 'Electromagnetismo',
      domain_rel: 'Relatividad',
      graph_search_ph: 'Buscar símbolo, magnitud o ecuación...',
      graph_search_aria: 'Buscar en el grafo',
      btn_center: 'Centrar',
      btn_pause: 'Pausar simulación',
      btn_resume: 'Reanudar simulación',
      btn_clear_highlight: 'Limpiar resaltado',
      path_summary: 'Buscar camino de derivación causal entre dos ecuaciones',
      path_source_lbl: 'Origen:',
      path_target_lbl: 'Destino:',
      btn_find_path: 'Trazar camino',
      inspector_title: 'Inspección de nodo',
      inspector_close_aria: 'Cerrar inspector',
      inspector_empty: 'Seleccioná cualquier nodo del grafo para consultar sus variables, unidades e hipótesis.',
      legend_aria: 'Leyenda del grafo',
      legend_qty: 'Magnitud',
      legend_const: 'Constante',
      legend_assump: 'Hipótesis',
      legend_deriv: 'Derivación',
      solver_h1: 'Resolvedor e inferencia causal',
      solver_lead: 'Despeje multidireccional de ecuaciones del corpus con evaluación en unidades del SI y encadenamiento hacia adelante (forward chaining) entre magnitudes.',
      presets_legend: 'Escenarios de referencia (8)',
      fc_legend: 'Inferencia hacia adelante',
      fc_hint: 'Marcá las magnitudes conocidas y elegí la incógnita objetivo:',
      fc_target_lbl: 'Magnitud objetivo:',
      catalog_h1: 'Catálogo del corpus',
      catalog_lead: 'Índice completo de las 137 ecuaciones, 30 magnitudes físicas, 8 constantes universales (CODATA) y 12 hipótesis de validez.',
      catalog_sections_aria: 'Secciones del catálogo',
      cat_tab_eq: 'Ecuaciones (137)',
      cat_tab_qty: 'Magnitudes (30)',
      cat_tab_const: 'Constantes (8)',
      cat_tab_assump: 'Hipótesis (12)',
      cat_domain_aria: 'Filtrar ecuaciones por dominio',
      cat_domain_all: 'Todos los dominios',
      cat_search_ph: 'Filtrar por ID, nombre, símbolo o expresión...',
      cat_search_aria: 'Filtrar catálogo',
      th_domain: 'Dominio',
      th_equation: 'Ecuación',
      th_expression: 'Expresión',
      th_actions: 'Acciones',
      th_quantity: 'Magnitud',
      th_symbol: 'Símbolo',
      th_dimension: 'Dimensión',
      th_si_unit: 'Unidad SI',
      th_type: 'Tipo',
      th_constant: 'Constante',
      th_value: 'Valor',
      th_reference: 'Referencia',
      th_assumption: 'Hipótesis',
      th_description: 'Descripción',
      th_equations: 'Ecuaciones',
      // Dinámicos
      const_abbr: '(cte.)',
      assumptions_heading: 'Hipótesis de validez',
      derives_from: 'Deriva de',
      default_eq_desc: 'Ecuación física registrada en el corpus.',
      vars_and_consts: 'Variables y constantes',
      col_sym_short: 'Símb.',
      open_in_solver: 'Abrir en resolvedor',
      meta_quantity: 'Magnitud física',
      dimensionless: 'Adimensional',
      dimless_short: 'adim.',
      nature_label: 'Naturaleza',
      type_vector: 'Vectorial',
      type_scalar: 'Escalar',
      related_eqs_qty: 'Ecuaciones donde interviene',
      more_in_catalog: 'Y {n} ecuaciones más en el catálogo.',
      meta_constant: 'Constante universal',
      meta_assumption: 'Hipótesis de validez',
      related_eqs_assump: 'Ecuaciones sujetas a esta hipótesis',
      no_path_prefix: 'No existe un camino dirigido de derivación desde',
      no_path_mid: 'hasta',
      path_found: 'Camino encontrado',
      node_singular: 'nodo',
      node_plural: 'nodos',
      target_already_known: 'La magnitud objetivo ya figura entre las magnitudes conocidas.',
      no_closed_chain: 'Sin cadena cerrada hacia {target} con las magnitudes marcadas. Agregá más datos conocidos o cambiá el objetivo.',
      solves_for: 'Despeja',
      from_vars: 'desde:',
      solved_in: 'Resuelto en',
      step_singular: 'paso',
      step_plural: 'pasos',
      highlight_path_btn: 'Resaltar camino en el grafo',
      evaluated_value: 'Valor evaluado',
      steps_heading: 'Desarrollo y sustitución',
      scenario_note: 'Nota del escenario:',
      constants_used: 'Constantes universales empleadas',
      val_codata: 'Valor (CODATA)',
      active_assumptions: 'Hipótesis activas:',
      solve_for_label: 'Despejar:',
      corpus_equation: 'Ecuación del corpus',
      solved_for_caption: 'Despejada para',
      inputs_si: 'Entradas (SI)',
      locate_in_graph: 'Ubicar ecuación en el grafo',
      showing_count: 'Mostrando {shown} de {total} {label}',
      lbl_equations: 'ecuaciones',
      lbl_quantities: 'magnitudes',
      lbl_constants: 'constantes',
      lbl_assumptions: 'hipótesis',
      btn_solve: 'Resolver',
      btn_graph: 'Grafo'
    },
    en: {
      page_title: 'Equation Explorer — Computable physics equation graph',
      masthead_sub: 'v1.8.0 · SI · 137 equations',
      nav_graph: 'Causal graph',
      nav_solver: 'Solver & inference',
      nav_catalog: 'Corpus catalog',
      nav_treatise: 'Formal model',
      nav_cli: 'CLI & Python (eqx)',
      theme_label: 'Theme',
      theme_system: 'System',
      theme_light: 'Light',
      theme_dark: 'Dark',
      corpus_loaded: 'Loaded corpus',
      stat_equations: 'Equations',
      stat_quantities: 'Quantities',
      stat_constants: 'Constants',
      stat_assumptions: 'Assumptions',
      link_source: 'Source code (GitHub)',
      link_license: 'CC0 1.0 License',
      filter_domain_aria: 'Filter by domain',
      domain_all: 'All (137)',
      domain_mech: 'Mechanics',
      domain_thermo: 'Thermodynamics',
      domain_em: 'Electromagnetism',
      domain_rel: 'Relativity',
      graph_search_ph: 'Search symbol, quantity, or equation...',
      graph_search_aria: 'Search in graph',
      btn_center: 'Center',
      btn_pause: 'Pause simulation',
      btn_resume: 'Resume simulation',
      btn_clear_highlight: 'Clear highlight',
      path_summary: 'Find causal derivation path between two equations',
      path_source_lbl: 'Source:',
      path_target_lbl: 'Target:',
      btn_find_path: 'Find path',
      inspector_title: 'Node inspector',
      inspector_close_aria: 'Close inspector',
      inspector_empty: 'Select any node in the graph to inspect its variables, units, and assumptions.',
      legend_aria: 'Graph legend',
      legend_qty: 'Quantity',
      legend_const: 'Constant',
      legend_assump: 'Assumption',
      legend_deriv: 'Derivation',
      solver_h1: 'Solver & causal inference',
      solver_lead: 'Multidirectional equation solving in SI units with forward-chaining inference across physical quantities.',
      presets_legend: 'Reference scenarios (8)',
      fc_legend: 'Forward chaining',
      fc_hint: 'Check known quantities and select the target unknown:',
      fc_target_lbl: 'Target quantity:',
      catalog_h1: 'Corpus catalog',
      catalog_lead: 'Complete index of 137 equations, 30 physical quantities, 8 universal constants (CODATA), and 12 validity assumptions.',
      catalog_sections_aria: 'Catalog sections',
      cat_tab_eq: 'Equations (137)',
      cat_tab_qty: 'Quantities (30)',
      cat_tab_const: 'Constants (8)',
      cat_tab_assump: 'Assumptions (12)',
      cat_domain_aria: 'Filter equations by domain',
      cat_domain_all: 'All domains',
      cat_search_ph: 'Filter by ID, name, symbol, or expression...',
      cat_search_aria: 'Filter catalog',
      th_domain: 'Domain',
      th_equation: 'Equation',
      th_expression: 'Expression',
      th_actions: 'Actions',
      th_quantity: 'Quantity',
      th_symbol: 'Symbol',
      th_dimension: 'Dimension',
      th_si_unit: 'SI Unit',
      th_type: 'Type',
      th_constant: 'Constant',
      th_value: 'Value',
      th_reference: 'Reference',
      th_assumption: 'Assumption',
      th_description: 'Description',
      th_equations: 'Equations',
      // Dynamic
      const_abbr: '(const.)',
      assumptions_heading: 'Validity assumptions',
      derives_from: 'Derives from',
      default_eq_desc: 'Physical equation registered in the corpus.',
      vars_and_consts: 'Variables and constants',
      col_sym_short: 'Sym.',
      open_in_solver: 'Open in solver',
      meta_quantity: 'Physical quantity',
      dimensionless: 'Dimensionless',
      dimless_short: 'dimless',
      nature_label: 'Nature',
      type_vector: 'Vector',
      type_scalar: 'Scalar',
      related_eqs_qty: 'Equations using this quantity',
      more_in_catalog: 'And {n} more equations in the catalog.',
      meta_constant: 'Universal constant',
      meta_assumption: 'Validity assumption',
      related_eqs_assump: 'Equations under this assumption',
      no_path_prefix: 'No directed derivation path exists from',
      no_path_mid: 'to',
      path_found: 'Path found',
      node_singular: 'node',
      node_plural: 'nodes',
      target_already_known: 'The target quantity is already marked as known.',
      no_closed_chain: 'No closed derivation chain to {target} from the selected knowns. Add more known quantities or choose another target.',
      solves_for: 'Solves',
      from_vars: 'from:',
      solved_in: 'Solved in',
      step_singular: 'step',
      step_plural: 'steps',
      highlight_path_btn: 'Highlight path in graph',
      evaluated_value: 'Evaluated value',
      steps_heading: 'Steps and substitution',
      scenario_note: 'Scenario note:',
      constants_used: 'Universal constants used',
      val_codata: 'Value (CODATA)',
      active_assumptions: 'Active assumptions:',
      solve_for_label: 'Solve for:',
      corpus_equation: 'Corpus equation',
      solved_for_caption: 'Solved for',
      inputs_si: 'Inputs (SI)',
      locate_in_graph: 'Locate equation in graph',
      showing_count: 'Showing {shown} of {total} {label}',
      lbl_equations: 'equations',
      lbl_quantities: 'quantities',
      lbl_constants: 'constants',
      lbl_assumptions: 'assumptions',
      btn_solve: 'Solve',
      btn_graph: 'Graph'
    }
  };

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'es' || saved === 'en') return saved;
    } catch (_) {}
    return 'es';
  }

  // 3. Estado de la aplicación
  const state = {
    lang: getSavedLanguage(),
    currentTab: 'graph',
    selectedDomain: 'all',
    searchQuery: '',
    selectedNode: null,
    activePreset: null,
    solverInputs: {},
    knownQuantities: ['mass', 'velocity', 'radius'],
    targetQuantity: 'force',
    activeEquationId: 'orbital.centripetal_force',
    activeTargetVar: 'F',
    catalogSection: 'equations',
    catalogDomain: 'all',
    catalogQuery: '',
    lastPathResult: null
  };

  function tr(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.es[key] || key;
  }

  function domainShort(domainKey) {
    const map = state.lang === 'en'
      ? { Mechanics: 'Mechanics', Thermodynamics: 'Thermodynamics', Electromagnetism: 'Electromagnetism', Relativity: 'Relativity' }
      : { Mechanics: 'Mecánica', Thermodynamics: 'Termodinámica', Electromagnetism: 'Electromagnetismo', Relativity: 'Relatividad' };
    return map[domainKey] || domainKey;
  }

  function locName(nameMap, fallback = '') {
    if (!nameMap) return fallback;
    return state.lang === 'en'
      ? (nameMap.en || nameMap.es || fallback)
      : (nameMap.es || nameMap.en || fallback);
  }

  function locDesc(item) {
    if (!item) return '';
    return state.lang === 'en'
      ? (item.description_en || item.description || '')
      : (item.description || item.description_en || '');
  }

  function locPreset(preset, field) {
    if (!preset) return '';
    return state.lang === 'en'
      ? (preset[`${field}_en`] || preset[field] || '')
      : (preset[field] || preset[`${field}_en`] || '');
  }

  // 4. Navegación por secciones del índice lateral
  const tabButtons = document.querySelectorAll('.nav-index-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.getAttribute('data-tab'));
    });
  });

  function switchTab(tabId) {
    state.currentTab = tabId;
    tabButtons.forEach(btn => {
      const active = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });
    tabPanels.forEach(panel => {
      panel.classList.toggle('active', panel.id === `tab-${tabId}`);
    });

    if (tabId === 'graph' && renderer) {
      requestAnimationFrame(() => {
        renderer.resize();
        renderer.refreshTheme();
        if (renderer.highlightedNodeIds.size === 0) {
          renderer.centerGraph();
        }
      });
    }
  }

  // 5. Controles del grafo
  const domainFilterBtns = document.querySelectorAll('.domain-filter-btn');
  domainFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      domainFilterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      state.selectedDomain = btn.getAttribute('data-domain');
      if (renderer) {
        renderer.initGraphData(state.selectedDomain, state.searchQuery);
        renderer.centerGraph();
      }
    });
  });

  const graphSearchInput = document.getElementById('graph-search');
  if (graphSearchInput) {
    graphSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      if (renderer) {
        renderer.initGraphData(state.selectedDomain, state.searchQuery);
        renderer.centerGraph();
      }
    });
  }

  const btnCenter = document.getElementById('btn-center-graph');
  if (btnCenter && renderer) {
    btnCenter.addEventListener('click', () => renderer.centerGraph());
  }

  const btnPausePhysics = document.getElementById('btn-pause-physics');
  if (btnPausePhysics && renderer) {
    btnPausePhysics.addEventListener('click', () => {
      renderer.isRunning = !renderer.isRunning;
      btnPausePhysics.textContent = renderer.isRunning ? tr('btn_pause') : tr('btn_resume');
    });
  }

  const btnClearHighlight = document.getElementById('btn-clear-highlight');
  if (btnClearHighlight && renderer) {
    btnClearHighlight.addEventListener('click', () => {
      renderer.clearHighlight();
      state.lastPathResult = null;
      const pathOut = document.getElementById('path-finder-output');
      if (pathOut) pathOut.innerHTML = '';
    });
  }

  // 5b. Buscador de caminos causales entre ecuaciones (usa engine.findDerivationPath)
  function populatePathFinderSelects() {
    const srcSel = document.getElementById('path-source-eq');
    const tgtSel = document.getElementById('path-target-eq');
    if (!srcSel || !tgtSel) return;

    const prevSrc = srcSel.value || (data.equations['newton.second_law'] ? 'newton.second_law' : '');
    const prevTgt = tgtSel.value || (data.equations['orbital.kepler_third'] ? 'orbital.kepler_third' : '');

    const eqList = Object.values(data.equations).sort((a, b) => {
      const aCore = !/^(em_eq_|thermo_eq_|relativity_eq_)/.test(a.id);
      const bCore = !/^(em_eq_|thermo_eq_|relativity_eq_)/.test(b.id);
      if (aCore !== bCore) return aCore ? -1 : 1;
      return a.id.localeCompare(b.id);
    });

    const optsHtml = eqList.map(eq =>
      `<option value="${escapeHtml(eq.id)}">${escapeHtml(eq.id)} — ${escapeHtml(locName(eq.name, eq.id))}</option>`
    ).join('');

    srcSel.innerHTML = optsHtml;
    tgtSel.innerHTML = optsHtml;
    if (prevSrc && data.equations[prevSrc]) srcSel.value = prevSrc;
    if (prevTgt && data.equations[prevTgt]) tgtSel.value = prevTgt;
  }

  function renderPathFinderOutput() {
    const output = document.getElementById('path-finder-output');
    if (!output || !state.lastPathResult) return;
    const { src, tgt, path } = state.lastPathResult;

    if (path.length === 0) {
      output.innerHTML = `<p class="status-note status-err">${escapeHtml(tr('no_path_prefix'))} <code>${escapeHtml(src)}</code> ${escapeHtml(tr('no_path_mid'))} <code>${escapeHtml(tgt)}</code>.</p>`;
      return;
    }

    const items = path.map(id => {
      const eq = data.equations[id];
      return `<li><code>${escapeHtml(id)}</code> — ${escapeHtml(locName(eq.name, id))} <span class="inline-formula">(${MF.render(eq.latex || eq.expression)})</span></li>`;
    }).join('');

    const nodeWord = path.length === 1 ? tr('node_singular') : tr('node_plural');
    output.innerHTML = `
      <div class="path-result-box">
        <strong>${escapeHtml(tr('path_found'))} (${path.length} ${escapeHtml(nodeWord)}):</strong>
        <ol class="path-steps-list">${items}</ol>
      </div>
    `;
  }

  function initDerivationPathFinder() {
    const srcSel = document.getElementById('path-source-eq');
    const tgtSel = document.getElementById('path-target-eq');
    const btnFind = document.getElementById('btn-find-path');
    if (!srcSel || !tgtSel || !btnFind) return;

    populatePathFinderSelects();

    btnFind.addEventListener('click', () => {
      const src = srcSel.value;
      const tgt = tgtSel.value;
      const path = engine.findDerivationPath(src, tgt);
      state.lastPathResult = { src, tgt, path };
      renderPathFinderOutput();

      if (path.length === 0) return;

      if (renderer) {
        // Asegurar que el filtro de dominio muestre todos los nodos del camino
        if (state.selectedDomain !== 'all') {
          state.selectedDomain = 'all';
          domainFilterBtns.forEach(b => {
            const isAll = b.getAttribute('data-domain') === 'all';
            b.classList.toggle('active', isAll);
            b.setAttribute('aria-pressed', isAll ? 'true' : 'false');
          });
          renderer.initGraphData('all', state.searchQuery);
        }
        const nodeIds = path.map(id => `equation:${id}`);
        const edgeKeys = [];
        for (let i = 0; i < path.length - 1; i++) {
          edgeKeys.push(`equation:${path[i]}->equation:${path[i + 1]}`);
        }
        renderer.setHighlightPath(nodeIds, edgeKeys);
      }
    });
  }

  // 6. Inspector lateral de nodos
  function handleNodeSelected(node) {
    state.selectedNode = node;
    const inspector = document.getElementById('node-inspector');
    if (!inspector) return;

    if (!node) {
      inspector.classList.remove('open');
      inspector.setAttribute('aria-hidden', 'true');
      return;
    }

    inspector.classList.add('open');
    inspector.setAttribute('aria-hidden', 'false');
    renderNodeInspector(node);
  }

  function renderNodeInspector(node) {
    const inspectorContent = document.getElementById('inspector-content');
    if (!inspectorContent) return;

    let html = '';

    if (node.type === 'equation') {
      const eq = node.data;
      const domainLabel = domainShort(node.domain);

      const varRows = Object.entries(eq.variables || {}).map(([sym, b]) => {
        const q = data.quantities[b.quantity] || data.constants[b.quantity];
        const isConst = Boolean(data.constants[b.quantity]);
        const qName = q ? locName(q.name, b.quantity) : b.quantity;
        const unit = q ? (q.default_unit || q.unit || '—') : '—';
        return `
          <tr>
            <td class="nowrap">${MF.symbol(sym)}</td>
            <td>${escapeHtml(qName)}${isConst ? ` <span class="muted">${escapeHtml(tr('const_abbr'))}</span>` : ''}</td>
            <td class="mono nowrap">${escapeHtml(unit)}</td>
          </tr>
        `;
      }).join('');

      const assumptionsHtml = (eq.assumptions && eq.assumptions.length > 0)
        ? `
          <h4 class="inspector-subheading">${escapeHtml(tr('assumptions_heading'))}</h4>
          <ul class="inspector-list">
            ${eq.assumptions.map(aId => {
              const a = data.assumptions[aId];
              const aDesc = a ? locDesc(a) : '';
              return `<li><strong>${escapeHtml(a ? locName(a.name, aId) : aId)}</strong>${aDesc ? `: ${escapeHtml(aDesc)}` : ''}</li>`;
            }).join('')}
          </ul>
        `
        : '';

      const derivesHtml = (eq.derives_from && eq.derives_from.length > 0)
        ? `
          <h4 class="inspector-subheading">${escapeHtml(tr('derives_from'))}</h4>
          <div class="inspector-links">
            ${eq.derives_from.map(pId => {
              const parentEq = data.equations[pId];
              return `<button type="button" class="btn-link-row btn-goto-eq" data-eq="${escapeHtml(pId)}"><code>${escapeHtml(pId)}</code> — ${escapeHtml(parentEq ? locName(parentEq.name, pId) : pId)}</button>`;
            }).join('')}
          </div>
        `
        : '';

      html = `
        <div class="inspector-meta">${escapeHtml(domainLabel)} · <code>${escapeHtml(eq.id)}</code></div>
        <h3 class="inspector-title">${escapeHtml(locName(eq.name, eq.id))}</h3>
        <div class="inspector-formula">${MF.render(eq.latex || eq.expression, true)}</div>
        <p class="inspector-desc">${escapeHtml(locDesc(eq) || tr('default_eq_desc'))}</p>

        <h4 class="inspector-subheading">${escapeHtml(tr('vars_and_consts'))}</h4>
        <table class="mini-table">
          <thead><tr><th>${escapeHtml(tr('col_sym_short'))}</th><th>${escapeHtml(tr('th_quantity'))}</th><th>SI</th></tr></thead>
          <tbody>${varRows}</tbody>
        </table>

        ${assumptionsHtml}
        ${derivesHtml}

        <div class="inspector-actions">
          <button type="button" class="btn-solid" id="btn-inspect-solve" data-eq="${escapeHtml(eq.id)}">${escapeHtml(tr('open_in_solver'))}</button>
        </div>
      `;
    } else if (node.type === 'quantity') {
      const q = node.data;
      const relatedEqs = Object.values(data.equations).filter(eq =>
        Object.values(eq.variables || {}).some(b => b.quantity === q.id)
      );

      html = `
        <div class="inspector-meta">${escapeHtml(tr('meta_quantity'))} · <code>${escapeHtml(q.id)}</code></div>
        <h3 class="inspector-title">${escapeHtml(locName(q.name, q.id))}</h3>
        <dl class="meta-dl">
          <dt>${escapeHtml(tr('th_symbol'))}</dt><dd>${MF.symbol(q.default_symbol)}</dd>
          <dt>${escapeHtml(tr('th_si_unit'))}</dt><dd class="mono">${escapeHtml(q.default_unit || tr('dimensionless'))}</dd>
          <dt>${escapeHtml(tr('th_dimension'))}</dt><dd class="mono">${escapeHtml(q.dimension || '—')}</dd>
          <dt>${escapeHtml(tr('nature_label'))}</dt><dd>${escapeHtml(q.is_vector ? tr('type_vector') : tr('type_scalar'))}</dd>
        </dl>
        <h4 class="inspector-subheading">${escapeHtml(tr('related_eqs_qty'))} (${relatedEqs.length})</h4>
        <div class="inspector-links">
          ${relatedEqs.slice(0, 20).map(eq =>
            `<button type="button" class="btn-link-row btn-goto-eq" data-eq="${escapeHtml(eq.id)}"><code>${escapeHtml(eq.id)}</code> — ${escapeHtml(locName(eq.name, eq.id))}</button>`
          ).join('')}
          ${relatedEqs.length > 20 ? `<p class="muted">${escapeHtml(tr('more_in_catalog').replace('{n}', String(relatedEqs.length - 20)))}</p>` : ''}
        </div>
      `;
    } else if (node.type === 'constant') {
      const c = node.data;
      html = `
        <div class="inspector-meta">${escapeHtml(tr('meta_constant'))} · <code>${escapeHtml(c.id)}</code></div>
        <h3 class="inspector-title">${escapeHtml(locName(c.name, c.id))}</h3>
        <dl class="meta-dl">
          <dt>${escapeHtml(tr('th_symbol'))}</dt><dd>${MF.symbol(c.symbol)}</dd>
          <dt>${escapeHtml(tr('th_value'))}</dt><dd class="mono">${escapeHtml(String(c.value))}</dd>
          <dt>${escapeHtml(tr('th_si_unit'))}</dt><dd class="mono">${escapeHtml(c.unit || '—')}</dd>
          <dt>${escapeHtml(tr('th_reference'))}</dt><dd>${escapeHtml(c.source || 'CODATA')}</dd>
        </dl>
      `;
    } else {
      const a = node.data;
      const relatedEqs = Object.values(data.equations).filter(eq =>
        (eq.assumptions || []).includes(a.id)
      );
      html = `
        <div class="inspector-meta">${escapeHtml(tr('meta_assumption'))} · <code>${escapeHtml(a.id)}</code></div>
        <h3 class="inspector-title">${escapeHtml(locName(a.name, a.id))}</h3>
        <p class="inspector-desc">${escapeHtml(locDesc(a))}</p>
        <h4 class="inspector-subheading">${escapeHtml(tr('related_eqs_assump'))} (${relatedEqs.length})</h4>
        <div class="inspector-links">
          ${relatedEqs.slice(0, 15).map(eq =>
            `<button type="button" class="btn-link-row btn-goto-eq" data-eq="${escapeHtml(eq.id)}"><code>${escapeHtml(eq.id)}</code> — ${escapeHtml(locName(eq.name, eq.id))}</button>`
          ).join('')}
        </div>
      `;
    }

    inspectorContent.innerHTML = html;

    inspectorContent.querySelectorAll('.btn-goto-eq').forEach(btn => {
      btn.addEventListener('click', () => {
        const eqId = btn.getAttribute('data-eq');
        focusEquationInGraph(eqId);
      });
    });

    const btnInspectSolve = inspectorContent.querySelector('#btn-inspect-solve');
    if (btnInspectSolve) {
      btnInspectSolve.addEventListener('click', () => {
        const eqId = btnInspectSolve.getAttribute('data-eq');
        loadEquationIntoSolver(eqId);
        switchTab('solver');
      });
    }
  }

  function focusEquationInGraph(eqId) {
    const eqNode = engine.nodes.get(`equation:${eqId}`);
    if (!eqNode || !renderer) return;

    if (state.selectedDomain !== 'all' && eqNode.domain !== state.selectedDomain) {
      state.selectedDomain = 'all';
      domainFilterBtns.forEach(b => {
        const isAll = b.getAttribute('data-domain') === 'all';
        b.classList.toggle('active', isAll);
        b.setAttribute('aria-pressed', isAll ? 'true' : 'false');
      });
      renderer.initGraphData('all', '');
      if (graphSearchInput) graphSearchInput.value = '';
      state.searchQuery = '';
    }

    const simNode = renderer.simNodes.find(n => n.id === `equation:${eqId}`) || eqNode;
    renderer.selectedNode = simNode;
    handleNodeSelected(eqNode);
    renderer.setHighlightPath([`equation:${eqId}`]);
  }

  const btnCloseInspector = document.getElementById('btn-close-inspector');
  if (btnCloseInspector) {
    btnCloseInspector.addEventListener('click', () => {
      handleNodeSelected(null);
      if (renderer) renderer.selectedNode = null;
    });
  }

  // 7. Resolvedor e inferencia causal (Sección 2)
  function initSolver() {
    renderPresetButtons();
    renderCustomKnownsList();
    renderCustomTargetsSelect();

    if (data.presets && data.presets.length > 0) {
      loadPreset(data.presets[0]);
      const firstBtn = document.querySelector('#presets-list .preset-btn');
      if (firstBtn) firstBtn.classList.add('active');
    }
    updateCustomDerivation();
  }

  function renderPresetButtons() {
    const presetContainer = document.getElementById('presets-list');
    if (!presetContainer) return;

    presetContainer.innerHTML = data.presets.map(p => `
      <button type="button" class="preset-btn${state.activePreset && state.activePreset.id === p.id ? ' active' : ''}" data-preset="${escapeHtml(p.id)}">
        <span class="preset-title">${escapeHtml(locPreset(p, 'title'))}</span>
        <span class="preset-sub">${escapeHtml(domainShort(p.domain))}</span>
      </button>
    `).join('');

    presetContainer.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const presetId = btn.getAttribute('data-preset');
        const preset = data.presets.find(p => p.id === presetId);
        if (preset) {
          presetContainer.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          loadPreset(preset);
        }
      });
    });
  }

  const PRESET_MAP = {
    preset_centripetal: ['orbital.centripetal_force', 'F'],
    preset_orbital_kepler: ['orbital.kepler_third', 'T'],
    preset_pendulum: ['pendulum.period', 'T'],
    preset_ideal_gas: ['ideal_gas_law', 'P'],
    preset_lorentz_time: ['lorentz_factor_def', 'gamma'],
    preset_einstein_energy: ['mass_energy_equivalence', 'E'],
    preset_ohm_joule: ['ohms_law', 'V'],
    preset_gibbs_potential: ['gibbs_def', 'G']
  };

  function loadPreset(preset) {
    state.activePreset = preset;
    state.solverInputs = { ...preset.defaultInputs };

    const mapped = PRESET_MAP[preset.id] || ['newton.second_law', 'F'];
    state.activeEquationId = mapped[0];
    state.activeTargetVar = mapped[1];

    // Sincronizar también el conjunto de magnitudes conocidas si corresponde
    renderSolverWorkbench();
  }

  function loadEquationIntoSolver(eqId) {
    const eq = data.equations[eqId];
    if (!eq) return;

    state.activePreset = null;
    document.querySelectorAll('#presets-list .preset-btn').forEach(b => b.classList.remove('active'));

    state.activeEquationId = eqId;
    const nonConstVars = Object.entries(eq.variables || {})
      .filter(([, b]) => !data.constants[b.quantity])
      .map(([sym]) => sym);
    const firstVar = nonConstVars[0] || Object.keys(eq.variables || {})[0] || 'x';
    state.activeTargetVar = firstVar;

    state.solverInputs = {};
    for (const [sym, b] of Object.entries(eq.variables || {})) {
      if (data.constants[b.quantity]) continue;
      if (sym !== firstVar) {
        state.solverInputs[sym] = 10.0;
      }
    }

    renderSolverWorkbench();
  }

  function renderCustomKnownsList() {
    const container = document.getElementById('knowns-chips');
    if (!container) return;

    container.innerHTML = Object.entries(data.quantities).map(([qId, q]) => {
      const isChecked = state.knownQuantities.includes(qId);
      return `
        <label class="known-check-item">
          <input type="checkbox" value="${escapeHtml(qId)}" ${isChecked ? 'checked' : ''}>
          <span class="known-sym">${MF.symbol(q.default_symbol)}</span>
          <span class="known-name">${escapeHtml(locName(q.name, qId))}</span>
        </label>
      `;
    }).join('');

    container.querySelectorAll('input[type="checkbox"]').forEach(chk => {
      chk.addEventListener('change', () => {
        const val = chk.value;
        if (chk.checked) {
          if (!state.knownQuantities.includes(val)) state.knownQuantities.push(val);
        } else {
          state.knownQuantities = state.knownQuantities.filter(q => q !== val);
        }
        updateCustomDerivation();
      });
    });
  }

  function renderCustomTargetsSelect() {
    const sel = document.getElementById('target-quantity-select');
    if (!sel) return;

    sel.innerHTML = Object.entries(data.quantities).map(([qId, q]) => `
      <option value="${escapeHtml(qId)}" ${qId === state.targetQuantity ? 'selected' : ''}>
        ${escapeHtml(q.default_symbol)} — ${escapeHtml(locName(q.name, qId))} [${escapeHtml(q.default_unit || tr('dimless_short'))}]
      </option>
    `).join('');

    if (!sel.dataset.boundChange) {
      sel.dataset.boundChange = '1';
      sel.addEventListener('change', (e) => {
        state.targetQuantity = e.target.value;
        updateCustomDerivation();
      });
    }
  }

  function updateCustomDerivation() {
    const resultBox = document.getElementById('custom-derivation-output');
    if (!resultBox) return;

    if (state.knownQuantities.includes(state.targetQuantity)) {
      resultBox.innerHTML = `<p class="status-note">${escapeHtml(tr('target_already_known'))}</p>`;
      return;
    }

    const solution = engine.findSolvingPath(state.knownQuantities, state.targetQuantity);

    if (!solution.solved) {
      const qTarget = data.quantities[state.targetQuantity];
      const targetName = qTarget ? locName(qTarget.name, state.targetQuantity) : state.targetQuantity;
      const msgHtml = escapeHtml(tr('no_closed_chain')).replace('{target}', `<strong>${escapeHtml(targetName)}</strong>`);
      resultBox.innerHTML = `<p class="status-note status-err">${msgHtml}</p>`;
      return;
    }

    const stepsHtml = solution.steps.map((step, idx) => `
      <li class="derivation-step-item">
        <div class="derivation-step-head">
          <strong>${idx + 1}. ${escapeHtml(step.equationName)}</strong>
          <code>${escapeHtml(step.equationId)}</code>
        </div>
        <div class="derivation-step-math">${MF.render(step.latex)}</div>
        <div class="derivation-step-meta">
          ${escapeHtml(tr('solves_for'))} ${MF.symbol(step.targetSymbol)} (<code>${escapeHtml(step.targetQuantity)}</code>) ${escapeHtml(tr('from_vars'))}
          ${step.knownsUsed.map(k => `<code>${escapeHtml(k.symbol)}</code>`).join(', ')}.
        </div>
      </li>
    `).join('');

    const stepWord = solution.steps.length === 1 ? tr('step_singular') : tr('step_plural');
    resultBox.innerHTML = `
      <div class="derivation-result">
        <p class="status-note"><strong>${escapeHtml(tr('solved_in'))} ${solution.steps.length} ${escapeHtml(stepWord)}:</strong></p>
        <ol class="derivation-steps-list">${stepsHtml}</ol>
        <button type="button" class="btn-outline" id="btn-highlight-custom-path">${escapeHtml(tr('highlight_path_btn'))}</button>
      </div>
    `;

    const btnHigh = resultBox.querySelector('#btn-highlight-custom-path');
    if (btnHigh && renderer) {
      btnHigh.addEventListener('click', () => {
        const nodeIds = [];
        for (const st of solution.steps) {
          nodeIds.push(`equation:${st.equationId}`);
          nodeIds.push(`quantity:${st.targetQuantity}`);
          for (const k of st.knownsUsed) {
            nodeIds.push(`quantity:${k.quantity}`);
          }
        }
        switchTab('graph');
        requestAnimationFrame(() => {
          renderer.resize();
          renderer.setHighlightPath(nodeIds);
        });
      });
    }
  }

  function renderSolverOutputHtml(result) {
    const preset = state.activePreset;
    return `
      <div class="result-readout">
        <div class="result-label">${escapeHtml(tr('evaluated_value'))} (${MF.symbol(result.targetVariable)})</div>
        <div class="result-number">
          ${result.evalError
            ? `<span class="eval-error">${escapeHtml(result.evalError)}</span>`
            : `${escapeHtml(solver.formatNumber(result.numericResult, 5))} <span class="result-unit">${escapeHtml(result.unit)}</span>`}
        </div>
      </div>

      <h4 class="sub-heading">${escapeHtml(tr('steps_heading'))}</h4>
      <ol class="calc-steps">
        ${result.steps.map(st => `
          <li>
            <span class="step-text">${escapeHtml(st.text)}</span>
            <div class="step-math">${MF.render(st.latex)}</div>
          </li>
        `).join('')}
      </ol>

      ${preset ? `
        <div class="scenario-note">
          <strong>${escapeHtml(tr('scenario_note'))}</strong> ${escapeHtml(locPreset(preset, 'explanation'))}
        </div>
      ` : ''}
    `;
  }

  function updateSolverOutputOnly() {
    const outRegion = document.getElementById('solver-output-region');
    if (!outRegion) return;
    const result = solver.solveEquation(state.activeEquationId, state.activeTargetVar, state.solverInputs);
    outRegion.innerHTML = renderSolverOutputHtml(result);
  }

  function renderSolverWorkbench() {
    const workbench = document.getElementById('solver-workbench');
    if (!workbench) return;

    const eq = data.equations[state.activeEquationId];
    if (!eq) return;

    const vars = eq.variables || {};
    const solvableVars = Object.entries(vars).filter(([, b]) => !data.constants[b.quantity]);
    if (solvableVars.length > 0 && !solvableVars.some(([sym]) => sym === state.activeTargetVar)) {
      state.activeTargetVar = solvableVars[0][0];
    }

    // Asegurar valores iniciales razonables para variables editables
    for (const [sym, b] of solvableVars) {
      if (sym !== state.activeTargetVar && state.solverInputs[sym] === undefined) {
        state.solverInputs[sym] = 10.0;
      }
    }

    const result = solver.solveEquation(state.activeEquationId, state.activeTargetVar, state.solverInputs);
    const inputVars = solvableVars.filter(([sym]) => sym !== state.activeTargetVar);
    const constVars = Object.entries(vars).filter(([, b]) => Boolean(data.constants[b.quantity]));

    const inputsRowsHtml = inputVars.map(([sym, b]) => {
      const q = data.quantities[b.quantity] || { name: { es: sym, en: sym }, default_unit: '' };
      const qLabel = locName(q.name, sym);
      const currentVal = state.solverInputs[sym] !== undefined ? state.solverInputs[sym] : 10;
      return `
        <tr>
          <td class="nowrap">${MF.symbol(sym)}</td>
          <td>${escapeHtml(qLabel)}</td>
          <td class="input-cell">
            <input type="number" step="any" class="num-input" data-var="${escapeHtml(sym)}" value="${escapeHtml(String(currentVal))}" aria-label="${escapeHtml(qLabel)}">
          </td>
          <td class="mono nowrap">${escapeHtml(q.default_unit || '—')}</td>
        </tr>
      `;
    }).join('');

    const constRowsHtml = constVars.length > 0
      ? `
        <h4 class="sub-heading">${escapeHtml(tr('constants_used'))}</h4>
        <table class="mini-table">
          <thead><tr><th>${escapeHtml(tr('col_sym_short'))}</th><th>${escapeHtml(tr('th_constant'))}</th><th>${escapeHtml(tr('val_codata'))}</th><th>SI</th></tr></thead>
          <tbody>
            ${constVars.map(([sym, b]) => {
              const c = data.constants[b.quantity];
              return `
                <tr>
                  <td class="nowrap">${MF.symbol(sym)}</td>
                  <td>${escapeHtml(locName(c.name, b.quantity))}</td>
                  <td class="mono nowrap">${escapeHtml(String(c.value))}</td>
                  <td class="mono nowrap">${escapeHtml(c.unit || '—')}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      `
      : '';

    const assumptionsLine = (eq.assumptions && eq.assumptions.length > 0)
      ? `<p class="assumptions-line"><strong>${escapeHtml(tr('active_assumptions'))}</strong> ${eq.assumptions.map(aId => {
          const a = data.assumptions[aId];
          return escapeHtml(a ? locName(a.name, aId) : aId);
        }).join('; ')}.</p>`
      : '';

    workbench.innerHTML = `
      <div class="workbench-panel">
        <div class="workbench-head">
          <div>
            <div class="workbench-meta">${escapeHtml(domainShort(eq.domain))} · <code>${escapeHtml(eq.id)}</code></div>
            <h2 class="workbench-title">${escapeHtml(locName(eq.name, eq.id))}</h2>
          </div>
          <div class="target-control">
            <label for="select-target-var">${escapeHtml(tr('solve_for_label'))}</label>
            <select id="select-target-var">
              ${solvableVars.map(([sym, b]) => {
                const q = data.quantities[b.quantity];
                const label = q ? locName(q.name, b.quantity) : b.quantity;
                return `<option value="${escapeHtml(sym)}" ${sym === state.activeTargetVar ? 'selected' : ''}>${escapeHtml(sym)} — ${escapeHtml(label)}</option>`;
              }).join('')}
            </select>
          </div>
        </div>

        <div class="formula-pair">
          <div class="formula-cell">
            <div class="formula-caption">${escapeHtml(tr('corpus_equation'))}</div>
            <div class="formula-body">${MF.render(eq.latex || eq.expression, true)}</div>
          </div>
          <div class="formula-sep" aria-hidden="true">→</div>
          <div class="formula-cell">
            <div class="formula-caption">${escapeHtml(tr('solved_for_caption'))} ${MF.symbol(state.activeTargetVar)}</div>
            <div class="formula-body">${MF.render(result.symbolicLatex, true)}</div>
          </div>
        </div>

        ${assumptionsLine}

        <div class="workbench-columns">
          <div class="workbench-col">
            <h3 class="col-heading">${escapeHtml(tr('inputs_si'))}</h3>
            <table class="inputs-table">
              <thead>
                <tr><th>${escapeHtml(tr('col_sym_short'))}</th><th>${escapeHtml(tr('th_quantity'))}</th><th>${escapeHtml(tr('th_value'))}</th><th>SI</th></tr>
              </thead>
              <tbody>${inputsRowsHtml}</tbody>
            </table>
            ${constRowsHtml}
            <div class="workbench-actions">
              <button type="button" class="btn-outline" id="btn-highlight-in-graph">${escapeHtml(tr('locate_in_graph'))}</button>
            </div>
          </div>

          <div class="workbench-col" id="solver-output-region">
            ${renderSolverOutputHtml(result)}
          </div>
        </div>
      </div>
    `;

    const targetSelect = workbench.querySelector('#select-target-var');
    if (targetSelect) {
      targetSelect.addEventListener('change', (e) => {
        if (!result.evalError && typeof result.numericResult === 'number' && Number.isFinite(result.numericResult)) {
          state.solverInputs[state.activeTargetVar] = Number(result.numericResult.toPrecision(6));
        }
        state.activeTargetVar = e.target.value;
        renderSolverWorkbench();
      });
    }

    workbench.querySelectorAll('.num-input').forEach(input => {
      input.addEventListener('input', (e) => {
        const v = e.target.getAttribute('data-var');
        const num = parseFloat(e.target.value);
        if (!isNaN(num)) {
          state.solverInputs[v] = num;
          updateSolverOutputOnly();
        }
      });
    });

    const btnHigh = workbench.querySelector('#btn-highlight-in-graph');
    if (btnHigh && renderer) {
      btnHigh.addEventListener('click', () => {
        const nodeIds = [`equation:${state.activeEquationId}`];
        for (const [, b] of Object.entries(vars)) {
          if (data.quantities[b.quantity]) nodeIds.push(`quantity:${b.quantity}`);
          if (data.constants[b.quantity]) nodeIds.push(`constant:${b.quantity}`);
        }
        switchTab('graph');
        requestAnimationFrame(() => {
          renderer.resize();
          focusEquationInGraph(state.activeEquationId);
          renderer.setHighlightPath(nodeIds);
        });
      });
    }
  }

  // 8. Catálogo técnico (Sección 3)
  function initCatalog() {
    const tabsContainer = document.getElementById('catalog-filter-tabs');
    const domainSel = document.getElementById('catalog-domain-filter');
    const searchInput = document.getElementById('catalog-search');

    if (tabsContainer) {
      tabsContainer.querySelectorAll('.catalog-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.catalogSection = btn.getAttribute('data-catalog-section');
          tabsContainer.querySelectorAll('.catalog-tab-btn').forEach(b => {
            const active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          document.querySelectorAll('.catalog-section').forEach(sec => {
            sec.classList.toggle('active', sec.id === `catalog-sec-${state.catalogSection}`);
          });
          if (domainSel) {
            domainSel.hidden = state.catalogSection !== 'equations';
          }
          renderActiveCatalogSection();
        });
      });
    }

    if (domainSel) {
      domainSel.addEventListener('change', (e) => {
        state.catalogDomain = e.target.value;
        renderCatalogEquations();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.catalogQuery = e.target.value;
        renderActiveCatalogSection();
      });
    }

    renderCatalogEquations();
    renderCatalogQuantities();
    renderCatalogConstants();
    renderCatalogAssumptions();
    updateCatalogCount();
  }

  function renderActiveCatalogSection() {
    if (state.catalogSection === 'equations') renderCatalogEquations();
    else if (state.catalogSection === 'quantities') renderCatalogQuantities();
    else if (state.catalogSection === 'constants') renderCatalogConstants();
    else if (state.catalogSection === 'assumptions') renderCatalogAssumptions();
  }

  function updateCatalogCount(shown, total, label) {
    const el = document.getElementById('catalog-count');
    if (!el || shown === undefined) return;
    el.textContent = tr('showing_count')
      .replace('{shown}', String(shown))
      .replace('{total}', String(total))
      .replace('{label}', label);
  }

  function renderCatalogEquations() {
    const tbody = document.querySelector('#table-equations tbody');
    if (!tbody) return;

    const allEqs = Object.values(data.equations);
    const q = state.catalogQuery.trim().toLowerCase();

    const filtered = allEqs.filter(eq => {
      if (state.catalogDomain !== 'all' && eq.domain !== state.catalogDomain) return false;
      if (!q) return true;
      return (
        (eq.name.es || '').toLowerCase().includes(q) ||
        (eq.name.en || '').toLowerCase().includes(q) ||
        eq.id.toLowerCase().includes(q) ||
        (eq.domain || '').toLowerCase().includes(q) ||
        (eq.expression || '').toLowerCase().includes(q)
      );
    });

    // Ecuaciones fundamentales primero
    filtered.sort((a, b) => {
      const aCore = !/^(em_eq_|thermo_eq_|relativity_eq_)/.test(a.id);
      const bCore = !/^(em_eq_|thermo_eq_|relativity_eq_)/.test(b.id);
      if (aCore !== bCore) return aCore ? -1 : 1;
      return a.id.localeCompare(b.id);
    });

    tbody.innerHTML = filtered.map(eq => {
      const desc = locDesc(eq);
      return `
      <tr>
        <td class="mono nowrap">${escapeHtml(eq.id)}</td>
        <td class="nowrap">${escapeHtml(domainShort(eq.domain))}</td>
        <td>
          <strong>${escapeHtml(locName(eq.name, eq.id))}</strong>
          ${desc ? `<div class="cell-sub">${escapeHtml(desc)}</div>` : ''}
        </td>
        <td class="formula-col">${MF.render(eq.latex || eq.expression)}</td>
        <td class="actions-col nowrap">
          <div class="actions-row">
            <button type="button" class="btn-inline btn-solve" data-eq="${escapeHtml(eq.id)}">${escapeHtml(tr('btn_solve'))}</button>
            <button type="button" class="btn-inline btn-graph" data-eq="${escapeHtml(eq.id)}">${escapeHtml(tr('btn_graph'))}</button>
          </div>
        </td>
      </tr>
    `;
    }).join('');

    if (state.catalogSection === 'equations') {
      updateCatalogCount(filtered.length, allEqs.length, tr('lbl_equations'));
    }

    tbody.querySelectorAll('.btn-solve').forEach(btn => {
      btn.addEventListener('click', () => {
        loadEquationIntoSolver(btn.getAttribute('data-eq'));
        switchTab('solver');
      });
    });

    tbody.querySelectorAll('.btn-graph').forEach(btn => {
      btn.addEventListener('click', () => {
        const eqId = btn.getAttribute('data-eq');
        switchTab('graph');
        requestAnimationFrame(() => {
          renderer.resize();
          focusEquationInGraph(eqId);
        });
      });
    });
  }

  function renderCatalogQuantities() {
    const tbody = document.querySelector('#table-quantities tbody');
    if (!tbody) return;

    const all = Object.entries(data.quantities);
    const q = state.catalogQuery.trim().toLowerCase();
    const filtered = all.filter(([id, item]) => {
      if (!q) return true;
      return (
        id.toLowerCase().includes(q) ||
        (item.name.es || '').toLowerCase().includes(q) ||
        (item.name.en || '').toLowerCase().includes(q) ||
        (item.default_symbol || '').toLowerCase().includes(q) ||
        (item.default_unit || '').toLowerCase().includes(q)
      );
    });

    tbody.innerHTML = filtered.map(([id, item]) => `
      <tr>
        <td class="mono nowrap">${escapeHtml(id)}</td>
        <td><strong>${escapeHtml(locName(item.name, id))}</strong></td>
        <td class="nowrap">${MF.symbol(item.default_symbol)}</td>
        <td class="mono nowrap">${escapeHtml(item.dimension || '—')}</td>
        <td class="mono nowrap">${escapeHtml(item.default_unit || '1')}</td>
        <td class="nowrap">${escapeHtml(item.is_vector ? tr('type_vector') : tr('type_scalar'))}</td>
      </tr>
    `).join('');

    if (state.catalogSection === 'quantities') {
      updateCatalogCount(filtered.length, all.length, tr('lbl_quantities'));
    }
  }

  function renderCatalogConstants() {
    const tbody = document.querySelector('#table-constants tbody');
    if (!tbody) return;

    const all = Object.entries(data.constants);
    const q = state.catalogQuery.trim().toLowerCase();
    const filtered = all.filter(([id, c]) => {
      if (!q) return true;
      return (
        id.toLowerCase().includes(q) ||
        (c.name.es || '').toLowerCase().includes(q) ||
        (c.name.en || '').toLowerCase().includes(q) ||
        (c.symbol || '').toLowerCase().includes(q)
      );
    });

    tbody.innerHTML = filtered.map(([id, c]) => `
      <tr>
        <td class="mono nowrap">${escapeHtml(id)}</td>
        <td><strong>${escapeHtml(locName(c.name, id))}</strong></td>
        <td class="nowrap">${MF.symbol(c.symbol)}</td>
        <td class="mono nowrap">${escapeHtml(String(c.value))}</td>
        <td class="mono nowrap">${escapeHtml(c.unit || '—')}</td>
        <td class="nowrap">${escapeHtml(c.source || 'CODATA')}</td>
      </tr>
    `).join('');

    if (state.catalogSection === 'constants') {
      updateCatalogCount(filtered.length, all.length, tr('lbl_constants'));
    }
  }

  function renderCatalogAssumptions() {
    const tbody = document.querySelector('#table-assumptions tbody');
    if (!tbody) return;

    const all = Object.entries(data.assumptions);
    const q = state.catalogQuery.trim().toLowerCase();
    const filtered = all.filter(([id, a]) => {
      if (!q) return true;
      return (
        id.toLowerCase().includes(q) ||
        (a.name.es || '').toLowerCase().includes(q) ||
        (a.name.en || '').toLowerCase().includes(q) ||
        (a.description || '').toLowerCase().includes(q) ||
        (a.description_en || '').toLowerCase().includes(q)
      );
    });

    tbody.innerHTML = filtered.map(([id, a]) => {
      const count = Object.values(data.equations).filter(eq => (eq.assumptions || []).includes(id)).length;
      return `
        <tr>
          <td class="mono nowrap">${escapeHtml(id)}</td>
          <td class="nowrap"><strong>${escapeHtml(locName(a.name, id))}</strong></td>
          <td>${escapeHtml(locDesc(a) || '—')}</td>
          <td class="mono nowrap num-col">${count}</td>
        </tr>
      `;
    }).join('');

    if (state.catalogSection === 'assumptions') {
      updateCatalogCount(filtered.length, all.length, tr('lbl_assumptions'));
    }
  }

  // 9. Conmutador de idioma ES / EN (100% offline, español por defecto)
  function applyLanguage(lang, persist = true) {
    const valid = lang === 'en' ? 'en' : 'es';
    state.lang = valid;
    document.documentElement.lang = valid;
    document.title = tr('page_title');

    if (persist) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, valid);
      } catch (_) {}
    }

    langButtons.forEach(btn => {
      const active = btn.getAttribute('data-lang-choice') === valid;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = tr(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', tr(key));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', tr(key));
    });

    document.querySelectorAll('[data-lang-block]').forEach(el => {
      el.hidden = el.getAttribute('data-lang-block') !== valid;
    });

    if (btnPausePhysics && renderer) {
      btnPausePhysics.textContent = renderer.isRunning ? tr('btn_pause') : tr('btn_resume');
    }

    engine.setLanguage(valid);
    solver.setLanguage(valid);
    if (renderer) renderer.setLanguage(valid);

    populatePathFinderSelects();
    renderPathFinderOutput();
    if (state.selectedNode) {
      renderNodeInspector(state.selectedNode);
    }

    renderPresetButtons();
    renderCustomKnownsList();
    renderCustomTargetsSelect();
    updateCustomDerivation();
    renderSolverWorkbench();

    renderCatalogEquations();
    renderCatalogQuantities();
    renderCatalogConstants();
    renderCatalogAssumptions();
  }

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang-choice'), true);
    });
  });

  // Inicializar subsistemas
  initDerivationPathFinder();
  initSolver();
  initCatalog();
  applyLanguage(state.lang, false);
});
