"""Interfaz de línea de comandos (`eqx`) para Equation Explorer (español por defecto, `--lang es|en`).

Command-line interface (`eqx`) for Equation Explorer (Spanish default, `--lang es|en`).
"""

import typer
from typing import Dict, List
from rich.console import Console
from rich.table import Table
import networkx as nx
from equation_explorer.core.registry import Registry
from equation_explorer.graph.knowledge_graph import PhysicsGraph
from equation_explorer.solver.engine import SolverEngine

app = typer.Typer(
    name="eqx",
    help=(
        "CLI de Equation Explorer para consultar, validar y despejar ecuaciones de física / "
        "Equation Explorer CLI to query, validate, and solve physics equations."
    ),
)
console = Console()

registry = Registry()
_current_lang = "es"

_MESSAGES: Dict[str, Dict[str, str]] = {
    "es": {
        "invalid_lang": "[bold red]Idioma no válido '{lang}'. Usá 'es' o 'en'.[/bold red]",
        "corpus_err": "[bold red]Error de validación del corpus:[/bold red]\n{error}",
        "eq_not_found_corpus": "[red]Ecuación '{eq_id}' no encontrada en el corpus.[/red]",
        "eq_not_found": "[red]Ecuación '{eq_id}' no encontrada.[/red]",
        "expression": "\n[bold]Expresión:[/bold] {expr}",
        "table_title": "Variables",
        "col_symbol": "Símbolo",
        "col_quantity": "Magnitud / Constante",
        "col_type": "Tipo",
        "type_quantity": "Magnitud",
        "type_constant": "Constante",
        "type_unknown": "Desconocido",
        "assumptions": "\n[bold]Hipótesis:[/bold]",
        "no_direct_calc": "[yellow]No hay cálculos directos posibles con esas magnitudes conocidas.[/yellow]",
        "can_calc": "[bold green]Se pueden calcular las siguientes magnitudes (en 1 paso):[/bold green]",
        "no_path": "[red]No se encontró camino de derivación desde {source} hasta {target}.[/red]",
        "path_header": "[bold green]Camino de derivación desde {source} hasta {target}:[/bold green]",
        "solutions_header": "[bold green]Soluciones para {target} en {eq_id}:[/bold green]",
        "solve_failed": "[bold red]Error al despejar:[/bold red] {error}",
        "no_assumptions": "[green]No hay hipótesis específicas declaradas.[/green]",
        "assumptions_required": "[bold yellow]Hipótesis requeridas para {eq_id}:[/bold yellow]",
        "unknown_assumption": "Hipótesis desconocida",
        "missing_none": "[bold green]Ninguna. Están disponibles todas las variables requeridas.[/bold green]",
        "missing_vars": "[bold red]Faltan magnitudes:[/bold red] {vars}",
        "not_an_assumption": "[yellow]{remove} no es una hipótesis de {eq_id}.[/yellow]",
        "searching_gen": "[cyan]Buscando generalización de {eq_id} sin {remove}...[/cyan]",
        "found_gen": " -> Forma más general encontrada: [bold green]{parent_id}[/bold green] ({expr})",
        "lint_start": "[cyan]Validando corpus...[/cyan]",
        "lint_dim_err": "[red]Error dimensional en {eq_id}[/red]",
        "lint_orphan": "[yellow]Advertencia: ecuación aislada {orphan}[/yellow]",
        "lint_ok": "[bold green]Validación superada.[/bold green]",
        "lint_fail": "[bold red]Validación fallida con {errors} errores.[/bold red]",
    },
    "en": {
        "invalid_lang": "[bold red]Invalid language '{lang}'. Use 'es' or 'en'.[/bold red]",
        "corpus_err": "[bold red]Corpus validation error:[/bold red]\n{error}",
        "eq_not_found_corpus": "[red]Equation '{eq_id}' not found in corpus.[/red]",
        "eq_not_found": "[red]Equation '{eq_id}' not found.[/red]",
        "expression": "\n[bold]Expression:[/bold] {expr}",
        "table_title": "Variables",
        "col_symbol": "Symbol",
        "col_quantity": "Quantity / Constant",
        "col_type": "Type",
        "type_quantity": "Quantity",
        "type_constant": "Constant",
        "type_unknown": "Unknown",
        "assumptions": "\n[bold]Assumptions:[/bold]",
        "no_direct_calc": "[yellow]No direct calculations possible with those knowns.[/yellow]",
        "can_calc": "[bold green]You can calculate the following quantities (1-step):[/bold green]",
        "no_path": "[red]No derivation path found from {source} to {target}.[/red]",
        "path_header": "[bold green]Path from {source} to {target}:[/bold green]",
        "solutions_header": "[bold green]Solutions for {target} in {eq_id}:[/bold green]",
        "solve_failed": "[bold red]Failed to solve:[/bold red] {error}",
        "no_assumptions": "[green]No specific assumptions declared.[/green]",
        "assumptions_required": "[bold yellow]Assumptions required for {eq_id}:[/bold yellow]",
        "unknown_assumption": "Unknown assumption",
        "missing_none": "[bold green]Nothing. You have all required variables.[/bold green]",
        "missing_vars": "[bold red]You are missing:[/bold red] {vars}",
        "not_an_assumption": "[yellow]{remove} is not an assumption of {eq_id}.[/yellow]",
        "searching_gen": "[cyan]Searching for generalization of {eq_id} without {remove}...[/cyan]",
        "found_gen": " -> Found more general form: [bold green]{parent_id}[/bold green] ({expr})",
        "lint_start": "[cyan]Linting corpus...[/cyan]",
        "lint_dim_err": "[red]Dimensional error in {eq_id}[/red]",
        "lint_orphan": "[yellow]Warning: Orphan equation {orphan}[/yellow]",
        "lint_ok": "[bold green]Lint passed![/bold green]",
        "lint_fail": "[bold red]Lint failed with {errors} errors.[/bold red]",
    },
}


