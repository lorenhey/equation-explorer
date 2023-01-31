"""Exporta el corpus YAML de física a `js/physics-data.js` en formato bilingüe (ES / EN).

Exports the YAML physics corpus to `js/physics-data.js` in bilingual (ES / EN) format.
"""

import json
import os
import re
from equation_explorer.core.registry import Registry

r = Registry()
r.load_from_directory("corpus")
r.validate()

# Enhancing Spanish translations for Quantities
quantity_es = {
    "electric_field": "Campo Eléctrico",
    "magnetic_field": "Campo Magnético",
    "charge": "Carga Eléctrica",
    "current": "Corriente Eléctrica",
    "voltage": "Diferencia de Potencial (Tensión)",
    "resistance": "Resistencia Eléctrica",
    "capacitance": "Capacitancia",
    "inductance": "Inductancia",
    "mass": "Masa",
    "length": "Longitud",
    "radius": "Radio / Distancia Orbital",
    "time": "Tiempo",
    "period": "Período Orbital / Oscilación",
    "velocity": "Velocidad",
    "acceleration": "Aceleración",
    "force": "Fuerza Neta",
    "energy": "Energía",
    "momentum": "Cantidad de Movimiento (Momento)",
    "lorentz_factor": "Factor de Lorentz (γ)",
    "pressure": "Presión Termodinámica",
    "volume": "Volumen",
    "temperature": "Temperatura Absoluta",
    "moles": "Cantidad de Sustancia",
    "internal_energy": "Energía Interna",
    "entropy": "Entropía",
    "enthalpy": "Entalpía",
    "gibbs_free_energy": "Energía Libre de Gibbs",
    "helmholtz_free_energy": "Energía Libre de Helmholtz",
    "heat": "Calor Transferido",
    "work": "Trabajo Termodinámico"
}

# Enhancing Spanish translations for Constants
constant_es = {
    "vacuum_permittivity": "Permitividad del Vacío (ε₀)",
    "vacuum_permeability": "Permeabilidad del Vacío (μ₀)",
    "elementary_charge": "Carga Elemental (e)",
    "G": "Constante de Gravitación Universal (G)",
    "g": "Aceleración de la Gravedad Terrestre (g)",
    "speed_of_light": "Velocidad de la Luz en el Vacío (c)",
    "gas_constant": "Constante Universal de los Gases (R)",
    "boltzmann_constant": "Constante de Boltzmann (k_B)"
}

# Enhancing Spanish translations for Assumptions
assumption_es = {
    "vacuum": ("Vacío", "El sistema no interactúa con un medio material resistivo o dispersivo."),
    "static_fields": ("Campos Estacionarios", "Las derivadas temporales de los campos electrostáticos y magnetostáticos son nulas."),
    "point_mass": ("Masa Puntual", "Las dimensiones espaciales del cuerpo son despreciables frente a las distancias de interacción."),
    "small_angle": ("Pequeñas Oscilaciones", "Aproximación lineal donde sin(θ) ≈ θ para ángulos pequeños (θ << 1 rad)."),
    "circular_orbit": ("Órbita Circular", "Excentricidad orbital e = 0, trayectoria con radio constante."),
    "flat_spacetime": ("Espacio-Tiempo Plano de Minkowski", "Efectos gravitacionales de curvatura son despreciables (Relatividad Especial)."),
    "ideal_gas": ("Gas Ideal", "Partículas puntuales sin volumen propio ni interacciones intermoleculares a distancia."),
    "isothermal": ("Proceso Isotérmico", "La temperatura del sistema termodinámico permanece estrictamente constante (ΔT = 0)."),
    "isobaric": ("Proceso Isobárico", "La presión sobre el sistema permanece constante durante la transformación (ΔP = 0)."),
    "isochoric": ("Proceso Isocórico", "El volumen del sistema permanece constante, con trabajo mecánico de frontera nulo (W = 0)."),
    "adiabatic": ("Proceso Adiabático", "El sistema no intercambia calor con el entorno térmico exterior (Q = 0)."),
    "reversible": ("Transformación Reversible", "Proceso cuasi-estático sin disipación entrópica ni irreversibilidades internas.")
}

