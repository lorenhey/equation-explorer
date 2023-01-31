"""Interfaz local en Streamlit para Equation Explorer (español por defecto, selector ES / EN).

Local Streamlit interface for Equation Explorer (Spanish default, ES / EN selector).
"""

import os
import streamlit as st
import networkx as nx
from equation_explorer.core.registry import Registry
from equation_explorer.graph.knowledge_graph import PhysicsGraph
from equation_explorer.solver.engine import SolverEngine

st.set_page_config(
    page_title="Equation Explorer — Explorador de Ecuaciones / Equation Explorer",
    layout="wide",
)

_UI_TEXT = {
    "es": {
        "corpus_error": "Error de validación del corpus: {error}",
        "title": "Equation Explorer — Explorador de Ecuaciones",
        "tab_browse": "Explorar",
        "tab_solve": "Resolver",
        "tab_path": "Caminos de derivación",
        "browse_header": "Explorador del corpus",
        "select_eq": "Seleccionar ecuación",
        "variables": "### Variables",
        "assumptions": "### Hipótesis",
        "solve_header": "Resolvedor simbólico",
        "eq_to_solve": "Ecuación a despejar",
        "target_var": "Variable objetivo",
        "btn_solve": "Despejar",
        "path_header": "Buscador de caminos de derivación",
        "source_eq": "Ecuación de origen",
        "target_eq": "Ecuación de destino",
        "btn_find_path": "Buscar camino",
        "no_path": "No se encontró un camino de derivación.",
    },
    "en": {
        "corpus_error": "Corpus Validation Error: {error}",
        "title": "Equation Explorer",
        "tab_browse": "Browse",
        "tab_solve": "Solve",
        "tab_path": "Path Finder",
        "browse_header": "Corpus Explorer",
        "select_eq": "Select Equation",
        "variables": "### Variables",
        "assumptions": "### Assumptions",
        "solve_header": "Symbolic Solver",
        "eq_to_solve": "Equation to solve",
        "target_var": "Target Variable",
        "btn_solve": "Solve",
        "path_header": "Derivation Path Finder",
        "source_eq": "Source Equation",
        "target_eq": "Target Equation",
        "btn_find_path": "Find Path",
        "no_path": "No path found.",
    },
}


@st.cache_resource
def load_registry():
    r = Registry()
    err = None
    if os.path.exists("corpus"):
        r.load_from_directory("corpus")
        try:
            r.validate()
        except ValueError as e:
            err = str(e)
    return r, err


lang_choice = st.sidebar.radio("Idioma / Language", ["ES", "EN"], index=0, horizontal=True)
lang = "es" if lang_choice == "ES" else "en"
t = _UI_TEXT[lang]


def _display_name(name_map, fallback):
    if lang == "en":
        return name_map.get("en") or name_map.get("es") or fallback
    return name_map.get("es") or name_map.get("en") or fallback


registry, validation_error = load_registry()
if validation_error:
    st.error(t["corpus_error"].format(error=validation_error))

graph = PhysicsGraph(registry)
solver = SolverEngine(registry)

st.title(t["title"])

tab1, tab2, tab3 = st.tabs([t["tab_browse"], t["tab_solve"], t["tab_path"]])

with tab1:
    st.header(t["browse_header"])
    eq_id = st.selectbox(t["select_eq"], options=list(registry.equations.keys()))
    if eq_id:
        eq = registry.equations[eq_id]
        st.subheader(_display_name(eq.name, eq_id))
        st.latex(eq.expression)
        if eq.description:
            st.markdown(eq.description)

        st.markdown(t["variables"])
        for sym, b in eq.variables.items():
            st.markdown(f"- **{sym}**: {b.quantity}")

        if eq.assumptions:
            st.markdown(t["assumptions"])
            for a in eq.assumptions:
                st.markdown(f"- {a}")

with tab2:
    st.header(t["solve_header"])
    solve_eq = st.selectbox(t["eq_to_solve"], options=list(registry.equations.keys()), key="solve_eq")
    if solve_eq:
        eq = registry.equations[solve_eq]
        st.latex(eq.expression)

        target = st.selectbox(t["target_var"], options=list(eq.variables.keys()))
        if st.button(t["btn_solve"]):
            try:
                sols = solver.solve_equation(solve_eq, target)
                for s in sols:
                    st.latex(f"{target} = {s}")
            except Exception as e:
                st.error(str(e))

with tab3:
    st.header(t["path_header"])
    source = st.selectbox(t["source_eq"], options=list(registry.equations.keys()), key="path_source")
    target = st.selectbox(t["target_eq"], options=list(registry.equations.keys()), key="path_target")

    if st.button(t["btn_find_path"]):
        p = graph.path_between_equations(source, target)
        if p:
            for i, node in enumerate(p):
                st.markdown(f"**{i+1}.** {node}")
        else:
            st.warning(t["no_path"])