def _msg(key: str, **kwargs) -> str:
    template = _MESSAGES.get(_current_lang, _MESSAGES["es"])[key]
    return template.format(**kwargs) if kwargs else template


def _localized_name(name_map: Dict[str, str], fallback: str) -> str:
    if _current_lang == "en":
        return name_map.get("en") or name_map.get("es") or fallback
    return name_map.get("es") or name_map.get("en") or fallback


@app.callback()
def main_callback(
    lang: str = typer.Option(
        "es",
        "--lang",
        "-l",
        help="Idioma de salida (es|en) / Output language (es|en)",
    )
):
    global _current_lang
    normalized = lang.strip().lower()
    if normalized not in ("es", "en"):
        console.print(_MESSAGES["es"]["invalid_lang"].format(lang=lang))
        raise typer.Exit(2)
    _current_lang = normalized

    registry.load_from_directory("corpus")
    try:
        registry.validate()
    except ValueError as e:
        console.print(_msg("corpus_err", error=e))
        raise typer.Exit(1)


@app.command()
def show(
    equation_id: str = typer.Argument(
        ..., help="Identificador de la ecuación / Equation identifier"
    )
):
    """Muestra el detalle de una ecuación / Show details of an equation."""
    eq = registry.equations.get(equation_id)
    if not eq:
        console.print(_msg("eq_not_found_corpus", eq_id=equation_id))
        raise typer.Exit(1)

    console.print(f"[bold blue]{_localized_name(eq.name, equation_id)}[/bold blue]")
    if eq.description:
        console.print(f"{eq.description}")

    console.print(_msg("expression", expr=eq.expression))

    table = Table(title=_msg("table_title"))
    table.add_column(_msg("col_symbol"), style="cyan")
    table.add_column(_msg("col_quantity"), style="magenta")
    table.add_column(_msg("col_type"))

    for sym, binding in eq.variables.items():
        if binding.quantity in registry.quantities:
            table.add_row(sym, binding.quantity, _msg("type_quantity"))
        elif binding.quantity in registry.constants:
            table.add_row(sym, binding.quantity, _msg("type_constant"))
        else:
            table.add_row(sym, binding.quantity, _msg("type_unknown"))

    console.print(table)

    if eq.assumptions:
        console.print(_msg("assumptions"))
        for a_id in eq.assumptions:
            ast = registry.assumptions.get(a_id)
            if ast:
                console.print(f" - {a_id}: {ast.description}")
            else:
                console.print(f" - {a_id}")


@app.command()
def possible(
    known: List[str] = typer.Option(
        ...,
        "--known",
        "-k",
        help="Lista de magnitudes conocidas / List of known quantities",
    )
):
    """Lista qué magnitudes pueden calcularse desde las conocidas / What can be calculated from known quantities?"""
    graph = PhysicsGraph(registry)
    results = graph.find_what_can_calculate(known)
    if not results:
        console.print(_msg("no_direct_calc"))
        return

    console.print(_msg("can_calc"))
    for r in results:
        q = registry.quantities.get(r)
        name = _localized_name(q.name, r) if q else r
        console.print(f" - [cyan]{r}[/cyan] ({name})")