# Equation Spanish/English metadata and LaTeX representations
core_latex = {
    "newton.second_law": {
        "es": "Segunda Ley de Newton (Principio Fundamental de la Dinámica)",
        "latex": "F = m \\cdot a",
        "domain": "Mechanics",
        "description": "Establece que la aceleración que experimenta un cuerpo es directamente proporcional a la fuerza neta resultante aplicada e inversamente proporcional a su masa inercial.",
        "description_en": "States that a body's acceleration is directly proportional to the net applied force and inversely proportional to its inertial mass."
    },
    "orbital.centripetal_acceleration": {
        "es": "Aceleración Centrípeta en Movimiento Circular",
        "latex": "a = \\frac{v^2}{r}",
        "domain": "Mechanics",
        "description": "Componente normal de la aceleración dirigida hacia el centro de curvatura en trayectorias circulares de radio r a velocidad tangencial v.",
        "description_en": "Normal component of acceleration directed toward the center of curvature along a circular path of radius r at tangential speed v."
    },
    "orbital.centripetal_force": {
        "es": "Fuerza Centrípeta Resultante",
        "latex": "F = \\frac{m v^2}{r}",
        "domain": "Mechanics",
        "description": "Fuerza resultante requerida para mantener una masa m en órbita circular uniforme de radio r con velocidad tangencial v.",
        "description_en": "Net radial force required to keep a mass m in uniform circular motion of radius r at tangential speed v."
    },
    "gravitation.universal": {
        "es": "Ley de Gravitación Universal de Newton",
        "latex": "F = G \\frac{M m}{r^2}",
        "domain": "Mechanics",
        "description": "Atracción gravitatoria mutua entre dos masas puntuales M y m separadas por una distancia r en el espacio tridimensional.",
        "description_en": "Mutual gravitational attraction between two point masses M and m separated by a distance r."
    },
    "orbital.circular_velocity": {
        "es": "Velocidad Orbital Circular",
        "latex": "v = \\sqrt{\\frac{G M}{r}}",
        "domain": "Mechanics",
        "description": "Velocidad tangencial requerida por un satélite o cuerpo orbitante para mantener una órbita circular estable alrededor de una masa central M.",
        "description_en": "Tangential speed required by an orbiting body to maintain a circular orbit of radius r around a central mass M."
    },
    "orbital.kepler_third": {
        "es": "Tercera Ley de Kepler (Órbita Circular)",
        "latex": "T = 2\\pi \\sqrt{\\frac{r^3}{G M}}",
        "domain": "Mechanics",
        "description": "Relación fundamental entre el período orbital T y el radio de la órbita r alrededor de un cuerpo central de masa M.",
        "description_en": "Fundamental relation between orbital period T and circular orbit radius r around a central mass M."
    },
    "pendulum.period": {
        "es": "Período del Péndulo Simple de Oscilación",
        "latex": "T = 2\\pi \\sqrt{\\frac{L}{g}}",
        "domain": "Mechanics",
        "description": "Período de oscilación armónica de una masa puntual suspendida por una cuerda inextensible de longitud L en presencia de gravedad g, bajo pequeñas oscilaciones.",
        "description_en": "Harmonic oscillation period of a point mass suspended by an inextensible string of length L under gravity g in the small-angle regime."
    },
    "ohms_law": {
        "es": "Ley de Ohm Microscópica y Macroscópica",
        "latex": "V = I \\cdot R",
        "domain": "Electromagnetism",
        "description": "Relación lineal de proporcionalidad directa entre la diferencia de potencial V y la corriente I a través de un conductor con resistencia R.",
        "description_en": "Linear proportionality between voltage drop V and electric current I across a conductor of resistance R."
    },
    "mass_energy_equivalence": {
        "es": "Equivalencia Masa-Energía de Einstein",
        "latex": "E = m \\cdot c^2",
        "domain": "Relativity",
        "description": "Principio fundamental de la relatividad especial que postula que la masa en reposo de un cuerpo equivale intrínsecamente a una reserva de energía de magnitud m c².",
        "description_en": "Principle of special relativity stating that the rest mass m of a body corresponds to a rest energy E = m c²."
    },
    "lorentz_factor_def": {
        "es": "Factor de Lorentz Relativista (γ)",
        "latex": "\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}}",
        "domain": "Relativity",
        "description": "Factor de escala cinemático que cuantifica la dilatación temporal, la contracción de longitud y el incremento de masa relativista a velocidad v respecto a la velocidad de la luz c.",
        "description_en": "Kinematic scaling factor quantifying time dilation, length contraction, and relativistic momentum at speed v relative to the speed of light c."
    },
    "ideal_gas_law": {
        "es": "Ecuación de Estado del Gas Ideal",
        "latex": "P \\cdot V = n \\cdot R \\cdot T",
        "domain": "Thermodynamics",
        "description": "Ecuación de estado clásica que vincula la presión absoluta P, el volumen ocupado V, la cantidad de moles n y la temperatura absoluta T mediante la constante universal de los gases R.",
        "description_en": "Classical equation of state relating absolute pressure P, volume V, amount of substance n, and absolute temperature T via the universal gas constant R."
    },
    "first_law": {
        "es": "Primer Principio de la Termodinámica",
        "latex": "\\Delta U = Q - W",
        "domain": "Thermodynamics",
        "description": "Principio de conservación de la energía para sistemas cerrados: la variación de energía interna ΔU es la diferencia entre el calor neto absorbido Q y el trabajo realizado W.",
        "description_en": "Energy conservation for closed systems: the change in internal energy ΔU equals net heat absorbed Q minus work done W."
    },
    "enthalpy_def": {
        "es": "Definición de Entalpía Termodinámica",
        "latex": "H = U + P \\cdot V",
        "domain": "Thermodynamics",
        "description": "Potencial termodinámico que cuantifica la energía total del sistema incluyendo la energía interna U y el trabajo de flujo necesario para desplazar su entorno P·V.",
        "description_en": "Thermodynamic potential defined as internal energy U plus flow work P·V."
    },
    "gibbs_def": {
        "es": "Energía Libre de Gibbs",
        "latex": "G = H - T \\cdot S",
        "domain": "Thermodynamics",
        "description": "Potencial termodinámico que predice la espontaneidad y equilibrio de reacciones y transformaciones físicas a presión y temperatura constantes.",
        "description_en": "Thermodynamic potential characterizing spontaneity and equilibrium at constant pressure and temperature."
    },
    "helmholtz_def": {
        "es": "Energía Libre de Helmholtz",
        "latex": "A = U - T \\cdot S",
        "domain": "Thermodynamics",
        "description": "Potencial termodinámico que mide el trabajo útil máximo obtenible de un sistema termodinámico cerrado a temperatura y volumen constantes.",
        "description_en": "Thermodynamic potential measuring the maximum useful work obtainable from a closed system at constant temperature and volume."
    }
}

