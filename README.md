# equation-explorer

[Español](#español) · [English](#english)

---

## Español

Herramienta en Python (`eqx`) y explorador web estático para consultar, validar dimensionalmente, relacionar y despejar simbólicamente ecuaciones de física definidas en YAML.

Carga ecuaciones, magnitudes, constantes físicas e hipótesis desde `corpus/`, arma las relaciones entre ellas con NetworkX, verifica consistencia dimensional en unidades SI con Pint y resuelve despejes algebraicos con SymPy.

### Requisitos

- Python 3.10 o superior

### Instalación

```bash
git clone https://github.com/lorenhey/equation-explorer.git
cd equation-explorer
python -m venv .venv
# Windows (PowerShell):
.venv\Scripts\Activate.ps1
# Linux / macOS:
source .venv/bin/activate
pip install -e .
```

### Uso por línea de comandos (`eqx`)

Por defecto la salida de `eqx` se muestra en español (`--lang es`); se puede cambiar a inglés con `--lang en`.

```bash
eqx show newton.second_law
eqx solve newton.second_law a
eqx path newton.second_law orbital.kepler_third
eqx possible -k mass -k acceleration
eqx missing orbital.kepler_third -k mass
eqx what-breaks pendulum.period
eqx generalize pendulum.period --remove small_angle
eqx lint
eqx --lang en show newton.second_law
```

### Uso en Python

```python
from equation_explorer.core.registry import Registry
from equation_explorer.graph.knowledge_graph import PhysicsGraph
from equation_explorer.solver.engine import SolverEngine

reg = Registry()
reg.load_from_directory("corpus")
reg.validate()

graph = PhysicsGraph(reg)
print(graph.path_between_equations("gravitation.universal", "orbital.kepler_third"))

solver = SolverEngine(reg)
print(solver.solve_equation("newton.second_law", "a"))
print(solver.validate_dimensions("newton.second_law"))
```

### Interfaces locales

Interfaz interactiva en Streamlit (bilingüe `ES / EN`):

```bash
streamlit run equation_explorer/ui/app.py
```

También incluye un explorador web estático offline en `index.html` (grafo causal, resolvedor multidireccional y catálogo del corpus, con selector `ES / EN`).

### Pruebas

```bash
eqx lint
pytest tests/ -v
```

### Licencia

Obra original dedicada al dominio público bajo CC0 1.0 Universal ([LICENSE](LICENSE)). Las dependencias externas declaradas en `pyproject.toml` conservan sus licencias originales.

---

## English

Python tool (`eqx`) and offline static web explorer to query, dimensionally validate, relate, and symbolically solve physics equations defined in YAML.

It loads equations, physical quantities, universal constants, and validity assumptions from `corpus/`, builds their dependency graph with NetworkX, checks dimensional consistency in SI units with Pint, and performs symbolic algebra with SymPy.

### Requirements

- Python 3.10 or higher

### Installation

```bash
git clone https://github.com/lorenhey/equation-explorer.git
cd equation-explorer
python -m venv .venv
# Windows (PowerShell):
.venv\Scripts\Activate.ps1
# Linux / macOS:
source .venv/bin/activate
pip install -e .
```

### Command-line usage (`eqx`)

By default `eqx` outputs in Spanish (`--lang es`); pass `--lang en` for English output.

```bash
eqx show newton.second_law
eqx solve newton.second_law a
eqx path newton.second_law orbital.kepler_third
eqx possible -k mass -k acceleration
eqx missing orbital.kepler_third -k mass
eqx what-breaks pendulum.period
eqx generalize pendulum.period --remove small_angle
eqx lint
eqx --lang en show newton.second_law
```

### Python usage

```python
from equation_explorer.core.registry import Registry
from equation_explorer.graph.knowledge_graph import PhysicsGraph
from equation_explorer.solver.engine import SolverEngine

reg = Registry()
reg.load_from_directory("corpus")
reg.validate()

graph = PhysicsGraph(reg)
print(graph.path_between_equations("gravitation.universal", "orbital.kepler_third"))

solver = SolverEngine(reg)
print(solver.solve_equation("newton.second_law", "a"))
print(solver.validate_dimensions("newton.second_law"))
```

### Local interfaces

Interactive Streamlit interface (bilingual `ES / EN`):

```bash
streamlit run equation_explorer/ui/app.py
```

An offline static web explorer is also included in `index.html` (causal graph, multidirectional solver, and corpus catalog with an `ES / EN` switch).

### Tests

```bash
eqx lint
pytest tests/ -v
```

### License

Original work dedicated to the public domain under CC0 1.0 Universal ([LICENSE](LICENSE)). External dependencies declared in `pyproject.toml` retain their original licenses.
