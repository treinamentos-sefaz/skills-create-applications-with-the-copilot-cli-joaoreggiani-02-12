#!/usr/bin/env node
/**
 * Calculadora CLI com as quatro operações básicas.
 *
 * Uso: node src/calculator.js <operação> <a> <b>
 *
 * Operações suportadas:
 *   addition        (ou +)  adição:        a + b
 *   subtraction     (ou -)  subtração:     a - b
 *   multiplication  (ou *)  multiplicação: a * b
 *   division        (ou /)  divisão:       a / b (b não pode ser zero)
 *
 * Exemplos:
 *   node src/calculator.js addition 2 3        # 5
 *   node src/calculator.js subtraction 10 4    # 6
 *   node src/calculator.js multiplication 6 7  # 42
 *   node src/calculator.js division 9 3        # 3
 */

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
  const key = SYMBOL_ALIASES[operation] || operation;
  const fn = OPERATIONS[key];
  if (!fn) {
    throw new Error(
      `operação desconhecida "${operation}". Use: ${Object.keys(OPERATIONS).join(', ')}.`
    );
  }
  const a = parseOperand(rawA, 'a');
  const b = parseOperand(rawB, 'b');
  return fn(a, b);
}

function main(argv) {
  const [operation, rawA, rawB] = argv;
  if (operation === undefined || rawA === undefined || rawB === undefined) {
    console.error('Uso: node src/calculator.js <operação> <a> <b>');
    console.error(`Operações: ${Object.keys(OPERATIONS).join(', ')} (ou ${Object.keys(SYMBOL_ALIASES).join(', ')}).`);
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

module.exports = { calculate, OPERATIONS };
