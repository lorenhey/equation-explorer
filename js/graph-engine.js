/**
 * EQUATION EXPLORER - Motor de Grafo de Conocimiento Físico / Physics Knowledge Graph Engine
 * Modela la topología bipartita y el árbol de derivaciones causales.
 * Models the bipartite variable topology and causal derivation graph.
 */

class PhysicsGraphEngine {
  constructor(data, lang = 'es') {
    this.data = data || window.PHYSICS_DATA;
    this.lang = lang === 'en' ? 'en' : 'es';
    this.nodes = new Map();
    this.edges = [];
    this.adjacency = new Map();
    this.buildGraph();
  }

  getLocalizedName(nameMap, fallback) {
    if (!nameMap) return fallback;
    if (this.lang === 'en') return nameMap.en || nameMap.es || fallback;
    return nameMap.es || nameMap.en || fallback;
  }

  getLocalizedDescription(item) {
    if (!item) return '';
    if (this.lang === 'en') return item.description_en || item.description || '';
    return item.description || item.description_en || '';
  }

  setLanguage(lang) {
    this.lang = lang === 'en' ? 'en' : 'es';
    for (const node of this.nodes.values()) {
      node.label = this.getLocalizedName(node.data && node.data.name, node.rawId);
      if (node.type === 'assumption' || node.type === 'equation') {
        node.description = this.getLocalizedDescription(node.data);
      }
    }
  }

  buildGraph() {
    this.nodes.clear();
    this.edges = [];
    this.adjacency.clear();

    const { quantities, constants, assumptions, equations } = this.data;

    // 1. Agregar nodos de Magnitudes (Quantities)
    for (const [id, q] of Object.entries(quantities)) {
      const node = {
        id: `quantity:${id}`,
        rawId: id,
        type: 'quantity',
        label: this.getLocalizedName(q.name, id),
        symbol: q.default_symbol || id,
        unit: q.default_unit || '',
        dimension: q.dimension || '',
        isVector: q.is_vector || false,
        data: q
      };
      this.nodes.set(node.id, node);
      this.adjacency.set(node.id, []);
    }

    // 2. Agregar nodos de Constantes Universales (Constants)
    for (const [id, c] of Object.entries(constants)) {
      const node = {
        id: `constant:${id}`,
        rawId: id,
        type: 'constant',
        label: this.getLocalizedName(c.name, id),
        symbol: c.symbol || id,
        value: c.value,
        unit: c.unit || '',
        data: c
      };
      this.nodes.set(node.id, node);
      this.adjacency.set(node.id, []);
    }

    // 3. Agregar nodos de Hipótesis y Supuestos Físicos (Assumptions)
    for (const [id, a] of Object.entries(assumptions)) {
      const node = {
        id: `assumption:${id}`,
        rawId: id,
        type: 'assumption',
        label: this.getLocalizedName(a.name, id),
        description: this.getLocalizedDescription(a),
        data: a
      };
      this.nodes.set(node.id, node);
      this.adjacency.set(node.id, []);
    }

    // 4. Agregar nodos de Ecuaciones (Equations)
    for (const [id, eq] of Object.entries(equations)) {
      const node = {
        id: `equation:${id}`,
        rawId: id,
        type: 'equation',
        domain: eq.domain || 'Mechanics',
        label: this.getLocalizedName(eq.name, id),
        expression: eq.expression,
        latex: eq.latex || eq.expression,
        description: this.getLocalizedDescription(eq),
        variables: eq.variables || {},
        assumptions: eq.assumptions || [],
        derivesFrom: eq.derives_from || [],
        data: eq
      };
      this.nodes.set(node.id, node);
      this.adjacency.set(node.id, []);
    }

    // 5. Construir Aristas (Edges)
    for (const [id, eq] of Object.entries(equations)) {
      const eqNodeId = `equation:${id}`;

      // 5.1 Aristas de Variables involucradas (Bipartito Ecuación <-> Magnitud / Constante)
      for (const [sym, binding] of Object.entries(eq.variables || {})) {
        const qId = binding.quantity;
        const qNodeId = `quantity:${qId}`;
        const cNodeId = `constant:${qId}`;

        if (this.nodes.has(qNodeId)) {
          this.addEdge(eqNodeId, qNodeId, 'has_variable', sym);
          this.addEdge(qNodeId, eqNodeId, 'used_in', sym);
        } else if (this.nodes.has(cNodeId)) {
          this.addEdge(eqNodeId, cNodeId, 'has_constant', sym);
          this.addEdge(cNodeId, eqNodeId, 'used_in', sym);
        }
      }

      // 5.2 Aristas de Derivación Causal (Ecuación Madre -> Ecuación Derivada)
      for (const pId of (eq.derives_from || [])) {
        const parentNodeId = `equation:${pId}`;
        if (this.nodes.has(parentNodeId)) {
          this.addEdge(parentNodeId, eqNodeId, 'derives_to', null);
          this.addEdge(eqNodeId, parentNodeId, 'derives_from', null);
        }
      }

      // 5.3 Aristas de Hipótesis y Supuestos Físicos (Assumptions)
      for (const aId of (eq.assumptions || [])) {
        const aNodeId = `assumption:${aId}`;
        if (this.nodes.has(aNodeId)) {
          this.addEdge(eqNodeId, aNodeId, 'assumes', null);
          this.addEdge(aNodeId, eqNodeId, 'assumed_by', null);
        }
      }
    }
  }

  addEdge(source, target, relation, symbol) {
    const edge = { source, target, relation, symbol };
    this.edges.push(edge);
    if (!this.adjacency.has(source)) this.adjacency.set(source, []);
    this.adjacency.get(source).push(edge);
  }