def to_latex_synthetic(expr, eq_id, domain):
    # Converts expressions like 'A_1 - (B_1 + C_1)' or 'X_5 - (Y_5 * Z_5)' into clean LaTeX
    cdot = r" \cdot "
    if "=" in expr:
        lhs, rhs = expr.split("=", 1)
        rhs_clean = rhs.strip().replace("**", "^").replace("*", cdot)
        return f"{lhs.strip()} = {rhs_clean}"
    if " - " in expr:
        parts = expr.split(" - ", 1)
        lhs = parts[0].strip()
        rhs = parts[1].strip()
        if rhs.startswith("(") and rhs.endswith(")"):
            rhs = rhs[1:-1]
        rhs_clean = rhs.replace("**", "^").replace("*", cdot)
        return f"{lhs} = {rhs_clean}"
    clean = expr.replace("**", "^").replace("*", cdot)
    return clean

equations_out = {}
for eq_id, eq in r.equations.items():
    domain = eq.domain
    if not domain or domain == "classical":
        domain = "Mechanics"
    
    eq_dict = eq.model_dump()
    eq_dict["domain"] = domain
    
    if eq_id in core_latex:
        eq_dict["name"]["es"] = core_latex[eq_id]["es"]
        eq_dict["latex"] = core_latex[eq_id]["latex"]
        eq_dict["description"] = core_latex[eq_id]["description"]
        eq_dict["description_en"] = core_latex[eq_id]["description_en"]
    else:
        # Generate Spanish name and latex for derived equations
        if domain == "Electromagnetism":
            num = eq_id.replace("em_eq_", "")
            eq_dict["name"]["es"] = f"Relación Electromagnética Derivada #{num}"
        elif domain == "Thermodynamics":
            num = eq_id.replace("thermo_eq_", "")
            eq_dict["name"]["es"] = f"Ecuación Termodinámica de Estado #{num}"
        elif domain == "Relativity":
            num = eq_id.replace("relativity_eq_", "")
            eq_dict["name"]["es"] = f"Transformación Relativista #{num}"
        else:
            eq_dict["name"]["es"] = eq.name.get("en", eq_id)
            
        eq_dict["latex"] = to_latex_synthetic(eq.expression, eq_id, domain)
        if not eq_dict["description"]:
            src = ", ".join(eq.derives_from) if eq.derives_from else "postulado directo"
            src_en = ", ".join(eq.derives_from) if eq.derives_from else "direct postulate"
            eq_dict["description"] = f"Ecuación computable del dominio {domain}. Deducción estructural a partir de: {src}."
            eq_dict["description_en"] = f"Computable equation in the {domain} domain. Structural derivation from: {src_en}."
        else:
            eq_dict["description_en"] = eq_dict["description"]
            
    equations_out[eq_id] = eq_dict

