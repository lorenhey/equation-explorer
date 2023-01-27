/**
 * EQUATION EXPLORER - Coordinador de Interfaz de Usuario
 * Orquesta el tema (Sistema/Claro/Oscuro), el grafo interactivo, el resolvedor y el catálogo.
 * Dedicado al dominio público (CC0 1.0 Universal).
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

  // 3. Estado de la aplicación
  const state = {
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
    catalogQuery: ''
  };

  const DOMAIN_SHORT = {
    Mechanics: 'Mecánica',
    Thermodynamics: 'Termodinámica',
    Electromagnetism: 'Electromagnetismo',
    Relativity: 'Relatividad'
  };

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
      btnPausePhysics.textContent = renderer.isRunning ? 'Pausar simulación' : 'Reanudar simulación';
    });
  }

  const btnClearHighlight = document.getElementById('btn-clear-highlight');
  if (btnClearHighlight && renderer) {
    btnClearHighlight.addEventListener('click', () => {
      renderer.clearHighlight();
      const pathOut = document.getElementById('path-finder-output');
      if (pathOut) pathOut.innerHTML = '';
    });
  }

  // 5b. Buscador de caminos causales entre ecuaciones (usa engine.findDerivationPath)
  function initDerivationPathFinder() {
    const srcSel = document.getElementById('path-source-eq');
    const tgtSel = document.getElementById('path-target-eq');
    const btnFind = document.getElementById('btn-find-path');
    const output = document.getElementById('path-finder-output');
    if (!srcSel || !tgtSel || !btnFind || !output) return;

    const eqList = Object.values(data.equations).sort((a, b) => {
      const aCore = !/^(em_eq_|thermo_eq_|relativity_eq_)/.test(a.id);
      const bCore = !/^(em_eq_|thermo_eq_|relativity_eq_)/.test(b.id);
      if (aCore !== bCore) return aCore ? -1 : 1;
      return a.id.localeCompare(b.id);
    });

    const optsHtml = eqList.map(eq =>
      `<option value="${escapeHtml(eq.id)}">${escapeHtml(eq.id)} — ${escapeHtml(eq.name.es || eq.name.en)}</option>`
    ).join('');

    srcSel.innerHTML = optsHtml;
    tgtSel.innerHTML = optsHtml;
    if (data.equations['newton.second_law']) srcSel.value = 'newton.second_law';
    if (data.equations['orbital.kepler_third']) tgtSel.value = 'orbital.kepler_third';

    btnFind.addEventListener('click', () => {
      const src = srcSel.value;
      const tgt = tgtSel.value;
      const path = engine.findDerivationPath(src, tgt);

      if (path.length === 0) {
        output.innerHTML = `<p class="status-note status-err">No existe un camino dirigido de derivación desde <code>${escapeHtml(src)}</code> hasta <code>${escapeHtml(tgt)}</code>.</p>`;
        return;
      }

      const items = path.map(id => {
        const eq = data.equations[id];
        return `<li><code>${escapeHtml(id)}</code> — ${escapeHtml(eq.name.es || eq.name.en)} <span class="inline-formula">(${MF.render(eq.latex || eq.expression)})</span></li>`;
      }).join('');

      output.innerHTML = `
        <div class="path-result-box">
          <strong>Camino encontrado (${path.length} ${path.length === 1 ? 'nodo' : 'nodos'}):</strong>
          <ol class="path-steps-list">${items}</ol>
        </div>
      `;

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
      const domainLabel = DOMAIN_SHORT[node.domain] || node.domain;

      const varRows = Object.entries(eq.variables || {}).map(([sym, b]) => {
        const q = data.quantities[b.quantity] || data.constants[b.quantity];
        const isConst = Boolean(data.constants[b.quantity]);
        const qName = q ? (q.name.es || q.name.en) : b.quantity;
        const unit = q ? (q.default_unit || q.unit || '—') : '—';
        return `
          <tr>
            <td class="nowrap">${MF.symbol(sym)}</td>
            <td>${escapeHtml(qName)}${isConst ? ' <span class="muted">(cte.)</span>' : ''}</td>
            <td class="mono nowrap">${escapeHtml(unit)}</td>
          </tr>
        `;
      }).join('');

      const assumptionsHtml = (eq.assumptions && eq.assumptions.length > 0)
        ? `
          <h4 class="inspector-subheading">Hipótesis de validez</h4>
          <ul class="inspector-list">
            ${eq.assumptions.map(aId => {
              const a = data.assumptions[aId];
              return `<li><strong>${escapeHtml(a ? a.name.es : aId)}</strong>${a && a.description ? `: ${escapeHtml(a.description)}` : ''}</li>`;
            }).join('')}
          </ul>
        `
        : '';

      const derivesHtml = (eq.derives_from && eq.derives_from.length > 0)
        ? `
          <h4 class="inspector-subheading">Deriva de</h4>
          <div class="inspector-links">
            ${eq.derives_from.map(pId => {
              const parentEq = data.equations[pId];
              return `<button type="button" class="btn-link-row btn-goto-eq" data-eq="${escapeHtml(pId)}"><code>${escapeHtml(pId)}</code> — ${escapeHtml(parentEq ? parentEq.name.es : pId)}</button>`;
            }).join('')}
          </div>
        `
        : '';

      html = `
        <div class="inspector-meta">${escapeHtml(domainLabel)} · <code>${escapeHtml(eq.id)}</code></div>
        <h3 class="inspector-title">${escapeHtml(node.label)}</h3>
        <div class="inspector-formula">${MF.render(eq.latex || eq.expression, true)}</div>
        <p class="inspector-desc">${escapeHtml(eq.description || 'Ecuación física registrada en el corpus.')}</p>

        <h4 class="inspector-subheading">Variables y constantes</h4>
        <table class="mini-table">
          <thead><tr><th>Símb.</th><th>Magnitud</th><th>SI</th></tr></thead>
          <tbody>${varRows}</tbody>
        </table>

        ${assumptionsHtml}
        ${derivesHtml}

        <div class="inspector-actions">
          <button type="button" class="btn-solid" id="btn-inspect-solve" data-eq="${escapeHtml(eq.id)}">Abrir en resolvedor</button>
        </div>
      `;
    } else if (node.type === 'quantity') {
      const q = node.data;
      const relatedEqs = Object.values(data.equations).filter(eq =>
        Object.values(eq.variables || {}).some(b => b.quantity === q.id)
      );

      html = `
        <div class="inspector-meta">Magnitud física · <code>${escapeHtml(q.id)}</code></div>
        <h3 class="inspector-title">${escapeHtml(q.name.es || q.name.en)}</h3>
        <dl class="meta-dl">
          <dt>Símbolo</dt><dd>${MF.symbol(q.default_symbol)}</dd>
          <dt>Unidad SI</dt><dd class="mono">${escapeHtml(q.default_unit || 'Adimensional')}</dd>
          <dt>Dimensión</dt><dd class="mono">${escapeHtml(q.dimension || '—')}</dd>
          <dt>Naturaleza</dt><dd>${q.is_vector ? 'Vectorial' : 'Escalar'}</dd>
        </dl>
        <h4 class="inspector-subheading">Ecuaciones donde interviene (${relatedEqs.length})</h4>
        <div class="inspector-links">
          ${relatedEqs.slice(0, 20).map(eq =>
            `<button type="button" class="btn-link-row btn-goto-eq" data-eq="${escapeHtml(eq.id)}"><code>${escapeHtml(eq.id)}</code> — ${escapeHtml(eq.name.es)}</button>`
          ).join('')}
          ${relatedEqs.length > 20 ? `<p class="muted">Y ${relatedEqs.length - 20} ecuaciones más en el catálogo.</p>` : ''}
        </div>
      `;
    } else if (node.type === 'constant') {
      const c = node.data;
      html = `
        <div class="inspector-meta">Constante universal · <code>${escapeHtml(c.id)}</code></div>
        <h3 class="inspector-title">${escapeHtml(c.name.es || c.name.en)}</h3>
        <dl class="meta-dl">
          <dt>Símbolo</dt><dd>${MF.symbol(c.symbol)}</dd>
          <dt>Valor</dt><dd class="mono">${escapeHtml(String(c.value))}</dd>
          <dt>Unidad SI</dt><dd class="mono">${escapeHtml(c.unit || '—')}</dd>
          <dt>Referencia</dt><dd>${escapeHtml(c.source || 'CODATA')}</dd>
        </dl>
      `;
    } else {
      const a = node.data;
      const relatedEqs = Object.values(data.equations).filter(eq =>
        (eq.assumptions || []).includes(a.id)
      );
      html = `
        <div class="inspector-meta">Hipótesis de validez · <code>${escapeHtml(a.id)}</code></div>
        <h3 class="inspector-title">${escapeHtml(a.name.es || a.name.en)}</h3>
        <p class="inspector-desc">${escapeHtml(a.description || '')}</p>
        <h4 class="inspector-subheading">Ecuaciones sujetas a esta hipótesis (${relatedEqs.length})</h4>
        <div class="inspector-links">
          ${relatedEqs.slice(0, 15).map(eq =>
            `<button type="button" class="btn-link-row btn-goto-eq" data-eq="${escapeHtml(eq.id)}"><code>${escapeHtml(eq.id)}</code> — ${escapeHtml(eq.name.es)}</button>`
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
      <button type="button" class="preset-btn" data-preset="${escapeHtml(p.id)}">
        <span class="preset-title">${escapeHtml(p.title)}</span>
        <span class="preset-sub">${escapeHtml(DOMAIN_SHORT[p.domain] || p.domain)}</span>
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
          <span class="known-name">${escapeHtml(q.name.es)}</span>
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
        ${escapeHtml(q.default_symbol)} — ${escapeHtml(q.name.es)} [${escapeHtml(q.default_unit || 'adim.')}]
      </option>
    `).join('');

    sel.addEventListener('change', (e) => {
      state.targetQuantity = e.target.value;
      updateCustomDerivation();
    });
  }

  function updateCustomDerivation() {
    const resultBox = document.getElementById('custom-derivation-output');
    if (!resultBox) return;

    if (state.knownQuantities.includes(state.targetQuantity)) {
      resultBox.innerHTML = `<p class="status-note">La magnitud objetivo ya figura entre las magnitudes conocidas.</p>`;
      return;
    }

    const solution = engine.findSolvingPath(state.knownQuantities, state.targetQuantity);

    if (!solution.solved) {
      const qTarget = data.quantities[state.targetQuantity];
      const targetName = qTarget ? qTarget.name.es : state.targetQuantity;
      resultBox.innerHTML = `
        <p class="status-note status-err">
          Sin cadena cerrada hacia <strong>${escapeHtml(targetName)}</strong> con las magnitudes marcadas. Agregá más datos conocidos o cambiá el objetivo.
        </p>
      `;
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
          Despeja ${MF.symbol(step.targetSymbol)} (<code>${escapeHtml(step.targetQuantity)}</code>) desde:
          ${step.knownsUsed.map(k => `<code>${escapeHtml(k.symbol)}</code>`).join(', ')}.
        </div>
      </li>
    `).join('');

    resultBox.innerHTML = `
      <div class="derivation-result">
        <p class="status-note"><strong>Resuelto en ${solution.steps.length} ${solution.steps.length === 1 ? 'paso' : 'pasos'}:</strong></p>
        <ol class="derivation-steps-list">${stepsHtml}</ol>
        <button type="button" class="btn-outline" id="btn-highlight-custom-path">Resaltar camino en el grafo</button>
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
        <div class="result-label">Valor evaluado (${MF.symbol(result.targetVariable)})</div>
        <div class="result-number">
          ${result.evalError
            ? `<span class="eval-error">${escapeHtml(result.evalError)}</span>`
            : `${escapeHtml(solver.formatNumber(result.numericResult, 5))} <span class="result-unit">${escapeHtml(result.unit)}</span>`}
        </div>
      </div>

      <h4 class="sub-heading">Desarrollo y sustitución</h4>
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
          <strong>Nota del escenario:</strong> ${escapeHtml(preset.explanation)}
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
      const q = data.quantities[b.quantity] || { name: { es: sym }, default_unit: '' };
      const currentVal = state.solverInputs[sym] !== undefined ? state.solverInputs[sym] : 10;
      return `
        <tr>
          <td class="nowrap">${MF.symbol(sym)}</td>
          <td>${escapeHtml(q.name.es || q.name.en)}</td>
          <td class="input-cell">
            <input type="number" step="any" class="num-input" data-var="${escapeHtml(sym)}" value="${escapeHtml(String(currentVal))}" aria-label="${escapeHtml(q.name.es || sym)}">
          </td>
          <td class="mono nowrap">${escapeHtml(q.default_unit || '—')}</td>
        </tr>
      `;
    }).join('');

    const constRowsHtml = constVars.length > 0
      ? `
        <h4 class="sub-heading">Constantes universales empleadas</h4>
        <table class="mini-table">
          <thead><tr><th>Símb.</th><th>Constante</th><th>Valor (CODATA)</th><th>SI</th></tr></thead>
          <tbody>
            ${constVars.map(([sym, b]) => {
              const c = data.constants[b.quantity];
              return `
                <tr>
                  <td class="nowrap">${MF.symbol(sym)}</td>
                  <td>${escapeHtml(c.name.es || c.name.en)}</td>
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
      ? `<p class="assumptions-line"><strong>Hipótesis activas:</strong> ${eq.assumptions.map(aId => {
          const a = data.assumptions[aId];
          return escapeHtml(a ? a.name.es : aId);
        }).join('; ')}.</p>`
      : '';

    workbench.innerHTML = `
      <div class="workbench-panel">
        <div class="workbench-head">
          <div>
            <div class="workbench-meta">${escapeHtml(DOMAIN_SHORT[eq.domain] || eq.domain)} · <code>${escapeHtml(eq.id)}</code></div>
            <h2 class="workbench-title">${escapeHtml(eq.name.es || eq.name.en)}</h2>
          </div>
          <div class="target-control">
            <label for="select-target-var">Despejar:</label>
            <select id="select-target-var">
              ${solvableVars.map(([sym, b]) => {
                const q = data.quantities[b.quantity];
                const label = q ? q.name.es : b.quantity;
                return `<option value="${escapeHtml(sym)}" ${sym === state.activeTargetVar ? 'selected' : ''}>${escapeHtml(sym)} — ${escapeHtml(label)}</option>`;
              }).join('')}
            </select>
          </div>
        </div>

        <div class="formula-pair">
          <div class="formula-cell">
            <div class="formula-caption">Ecuación del corpus</div>
            <div class="formula-body">${MF.render(eq.latex || eq.expression, true)}</div>
          </div>
          <div class="formula-sep" aria-hidden="true">→</div>
          <div class="formula-cell">
            <div class="formula-caption">Despejada para ${MF.symbol(state.activeTargetVar)}</div>
            <div class="formula-body">${MF.render(result.symbolicLatex, true)}</div>
          </div>
        </div>

        ${assumptionsLine}

        <div class="workbench-columns">
          <div class="workbench-col">
            <h3 class="col-heading">Entradas (SI)</h3>
            <table class="inputs-table">
              <thead>
                <tr><th>Símb.</th><th>Magnitud</th><th>Valor</th><th>SI</th></tr>
              </thead>
              <tbody>${inputsRowsHtml}</tbody>
            </table>
            ${constRowsHtml}
            <div class="workbench-actions">
              <button type="button" class="btn-outline" id="btn-highlight-in-graph">Ubicar ecuación en el grafo</button>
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
    el.textContent = `Mostrando ${shown} de ${total} ${label}`;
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

    tbody.innerHTML = filtered.map(eq => `
      <tr>
        <td class="mono nowrap">${escapeHtml(eq.id)}</td>
        <td class="nowrap">${escapeHtml(DOMAIN_SHORT[eq.domain] || eq.domain)}</td>
        <td>
          <strong>${escapeHtml(eq.name.es || eq.name.en)}</strong>
          ${eq.description ? `<div class="cell-sub">${escapeHtml(eq.description)}</div>` : ''}
        </td>
        <td class="formula-col">${MF.render(eq.latex || eq.expression)}</td>
        <td class="actions-col nowrap">
          <div class="actions-row">
            <button type="button" class="btn-inline btn-solve" data-eq="${escapeHtml(eq.id)}">Resolver</button>
            <button type="button" class="btn-inline btn-graph" data-eq="${escapeHtml(eq.id)}">Grafo</button>
          </div>
        </td>
      </tr>
    `).join('');

    if (state.catalogSection === 'equations') {
      updateCatalogCount(filtered.length, allEqs.length, 'ecuaciones');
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
        (item.default_symbol || '').toLowerCase().includes(q) ||
        (item.default_unit || '').toLowerCase().includes(q)
      );
    });

    tbody.innerHTML = filtered.map(([id, item]) => `
      <tr>
        <td class="mono nowrap">${escapeHtml(id)}</td>
        <td><strong>${escapeHtml(item.name.es || item.name.en)}</strong></td>
        <td class="nowrap">${MF.symbol(item.default_symbol)}</td>
        <td class="mono nowrap">${escapeHtml(item.dimension || '—')}</td>
        <td class="mono nowrap">${escapeHtml(item.default_unit || '1')}</td>
        <td class="nowrap">${item.is_vector ? 'Vectorial' : 'Escalar'}</td>
      </tr>
    `).join('');

    if (state.catalogSection === 'quantities') {
      updateCatalogCount(filtered.length, all.length, 'magnitudes');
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
        (c.symbol || '').toLowerCase().includes(q)
      );
    });

    tbody.innerHTML = filtered.map(([id, c]) => `
      <tr>
        <td class="mono nowrap">${escapeHtml(id)}</td>
        <td><strong>${escapeHtml(c.name.es || c.name.en)}</strong></td>
        <td class="nowrap">${MF.symbol(c.symbol)}</td>
        <td class="mono nowrap">${escapeHtml(String(c.value))}</td>
        <td class="mono nowrap">${escapeHtml(c.unit || '—')}</td>
        <td class="nowrap">${escapeHtml(c.source || 'CODATA')}</td>
      </tr>
    `).join('');

    if (state.catalogSection === 'constants') {
      updateCatalogCount(filtered.length, all.length, 'constantes');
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
        (a.description || '').toLowerCase().includes(q)
      );
    });

    tbody.innerHTML = filtered.map(([id, a]) => {
      const count = Object.values(data.equations).filter(eq => (eq.assumptions || []).includes(id)).length;
      return `
        <tr>
          <td class="mono nowrap">${escapeHtml(id)}</td>
          <td class="nowrap"><strong>${escapeHtml(a.name.es || a.name.en)}</strong></td>
          <td>${escapeHtml(a.description || '—')}</td>
          <td class="mono nowrap num-col">${count}</td>
        </tr>
      `;
    }).join('');

    if (state.catalogSection === 'assumptions') {
      updateCatalogCount(filtered.length, all.length, 'hipótesis');
    }
  }

  // Inicializar subsistemas
  initDerivationPathFinder();
  initSolver();
  initCatalog();
});
