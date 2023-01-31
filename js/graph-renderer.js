/**
 * EQUATION EXPLORER - Renderizador de Grafo Interactivo en Canvas 2D / 2D Canvas Interactive Graph Renderer
 * Visualización geométrica sobria adaptable a tema Claro (#ffffff) y Oscuro (#000000) / Clean light & dark graph view.
 * Dedicado al dominio público / Dedicated to the public domain (CC0 1.0 Universal).
 */

class PhysicsGraphRenderer {
  constructor(canvas, graphEngine, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.engine = graphEngine;
    this.options = Object.assign({
      onNodeSelect: null,
      onNodeHover: null
    }, options);
    this.lang = (graphEngine && graphEngine.lang) || 'es';

    // Cámara
    this.panX = 0;
    this.panY = 0;
    this.zoom = 1.0;
    this.minZoom = 0.25;
    this.maxZoom = 4.0;

    // Interacción
    this.isDragging = false;
    this.didMove = false;
    this.draggedNode = null;
    this.hoveredNode = null;
    this.selectedNode = null;
    this.lastMouseX = 0;
    this.lastMouseY = 0;
    this.downX = 0;
    this.downY = 0;

    // Resaltado de caminos
    this.highlightedNodeIds = new Set();
    this.highlightedEdgeKeys = new Set();

    // Simulación
    this.simNodes = [];
    this.simEdges = [];
    this.isRunning = true;
    this.alpha = 1.0;
    this.alphaDecay = 0.99;
    this.alphaMin = 0.002;

    this.palette = this.readThemePalette();

    this.resize();
    this.initGraphData();
    this.setupEvents();
    this.centerGraph();
    this.animate();
  }

  readThemePalette() {
    const cs = getComputedStyle(document.documentElement);
    const g = (name, fallback) => (cs.getPropertyValue(name) || '').trim() || fallback;
    return {
      bg: g('--canvas-bg', '#ffffff'),
      grid: g('--canvas-grid', '#eeeeee'),
      axis: g('--canvas-axis', '#d0d0d0'),
      edge: g('--canvas-edge', '#c8c8c8'),
      edgeDerivation: g('--canvas-edge-derivation', '#444444'),
      edgeActive: g('--canvas-edge-active', '#000000'),
      edgeHighlight: g('--canvas-edge-highlight', '#004499'),
      text: g('--canvas-text', '#000000'),
      textMuted: g('--canvas-text-muted', '#4a4a4a'),
      tooltipBg: g('--canvas-tooltip-bg', '#ffffff'),
      tooltipBorder: g('--canvas-tooltip-border', '#000000'),
      nodeInner: g('--node-inner-text', '#ffffff'),
      mech: g('--node-mech', '#1a4d8f'),
      thermo: g('--node-thermo', '#9b1c1c'),
      em: g('--node-em', '#14532d'),
      rel: g('--node-rel', '#5b21b6'),
      qtyFill: g('--node-qty-fill', '#ffffff'),
      qtyStroke: g('--node-qty-stroke', '#000000'),
      constFill: g('--node-const', '#000000'),
      assumpStroke: g('--node-assump', '#666666'),
      fontSerif: g('--font-serif', 'Georgia, "Times New Roman", serif'),
      fontMono: g('--font-mono', 'Consolas, "Courier New", monospace')
    };
  }

  refreshTheme() {
    this.palette = this.readThemePalette();
    this.render();
  }

  setLanguage(lang) {
    this.lang = lang === 'en' ? 'en' : 'es';
    for (const simNode of this.simNodes) {
      const engineNode = this.engine.nodes.get(simNode.id);
      if (engineNode) {
        simNode.label = engineNode.label;
      }
    }
    this.render();
  }

