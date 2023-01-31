/**
 * EQUATION EXPLORER - Formateador Matemático HTML/CSS / Dependency-Free HTML/CSS Math Formatter
 * Convierte expresiones LaTeX/simbólicas del corpus en marcado HTML semántico / Converts LaTeX/symbolic expressions into semantic HTML.
 * Dedicado al dominio público / Dedicated to the public domain (CC0 1.0 Universal).
 */

(function () {
  'use strict';

  const COMMAND_SYMBOLS = {
    Delta: 'Δ',
    Theta: 'Θ',
    Omega: 'Ω',
    Pi: 'Π',
    Sigma: 'Σ',
    alpha: 'α',
    beta: 'β',
    gamma: 'γ',
    delta: 'δ',
    epsilon: 'ε',
    varepsilon: 'ε',
    zeta: 'ζ',
    eta: 'η',
    theta: 'θ',
    lambda: 'λ',
    mu: 'μ',
    pi: 'π',
    rho: 'ρ',
    sigma: 'σ',
    tau: 'τ',
    phi: 'φ',
    omega: 'ω',
    cdot: '·',
    times: '×',
    pm: '±',
    approx: '≈',
    neq: '≠',
    le: '≤',
    ge: '≥',
    ll: '≪',
    gg: '≫',
    to: '→',
    implies: '⇒',
    cup: '∪',
    cap: '∩',
    in: '∈',
    subset: '⊂',
    emptyset: '∅',
    infty: '∞',
    partial: '∂',
    quad: '\u2003',
    qquad: '\u2003\u2003',
    sin: 'sin',
    cos: 'cos',
    tan: 'tan',
    ln: 'ln',
    log: 'log'
  };

  const BARE_IDENT_MAP = {
    epsilon: 'ε',
    varepsilon: 'ε',
    mu: 'μ',
    gamma: 'γ',
    beta: 'β',
    alpha: 'α',
    delta: 'δ',
    theta: 'θ',
    Theta: 'Θ',
    Delta: 'Δ',
    Omega: 'Ω',
    pi: 'π',
    rho: 'ρ',
    sigma: 'σ',
    tau: 'τ',
    omega: 'ω',
    lambda: 'λ',
    phi: 'φ'
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function readBraced(src, pos) {
    while (pos < src.length && src[pos] === ' ') pos++;
    if (pos >= src.length) return { content: '', next: pos };
    if (src[pos] !== '{') {
      return { content: src[pos], next: pos + 1 };
    }
    let depth = 0;
    let i = pos;
    for (; i < src.length; i++) {
      if (src[i] === '\\') {
        i++;
        continue;
      }
      if (src[i] === '{') depth++;
      else if (src[i] === '}') {
        depth--;
        if (depth === 0) {
          return { content: src.slice(pos + 1, i), next: i + 1 };
        }
      }
    }
    return { content: src.slice(pos + 1), next: src.length };
  }

  function parseMath(src) {
    let out = '';
    let i = 0;
    const len = src.length;

    while (i < len) {
      const ch = src[i];

      // Comandos LaTeX con barra invertida
      if (ch === '\\') {
        if (i + 1 < len && src[i + 1] === ' ') {
          out += '&nbsp;';
          i += 2;
          continue;
        }
        if (i + 1 < len && (src[i + 1] === '{' || src[i + 1] === '}' || src[i + 1] === ',' || src[i + 1] === ';')) {
          const sym = src[i + 1];
          out += (sym === ',' || sym === ';') ? '&thinsp;' : escapeHtml(sym);
          i += 2;
          continue;
        }

        let j = i + 1;
        while (j < len && /[A-Za-z]/.test(src[j])) j++;
        const cmd = src.slice(i + 1, j);
        i = j;

        if (cmd === 'frac') {
          const num = readBraced(src, i);
          const den = readBraced(src, num.next);
          i = den.next;
          out += `<span class="m-frac"><span class="m-num">${parseMath(num.content)}</span><span class="m-den">${parseMath(den.content)}</span></span>`;
          continue;
        }

        if (cmd === 'sqrt') {
          const body = readBraced(src, i);
          i = body.next;
          out += `<span class="m-sqrt"><span class="m-rad" aria-hidden="true">√</span><span class="m-radicand">${parseMath(body.content)}</span></span>`;
          continue;
        }

        if (cmd === 'text' || cmd === 'mathrm') {
          const body = readBraced(src, i);
          i = body.next;
          out += `<span class="m-rm">${escapeHtml(body.content)}</span>`;
          continue;
        }

        if (cmd === 'mathbf') {
          const body = readBraced(src, i);
          i = body.next;
          out += `<strong class="m-bf">${parseMath(body.content)}</strong>`;
          continue;
        }

        if (cmd === 'mathcal') {
          const body = readBraced(src, i);
          i = body.next;
          out += `<span class="m-cal">${escapeHtml(body.content)}</span>`;
          continue;
        }

        if (cmd === 'left' || cmd === 'right') {
          if (i < len) {
            const delim = src[i];
            i++;
            if (delim !== '.') {
              out += `<span class="m-delim">${escapeHtml(delim)}</span>`;
            }
          }
          continue;
        }

        if (Object.prototype.hasOwnProperty.call(COMMAND_SYMBOLS, cmd)) {
          const mapped = COMMAND_SYMBOLS[cmd];
          if (cmd === 'cdot' || cmd === 'times' || cmd === 'approx' || cmd === 'implies' || cmd === 'neq' || cmd === 'to' || cmd === 'cup' || cmd === 'in' || cmd === 'subset') {
            out += `<span class="m-op">${mapped}</span>`;
          } else if (cmd === 'sin' || cmd === 'cos' || cmd === 'tan' || cmd === 'ln' || cmd === 'log') {
            out += `<span class="m-rm">${mapped}</span>`;
          } else if (/^[a-z]/.test(cmd) && mapped.length === 1 && !['·', '×', '±', '≈', '≠', '≤', '≥', '≪', '≫', '→', '⇒', '∪', '∩', '∈', '⊂', '∅', '∞', '∂'].includes(mapped)) {
            out += `<var class="m-var">${mapped}</var>`;
          } else {
            out += `<span class="m-sym">${mapped}</span>`;
          }
          continue;
        }

        // Comando desconocido: mostrar limpio sin barra
        out += `<span class="m-rm">${escapeHtml(cmd)}</span>`;
        continue;
      }

      // Superíndices
      if (ch === '^') {
        i++;
        if (i < len && src[i] === '{') {
          const grp = readBraced(src, i);
          i = grp.next;
          out += `<sup>${parseMath(grp.content)}</sup>`;
        } else if (i < len) {
          out += `<sup>${parseMath(src[i])}</sup>`;
          i++;
        }
        continue;
      }

      // Subíndices (admite A_10, k_B, epsilon_0 o _{...})
      if (ch === '_') {
        i++;
        if (i < len && src[i] === '{') {
          const grp = readBraced(src, i);
          i = grp.next;
          out += `<sub>${parseMath(grp.content)}</sub>`;
        } else {
          let j = i;
          while (j < len && /[A-Za-z0-9]/.test(src[j])) j++;
          const sub = src.slice(i, j);
          i = j;
          if (sub) {
            out += `<sub>${escapeHtml(sub)}</sub>`;
          }
        }
        continue;
      }

      // Grupos con llaves sueltas
      if (ch === '{') {
        const grp = readBraced(src, i);
        i = grp.next;
        out += parseMath(grp.content);
        continue;
      }

      // Identificadores alfabéticos (variables, griegas sin barra como gamma, epsilon_0, Delta_U)
      if (/[A-Za-z]/.test(ch)) {
        let j = i;
        while (j < len && /[A-Za-z]/.test(src[j])) j++;
        const word = src.slice(i, j);
        i = j;

        // Caso especial Delta_U (Delta seguido de _U -> ΔU)
        if (word === 'Delta' && i < len && src[i] === '_') {
          i++;
          let k = i;
          while (k < len && /[A-Za-z0-9]/.test(src[k])) k++;
          const target = src.slice(i, k);
          i = k;
          out += `<span class="m-sym">Δ</span><var class="m-var">${escapeHtml(target)}</var>`;
          continue;
        }

        if (Object.prototype.hasOwnProperty.call(BARE_IDENT_MAP, word)) {
          const sym = BARE_IDENT_MAP[word];
          if (/^[A-Z]/.test(word)) {
            out += `<span class="m-sym">${sym}</span>`;
          } else {
            out += `<var class="m-var">${sym}</var>`;
          }
          continue;
        }

        if (word.length === 1) {
          out += `<var class="m-var">${word}</var>`;
        } else {
          // Secuencia de letras en expresión matemática
          out += `<span class="m-rm">${escapeHtml(word)}</span>`;
        }
        continue;
      }

      // Números (incluyendo notación científica 5.972e+24 o 1.2e-3)
      if (/[0-9]/.test(ch)) {
        let j = i;
        while (j < len && /[0-9.]/.test(src[j])) j++;
        if (j < len && (src[j] === 'e' || src[j] === 'E') && j + 1 < len && /[+-0-9]/.test(src[j + 1])) {
          const mantissa = src.slice(i, j);
          j++;
          let sign = '';
          if (src[j] === '+' || src[j] === '-') {
            sign = src[j] === '-' ? '−' : '';
            j++;
          }
          let k = j;
          while (k < len && /[0-9]/.test(src[k])) k++;
          const exp = src.slice(j, k).replace(/^0+(?=\d)/, '');
          i = k;
          out += `<span class="m-num-lit">${mantissa} × 10<sup>${sign}${exp}</sup></span>`;
          continue;
        }
        out += `<span class="m-num-lit">${src.slice(i, j)}</span>`;
        i = j;
        continue;
      }

      // Operadores y signos
      if (ch === '=') {
        out += '<span class="m-op">=</span>';
        i++;
        continue;
      }
      if (ch === '+') {
        out += '<span class="m-op">+</span>';
        i++;
        continue;
      }
      if (ch === '-') {
        // Distinguir signo unario (inicio o tras '(' o '=') de resta binaria
        const prev = src.slice(0, i).trimEnd();
        const isUnary = prev === '' || /[(=,^+\-×·/]$/.test(prev);
        out += isUnary ? '−' : '<span class="m-op">−</span>';
        i++;
        continue;
      }
      if (ch === '*') {
        if (i + 1 < len && src[i + 1] === '*') {
          // Potencia estilo Python **
          i += 2;
          let j = i;
          while (j < len && /[0-9]/.test(src[j])) j++;
          if (j > i) {
            out += `<sup>${src.slice(i, j)}</sup>`;
            i = j;
          }
          continue;
        }
        out += '<span class="m-op">·</span>';
        i++;
        continue;
      }
      if (ch === ' ') {
        // Espacios se normalizan por los operadores; preservar solo si hace falta
        i++;
        continue;
      }

      out += escapeHtml(ch);
      i++;
    }

    return out;
  }

  function renderMathHtml(expr, displayMode = false) {
    if (!expr) return '';
    const cleaned = String(expr).trim().replace(/^\$\$|\$\$$/g, '').replace(/^\\\(|\\\)$/g, '');
    const cls = displayMode ? 'math-expr math-display-block' : 'math-expr';
    return `<span class="${cls}">${parseMath(cleaned)}</span>`;
  }

  function renderSymbolHtml(sym) {
    if (!sym) return '';
    return `<span class="math-expr">${parseMath(String(sym).trim())}</span>`;
  }

  window.MathFormat = {
    render: renderMathHtml,
    symbol: renderSymbolHtml,
    escapeHtml: escapeHtml
  };
})();
