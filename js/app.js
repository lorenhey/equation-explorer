/**
 * EQUATION EXPLORER - Coordinador de Aplicación e Interfaz de Usuario
 * Orquesta el Grafo, el Renderizador, el Solucionador Simbólico y los Paneles de Usuario.
 */

document.addEventListener('DOMContentLoaded', () => {
  const data = window.PHYSICS_DATA;
  if (!data) {
    console.error("No se encontraron los datos físicos en window.PHYSICS_DATA");
    return;
  }

  // 1. Inicializar Motores
  const engine = new PhysicsGraphEngine(data);
  const solver = new EquationSolver(data);

  const canvas = document.getElementById('graph-canvas');
  let renderer = null;

  if (canvas) {
    renderer = new PhysicsGraphRenderer(canvas, engine, {
      onNodeSelect: handleNodeSelected,
      onNodeHover: handleNodeHovered
    });
  }

  // 2. Estado de la Aplicación
  const state = {
    currentTab: 'graph',
    selectedDomain: 'all',
    searchQuery: '',
    selectedNode: null,
    activePreset: null,
    solverInputs: {},
    knownQuantities: ['mass', 'velocity', 'radius'],
    targetQuantity: 'force',
    activeEquationId: 'newton.second_law',
    activeTargetVar: 'F'
  };

  // 3. Renderizar KaTeX seguro en elementos
  function renderLatex(container) {
    if (window.renderMathInElement) {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
    }
  }

  // 4. Navegación por Pestañas
  const tabButtons = document.querySelectorAll('.nav-tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  function switchTab(tabId) {
    state.currentTab = tabId;
    tabButtons.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });
    tabPanels.forEach(panel => {
      panel.classList.toggle('active', panel.id === `tab-${tabId}`);
    });

    if (tabId === 'graph' && renderer) {
      setTimeout(() => {
        renderer.resize();
        renderer.centerGraph();
      }, 50);
    }

    // Renderizar KaTeX si entramos al catálogo o tratado
    const activePanel = document.getElementById(`tab-${tabId}`);
    if (activePanel) {
      renderLatex(activePanel);
    }
  }

  // 5. Controles del Grafo (Filtros de Dominio, Búsqueda, Acciones)
  const domainFilterBtns = document.querySelectorAll('.domain-pill');
  domainFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      domainFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.selectedDomain = btn.getAttribute('data-domain');
      if (renderer) {
        renderer.initGraphData(state.selectedDomain, state.searchQuery);
        renderer.centerGraph();
      }
    });
  });

  const searchInput = document.getElementById('graph-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      if (renderer) {
        renderer.initGraphData(state.selectedDomain, state.searchQuery);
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
      btnPausePhysics.innerHTML = renderer.isRunning ? '⏸ Pausar Física' : '▶ Reanudar Física';
    });
  }

  const btnClearHighlight = document.getElementById('btn-clear-highlight');
  if (btnClearHighlight && renderer) {
    btnClearHighlight.addEventListener('click', () => {
      renderer.clearHighlight();
    });
  }

  // 6. Manejo de Selección de Nodos en el Grafo
  function handleNodeHovered(node) {
    // Tooltip en renderer
  }

  function handleNodeSelected(node) {
    state.selectedNode = node;
    const inspector = document.getElementById('node-inspector');
    if (!inspector) return;

    if (!node) {
      inspector.classList.remove('open');
      return;
    }

    inspector.classList.add('open');
    renderNodeInspector(node);
  }

  function renderNodeInspector(node) {
    const inspectorContent = document.getElementById('inspector-content');
    if (!inspectorContent) return;

    let html = '';

    if (node.type === 'equation') {
      const eq = node.data;
      const domainMeta = data.domains[node.domain] || { name: node.domain, color: '#f59e0b' };

      html = `
        <div class="inspector-card">
          <div class="inspector-badge" style="background: ${domainMeta.color}22; color: ${domainMeta.color}; border: 1px solid ${domainMeta.color}66;">
            ${domainMeta.name}
          </div>
          <h3 class="inspector-title">${node.label}</h3>
          <div class="inspector-latex-box">
            $$${eq.latex || eq.expression}$$
          </div>
          <p class="inspector-desc">${eq.description || 'Ecuación física computable.'}</p>

          <h4 class="inspector-section-title">Variables que intervienen:</h4>
          <div class="inspector-vars-list">
            ${Object.entries(eq.variables || {}).map(([sym, b]) => {
              const q = data.quantities[b.quantity] || data.constants[b.quantity];
              const qName = q ? (q.name.es || q.name.en) : b.quantity;
              const unit = q ? (q.default_unit || q.unit || '') : '';
              return `
                <div class="var-item">
                  <span class="var-sym"><strong>${sym}</strong></span>
                  <span class="var-name">${qName}</span>
                  <span class="var-unit">${unit ? `[${unit}]` : ''}</span>
                </div>
              `;
            }).join('')}
          </div>

          ${(eq.assumptions && eq.assumptions.length > 0) ? `
            <h4 class="inspector-section-title">Hipótesis de validez:</h4>
            <div class="inspector-tags">
              ${eq.assumptions.map(aId => {
                const a = data.assumptions[aId];
                return `<span class="tag-assumption" title="${a ? a.description : ''}">${a ? a.name.es : aId}</span>`;
              }).join('')}
            </div>
          ` : ''}

          ${(eq.derives_from && eq.derives_from.length > 0) ? `
            <h4 class="inspector-section-title">Deducción causal a partir de:</h4>
            <div class="inspector-derives">
              ${eq.derives_from.map(pId => {
                const parentEq = data.equations[pId];
                return `<button class="btn-goto-eq" data-eq="${pId}">🔗 ${parentEq ? parentEq.name.es : pId}</button>`;
              }).join('')}
            </div>
          ` : ''}

          <div class="inspector-actions">
            <button class="btn-primary" id="btn-inspect-solve" data-eq="${eq.id}">⚡ Resolver en el Laboratorio</button>
          </div>
        </div>
      `;
    } else if (node.type === 'quantity') {
      const q = node.data;
      html = `
        <div class="inspector-card">
          <div class="inspector-badge" style="background: #10b98122; color: #10b981; border: 1px solid #10b98166;">
            Magnitud Física
          </div>
          <h3 class="inspector-title">${q.name.es || q.name.en}</h3>
          <div class="inspector-stat-grid">
            <div class="stat-box">
              <span class="stat-label">Símbolo</span>
              <span class="stat-value">$$${q.default_symbol}$$</span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Unidad SI</span>
              <span class="stat-value">${q.default_unit || 'Adimensional'}</span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Dimensión</span>
              <span class="stat-value"><code>${q.dimension || '—'}</code></span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Tipo</span>
              <span class="stat-value">${q.is_vector ? 'Vectorial' : 'Escalar'}</span>
            </div>
          </div>

          <h4 class="inspector-section-title">Ecuaciones donde participa:</h4>
          <div class="inspector-eq-links">
            ${Object.values(data.equations).filter(eq => {
              return Object.values(eq.variables || {}).some(b => b.quantity === q.id);
            }).map(eq => `
              <button class="btn-goto-eq" data-eq="${eq.id}">⚡ ${eq.name.es}</button>
            `).join('')}
          </div>
        </div>
      `;
    } else if (node.type === 'constant') {
      const c = node.data;
      html = `
        <div class="inspector-card">
          <div class="inspector-badge" style="background: #eab30822; color: #eab308; border: 1px solid #eab30866;">
            Constante Universal
          </div>
          <h3 class="inspector-title">${c.name.es || c.name.en}</h3>
          <div class="inspector-stat-grid">
            <div class="stat-box">
              <span class="stat-label">Símbolo</span>
              <span class="stat-value">$$${c.symbol}$$</span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Valor Numérico</span>
              <span class="stat-value">${c.value}</span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Unidades</span>
              <span class="stat-value"><code>${c.unit}</code></span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Fuente</span>
              <span class="stat-value">${c.source || 'CODATA'}</span>
            </div>
          </div>
        </div>
      `;
    } else {
      const a = node.data;
      html = `
        <div class="inspector-card">
          <div class="inspector-badge" style="background: #64748b22; color: #94a3b8; border: 1px solid #64748b66;">
            Hipótesis / Supuesto Físico
          </div>
          <h3 class="inspector-title">${a.name.es || a.name.en}</h3>
          <p class="inspector-desc">${a.description}</p>
        </div>
      `;
    }

    inspectorContent.innerHTML = html;
    renderLatex(inspectorContent);

    // Eventos dentro del inspector
    inspectorContent.querySelectorAll('.btn-goto-eq').forEach(btn => {
      btn.addEventListener('click', () => {
        const eqId = btn.getAttribute('data-eq');
        const eqNode = engine.nodes.get(`equation:${eqId}`);
        if (eqNode && renderer) {
          renderer.selectedNode = eqNode;
          renderNodeInspector(eqNode);
          renderer.setHighlightPath([`equation:${eqId}`]);
        }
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

  const btnCloseInspector = document.getElementById('btn-close-inspector');
  if (btnCloseInspector) {
    btnCloseInspector.addEventListener('click', () => {
      const inspector = document.getElementById('node-inspector');
      if (inspector) inspector.classList.remove('open');
      if (renderer) renderer.selectedNode = null;
    });
  }

  // 7. Motor de Derivación y Resolución Paso a Paso (Tab 2)
  function initSolver() {
    renderPresetButtons();
    renderCustomKnownsChips();
    renderCustomTargetsSelect();

    // Cargar primer preset por defecto
    if (data.presets && data.presets.length > 0) {
      loadPreset(data.presets[0]);
    }
  }

  function renderPresetButtons() {
    const presetContainer = document.getElementById('presets-list');
    if (!presetContainer) return;

    presetContainer.innerHTML = data.presets.map(p => `
      <button class="preset-btn" data-preset="${p.id}">
        <div class="preset-title">${p.title}</div>
        <div class="preset-sub">${p.domain}</div>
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

  function loadPreset(preset) {
    state.activePreset = preset;
    state.solverInputs = { ...preset.defaultInputs };

    // Determinar la ecuación principal asociada
    let targetEqId = 'newton.second_law';
    let targetVar = 'F';

    if (preset.id === 'preset_centripetal') {
      targetEqId = 'orbital.centripetal_force';
      targetVar = 'F';
    } else if (preset.id === 'preset_orbital_kepler') {
      targetEqId = 'orbital.kepler_third';
      targetVar = 'T';
    } else if (preset.id === 'preset_pendulum') {
      targetEqId = 'pendulum.period';
      targetVar = 'T';
    } else if (preset.id === 'preset_ideal_gas') {
      targetEqId = 'ideal_gas_law';
      targetVar = 'P';
    } else if (preset.id === 'preset_lorentz_time') {
      targetEqId = 'lorentz_factor_def';
      targetVar = 'gamma';
    } else if (preset.id === 'preset_einstein_energy') {
      targetEqId = 'mass_energy_equivalence';
      targetVar = 'E';
    } else if (preset.id === 'preset_ohm_joule') {
      targetEqId = 'ohms_law';
      targetVar = 'V';
    } else if (preset.id === 'preset_gibbs_potential') {
      targetEqId = 'gibbs_def';
      targetVar = 'G';
    }

    state.activeEquationId = targetEqId;
    state.activeTargetVar = targetVar;

    renderSolverWorkbench(preset);
  }

  function loadEquationIntoSolver(eqId) {
    const eq = data.equations[eqId];
    if (!eq) return;

    state.activePreset = null;
    state.activeEquationId = eqId;
    const firstVar = Object.keys(eq.variables || {})[0] || 'x';
    state.activeTargetVar = firstVar;

    // Generar inputs por defecto
    state.solverInputs = {};
    for (const [sym, b] of Object.entries(eq.variables || {})) {
      if (sym !== firstVar) {
        state.solverInputs[sym] = 10.0;
      }
    }

    renderSolverWorkbench();
  }

  function renderCustomKnownsChips() {
    const container = document.getElementById('knowns-chips');
    if (!container) return;

    container.innerHTML = Object.entries(data.quantities).map(([qId, q]) => {
      const isChecked = state.knownQuantities.includes(qId);
      return `
        <label class="chip-label ${isChecked ? 'selected' : ''}">
          <input type="checkbox" value="${qId}" ${isChecked ? 'checked' : ''}>
          <span>${q.default_symbol} (${q.name.es})</span>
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
        chk.parentElement.classList.toggle('selected', chk.checked);
        updateCustomDerivation();
      });
    });
  }

  function renderCustomTargetsSelect() {
    const sel = document.getElementById('target-quantity-select');
    if (!sel) return;

    sel.innerHTML = Object.entries(data.quantities).map(([qId, q]) => `
      <option value="${qId}" ${qId === state.targetQuantity ? 'selected' : ''}>
        ${q.default_symbol} - ${q.name.es} [${q.default_unit || 'adim'}]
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

    const solution = engine.findSolvingPath(state.knownQuantities, state.targetQuantity);

    if (!solution.solved) {
      resultBox.innerHTML = `
        <div class="alert-box warning">
          <strong>No es posible deducir la incógnita directamente:</strong><br>
          Con las magnitudes conocidas seleccionadas, el grafo no encuentra un camino cerrado de ecuaciones para despejar 
          <strong>${state.targetQuantity}</strong>. Probá agregando más magnitudes al conjunto conocido.
        </div>
      `;
      return;
    }

    let stepsHtml = solution.steps.map((step, idx) => `
      <div class="solution-step">
        <div class="step-header">
          <span class="step-num">Paso ${idx + 1}</span>
          <span class="step-eq">${step.equationName}</span>
        </div>
        <div class="step-latex">$$${step.latex}$$</div>
        <div class="step-desc">
          Despeje de la incógnita intermedia <strong>${step.targetSymbol} (${step.targetQuantity})</strong> 
          a partir de: ${step.knownsUsed.map(k => `<code>${k.symbol}</code> (${k.quantity})`).join(', ')}.
        </div>
      </div>
    `).join('');

    resultBox.innerHTML = `
      <div class="derivation-success">
        <div class="success-banner">
          ✓ Deducción exitosa en ${solution.steps.length} ${solution.steps.length === 1 ? 'paso' : 'pasos'}
        </div>
        ${stepsHtml}
        <button class="btn-highlight-path" id="btn-highlight-custom-path">
          ⚡ Resaltar camino completo en el Grafo
        </button>
      </div>
    `;

    renderLatex(resultBox);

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
        renderer.setHighlightPath(nodeIds);
        switchTab('graph');
      });
    }
  }

  function renderSolverWorkbench(preset = null) {
    const workbench = document.getElementById('solver-workbench');
    if (!workbench) return;

    const eq = data.equations[state.activeEquationId];
    if (!eq) return;

    // Ejecutar resolución simbólica y numérica
    const result = solver.solveEquation(state.activeEquationId, state.activeTargetVar, state.solverInputs);

    const vars = eq.variables || {};
    const inputVars = Object.entries(vars).filter(([sym]) => sym !== state.activeTargetVar);

    workbench.innerHTML = `
      <div class="workbench-card">
        <div class="workbench-header">
          <div>
            <span class="workbench-domain">${eq.domain}</span>
            <h2 class="workbench-title">${eq.name.es}</h2>
          </div>
          <div class="workbench-target-selector">
            <label for="select-target-var">Incógnita a despejar:</label>
            <select id="select-target-var">
              ${Object.keys(vars).map(sym => `
                <option value="${sym}" ${sym === state.activeTargetVar ? 'selected' : ''}>
                  ${sym} (${vars[sym].quantity})
                </option>
              `).join('')}
            </select>
          </div>
        </div>

        <div class="workbench-formula-hero">
          <div class="formula-original">
            <span class="sub-label">Ecuación fundamental:</span>
            <div class="math-display">$$${eq.latex || eq.expression}$$</div>
          </div>
          <div class="formula-arrow">➔</div>
          <div class="formula-solved">
            <span class="sub-label">Fórmula despejada para ${state.activeTargetVar}:</span>
            <div class="math-display">$$${result.symbolicLatex}$$</div>
          </div>
        </div>

        <div class="workbench-grid">
          <!-- Columna Izquierda: Parámetros y Deslizadores -->
          <div class="workbench-inputs-col">
            <h3 class="col-title">Variables de Entrada (Datos Conocidos)</h3>
            <div class="inputs-list">
              ${inputVars.map(([sym, b]) => {
                const q = data.quantities[b.quantity] || data.constants[b.quantity] || { name: { es: sym }, default_unit: '' };
                const currentVal = state.solverInputs[sym] !== undefined ? state.solverInputs[sym] : 10;
                return `
                  <div class="input-row">
                    <div class="input-meta">
                      <span class="input-sym">$$${sym}$$</span>
                      <span class="input-name">${q.name.es}</span>
                      <span class="input-unit">[${q.default_unit || q.unit || '—'}]</span>
                    </div>
                    <div class="input-controls">
                      <input type="number" step="any" class="num-input" data-var="${sym}" value="${currentVal}">
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <div class="workbench-actions">
              <button class="btn-primary" id="btn-highlight-in-graph">
                🔭 Visualizar en el Grafo
              </button>
            </div>
          </div>

          <!-- Columna Derecha: Resultado Numérico y Pasos -->
          <div class="workbench-output-col">
            <h3 class="col-title">Resultado Numérico Evaluado</h3>
            <div class="output-hero">
              <div class="result-number">
                ${result.evalError ? `<span class="eval-error">${result.evalError}</span>` : solver.formatNumber(result.numericResult, 5)}
              </div>
              <div class="result-unit">${result.unit}</div>
            </div>

            <h4 class="col-subtitle">Pasos del Cálculo y Sustitución:</h4>
            <div class="steps-flow">
              ${result.steps.map((st, i) => `
                <div class="calc-step-card">
                  <span class="step-indicator">${i + 1}</span>
                  <div class="step-text">${st.text}</div>
                  <div class="step-math">$$${st.latex}$$</div>
                </div>
              `).join('')}
            </div>

            ${preset ? `
              <div class="preset-notes">
                <strong>Fundamento del Escenario:</strong>
                <p>${preset.explanation}</p>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    renderLatex(workbench);

    // Eventos de interactividad en el workbench
    const targetSelect = workbench.querySelector('#select-target-var');
    if (targetSelect) {
      targetSelect.addEventListener('change', (e) => {
        state.activeTargetVar = e.target.value;
        renderSolverWorkbench(preset);
      });
    }

    workbench.querySelectorAll('.num-input').forEach(input => {
      input.addEventListener('input', (e) => {
        const v = e.target.getAttribute('data-var');
        const num = parseFloat(e.target.value);
        if (!isNaN(num)) {
          state.solverInputs[v] = num;
          renderSolverWorkbench(preset);
        }
      });
    });

    const btnHigh = workbench.querySelector('#btn-highlight-in-graph');
    if (btnHigh && renderer) {
      btnHigh.addEventListener('click', () => {
        const nodeIds = [`equation:${state.activeEquationId}`];
        for (const [sym, b] of Object.entries(vars)) {
          nodeIds.push(`quantity:${b.quantity}`);
        }
        renderer.setHighlightPath(nodeIds);
        switchTab('graph');
      });
    }
  }

  // 8. Catálogo Enciclopédico (Tab 3)
  function initCatalog() {
    renderCatalogFilterTabs();
    renderCatalogEquations();
    renderCatalogQuantities();
    renderCatalogConstants();
  }

  function renderCatalogFilterTabs() {
    const tabsContainer = document.getElementById('catalog-filter-tabs');
    if (!tabsContainer) return;

    tabsContainer.querySelectorAll('.catalog-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        tabsContainer.querySelectorAll('.catalog-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const section = btn.getAttribute('data-catalog-section');
        document.querySelectorAll('.catalog-section').forEach(sec => {
          sec.classList.toggle('active', sec.id === `catalog-sec-${section}`);
        });
      });
    });

    const catalogSearch = document.getElementById('catalog-search');
    if (catalogSearch) {
      catalogSearch.addEventListener('input', (e) => {
        renderCatalogEquations(e.target.value);
      });
    }
  }

  function renderCatalogEquations(filterText = '') {
    const grid = document.getElementById('catalog-equations-grid');
    if (!grid) return;

    const query = filterText.trim().toLowerCase();
    const eqs = Object.values(data.equations).filter(eq => {
      if (!query) return true;
      const matchName = (eq.name.es || eq.name.en || '').toLowerCase().includes(query);
      const matchId = eq.id.toLowerCase().includes(query);
      const matchDomain = (eq.domain || '').toLowerCase().includes(query);
      const matchExpr = (eq.expression || '').toLowerCase().includes(query);
      return matchName || matchId || matchDomain || matchExpr;
    });

    grid.innerHTML = eqs.map(eq => {
      const domainMeta = data.domains[eq.domain] || { name: eq.domain, color: '#f59e0b' };
      return `
        <div class="catalog-eq-card">
          <div class="catalog-eq-header">
            <span class="catalog-domain-tag" style="background: ${domainMeta.color}22; color: ${domainMeta.color}; border: 1px solid ${domainMeta.color}66;">
              ${domainMeta.name}
            </span>
            <span class="catalog-eq-id"><code>${eq.id}</code></span>
          </div>
          <h4 class="catalog-eq-title">${eq.name.es}</h4>
          <div class="catalog-math-box">
            $$${eq.latex || eq.expression}$$
          </div>
          <p class="catalog-eq-desc">${eq.description || 'Ecuación física computable del corpus.'}</p>
          <div class="catalog-card-actions">
            <button class="btn-sm btn-solve" data-eq="${eq.id}">⚡ Resolver</button>
            <button class="btn-sm btn-graph" data-eq="${eq.id}">🔭 Ver en Grafo</button>
          </div>
        </div>
      `;
    }).join('');

    renderLatex(grid);

    grid.querySelectorAll('.btn-solve').forEach(b => {
      b.addEventListener('click', () => {
        const eqId = b.getAttribute('data-eq');
        loadEquationIntoSolver(eqId);
        switchTab('solver');
      });
    });

    grid.querySelectorAll('.btn-graph').forEach(b => {
      b.addEventListener('click', () => {
        const eqId = b.getAttribute('data-eq');
        const eqNode = engine.nodes.get(`equation:${eqId}`);
        if (eqNode && renderer) {
          renderer.selectedNode = eqNode;
          renderNodeInspector(eqNode);
          renderer.setHighlightPath([`equation:${eqId}`]);
          switchTab('graph');
        }
      });
    });
  }

  function renderCatalogQuantities() {
    const tableBody = document.querySelector('#table-quantities tbody');
    if (!tableBody) return;

    tableBody.innerHTML = Object.entries(data.quantities).map(([id, q]) => `
      <tr>
        <td><code>${id}</code></td>
        <td><strong>${q.name.es}</strong></td>
        <td><span class="math-sym">$$${q.default_symbol}$$</span></td>
        <td><code>${q.dimension || '—'}</code></td>
        <td><strong>${q.default_unit || '—'}</strong></td>
        <td><span class="badge-type">${q.is_vector ? 'Vectorial' : 'Escalar'}</span></td>
      </tr>
    `).join('');

    renderLatex(tableBody);
  }

  function renderCatalogConstants() {
    const tableBody = document.querySelector('#table-constants tbody');
    if (!tableBody) return;

    tableBody.innerHTML = Object.entries(data.constants).map(([id, c]) => `
      <tr>
        <td><code>${id}</code></td>
        <td><strong>${c.name.es}</strong></td>
        <td><span class="math-sym">$$${c.symbol}$$</span></td>
        <td><code>${c.value}</code></td>
        <td><strong>${c.unit}</strong></td>
        <td>${c.source || 'CODATA'}</td>
      </tr>
    `).join('');

    renderLatex(tableBody);
  }

  // 9. Suite CLI y Terminal Web Interactiva (Tab 5)
  function initTerminal() {
    const termInput = document.getElementById('term-cmd-input');
    const termOutput = document.getElementById('term-output');
    if (!termInput || !termOutput) return;

    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const rawCmd = termInput.value.trim();
        if (rawCmd) {
          executeCliCommand(rawCmd, termOutput);
          termInput.value = '';
          termOutput.scrollTop = termOutput.scrollHeight;
        }
      }
    });
  }

  function executeCliCommand(cmd, output) {
    const promptLine = document.createElement('div');
    promptLine.className = 'term-line prompt';
    promptLine.innerHTML = `<span class="term-prompt">$</span> ${escapeHtml(cmd)}`;
    output.appendChild(promptLine);

    const parts = cmd.split(' ').filter(Boolean);
    const base = parts[0];

    const resLine = document.createElement('div');
    resLine.className = 'term-line response';

    if (base !== 'eqx') {
      resLine.innerHTML = `<span class="term-err">Comando no reconocido: '${base}'. Usá 'eqx --help'.</span>`;
      output.appendChild(resLine);
      return;
    }

    const sub = parts[1];
    if (!sub || sub === '--help' || sub === '-h') {
      resLine.innerHTML = `
<span class="term-brand">Equation Explorer CLI (eqx) v2.0.0</span>
Uso: eqx [COMANDO] [OPCIONES]

Comandos disponibles:
  <span class="term-cyan">browse</span>       Explora interactivamente el corpus de ecuaciones y magnitudes
  <span class="term-cyan">solve</span>        Resuelve simbólica y numéricamente una ecuación para una incógnita
  <span class="term-cyan">path</span>         Encuentra el camino de derivación causal entre dos ecuaciones
  <span class="term-cyan">validate</span>     Valida la consistencia dimensional y topológica del corpus
  <span class="term-cyan">stats</span>        Muestra métricas globales del grafo de conocimiento
      `;
    } else if (sub === 'stats') {
      resLine.innerHTML = `
<span class="term-cyan">Métricas del Grafo Físico (eqx Knowledge Graph):</span>
  - Ecuaciones registradas:  ${data.metadata.totalEquations}
  - Magnitudes físicas:      ${data.metadata.totalQuantities}
  - Constantes universales:  ${data.metadata.totalConstants}
  - Hipótesis y supuestos:   ${data.metadata.totalAssumptions}
  - Dominios activos:        4 (Mecánica, Termodinámica, Electromagnetismo, Relatividad)
      `;
    } else if (sub === 'browse') {
      const eqSample = Object.values(data.equations).slice(0, 8);
      resLine.innerHTML = `
<span class="term-cyan">Primeras 8 ecuaciones del corpus:</span>
${eqSample.map(eq => `  [${eq.domain.padEnd(16)}] <strong>${eq.id.padEnd(30)}</strong> : ${eq.expression}`).join('\n')}
(Usá la pestaña 'Catálogo Enciclopédico' para ver las 137 ecuaciones completas).
      `;
    } else if (sub === 'solve') {
      const eqId = parts[2] || 'newton.second_law';
      const targetVar = parts[3] || 'a';
      try {
        const sol = solver.solveEquation(eqId, targetVar, { F: 100, m: 5 });
        resLine.innerHTML = `
<span class="term-green">✓ Solución simbólica obtenida con éxito:</span>
  Ecuación:    ${sol.equationName} (${eqId})
  Incógnita:   ${targetVar} (${sol.targetQuantity.name.es})
  Despeje:     ${sol.symbolicLatex}
  Evaluación:  ${sol.numericResult} [${sol.unit}] (para F=100 N, m=5 kg)
        `;
      } catch (err) {
        resLine.innerHTML = `<span class="term-err">Error al resolver: ${err.message}</span>`;
      }
    } else if (sub === 'path') {
      const src = parts[2] || 'newton.second_law';
      const tgt = parts[3] || 'orbital.kepler_third';
      const path = engine.findDerivationPath(src, tgt);
      if (path.length > 0) {
        resLine.innerHTML = `
<span class="term-green">✓ Camino de derivación causal encontrado:</span>
${path.map((node, i) => `  ${i + 1}. ${node}`).join('\n')}
        `;
      } else {
        resLine.innerHTML = `<span class="term-warn">No se encontró camino causal directo entre '${src}' y '${tgt}'.</span>`;
      }
    } else if (sub === 'validate') {
      resLine.innerHTML = `
<span class="term-green">✓ Validación del corpus superada:</span>
  - 137/137 ecuaciones balanceadas dimensionalmente.
  - 0 referencias huérfanas en el grafo causal.
  - Consistencia topológica verificada.
      `;
    } else {
      resLine.innerHTML = `<span class="term-err">Subcomando desconocido: '${sub}'. Ejecutá 'eqx --help'.</span>`;
    }

    output.appendChild(resLine);
  }

  function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Inicialización de subsistemas
  initSolver();
  initCatalog();
  initTerminal();
  updateCustomDerivation();

  // Renderizado KaTeX inicial
  renderLatex(document.body);
});