  initGraphData(domainFilter = 'all', searchQuery = '') {
    const { nodes, edges } = this.engine.filterGraph(domainFilter, searchQuery);

    const domainSector = {
      Mechanics: 0,
      Thermodynamics: Math.PI * 0.5,
      Electromagnetism: Math.PI,
      Relativity: Math.PI * 1.5
    };

    const nodeMap = new Map();
    this.simNodes = nodes.map((n, i) => {
      // Distribución determinista por dominio y tipo
      const frac = (i % 37) / 37;
      let angle = (i / Math.max(1, nodes.length)) * Math.PI * 2;
      let radius = 260 + (i % 7) * 28;

      if (n.type === 'equation') {
        const baseAngle = domainSector[n.domain] ?? 0;
        angle = baseAngle + (frac - 0.5) * 1.35;
        radius = 220 + (i % 9) * 32;
      } else if (n.type === 'quantity') {
        radius = 120 + (i % 5) * 26;
      } else if (n.type === 'constant') {
        radius = 75 + (i % 4) * 18;
      } else {
        radius = 340 + (i % 4) * 20;
      }

      const simNode = {
        id: n.id,
        rawId: n.rawId,
        type: n.type,
        domain: n.domain || 'Mechanics',
        label: n.label,
        symbol: n.symbol || '',
        data: n.data,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        vx: 0,
        vy: 0,
        radius: n.type === 'equation' ? 14 : (n.type === 'quantity' ? 13 : (n.type === 'constant' ? 11 : 9)),
        pinned: false
      };
      nodeMap.set(n.id, simNode);
      return simNode;
    });

    this.simEdges = [];
    for (const e of edges) {
      const source = nodeMap.get(e.source);
      const target = nodeMap.get(e.target);
      if (source && target) {
        this.simEdges.push({
          source,
          target,
          relation: e.relation,
          symbol: e.symbol,
          key: `${e.source}->${e.target}`
        });
      }
    }

    // Pre-calentar la simulación para que arranque estable y legible
    this.alpha = 1.0;
    const prevRun = this.isRunning;
    this.isRunning = true;
    for (let step = 0; step < 55; step++) {
      this.updatePhysics();
    }
    this.isRunning = prevRun;
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.width = Math.max(300, rect.width || this.canvas.parentElement?.clientWidth || 800);
    this.height = Math.max(300, rect.height || this.canvas.parentElement?.clientHeight || 560);

    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setupEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.render();
    });

    this.canvas.addEventListener('mousedown', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      this.lastMouseX = mx;
      this.lastMouseY = my;
      this.downX = mx;
      this.downY = my;
      this.didMove = false;

      const worldPos = this.screenToWorld(mx, my);
      const clickedNode = this.findNodeAt(worldPos.x, worldPos.y);

      if (clickedNode) {
        this.draggedNode = clickedNode;
        clickedNode.pinned = true;
        this.alpha = Math.max(this.alpha, 0.35);
      } else {
        this.isDragging = true;
        this.canvas.style.cursor = 'grabbing';
      }
    });

    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const dx = mx - this.lastMouseX;
      const dy = my - this.lastMouseY;
      this.lastMouseX = mx;
      this.lastMouseY = my;

      if (Math.hypot(mx - this.downX, my - this.downY) > 4) {
        this.didMove = true;
      }

      const worldPos = this.screenToWorld(mx, my);

      if (this.draggedNode) {
        this.draggedNode.x = worldPos.x;
        this.draggedNode.y = worldPos.y;
        this.alpha = Math.max(this.alpha, 0.2);
      } else if (this.isDragging) {
        this.panX += dx;
        this.panY += dy;
      } else {
        const prevHover = this.hoveredNode;
        this.hoveredNode = this.findNodeAt(worldPos.x, worldPos.y);
        this.canvas.style.cursor = this.hoveredNode ? 'pointer' : 'grab';

        if (this.hoveredNode !== prevHover && this.options.onNodeHover) {
          this.options.onNodeHover(this.hoveredNode);
        }
      }
    });

    window.addEventListener('mouseup', () => {
      if (this.draggedNode) {
        this.draggedNode.pinned = false;
        this.draggedNode = null;
      }
      if (this.isDragging) {
        this.isDragging = false;
        this.canvas.style.cursor = this.hoveredNode ? 'pointer' : 'grab';
      }
    });

    this.canvas.addEventListener('click', (e) => {
      if (this.didMove) return;
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const worldPos = this.screenToWorld(mx, my);
      const clickedNode = this.findNodeAt(worldPos.x, worldPos.y);

      this.selectedNode = clickedNode;
      if (this.options.onNodeSelect) {
        this.options.onNodeSelect(clickedNode);
      }
    });

    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
      const newZoom = Math.min(this.maxZoom, Math.max(this.minZoom, this.zoom * zoomFactor));

      this.panX = mx - (mx - this.panX) * (newZoom / this.zoom);
      this.panY = my - (my - this.panY) * (newZoom / this.zoom);
      this.zoom = newZoom;
    }, { passive: false });
  }

  screenToWorld(sx, sy) {
    return {
      x: (sx - this.panX) / this.zoom,
      y: (sy - this.panY) / this.zoom
    };
  }

  worldToScreen(wx, wy) {
    return {
      x: wx * this.zoom + this.panX,
      y: wy * this.zoom + this.panY
    };
  }

  findNodeAt(wx, wy) {
    for (let i = this.simNodes.length - 1; i >= 0; i--) {
      const n = this.simNodes[i];
      const dist = Math.hypot(n.x - wx, n.y - wy);
      if (dist <= n.radius + 5) {
        return n;
      }
    }
    return null;
  }

  centerGraph() {
    if (this.simNodes.length === 0) {
      this.panX = this.width / 2;
      this.panY = this.height / 2;
      this.zoom = 1.0;
      return;
    }

    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;

    for (const n of this.simNodes) {
      if (n.x < minX) minX = n.x;
      if (n.x > maxX) maxX = n.x;
      if (n.y < minY) minY = n.y;
      if (n.y > maxY) maxY = n.y;
    }

    const graphWidth = maxX - minX + 140;
    const graphHeight = maxY - minY + 140;
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;

    const scaleX = (this.width * 0.88) / Math.max(120, graphWidth);
    const scaleY = (this.height * 0.88) / Math.max(120, graphHeight);
    this.zoom = Math.min(1.5, Math.max(0.35, Math.min(scaleX, scaleY)));

    this.panX = this.width / 2 - midX * this.zoom;
    this.panY = this.height / 2 - midY * this.zoom;
  }

  focusNodes(nodeIds) {
    const targets = this.simNodes.filter(n => nodeIds.includes(n.id));
    if (targets.length === 0) return;

    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;
    for (const n of targets) {
      if (n.x < minX) minX = n.x;
      if (n.x > maxX) maxX = n.x;
      if (n.y < minY) minY = n.y;
      if (n.y > maxY) maxY = n.y;
    }

    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    const w = Math.max(180, maxX - minX + 140);
    const h = Math.max(180, maxY - minY + 140);
    this.zoom = Math.min(1.6, Math.max(0.55, Math.min((this.width * 0.72) / w, (this.height * 0.72) / h)));
    this.panX = this.width / 2 - midX * this.zoom;
    this.panY = this.height / 2 - midY * this.zoom;
  }

  setHighlightPath(nodeIds = [], edgeKeys = []) {
    this.highlightedNodeIds = new Set(nodeIds);
    this.highlightedEdgeKeys = new Set(edgeKeys);
    if (nodeIds.length > 0) {
      this.focusNodes(nodeIds);
    }
  }

  clearHighlight() {
    this.highlightedNodeIds.clear();
    this.highlightedEdgeKeys.clear();
  }

  updatePhysics() {
    if (!this.isRunning || this.alpha < this.alphaMin) return;

    const kRepel = 1150 * this.alpha;
    const kSpring = 0.042;
    const baseLength = 92;
    const kGravity = 0.018 * this.alpha;
    const damping = 0.85;

    const n = this.simNodes.length;

    for (let i = 0; i < n; i++) {
      const n1 = this.simNodes[i];
      for (let j = i + 1; j < n; j++) {
        const n2 = this.simNodes[j];
        const dx = n2.x - n1.x;
        const dy = n2.y - n1.y;
        const distSq = dx * dx + dy * dy + 110;
        const dist = Math.sqrt(distSq);

        const force = kRepel / distSq;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;

        if (!n1.pinned) { n1.vx -= fx; n1.vy -= fy; }
        if (!n2.pinned) { n2.vx += fx; n2.vy += fy; }
      }
    }

    for (const e of this.simEdges) {
      const u = e.source;
      const v = e.target;
      const dx = v.x - u.x;
      const dy = v.y - u.y;
      const dist = Math.hypot(dx, dy) || 1;

      let targetLen = baseLength;
      if (e.relation === 'derives_to' || e.relation === 'derives_from') targetLen = 128;
      if (e.relation === 'has_constant') targetLen = 68;

      const delta = dist - targetLen;
      const force = delta * kSpring;
      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;

      if (!u.pinned) { u.vx += fx; u.vy += fy; }
      if (!v.pinned) { v.vx -= fx; v.vy -= fy; }
    }

    for (const node of this.simNodes) {
      if (!node.pinned) {
        node.vx -= node.x * kGravity;
        node.vy -= node.y * kGravity;

        node.vx *= damping;
        node.vy *= damping;

        node.x += node.vx;
        node.y += node.vy;
      }
    }

    this.alpha *= this.alphaDecay;
  }

  animate() {
    this.updatePhysics();
    this.render();
    requestAnimationFrame(() => this.animate());
  }

  render() {
    const ctx = this.ctx;
    const p = this.palette;

    ctx.save();
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, this.width, this.height);

    this.renderGrid(ctx, p);

    ctx.translate(this.panX, this.panY);
    ctx.scale(this.zoom, this.zoom);

    this.renderEdges(ctx, p);
    this.renderNodes(ctx, p);

    ctx.restore();

    this.renderHUD(ctx, p);
  }

  renderGrid(ctx, p) {
    const step = 48 * this.zoom;
    if (step < 14) return;
    const startX = (this.panX % step) - step;
    const startY = (this.panY % step) - step;

    ctx.strokeStyle = p.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = startX; x < this.width + step; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
    }
    for (let y = startY; y < this.height + step; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
    }
    ctx.stroke();

    const origin = this.worldToScreen(0, 0);
    ctx.strokeStyle = p.axis;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(origin.x, 0);
    ctx.lineTo(origin.x, this.height);
    ctx.moveTo(0, origin.y);
    ctx.lineTo(this.width, origin.y);
    ctx.stroke();
  }

  renderEdges(ctx, p) {
    const hasHighlight = this.highlightedNodeIds.size > 0;

    for (const e of this.simEdges) {
      // Evitar dibujar doble arista en el par bipartito (has_variable + used_in)
      if (e.relation === 'used_in' || e.relation === 'derives_from' || e.relation === 'assumed_by') {
        continue;
      }

      const u = e.source;
      const v = e.target;
      const isHighlighted =
        this.highlightedEdgeKeys.has(e.key) ||
        (this.highlightedNodeIds.has(u.id) && this.highlightedNodeIds.has(v.id));

      const isDerivation = e.relation === 'derives_to';
      const isConnectedToSelected =
        (this.selectedNode && (u.id === this.selectedNode.id || v.id === this.selectedNode.id)) ||
        (this.hoveredNode && (u.id === this.hoveredNode.id || v.id === this.hoveredNode.id));

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(u.x, u.y);

      if (isHighlighted) {
        ctx.strokeStyle = p.edgeHighlight;
        ctx.lineWidth = 2.6;
        ctx.lineTo(v.x, v.y);
        ctx.stroke();
        if (isDerivation) {
          this.drawArrow(ctx, u.x, u.y, v.x, v.y, v.radius + 2, p.edgeHighlight, 10);
        }
      } else if (isConnectedToSelected) {
        ctx.strokeStyle = p.edgeActive;
        ctx.lineWidth = 1.6;
        ctx.lineTo(v.x, v.y);
        ctx.stroke();
        if (isDerivation) {
          this.drawArrow(ctx, u.x, u.y, v.x, v.y, v.radius + 2, p.edgeActive, 8);
        }
      } else {
        ctx.globalAlpha = hasHighlight ? 0.25 : 1.0;
        if (isDerivation) {
          ctx.strokeStyle = p.edgeDerivation;
          ctx.lineWidth = 1.2;
          ctx.setLineDash([4, 3]);
          ctx.lineTo(v.x, v.y);
          ctx.stroke();
          ctx.setLineDash([]);
          this.drawArrow(ctx, u.x, u.y, v.x, v.y, v.radius + 2, p.edgeDerivation, 7);
        } else {
          ctx.strokeStyle = p.edge;
          ctx.lineWidth = 0.9;
          ctx.lineTo(v.x, v.y);
          ctx.stroke();
        }
      }

      ctx.restore();
    }
  }

  drawArrow(ctx, fromX, fromY, toX, toY, targetRadius, color, size = 8) {
    const angle = Math.atan2(toY - fromY, toX - fromX);
    const endX = toX - Math.cos(angle) * targetRadius;
    const endY = toY - Math.sin(angle) * targetRadius;

    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(endX, endY);
    ctx.lineTo(endX - size * Math.cos(angle - Math.PI / 6), endY - size * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(endX - size * Math.cos(angle + Math.PI / 6), endY - size * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  formatNodeSymbol(sym) {
    const map = {
      gamma: 'γ',
      epsilon_0: 'ε₀',
      mu_0: 'μ₀',
      k_B: 'kB',
      Delta_U: 'ΔU'
    };
    return map[sym] || sym;
  }

  renderNodes(ctx, p) {
    const domainColors = {
      Mechanics: p.mech,
      Thermodynamics: p.thermo,
      Electromagnetism: p.em,
      Relativity: p.rel
    };
    const hasHighlight = this.highlightedNodeIds.size > 0;

    for (const node of this.simNodes) {
      const isSelected = this.selectedNode && this.selectedNode.id === node.id;
      const isHovered = this.hoveredNode && this.hoveredNode.id === node.id;
      const isHighlighted = this.highlightedNodeIds.has(node.id);

      ctx.save();
      ctx.translate(node.x, node.y);

      if (hasHighlight && !isHighlighted && !isSelected && !isHovered) {
        ctx.globalAlpha = 0.28;
      }

      // Anillo nítido para nodo seleccionado o resaltado (sin glow ni pulso)
      if (isSelected || isHighlighted) {
        ctx.beginPath();
        ctx.arc(0, 0, node.radius + 5, 0, Math.PI * 2);
        ctx.strokeStyle = isHighlighted ? p.edgeHighlight : p.text;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      let fill = p.qtyFill;
      let stroke = p.qtyStroke;
      let innerColor = p.text;
      let textInside = '';

      if (node.type === 'equation') {
        fill = isHighlighted ? p.edgeHighlight : (domainColors[node.domain] || p.mech);
        stroke = p.text;
        innerColor = p.nodeInner;
        textInside = 'eq';
      } else if (node.type === 'quantity') {
        fill = isHighlighted ? p.edgeHighlight : p.qtyFill;
        stroke = isHighlighted ? p.edgeHighlight : p.qtyStroke;
        innerColor = isHighlighted ? p.nodeInner : p.text;
        textInside = this.formatNodeSymbol(node.symbol);
      } else if (node.type === 'constant') {
        fill = isHighlighted ? p.edgeHighlight : p.constFill;
        stroke = p.text;
        innerColor = p.nodeInner;
        textInside = this.formatNodeSymbol(node.symbol);
      } else {
        fill = p.bg;
        stroke = p.assumpStroke;
        innerColor = p.textMuted;
        textInside = 'h';
      }

      // Forma geométrica diferenciada por tipo de nodo
      ctx.beginPath();
      if (node.type === 'constant') {
        const r = node.radius + 2;
        ctx.moveTo(0, -r);
        ctx.lineTo(r, 0);
        ctx.lineTo(0, r);
        ctx.lineTo(-r, 0);
        ctx.closePath();
      } else if (node.type === 'quantity') {
        const s = node.radius * 1.85;
        ctx.rect(-s / 2, -s / 2, s, s);
      } else {
        ctx.arc(0, 0, node.radius, 0, Math.PI * 2);
      }

      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = (isSelected || isHovered) ? 2 : 1.25;
      ctx.strokeStyle = stroke;
      ctx.stroke();

      // Símbolo interior
      ctx.fillStyle = innerColor;
      const fontSize = textInside.length > 2 ? Math.max(8, node.radius * 0.65) : Math.max(9, node.radius * 0.78);
      ctx.font = `600 ${fontSize}px ${p.fontMono}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(textInside, 0, 0.5);

      // Etiqueta debajo del nodo (evita superposición masiva en clusters densos)
      const isSyntheticCluster = node.type === 'equation' && /^(em_eq_|thermo_eq_|relativity_eq_)/.test(node.rawId);
      const showLabel = hasHighlight
        ? (isHovered || isSelected || isHighlighted)
        : (isHovered || isSelected || (this.zoom > 1.05 && !isSyntheticCluster) || this.zoom > 2.2);

      if (showLabel) {
        ctx.font = `${(isHovered || isSelected || isHighlighted) ? '700' : '400'} 11px ${p.fontSerif}`;
        ctx.fillStyle = p.text;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        const shortLabel = node.label.length > 34 ? node.label.slice(0, 32) + '…' : node.label;
        ctx.fillText(shortLabel, 0, node.radius + 5);
      }

      ctx.restore();
    }
  }

  renderHUD(ctx, p) {
    if (!this.hoveredNode || this.draggedNode) return;

    ctx.save();
    const screenPos = this.worldToScreen(this.hoveredNode.x, this.hoveredNode.y);
    const pad = 10;
    const tooltipW = 264;
    const tooltipH = 66;
    let tx = screenPos.x + 18;
    let ty = screenPos.y - tooltipH / 2;

    if (tx + tooltipW > this.width - 8) tx = screenPos.x - tooltipW - 18;
    if (tx < 8) tx = 8;
    if (ty < 8) ty = 8;
    if (ty + tooltipH > this.height - 8) ty = this.height - tooltipH - 8;

    ctx.fillStyle = p.tooltipBg;
    ctx.strokeStyle = p.tooltipBorder;
    ctx.lineWidth = 1;
    ctx.fillRect(tx, ty, tooltipW, tooltipH);
    ctx.strokeRect(tx, ty, tooltipW, tooltipH);

    ctx.fillStyle = p.text;
    ctx.font = `700 12px ${p.fontSerif}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    const title = this.hoveredNode.label.length > 36
      ? this.hoveredNode.label.slice(0, 34) + '…'
      : this.hoveredNode.label;
    ctx.fillText(title, tx + pad, ty + 9);

    ctx.fillStyle = p.textMuted;
    ctx.font = `11px ${p.fontMono}`;
    const isEn = this.lang === 'en';
    const domainLabels = isEn
      ? { Mechanics: 'Mechanics', Thermodynamics: 'Thermodynamics', Electromagnetism: 'Electromagnetism', Relativity: 'Relativity' }
      : { Mechanics: 'Mecánica', Thermodynamics: 'Termodinámica', Electromagnetism: 'Electromagnetismo', Relativity: 'Relatividad' };

    let infoText = '';
    if (this.hoveredNode.type === 'equation') {
      infoText = `${this.hoveredNode.rawId} · ${domainLabels[this.hoveredNode.domain] || this.hoveredNode.domain}`;
    } else if (this.hoveredNode.type === 'quantity') {
      const symLbl = isEn ? 'Symbol' : 'Símbolo';
      const dimless = isEn ? 'dimless' : 'adim.';
      infoText = `${symLbl}: ${this.formatNodeSymbol(this.hoveredNode.symbol)} · SI: ${this.hoveredNode.data.default_unit || dimless}`;
    } else if (this.hoveredNode.type === 'constant') {
      infoText = `${this.hoveredNode.data.value} ${this.hoveredNode.data.unit}`;
    } else {
      infoText = isEn ? 'Validity assumption' : 'Hipótesis de validez';
    }
    const shortInfo = infoText.length > 36 ? infoText.slice(0, 34) + '…' : infoText;
    ctx.fillText(shortInfo, tx + pad, ty + 29);

    ctx.font = `11px ${p.fontSerif}`;
    ctx.fillText(isEn ? 'Click to inspect' : 'Clic para inspeccionar', tx + pad, ty + 46);

    ctx.restore();
  }
}

window.PhysicsGraphRenderer = PhysicsGraphRenderer;
