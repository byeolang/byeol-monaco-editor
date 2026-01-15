export const byeolLanguage = {
  keywords: [
    'def', 'as', 'is', 'ctor', 'in', 'next', 'else',
    'for', 'if', 'ret', 'while', 'with', 'pack', 'break', 'get',
    'set', 'end', 'true', 'false', 'only', 'enum'
  ],

  typeKeywords: [
    'void', 'err', 'int', 'super', 'byte', 'flt', 'str', 'bool', 'me', 'it', 'nul'
  ],

  operators: [
    '=', '>', '<', '!', '~', ':', '==', '<=', '>=', '!=',
    '&&', '||', '++', '--', '+', '-', '*', '/', '&', '|', '^', '%',
    '<<', '>>', '>>>', '+=', '-=', '*=', '/=', '&=', '|=', '^=',
    '%=', ':=', '..', '===', '?', '?.', '::'
  ],

  // we include these common regular expressions
  symbols:  /[=><!~?:&|+\-*\/\^%\:]+/,

  // C# style strings
  escapes: /\\(?:[abfnrtv\\"']|x[0-9A-Fa-f]{1,4}|u[0-9A-Fa-f]{4}|U[0-9A-Fa-f]{8})/,

  // The main tokenizer for our languages
  tokenizer: {
    root: [
      // special functions (@ctor, @get, @set, etc.)
      [/@[a-zA-Z_]\w*/, 'annotation'],

      // identifiers and keywords
      [/[a-z_$][\w$]*/, { cases: { '@typeKeywords': 'type',
                                   '@keywords': 'keyword',
                                   '@default': 'identifier' } }],
      [/[A-Z][\w\$]*/, 'type.identifier' ],  // to show class names nicely

      // whitespace
      { include: '@whitespace' },

      // delimiters and operators
      [/[{}()\[\]]/, '@brackets'],
      [/[<>](?!@symbols)/, '@brackets'],
      [/@symbols/, { cases: { '@operators': 'operator',
                              '@default'  : '' } } ],

      // numbers
      [/0[oO][0-7]+/, 'number.octal'],  // octal numbers (e.g., 017)
      [/\d*\.\d+([eE][\-+]?\d+)?/, 'number.float'],
      [/0[xX][0-9a-fA-F]+/, 'number.hex'],
      [/\d+/, 'number'],

      // delimiter: after number because of .\d floats
      [/[,.]/, 'delimiter'],

      // strings (double quotes)
      [/"([^"\\]|\\.)*$/, 'string.invalid' ],  // non-terminated string
      [/"/,  { token: 'string.quote', bracket: '@open', next: '@string' } ],

      // strings (single quotes)
      [/'([^'\\]|\\.)*$/, 'string.invalid' ],  // non-terminated string
      [/'/,  { token: 'string.quote', bracket: '@open', next: '@stringSingle' } ],
    ],

    comment: [
    ],

    string: [
      [/[^\\"]+/,  'string'],
      [/@escapes/, 'string.escape'],
      [/\\./,      'string.escape.invalid'],
      [/"/,        { token: 'string.quote', bracket: '@close', next: '@pop' } ]
    ],

    stringSingle: [
      [/[^\\']+/,  'string'],
      [/@escapes/, 'string.escape'],
      [/\\./,      'string.escape.invalid'],
      [/'/,        { token: 'string.quote', bracket: '@close', next: '@pop' } ]
    ],

    whitespace: [
      [/[ \t\r\n]+/, 'white'],
      [/##/, { token: 'comment', next: '@commentBlock' }], // multi line comment start
      [/#[^\n]*/, 'comment'], // one line comment
    ],

    commentBlock: [
      [/##/, { token: 'comment', next: '@pop' }], // multi line comment end
      [/./, 'comment'], // any character in comment
    ],
  },
}
