/**
 * EQUATION EXPLORER - Motor de Resolución Simbólica y Evaluación Numérica
 * Despejes algebraicos analíticos multidireccionales y evaluación en unidades SI.
 * Dedicado al dominio público (CC0 1.0 Universal).
 */

class EquationSolver {
  constructor(data) {
    this.data = data || window.PHYSICS_DATA;
    this.constants = {};
    if (this.data && this.data.constants) {
      for (const [id, c] of Object.entries(this.data.constants)) {
        this.constants[id] = c.value;
        if (c.symbol) {
          this.constants[c.symbol] = c.value;
        }
      }
    }
    this.constants['pi'] = Math.PI;
  }

  /**
   * Resuelve simbólicamente y evalúa numéricamente una ecuación para una incógnita objetivo.
   */
  solveEquation(eqId, targetVar, inputs = {}) {
    const eq = this.data.equations[eqId];
    if (!eq) {
      throw new Error(`Ecuación no encontrada: ${eqId}`);
    }

    const vars = eq.variables || {};
    if (!vars[targetVar]) {
      throw new Error(`La variable '${targetVar}' no pertenece a la ecuación '${eqId}'`);
    }

    const targetQuantityId = vars[targetVar].quantity;
    const targetQuantity =
      this.data.quantities[targetQuantityId] ||
      this.data.constants[targetQuantityId] ||
      { name: { es: targetVar }, default_unit: '' };

    const analyticalSolvers = this.getAnalyticalSolvers();
    const solverKey = `${eqId}::${targetVar}`;

    let solution = null;
    if (analyticalSolvers[solverKey]) {
      solution = analyticalSolvers[solverKey];
    } else {
      solution = this.genericSolve(eq, targetVar);
    }

    let numericResult = null;
    let evalError = null;
    let intermediateSteps = [];

    try {
      // Construir ámbito: constantes del corpus por símbolo + valores de entrada
      const scope = { ...this.constants };
      for (const [sym, binding] of Object.entries(vars)) {
        const cObj = this.data.constants[binding.quantity];
        if (cObj && cObj.value !== undefined) {
          scope[sym] = cObj.value;
        }
      }
      for (const [k, v] of Object.entries(inputs)) {
        // No sobreescribir constantes universales del corpus con valores arbitrarios
        const binding = vars[k];
        if (binding && this.data.constants[binding.quantity]) {
          continue;
        }
        scope[k] = v;
      }

      numericResult = solution.evaluate(scope);
      if (typeof numericResult !== 'number' || !Number.isFinite(numericResult)) {
        throw new Error('Resultado no finito (revisá divisores nulos o raíces de valores negativos).');
      }
      intermediateSteps = solution.getSteps(inputs, scope, numericResult);
    } catch (e) {
      evalError = e.message;
      intermediateSteps = solution.getStepsOnError
        ? solution.getStepsOnError()
        : [{ text: 'Expresión del sistema:', latex: eq.latex || eq.expression }];
    }

    return {
      equationId: eqId,
      equationName: eq.name.es || eq.name.en || eqId,
      originalLatex: eq.latex || eq.expression,
      targetVariable: targetVar,
      targetQuantity: targetQuantity,
      symbolicLatex: solution.latex,
      numericResult: numericResult,
      unit: targetQuantity.default_unit || targetQuantity.unit || '',
      steps: intermediateSteps,
      evalError: evalError
    };
  }

  formatNumber(val, decimals = 4) {
    if (val === null || val === undefined || isNaN(val)) return '—';
    if (!Number.isFinite(val)) return '—';
    if (Math.abs(val) === 0) return '0';
    if (Math.abs(val) >= 1e6 || Math.abs(val) < 1e-3) {
      return val.toExponential(decimals);
    }
    return Number(val.toFixed(decimals)).toString();
  }

  checkNonZero(val, sym) {
    if (val === 0) throw new Error(`División por cero: ${sym} no puede ser 0.`);
  }

  checkNonNegative(val, desc) {
    if (val < 0) throw new Error(`Dominio real inválido: ${desc} no puede ser negativo.`);
  }

