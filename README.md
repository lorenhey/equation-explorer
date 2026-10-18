# Equation Explorer (eqx) 🔭⚡

[![GitHub Pages](https://img.shields.io/badge/Demo%20En%20Vivo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://lorenhey.github.io/equation-explorer/)
[![Version](https://img.shields.io/badge/Versi%C3%B3n-v2.0.0-emerald?style=for-the-badge)](https://github.com/lorenhey/equation-explorer/releases/tag/v2.0.0)
[![Python](https://img.shields.io/badge/Python-3.10%2B-informational?style=for-the-badge&logo=python)](https://python.org)
[![Tests](https://img.shields.io/badge/Tests-Pytest%20Passing-success?style=for-the-badge)](tests/)

> **Laboratorio Computable de Física Matemática y Grafo de Conocimiento Topológico**  
> *137 ecuaciones físicas, 30 magnitudes vectoriales/escalares, 8 constantes universales y 12 hipótesis de validez.*

**Equation Explorer** es un entorno interactivo y computable para la exploración topológica, deducción causal y resolución analítico-numérica de leyes fundamentales de la física. Modela la física como un **grafo mixto bipartito e hipergráfico**: las magnitudes físicas actúan como nodos conectores y las ecuaciones actúan como operadores algebraicos dotados de restricciones dimensionales y supuestos de validez.

🌐 **Aplicación Web Interactiva:** [https://lorenhey.github.io/equation-explorer/](https://lorenhey.github.io/equation-explorer/)

---

## 🚀 Características Principales

1. **Grafo de Conocimiento Físico Interactivo:**
   - Visualización en Canvas HTML5 con simulación de fuerzas electrostáticas y de resortes (Hooke/Coulomb).
   - Filtrado en tiempo real por dominios: **Mecánica Clásica**, **Termodinámica**, **Electromagnetismo** y **Relatividad Especial**.
   - Conexiones bipartitas entre Magnitudes y Ecuaciones, y aristas dirigidas de derivación causal (`derives_to` / `derives_from`).
   - Inspector lateral interactivo con fórmulas renderizadas en KaTeX, desglose de variables y verificación de hipótesis físicas.

2. **Motor de Deducción Causal y Resolución Paso a Paso:**
   - **Encadenamiento hacia adelante (Forward Chaining):** Determina qué magnitudes pueden calcularse a partir de un conjunto arbitrario de magnitudes conocidas.
   - **Trazado de caminos de deducción:** Encuentra la cadena mínima de ecuaciones intermedias para alcanzar una incógnita objetivo y resalta el camino completo en el grafo interactivo.
   - **Evaluación numérica con unidades SI:** Despejes algebraicos analíticos, sliders y campos numéricos con cálculo en tiempo real y notación científica.
   - **Escenarios de ingeniería preconfigurados:** Fuerza centrípeta, velocidad orbital de Kepler, péndulo simple, gas ideal, factor de Lorentz, equivalencia masa-energía de Einstein, ley de Ohm y energía libre de Gibbs.

3. **Catálogo Enciclopédico Integral:**
   - 137 ecuaciones registradas con expresiones LaTeX y descripciones técnicas.
   - Diccionario de 30 magnitudes físicas con dimensiones SI base ($[M]^\alpha [L]^\beta [T]^\gamma \dots$), símbolos y clasificación escalar/vectorial.
   - Tabla de 8 constantes universales con valores recomendados por CODATA 2018.

4. **Tratado Teórico Formal:**
   - Monografía académica sobre la formalización matemática de grafos de conocimiento físico, álgebra dimensional, Teorema $\pi$ de Buckingham y algoritmos de inferencia topológica.

5. **Suite CLI y Paquete Python (`eqx`):**
   - Paquete Python instalable con CLI Typer y biblioteca de grafos NetworkX + SymPy + Pint.
   - Simulador de terminal web embebido directamente en la aplicación.

---

## 📐 Formalización Matemática del Grafo

El universo físico de *Equation Explorer* se formaliza como un grafo mixto:

$$\mathcal{G} = (\mathcal{V}, \mathcal{E})$$

donde el espacio de vértices se particiona en:

$$\mathcal{V} = \mathcal{V}_E \cup \mathcal{V}_Q \cup \mathcal{V}_C \cup \mathcal{V}_A$$

* $\mathcal{V}_E$: Nodos de **Ecuaciones** (137 ecuaciones del corpus).
* $\mathcal{V}_Q$: Nodos de **Magnitudes** físicas cuantificables ($F, m, a, v, r, P, V, T, \dots$).
* $\mathcal{V}_C$: Nodos de **Constantes** universales ($G, g, c, R, k_B, \varepsilon_0, \mu_0, e$).
* $\mathcal{V}_A$: Nodos de **Hipótesis** y supuestos de validez (gas ideal, órbita circular, etc.).

### Algoritmo de Inferencia Hacia Adelante (Forward Chaining)
Dado un conjunto de magnitudes conocidas $\mathcal{K} \subset \mathcal{V}_Q$, el motor encuentra transitivamente el conjunto de magnitudes calculables:

```text
Known = K ∪ V_C
Repetir mientras haya progreso:
  Para cada ecuación e en V_E:
    Unknowns(e) = Vars(e) \ Known
    Si |Unknowns(e)| == 1:
      Known = Known ∪ Unknowns(e)
      Registrar paso de despeje
```

---

## 🛠️ Instalación y Uso del Paquete Python

### 1. Clonar el repositorio e instalar en entorno virtual
```bash
git clone https://github.com/lorenhey/equation-explorer.git
cd equation-explorer

# Crear entorno virtual
python -m venv .venv
# Activar en Windows:
.venv\Scripts\activate
# Activar en Linux/macOS:
source .venv/bin/activate

# Instalar paquete en modo desarrollo
pip install -e .
```

### 2. Uso desde la Línea de Comandos (`eqx`)
```bash
# Ayuda y comandos disponibles
eqx --help

# Explorar el catálogo de ecuaciones
eqx browse

# Resolver simbólicamente una ecuación para una variable objetivo
eqx solve newton.second_law a

# Trazar camino causal entre dos ecuaciones
eqx path newton.second_law orbital.kepler_third

# Validar consistencia dimensional y topológica del corpus
eqx validate

# Métricas del grafo de conocimiento
eqx stats
```

### 3. Uso como Biblioteca de Python
```python
from equation_explorer.core.registry import Registry
from equation_explorer.graph.knowledge_graph import PhysicsGraph
from equation_explorer.solver.engine import SolverEngine

# Cargar el registro formal
reg = Registry()
reg.load_from_directory("corpus")
reg.validate()

# Consultar el grafo
graph = PhysicsGraph(reg)
path = graph.path_between_equations("gravitation.universal", "orbital.kepler_third")
print("Camino causal:", path)
# ['gravitation.universal', 'orbital.circular_velocity', 'orbital.kepler_third']

# Despeje algebraico analítico
solver = SolverEngine(reg)
soluciones = solver.solve_equation("newton.second_law", "a")
print("a =", soluciones[0])
# a = F/m
```

---

## 🧪 Ejecución de Tests Automatizados

```bash
pytest tests/ -v
```

El conjunto de pruebas automatizadas valida:
- Carga e integridad del corpus YAML.
- Despeje algebraico simbólico con SymPy.
- Consistencia dimensional con Pint.
- Conectividad y algoritmos de caminos mínimos con NetworkX.
- Inferencia deductiva hacia adelante.

---

## 📂 Estructura del Repositorio

```text
equation-explorer/
├── corpus/                      # Base de conocimiento YAML estructurada
│   ├── mechanics/               # Ecuaciones y magnitudes de dinámica y órbitas
│   ├── thermodynamics/          # Ecuaciones de estado y potenciales termodinámicos
│   ├── electromagnetism/        # Ley de Ohm y relaciones electromagnéticas
│   └── relativity/              # Transformaciones de Lorentz y energía relativista
├── equation_explorer/           # Paquete Python
│   ├── cli/main.py              # CLI Typer (eqx)
│   ├── core/                    # Esquemas Pydantic y Registry
│   ├── graph/                   # PhysicsGraph (NetworkX)
│   ├── solver/                  # SolverEngine (SymPy + Pint)
│   └── ui/app.py                # Interfaz Streamlit
├── js/                          # Aplicación Web para GitHub Pages (Zero-Backend)
│   ├── physics-data.js          # Base de conocimiento JSON/JS compilada (137 eq)
│   ├── graph-engine.js          # Motor de grafo de conocimiento y BFS
│   ├── solver.js                # Solucionador algebraico y evaluador numérico
│   ├── graph-renderer.js        # Renderizador interactivo en Canvas HTML5
│   └── app.js                   # Coordinador de interfaz y terminal interactiva
├── css/style.css                # Estilos visuales darkroom científicos
├── index.html                   # Single-Page Application para GitHub Pages
├── .github/workflows/deploy.yml # Workflow de despliegue continuo en GitHub Pages
├── pyproject.toml               # Metadatos del proyecto y dependencias
└── tests/                       # Suite de tests Pytest
```

---

## 👨‍💻 Autor

**Loren Hey**  
*Ingeniero de Proyectos y Procesos* — Boxmark Leather Argentina S.A.  
GitHub: [@lorenhey](https://github.com/lorenhey)

---

## 📄 Licencia

Este proyecto se distribuye bajo la licencia MIT. Consultá el archivo `LICENSE` para más detalles.
