$ErrorActionPreference = "Stop"

$token = [Environment]::GetEnvironmentVariable("GITHUB_TOKEN", "User")
if (-not $token) {
    Write-Error "GITHUB_TOKEN no está definido."
}

$repoOwner = "lorenhey"
$repoName = "equation-explorer"
$baseUri = "https://api.github.com/repos/$repoOwner/$repoName"

$headers = @{
    "Authorization" = "Bearer $token"
    "Accept" = "application/vnd.github+json"
    "X-GitHub-Api-Version" = "2022-11-28"
    "User-Agent" = "PowerShell-Antigravity"
}

Write-Host "1. Obteniendo commit actual de master en GitHub..."
$masterRef = Invoke-RestMethod -Uri "$baseUri/git/refs/heads/master" -Headers $headers -Method Get
$parentCommitSha = $masterRef.object.sha
Write-Host "   Commit padre en GitHub: $parentCommitSha"

$parentCommit = Invoke-RestMethod -Uri "$baseUri/git/commits/$parentCommitSha" -Headers $headers -Method Get
$baseTreeSha = $parentCommit.tree.sha
Write-Host "   Árbol base (base_tree): $baseTreeSha"

Write-Host "2. Subiendo blobs para los archivos modificados..."
$files = @(
    ".github/workflows/deploy.yml",
    "README.md",
    "css/style.css",
    "index.html",
    "js/app.js",
    "js/graph-engine.js",
    "js/graph-renderer.js",
    "js/physics-data.js",
    "js/solver.js",
    "pyproject.toml",
    "scripts/export_data.py"
)

$treeEntries = @()

