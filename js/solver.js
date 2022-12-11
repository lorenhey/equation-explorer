/**
 * EQUATION EXPLORER - Motor de Resolución Simbólica y Evaluación Numérica
 * Despejes algebraicos analíticos, propagación de unidades SI y cálculo numérico.
 */

class EquationSolver {
  constructor(data) {
    this.data = data || window.PHYSICS_DATA;
    this.constants = {};
    if (this.data && this.data.constants) {
      for (const [id, c] of Object.entries(this.data.constants)) {
        this.constants[id] = c.value;
      }
    }
    // Constantes auxiliares comunes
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

    // Identificar variables y constantes involucradas
    const vars = eq.variables || {};
    if (!vars[targetVar]) {
      throw new Error(`La variable '${targetVar}' no pertenece a la ecuación '${eqId}'`);
    }

    const targetQuantityId = vars[targetVar].quantity;
    const targetQuantity = this.data.quantities[targetQuantityId] || { name: { es: targetVar }, default_unit: '' };

    // Reglas analíticas de despeje para ecuaciones fundamentales
    const analyticalSolvers = this.getAnalyticalSolvers();
    const solverKey = `${eqId}::${targetVar}`;

    let solution = null;
    if (analyticalSolvers[solverKey]) {
      solution = analyticalSolvers[solverKey];
    } else {
      // Solucionador genérico para ecuaciones sintéticas y aditivas/multiplicativas
      solution = this.genericSolve(eq, targetVar);
    }

    // Evaluación numérica si se proveyeron inputs
    let numericResult = null;
    let evalError = null;
    let intermediateSteps = [];

    try {
      // Combinar inputs con constantes del sistema
      const scope = { ...this.constants, ...inputs };
      numericResult = solution.evaluate(scope);
      intermediateSteps = solution.getSteps(inputs, scope, numericResult);
    } catch (e) {
      evalError = e.message;
    }

    return {
      equationId: eqId,
      equationName: eq.name.es || eq.name.en || eqId,
      originalLatex: eq.latex || eq.expression,
      targetVariable: targetVar,
      targetQuantity: targetQuantity,
      symbolicLatex: solution.latex,
      numericResult: numericResult,
      unit: targetQuantity.default_unit || '',
      steps: intermediateSteps,
      evalError: evalError
    };
  }

  formatNumber(val, decimals = 4) {
    if (val === null || val === undefined || isNaN(val)) return '—';
    if (Math.abs(val) === 0) return '0';
    if (Math.abs(val) >= 1e6 || Math.abs(val) < 1e-3) {
      return val.toExponential(decimals);
    }
    return Number(val.toFixed(decimals)).toString();
  }