quantities_out = {}
for q_id, q in r.quantities.items():
    q_dict = q.model_dump()
    if q_id in quantity_es:
        q_dict["name"]["es"] = quantity_es[q_id]
    quantities_out[q_id] = q_dict

constants_out = {}
for c_id, c in r.constants.items():
    c_dict = c.model_dump()
    if c_id in constant_es:
        c_dict["name"]["es"] = constant_es[c_id]
    constants_out[c_id] = c_dict

assumptions_out = {}
for a_id, a in r.assumptions.items():
    a_dict = a.model_dump()
    a_dict["description_en"] = a.description
    if a_id in assumption_es:
        a_dict["name"]["es"] = assumption_es[a_id][0]
        a_dict["description"] = assumption_es[a_id][1]
    assumptions_out[a_id] = a_dict

domains_meta = {
    "Mechanics": {
        "id": "Mechanics",
        "name": "Mecánica Clásica y Gravitación",
        "name_en": "Classical Mechanics and Gravitation",
        "color": "#f59e0b",
        "accent": "#fbbf24",
        "icon": "orbit",
        "description": "Leyes fundamentales de Newton, dinámica de partículas, fuerzas centrales, cinemática rotacional, gravitación universal y órbitas keplerianas.",
        "description_en": "Newton's laws of motion, particle dynamics, central forces, circular kinematics, universal gravitation, and Keplerian orbits."
    },
    "Thermodynamics": {
        "id": "Thermodynamics",
        "name": "Termodinámica y Fenómenos Estadísticos",
        "name_en": "Thermodynamics and Statistical Phenomena",
        "color": "#ef4444",
        "accent": "#f87171",
        "icon": "flame",
        "description": "Principios de la termodinámica, gases ideales, trabajo cuasi-estático, ciclos térmicos, entropía y potenciales termodinámicos (entalpía, Gibbs, Helmholtz).",
        "description_en": "Laws of thermodynamics, ideal gases, quasi-static work, thermal cycles, entropy, and thermodynamic potentials (enthalpy, Gibbs, Helmholtz)."
    },
    "Electromagnetism": {
        "id": "Electromagnetism",
        "name": "Electromagnetismo y Teoría de Circuitos",
        "name_en": "Electromagnetism and Circuit Theory",
        "color": "#06b6d4",
        "accent": "#22d3ee",
        "icon": "zap",
        "description": "Ley de Ohm, electrostática, circuitos resistivos/reactivos, campos eléctricos y magnéticos estacionarios y propagación electromagnética.",
        "description_en": "Ohm's law, electrostatics, resistive and reactive circuits, static electric and magnetic fields, and electromagnetic propagation."
    },
    "Relativity": {
        "id": "Relativity",
        "name": "Relatividad Especial de Einstein",
        "name_en": "Special Relativity",
        "color": "#a855f7",
        "accent": "#c084fc",
        "icon": "clock",
        "description": "Transformaciones de Lorentz, cinemática en espacio-tiempo plano de Minkowski, dilatación temporal, contracción espacial y equivalencia masa-energía.",
        "description_en": "Lorentz transformations, kinematics in flat Minkowski spacetime, time dilation, length contraction, and mass-energy equivalence."
    }
}