  getAnalyticalSolvers() {
    const G = this.constants['G'] || 6.6743e-11;
    const g = this.constants['g'] || 9.80665;
    const c = this.constants['speed_of_light'] || 2.99792458e8;
    const R = this.constants['gas_constant'] || 8.314462618;

    return {
      // 1. Segunda Ley de Newton: F = m * a
      'newton.second_law::F': {
        latex: 'F = m \\cdot a',
        evaluate: (s) => s.m * s.a,
        getSteps: (inp, s, res) => [
          { text: 'Ecuación original:', latex: 'F = m \\cdot a' },
          { text: 'Sustitución en unidades SI:', latex: `F = (${this.formatNumber(s.m)}\\text{ kg}) \\cdot (${this.formatNumber(s.a)}\\text{ m/s}^2)` },
          { text: 'Resultado:', latex: `F = ${this.formatNumber(res)}\\text{ N}` }
        ]
      },
      'newton.second_law::m': {
        latex: 'm = \\frac{F}{a}',
        evaluate: (s) => { this.checkNonZero(s.a, 'a'); return s.F / s.a; },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la masa inercial:', latex: 'm = \\frac{F}{a}' },
          { text: 'Sustitución:', latex: `m = \\frac{${this.formatNumber(s.F)}\\text{ N}}{${this.formatNumber(s.a)}\\text{ m/s}^2}` },
          { text: 'Resultado:', latex: `m = ${this.formatNumber(res)}\\text{ kg}` }
        ]
      },
      'newton.second_law::a': {
        latex: 'a = \\frac{F}{m}',
        evaluate: (s) => { this.checkNonZero(s.m, 'm'); return s.F / s.m; },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la aceleración:', latex: 'a = \\frac{F}{m}' },
          { text: 'Sustitución:', latex: `a = \\frac{${this.formatNumber(s.F)}\\text{ N}}{${this.formatNumber(s.m)}\\text{ kg}}` },
          { text: 'Resultado:', latex: `a = ${this.formatNumber(res)}\\text{ m/s}^2` }
        ]
      },