  /**
   * Catálogo de solucionadores analíticos exactos para las ecuaciones del corpus de física.
   */
  getAnalyticalSolvers() {
    const G = this.constants['G'] || 6.6743e-11;
    const g = this.constants['g'] || 9.80665;
    const c = this.constants['speed_of_light'] || 2.99792458e8;
    const R = this.constants['gas_constant'] || 8.314462618;

    return {
      // 1. Segunda Ley de Newton: F = m * a
      'newton.second_law::F': {
        latex: "F = m \\cdot a",
        evaluate: (s) => s.m * s.a,
        getSteps: (inp, s, res) => [
          { text: "Ecuación original:", latex: "F = m \\cdot a" },
          { text: "Sustitución con valores dados:", latex: `F = (${this.formatNumber(s.m)}\\text{ kg}) \\cdot (${this.formatNumber(s.a)}\\text{ m/s}^2)` },
          { text: "Fuerza resultante calculada:", latex: `F = ${this.formatNumber(res)}\\text{ N}` }
        ]
      },
      'newton.second_law::m': {
        latex: "m = \\frac{F}{a}",
        evaluate: (s) => s.F / s.a,
        getSteps: (inp, s, res) => [
          { text: "Despeje de la masa inercial:", latex: "m = \\frac{F}{a}" },
          { text: "Sustitución:", latex: `m = \\frac{${this.formatNumber(s.F)}\\text{ N}}{${this.formatNumber(s.a)}\\text{ m/s}^2}` },
          { text: "Masa inercial calculada:", latex: `m = ${this.formatNumber(res)}\\text{ kg}` }
        ]
      },
      'newton.second_law::a': {
        latex: "a = \\frac{F}{m}",
        evaluate: (s) => s.F / s.m,
        getSteps: (inp, s, res) => [
          { text: "Despeje de la aceleración:", latex: "a = \\frac{F}{m}" },
          { text: "Sustitución:", latex: `a = \\frac{${this.formatNumber(s.F)}\\text{ N}}{${this.formatNumber(s.m)}\\text{ kg}}` },
          { text: "Aceleración calculada:", latex: `a = ${this.formatNumber(res)}\\text{ m/s}^2` }
        ]
      },

      // 2. Aceleración Centrípeta: a = v^2 / r
      'orbital.centripetal_acceleration::a': {
        latex: "a = \\frac{v^2}{r}",
        evaluate: (s) => Math.pow(s.v, 2) / s.r,
        getSteps: (inp, s, res) => [
          { text: "Ecuación original:", latex: "a = \\frac{v^2}{r}" },
          { text: "Sustitución:", latex: `a = \\frac{(${this.formatNumber(s.v)}\\text{ m/s})^2}{${this.formatNumber(s.r)}\\text{ m}}` },
          { text: "Aceleración centrípeta:", latex: `a = ${this.formatNumber(res)}\\text{ m/s}^2` }
        ]
      },
      'orbital.centripetal_acceleration::v': {
        latex: "v = \\sqrt{a \\cdot r}",
        evaluate: (s) => Math.sqrt(s.a * s.r),
        getSteps: (inp, s, res) => [
          { text: "Despeje de la velocidad tangencial:", latex: "v = \\sqrt{a \\cdot r}" },
          { text: "Sustitución:", latex: `v = \\sqrt{(${this.formatNumber(s.a)}\\text{ m/s}^2) \\cdot (${this.formatNumber(s.r)}\\text{ m})}` },
          { text: "Velocidad calculada:", latex: `v = ${this.formatNumber(res)}\\text{ m/s}` }
        ]
      },
      'orbital.centripetal_acceleration::r': {
        latex: "r = \\frac{v^2}{a}",
        evaluate: (s) => Math.pow(s.v, 2) / s.a,
        getSteps: (inp, s, res) => [
          { text: "Despeje del radio de curvatura:", latex: "r = \\frac{v^2}{a}" },
          { text: "Sustitución:", latex: `r = \\frac{(${this.formatNumber(s.v)}\\text{ m/s})^2}{${this.formatNumber(s.a)}\\text{ m/s}^2}` },
          { text: "Radio calculado:", latex: `r = ${this.formatNumber(res)}\\text{ m}` }
        ]
      },

      // 3. Fuerza Centrípeta: F = m * v^2 / r
      'orbital.centripetal_force::F': {
        latex: "F = \\frac{m \\cdot v^2}{r}",
        evaluate: (s) => (s.m * Math.pow(s.v, 2)) / s.r,
        getSteps: (inp, s, res) => [
          { text: "Ecuación combinada (Newton + Aceleración Centrípeta):", latex: "F = m \\cdot a = \\frac{m \\cdot v^2}{r}" },
          { text: "Sustitución:", latex: `F = \\frac{(${this.formatNumber(s.m)}\\text{ kg}) \\cdot (${this.formatNumber(s.v)}\\text{ m/s})^2}{${this.formatNumber(s.r)}\\text{ m}}` },
          { text: "Fuerza centrípeta requerida:", latex: `F = ${this.formatNumber(res)}\\text{ N}` }
        ]
      },
      'orbital.centripetal_force::v': {
        latex: "v = \\sqrt{\\frac{F \\cdot r}{m}}",
        evaluate: (s) => Math.sqrt((s.F * s.r) / s.m),
        getSteps: (inp, s, res) => [
          { text: "Despeje de la velocidad tangencial:", latex: "v = \\sqrt{\\frac{F \\cdot r}{m}}" },
          { text: "Sustitución:", latex: `v = \\sqrt{\\frac{${this.formatNumber(s.F)}\\text{ N} \\cdot ${this.formatNumber(s.r)}\\text{ m}}{${this.formatNumber(s.m)}\\text{ kg}}}` },
          { text: "Velocidad calculada:", latex: `v = ${this.formatNumber(res)}\\text{ m/s}` }
        ]
      },
      'orbital.centripetal_force::r': {
        latex: "r = \\frac{m \\cdot v^2}{F}",
        evaluate: (s) => (s.m * Math.pow(s.v, 2)) / s.F,
        getSteps: (inp, s, res) => [
          { text: "Despeje del radio orbital:", latex: "r = \\frac{m \\cdot v^2}{F}" },
          { text: "Sustitución:", latex: `r = \\frac{${this.formatNumber(s.m)}\\text{ kg} \\cdot (${this.formatNumber(s.v)}\\text{ m/s})^2}{${this.formatNumber(s.F)}\\text{ N}}` },
          { text: "Radio calculado:", latex: `r = ${this.formatNumber(res)}\\text{ m}` }
        ]
      },

      // 4. Gravitación Universal: F = G * M * m / r^2
      'gravitation.universal::F': {
        latex: "F = G \\frac{M \\cdot m}{r^2}",
        evaluate: (s) => (G * s.M * s.m) / Math.pow(s.r, 2),
        getSteps: (inp, s, res) => [
          { text: "Ley de Gravitación Universal de Newton:", latex: "F = G \\frac{M \\cdot m}{r^2}" },
          { text: "Constante gravitacional CODATA:", latex: `G = 6.6743 \\times 10^{-11}\\text{ m}^3/(\\text{kg}\\cdot\\text{s}^2)` },
          { text: "Sustitución:", latex: `F = (6.6743 \\times 10^{-11}) \\frac{${this.formatNumber(s.M)} \\cdot ${this.formatNumber(s.m)}}{(${this.formatNumber(s.r)})^2}` },
          { text: "Fuerza gravitatoria mutua:", latex: `F = ${this.formatNumber(res)}\\text{ N}` }
        ]
      },
      'gravitation.universal::r': {
        latex: "r = \\sqrt{\\frac{G \\cdot M \\cdot m}{F}}",
        evaluate: (s) => Math.sqrt((G * s.M * s.m) / s.F),
        getSteps: (inp, s, res) => [
          { text: "Despeje de la distancia entre centros de masa:", latex: "r = \\sqrt{\\frac{G \\cdot M \\cdot m}{F}}" },
          { text: "Distancia calculada:", latex: `r = ${this.formatNumber(res)}\\text{ m}` }
        ]
      },

      // 5. Velocidad Orbital Circular: v = sqrt(G * M / r)
      'orbital.circular_velocity::v': {
        latex: "v = \\sqrt{\\frac{G \\cdot M}{r}}",
        evaluate: (s) => Math.sqrt((G * s.M) / s.r),
        getSteps: (inp, s, res) => [
          { text: "Equilibrio orbital (F_grav = F_centrípeta):", latex: "G \\frac{M \\cdot m}{r^2} = \\frac{m \\cdot v^2}{r} \\implies v = \\sqrt{\\frac{G \\cdot M}{r}}" },
          { text: "Sustitución con masa central y radio orbital:", latex: `v = \\sqrt{\\frac{6.6743 \\times 10^{-11} \\cdot ${this.formatNumber(s.M)}}{${this.formatNumber(s.r)}}}` },
          { text: "Velocidad orbital circular calculada:", latex: `v = ${this.formatNumber(res)}\\text{ m/s}` }
        ]
      },

      // 6. Tercera Ley de Kepler: T = 2 * pi * sqrt(r^3 / (G * M))
      'orbital.kepler_third::T': {
        latex: "T = 2\\pi \\sqrt{\\frac{r^3}{G \\cdot M}}",
        evaluate: (s) => 2 * Math.PI * Math.sqrt(Math.pow(s.r, 3) / (G * s.M)),
        getSteps: (inp, s, res) => [
          { text: "Deducción a partir de v = 2πr/T y v = √(GM/r):", latex: "T = \\frac{2\\pi r}{v} = 2\\pi \\sqrt{\\frac{r^3}{G \\cdot M}}" },
          { text: "Sustitución:", latex: `T = 2\\pi \\sqrt{\\frac{(${this.formatNumber(s.r)})^3}{(6.6743 \\times 10^{-11}) \\cdot ${this.formatNumber(s.M)}}}` },
          { text: "Período orbital resultante:", latex: `T = ${this.formatNumber(res)}\\text{ s} \\approx ${this.formatNumber(res / 3600)}\\text{ h} \\approx ${this.formatNumber(res / 86400)}\\text{ días}` }
        ]
      },

      // 7. Péndulo Simple: T = 2 * pi * sqrt(L / g)
      'pendulum.period::T': {
        latex: "T = 2\\pi \\sqrt{\\frac{L}{g}}",
        evaluate: (s) => 2 * Math.PI * Math.sqrt(s.L / g),
        getSteps: (inp, s, res) => [
          { text: "Aproximación de pequeñas oscilaciones (sin θ ≈ θ):", latex: "T = 2\\pi \\sqrt{\\frac{L}{g}}" },
          { text: "Sustitución (con g = 9.80665 m/s²):", latex: `T = 2\\pi \\sqrt{\\frac{${this.formatNumber(s.L)}\\text{ m}}{9.80665\\text{ m/s}^2}}` },
          { text: "Período de oscilación calculado:", latex: `T = ${this.formatNumber(res)}\\text{ s}` }
        ]
      },
      'pendulum.period::L': {
        latex: "L = g \\left(\\frac{T}{2\\pi}\\right)^2",
        evaluate: (s) => g * Math.pow(s.T / (2 * Math.PI), 2),
        getSteps: (inp, s, res) => [
          { text: "Despeje de la longitud del péndulo:", latex: "L = g \\left(\\frac{T}{2\\pi}\\right)^2" },
          { text: "Longitud calculada:", latex: `L = ${this.formatNumber(res)}\\text{ m}` }
        ]
      },

      // 8. Ley de Ohm: V = I * R
      'ohms_law::V': {
        latex: "V = I \\cdot R",
        evaluate: (s) => s.I * s.R,
        getSteps: (inp, s, res) => [
          { text: "Ley de Ohm para conductores lineales:", latex: "V = I \\cdot R" },
          { text: "Sustitución:", latex: `V = (${this.formatNumber(s.I)}\\text{ A}) \\cdot (${this.formatNumber(s.R)}\\ \\Omega)` },
          { text: "Tensión calculada:", latex: `V = ${this.formatNumber(res)}\\text{ V}` }
        ]
      },
      'ohms_law::I': {
        latex: "I = \\frac{V}{R}",
        evaluate: (s) => s.V / s.R,
        getSteps: (inp, s, res) => [
          { text: "Despeje de la corriente:", latex: "I = \\frac{V}{R}" },
          { text: "Sustitución:", latex: `I = \\frac{${this.formatNumber(s.V)}\\text{ V}}{${this.formatNumber(s.R)}\\ \\Omega}` },
          { text: "Corriente calculada:", latex: `I = ${this.formatNumber(res)}\\text{ A}` }
        ]
      },
      'ohms_law::R': {
        latex: "R = \\frac{V}{I}",
        evaluate: (s) => s.V / s.I,
        getSteps: (inp, s, res) => [
          { text: "Despeje de la resistencia:", latex: "R = \\frac{V}{I}" },
          { text: "Sustitución:", latex: `R = \\frac{${this.formatNumber(s.V)}\\text{ V}}{${this.formatNumber(s.I)}\\text{ A}}` },
          { text: "Resistencia calculada:", latex: `R = ${this.formatNumber(res)}\\ \\Omega` }
        ]
      },

      // 9. Ecuación de Estado del Gas Ideal: P * V = n * R * T
      'ideal_gas_law::P': {
        latex: "P = \\frac{n \\cdot R \\cdot T}{V}",
        evaluate: (s) => (s.n * R * s.T) / s.V,
        getSteps: (inp, s, res) => [
          { text: "Ecuación de estado de Clapeyron-Mendeleev:", latex: "P = \\frac{n \\cdot R \\cdot T}{V}" },
          { text: "Constante universal de los gases:", latex: `R = 8.31446\\text{ J}/(\\text{mol}\\cdot\\text{K})` },
          { text: "Sustitución:", latex: `P = \\frac{(${this.formatNumber(s.n)}\\text{ mol}) \\cdot 8.31446 \\cdot (${this.formatNumber(s.T)}\\text{ K})}{${this.formatNumber(s.V)}\\text{ m}^3}` },
          { text: "Presión absoluta resultante:", latex: `P = ${this.formatNumber(res)}\\text{ Pa} \\approx ${this.formatNumber(res / 1e5)}\\text{ bar} \\approx ${this.formatNumber(res / 101325)}\\text{ atm}` }
        ]
      },
      'ideal_gas_law::V': {
        latex: "V = \\frac{n \\cdot R \\cdot T}{P}",
        evaluate: (s) => (s.n * R * s.T) / s.P,
        getSteps: (inp, s, res) => [
          { text: "Despeje del volumen ocupado:", latex: "V = \\frac{n \\cdot R \\cdot T}{P}" },
          { text: "Volumen calculado:", latex: `V = ${this.formatNumber(res)}\\text{ m}^3 \\approx ${this.formatNumber(res * 1000)}\\text{ litros}` }
        ]
      },
      'ideal_gas_law::T': {
        latex: "T = \\frac{P \\cdot V}{n \\cdot R}",
        evaluate: (s) => (s.P * s.V) / (s.n * R),
        getSteps: (inp, s, res) => [
          { text: "Despeje de la temperatura absoluta:", latex: "T = \\frac{P \\cdot V}{n \\cdot R}" },
          { text: "Temperatura calculada:", latex: `T = ${this.formatNumber(res)}\\text{ K} \\approx ${this.formatNumber(res - 273.15)}\\text{ °C}` }
        ]
      },

      // 10. Equivalencia Masa-Energía: E = m * c^2
      'mass_energy_equivalence::E': {
        latex: "E = m \\cdot c^2",
        evaluate: (s) => s.m * Math.pow(c, 2),
        getSteps: (inp, s, res) => [
          { text: "Principio de equivalencia relativista en reposo:", latex: "E = m \\cdot c^2" },
          { text: "Velocidad de la luz:", latex: `c = 2.99792458 \\times 10^8\\text{ m/s}` },
          { text: "Sustitución:", latex: `E = (${this.formatNumber(s.m)}\\text{ kg}) \\cdot (2.99792458 \\times 10^8)^2` },
          { text: "Energía total equivalente liberada:", latex: `E = ${this.formatNumber(res)}\\text{ J} \\approx ${this.formatNumber(res / 3.6e6)}\\text{ kWh}` }
        ]
      },
      'mass_energy_equivalence::m': {
        latex: "m = \\frac{E}{c^2}",
        evaluate: (s) => s.E / Math.pow(c, 2),
        getSteps: (inp, s, res) => [
          { text: "Despeje de la masa equivalente:", latex: "m = \\frac{E}{c^2}" },
          { text: "Masa inercial equivalente:", latex: `m = ${this.formatNumber(res)}\\text{ kg}` }
        ]
      },

      // 11. Factor de Lorentz: gamma = 1 / sqrt(1 - v^2 / c^2)
      'lorentz_factor_def::gamma': {
        latex: "\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}}",
        evaluate: (s) => {
          const beta = s.v / c;
          if (beta >= 1) throw new Error("La velocidad no puede ser igual o superior a c en relatividad especial.");
          return 1 / Math.sqrt(1 - Math.pow(beta, 2));
        },
        getSteps: (inp, s, res) => {
          const beta = s.v / c;
          return [
            { text: "Definición del factor cinemático de Lorentz γ:", latex: "\\gamma = \\frac{1}{\\sqrt{1 - \\beta^2}}, \\quad \\beta = \\frac{v}{c}" },
            { text: "Relación de velocidad β:", latex: `\\beta = \\frac{${this.formatNumber(s.v)}}{2.99792458 \\times 10^8} = ${this.formatNumber(beta, 5)}` },
            { text: "Factor de Lorentz calculado:", latex: `\\gamma = ${this.formatNumber(res, 5)}` }
          ];
        }
      },

      // 12. Primer Principio de la Termodinámica: Delta_U = Q - W
      'first_law::Delta_U': {
        latex: "\\Delta U = Q - W",
        evaluate: (s) => s.Q - s.W,
        getSteps: (inp, s, res) => [
          { text: "Conservación de la energía para sistema cerrado:", latex: "\\Delta U = Q - W" },
          { text: "Sustitución de calor y trabajo:", latex: `\\Delta U = (${this.formatNumber(s.Q)}\\text{ J}) - (${this.formatNumber(s.W)}\\text{ J})` },
          { text: "Variación de energía interna:", latex: `\\Delta U = ${this.formatNumber(res)}\\text{ J}` }
        ]
      },

      // 13. Entalpía: H = U + P * V
      'enthalpy_def::H': {
        latex: "H = U + P \\cdot V",
        evaluate: (s) => s.U + (s.P * s.V),
        getSteps: (inp, s, res) => [
          { text: "Definición de entalpía:", latex: "H = U + P \\cdot V" },
          { text: "Sustitución:", latex: `H = (${this.formatNumber(s.U)}\\text{ J}) + (${this.formatNumber(s.P)}\\text{ Pa}) \\cdot (${this.formatNumber(s.V)}\\text{ m}^3)` },
          { text: "Entalpía del sistema:", latex: `H = ${this.formatNumber(res)}\\text{ J}` }
        ]
      },

      // 14. Energía Libre de Gibbs: G = H - T * S
      'gibbs_def::G': {
        latex: "G = H - T \\cdot S",
        evaluate: (s) => s.H - (s.T * s.S),
        getSteps: (inp, s, res) => [
          { text: "Potencial de Gibbs:", latex: "G = H - T \\cdot S" },
          { text: "Sustitución:", latex: `G = (${this.formatNumber(s.H)}\\text{ J}) - (${this.formatNumber(s.T)}\\text{ K}) \\cdot (${this.formatNumber(s.S)}\\text{ J/K})` },
          { text: "Energía libre de Gibbs calculada:", latex: `G = ${this.formatNumber(res)}\\text{ J}` }
        ]
      },

      // 15. Energía Libre de Helmholtz: A = U - T * S
      'helmholtz_def::A': {
        latex: "A = U - T \\cdot S",
        evaluate: (s) => s.U - (s.T * s.S),
        getSteps: (inp, s, res) => [
          { text: "Potencial de Helmholtz:", latex: "A = U - T \\cdot S" },
          { text: "Sustitución:", latex: `A = (${this.formatNumber(s.U)}\\text{ J}) - (${this.formatNumber(s.T)}\\text{ K}) \\cdot (${this.formatNumber(s.S)}\\text{ J/K})` },
          { text: "Energía libre de Helmholtz calculada:", latex: `A = ${this.formatNumber(res)}\\text{ J}` }
        ]
      }
    };
  }

