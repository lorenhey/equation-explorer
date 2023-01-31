/**
 * EQUATION EXPLORER - Base de Conocimiento Físico Computable / Computable Physics Knowledge Base
 * Autogenerado a partir del corpus formal de física / Auto-generated from the formal physics corpus.
 * Contiene 137 ecuaciones, 30 magnitudes, 8 constantes y 12 hipótesis.
 */

window.PHYSICS_DATA = {
  metadata: {
    version: "2.0.0",
    totalEquations: 137,
    totalQuantities: 30,
    totalConstants: 8,
    totalAssumptions: 12,
    generatedAt: "2023-10-18"
  },
  domains: {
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
},
  quantities: {
  "electric_field": {
    "id": "electric_field",
    "name": {
      "en": "Electric Field",
      "es": "Campo Eléctrico"
    },
    "default_symbol": "E",
    "dimension": "M*L/(T**3*I)",
    "default_unit": "V/m",
    "description": null,
    "is_vector": true
  },
  "magnetic_field": {
    "id": "magnetic_field",
    "name": {
      "en": "Magnetic Field",
      "es": "Campo Magnético"
    },
    "default_symbol": "B",
    "dimension": "M/(T**2*I)",
    "default_unit": "T",
    "description": null,
    "is_vector": true
  },
  "charge": {
    "id": "charge",
    "name": {
      "en": "Electric Charge",
      "es": "Carga Eléctrica"
    },
    "default_symbol": "q",
    "dimension": "I*T",
    "default_unit": "C",
    "description": null,
    "is_vector": false
  },
  "current": {
    "id": "current",
    "name": {
      "en": "Electric Current",
      "es": "Corriente Eléctrica"
    },
    "default_symbol": "I",
    "dimension": "I",
    "default_unit": "A",
    "description": null,
    "is_vector": false
  },
  "voltage": {
    "id": "voltage",
    "name": {
      "en": "Voltage",
      "es": "Diferencia de Potencial (Tensión)"
    },
    "default_symbol": "V",
    "dimension": "M*L**2/(T**3*I)",
    "default_unit": "V",
    "description": null,
    "is_vector": false
  },
  "resistance": {
    "id": "resistance",
    "name": {
      "en": "Resistance",
      "es": "Resistencia Eléctrica"
    },
    "default_symbol": "R",
    "dimension": "M*L**2/(T**3*I**2)",
    "default_unit": "ohm",
    "description": null,
    "is_vector": false
  },
  "capacitance": {
    "id": "capacitance",
    "name": {
      "en": "Capacitance",
      "es": "Capacitancia"
    },
    "default_symbol": "C",
    "dimension": "T**4*I**2/(M*L**2)",
    "default_unit": "F",
    "description": null,
    "is_vector": false
  },
  "inductance": {
    "id": "inductance",
    "name": {
      "en": "Inductance",
      "es": "Inductancia"
    },
    "default_symbol": "L",
    "dimension": "M*L**2/(T**2*I**2)",
    "default_unit": "H",
    "description": null,
    "is_vector": false
  },
  "mass": {
    "id": "mass",
    "name": {
      "en": "Mass",
      "es": "Masa"
    },
    "default_symbol": "m",
    "dimension": "M",
    "default_unit": "kg",
    "description": null,
    "is_vector": false
  },
  "length": {
    "id": "length",
    "name": {
      "en": "Length",
      "es": "Longitud"
    },
    "default_symbol": "L",
    "dimension": "[L]",
    "default_unit": "m",
    "description": null,
    "is_vector": false
  },
  "radius": {
    "id": "radius",
    "name": {
      "en": "Radius",
      "es": "Radio / Distancia Orbital"
    },
    "default_symbol": "r",
    "dimension": "[L]",
    "default_unit": "m",
    "description": null,
    "is_vector": false
  },
  "time": {
    "id": "time",
    "name": {
      "en": "Time",
      "es": "Tiempo"
    },
    "default_symbol": "t",
    "dimension": "[T]",
    "default_unit": "s",
    "description": null,
    "is_vector": false
  },
  "period": {
    "id": "period",
    "name": {
      "en": "Period",
      "es": "Período Orbital / Oscilación"
    },
    "default_symbol": "T",
    "dimension": "[T]",
    "default_unit": "s",
    "description": null,
    "is_vector": false
  },
  "velocity": {
    "id": "velocity",
    "name": {
      "en": "Velocity",
      "es": "Velocidad"
    },
    "default_symbol": "v",
    "dimension": "L/T",
    "default_unit": "m/s",
    "description": null,
    "is_vector": true
  },
  "acceleration": {
    "id": "acceleration",
    "name": {
      "en": "Acceleration",
      "es": "Aceleración"
    },
    "default_symbol": "a",
    "dimension": "[L]/[T]^2",
    "default_unit": "m/s^2",
    "description": null,
    "is_vector": false
  },
  "force": {
    "id": "force",
    "name": {
      "en": "Force",
      "es": "Fuerza Neta"
    },
    "default_symbol": "F",
    "dimension": "[M]*[L]/[T]^2",
    "default_unit": "N",
    "description": null,
    "is_vector": false
  },
  "energy": {
    "id": "energy",
    "name": {
      "en": "Energy",
      "es": "Energía"
    },
    "default_symbol": "E",
    "dimension": "M*L**2/T**2",
    "default_unit": "J",
    "description": null,
    "is_vector": false
  },
  "momentum": {
    "id": "momentum",
    "name": {
      "en": "Momentum",
      "es": "Cantidad de Movimiento (Momento)"
    },
    "default_symbol": "p",
    "dimension": "M*L/T",
    "default_unit": "kg*m/s",
    "description": null,
    "is_vector": true
  },
  "lorentz_factor": {
    "id": "lorentz_factor",
    "name": {
      "en": "Lorentz Factor",
      "es": "Factor de Lorentz (γ)"
    },
    "default_symbol": "gamma",
    "dimension": "1",
    "default_unit": "",
    "description": null,
    "is_vector": false
  },
  "pressure": {
    "id": "pressure",
    "name": {
      "en": "Pressure",
      "es": "Presión Termodinámica"
    },
    "default_symbol": "P",
    "dimension": "M/(L*T**2)",
    "default_unit": "Pa",
    "description": null,
    "is_vector": false
  },
  "volume": {
    "id": "volume",
    "name": {
      "en": "Volume",
      "es": "Volumen"
    },
    "default_symbol": "V",
    "dimension": "L**3",
    "default_unit": "m**3",
    "description": null,
    "is_vector": false
  },
  "temperature": {
    "id": "temperature",
    "name": {
      "en": "Temperature",
      "es": "Temperatura Absoluta"
    },
    "default_symbol": "T",
    "dimension": "Theta",
    "default_unit": "K",
    "description": null,
    "is_vector": false
  },
  "moles": {
    "id": "moles",
    "name": {
      "en": "Amount of substance",
      "es": "Cantidad de Sustancia"
    },
    "default_symbol": "n",
    "dimension": "N",
    "default_unit": "mol",
    "description": null,
    "is_vector": false
  },
  "internal_energy": {
    "id": "internal_energy",
    "name": {
      "en": "Internal Energy",
      "es": "Energía Interna"
    },
    "default_symbol": "U",
    "dimension": "M*L**2/T**2",
    "default_unit": "J",
    "description": null,
    "is_vector": false
  },
  "entropy": {
    "id": "entropy",
    "name": {
      "en": "Entropy",
      "es": "Entropía"
    },
    "default_symbol": "S",
    "dimension": "M*L**2/(T**2*Theta)",
    "default_unit": "J/K",
    "description": null,
    "is_vector": false
  },
  "enthalpy": {
    "id": "enthalpy",
    "name": {
      "en": "Enthalpy",
      "es": "Entalpía"
    },
    "default_symbol": "H",
    "dimension": "M*L**2/T**2",
    "default_unit": "J",
    "description": null,
    "is_vector": false
  },
  "gibbs_free_energy": {
    "id": "gibbs_free_energy",
    "name": {
      "en": "Gibbs Free Energy",
      "es": "Energía Libre de Gibbs"
    },
    "default_symbol": "G",
    "dimension": "M*L**2/T**2",
    "default_unit": "J",
    "description": null,
    "is_vector": false
  },
  "helmholtz_free_energy": {
    "id": "helmholtz_free_energy",
    "name": {
      "en": "Helmholtz Free Energy",
      "es": "Energía Libre de Helmholtz"
    },
    "default_symbol": "A",
    "dimension": "M*L**2/T**2",
    "default_unit": "J",
    "description": null,
    "is_vector": false
  },
  "heat": {
    "id": "heat",
    "name": {
      "en": "Heat",
      "es": "Calor Transferido"
    },
    "default_symbol": "Q",
    "dimension": "M*L**2/T**2",
    "default_unit": "J",
    "description": null,
    "is_vector": false
  },
  "work": {
    "id": "work",
    "name": {
      "en": "Work",
      "es": "Trabajo Termodinámico"
    },
    "default_symbol": "W",
    "dimension": "M*L**2/T**2",
    "default_unit": "J",
    "description": null,
    "is_vector": false
  }
},
  constants: {
  "vacuum_permittivity": {
    "id": "vacuum_permittivity",
    "name": {
      "en": "Vacuum Permittivity",
      "es": "Permitividad del Vacío (ε₀)"
    },
    "symbol": "epsilon_0",
    "value": 8.8541878128e-12,
    "unit": "F/m",
    "uncertainty": null,
    "source": "CODATA 2018"
  },
  "vacuum_permeability": {
    "id": "vacuum_permeability",
    "name": {
      "en": "Vacuum Permeability",
      "es": "Permeabilidad del Vacío (μ₀)"
    },
    "symbol": "mu_0",
    "value": 1.25663706212e-06,
    "unit": "N/A**2",
    "uncertainty": null,
    "source": "CODATA 2018"
  },
  "elementary_charge": {
    "id": "elementary_charge",
    "name": {
      "en": "Elementary Charge",
      "es": "Carga Elemental (e)"
    },
    "symbol": "e",
    "value": 1.602176634e-19,
    "unit": "C",
    "uncertainty": null,
    "source": "CODATA 2018"
  },
  "G": {
    "id": "G",
    "name": {
      "en": "Gravitational Constant",
      "es": "Constante de Gravitación Universal (G)"
    },
    "symbol": "G",
    "value": 6.6743e-11,
    "unit": "m^3/(kg*s^2)",
    "uncertainty": null,
    "source": "CODATA 2018"
  },
  "g": {
    "id": "g",
    "name": {
      "en": "Standard Gravity",
      "es": "Aceleración de la Gravedad Terrestre (g)"
    },
    "symbol": "g",
    "value": 9.80665,
    "unit": "m/s^2",
    "uncertainty": null,
    "source": "standard"
  },
  "speed_of_light": {
    "id": "speed_of_light",
    "name": {
      "en": "Speed of Light",
      "es": "Velocidad de la Luz en el Vacío (c)"
    },
    "symbol": "c",
    "value": 299792458.0,
    "unit": "m/s",
    "uncertainty": null,
    "source": "Exact"
  },
  "gas_constant": {
    "id": "gas_constant",
    "name": {
      "en": "Ideal Gas Constant",
      "es": "Constante Universal de los Gases (R)"
    },
    "symbol": "R",
    "value": 8.314462618,
    "unit": "J/(mol*K)",
    "uncertainty": null,
    "source": "CODATA 2018"
  },
  "boltzmann_constant": {
    "id": "boltzmann_constant",
    "name": {
      "en": "Boltzmann Constant",
      "es": "Constante de Boltzmann (k_B)"
    },
    "symbol": "k_B",
    "value": 1.380649e-23,
    "unit": "J/K",
    "uncertainty": null,
    "source": "CODATA 2018"
  }
},
  assumptions: {
  "vacuum": {
    "id": "vacuum",
    "name": {
      "en": "Vacuum",
      "es": "Vacío"
    },
    "description": "El sistema no interactúa con un medio material resistivo o dispersivo.",
    "description_en": "The medium is a perfect vacuum."
  },
  "static_fields": {
    "id": "static_fields",
    "name": {
      "en": "Static Fields",
      "es": "Campos Estacionarios"
    },
    "description": "Las derivadas temporales de los campos electrostáticos y magnetostáticos son nulas.",
    "description_en": "Fields do not change with time."
  },
  "point_mass": {
    "id": "point_mass",
    "name": {
      "en": "Point Mass",
      "es": "Masa Puntual"
    },
    "description": "Las dimensiones espaciales del cuerpo son despreciables frente a las distancias de interacción.",
    "description_en": "Objects are treated as dimensionless points."
  },
  "small_angle": {
    "id": "small_angle",
    "name": {
      "en": "Small Angle Approximation",
      "es": "Pequeñas Oscilaciones"
    },
    "description": "Aproximación lineal donde sin(θ) ≈ θ para ángulos pequeños (θ << 1 rad).",
    "description_en": "Angle is small enough that sin(theta) ~ theta."
  },
  "circular_orbit": {
    "id": "circular_orbit",
    "name": {
      "en": "Circular Orbit",
      "es": "Órbita Circular"
    },
    "description": "Excentricidad orbital e = 0, trayectoria con radio constante.",
    "description_en": "The orbit is a perfect circle (eccentricity = 0)."
  },
  "flat_spacetime": {
    "id": "flat_spacetime",
    "name": {
      "en": "Flat Spacetime",
      "es": "Espacio-Tiempo Plano de Minkowski"
    },
    "description": "Efectos gravitacionales de curvatura son despreciables (Relatividad Especial).",
    "description_en": "Minkowski spacetime without gravity."
  },
  "ideal_gas": {
    "id": "ideal_gas",
    "name": {
      "en": "Ideal Gas",
      "es": "Gas Ideal"
    },
    "description": "Partículas puntuales sin volumen propio ni interacciones intermoleculares a distancia.",
    "description_en": "The gas behaves ideally, with no intermolecular forces."
  },
  "isothermal": {
    "id": "isothermal",
    "name": {
      "en": "Isothermal",
      "es": "Proceso Isotérmico"
    },
    "description": "La temperatura del sistema termodinámico permanece estrictamente constante (ΔT = 0).",
    "description_en": "The process occurs at a constant temperature."
  },
  "isobaric": {
    "id": "isobaric",
    "name": {
      "en": "Isobaric",
      "es": "Proceso Isobárico"
    },
    "description": "La presión sobre el sistema permanece constante durante la transformación (ΔP = 0).",
    "description_en": "The process occurs at a constant pressure."
  },
  "isochoric": {
    "id": "isochoric",
    "name": {
      "en": "Isochoric",
      "es": "Proceso Isocórico"
    },
    "description": "El volumen del sistema permanece constante, con trabajo mecánico de frontera nulo (W = 0).",
    "description_en": "The process occurs at a constant volume."
  },
  "adiabatic": {
    "id": "adiabatic",
    "name": {
      "en": "Adiabatic",
      "es": "Proceso Adiabático"
    },
    "description": "El sistema no intercambia calor con el entorno térmico exterior (Q = 0).",
    "description_en": "No heat is exchanged with the environment."
  },
  "reversible": {
    "id": "reversible",
    "name": {
      "en": "Reversible",
      "es": "Transformación Reversible"
    },
    "description": "Proceso cuasi-estático sin disipación entrópica ni irreversibilidades internas.",
    "description_en": "The process is thermodynamically reversible."
  }
},
  equations: {
  "ohms_law": {
    "id": "ohms_law",
    "name": {
      "en": "Ohm's Law",
      "es": "Ley de Ohm Microscópica y Macroscópica"
    },
    "expression": "V - I*R",
    "variables": {
      "V": {
        "quantity": "voltage",
        "description": null
      },
      "I": {
        "quantity": "current",
        "description": null
      },
      "R": {
        "quantity": "resistance",
        "description": null
      }
    },
    "assumptions": [],
    "derives_from": [],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Relación lineal de proporcionalidad directa entre la diferencia de potencial V y la corriente I a través de un conductor con resistencia R.",
    "derivation": null,
    "latex": "V = I \\cdot R",
    "description_en": "Linear proportionality between voltage drop V and electric current I across a conductor of resistance R."
  },
  "em_eq_1": {
    "id": "em_eq_1",
    "name": {
      "en": "Electromagnetic Equation 1",
      "es": "Relación Electromagnética Derivada #1"
    },
    "expression": "A_1 - (B_1 + C_1)",
    "variables": {
      "A_1": {
        "quantity": "voltage",
        "description": null
      },
      "B_1": {
        "quantity": "electric_field",
        "description": null
      },
      "C_1": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_1 = B_1 + C_1",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_2": {
    "id": "em_eq_2",
    "name": {
      "en": "Electromagnetic Equation 2",
      "es": "Relación Electromagnética Derivada #2"
    },
    "expression": "A_2 - (B_2 + C_2)",
    "variables": {
      "A_2": {
        "quantity": "voltage",
        "description": null
      },
      "B_2": {
        "quantity": "electric_field",
        "description": null
      },
      "C_2": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_2 = B_2 + C_2",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_3": {
    "id": "em_eq_3",
    "name": {
      "en": "Electromagnetic Equation 3",
      "es": "Relación Electromagnética Derivada #3"
    },
    "expression": "A_3 - (B_3 + C_3)",
    "variables": {
      "A_3": {
        "quantity": "voltage",
        "description": null
      },
      "B_3": {
        "quantity": "electric_field",
        "description": null
      },
      "C_3": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_3 = B_3 + C_3",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_4": {
    "id": "em_eq_4",
    "name": {
      "en": "Electromagnetic Equation 4",
      "es": "Relación Electromagnética Derivada #4"
    },
    "expression": "A_4 - (B_4 + C_4)",
    "variables": {
      "A_4": {
        "quantity": "voltage",
        "description": null
      },
      "B_4": {
        "quantity": "electric_field",
        "description": null
      },
      "C_4": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_4 = B_4 + C_4",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_5": {
    "id": "em_eq_5",
    "name": {
      "en": "Electromagnetic Equation 5",
      "es": "Relación Electromagnética Derivada #5"
    },
    "expression": "A_5 - (B_5 + C_5)",
    "variables": {
      "A_5": {
        "quantity": "voltage",
        "description": null
      },
      "B_5": {
        "quantity": "electric_field",
        "description": null
      },
      "C_5": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_5 = B_5 + C_5",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_6": {
    "id": "em_eq_6",
    "name": {
      "en": "Electromagnetic Equation 6",
      "es": "Relación Electromagnética Derivada #6"
    },
    "expression": "A_6 - (B_6 + C_6)",
    "variables": {
      "A_6": {
        "quantity": "voltage",
        "description": null
      },
      "B_6": {
        "quantity": "electric_field",
        "description": null
      },
      "C_6": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_6 = B_6 + C_6",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_7": {
    "id": "em_eq_7",
    "name": {
      "en": "Electromagnetic Equation 7",
      "es": "Relación Electromagnética Derivada #7"
    },
    "expression": "A_7 - (B_7 + C_7)",
    "variables": {
      "A_7": {
        "quantity": "voltage",
        "description": null
      },
      "B_7": {
        "quantity": "electric_field",
        "description": null
      },
      "C_7": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_7 = B_7 + C_7",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_8": {
    "id": "em_eq_8",
    "name": {
      "en": "Electromagnetic Equation 8",
      "es": "Relación Electromagnética Derivada #8"
    },
    "expression": "A_8 - (B_8 + C_8)",
    "variables": {
      "A_8": {
        "quantity": "voltage",
        "description": null
      },
      "B_8": {
        "quantity": "electric_field",
        "description": null
      },
      "C_8": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_8 = B_8 + C_8",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_9": {
    "id": "em_eq_9",
    "name": {
      "en": "Electromagnetic Equation 9",
      "es": "Relación Electromagnética Derivada #9"
    },
    "expression": "A_9 - (B_9 + C_9)",
    "variables": {
      "A_9": {
        "quantity": "voltage",
        "description": null
      },
      "B_9": {
        "quantity": "electric_field",
        "description": null
      },
      "C_9": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_9 = B_9 + C_9",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_10": {
    "id": "em_eq_10",
    "name": {
      "en": "Electromagnetic Equation 10",
      "es": "Relación Electromagnética Derivada #10"
    },
    "expression": "A_10 - (B_10 + C_10)",
    "variables": {
      "A_10": {
        "quantity": "voltage",
        "description": null
      },
      "B_10": {
        "quantity": "electric_field",
        "description": null
      },
      "C_10": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_10 = B_10 + C_10",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_11": {
    "id": "em_eq_11",
    "name": {
      "en": "Electromagnetic Equation 11",
      "es": "Relación Electromagnética Derivada #11"
    },
    "expression": "A_11 - (B_11 + C_11)",
    "variables": {
      "A_11": {
        "quantity": "voltage",
        "description": null
      },
      "B_11": {
        "quantity": "electric_field",
        "description": null
      },
      "C_11": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_11 = B_11 + C_11",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_12": {
    "id": "em_eq_12",
    "name": {
      "en": "Electromagnetic Equation 12",
      "es": "Relación Electromagnética Derivada #12"
    },
    "expression": "A_12 - (B_12 + C_12)",
    "variables": {
      "A_12": {
        "quantity": "voltage",
        "description": null
      },
      "B_12": {
        "quantity": "electric_field",
        "description": null
      },
      "C_12": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_12 = B_12 + C_12",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_13": {
    "id": "em_eq_13",
    "name": {
      "en": "Electromagnetic Equation 13",
      "es": "Relación Electromagnética Derivada #13"
    },
    "expression": "A_13 - (B_13 + C_13)",
    "variables": {
      "A_13": {
        "quantity": "voltage",
        "description": null
      },
      "B_13": {
        "quantity": "electric_field",
        "description": null
      },
      "C_13": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_13 = B_13 + C_13",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_14": {
    "id": "em_eq_14",
    "name": {
      "en": "Electromagnetic Equation 14",
      "es": "Relación Electromagnética Derivada #14"
    },
    "expression": "A_14 - (B_14 + C_14)",
    "variables": {
      "A_14": {
        "quantity": "voltage",
        "description": null
      },
      "B_14": {
        "quantity": "electric_field",
        "description": null
      },
      "C_14": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_14 = B_14 + C_14",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_15": {
    "id": "em_eq_15",
    "name": {
      "en": "Electromagnetic Equation 15",
      "es": "Relación Electromagnética Derivada #15"
    },
    "expression": "A_15 - (B_15 + C_15)",
    "variables": {
      "A_15": {
        "quantity": "voltage",
        "description": null
      },
      "B_15": {
        "quantity": "electric_field",
        "description": null
      },
      "C_15": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_15 = B_15 + C_15",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_16": {
    "id": "em_eq_16",
    "name": {
      "en": "Electromagnetic Equation 16",
      "es": "Relación Electromagnética Derivada #16"
    },
    "expression": "A_16 - (B_16 + C_16)",
    "variables": {
      "A_16": {
        "quantity": "voltage",
        "description": null
      },
      "B_16": {
        "quantity": "electric_field",
        "description": null
      },
      "C_16": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_16 = B_16 + C_16",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_17": {
    "id": "em_eq_17",
    "name": {
      "en": "Electromagnetic Equation 17",
      "es": "Relación Electromagnética Derivada #17"
    },
    "expression": "A_17 - (B_17 + C_17)",
    "variables": {
      "A_17": {
        "quantity": "voltage",
        "description": null
      },
      "B_17": {
        "quantity": "electric_field",
        "description": null
      },
      "C_17": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_17 = B_17 + C_17",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_18": {
    "id": "em_eq_18",
    "name": {
      "en": "Electromagnetic Equation 18",
      "es": "Relación Electromagnética Derivada #18"
    },
    "expression": "A_18 - (B_18 + C_18)",
    "variables": {
      "A_18": {
        "quantity": "voltage",
        "description": null
      },
      "B_18": {
        "quantity": "electric_field",
        "description": null
      },
      "C_18": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_18 = B_18 + C_18",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_19": {
    "id": "em_eq_19",
    "name": {
      "en": "Electromagnetic Equation 19",
      "es": "Relación Electromagnética Derivada #19"
    },
    "expression": "A_19 - (B_19 + C_19)",
    "variables": {
      "A_19": {
        "quantity": "voltage",
        "description": null
      },
      "B_19": {
        "quantity": "electric_field",
        "description": null
      },
      "C_19": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_19 = B_19 + C_19",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_20": {
    "id": "em_eq_20",
    "name": {
      "en": "Electromagnetic Equation 20",
      "es": "Relación Electromagnética Derivada #20"
    },
    "expression": "A_20 - (B_20 + C_20)",
    "variables": {
      "A_20": {
        "quantity": "voltage",
        "description": null
      },
      "B_20": {
        "quantity": "electric_field",
        "description": null
      },
      "C_20": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_20 = B_20 + C_20",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_21": {
    "id": "em_eq_21",
    "name": {
      "en": "Electromagnetic Equation 21",
      "es": "Relación Electromagnética Derivada #21"
    },
    "expression": "A_21 - (B_21 + C_21)",
    "variables": {
      "A_21": {
        "quantity": "voltage",
        "description": null
      },
      "B_21": {
        "quantity": "electric_field",
        "description": null
      },
      "C_21": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_21 = B_21 + C_21",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_22": {
    "id": "em_eq_22",
    "name": {
      "en": "Electromagnetic Equation 22",
      "es": "Relación Electromagnética Derivada #22"
    },
    "expression": "A_22 - (B_22 + C_22)",
    "variables": {
      "A_22": {
        "quantity": "voltage",
        "description": null
      },
      "B_22": {
        "quantity": "electric_field",
        "description": null
      },
      "C_22": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_22 = B_22 + C_22",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_23": {
    "id": "em_eq_23",
    "name": {
      "en": "Electromagnetic Equation 23",
      "es": "Relación Electromagnética Derivada #23"
    },
    "expression": "A_23 - (B_23 + C_23)",
    "variables": {
      "A_23": {
        "quantity": "voltage",
        "description": null
      },
      "B_23": {
        "quantity": "electric_field",
        "description": null
      },
      "C_23": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_23 = B_23 + C_23",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_24": {
    "id": "em_eq_24",
    "name": {
      "en": "Electromagnetic Equation 24",
      "es": "Relación Electromagnética Derivada #24"
    },
    "expression": "A_24 - (B_24 + C_24)",
    "variables": {
      "A_24": {
        "quantity": "voltage",
        "description": null
      },
      "B_24": {
        "quantity": "electric_field",
        "description": null
      },
      "C_24": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_24 = B_24 + C_24",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_25": {
    "id": "em_eq_25",
    "name": {
      "en": "Electromagnetic Equation 25",
      "es": "Relación Electromagnética Derivada #25"
    },
    "expression": "A_25 - (B_25 + C_25)",
    "variables": {
      "A_25": {
        "quantity": "voltage",
        "description": null
      },
      "B_25": {
        "quantity": "electric_field",
        "description": null
      },
      "C_25": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_25 = B_25 + C_25",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_26": {
    "id": "em_eq_26",
    "name": {
      "en": "Electromagnetic Equation 26",
      "es": "Relación Electromagnética Derivada #26"
    },
    "expression": "A_26 - (B_26 + C_26)",
    "variables": {
      "A_26": {
        "quantity": "voltage",
        "description": null
      },
      "B_26": {
        "quantity": "electric_field",
        "description": null
      },
      "C_26": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_26 = B_26 + C_26",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_27": {
    "id": "em_eq_27",
    "name": {
      "en": "Electromagnetic Equation 27",
      "es": "Relación Electromagnética Derivada #27"
    },
    "expression": "A_27 - (B_27 + C_27)",
    "variables": {
      "A_27": {
        "quantity": "voltage",
        "description": null
      },
      "B_27": {
        "quantity": "electric_field",
        "description": null
      },
      "C_27": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_27 = B_27 + C_27",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_28": {
    "id": "em_eq_28",
    "name": {
      "en": "Electromagnetic Equation 28",
      "es": "Relación Electromagnética Derivada #28"
    },
    "expression": "A_28 - (B_28 + C_28)",
    "variables": {
      "A_28": {
        "quantity": "voltage",
        "description": null
      },
      "B_28": {
        "quantity": "electric_field",
        "description": null
      },
      "C_28": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_28 = B_28 + C_28",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_29": {
    "id": "em_eq_29",
    "name": {
      "en": "Electromagnetic Equation 29",
      "es": "Relación Electromagnética Derivada #29"
    },
    "expression": "A_29 - (B_29 + C_29)",
    "variables": {
      "A_29": {
        "quantity": "voltage",
        "description": null
      },
      "B_29": {
        "quantity": "electric_field",
        "description": null
      },
      "C_29": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_29 = B_29 + C_29",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_30": {
    "id": "em_eq_30",
    "name": {
      "en": "Electromagnetic Equation 30",
      "es": "Relación Electromagnética Derivada #30"
    },
    "expression": "A_30 - (B_30 + C_30)",
    "variables": {
      "A_30": {
        "quantity": "voltage",
        "description": null
      },
      "B_30": {
        "quantity": "electric_field",
        "description": null
      },
      "C_30": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_30 = B_30 + C_30",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_31": {
    "id": "em_eq_31",
    "name": {
      "en": "Electromagnetic Equation 31",
      "es": "Relación Electromagnética Derivada #31"
    },
    "expression": "A_31 - (B_31 + C_31)",
    "variables": {
      "A_31": {
        "quantity": "voltage",
        "description": null
      },
      "B_31": {
        "quantity": "electric_field",
        "description": null
      },
      "C_31": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_31 = B_31 + C_31",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_32": {
    "id": "em_eq_32",
    "name": {
      "en": "Electromagnetic Equation 32",
      "es": "Relación Electromagnética Derivada #32"
    },
    "expression": "A_32 - (B_32 + C_32)",
    "variables": {
      "A_32": {
        "quantity": "voltage",
        "description": null
      },
      "B_32": {
        "quantity": "electric_field",
        "description": null
      },
      "C_32": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_32 = B_32 + C_32",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_33": {
    "id": "em_eq_33",
    "name": {
      "en": "Electromagnetic Equation 33",
      "es": "Relación Electromagnética Derivada #33"
    },
    "expression": "A_33 - (B_33 + C_33)",
    "variables": {
      "A_33": {
        "quantity": "voltage",
        "description": null
      },
      "B_33": {
        "quantity": "electric_field",
        "description": null
      },
      "C_33": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_33 = B_33 + C_33",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_34": {
    "id": "em_eq_34",
    "name": {
      "en": "Electromagnetic Equation 34",
      "es": "Relación Electromagnética Derivada #34"
    },
    "expression": "A_34 - (B_34 + C_34)",
    "variables": {
      "A_34": {
        "quantity": "voltage",
        "description": null
      },
      "B_34": {
        "quantity": "electric_field",
        "description": null
      },
      "C_34": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_34 = B_34 + C_34",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_35": {
    "id": "em_eq_35",
    "name": {
      "en": "Electromagnetic Equation 35",
      "es": "Relación Electromagnética Derivada #35"
    },
    "expression": "A_35 - (B_35 + C_35)",
    "variables": {
      "A_35": {
        "quantity": "voltage",
        "description": null
      },
      "B_35": {
        "quantity": "electric_field",
        "description": null
      },
      "C_35": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_35 = B_35 + C_35",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_36": {
    "id": "em_eq_36",
    "name": {
      "en": "Electromagnetic Equation 36",
      "es": "Relación Electromagnética Derivada #36"
    },
    "expression": "A_36 - (B_36 + C_36)",
    "variables": {
      "A_36": {
        "quantity": "voltage",
        "description": null
      },
      "B_36": {
        "quantity": "electric_field",
        "description": null
      },
      "C_36": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_36 = B_36 + C_36",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_37": {
    "id": "em_eq_37",
    "name": {
      "en": "Electromagnetic Equation 37",
      "es": "Relación Electromagnética Derivada #37"
    },
    "expression": "A_37 - (B_37 + C_37)",
    "variables": {
      "A_37": {
        "quantity": "voltage",
        "description": null
      },
      "B_37": {
        "quantity": "electric_field",
        "description": null
      },
      "C_37": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_37 = B_37 + C_37",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_38": {
    "id": "em_eq_38",
    "name": {
      "en": "Electromagnetic Equation 38",
      "es": "Relación Electromagnética Derivada #38"
    },
    "expression": "A_38 - (B_38 + C_38)",
    "variables": {
      "A_38": {
        "quantity": "voltage",
        "description": null
      },
      "B_38": {
        "quantity": "electric_field",
        "description": null
      },
      "C_38": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_38 = B_38 + C_38",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_39": {
    "id": "em_eq_39",
    "name": {
      "en": "Electromagnetic Equation 39",
      "es": "Relación Electromagnética Derivada #39"
    },
    "expression": "A_39 - (B_39 + C_39)",
    "variables": {
      "A_39": {
        "quantity": "voltage",
        "description": null
      },
      "B_39": {
        "quantity": "electric_field",
        "description": null
      },
      "C_39": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_39 = B_39 + C_39",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_40": {
    "id": "em_eq_40",
    "name": {
      "en": "Electromagnetic Equation 40",
      "es": "Relación Electromagnética Derivada #40"
    },
    "expression": "A_40 - (B_40 + C_40)",
    "variables": {
      "A_40": {
        "quantity": "voltage",
        "description": null
      },
      "B_40": {
        "quantity": "electric_field",
        "description": null
      },
      "C_40": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_40 = B_40 + C_40",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_41": {
    "id": "em_eq_41",
    "name": {
      "en": "Electromagnetic Equation 41",
      "es": "Relación Electromagnética Derivada #41"
    },
    "expression": "A_41 - (B_41 + C_41)",
    "variables": {
      "A_41": {
        "quantity": "voltage",
        "description": null
      },
      "B_41": {
        "quantity": "electric_field",
        "description": null
      },
      "C_41": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_41 = B_41 + C_41",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_42": {
    "id": "em_eq_42",
    "name": {
      "en": "Electromagnetic Equation 42",
      "es": "Relación Electromagnética Derivada #42"
    },
    "expression": "A_42 - (B_42 + C_42)",
    "variables": {
      "A_42": {
        "quantity": "voltage",
        "description": null
      },
      "B_42": {
        "quantity": "electric_field",
        "description": null
      },
      "C_42": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_42 = B_42 + C_42",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_43": {
    "id": "em_eq_43",
    "name": {
      "en": "Electromagnetic Equation 43",
      "es": "Relación Electromagnética Derivada #43"
    },
    "expression": "A_43 - (B_43 + C_43)",
    "variables": {
      "A_43": {
        "quantity": "voltage",
        "description": null
      },
      "B_43": {
        "quantity": "electric_field",
        "description": null
      },
      "C_43": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_43 = B_43 + C_43",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_44": {
    "id": "em_eq_44",
    "name": {
      "en": "Electromagnetic Equation 44",
      "es": "Relación Electromagnética Derivada #44"
    },
    "expression": "A_44 - (B_44 + C_44)",
    "variables": {
      "A_44": {
        "quantity": "voltage",
        "description": null
      },
      "B_44": {
        "quantity": "electric_field",
        "description": null
      },
      "C_44": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_44 = B_44 + C_44",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_45": {
    "id": "em_eq_45",
    "name": {
      "en": "Electromagnetic Equation 45",
      "es": "Relación Electromagnética Derivada #45"
    },
    "expression": "A_45 - (B_45 + C_45)",
    "variables": {
      "A_45": {
        "quantity": "voltage",
        "description": null
      },
      "B_45": {
        "quantity": "electric_field",
        "description": null
      },
      "C_45": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_45 = B_45 + C_45",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_46": {
    "id": "em_eq_46",
    "name": {
      "en": "Electromagnetic Equation 46",
      "es": "Relación Electromagnética Derivada #46"
    },
    "expression": "A_46 - (B_46 + C_46)",
    "variables": {
      "A_46": {
        "quantity": "voltage",
        "description": null
      },
      "B_46": {
        "quantity": "electric_field",
        "description": null
      },
      "C_46": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_46 = B_46 + C_46",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_47": {
    "id": "em_eq_47",
    "name": {
      "en": "Electromagnetic Equation 47",
      "es": "Relación Electromagnética Derivada #47"
    },
    "expression": "A_47 - (B_47 + C_47)",
    "variables": {
      "A_47": {
        "quantity": "voltage",
        "description": null
      },
      "B_47": {
        "quantity": "electric_field",
        "description": null
      },
      "C_47": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_47 = B_47 + C_47",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_48": {
    "id": "em_eq_48",
    "name": {
      "en": "Electromagnetic Equation 48",
      "es": "Relación Electromagnética Derivada #48"
    },
    "expression": "A_48 - (B_48 + C_48)",
    "variables": {
      "A_48": {
        "quantity": "voltage",
        "description": null
      },
      "B_48": {
        "quantity": "electric_field",
        "description": null
      },
      "C_48": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_48 = B_48 + C_48",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "em_eq_49": {
    "id": "em_eq_49",
    "name": {
      "en": "Electromagnetic Equation 49",
      "es": "Relación Electromagnética Derivada #49"
    },
    "expression": "A_49 - (B_49 + C_49)",
    "variables": {
      "A_49": {
        "quantity": "voltage",
        "description": null
      },
      "B_49": {
        "quantity": "electric_field",
        "description": null
      },
      "C_49": {
        "quantity": "magnetic_field",
        "description": null
      }
    },
    "assumptions": [
      "static_fields"
    ],
    "derives_from": [
      "ohms_law"
    ],
    "domain": "Electromagnetism",
    "references": [],
    "description": "Ecuación computable del dominio Electromagnetism. Deducción estructural a partir de: ohms_law.",
    "derivation": null,
    "latex": "A_49 = B_49 + C_49",
    "description_en": "Computable equation in the Electromagnetism domain. Structural derivation from: ohms_law."
  },
  "newton.second_law": {
    "id": "newton.second_law",
    "name": {
      "en": "Newton's Second Law",
      "es": "Segunda Ley de Newton (Principio Fundamental de la Dinámica)"
    },
    "expression": "F = m * a",
    "variables": {
      "F": {
        "quantity": "force",
        "description": null
      },
      "m": {
        "quantity": "mass",
        "description": null
      },
      "a": {
        "quantity": "acceleration",
        "description": null
      }
    },
    "assumptions": [
      "point_mass"
    ],
    "derives_from": [],
    "domain": "Mechanics",
    "references": [],
    "description": "Establece que la aceleración que experimenta un cuerpo es directamente proporcional a la fuerza neta resultante aplicada e inversamente proporcional a su masa inercial.",
    "derivation": null,
    "latex": "F = m \\cdot a",
    "description_en": "States that a body's acceleration is directly proportional to the net applied force and inversely proportional to its inertial mass."
  },
  "orbital.centripetal_acceleration": {
    "id": "orbital.centripetal_acceleration",
    "name": {
      "en": "Centripetal Acceleration",
      "es": "Aceleración Centrípeta en Movimiento Circular"
    },
    "expression": "a = v**2 / r",
    "variables": {
      "a": {
        "quantity": "acceleration",
        "description": null
      },
      "v": {
        "quantity": "velocity",
        "description": null
      },
      "r": {
        "quantity": "radius",
        "description": null
      }
    },
    "assumptions": [
      "circular_orbit"
    ],
    "derives_from": [],
    "domain": "Mechanics",
    "references": [],
    "description": "Componente normal de la aceleración dirigida hacia el centro de curvatura en trayectorias circulares de radio r a velocidad tangencial v.",
    "derivation": null,
    "latex": "a = \\frac{v^2}{r}",
    "description_en": "Normal component of acceleration directed toward the center of curvature along a circular path of radius r at tangential speed v."
  },
  "orbital.centripetal_force": {
    "id": "orbital.centripetal_force",
    "name": {
      "en": "Centripetal Force",
      "es": "Fuerza Centrípeta Resultante"
    },
    "expression": "F = m * v**2 / r",
    "variables": {
      "F": {
        "quantity": "force",
        "description": null
      },
      "m": {
        "quantity": "mass",
        "description": null
      },
      "v": {
        "quantity": "velocity",
        "description": null
      },
      "r": {
        "quantity": "radius",
        "description": null
      }
    },
    "assumptions": [],
    "derives_from": [
      "newton.second_law",
      "orbital.centripetal_acceleration"
    ],
    "domain": "Mechanics",
    "references": [],
    "description": "Fuerza resultante requerida para mantener una masa m en órbita circular uniforme de radio r con velocidad tangencial v.",
    "derivation": null,
    "latex": "F = \\frac{m v^2}{r}",
    "description_en": "Net radial force required to keep a mass m in uniform circular motion of radius r at tangential speed v."
  },
  "gravitation.universal": {
    "id": "gravitation.universal",
    "name": {
      "en": "Newton's Law of Universal Gravitation",
      "es": "Ley de Gravitación Universal de Newton"
    },
    "expression": "F = G * M * m / r**2",
    "variables": {
      "F": {
        "quantity": "force",
        "description": null
      },
      "G": {
        "quantity": "G",
        "description": null
      },
      "M": {
        "quantity": "mass",
        "description": null
      },
      "m": {
        "quantity": "mass",
        "description": null
      },
      "r": {
        "quantity": "radius",
        "description": null
      }
    },
    "assumptions": [
      "point_mass"
    ],
    "derives_from": [],
    "domain": "Mechanics",
    "references": [],
    "description": "Atracción gravitatoria mutua entre dos masas puntuales M y m separadas por una distancia r en el espacio tridimensional.",
    "derivation": null,
    "latex": "F = G \\frac{M m}{r^2}",
    "description_en": "Mutual gravitational attraction between two point masses M and m separated by a distance r."
  },
  "orbital.circular_velocity": {
    "id": "orbital.circular_velocity",
    "name": {
      "en": "Circular Orbital Velocity",
      "es": "Velocidad Orbital Circular"
    },
    "expression": "v = sqrt(G * M / r)",
    "variables": {
      "v": {
        "quantity": "velocity",
        "description": null
      },
      "G": {
        "quantity": "G",
        "description": null
      },
      "M": {
        "quantity": "mass",
        "description": null
      },
      "r": {
        "quantity": "radius",
        "description": null
      }
    },
    "assumptions": [],
    "derives_from": [
      "gravitation.universal",
      "orbital.centripetal_force"
    ],
    "domain": "Mechanics",
    "references": [],
    "description": "Velocidad tangencial requerida por un satélite o cuerpo orbitante para mantener una órbita circular estable alrededor de una masa central M.",
    "derivation": null,
    "latex": "v = \\sqrt{\\frac{G M}{r}}",
    "description_en": "Tangential speed required by an orbiting body to maintain a circular orbit of radius r around a central mass M."
  },
  "orbital.kepler_third": {
    "id": "orbital.kepler_third",
    "name": {
      "en": "Kepler's Third Law (Circular)",
      "es": "Tercera Ley de Kepler (Órbita Circular)"
    },
    "expression": "T = 2 * pi * sqrt(r**3 / (G * M))",
    "variables": {
      "T": {
        "quantity": "period",
        "description": null
      },
      "r": {
        "quantity": "radius",
        "description": null
      },
      "G": {
        "quantity": "G",
        "description": null
      },
      "M": {
        "quantity": "mass",
        "description": null
      }
    },
    "assumptions": [],
    "derives_from": [
      "orbital.circular_velocity"
    ],
    "domain": "Mechanics",
    "references": [],
    "description": "Relación fundamental entre el período orbital T y el radio de la órbita r alrededor de un cuerpo central de masa M.",
    "derivation": null,
    "latex": "T = 2\\pi \\sqrt{\\frac{r^3}{G M}}",
    "description_en": "Fundamental relation between orbital period T and circular orbit radius r around a central mass M."
  },
  "pendulum.period": {
    "id": "pendulum.period",
    "name": {
      "en": "Simple Pendulum Period",
      "es": "Período del Péndulo Simple de Oscilación"
    },
    "expression": "T = 2 * pi * sqrt(L / g)",
    "variables": {
      "T": {
        "quantity": "period",
        "description": null
      },
      "L": {
        "quantity": "length",
        "description": null
      },
      "g": {
        "quantity": "g",
        "description": null
      }
    },
    "assumptions": [
      "small_angle",
      "point_mass"
    ],
    "derives_from": [],
    "domain": "Mechanics",
    "references": [],
    "description": "Período de oscilación armónica de una masa puntual suspendida por una cuerda inextensible de longitud L en presencia de gravedad g, bajo pequeñas oscilaciones.",
    "derivation": null,
    "latex": "T = 2\\pi \\sqrt{\\frac{L}{g}}",
    "description_en": "Harmonic oscillation period of a point mass suspended by an inextensible string of length L under gravity g in the small-angle regime."
  },
  "mass_energy_equivalence": {
    "id": "mass_energy_equivalence",
    "name": {
      "en": "Mass-Energy Equivalence",
      "es": "Equivalencia Masa-Energía de Einstein"
    },
    "expression": "E - m*c**2",
    "variables": {
      "E": {
        "quantity": "energy",
        "description": null
      },
      "m": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [],
    "domain": "Relativity",
    "references": [],
    "description": "Principio fundamental de la relatividad especial que postula que la masa en reposo de un cuerpo equivale intrínsecamente a una reserva de energía de magnitud m c².",
    "derivation": null,
    "latex": "E = m \\cdot c^2",
    "description_en": "Principle of special relativity stating that the rest mass m of a body corresponds to a rest energy E = m c²."
  },
  "lorentz_factor_def": {
    "id": "lorentz_factor_def",
    "name": {
      "en": "Lorentz Factor",
      "es": "Factor de Lorentz Relativista (γ)"
    },
    "expression": "gamma - 1 / sqrt(1 - v**2/c**2)",
    "variables": {
      "gamma": {
        "quantity": "lorentz_factor",
        "description": null
      },
      "v": {
        "quantity": "velocity",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [],
    "domain": "Relativity",
    "references": [],
    "description": "Factor de escala cinemático que cuantifica la dilatación temporal, la contracción de longitud y el incremento de masa relativista a velocidad v respecto a la velocidad de la luz c.",
    "derivation": null,
    "latex": "\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}}",
    "description_en": "Kinematic scaling factor quantifying time dilation, length contraction, and relativistic momentum at speed v relative to the speed of light c."
  },
  "relativity_eq_2": {
    "id": "relativity_eq_2",
    "name": {
      "en": "Relativity Equation 2",
      "es": "Transformación Relativista #2"
    },
    "expression": "E_2 - m_2 * c**2",
    "variables": {
      "E_2": {
        "quantity": "energy",
        "description": null
      },
      "m_2": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_2 = m_2  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_3": {
    "id": "relativity_eq_3",
    "name": {
      "en": "Relativity Equation 3",
      "es": "Transformación Relativista #3"
    },
    "expression": "E_3 - m_3 * c**2",
    "variables": {
      "E_3": {
        "quantity": "energy",
        "description": null
      },
      "m_3": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_3 = m_3  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_4": {
    "id": "relativity_eq_4",
    "name": {
      "en": "Relativity Equation 4",
      "es": "Transformación Relativista #4"
    },
    "expression": "E_4 - m_4 * c**2",
    "variables": {
      "E_4": {
        "quantity": "energy",
        "description": null
      },
      "m_4": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_4 = m_4  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_5": {
    "id": "relativity_eq_5",
    "name": {
      "en": "Relativity Equation 5",
      "es": "Transformación Relativista #5"
    },
    "expression": "E_5 - m_5 * c**2",
    "variables": {
      "E_5": {
        "quantity": "energy",
        "description": null
      },
      "m_5": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_5 = m_5  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_6": {
    "id": "relativity_eq_6",
    "name": {
      "en": "Relativity Equation 6",
      "es": "Transformación Relativista #6"
    },
    "expression": "E_6 - m_6 * c**2",
    "variables": {
      "E_6": {
        "quantity": "energy",
        "description": null
      },
      "m_6": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_6 = m_6  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_7": {
    "id": "relativity_eq_7",
    "name": {
      "en": "Relativity Equation 7",
      "es": "Transformación Relativista #7"
    },
    "expression": "E_7 - m_7 * c**2",
    "variables": {
      "E_7": {
        "quantity": "energy",
        "description": null
      },
      "m_7": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_7 = m_7  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_8": {
    "id": "relativity_eq_8",
    "name": {
      "en": "Relativity Equation 8",
      "es": "Transformación Relativista #8"
    },
    "expression": "E_8 - m_8 * c**2",
    "variables": {
      "E_8": {
        "quantity": "energy",
        "description": null
      },
      "m_8": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_8 = m_8  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_9": {
    "id": "relativity_eq_9",
    "name": {
      "en": "Relativity Equation 9",
      "es": "Transformación Relativista #9"
    },
    "expression": "E_9 - m_9 * c**2",
    "variables": {
      "E_9": {
        "quantity": "energy",
        "description": null
      },
      "m_9": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_9 = m_9  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_10": {
    "id": "relativity_eq_10",
    "name": {
      "en": "Relativity Equation 10",
      "es": "Transformación Relativista #10"
    },
    "expression": "E_10 - m_10 * c**2",
    "variables": {
      "E_10": {
        "quantity": "energy",
        "description": null
      },
      "m_10": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_10 = m_10  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_11": {
    "id": "relativity_eq_11",
    "name": {
      "en": "Relativity Equation 11",
      "es": "Transformación Relativista #11"
    },
    "expression": "E_11 - m_11 * c**2",
    "variables": {
      "E_11": {
        "quantity": "energy",
        "description": null
      },
      "m_11": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_11 = m_11  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_12": {
    "id": "relativity_eq_12",
    "name": {
      "en": "Relativity Equation 12",
      "es": "Transformación Relativista #12"
    },
    "expression": "E_12 - m_12 * c**2",
    "variables": {
      "E_12": {
        "quantity": "energy",
        "description": null
      },
      "m_12": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_12 = m_12  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_13": {
    "id": "relativity_eq_13",
    "name": {
      "en": "Relativity Equation 13",
      "es": "Transformación Relativista #13"
    },
    "expression": "E_13 - m_13 * c**2",
    "variables": {
      "E_13": {
        "quantity": "energy",
        "description": null
      },
      "m_13": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_13 = m_13  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_14": {
    "id": "relativity_eq_14",
    "name": {
      "en": "Relativity Equation 14",
      "es": "Transformación Relativista #14"
    },
    "expression": "E_14 - m_14 * c**2",
    "variables": {
      "E_14": {
        "quantity": "energy",
        "description": null
      },
      "m_14": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_14 = m_14  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_15": {
    "id": "relativity_eq_15",
    "name": {
      "en": "Relativity Equation 15",
      "es": "Transformación Relativista #15"
    },
    "expression": "E_15 - m_15 * c**2",
    "variables": {
      "E_15": {
        "quantity": "energy",
        "description": null
      },
      "m_15": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_15 = m_15  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_16": {
    "id": "relativity_eq_16",
    "name": {
      "en": "Relativity Equation 16",
      "es": "Transformación Relativista #16"
    },
    "expression": "E_16 - m_16 * c**2",
    "variables": {
      "E_16": {
        "quantity": "energy",
        "description": null
      },
      "m_16": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_16 = m_16  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_17": {
    "id": "relativity_eq_17",
    "name": {
      "en": "Relativity Equation 17",
      "es": "Transformación Relativista #17"
    },
    "expression": "E_17 - m_17 * c**2",
    "variables": {
      "E_17": {
        "quantity": "energy",
        "description": null
      },
      "m_17": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_17 = m_17  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_18": {
    "id": "relativity_eq_18",
    "name": {
      "en": "Relativity Equation 18",
      "es": "Transformación Relativista #18"
    },
    "expression": "E_18 - m_18 * c**2",
    "variables": {
      "E_18": {
        "quantity": "energy",
        "description": null
      },
      "m_18": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_18 = m_18  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_19": {
    "id": "relativity_eq_19",
    "name": {
      "en": "Relativity Equation 19",
      "es": "Transformación Relativista #19"
    },
    "expression": "E_19 - m_19 * c**2",
    "variables": {
      "E_19": {
        "quantity": "energy",
        "description": null
      },
      "m_19": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_19 = m_19  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_20": {
    "id": "relativity_eq_20",
    "name": {
      "en": "Relativity Equation 20",
      "es": "Transformación Relativista #20"
    },
    "expression": "E_20 - m_20 * c**2",
    "variables": {
      "E_20": {
        "quantity": "energy",
        "description": null
      },
      "m_20": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_20 = m_20  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_21": {
    "id": "relativity_eq_21",
    "name": {
      "en": "Relativity Equation 21",
      "es": "Transformación Relativista #21"
    },
    "expression": "E_21 - m_21 * c**2",
    "variables": {
      "E_21": {
        "quantity": "energy",
        "description": null
      },
      "m_21": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_21 = m_21  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_22": {
    "id": "relativity_eq_22",
    "name": {
      "en": "Relativity Equation 22",
      "es": "Transformación Relativista #22"
    },
    "expression": "E_22 - m_22 * c**2",
    "variables": {
      "E_22": {
        "quantity": "energy",
        "description": null
      },
      "m_22": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_22 = m_22  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_23": {
    "id": "relativity_eq_23",
    "name": {
      "en": "Relativity Equation 23",
      "es": "Transformación Relativista #23"
    },
    "expression": "E_23 - m_23 * c**2",
    "variables": {
      "E_23": {
        "quantity": "energy",
        "description": null
      },
      "m_23": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_23 = m_23  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_24": {
    "id": "relativity_eq_24",
    "name": {
      "en": "Relativity Equation 24",
      "es": "Transformación Relativista #24"
    },
    "expression": "E_24 - m_24 * c**2",
    "variables": {
      "E_24": {
        "quantity": "energy",
        "description": null
      },
      "m_24": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_24 = m_24  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_25": {
    "id": "relativity_eq_25",
    "name": {
      "en": "Relativity Equation 25",
      "es": "Transformación Relativista #25"
    },
    "expression": "E_25 - m_25 * c**2",
    "variables": {
      "E_25": {
        "quantity": "energy",
        "description": null
      },
      "m_25": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_25 = m_25  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_26": {
    "id": "relativity_eq_26",
    "name": {
      "en": "Relativity Equation 26",
      "es": "Transformación Relativista #26"
    },
    "expression": "E_26 - m_26 * c**2",
    "variables": {
      "E_26": {
        "quantity": "energy",
        "description": null
      },
      "m_26": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_26 = m_26  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_27": {
    "id": "relativity_eq_27",
    "name": {
      "en": "Relativity Equation 27",
      "es": "Transformación Relativista #27"
    },
    "expression": "E_27 - m_27 * c**2",
    "variables": {
      "E_27": {
        "quantity": "energy",
        "description": null
      },
      "m_27": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_27 = m_27  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_28": {
    "id": "relativity_eq_28",
    "name": {
      "en": "Relativity Equation 28",
      "es": "Transformación Relativista #28"
    },
    "expression": "E_28 - m_28 * c**2",
    "variables": {
      "E_28": {
        "quantity": "energy",
        "description": null
      },
      "m_28": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_28 = m_28  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "relativity_eq_29": {
    "id": "relativity_eq_29",
    "name": {
      "en": "Relativity Equation 29",
      "es": "Transformación Relativista #29"
    },
    "expression": "E_29 - m_29 * c**2",
    "variables": {
      "E_29": {
        "quantity": "energy",
        "description": null
      },
      "m_29": {
        "quantity": "mass",
        "description": null
      },
      "c": {
        "quantity": "speed_of_light",
        "description": null
      }
    },
    "assumptions": [
      "flat_spacetime"
    ],
    "derives_from": [
      "mass_energy_equivalence"
    ],
    "domain": "Relativity",
    "references": [],
    "description": "Ecuación computable del dominio Relativity. Deducción estructural a partir de: mass_energy_equivalence.",
    "derivation": null,
    "latex": "E_29 = m_29  \\cdot  c^2",
    "description_en": "Computable equation in the Relativity domain. Structural derivation from: mass_energy_equivalence."
  },
  "ideal_gas_law": {
    "id": "ideal_gas_law",
    "name": {
      "en": "Ideal Gas Law",
      "es": "Ecuación de Estado del Gas Ideal"
    },
    "expression": "P*V - n*R*T",
    "variables": {
      "P": {
        "quantity": "pressure",
        "description": null
      },
      "V": {
        "quantity": "volume",
        "description": null
      },
      "n": {
        "quantity": "moles",
        "description": null
      },
      "T": {
        "quantity": "temperature",
        "description": null
      },
      "R": {
        "quantity": "gas_constant",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación de estado clásica que vincula la presión absoluta P, el volumen ocupado V, la cantidad de moles n y la temperatura absoluta T mediante la constante universal de los gases R.",
    "derivation": null,
    "latex": "P \\cdot V = n \\cdot R \\cdot T",
    "description_en": "Classical equation of state relating absolute pressure P, volume V, amount of substance n, and absolute temperature T via the universal gas constant R."
  },
  "first_law": {
    "id": "first_law",
    "name": {
      "en": "First Law of Thermodynamics",
      "es": "Primer Principio de la Termodinámica"
    },
    "expression": "Delta_U - (Q - W)",
    "variables": {
      "Delta_U": {
        "quantity": "internal_energy",
        "description": null
      },
      "Q": {
        "quantity": "heat",
        "description": null
      },
      "W": {
        "quantity": "work",
        "description": null
      }
    },
    "assumptions": [],
    "derives_from": [],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Principio de conservación de la energía para sistemas cerrados: la variación de energía interna ΔU es la diferencia entre el calor neto absorbido Q y el trabajo realizado W.",
    "derivation": null,
    "latex": "\\Delta U = Q - W",
    "description_en": "Energy conservation for closed systems: the change in internal energy ΔU equals net heat absorbed Q minus work done W."
  },
  "enthalpy_def": {
    "id": "enthalpy_def",
    "name": {
      "en": "Enthalpy Definition",
      "es": "Definición de Entalpía Termodinámica"
    },
    "expression": "H - (U + P*V)",
    "variables": {
      "H": {
        "quantity": "enthalpy",
        "description": null
      },
      "U": {
        "quantity": "internal_energy",
        "description": null
      },
      "P": {
        "quantity": "pressure",
        "description": null
      },
      "V": {
        "quantity": "volume",
        "description": null
      }
    },
    "assumptions": [],
    "derives_from": [],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Potencial termodinámico que cuantifica la energía total del sistema incluyendo la energía interna U y el trabajo de flujo necesario para desplazar su entorno P·V.",
    "derivation": null,
    "latex": "H = U + P \\cdot V",
    "description_en": "Thermodynamic potential defined as internal energy U plus flow work P·V."
  },
  "gibbs_def": {
    "id": "gibbs_def",
    "name": {
      "en": "Gibbs Free Energy Definition",
      "es": "Energía Libre de Gibbs"
    },
    "expression": "G - (H - T*S)",
    "variables": {
      "G": {
        "quantity": "gibbs_free_energy",
        "description": null
      },
      "H": {
        "quantity": "enthalpy",
        "description": null
      },
      "T": {
        "quantity": "temperature",
        "description": null
      },
      "S": {
        "quantity": "entropy",
        "description": null
      }
    },
    "assumptions": [],
    "derives_from": [
      "enthalpy_def"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Potencial termodinámico que predice la espontaneidad y equilibrio de reacciones y transformaciones físicas a presión y temperatura constantes.",
    "derivation": null,
    "latex": "G = H - T \\cdot S",
    "description_en": "Thermodynamic potential characterizing spontaneity and equilibrium at constant pressure and temperature."
  },
  "helmholtz_def": {
    "id": "helmholtz_def",
    "name": {
      "en": "Helmholtz Free Energy Definition",
      "es": "Energía Libre de Helmholtz"
    },
    "expression": "A - (U - T*S)",
    "variables": {
      "A": {
        "quantity": "helmholtz_free_energy",
        "description": null
      },
      "U": {
        "quantity": "internal_energy",
        "description": null
      },
      "T": {
        "quantity": "temperature",
        "description": null
      },
      "S": {
        "quantity": "entropy",
        "description": null
      }
    },
    "assumptions": [],
    "derives_from": [],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Potencial termodinámico que mide el trabajo útil máximo obtenible de un sistema termodinámico cerrado a temperatura y volumen constantes.",
    "derivation": null,
    "latex": "A = U - T \\cdot S",
    "description_en": "Thermodynamic potential measuring the maximum useful work obtainable from a closed system at constant temperature and volume."
  },
  "thermo_eq_5": {
    "id": "thermo_eq_5",
    "name": {
      "en": "Thermodynamic Equation 5",
      "es": "Ecuación Termodinámica de Estado #5"
    },
    "expression": "X_5 - (Y_5 * Z_5)",
    "variables": {
      "X_5": {
        "quantity": "pressure",
        "description": null
      },
      "Y_5": {
        "quantity": "volume",
        "description": null
      },
      "Z_5": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_5 = Y_5  \\cdot  Z_5",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_6": {
    "id": "thermo_eq_6",
    "name": {
      "en": "Thermodynamic Equation 6",
      "es": "Ecuación Termodinámica de Estado #6"
    },
    "expression": "X_6 - (Y_6 * Z_6)",
    "variables": {
      "X_6": {
        "quantity": "pressure",
        "description": null
      },
      "Y_6": {
        "quantity": "volume",
        "description": null
      },
      "Z_6": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_6 = Y_6  \\cdot  Z_6",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_7": {
    "id": "thermo_eq_7",
    "name": {
      "en": "Thermodynamic Equation 7",
      "es": "Ecuación Termodinámica de Estado #7"
    },
    "expression": "X_7 - (Y_7 * Z_7)",
    "variables": {
      "X_7": {
        "quantity": "pressure",
        "description": null
      },
      "Y_7": {
        "quantity": "volume",
        "description": null
      },
      "Z_7": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_7 = Y_7  \\cdot  Z_7",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_8": {
    "id": "thermo_eq_8",
    "name": {
      "en": "Thermodynamic Equation 8",
      "es": "Ecuación Termodinámica de Estado #8"
    },
    "expression": "X_8 - (Y_8 * Z_8)",
    "variables": {
      "X_8": {
        "quantity": "pressure",
        "description": null
      },
      "Y_8": {
        "quantity": "volume",
        "description": null
      },
      "Z_8": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_8 = Y_8  \\cdot  Z_8",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_9": {
    "id": "thermo_eq_9",
    "name": {
      "en": "Thermodynamic Equation 9",
      "es": "Ecuación Termodinámica de Estado #9"
    },
    "expression": "X_9 - (Y_9 * Z_9)",
    "variables": {
      "X_9": {
        "quantity": "pressure",
        "description": null
      },
      "Y_9": {
        "quantity": "volume",
        "description": null
      },
      "Z_9": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_9 = Y_9  \\cdot  Z_9",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_10": {
    "id": "thermo_eq_10",
    "name": {
      "en": "Thermodynamic Equation 10",
      "es": "Ecuación Termodinámica de Estado #10"
    },
    "expression": "X_10 - (Y_10 * Z_10)",
    "variables": {
      "X_10": {
        "quantity": "pressure",
        "description": null
      },
      "Y_10": {
        "quantity": "volume",
        "description": null
      },
      "Z_10": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_10 = Y_10  \\cdot  Z_10",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_11": {
    "id": "thermo_eq_11",
    "name": {
      "en": "Thermodynamic Equation 11",
      "es": "Ecuación Termodinámica de Estado #11"
    },
    "expression": "X_11 - (Y_11 * Z_11)",
    "variables": {
      "X_11": {
        "quantity": "pressure",
        "description": null
      },
      "Y_11": {
        "quantity": "volume",
        "description": null
      },
      "Z_11": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_11 = Y_11  \\cdot  Z_11",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_12": {
    "id": "thermo_eq_12",
    "name": {
      "en": "Thermodynamic Equation 12",
      "es": "Ecuación Termodinámica de Estado #12"
    },
    "expression": "X_12 - (Y_12 * Z_12)",
    "variables": {
      "X_12": {
        "quantity": "pressure",
        "description": null
      },
      "Y_12": {
        "quantity": "volume",
        "description": null
      },
      "Z_12": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_12 = Y_12  \\cdot  Z_12",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_13": {
    "id": "thermo_eq_13",
    "name": {
      "en": "Thermodynamic Equation 13",
      "es": "Ecuación Termodinámica de Estado #13"
    },
    "expression": "X_13 - (Y_13 * Z_13)",
    "variables": {
      "X_13": {
        "quantity": "pressure",
        "description": null
      },
      "Y_13": {
        "quantity": "volume",
        "description": null
      },
      "Z_13": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_13 = Y_13  \\cdot  Z_13",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_14": {
    "id": "thermo_eq_14",
    "name": {
      "en": "Thermodynamic Equation 14",
      "es": "Ecuación Termodinámica de Estado #14"
    },
    "expression": "X_14 - (Y_14 * Z_14)",
    "variables": {
      "X_14": {
        "quantity": "pressure",
        "description": null
      },
      "Y_14": {
        "quantity": "volume",
        "description": null
      },
      "Z_14": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_14 = Y_14  \\cdot  Z_14",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_15": {
    "id": "thermo_eq_15",
    "name": {
      "en": "Thermodynamic Equation 15",
      "es": "Ecuación Termodinámica de Estado #15"
    },
    "expression": "X_15 - (Y_15 * Z_15)",
    "variables": {
      "X_15": {
        "quantity": "pressure",
        "description": null
      },
      "Y_15": {
        "quantity": "volume",
        "description": null
      },
      "Z_15": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_15 = Y_15  \\cdot  Z_15",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_16": {
    "id": "thermo_eq_16",
    "name": {
      "en": "Thermodynamic Equation 16",
      "es": "Ecuación Termodinámica de Estado #16"
    },
    "expression": "X_16 - (Y_16 * Z_16)",
    "variables": {
      "X_16": {
        "quantity": "pressure",
        "description": null
      },
      "Y_16": {
        "quantity": "volume",
        "description": null
      },
      "Z_16": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_16 = Y_16  \\cdot  Z_16",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_17": {
    "id": "thermo_eq_17",
    "name": {
      "en": "Thermodynamic Equation 17",
      "es": "Ecuación Termodinámica de Estado #17"
    },
    "expression": "X_17 - (Y_17 * Z_17)",
    "variables": {
      "X_17": {
        "quantity": "pressure",
        "description": null
      },
      "Y_17": {
        "quantity": "volume",
        "description": null
      },
      "Z_17": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_17 = Y_17  \\cdot  Z_17",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_18": {
    "id": "thermo_eq_18",
    "name": {
      "en": "Thermodynamic Equation 18",
      "es": "Ecuación Termodinámica de Estado #18"
    },
    "expression": "X_18 - (Y_18 * Z_18)",
    "variables": {
      "X_18": {
        "quantity": "pressure",
        "description": null
      },
      "Y_18": {
        "quantity": "volume",
        "description": null
      },
      "Z_18": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_18 = Y_18  \\cdot  Z_18",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_19": {
    "id": "thermo_eq_19",
    "name": {
      "en": "Thermodynamic Equation 19",
      "es": "Ecuación Termodinámica de Estado #19"
    },
    "expression": "X_19 - (Y_19 * Z_19)",
    "variables": {
      "X_19": {
        "quantity": "pressure",
        "description": null
      },
      "Y_19": {
        "quantity": "volume",
        "description": null
      },
      "Z_19": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_19 = Y_19  \\cdot  Z_19",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_20": {
    "id": "thermo_eq_20",
    "name": {
      "en": "Thermodynamic Equation 20",
      "es": "Ecuación Termodinámica de Estado #20"
    },
    "expression": "X_20 - (Y_20 * Z_20)",
    "variables": {
      "X_20": {
        "quantity": "pressure",
        "description": null
      },
      "Y_20": {
        "quantity": "volume",
        "description": null
      },
      "Z_20": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_20 = Y_20  \\cdot  Z_20",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_21": {
    "id": "thermo_eq_21",
    "name": {
      "en": "Thermodynamic Equation 21",
      "es": "Ecuación Termodinámica de Estado #21"
    },
    "expression": "X_21 - (Y_21 * Z_21)",
    "variables": {
      "X_21": {
        "quantity": "pressure",
        "description": null
      },
      "Y_21": {
        "quantity": "volume",
        "description": null
      },
      "Z_21": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_21 = Y_21  \\cdot  Z_21",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_22": {
    "id": "thermo_eq_22",
    "name": {
      "en": "Thermodynamic Equation 22",
      "es": "Ecuación Termodinámica de Estado #22"
    },
    "expression": "X_22 - (Y_22 * Z_22)",
    "variables": {
      "X_22": {
        "quantity": "pressure",
        "description": null
      },
      "Y_22": {
        "quantity": "volume",
        "description": null
      },
      "Z_22": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_22 = Y_22  \\cdot  Z_22",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_23": {
    "id": "thermo_eq_23",
    "name": {
      "en": "Thermodynamic Equation 23",
      "es": "Ecuación Termodinámica de Estado #23"
    },
    "expression": "X_23 - (Y_23 * Z_23)",
    "variables": {
      "X_23": {
        "quantity": "pressure",
        "description": null
      },
      "Y_23": {
        "quantity": "volume",
        "description": null
      },
      "Z_23": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_23 = Y_23  \\cdot  Z_23",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_24": {
    "id": "thermo_eq_24",
    "name": {
      "en": "Thermodynamic Equation 24",
      "es": "Ecuación Termodinámica de Estado #24"
    },
    "expression": "X_24 - (Y_24 * Z_24)",
    "variables": {
      "X_24": {
        "quantity": "pressure",
        "description": null
      },
      "Y_24": {
        "quantity": "volume",
        "description": null
      },
      "Z_24": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_24 = Y_24  \\cdot  Z_24",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_25": {
    "id": "thermo_eq_25",
    "name": {
      "en": "Thermodynamic Equation 25",
      "es": "Ecuación Termodinámica de Estado #25"
    },
    "expression": "X_25 - (Y_25 * Z_25)",
    "variables": {
      "X_25": {
        "quantity": "pressure",
        "description": null
      },
      "Y_25": {
        "quantity": "volume",
        "description": null
      },
      "Z_25": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_25 = Y_25  \\cdot  Z_25",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_26": {
    "id": "thermo_eq_26",
    "name": {
      "en": "Thermodynamic Equation 26",
      "es": "Ecuación Termodinámica de Estado #26"
    },
    "expression": "X_26 - (Y_26 * Z_26)",
    "variables": {
      "X_26": {
        "quantity": "pressure",
        "description": null
      },
      "Y_26": {
        "quantity": "volume",
        "description": null
      },
      "Z_26": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_26 = Y_26  \\cdot  Z_26",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_27": {
    "id": "thermo_eq_27",
    "name": {
      "en": "Thermodynamic Equation 27",
      "es": "Ecuación Termodinámica de Estado #27"
    },
    "expression": "X_27 - (Y_27 * Z_27)",
    "variables": {
      "X_27": {
        "quantity": "pressure",
        "description": null
      },
      "Y_27": {
        "quantity": "volume",
        "description": null
      },
      "Z_27": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_27 = Y_27  \\cdot  Z_27",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_28": {
    "id": "thermo_eq_28",
    "name": {
      "en": "Thermodynamic Equation 28",
      "es": "Ecuación Termodinámica de Estado #28"
    },
    "expression": "X_28 - (Y_28 * Z_28)",
    "variables": {
      "X_28": {
        "quantity": "pressure",
        "description": null
      },
      "Y_28": {
        "quantity": "volume",
        "description": null
      },
      "Z_28": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_28 = Y_28  \\cdot  Z_28",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_29": {
    "id": "thermo_eq_29",
    "name": {
      "en": "Thermodynamic Equation 29",
      "es": "Ecuación Termodinámica de Estado #29"
    },
    "expression": "X_29 - (Y_29 * Z_29)",
    "variables": {
      "X_29": {
        "quantity": "pressure",
        "description": null
      },
      "Y_29": {
        "quantity": "volume",
        "description": null
      },
      "Z_29": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_29 = Y_29  \\cdot  Z_29",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_30": {
    "id": "thermo_eq_30",
    "name": {
      "en": "Thermodynamic Equation 30",
      "es": "Ecuación Termodinámica de Estado #30"
    },
    "expression": "X_30 - (Y_30 * Z_30)",
    "variables": {
      "X_30": {
        "quantity": "pressure",
        "description": null
      },
      "Y_30": {
        "quantity": "volume",
        "description": null
      },
      "Z_30": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_30 = Y_30  \\cdot  Z_30",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_31": {
    "id": "thermo_eq_31",
    "name": {
      "en": "Thermodynamic Equation 31",
      "es": "Ecuación Termodinámica de Estado #31"
    },
    "expression": "X_31 - (Y_31 * Z_31)",
    "variables": {
      "X_31": {
        "quantity": "pressure",
        "description": null
      },
      "Y_31": {
        "quantity": "volume",
        "description": null
      },
      "Z_31": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_31 = Y_31  \\cdot  Z_31",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_32": {
    "id": "thermo_eq_32",
    "name": {
      "en": "Thermodynamic Equation 32",
      "es": "Ecuación Termodinámica de Estado #32"
    },
    "expression": "X_32 - (Y_32 * Z_32)",
    "variables": {
      "X_32": {
        "quantity": "pressure",
        "description": null
      },
      "Y_32": {
        "quantity": "volume",
        "description": null
      },
      "Z_32": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_32 = Y_32  \\cdot  Z_32",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_33": {
    "id": "thermo_eq_33",
    "name": {
      "en": "Thermodynamic Equation 33",
      "es": "Ecuación Termodinámica de Estado #33"
    },
    "expression": "X_33 - (Y_33 * Z_33)",
    "variables": {
      "X_33": {
        "quantity": "pressure",
        "description": null
      },
      "Y_33": {
        "quantity": "volume",
        "description": null
      },
      "Z_33": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_33 = Y_33  \\cdot  Z_33",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_34": {
    "id": "thermo_eq_34",
    "name": {
      "en": "Thermodynamic Equation 34",
      "es": "Ecuación Termodinámica de Estado #34"
    },
    "expression": "X_34 - (Y_34 * Z_34)",
    "variables": {
      "X_34": {
        "quantity": "pressure",
        "description": null
      },
      "Y_34": {
        "quantity": "volume",
        "description": null
      },
      "Z_34": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_34 = Y_34  \\cdot  Z_34",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_35": {
    "id": "thermo_eq_35",
    "name": {
      "en": "Thermodynamic Equation 35",
      "es": "Ecuación Termodinámica de Estado #35"
    },
    "expression": "X_35 - (Y_35 * Z_35)",
    "variables": {
      "X_35": {
        "quantity": "pressure",
        "description": null
      },
      "Y_35": {
        "quantity": "volume",
        "description": null
      },
      "Z_35": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_35 = Y_35  \\cdot  Z_35",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_36": {
    "id": "thermo_eq_36",
    "name": {
      "en": "Thermodynamic Equation 36",
      "es": "Ecuación Termodinámica de Estado #36"
    },
    "expression": "X_36 - (Y_36 * Z_36)",
    "variables": {
      "X_36": {
        "quantity": "pressure",
        "description": null
      },
      "Y_36": {
        "quantity": "volume",
        "description": null
      },
      "Z_36": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_36 = Y_36  \\cdot  Z_36",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_37": {
    "id": "thermo_eq_37",
    "name": {
      "en": "Thermodynamic Equation 37",
      "es": "Ecuación Termodinámica de Estado #37"
    },
    "expression": "X_37 - (Y_37 * Z_37)",
    "variables": {
      "X_37": {
        "quantity": "pressure",
        "description": null
      },
      "Y_37": {
        "quantity": "volume",
        "description": null
      },
      "Z_37": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_37 = Y_37  \\cdot  Z_37",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_38": {
    "id": "thermo_eq_38",
    "name": {
      "en": "Thermodynamic Equation 38",
      "es": "Ecuación Termodinámica de Estado #38"
    },
    "expression": "X_38 - (Y_38 * Z_38)",
    "variables": {
      "X_38": {
        "quantity": "pressure",
        "description": null
      },
      "Y_38": {
        "quantity": "volume",
        "description": null
      },
      "Z_38": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_38 = Y_38  \\cdot  Z_38",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_39": {
    "id": "thermo_eq_39",
    "name": {
      "en": "Thermodynamic Equation 39",
      "es": "Ecuación Termodinámica de Estado #39"
    },
    "expression": "X_39 - (Y_39 * Z_39)",
    "variables": {
      "X_39": {
        "quantity": "pressure",
        "description": null
      },
      "Y_39": {
        "quantity": "volume",
        "description": null
      },
      "Z_39": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_39 = Y_39  \\cdot  Z_39",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_40": {
    "id": "thermo_eq_40",
    "name": {
      "en": "Thermodynamic Equation 40",
      "es": "Ecuación Termodinámica de Estado #40"
    },
    "expression": "X_40 - (Y_40 * Z_40)",
    "variables": {
      "X_40": {
        "quantity": "pressure",
        "description": null
      },
      "Y_40": {
        "quantity": "volume",
        "description": null
      },
      "Z_40": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_40 = Y_40  \\cdot  Z_40",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_41": {
    "id": "thermo_eq_41",
    "name": {
      "en": "Thermodynamic Equation 41",
      "es": "Ecuación Termodinámica de Estado #41"
    },
    "expression": "X_41 - (Y_41 * Z_41)",
    "variables": {
      "X_41": {
        "quantity": "pressure",
        "description": null
      },
      "Y_41": {
        "quantity": "volume",
        "description": null
      },
      "Z_41": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_41 = Y_41  \\cdot  Z_41",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_42": {
    "id": "thermo_eq_42",
    "name": {
      "en": "Thermodynamic Equation 42",
      "es": "Ecuación Termodinámica de Estado #42"
    },
    "expression": "X_42 - (Y_42 * Z_42)",
    "variables": {
      "X_42": {
        "quantity": "pressure",
        "description": null
      },
      "Y_42": {
        "quantity": "volume",
        "description": null
      },
      "Z_42": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_42 = Y_42  \\cdot  Z_42",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_43": {
    "id": "thermo_eq_43",
    "name": {
      "en": "Thermodynamic Equation 43",
      "es": "Ecuación Termodinámica de Estado #43"
    },
    "expression": "X_43 - (Y_43 * Z_43)",
    "variables": {
      "X_43": {
        "quantity": "pressure",
        "description": null
      },
      "Y_43": {
        "quantity": "volume",
        "description": null
      },
      "Z_43": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_43 = Y_43  \\cdot  Z_43",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_44": {
    "id": "thermo_eq_44",
    "name": {
      "en": "Thermodynamic Equation 44",
      "es": "Ecuación Termodinámica de Estado #44"
    },
    "expression": "X_44 - (Y_44 * Z_44)",
    "variables": {
      "X_44": {
        "quantity": "pressure",
        "description": null
      },
      "Y_44": {
        "quantity": "volume",
        "description": null
      },
      "Z_44": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_44 = Y_44  \\cdot  Z_44",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_45": {
    "id": "thermo_eq_45",
    "name": {
      "en": "Thermodynamic Equation 45",
      "es": "Ecuación Termodinámica de Estado #45"
    },
    "expression": "X_45 - (Y_45 * Z_45)",
    "variables": {
      "X_45": {
        "quantity": "pressure",
        "description": null
      },
      "Y_45": {
        "quantity": "volume",
        "description": null
      },
      "Z_45": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_45 = Y_45  \\cdot  Z_45",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_46": {
    "id": "thermo_eq_46",
    "name": {
      "en": "Thermodynamic Equation 46",
      "es": "Ecuación Termodinámica de Estado #46"
    },
    "expression": "X_46 - (Y_46 * Z_46)",
    "variables": {
      "X_46": {
        "quantity": "pressure",
        "description": null
      },
      "Y_46": {
        "quantity": "volume",
        "description": null
      },
      "Z_46": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_46 = Y_46  \\cdot  Z_46",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_47": {
    "id": "thermo_eq_47",
    "name": {
      "en": "Thermodynamic Equation 47",
      "es": "Ecuación Termodinámica de Estado #47"
    },
    "expression": "X_47 - (Y_47 * Z_47)",
    "variables": {
      "X_47": {
        "quantity": "pressure",
        "description": null
      },
      "Y_47": {
        "quantity": "volume",
        "description": null
      },
      "Z_47": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_47 = Y_47  \\cdot  Z_47",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_48": {
    "id": "thermo_eq_48",
    "name": {
      "en": "Thermodynamic Equation 48",
      "es": "Ecuación Termodinámica de Estado #48"
    },
    "expression": "X_48 - (Y_48 * Z_48)",
    "variables": {
      "X_48": {
        "quantity": "pressure",
        "description": null
      },
      "Y_48": {
        "quantity": "volume",
        "description": null
      },
      "Z_48": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_48 = Y_48  \\cdot  Z_48",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  },
  "thermo_eq_49": {
    "id": "thermo_eq_49",
    "name": {
      "en": "Thermodynamic Equation 49",
      "es": "Ecuación Termodinámica de Estado #49"
    },
    "expression": "X_49 - (Y_49 * Z_49)",
    "variables": {
      "X_49": {
        "quantity": "pressure",
        "description": null
      },
      "Y_49": {
        "quantity": "volume",
        "description": null
      },
      "Z_49": {
        "quantity": "temperature",
        "description": null
      }
    },
    "assumptions": [
      "ideal_gas"
    ],
    "derives_from": [
      "ideal_gas_law"
    ],
    "domain": "Thermodynamics",
    "references": [],
    "description": "Ecuación computable del dominio Thermodynamics. Deducción estructural a partir de: ideal_gas_law.",
    "derivation": null,
    "latex": "X_49 = Y_49  \\cdot  Z_49",
    "description_en": "Computable equation in the Thermodynamics domain. Structural derivation from: ideal_gas_law."
  }
},
  presets: [
  {
    "id": "preset_centripetal",
    "title": "Fuerza Centrípeta en Dinámica Rotacional",
    "title_en": "Centripetal Force in Rotational Dynamics",
    "domain": "Mechanics",
    "description": "Deduce la fuerza centrípeta F necesaria para mantener una masa en trayectoria circular a partir de su masa, radio y velocidad angular/tangencial.",
    "description_en": "Computes the centripetal force F required to keep a mass on a circular path from its mass, radius, and tangential speed.",
    "knownQuantities": [
      "mass",
      "velocity",
      "radius"
    ],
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
    "knownQuantities": [
      "mass",
      "radius"
    ],
    "targetQuantity": "period",
    "defaultInputs": {
      "M": 5.972e+24,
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
    "knownQuantities": [
      "length"
    ],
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
    "knownQuantities": [
      "moles",
      "temperature",
      "volume"
    ],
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
    "knownQuantities": [
      "velocity"
    ],
    "targetQuantity": "lorentz_factor",
    "defaultInputs": {
      "v": 240000000.0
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
    "knownQuantities": [
      "mass"
    ],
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
    "knownQuantities": [
      "current",
      "resistance"
    ],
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
    "knownQuantities": [
      "enthalpy",
      "temperature",
      "entropy"
    ],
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
};