  /**
   * Deducción hacia adelante / Forward Chaining:
   * Determina todas las magnitudes calculables a partir de un conjunto de magnitudes conocidas.
   */
  findWhatCanCalculate(knownQuantityIds) {
    const knowns = new Set(knownQuantityIds);
    // Las constantes universales siempre se consideran conocidas
    for (const cId of Object.keys(this.data.constants)) {
      knowns.add(cId);
    }

    const calculable = new Set();
    const resolutionSteps = [];
    let progress = true;

    while (progress) {
      progress = false;
      for (const [eqId, eq] of Object.entries(this.data.equations)) {
        const unknownVars = [];
        const knownsUsed = [];

        for (const [sym, binding] of Object.entries(eq.variables || {})) {
          const qId = binding.quantity;
          if (knowns.has(qId)) {
            knownsUsed.push({ symbol: sym, quantity: qId });
          } else {
            unknownVars.push({ symbol: sym, quantity: qId });
          }
        }

        // Si hay exactamente una incógnita, la ecuación permite despejarla y calcularla
        if (unknownVars.length === 1) {
          const target = unknownVars[0];
          if (!knowns.has(target.quantity)) {
            knowns.add(target.quantity);
            calculable.add(target.quantity);
            resolutionSteps.push({
              equationId: eqId,
              equationName: this.getLocalizedName(eq.name, eqId),
              latex: eq.latex || eq.expression,
              targetSymbol: target.symbol,
              targetQuantity: target.quantity,
              knownsUsed: knownsUsed
            });
            progress = true;
          }
        }
      }
    }

    return {
      calculableQuantities: Array.from(calculable),
      steps: resolutionSteps
    };
  }

  /**
   * Búsqueda de Camino de Derivación Causal (BFS) / Causal Derivation Path Search (BFS)
   */
  findDerivationPath(sourceEqId, targetEqId) {
    const sourceNode = `equation:${sourceEqId}`;
    const targetNode = `equation:${targetEqId}`;

    if (!this.nodes.has(sourceNode) || !this.nodes.has(targetNode)) {
      return [];
    }

    if (sourceNode === targetNode) return [sourceEqId];

    const queue = [[sourceNode]];
    const visited = new Set([sourceNode]);

    while (queue.length > 0) {
      const path = queue.shift();
      const current = path[path.length - 1];

      if (current === targetNode) {
        return path.map(n => n.replace('equation:', ''));
      }

      const neighbors = this.adjacency.get(current) || [];
      for (const edge of neighbors) {
        if (edge.relation === 'derives_to' && !visited.has(edge.target)) {
          visited.add(edge.target);
          queue.push([...path, edge.target]);
        }
      }
    }

    return [];
  }

  /**
   * Resuelve el camino mínimo entre magnitudes conocidas y una incógnita objetivo.
   * Finds the minimal solving chain from known quantities to a target quantity.
   */
  findSolvingPath(knownQuantityIds, targetQuantityId) {
    const { calculableQuantities, steps } = this.findWhatCanCalculate(knownQuantityIds);
    if (!calculableQuantities.includes(targetQuantityId)) {
      return { solved: false, steps: [] };
    }

    // Filtrar los pasos estrictamente necesarios para alcanzar targetQuantityId
    const required = new Set([targetQuantityId]);
    const neededSteps = [];

    for (let i = steps.length - 1; i >= 0; i--) {
      const step = steps[i];
      if (required.has(step.targetQuantity)) {
        neededSteps.unshift(step);
        required.delete(step.targetQuantity);
        for (const k of step.knownsUsed) {
          if (!knownQuantityIds.includes(k.quantity) && !this.data.constants[k.quantity]) {
            required.add(k.quantity);
          }
        }
      }
    }

    return {
      solved: true,
      steps: neededSteps
    };
  }

  /**
   * Filtrar subgrafo por dominio y término de búsqueda / Filter subgraph by domain and search query
   */
  filterGraph(domainFilter = 'all', searchQuery = '') {
    const query = searchQuery.trim().toLowerCase();
    const matchedNodeIds = new Set();

    for (const [id, node] of this.nodes) {
      if (domainFilter !== 'all') {
        if (node.type === 'equation' && node.domain !== domainFilter) continue;
      }

      if (query) {
        const nameObj = (node.data && node.data.name) || {};
        const matchLabel = node.label.toLowerCase().includes(query);
        const matchEs = (nameObj.es || '').toLowerCase().includes(query);
        const matchEn = (nameObj.en || '').toLowerCase().includes(query);
        const matchId = node.rawId.toLowerCase().includes(query);
        const matchSymbol = (node.symbol || '').toLowerCase().includes(query);
        const matchExpr = (node.expression || '').toLowerCase().includes(query);
        if (!matchLabel && !matchEs && !matchEn && !matchId && !matchSymbol && !matchExpr) continue;
      }

      matchedNodeIds.add(id);
    }

    if (query && matchedNodeIds.size > 0 && matchedNodeIds.size < 15) {
      const expansion = new Set(matchedNodeIds);
      for (const id of matchedNodeIds) {
        const neighbors = this.adjacency.get(id) || [];
        for (const e of neighbors) {
          expansion.add(e.target);
        }
      }
      for (const id of expansion) {
        matchedNodeIds.add(id);
      }
    }

    const filteredNodes = [];
    for (const id of matchedNodeIds) {
      filteredNodes.push(this.nodes.get(id));
    }

    const filteredEdges = this.edges.filter(
      e => matchedNodeIds.has(e.source) && matchedNodeIds.has(e.target)
    );

    return {
      nodes: filteredNodes,
      edges: filteredEdges
    };
  }
}

window.PhysicsGraphEngine = PhysicsGraphEngine;