  /**
   * Resuelve de forma genérica ecuaciones con patrones algebraicos comunes:
   * 1. A - (B + C) = 0   => A = B + C,  B = A - C,  C = A - B
   * 2. X - (Y * Z) = 0   => X = Y * Z,  Y = X / Z,  Z = X / Y
   * 3. E - m * c^2 = 0   => E = m * c^2, m = E / c^2
   */
  genericSolve(eq, targetVar) {
    const expr = eq.expression || '';
    const vars = Object.keys(eq.variables || {});

    // Caso: A - (B + C)
    if (expr.includes(' - (') && expr.includes(' + ')) {
      const parts = expr.split(' - (');
      const lhs = parts[0].trim();
      const rhsParts = parts[1].replace(')', '').split('+').map(p => p.trim());
      const allVars = [lhs, ...rhsParts];

      if (targetVar === lhs) {
        return {
          latex: `${lhs} = ${rhsParts.join(' + ')}`,
          evaluate: (s) => rhsParts.reduce((acc, v) => acc + (s[v] || 0), 0),
          getSteps: (inp, s, res) => [
            { text: "Despeje aditivo:", latex: `${lhs} = ${rhsParts.join(' + ')}` },
            { text: "Resultado numérico:", latex: `${lhs} = ${this.formatNumber(res)}` }
          ]
        };
      } else if (rhsParts.includes(targetVar)) {
        const others = allVars.filter(v => v !== targetVar && v !== lhs);
        const subLatex = others.length > 0 ? ` - ${others.join(' - ')}` : '';
        return {
          latex: `${targetVar} = ${lhs}${subLatex}`,
          evaluate: (s) => {
            let val = s[lhs] || 0;
            for (const o of others) val -= (s[o] || 0);
            return val;
          },
          getSteps: (inp, s, res) => [
            { text: "Despeje algebraico:", latex: `${targetVar} = ${lhs}${subLatex}` },
            { text: "Resultado numérico:", latex: `${targetVar} = ${this.formatNumber(res)}` }
          ]
        };
      }
    }

    // Caso: X - (Y * Z)
    if (expr.includes(' - (') && expr.includes(' * ')) {
      const parts = expr.split(' - (');
      const lhs = parts[0].trim();
      const rhsParts = parts[1].replace(')', '').split('*').map(p => p.trim());

      if (targetVar === lhs) {
        return {
          latex: `${lhs} = ${rhsParts.join(' \\cdot ')}`,
          evaluate: (s) => rhsParts.reduce((acc, v) => acc * (s[v] || 1), 1),
          getSteps: (inp, s, res) => [
            { text: "Despeje multiplicativo:", latex: `${lhs} = ${rhsParts.join(' \\cdot ')}` },
            { text: "Resultado numérico:", latex: `${lhs} = ${this.formatNumber(res)}` }
          ]
        };
      } else if (rhsParts.includes(targetVar)) {
        const other = rhsParts.find(v => v !== targetVar);
        return {
          latex: `${targetVar} = \\frac{${lhs}}{${other}}`,
          evaluate: (s) => (s[lhs] || 0) / (s[other] || 1),
          getSteps: (inp, s, res) => [
            { text: "Despeje fraccionario:", latex: `${targetVar} = \\frac{${lhs}}{${other}}` },
            { text: "Resultado numérico:", latex: `${targetVar} = ${this.formatNumber(res)}` }
          ]
        };
      }
    }

    // Fallback básico
    return {
      latex: `${targetVar} = f(${vars.filter(v => v !== targetVar).join(', ')})`,
      evaluate: (s) => 0,
      getSteps: (inp, s, res) => [
        { text: "Expresión del sistema:", latex: eq.latex || eq.expression }
      ]
    };
  }
}

window.EquationSolver = EquationSolver;