@app.command()
def path(
    source: str = typer.Argument(..., help="Ecuación de origen / Source equation"),
    target: str = typer.Argument(..., help="Ecuación de destino / Target equation"),
):
    """Busca un camino de derivación entre dos ecuaciones / Find derivation path from source equation to target equation."""
    graph = PhysicsGraph(registry)
    p = graph.path_between_equations(source, target)
    if not p:
        console.print(_msg("no_path", source=source, target=target))
        return

    console.print(_msg("path_header", source=source, target=target))
    for i, eq_id in enumerate(p):
        eq = registry.equations.get(eq_id)
        name = _localized_name(eq.name, eq_id) if eq else eq_id
        console.print(f" {i+1}. [cyan]{eq_id}[/cyan] ({name})")


@app.command()
def solve(
    eq_id: str = typer.Argument(..., help="Identificador de la ecuación / Equation identifier"),
    target: str = typer.Argument(..., help="Variable objetivo a despejar / Target variable"),
):
    """Despeja simbólicamente una ecuación para una variable objetivo / Symbolically solve an equation for a target variable."""
    solver = SolverEngine(registry)
    try:
        solutions = solver.solve_equation(eq_id, target)
        console.print(_msg("solutions_header", target=target, eq_id=eq_id))
        for s in solutions:
            console.print(f" {target} = {s}")
    except Exception as e:
        console.print(_msg("solve_failed", error=e))


@app.command()
def what_breaks(
    eq_id: str = typer.Argument(..., help="Identificador de la ecuación / Equation identifier")
):
    """Muestra las hipótesis que se invalidan si se remueven / Show assumptions that would break if removed."""
    eq = registry.equations.get(eq_id)
    if not eq:
        console.print(_msg("eq_not_found", eq_id=eq_id))
        return
    if not eq.assumptions:
        console.print(_msg("no_assumptions"))
        return
    console.print(_msg("assumptions_required", eq_id=eq_id))
    for a in eq.assumptions:
        ast = registry.assumptions.get(a)
        desc = ast.description if ast else _msg("unknown_assumption")
        console.print(f" - [bold]{a}[/bold]: {desc}")


@app.command()
def missing(
    eq_id: str = typer.Argument(..., help="Identificador de la ecuación / Equation identifier"),
    known: List[str] = typer.Option(
        ...,
        "--known",
        "-k",
        help="Lista de magnitudes conocidas / List of known quantities",
    ),
):
    """Indica qué magnitudes faltan para resolver la ecuación / What variables are missing to solve this equation?"""
    eq = registry.equations.get(eq_id)
    if not eq:
        console.print(_msg("eq_not_found", eq_id=eq_id))
        return

    missing_vars = []
    for sym, binding in eq.variables.items():
        if binding.quantity not in known and binding.quantity not in registry.constants:
            missing_vars.append(binding.quantity)

    if not missing_vars:
        console.print(_msg("missing_none"))
    else:
        console.print(_msg("missing_vars", vars=missing_vars))


@app.command()
def generalize(
    eq_id: str = typer.Argument(..., help="Identificador de la ecuación / Equation identifier"),
    remove: str = typer.Option(
        ..., "--remove", help="Hipótesis a remover / Assumption to remove"
    ),
):
    """Busca una ecuación más general eliminando una hipótesis / Find a more general equation by removing an assumption."""
    eq = registry.equations.get(eq_id)
    if not eq:
        console.print(_msg("eq_not_found", eq_id=eq_id))
        return

    if remove not in eq.assumptions:
        console.print(_msg("not_an_assumption", remove=remove, eq_id=eq_id))
        return

    console.print(_msg("searching_gen", eq_id=eq_id, remove=remove))
    for p_id in eq.derives_from:
        parent = registry.equations.get(p_id)
        if parent and remove not in parent.assumptions:
            console.print(_msg("found_gen", parent_id=p_id, expr=parent.expression))


@app.command()
def lint():
    """Valida el esquema y la consistencia dimensional del corpus / Lint the corpus for schema and dimensional errors."""
    console.print(_msg("lint_start"))
    errors = 0
    solver = SolverEngine(registry)
    for eq_id, eq in registry.equations.items():
        if not solver.validate_dimensions(eq_id):
            console.print(_msg("lint_dim_err", eq_id=eq_id))
            errors += 1

    # Check for orphan equations
    graph = PhysicsGraph(registry)
    orphans = list(nx.isolates(graph.G))
    for orphan in orphans:
        if orphan.startswith("equation:"):
            console.print(_msg("lint_orphan", orphan=orphan))

    if errors == 0:
        console.print(_msg("lint_ok"))
    else:
        console.print(_msg("lint_fail", errors=errors))


@app.command()
def scaffold_corpus():
    """Genera plantillas YAML básicas del corpus / Generates basic corpus YAMLs to get started."""
    pass


if __name__ == "__main__":
    app()
