# Equation Explorer (`eqx`)

Grafo computable de conocimiento físico para explorar, relacionar, derivar, verificar dimensionalmente y resolver ecuaciones de física en el Sistema Internacional (SI).

- **Sitio estático (GitHub Pages):** https://lorenhey.github.io/equation-explorer/
- **Corpus actual (`v2.0.0`):** 137 ecuaciones, 30 magnitudes físicas, 8 constantes universales (CODATA) y 12 hipótesis de validez.
- **Dominio público:** CC0 1.0 Universal (ver sección [Licencia](#licencia)).

---

## Alcance del proyecto

En lugar de almacenar fórmulas como texto aislado, `equation-explorer` modela la física como un grafo mixto dirigido `G = (V, E)` cuyos vértices se particionan en cuatro clases disjuntas:

- `V_E`: ecuaciones físicas (relaciones algebraicas multidireccionales, no funciones con entrada/salida fija).
- `V_Q`: magnitudes físicas medibles con símbolo, dimensión y unidad SI base.
- `V_C`: constantes universales (`G`, `g`, `c`, `R`, `k_B`, `ε_0`, `μ_0`, `e`).
- `V_A`: hipótesis y supuestos de validez (`point_mass`, `small_angle`, `circular_orbit`, `ideal_gas`, `flat_spacetime`, etc.).

Las aristas representan participación bipartita (ecuación ↔ variable/constante), derivación causal entre ecuaciones (`derives_from` / `derives_to`) y dependencia respecto de hipótesis.

---

## Aplicación web estática (sin backend ni CDN)

La interfaz publicada en `index.html` funciona íntegramente en el cliente con HTML, CSS y JavaScript puros, sin dependencias CDN externas (sin fuentes remotas ni motores externos de fórmulas):

1. **Grafo causal:** Canvas 2D con distribución por fuerzas, zoom/pan, filtro por dominio (Mecánica, Termodinámica, Electromagnetismo, Relatividad), búsqueda, trazador de caminos de derivación causal entre dos ecuaciones e inspector lateral de nodos.
2. **Resolvedor e inferencia:** 8 escenarios físicos preconfigurados, despeje multidireccional con evaluación en unidades SI, desarrollo paso a paso y motor de encadenamiento hacia adelante (*forward chaining*) para deducir cadenas mínimas desde magnitudes conocidas.
3. **Catálogo del corpus:** tablas de referencia filtrables de ecuaciones, magnitudes, constantes e hipótesis, con acceso directo al resolvedor y al grafo.
4. **Modelo formal y documentación CLI/Python:** descripción de la estructura del grafo, verificación dimensional y referencia de la herramienta local `eqx`.
5. **Tema de color:** selector `Sistema` (por defecto, sigue `prefers-color-scheme`), `Claro` (`#ffffff` / `#000000`) y `Oscuro` (`#000000` / `#ffffff`).

Para abrirla localmente sin herramientas adicionales:

```bash
python -m http.server 8000
```

y navegar a `http://127.0.0.1:8000/`.

---

## Paquete Python y CLI (`eqx`)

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

### Comandos reales de `eqx`

| Comando | Descripción |
| --- | --- |
| `eqx show <equation_id>` | Muestra expresión, variables/constantes e hipótesis de una ecuación. |
| `eqx solve <eq_id> <target>` | Despeja simbólicamente la variable objetivo mediante SymPy. |
| `eqx path <source> <target>` | Encuentra un camino dirigido de derivación entre dos ecuaciones. |
| `eqx possible -k <q1> [-k <q2> ...]` | Lista qué magnitudes se pueden calcular a un paso. |
| `eqx missing <eq_id> -k <q1> ...` | Indica qué magnitudes faltan para evaluar una ecuación. |
| `eqx what-breaks <eq_id>` | Muestra las hipótesis de validez requeridas por la ecuación. |
| `eqx generalize <eq_id> --remove <hip>` | Busca una formulación madre más general sin esa hipótesis. |
| `eqx lint` | Valida el esquema YAML/Pydantic, la consistencia dimensional (Pint) y nodos aislados. |

Ejemplos:

```bash
eqx show newton.second_law
eqx solve newton.second_law a
eqx path newton.second_law orbital.kepler_third
eqx possible -k mass -k acceleration
eqx what-breaks pendulum.period
eqx lint
```

### Uso como biblioteca Python

```python
from equation_explorer.core.registry import Registry
from equation_explorer.graph.knowledge_graph import PhysicsGraph
from equation_explorer.solver.engine import SolverEngine

reg = Registry()
reg.load_from_directory("corpus")
reg.validate()

graph = PhysicsGraph(reg)
path = graph.path_between_equations("gravitation.universal", "orbital.kepler_third")
print(path)

solver = SolverEngine(reg)
print(solver.solve_equation("newton.second_law", "a"))  # [F/m]
print(solver.validate_dimensions("newton.second_law"))  # True
```

### Interfaz local Streamlit (opcional)

```bash
streamlit run equation_explorer/ui/app.py
```

---

## Pruebas y validación

```bash
eqx lint
pytest tests/ -v
```

Las pruebas verifican la carga y validación del corpus YAML, el despeje simbólico con SymPy, la consistencia dimensional con Pint, el trazado de caminos en NetworkX y el cálculo de magnitudes derivables.

---

## Estructura del repositorio

```text
equation-explorer/
├── corpus/                      # Corpus YAML de física (4 dominios)
│   ├── mechanics/
│   ├── thermodynamics/
│   ├── electromagnetism/
│   └── relativity/
├── equation_explorer/           # Paquete Python
│   ├── cli/main.py              # CLI Typer (eqx)
│   ├── core/                    # Esquemas Pydantic y Registry
│   ├── graph/                   # PhysicsGraph (NetworkX)
│   ├── solver/                  # SolverEngine (SymPy + Pint)
│   └── ui/app.py                # Vista local Streamlit
├── css/style.css                # Hoja de estilos (blanco/negro clásicos + Sistema/Claro/Oscuro)
├── js/
│   ├── physics-data.js          # Datos exportados del corpus (137 ecuaciones)
│   ├── math-format.js           # Formateador matemático HTML/CSS local (sin CDN)
│   ├── graph-engine.js          # Motor de grafo y encadenamiento hacia adelante
│   ├── solver.js                # Despejes analíticos y evaluador SI
│   ├── graph-renderer.js        # Renderizador Canvas 2D
│   └── app.js                   # Coordinador de interfaz
├── scripts/export_data.py       # Exportación corpus YAML -> js/physics-data.js
├── tests/test_core.py           # Suite pytest
├── index.html                   # Aplicación web estática (GitHub Pages)
├── pyproject.toml               # Metadatos del paquete Python
└── LICENSE                      # Texto legal completo CC0 1.0 Universal
```

---

## Licencia

**Dominio público — CC0 1.0 Universal.**

Toda la obra original contenida en este repositorio (código Python, aplicación web estática, estilos, scripts, pruebas, corpus YAML estructurado y documentación) está dedicada al dominio público bajo **CC0 1.0 Universal (CC0-1.0)** — ver el texto legal íntegro en [LICENSE](LICENSE) y el resumen oficial en https://creativecommons.org/publicdomain/zero/1.0/.

**Dependencias externas:** las bibliotecas de terceros declaradas en `pyproject.toml` e instaladas mediante gestores de paquetes (`sympy`, `pint`, `networkx`, `pydantic`, `pyyaml`, `typer`, `rich`, `streamlit`, `pytest`, `black`, `ruff`) no forman parte del repositorio y conservan sus respectivas licencias originales. La aplicación web estática no carga bibliotecas ni fuentes externas por CDN.