      // 2. Aceleración Centrípeta: a = v^2 / r
      'orbital.centripetal_acceleration::a': {
        latex: 'a = \\frac{v^2}{r}',
        evaluate: (s) => { this.checkNonZero(s.r, 'r'); return Math.pow(s.v, 2) / s.r; },
        getSteps: (inp, s, res) => [
          { text: 'Ecuación original:', latex: 'a = \\frac{v^2}{r}' },
          { text: 'Sustitución:', latex: `a = \\frac{(${this.formatNumber(s.v)}\\text{ m/s})^2}{${this.formatNumber(s.r)}\\text{ m}}` },
          { text: 'Resultado:', latex: `a = ${this.formatNumber(res)}\\text{ m/s}^2` }
        ]
      },
      'orbital.centripetal_acceleration::v': {
        latex: 'v = \\sqrt{a \\cdot r}',
        evaluate: (s) => { this.checkNonNegative(s.a * s.r, 'a · r'); return Math.sqrt(s.a * s.r); },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la velocidad tangencial:', latex: 'v = \\sqrt{a \\cdot r}' },
          { text: 'Sustitución:', latex: `v = \\sqrt{(${this.formatNumber(s.a)}\\text{ m/s}^2) \\cdot (${this.formatNumber(s.r)}\\text{ m})}` },
          { text: 'Resultado:', latex: `v = ${this.formatNumber(res)}\\text{ m/s}` }
        ]
      },
      'orbital.centripetal_acceleration::r': {
        latex: 'r = \\frac{v^2}{a}',
        evaluate: (s) => { this.checkNonZero(s.a, 'a'); return Math.pow(s.v, 2) / s.a; },
        getSteps: (inp, s, res) => [
          { text: 'Despeje del radio de curvatura:', latex: 'r = \\frac{v^2}{a}' },
          { text: 'Sustitución:', latex: `r = \\frac{(${this.formatNumber(s.v)}\\text{ m/s})^2}{${this.formatNumber(s.a)}\\text{ m/s}^2}` },
          { text: 'Resultado:', latex: `r = ${this.formatNumber(res)}\\text{ m}` }
        ]
      },

      // 3. Fuerza Centrípeta: F = m * v^2 / r
      'orbital.centripetal_force::F': {
        latex: 'F = \\frac{m \\cdot v^2}{r}',
        evaluate: (s) => { this.checkNonZero(s.r, 'r'); return (s.m * Math.pow(s.v, 2)) / s.r; },
        getSteps: (inp, s, res) => [
          { text: 'Combinación de Segunda Ley de Newton y aceleración centrípeta:', latex: 'F = m \\cdot a = \\frac{m \\cdot v^2}{r}' },
          { text: 'Sustitución:', latex: `F = \\frac{(${this.formatNumber(s.m)}\\text{ kg}) \\cdot (${this.formatNumber(s.v)}\\text{ m/s})^2}{${this.formatNumber(s.r)}\\text{ m}}` },
          { text: 'Resultado:', latex: `F = ${this.formatNumber(res)}\\text{ N}` }
        ]
      },
      'orbital.centripetal_force::m': {
        latex: 'm = \\frac{F \\cdot r}{v^2}',
        evaluate: (s) => { this.checkNonZero(s.v, 'v'); return (s.F * s.r) / Math.pow(s.v, 2); },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la masa:', latex: 'm = \\frac{F \\cdot r}{v^2}' },
          { text: 'Sustitución:', latex: `m = \\frac{${this.formatNumber(s.F)}\\text{ N} \\cdot ${this.formatNumber(s.r)}\\text{ m}}{(${this.formatNumber(s.v)}\\text{ m/s})^2}` },
          { text: 'Resultado:', latex: `m = ${this.formatNumber(res)}\\text{ kg}` }
        ]
      },
      'orbital.centripetal_force::v': {
        latex: 'v = \\sqrt{\\frac{F \\cdot r}{m}}',
        evaluate: (s) => { this.checkNonZero(s.m, 'm'); this.checkNonNegative((s.F * s.r) / s.m, 'F·r/m'); return Math.sqrt((s.F * s.r) / s.m); },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la velocidad tangencial:', latex: 'v = \\sqrt{\\frac{F \\cdot r}{m}}' },
          { text: 'Sustitución:', latex: `v = \\sqrt{\\frac{${this.formatNumber(s.F)}\\text{ N} \\cdot ${this.formatNumber(s.r)}\\text{ m}}{${this.formatNumber(s.m)}\\text{ kg}}}` },
          { text: 'Resultado:', latex: `v = ${this.formatNumber(res)}\\text{ m/s}` }
        ]
      },
      'orbital.centripetal_force::r': {
        latex: 'r = \\frac{m \\cdot v^2}{F}',
        evaluate: (s) => { this.checkNonZero(s.F, 'F'); return (s.m * Math.pow(s.v, 2)) / s.F; },
        getSteps: (inp, s, res) => [
          { text: 'Despeje del radio orbital:', latex: 'r = \\frac{m \\cdot v^2}{F}' },
          { text: 'Sustitución:', latex: `r = \\frac{${this.formatNumber(s.m)}\\text{ kg} \\cdot (${this.formatNumber(s.v)}\\text{ m/s})^2}{${this.formatNumber(s.F)}\\text{ N}}` },
          { text: 'Resultado:', latex: `r = ${this.formatNumber(res)}\\text{ m}` }
        ]
      },

      // 4. Gravitación Universal: F = G * M * m / r^2
      'gravitation.universal::F': {
        latex: 'F = G \\frac{M \\cdot m}{r^2}',
        evaluate: (s) => { this.checkNonZero(s.r, 'r'); return (G * s.M * s.m) / Math.pow(s.r, 2); },
        getSteps: (inp, s, res) => [
          { text: 'Ley de Gravitación Universal:', latex: 'F = G \\frac{M \\cdot m}{r^2}' },
          { text: 'Constante gravitacional (CODATA):', latex: 'G = 6.6743 \\times 10^{-11}\\text{ m}^3/(\\text{kg}\\cdot\\text{s}^2)' },
          { text: 'Sustitución:', latex: `F = (6.6743 \\times 10^{-11}) \\frac{${this.formatNumber(s.M)} \\cdot ${this.formatNumber(s.m)}}{(${this.formatNumber(s.r)})^2}` },
          { text: 'Resultado:', latex: `F = ${this.formatNumber(res)}\\text{ N}` }
        ]
      },
      'gravitation.universal::M': {
        latex: 'M = \\frac{F \\cdot r^2}{G \\cdot m}',
        evaluate: (s) => { this.checkNonZero(s.m, 'm'); return (s.F * Math.pow(s.r, 2)) / (G * s.m); },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la masa central M:', latex: 'M = \\frac{F \\cdot r^2}{G \\cdot m}' },
          { text: 'Resultado:', latex: `M = ${this.formatNumber(res)}\\text{ kg}` }
        ]
      },
      'gravitation.universal::m': {
        latex: 'm = \\frac{F \\cdot r^2}{G \\cdot M}',
        evaluate: (s) => { this.checkNonZero(s.M, 'M'); return (s.F * Math.pow(s.r, 2)) / (G * s.M); },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la masa m:', latex: 'm = \\frac{F \\cdot r^2}{G \\cdot M}' },
          { text: 'Resultado:', latex: `m = ${this.formatNumber(res)}\\text{ kg}` }
        ]
      },
      'gravitation.universal::r': {
        latex: 'r = \\sqrt{\\frac{G \\cdot M \\cdot m}{F}}',
        evaluate: (s) => { this.checkNonZero(s.F, 'F'); this.checkNonNegative((G * s.M * s.m) / s.F, 'G·M·m/F'); return Math.sqrt((G * s.M * s.m) / s.F); },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la distancia entre centros de masa:', latex: 'r = \\sqrt{\\frac{G \\cdot M \\cdot m}{F}}' },
          { text: 'Resultado:', latex: `r = ${this.formatNumber(res)}\\text{ m}` }
        ]
      },

      // 5. Velocidad Orbital Circular: v = sqrt(G * M / r)
      'orbital.circular_velocity::v': {
        latex: 'v = \\sqrt{\\frac{G \\cdot M}{r}}',
        evaluate: (s) => { this.checkNonZero(s.r, 'r'); this.checkNonNegative((G * s.M) / s.r, 'G·M/r'); return Math.sqrt((G * s.M) / s.r); },
        getSteps: (inp, s, res) => [
          { text: 'Equilibrio entre gravitación y fuerza centrípeta:', latex: 'G \\frac{M \\cdot m}{r^2} = \\frac{m \\cdot v^2}{r} \\implies v = \\sqrt{\\frac{G \\cdot M}{r}}' },
          { text: 'Sustitución:', latex: `v = \\sqrt{\\frac{6.6743 \\times 10^{-11} \\cdot ${this.formatNumber(s.M)}}{${this.formatNumber(s.r)}}}` },
          { text: 'Resultado:', latex: `v = ${this.formatNumber(res)}\\text{ m/s}` }
        ]
      },
      'orbital.circular_velocity::M': {
        latex: 'M = \\frac{v^2 \\cdot r}{G}',
        evaluate: (s) => (Math.pow(s.v, 2) * s.r) / G,
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la masa central M:', latex: 'M = \\frac{v^2 \\cdot r}{G}' },
          { text: 'Resultado:', latex: `M = ${this.formatNumber(res)}\\text{ kg}` }
        ]
      },
      'orbital.circular_velocity::r': {
        latex: 'r = \\frac{G \\cdot M}{v^2}',
        evaluate: (s) => { this.checkNonZero(s.v, 'v'); return (G * s.M) / Math.pow(s.v, 2); },
        getSteps: (inp, s, res) => [
          { text: 'Despeje del radio orbital:', latex: 'r = \\frac{G \\cdot M}{v^2}' },
          { text: 'Resultado:', latex: `r = ${this.formatNumber(res)}\\text{ m}` }
        ]
      },

      // 6. Tercera Ley de Kepler: T = 2 * pi * sqrt(r^3 / (G * M))
      'orbital.kepler_third::T': {
        latex: 'T = 2\\pi \\sqrt{\\frac{r^3}{G \\cdot M}}',
        evaluate: (s) => { this.checkNonZero(s.M, 'M'); this.checkNonNegative(Math.pow(s.r, 3) / (G * s.M), 'r³/(G·M)'); return 2 * Math.PI * Math.sqrt(Math.pow(s.r, 3) / (G * s.M)); },
        getSteps: (inp, s, res) => [
          { text: 'Deducción desde v = 2πr/T y v = √(GM/r):', latex: 'T = \\frac{2\\pi r}{v} = 2\\pi \\sqrt{\\frac{r^3}{G \\cdot M}}' },
          { text: 'Sustitución:', latex: `T = 2\\pi \\sqrt{\\frac{(${this.formatNumber(s.r)})^3}{(6.6743 \\times 10^{-11}) \\cdot ${this.formatNumber(s.M)}}}` },
          { text: 'Resultado:', latex: `T = ${this.formatNumber(res)}\\text{ s} \\approx ${this.formatNumber(res / 3600)}\\text{ h} \\approx ${this.formatNumber(res / 86400)}\\text{ d}` }
        ]
      },
      'orbital.kepler_third::r': {
        latex: 'r = \\left(\\frac{G \\cdot M \\cdot T^2}{4\\pi^2}\\right)^{1/3}',
        evaluate: (s) => Math.cbrt((G * s.M * Math.pow(s.T, 2)) / (4 * Math.PI * Math.PI)),
        getSteps: (inp, s, res) => [
          { text: 'Despeje del radio orbital r:', latex: 'r = \\left(\\frac{G \\cdot M \\cdot T^2}{4\\pi^2}\\right)^{1/3}' },
          { text: 'Resultado:', latex: `r = ${this.formatNumber(res)}\\text{ m}` }
        ]
      },
      'orbital.kepler_third::M': {
        latex: 'M = \\frac{4\\pi^2 r^3}{G \\cdot T^2}',
        evaluate: (s) => { this.checkNonZero(s.T, 'T'); return (4 * Math.PI * Math.PI * Math.pow(s.r, 3)) / (G * Math.pow(s.T, 2)); },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la masa central M:', latex: 'M = \\frac{4\\pi^2 r^3}{G \\cdot T^2}' },
          { text: 'Resultado:', latex: `M = ${this.formatNumber(res)}\\text{ kg}` }
        ]
      },

      // 7. Péndulo Simple: T = 2 * pi * sqrt(L / g)
      'pendulum.period::T': {
        latex: 'T = 2\\pi \\sqrt{\\frac{L}{g}}',
        evaluate: (s) => { this.checkNonNegative(s.L, 'L'); return 2 * Math.PI * Math.sqrt(s.L / g); },
        getSteps: (inp, s, res) => [
          { text: 'Aproximación de pequeñas oscilaciones (sin θ ≈ θ):', latex: 'T = 2\\pi \\sqrt{\\frac{L}{g}}' },
          { text: 'Sustitución (g = 9.80665 m/s²):', latex: `T = 2\\pi \\sqrt{\\frac{${this.formatNumber(s.L)}\\text{ m}}{9.80665\\text{ m/s}^2}}` },
          { text: 'Resultado:', latex: `T = ${this.formatNumber(res)}\\text{ s}` }
        ]
      },
      'pendulum.period::L': {
        latex: 'L = g \\left(\\frac{T}{2\\pi}\\right)^2',
        evaluate: (s) => g * Math.pow(s.T / (2 * Math.PI), 2),
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la longitud del péndulo:', latex: 'L = g \\left(\\frac{T}{2\\pi}\\right)^2' },
          { text: 'Resultado:', latex: `L = ${this.formatNumber(res)}\\text{ m}` }
        ]
      },

      // 8. Ley de Ohm: V = I * R
      'ohms_law::V': {
        latex: 'V = I \\cdot R',
        evaluate: (s) => s.I * s.R,
        getSteps: (inp, s, res) => [
          { text: 'Ley de Ohm para conductores lineales:', latex: 'V = I \\cdot R' },
          { text: 'Sustitución:', latex: `V = (${this.formatNumber(s.I)}\\text{ A}) \\cdot (${this.formatNumber(s.R)}\\ \\Omega)` },
          { text: 'Resultado:', latex: `V = ${this.formatNumber(res)}\\text{ V}` }
        ]
      },
      'ohms_law::I': {
        latex: 'I = \\frac{V}{R}',
        evaluate: (s) => { this.checkNonZero(s.R, 'R'); return s.V / s.R; },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la corriente:', latex: 'I = \\frac{V}{R}' },
          { text: 'Sustitución:', latex: `I = \\frac{${this.formatNumber(s.V)}\\text{ V}}{${this.formatNumber(s.R)}\\ \\Omega}` },
          { text: 'Resultado:', latex: `I = ${this.formatNumber(res)}\\text{ A}` }
        ]
      },
      'ohms_law::R': {
        latex: 'R = \\frac{V}{I}',
        evaluate: (s) => { this.checkNonZero(s.I, 'I'); return s.V / s.I; },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la resistencia:', latex: 'R = \\frac{V}{I}' },
          { text: 'Sustitución:', latex: `R = \\frac{${this.formatNumber(s.V)}\\text{ V}}{${this.formatNumber(s.I)}\\text{ A}}` },
          { text: 'Resultado:', latex: `R = ${this.formatNumber(res)}\\ \\Omega` }
        ]
      },

      // 9. Gas Ideal: P * V = n * R * T
      'ideal_gas_law::P': {
        latex: 'P = \\frac{n \\cdot R \\cdot T}{V}',
        evaluate: (s) => { this.checkNonZero(s.V, 'V'); return (s.n * R * s.T) / s.V; },
        getSteps: (inp, s, res) => [
          { text: 'Ecuación de estado del gas ideal:', latex: 'P = \\frac{n \\cdot R \\cdot T}{V}' },
          { text: 'Constante universal de los gases:', latex: 'R = 8.31446\\text{ J}/(\\text{mol}\\cdot\\text{K})' },
          { text: 'Sustitución:', latex: `P = \\frac{(${this.formatNumber(s.n)}\\text{ mol}) \\cdot 8.31446 \\cdot (${this.formatNumber(s.T)}\\text{ K})}{${this.formatNumber(s.V)}\\text{ m}^3}` },
          { text: 'Resultado:', latex: `P = ${this.formatNumber(res)}\\text{ Pa} \\approx ${this.formatNumber(res / 1e5)}\\text{ bar} \\approx ${this.formatNumber(res / 101325)}\\text{ atm}` }
        ]
      },
      'ideal_gas_law::V': {
        latex: 'V = \\frac{n \\cdot R \\cdot T}{P}',
        evaluate: (s) => { this.checkNonZero(s.P, 'P'); return (s.n * R * s.T) / s.P; },
        getSteps: (inp, s, res) => [
          { text: 'Despeje del volumen:', latex: 'V = \\frac{n \\cdot R \\cdot T}{P}' },
          { text: 'Resultado:', latex: `V = ${this.formatNumber(res)}\\text{ m}^3 \\approx ${this.formatNumber(res * 1000)}\\text{ L}` }
        ]
      },
      'ideal_gas_law::T': {
        latex: 'T = \\frac{P \\cdot V}{n \\cdot R}',
        evaluate: (s) => { this.checkNonZero(s.n, 'n'); return (s.P * s.V) / (s.n * R); },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la temperatura absoluta:', latex: 'T = \\frac{P \\cdot V}{n \\cdot R}' },
          { text: 'Resultado:', latex: `T = ${this.formatNumber(res)}\\text{ K} \\approx ${this.formatNumber(res - 273.15)}\\text{ °C}` }
        ]
      },
      'ideal_gas_law::n': {
        latex: 'n = \\frac{P \\cdot V}{R \\cdot T}',
        evaluate: (s) => { this.checkNonZero(s.T, 'T'); return (s.P * s.V) / (R * s.T); },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la cantidad de sustancia:', latex: 'n = \\frac{P \\cdot V}{R \\cdot T}' },
          { text: 'Resultado:', latex: `n = ${this.formatNumber(res)}\\text{ mol}` }
        ]
      },

      // 10. Equivalencia Masa-Energía: E = m * c^2
      'mass_energy_equivalence::E': {
        latex: 'E = m \\cdot c^2',
        evaluate: (s) => s.m * Math.pow(c, 2),
        getSteps: (inp, s, res) => [
          { text: 'Equivalencia masa-energía en reposo:', latex: 'E = m \\cdot c^2' },
          { text: 'Velocidad de la luz en el vacío:', latex: 'c = 2.99792458 \\times 10^8\\text{ m/s}' },
          { text: 'Sustitución:', latex: `E = (${this.formatNumber(s.m)}\\text{ kg}) \\cdot (2.99792458 \\times 10^8)^2` },
          { text: 'Resultado:', latex: `E = ${this.formatNumber(res)}\\text{ J} \\approx ${this.formatNumber(res / 3.6e6)}\\text{ kWh}` }
        ]
      },
      'mass_energy_equivalence::m': {
        latex: 'm = \\frac{E}{c^2}',
        evaluate: (s) => s.E / Math.pow(c, 2),
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la masa equivalente:', latex: 'm = \\frac{E}{c^2}' },
          { text: 'Resultado:', latex: `m = ${this.formatNumber(res)}\\text{ kg}` }
        ]
      },

      // 11. Factor de Lorentz: gamma = 1 / sqrt(1 - v^2 / c^2)
      'lorentz_factor_def::gamma': {
        latex: '\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}}',
        evaluate: (s) => {
          const beta = Math.abs(s.v) / c;
          if (beta >= 1) throw new Error('Dominio inválido: |v| debe ser estrictamente menor que c.');
          return 1 / Math.sqrt(1 - Math.pow(beta, 2));
        },
        getSteps: (inp, s, res) => {
          const beta = s.v / c;
          return [
            { text: 'Definición del factor de Lorentz:', latex: '\\gamma = \\frac{1}{\\sqrt{1 - \\beta^2}}, \\quad \\beta = \\frac{v}{c}' },
            { text: 'Relación de velocidad β:', latex: `\\beta = \\frac{${this.formatNumber(s.v)}}{2.99792458 \\times 10^8} = ${this.formatNumber(beta, 5)}` },
            { text: 'Resultado:', latex: `\\gamma = ${this.formatNumber(res, 5)}` }
          ];
        }
      },
      'lorentz_factor_def::v': {
        latex: 'v = c \\sqrt{1 - \\frac{1}{\\gamma^2}}',
        evaluate: (s) => {
          if (s.gamma < 1) throw new Error('Dominio inválido: el factor de Lorentz γ debe ser ≥ 1.');
          return c * Math.sqrt(1 - 1 / Math.pow(s.gamma, 2));
        },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la velocidad a partir de γ:', latex: 'v = c \\sqrt{1 - \\frac{1}{\\gamma^2}}' },
          { text: 'Resultado:', latex: `v = ${this.formatNumber(res)}\\text{ m/s} \\approx ${this.formatNumber(res / c, 5)}\\,c` }
        ]
      },

      // 12. Primer Principio: Delta_U = Q - W
      'first_law::Delta_U': {
        latex: '\\Delta U = Q - W',
        evaluate: (s) => s.Q - s.W,
        getSteps: (inp, s, res) => [
          { text: 'Conservación de energía (sistema cerrado):', latex: '\\Delta U = Q - W' },
          { text: 'Sustitución:', latex: `\\Delta U = (${this.formatNumber(s.Q)}\\text{ J}) - (${this.formatNumber(s.W)}\\text{ J})` },
          { text: 'Resultado:', latex: `\\Delta U = ${this.formatNumber(res)}\\text{ J}` }
        ]
      },
      'first_law::Q': {
        latex: 'Q = \\Delta U + W',
        evaluate: (s) => s.Delta_U + s.W,
        getSteps: (inp, s, res) => [
          { text: 'Despeje del calor transferido:', latex: 'Q = \\Delta U + W' },
          { text: 'Resultado:', latex: `Q = ${this.formatNumber(res)}\\text{ J}` }
        ]
      },
      'first_law::W': {
        latex: 'W = Q - \\Delta U',
        evaluate: (s) => s.Q - s.Delta_U,
        getSteps: (inp, s, res) => [
          { text: 'Despeje del trabajo termodinámico:', latex: 'W = Q - \\Delta U' },
          { text: 'Resultado:', latex: `W = ${this.formatNumber(res)}\\text{ J}` }
        ]
      },

      // 13. Entalpía: H = U + P * V
      'enthalpy_def::H': {
        latex: 'H = U + P \\cdot V',
        evaluate: (s) => s.U + s.P * s.V,
        getSteps: (inp, s, res) => [
          { text: 'Definición de entalpía:', latex: 'H = U + P \\cdot V' },
          { text: 'Sustitución:', latex: `H = (${this.formatNumber(s.U)}\\text{ J}) + (${this.formatNumber(s.P)}\\text{ Pa}) \\cdot (${this.formatNumber(s.V)}\\text{ m}^3)` },
          { text: 'Resultado:', latex: `H = ${this.formatNumber(res)}\\text{ J}` }
        ]
      },
      'enthalpy_def::U': {
        latex: 'U = H - P \\cdot V',
        evaluate: (s) => s.H - s.P * s.V,
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la energía interna:', latex: 'U = H - P \\cdot V' },
          { text: 'Resultado:', latex: `U = ${this.formatNumber(res)}\\text{ J}` }
        ]
      },
      'enthalpy_def::P': {
        latex: 'P = \\frac{H - U}{V}',
        evaluate: (s) => { this.checkNonZero(s.V, 'V'); return (s.H - s.U) / s.V; },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la presión:', latex: 'P = \\frac{H - U}{V}' },
          { text: 'Resultado:', latex: `P = ${this.formatNumber(res)}\\text{ Pa}` }
        ]
      },
      'enthalpy_def::V': {
        latex: 'V = \\frac{H - U}{P}',
        evaluate: (s) => { this.checkNonZero(s.P, 'P'); return (s.H - s.U) / s.P; },
        getSteps: (inp, s, res) => [
          { text: 'Despeje del volumen:', latex: 'V = \\frac{H - U}{P}' },
          { text: 'Resultado:', latex: `V = ${this.formatNumber(res)}\\text{ m}^3` }
        ]
      },

      // 14. Energía Libre de Gibbs: G = H - T * S
      'gibbs_def::G': {
        latex: 'G = H - T \\cdot S',
        evaluate: (s) => s.H - s.T * s.S,
        getSteps: (inp, s, res) => [
          { text: 'Definición de energía libre de Gibbs:', latex: 'G = H - T \\cdot S' },
          { text: 'Sustitución:', latex: `G = (${this.formatNumber(s.H)}\\text{ J}) - (${this.formatNumber(s.T)}\\text{ K}) \\cdot (${this.formatNumber(s.S)}\\text{ J/K})` },
          { text: 'Resultado:', latex: `G = ${this.formatNumber(res)}\\text{ J}` }
        ]
      },
      'gibbs_def::H': {
        latex: 'H = G + T \\cdot S',
        evaluate: (s) => s.G + s.T * s.S,
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la entalpía:', latex: 'H = G + T \\cdot S' },
          { text: 'Resultado:', latex: `H = ${this.formatNumber(res)}\\text{ J}` }
        ]
      },
      'gibbs_def::T': {
        latex: 'T = \\frac{H - G}{S}',
        evaluate: (s) => { this.checkNonZero(s.S, 'S'); return (s.H - s.G) / s.S; },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la temperatura:', latex: 'T = \\frac{H - G}{S}' },
          { text: 'Resultado:', latex: `T = ${this.formatNumber(res)}\\text{ K}` }
        ]
      },
      'gibbs_def::S': {
        latex: 'S = \\frac{H - G}{T}',
        evaluate: (s) => { this.checkNonZero(s.T, 'T'); return (s.H - s.G) / s.T; },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la entropía:', latex: 'S = \\frac{H - G}{T}' },
          { text: 'Resultado:', latex: `S = ${this.formatNumber(res)}\\text{ J/K}` }
        ]
      },

      // 15. Energía Libre de Helmholtz: A = U - T * S
      'helmholtz_def::A': {
        latex: 'A = U - T \\cdot S',
        evaluate: (s) => s.U - s.T * s.S,
        getSteps: (inp, s, res) => [
          { text: 'Definición de energía libre de Helmholtz:', latex: 'A = U - T \\cdot S' },
          { text: 'Sustitución:', latex: `A = (${this.formatNumber(s.U)}\\text{ J}) - (${this.formatNumber(s.T)}\\text{ K}) \\cdot (${this.formatNumber(s.S)}\\text{ J/K})` },
          { text: 'Resultado:', latex: `A = ${this.formatNumber(res)}\\text{ J}` }
        ]
      },
      'helmholtz_def::U': {
        latex: 'U = A + T \\cdot S',
        evaluate: (s) => s.A + s.T * s.S,
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la energía interna:', latex: 'U = A + T \\cdot S' },
          { text: 'Resultado:', latex: `U = ${this.formatNumber(res)}\\text{ J}` }
        ]
      },
      'helmholtz_def::T': {
        latex: 'T = \\frac{U - A}{S}',
        evaluate: (s) => { this.checkNonZero(s.S, 'S'); return (s.U - s.A) / s.S; },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la temperatura:', latex: 'T = \\frac{U - A}{S}' },
          { text: 'Resultado:', latex: `T = ${this.formatNumber(res)}\\text{ K}` }
        ]
      },
      'helmholtz_def::S': {
        latex: 'S = \\frac{U - A}{T}',
        evaluate: (s) => { this.checkNonZero(s.T, 'T'); return (s.U - s.A) / s.T; },
        getSteps: (inp, s, res) => [
          { text: 'Despeje de la entropía:', latex: 'S = \\frac{U - A}{T}' },
          { text: 'Resultado:', latex: `S = ${this.formatNumber(res)}\\text{ J/K}` }
        ]
      }
    };
  }

  /**
   * Resuelve patrones algebraicos del corpus derivado:
   * 1. A - (B + C) = 0
   * 2. X - (Y * Z) = 0
   */
  genericSolve(eq, targetVar) {
    const expr = eq.expression || '';

    // Caso: A - (B + C)
    if (expr.includes(' - (') && expr.includes(' + ')) {
      const parts = expr.split(' - (');
      const lhs = parts[0].trim();
      const rhsParts = parts[1].replace(/\)$/, '').split('+').map(p => p.trim());
      const allVars = [lhs, ...rhsParts];

      if (targetVar === lhs) {
        return {
          latex: `${lhs} = ${rhsParts.join(' + ')}`,
          evaluate: (s) => rhsParts.reduce((acc, v) => acc + Number(s[v] ?? 0), 0),
          getSteps: (inp, s, res) => [
            { text: 'Despeje aditivo:', latex: `${lhs} = ${rhsParts.join(' + ')}` },
            { text: 'Sustitución:', latex: `${lhs} = ${rhsParts.map(v => this.formatNumber(s[v])).join(' + ')}` },
            { text: 'Resultado:', latex: `${lhs} = ${this.formatNumber(res)}` }
          ]
        };
      } else if (rhsParts.includes(targetVar)) {
        const others = allVars.filter(v => v !== targetVar && v !== lhs);
        const subLatex = others.length > 0 ? ` - ${others.join(' - ')}` : '';
        return {
          latex: `${targetVar} = ${lhs}${subLatex}`,
          evaluate: (s) => {
            let val = Number(s[lhs] ?? 0);
            for (const o of others) val -= Number(s[o] ?? 0);
            return val;
          },
          getSteps: (inp, s, res) => [
            { text: 'Despeje algebraico:', latex: `${targetVar} = ${lhs}${subLatex}` },
            { text: 'Resultado:', latex: `${targetVar} = ${this.formatNumber(res)}` }
          ]
        };
      }
    }

    // Caso: X - (Y * Z)
    if (expr.includes(' - (') && expr.includes(' * ')) {
      const parts = expr.split(' - (');
      const lhs = parts[0].trim();
      const rhsParts = parts[1].replace(/\)$/, '').split('*').map(p => p.trim());

      if (targetVar === lhs) {
        return {
          latex: `${lhs} = ${rhsParts.join(' \\cdot ')}`,
          evaluate: (s) => rhsParts.reduce((acc, v) => acc * Number(s[v] ?? 1), 1),
          getSteps: (inp, s, res) => [
            { text: 'Despeje multiplicativo:', latex: `${lhs} = ${rhsParts.join(' \\cdot ')}` },
            { text: 'Sustitución:', latex: `${lhs} = ${rhsParts.map(v => this.formatNumber(s[v])).join(' \\cdot ')}` },
            { text: 'Resultado:', latex: `${lhs} = ${this.formatNumber(res)}` }
          ]
        };
      } else if (rhsParts.includes(targetVar)) {
        const other = rhsParts.find(v => v !== targetVar);
        return {
          latex: `${targetVar} = \\frac{${lhs}}{${other}}`,
          evaluate: (s) => {
            const denom = Number(s[other]);
            this.checkNonZero(denom, other);
            return Number(s[lhs] ?? 0) / denom;
          },
          getSteps: (inp, s, res) => [
            { text: 'Despeje fraccionario:', latex: `${targetVar} = \\frac{${lhs}}{${other}}` },
            { text: 'Resultado:', latex: `${targetVar} = ${this.formatNumber(res)}` }
          ]
        };
      }
    }

    // Fallback honesto: nunca devolver un 0 inventado
    return {
      latex: eq.latex || eq.expression,
      evaluate: () => {
        throw new Error(`Despeje analítico para '${targetVar}' no implementado en el evaluador web; usá 'eqx solve ${eq.id} ${targetVar}' con SymPy.`);
      },
      getSteps: () => [
        { text: 'Expresión del corpus:', latex: eq.latex || eq.expression }
      ]
    };
  }
}

window.EquationSolver = EquationSolver;
