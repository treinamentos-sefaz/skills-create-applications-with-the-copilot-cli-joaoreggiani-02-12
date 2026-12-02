#!/usr/bin/env node
/**
 * Calculadora CLI com as quatro operações básicas e operações adicionais.
 *
 * Uso: node src/calculator.js <operação> <a> <b>
 *      node src/calculator.js square-root <a>
 *
 * Operações binárias:
 *   addition        (ou +)  adição:        a + b
 *   subtraction     (ou -)  subtração:     a - b
 *   multiplication  (ou *)  multiplicação: a * b
 *   division        (ou /)  divisão:       a / b (b não pode ser zero)
 *   modulo                  resto:         a % b (b não pode ser zero)
 *   exponentiation          potência:      a ^ b (função power)
 *
 * Operação unária:
 *   square-root             raiz quadrada de a (a não pode ser negativo)
 *
 * Exemplos:
 *   node src/calculator.js addition 2 3        # 5
 *   node src/calculator.js subtraction 10 4    # 6
 *   node src/calculator.js multiplication 6 7  # 42
 *   node src/calculator.js division 9 3        # 3
 *   node src/calculator.js modulo 10 3         # 1
 *   node src/calculator.js exponentiation 2 8  # 256
 *   node src/calculator.js square-root 9       # 3
 */

function modulo(a, b) {
  if (b === 0) {
    throw new Error('módulo por zero não é permitido.');
  }
  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error('raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(n);
}

const OPERATIONS = {
  addition: (a, b) => a + b,
  subtraction: (a, b) => a - b,
  multiplication: (a, b) => a * b,
  division: (a, b) => {
    if (b === 0) {
      throw new Error('divisão por zero não é permitida.');
    }
    return a / b;
  },
  modulo,
  exponentiation: power,
};

const UNARY_OPERATIONS = {
  'square-root': squareRoot,
};

// Atalhos com os símbolos exibidos na calculadora.
const SYMBOL_ALIASES = {
  '+': 'addition',
  '-': 'subtraction',
  '*': 'multiplication',
  '/': 'division',
};

function parseOperand(value, name) {
  const number = Number(value);
  if (value.trim() === '' || !Number.isFinite(number)) {
    throw new Error(`o operando ${name} ("${value}") não é um número válido.`);
  }
  return number;
}

function calculate(operation, rawA, rawB) {
  const key = Object.hasOwn(SYMBOL_ALIASES, operation) ? SYMBOL_ALIASES[operation] : operation;

  if (Object.hasOwn(UNARY_OPERATIONS, key)) {
    return UNARY_OPERATIONS[key](parseOperand(rawA, 'a'));
  }

  if (!Object.hasOwn(OPERATIONS, key)) {
    const names = [...Object.keys(OPERATIONS), ...Object.keys(UNARY_OPERATIONS)];
    throw new Error(`operação desconhecida "${operation}". Use: ${names.join(', ')}.`);
  }

  const a = parseOperand(rawA, 'a');
  const b = parseOperand(rawB, 'b');
  return OPERATIONS[key](a, b);
}

function main(argv) {
  const [operation, rawA, rawB] = argv;
  const isUnary = Object.hasOwn(UNARY_OPERATIONS, operation);
  if (operation === undefined || rawA === undefined || (!isUnary && rawB === undefined)) {
    console.error('Uso: node src/calculator.js <operação> <a> <b>');
    console.error('       node src/calculator.js square-root <a>');
    console.error(`Operações binárias: ${Object.keys(OPERATIONS).join(', ')} (ou ${Object.keys(SYMBOL_ALIASES).join(', ')}).`);
    console.error(`Operações unárias: ${Object.keys(UNARY_OPERATIONS).join(', ')}.`);
    return 1;
  }

  try {
    console.log(calculate(operation, rawA, rawB));
    return 0;
  } catch (error) {
    console.error(`Erro: ${error.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { calculate, OPERATIONS, UNARY_OPERATIONS, modulo, power, squareRoot };