foreach ($file in $files) {
    if (-not (Test-Path $file)) {
        Write-Error "Archivo no encontrado: $file"
    }

    $bytes = [System.IO.File]::ReadAllBytes((Resolve-Path $file).Path)
    $base64Content = [Convert]::ToBase64String($bytes)

    $blobBody = @{
        content = $base64Content
        encoding = "base64"
    } | ConvertTo-Json

    $blobRes = Invoke-RestMethod -Uri "$baseUri/git/blobs" -Headers $headers -Method Post -Body $blobBody -ContentType "application/json"
    Write-Host "   Blob subido: $file -> $($blobRes.sha)"

    $normalizedPath = $file.Replace("\", "/")
    $treeEntries += @{
        path = $normalizedPath
        mode = "100644"
        type = "blob"
        sha = $blobRes.sha
    }
}

Write-Host "3. Creando nuevo árbol en GitHub..."
$treeBody = @{
    base_tree = $baseTreeSha
    tree = $treeEntries
} | ConvertTo-Json -Depth 5

$treeRes = Invoke-RestMethod -Uri "$baseUri/git/trees" -Headers $headers -Method Post -Body $treeBody -ContentType "application/json"
$newTreeSha = $treeRes.sha
Write-Host "   Nuevo árbol creado: $newTreeSha"

Write-Host "4. Creando nuevo commit..."
$commitMessage = @"
Deploy Equation Explorer v2.0.0 interactive knowledge graph to GitHub Pages

- Interactive force-directed knowledge graph in HTML5 Canvas.
- 137 equations, 30 quantities, 8 constants, 12 assumptions.
- Step-by-step symbolic derivation and numeric evaluation engine with SI units.
- Encyclopedic catalog, formal theoretical treatise and Python eqx CLI suite.
"@

$commitBody = @{
    message = $commitMessage
    tree = $newTreeSha
    parents = @($parentCommitSha)
    author = @{
        name = "Loren Hey"
        email = "Lorenzo.Perez@boxmark.com"
        date = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
    }
} | ConvertTo-Json -Depth 5

$commitRes = Invoke-RestMethod -Uri "$baseUri/git/commits" -Headers $headers -Method Post -Body $commitBody -ContentType "application/json"
$newCommitSha = $commitRes.sha
Write-Host "   Nuevo commit creado: $newCommitSha"

Write-Host "5. Actualizando rama master..."
$updateRefBody = @{
    sha = $newCommitSha
    force = $true
} | ConvertTo-Json

$refRes = Invoke-RestMethod -Uri "$baseUri/git/refs/heads/master" -Headers $headers -Method Patch -Body $updateRefBody -ContentType "application/json"
Write-Host "   Rama master actualizada exitosamente a $newCommitSha!"

Write-Host "6. Creando tag v2.0.0 y release..."
$tagBody = @{
    tag = "v2.0.0"
    message = "Equation Explorer v2.0.0 - Computable Knowledge Graph & Interactive Web Lab"
    object = $newCommitSha
    type = "commit"
    tagger = @{
        name = "Loren Hey"
        email = "Lorenzo.Perez@boxmark.com"
        date = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
    }
} | ConvertTo-Json -Depth 5

try {
    $tagRes = Invoke-RestMethod -Uri "$baseUri/git/tags" -Headers $headers -Method Post -Body $tagBody -ContentType "application/json"
    $tagObjSha = $tagRes.sha
    Write-Host "   Objeto tag creado: $tagObjSha"

    $refTagBody = @{
        ref = "refs/tags/v2.0.0"
        sha = $tagObjSha
    } | ConvertTo-Json
    $null = Invoke-RestMethod -Uri "$baseUri/git/refs" -Headers $headers -Method Post -Body $refTagBody -ContentType "application/json"
    Write-Host "   Referencia refs/tags/v2.0.0 creada!"
} catch {
    Write-Host "   Aviso al crear tag git: $($_.Exception.Message)"
}

Write-Host "7. Creando GitHub Release v2.0.0..."
$releaseBody = @{
    tag_name = "v2.0.0"
    target_commitish = "master"
    name = "Equation Explorer v2.0.0 - Interactive Computable Physics Graph"
    body = @"
## Equation Explorer v2.0.0 🔭⚡

Laboratorio interactivo y computable de física matemática desplegado en GitHub Pages:
**https://lorenhey.github.io/equation-explorer/**

### Novedades en v2.0.0:
- **Grafo de Conocimiento Topológico Interactivo:** 137 ecuaciones, 30 magnitudes físicas, 8 constantes universales y 12 hipótesis modeladas como un grafo bipartito con derivaciones causales.
- **Motor de Derivación y Resolución Paso a Paso:** Despejes algebraicos analíticos, validación dimensional con unidades del Sistema Internacional (SI) y evaluación numérica en tiempo real con notación científica.
- **8 Escenarios de Ingeniería Preconfigurados:** Dinámica rotacional, gravitación y leyes de Kepler, péndulo simple, gas ideal, dilatación relativista, equivalencia masa-energía, ley de Ohm y potencial libre de Gibbs.
- **Catálogo Enciclopédico:** Búsqueda rápida, fichas técnicas con KaTeX y diccionarios completos de constantes y magnitudes.
- **Tratado Teórico Formal:** Monografía completa en español argentino sobre hipergrafos físicos, análisis dimensional de Buckingham y algoritmos de deducción transitiva.
- **Suite CLI `eqx` & Terminal Web:** Simulador interactivo en navegador y paquete Python 3.10+ instalable.
- **Despliegue Continuo:** GitHub Actions Pages automático con verificación HTTP 200 OK.
"@
    draft = $false
    prerelease = $false
} | ConvertTo-Json -Depth 5

try {
    $relRes = Invoke-RestMethod -Uri "$baseUri/releases" -Headers $headers -Method Post -Body $releaseBody -ContentType "application/json"
    Write-Host "   Release v2.0.0 creada con éxito: $($relRes.html_url)"
} catch {
    Write-Host "   Aviso al crear release: $($_.Exception.Message)"
}

Write-Host "=== Despliegue en GitHub completado exitosamente! ==="