presets_data = [
    {
        "id": "preset_centripetal",
        "title": "Fuerza Centrípeta en Dinámica Rotacional",
        "title_en": "Centripetal Force in Rotational Dynamics",
        "domain": "Mechanics",
        "description": "Deduce la fuerza centrípeta F necesaria para mantener una masa en trayectoria circular a partir de su masa, radio y velocidad angular/tangencial.",
        "description_en": "Computes the centripetal force F required to keep a mass on a circular path from its mass, radius, and tangential speed.",
        "knownQuantities": ["mass", "velocity", "radius"],
        "targetQuantity": "force",
        "defaultInputs": {
            "m": 1200.0,
            "v": 25.0,
            "r": 50.0
        },
        "targetFormula": "F = \\frac{m \\cdot v^2}{r}",
        "explanation": "La aceleración normal a = v²/r multiplicada por la masa inercial según la Segunda Ley de Newton resulta en la fuerza centrípeta requerida.",
        "explanation_en": "The normal acceleration a = v²/r multiplied by inertial mass via Newton's Second Law yields the required centripetal force."
    },
    {
        "id": "preset_orbital_kepler",
        "title": "Velocidad Orbital y Período Kepleriano",
        "title_en": "Orbital Velocity and Keplerian Period",
        "domain": "Mechanics",
        "description": "Calcula la velocidad orbital y el período de rotación de un satélite alrededor de un cuerpo masivo combinando la gravitación newtoniana con la fuerza centrípeta.",
        "description_en": "Computes the orbital speed and period of a satellite around a massive body by combining universal gravitation with centripetal force.",
        "knownQuantities": ["mass", "radius"],
        "targetQuantity": "period",
        "defaultInputs": {
            "M": 5.972e24,
            "r": 6778000.0
        },
        "targetFormula": "T = 2\\pi \\sqrt{\\frac{r^3}{G \\cdot M}}",
        "explanation": "Al igualar la fuerza gravitatoria universal F = G·M·m/r² con la fuerza centrípeta m·v²/r, se deduce la velocidad orbital v = √(G·M/r) y de allí el período de Kepler T.",
        "explanation_en": "Equating universal gravitation F = G·M·m/r² with centripetal force m·v²/r yields orbital speed v = √(G·M/r) and Kepler's period T."
    },
    {
        "id": "preset_pendulum",
        "title": "Período del Péndulo Simple de Oscilación",
        "title_en": "Simple Pendulum Oscillation Period",
        "domain": "Mechanics",
        "description": "Calcula el período armónico fundamental de oscilación para un péndulo de longitud dada bajo la hipótesis de pequeñas oscilaciones.",
        "description_en": "Computes the fundamental harmonic oscillation period for a pendulum of given length under the small-angle approximation.",
        "knownQuantities": ["length"],
        "targetQuantity": "period",
        "defaultInputs": {
            "L": 1.0
        },
        "targetFormula": "T = 2\\pi \\sqrt{\\frac{L}{g}}",
        "explanation": "Linealizando la ecuación diferencial del movimiento pendular para sen(θ) ≈ θ, el período depende exclusivamente de la longitud del péndulo y la aceleración de gravedad g.",
        "explanation_en": "Linearizing the pendulum differential equation with sin(θ) ≈ θ makes the period depend only on string length L and standard gravity g."
    },
    {
        "id": "preset_ideal_gas",
        "title": "Presión Termodinámica en Gas Ideal",
        "title_en": "Thermodynamic Pressure in an Ideal Gas",
        "domain": "Thermodynamics",
        "description": "Calcula la presión estática desarrollada por n moles de un gas ideal confinado en un volumen V a una temperatura termodinámica T.",
        "description_en": "Computes the static pressure exerted by n moles of an ideal gas confined in volume V at absolute temperature T.",
        "knownQuantities": ["moles", "temperature", "volume"],
        "targetQuantity": "pressure",
        "defaultInputs": {
            "n": 2.5,
            "T": 298.15,
            "V": 0.05
        },
        "targetFormula": "P = \\frac{n \\cdot R \\cdot T}{V}",
        "explanation": "A partir de la ecuación fundamental P·V = n·R·T con la constante universal de los gases R = 8.31446 J/(mol·K).",
        "explanation_en": "Directly from P·V = n·R·T using the universal gas constant R = 8.31446 J/(mol·K)."
    },
    {
        "id": "preset_lorentz_time",
        "title": "Dilatación Temporal y Factor de Lorentz (γ)",
        "title_en": "Time Dilation and Lorentz Factor (γ)",
        "domain": "Relativity",
        "description": "Calcula el factor de escala relativista γ y el tiempo medido por un observador externo para un fenómeno de duración propia dada a velocidades relativistas.",
        "description_en": "Computes the relativistic Lorentz scaling factor γ for motion at a given fraction of the speed of light.",
        "knownQuantities": ["velocity"],
        "targetQuantity": "lorentz_factor",
        "defaultInputs": {
            "v": 2.4e8
        },
        "targetFormula": "\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}}",
        "explanation": "A velocidades cercanas a la velocidad de la luz c, el intervalo de tiempo transcurrido para un observador exterior se dilata por el factor γ = 1/√(1 - v²/c²).",
        "explanation_en": "At speeds approaching the speed of light c, proper time intervals dilate for an external observer by the factor γ = 1/√(1 - v²/c²)."
    },
    {
        "id": "preset_einstein_energy",
        "title": "Equivalencia Masa-Energía en Reposo",
        "title_en": "Rest Mass-Energy Equivalence",
        "domain": "Relativity",
        "description": "Calcula la liberación teórica total de energía liberada por aniquilación o defecto de masa según la ecuación más célebre de la física.",
        "description_en": "Computes the total rest energy associated with a given mass defect or mass conversion via E = m·c².",
        "knownQuantities": ["mass"],
        "targetQuantity": "energy",
        "defaultInputs": {
            "m": 0.001
        },
        "targetFormula": "E = m \\cdot c^2",
        "explanation": "La conversión de 1 gramo de materia libera aproximadamente 8.98755 × 10¹³ Joules (~21.5 kilotones de TNT equivalente).",
        "explanation_en": "Converting 1 gram of matter corresponds to approximately 8.98755 × 10¹³ Joules (~21.5 kilotons of TNT equivalent)."
    },
    {
        "id": "preset_ohm_joule",
        "title": "Ley de Ohm y Potencia Disipada",
        "title_en": "Ohm's Law and Voltage Drop",
        "domain": "Electromagnetism",
        "description": "Calcula la caída de tensión en bornes de un componente resistivo a partir de la corriente eléctrica inyectada y el valor de su resistencia.",
        "description_en": "Computes the voltage drop across a resistive element from electric current I and electrical resistance R.",
        "knownQuantities": ["current", "resistance"],
        "targetQuantity": "voltage",
        "defaultInputs": {
            "I": 15.0,
            "R": 4.5
        },
        "targetFormula": "V = I \\cdot R",
        "explanation": "La tensión eléctrica resultante es directamente proporcional a la intensidad de corriente multiplicada por la resistencia óhmica del conductor.",
        "explanation_en": "The resulting voltage drop is directly proportional to electric current times the ohmic resistance of the conductor."
    },
    {
        "id": "preset_gibbs_potential",
        "title": "Potencial Termodinámico: Energía Libre de Gibbs",
        "title_en": "Thermodynamic Potential: Gibbs Free Energy",
        "domain": "Thermodynamics",
        "description": "Calcula la variación o valor absoluto de la energía libre de Gibbs G a partir de la entalpía H, la temperatura T y la entropía S.",
        "description_en": "Computes Gibbs free energy G from enthalpy H, absolute temperature T, and entropy S.",
        "knownQuantities": ["enthalpy", "temperature", "entropy"],
        "targetQuantity": "gibbs_free_energy",
        "defaultInputs": {
            "H": 150000.0,
            "T": 350.0,
            "S": 400.0
        },
        "targetFormula": "G = H - T \\cdot S",
        "explanation": "La energía libre de Gibbs cuantifica la energía química y termodinámica libre de un sistema a presión y temperatura constantes.",
        "explanation_en": "Gibbs free energy quantifies the available thermodynamic energy of a system at constant pressure and temperature."
    }
]

