import { Component, computed, input } from '@angular/core';

export type CodeLanguage = 'cpp' | 'java' | 'python' | 'ts';

interface CodeToken {
  text: string;
  kind: 'plain' | 'keyword' | 'string' | 'number' | 'comment' | 'type' | 'function';
}

interface CodeRow {
  source: string;
  explanation: string;
}

interface TokenizedCodeRow extends CodeRow {
  tokens: CodeToken[];
}

const KEYWORDS = new Set([
  'auto',
  'bool',
  'break',
  'case',
  'char',
  'class',
  'const',
  'continue',
  'def',
  'do',
  'double',
  'elif',
  'else',
  'enum',
  'export',
  'false',
  'final',
  'float',
  'for',
  'from',
  'function',
  'if',
  'import',
  'in',
  'int',
  'interface',
  'let',
  'long',
  'namespace',
  'new',
  'null',
  'private',
  'public',
  'return',
  'short',
  'static',
  'string',
  'struct',
  'switch',
  'this',
  'throw',
  'true',
  'try',
  'using',
  'var',
  'void',
  'while',
]);
const TYPES = new Set(['Array', 'Map', 'Set', 'String', 'List', 'Queue', 'Stack']);
const TOKEN_PATTERN =
  /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b[A-Za-z_$][\w$]*\b|\b\d+(?:\.\d+)?\b|\s+|.)/g;

@Component({
  selector: 'dsa-code-explanation',
  standalone: true,
  templateUrl: './code-explanation.component.html',
  styleUrl: './code-explanation.component.css',
})
export class CodeExplanationComponent {
  readonly code = input.required<string>();
  readonly language = input.required<CodeLanguage>();
  readonly showExplanation = input(true);

  protected readonly rows = computed<TokenizedCodeRow[]>(() =>
    this.code()
      .split('\n')
      .map((line) => {
        const row = this.splitExplanation(line);
        return { ...row, tokens: this.tokens(row.source) };
      }),
  );

  protected tokens(source: string): CodeToken[] {
    const tokens: CodeToken[] = [];

    for (const match of source.matchAll(TOKEN_PATTERN)) {
      const text = match[0];
      const kind: CodeToken['kind'] = /^["'`]/.test(text)
        ? 'string'
        : /^\d/.test(text)
          ? 'number'
          : KEYWORDS.has(text)
            ? 'keyword'
            : TYPES.has(text)
              ? 'type'
              : /^[A-Za-z_$][\w$]*$/.test(text) &&
                  source
                    .slice(match.index! + text.length)
                    .trimStart()
                    .startsWith('(')
                ? 'function'
                : 'plain';
      tokens.push({ text, kind });
    }

    return tokens;
  }

  private splitExplanation(line: string): CodeRow {
    const marker = this.language() === 'python' ? '#' : '//';
    let quote = '';
    let escaped = false;

    for (let index = 0; index < line.length; index++) {
      const char = line[index];
      if (escaped) {
        escaped = false;
        continue;
      }
      if (char === '\\' && quote) {
        escaped = true;
        continue;
      }
      if (quote) {
        if (char === quote) quote = '';
        continue;
      }
      if (char === '"' || char === "'" || (this.language() === 'ts' && char === '`')) {
        quote = char;
        continue;
      }
      if (line.startsWith(marker, index)) {
        if (marker === '#' && index === 0 && line.startsWith('#include')) continue;
        return {
          source: line.slice(0, index).trimEnd(),
          explanation: line.slice(index + marker.length).trim(),
        };
      }
    }

    return { source: line, explanation: '' };
  }
}
