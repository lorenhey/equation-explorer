/**
 * EQUATION EXPLORER - Renderizador de Grafo Interactivo por Fuerzas
 * Canvas HTML5 de alto rendimiento, simulación física Verlet/Euler y visualización científica.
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

    // Estado de la cámara y vista
    this.panX = 0;
    this.panY = 0;
    this.zoom = 1.0;
    this.minZoom = 0.2;
    this.maxZoom = 4.0;

    // Estado de interacción de ratón
    this.isDragging = false;
    this.draggedNode = null;
    this.hoveredNode = null;
    this.selectedNode = null;
    this.lastMouseX = 0;
    this.lastMouseY = 0;

    // Resaltado de camino (Solving Path / Derivation Path)
    this.highlightedNodeIds = new Set();
    this.highlightedEdgeKeys = new Set();
    this.pulseTime = 0;

    // Simulación física
    this.simNodes = [];
    this.simEdges = [];
    this.isRunning = true;
    this.alpha = 1.0; // Temperatura/energía de simulación
    this.alphaDecay = 0.992;
    this.alphaMin = 0.002;

    this.initGraphData();
    this.setupEvents();
    this.resize();
    this.centerGraph();
    this.animate();
  }

  initGraphData(domainFilter = 'all', searchQuery = '') {
    const { nodes, edges } = this.engine.filterGraph(domainFilter, searchQuery);

    // Mapeo de nodos para simulación
    const nodeMap = new Map();
    this.simNodes = nodes.map((n, i) => {
      // Posición inicial radial dispersa por tipo y dominio
      const angle = (i / Math.max(1, nodes.length)) * Math.PI * 2;
      let radius = 280 + Math.random() * 200;
      if (n.type === 'quantity') radius = 180 + Math.random() * 80;
      if (n.type === 'constant') radius = 100 + Math.random() * 60;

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
        radius: n.type === 'equation' ? 16 : (n.type === 'quantity' ? 14 : 10),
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

    this.alpha = 1.0; // Despertar simulación
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.width = rect.width;
    this.height = rect.height;

    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.resetTransform();
    this.ctx.scale(dpr, dpr);
  }

  setupEvents() {
    window.addEventListener('resize', () => {
      this.resize();
    });

    // Mousedown
    this.canvas.addEventListener('mousedown', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      this.lastMouseX = mx;
      this.lastMouseY = my;

      const worldPos = this.screenToWorld(mx, my);
      const clickedNode = this.findNodeAt(worldPos.x, worldPos.y);

      if (clickedNode) {
        this.draggedNode = clickedNode;
        clickedNode.pinned = true;
        this.alpha = 0.5; // Reactivar movimiento
      } else {
        this.isDragging = true;
      }
    });

    // Mousemove
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const dx = mx - this.lastMouseX;
      const dy = my - this.lastMouseY;
      this.lastMouseX = mx;
      this.lastMouseY = my;

      const worldPos = this.screenToWorld(mx, my);

      if (this.draggedNode) {
        this.draggedNode.x = worldPos.x;
        this.draggedNode.y = worldPos.y;
        this.alpha = 0.3;
      } else if (this.isDragging) {
        this.panX += dx;
        this.panY += dy;
      } else {
        // Detección de hover
        const prevHover = this.hoveredNode;
        this.hoveredNode = this.findNodeAt(worldPos.x, worldPos.y);
        this.canvas.style.cursor = this.hoveredNode ? 'pointer' : (this.isDragging ? 'grabbing' : 'default');

        if (this.hoveredNode !== prevHover && this.options.onNodeHover) {
          this.options.onNodeHover(this.hoveredNode);
        }
      }
    });

    // Mouseup
    window.addEventListener('mouseup', () => {
      if (this.draggedNode) {
        this.draggedNode.pinned = false;
        this.draggedNode = null;
      }
      this.isDragging = false;
    });

    // Click selección
    this.canvas.addEventListener('click', (e) => {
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

    // Wheel zoom
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
      const newZoom = Math.min(this.maxZoom, Math.max(this.minZoom, this.zoom * zoomFactor));

      // Zoom centrado en el puntero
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
      if (dist <= n.radius + 6) {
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

    const graphWidth = maxX - minX + 160;
    const graphHeight = maxY - minY + 160;
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;

    const scaleX = (this.width * 0.85) / Math.max(100, graphWidth);
    const scaleY = (this.height * 0.85) / Math.max(100, graphHeight);
    this.zoom = Math.min(1.4, Math.max(0.4, Math.min(scaleX, scaleY)));

    this.panX = this.width / 2 - midX * this.zoom;
    this.panY = this.height / 2 - midY * this.zoom;
  }

  setHighlightPath(nodeIds = [], edgeKeys = []) {
    this.highlightedNodeIds = new Set(nodeIds);
    this.highlightedEdgeKeys = new Set(edgeKeys);
    this.alpha = 0.4; // Reactivar movimiento leve para llamar atención
  }

  clearHighlight() {
    this.highlightedNodeIds.clear();
    this.highlightedEdgeKeys.clear();
  }

  updatePhysics() {
    if (!this.isRunning || this.alpha < this.alphaMin) return;

    const kRepel = 1200 * this.alpha;
    const kSpring = 0.045;
    const baseLength = 90;
    const kGravity = 0.02 * this.alpha;
    const damping = 0.86;

    const n = this.simNodes.length;

    // 1. Repulsión electrostática mutua O(N^2) o cuadriculada
    for (let i = 0; i < n; i++) {
      const n1 = this.simNodes[i];
      for (let j = i + 1; j < n; j++) {
        const n2 = this.simNodes[j];
        const dx = n2.x - n1.x;
        const dy = n2.y - n1.y;
        const distSq = dx * dx + dy * dy + 100;
        const dist = Math.sqrt(distSq);

        const force = kRepel / distSq;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;

        if (!n1.pinned) { n1.vx -= fx; n1.vy -= fy; }
        if (!n2.pinned) { n2.vx += fx; n2.vy += fy; }
      }
    }

    // 2. Atracción elástica por resortes (Hooke) a lo largo de las aristas
    for (const e of this.simEdges) {
      const u = e.source;
      const v = e.target;
      const dx = v.x - u.x;
      const dy = v.y - u.y;
      const dist = Math.hypot(dx, dy) || 1;

      // Distancia de reposo adaptada al tipo de relación
      let targetLen = baseLength;
      if (e.relation === 'derives_to' || e.relation === 'derives_from') targetLen = 130;
      if (e.relation === 'has_constant') targetLen = 65;

      const delta = dist - targetLen;
      const force = delta * kSpring;
      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;

      if (!u.pinned) { u.vx += fx; u.vy += fy; }
      if (!v.pinned) { v.vx -= fx; v.vy -= fy; }
    }

    // 3. Gravedad central hacia el origen (0,0) y amortiguamiento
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
    this.pulseTime += 0.05;
    this.updatePhysics();
    this.render();
    requestAnimationFrame(() => this.animate());
  }

  render() {
    const ctx = this.ctx;
    ctx.save();
    ctx.clearRect(0, 0, this.width, this.height);

    // Fondo científico: rejilla isométrica / cartesiana suave
    this.renderGrid(ctx);

    // Transformación de cámara (Pan & Zoom)
    ctx.translate(this.panX, this.panY);
    ctx.scale(this.zoom, this.zoom);

    // Renderizado de Aristas
    this.renderEdges(ctx);

    // Renderizado de Nodos
    this.renderNodes(ctx);

    ctx.restore();

    // Renderizado de Mini-HUD / Indicador de estado
    this.renderHUD(ctx);
  }

  renderGrid(ctx) {
    const step = 40 * this.zoom;
    const startX = (this.panX % step) - step;
    const startY = (this.panY % step) - step;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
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

    // Ejes ortogonales centrales
    const origin = this.worldToScreen(0, 0);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(origin.x, 0);
    ctx.lineTo(origin.x, this.height);
    ctx.moveTo(0, origin.y);
    ctx.lineTo(this.width, origin.y);
    ctx.stroke();
  }

  renderEdges(ctx) {
    for (const e of this.simEdges) {
      const u = e.source;
      const v = e.target;
      const isHighlighted = this.highlightedEdgeKeys.has(e.key) ||
                            (this.highlightedNodeIds.has(u.id) && this.highlightedNodeIds.has(v.id));

      const isDerivation = e.relation === 'derives_to';
      const isConnectedToSelected = (this.selectedNode && (u.id === this.selectedNode.id || v.id === this.selectedNode.id)) ||
                                   (this.hoveredNode && (u.id === this.hoveredNode.id || v.id === this.hoveredNode.id));

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(u.x, u.y);

      if (isHighlighted) {
        // Arista resaltada con pulso neón
        const pulse = 0.7 + Math.sin(this.pulseTime * 4) * 0.3;
        ctx.strokeStyle = `rgba(56, 189, 248, ${pulse})`;
        ctx.lineWidth = 3.5;
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 10;
        ctx.lineTo(v.x, v.y);
        ctx.stroke();

        // Flecha de derivación resaltada
        if (isDerivation) {
          this.drawArrow(ctx, u.x, u.y, v.x, v.y, v.radius + 2, '#38bdf8', 12);
        }
      } else if (isConnectedToSelected) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.lineWidth = 2.0;
        ctx.lineTo(v.x, v.y);
        ctx.stroke();

        if (isDerivation) {
          this.drawArrow(ctx, u.x, u.y, v.x, v.y, v.radius + 2, '#ffffff', 8);
        }
      } else {
        if (isDerivation) {
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)'; // Dorado sutil
          ctx.lineWidth = 1.6;
          ctx.setLineDash([4, 4]);
          ctx.lineTo(v.x, v.y);
          ctx.stroke();
          ctx.setLineDash([]);
          this.drawArrow(ctx, u.x, u.y, v.x, v.y, v.radius + 2, 'rgba(245, 158, 11, 0.5)', 7);
        } else {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
          ctx.lineWidth = 1.0;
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

  renderNodes(ctx) {
    const domainColors = {
      'Mechanics': '#f59e0b',
      'Thermodynamics': '#ef4444',
      'Electromagnetism': '#06b6d4',
      'Relativity': '#a855f7'
    };

    for (const node of this.simNodes) {
      const isSelected = this.selectedNode && this.selectedNode.id === node.id;
      const isHovered = this.hoveredNode && this.hoveredNode.id === node.id;
      const isHighlighted = this.highlightedNodeIds.has(node.id);

      ctx.save();
      ctx.translate(node.x, node.y);

      // Color base del nodo
      let color = '#94a3b8';
      if (node.type === 'equation') {
        color = domainColors[node.domain] || '#f59e0b';
      } else if (node.type === 'quantity') {
        color = '#10b981'; // Esmeralda / Magnitud física
      } else if (node.type === 'constant') {
        color = '#eab308'; // Ámbar / Constante universal
      } else if (node.type === 'assumption') {
        color = '#64748b'; // Pizarra
      }

      // Resplandor exterior (Aura)
      if (isHighlighted || isSelected) {
        const glowRadius = node.radius + 8 + Math.sin(this.pulseTime * 5) * 3;
        ctx.beginPath();
        ctx.arc(0, 0, glowRadius, 0, Math.PI * 2);
        ctx.fillStyle = isHighlighted ? 'rgba(56, 189, 248, 0.35)' : 'rgba(255, 255, 255, 0.3)';
        ctx.fill();
      }

      // Cuerpo del nodo
      ctx.beginPath();
      if (node.type === 'constant') {
        // Diamante para constantes
        ctx.moveTo(0, -node.radius - 2);
        ctx.lineTo(node.radius + 2, 0);
        ctx.lineTo(0, node.radius + 2);
        ctx.lineTo(-node.radius - 2, 0);
        ctx.closePath();
      } else {
        ctx.arc(0, 0, node.radius, 0, Math.PI * 2);
      }

      ctx.fillStyle = isHighlighted ? '#38bdf8' : (isSelected ? '#ffffff' : color);
      ctx.shadowColor = color;
      ctx.shadowBlur = (isHovered || isSelected || isHighlighted) ? 14 : 4;
      ctx.fill();

      // Borde del nodo
      ctx.lineWidth = isSelected ? 3 : 1.5;
      ctx.strokeStyle = isSelected ? '#ffffff' : 'rgba(0,0,0,0.4)';
      ctx.stroke();

      // Símbolo o etiqueta dentro del nodo
      let textInside = '';
      if (node.type === 'quantity' || node.type === 'constant') {
        textInside = node.symbol;
      } else if (node.type === 'equation') {
        textInside = 'eq';
      } else {
        textInside = 'hyp';
      }

      ctx.fillStyle = (isHighlighted || isSelected) ? '#0f172a' : '#ffffff';
      ctx.font = `600 ${node.radius * 0.85}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(textInside, 0, 0);

      // Etiqueta de texto debajo del nodo (visible con zoom adecuado o en hover/selected)
      if (this.zoom > 0.8 || isHovered || isSelected || isHighlighted) {
        ctx.font = '500 11px Inter, sans-serif';
        ctx.fillStyle = isHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.85)';
        ctx.shadowBlur = 0;
        ctx.textAlign = 'center';
        ctx.fillText(node.label, 0, node.radius + 14);
      }

      ctx.restore();
    }
  }

  renderHUD(ctx) {
    ctx.save();
    // Tarjeta flotante de nodo hovered si existe
    if (this.hoveredNode && !this.draggedNode) {
      const screenPos = this.worldToScreen(this.hoveredNode.x, this.hoveredNode.y);
      const padding = 12;
      const tooltipW = 240;
      const tooltipH = 75;
      let tx = screenPos.x + 20;
      let ty = screenPos.y - tooltipH / 2;

      if (tx + tooltipW > this.width) tx = screenPos.x - tooltipW - 20;
      if (ty < 10) ty = 10;
      if (ty + tooltipH > this.height) ty = this.height - tooltipH - 10;

      // Fondo blur/glass
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(tx, ty, tooltipW, tooltipH, 8);
      ctx.fill();
      ctx.stroke();

      // Textos
      ctx.fillStyle = '#38bdf8';
      ctx.font = '600 12px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(this.hoveredNode.label, tx + padding, ty + 20);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '11px "JetBrains Mono", monospace';
      let infoText = '';
      if (this.hoveredNode.type === 'equation') {
        infoText = `Dominio: ${this.hoveredNode.domain}`;
      } else if (this.hoveredNode.type === 'quantity') {
        infoText = `Símbolo: [${this.hoveredNode.symbol}] | Unidad: ${this.hoveredNode.data.default_unit || 'adim.'}`;
      } else if (this.hoveredNode.type === 'constant') {
        infoText = `Valor: ${this.hoveredNode.data.value} ${this.hoveredNode.data.unit}`;
      } else {
        infoText = 'Hipótesis física de validez';
      }
      ctx.fillText(infoText, tx + padding, ty + 40);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.font = '10px Inter, sans-serif';
      ctx.fillText("Hacé clic para inspeccionar detalles y fórmulas", tx + padding, ty + 60);
    }
    ctx.restore();
  }
}

window.PhysicsGraphRenderer = PhysicsGraphRenderer;