js_content = f"""/**
 * EQUATION EXPLORER - Base de Conocimiento Físico Computable / Computable Physics Knowledge Base
 * Autogenerado a partir del corpus formal de física / Auto-generated from the formal physics corpus.
 * Contiene {len(equations_out)} ecuaciones, {len(quantities_out)} magnitudes, {len(constants_out)} constantes y {len(assumptions_out)} hipótesis.
 */

window.PHYSICS_DATA = {{
  metadata: {{
    version: "2.0.0",
    totalEquations: {len(equations_out)},
    totalQuantities: {len(quantities_out)},
    totalConstants: {len(constants_out)},
    totalAssumptions: {len(assumptions_out)},
    generatedAt: "2023-10-18"
  }},
  domains: {json.dumps(domains_meta, ensure_ascii=False, indent=2)},
  quantities: {json.dumps(quantities_out, ensure_ascii=False, indent=2)},
  constants: {json.dumps(constants_out, ensure_ascii=False, indent=2)},
  assumptions: {json.dumps(assumptions_out, ensure_ascii=False, indent=2)},
  equations: {json.dumps(equations_out, ensure_ascii=False, indent=2)},
  presets: {json.dumps(presets_data, ensure_ascii=False, indent=2)}
}};
"""

with open("js/physics-data.js", "w", encoding="utf-8", newline="\r\n") as f:
    f.write(js_content)

print("Exportación completada / Export completed successfully: js/physics-data.js created!")
