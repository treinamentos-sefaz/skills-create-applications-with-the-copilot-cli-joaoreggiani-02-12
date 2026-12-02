const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const path = require('node:path');
const { calculate } = require('../calculator.js');

const CLI = path.join(__dirname, '..', 'calculator.js');

describe('addition', () => {
  test('soma inteiros positivos (2 + 3)', () => {
    assert.equal(calculate('addition', '2', '3'), 5);
  });

  test('soma com zero', () => {
    assert.equal(calculate('addition', '7', '0'), 7);
  });

  test('soma números negativos', () => {
    assert.equal(calculate('addition', '-4', '-6'), -10);
  });

  test('soma positivo com negativo', () => {
    assert.equal(calculate('addition', '-5', '3'), -2);
  });

  test('soma decimais', () => {
    assert.equal(calculate('addition', '1.5', '2'), 3.5);
  });

  test('aceita o símbolo + como atalho', () => {
    assert.equal(calculate('+', '2', '3'), 5);
  });
});

describe('subtraction', () => {
  test('subtrai inteiros (10 - 4)', () => {
    assert.equal(calculate('subtraction', '10', '4'), 6);
  });

  test('resultado negativo quando o segundo operando é maior', () => {
    assert.equal(calculate('subtraction', '5', '8'), -3);
  });

  test('subtrai zero', () => {
    assert.equal(calculate('subtraction', '9', '0'), 9);
  });

  test('subtrai decimais', () => {
    assert.equal(calculate('subtraction', '2.5', '0.5'), 2);
  });

  test('aceita o símbolo - como atalho', () => {
    assert.equal(calculate('-', '10', '4'), 6);
  });
});

describe('multiplication', () => {
  test('multiplica inteiros (45 * 2)', () => {
    assert.equal(calculate('multiplication', '45', '2'), 90);
  });

  test('multiplicação por zero', () => {
    assert.equal(calculate('multiplication', '123', '0'), 0);
  });

  test('multiplicação por um', () => {
    assert.equal(calculate('multiplication', '17', '1'), 17);
  });

  test('sinais: negativo vezes negativo é positivo', () => {
    assert.equal(calculate('multiplication', '-3', '-4'), 12);
  });

  test('sinais: positivo vezes negativo é negativo', () => {
    assert.equal(calculate('multiplication', '-3', '4'), -12);
  });

  test('multiplica decimais', () => {
    assert.equal(calculate('multiplication', '1.5', '4'), 6);
  });

  test('aceita o símbolo * como atalho', () => {
    assert.equal(calculate('*', '45', '2'), 90);
  });
});

describe('division', () => {
  test('divide inteiros exatamente (20 / 5)', () => {
    assert.equal(calculate('division', '20', '5'), 4);
  });

  test('divisão com resultado decimal', () => {
    assert.equal(calculate('division', '1', '4'), 0.25);
  });

  test('divisão de zero por número não nulo', () => {
    assert.equal(calculate('division', '0', '7'), 0);
  });

  test('divisão por número negativo', () => {
    assert.equal(calculate('division', '10', '-2'), -5);
  });

  test('aceita o símbolo / como atalho', () => {
    assert.equal(calculate('/', '20', '5'), 4);
  });

  test('lança erro ao dividir por zero', () => {
    assert.throws(() => calculate('division', '1', '0'), {
      message: 'divisão por zero não é permitida.',
    });
  });

  test('lança erro ao dividir por zero com sinal negativo (-0)', () => {
    assert.throws(() => calculate('division', '5', '-0'), {
      message: 'divisão por zero não é permitida.',
    });
  });
});

describe('validação de entrada', () => {
  test('rejeita operação desconhecida', () => {
    assert.throws(() => calculate('power', '2', '3'), /operação desconhecida "power"/);
  });

  test('rejeita operando não numérico', () => {
    assert.throws(() => calculate('addition', 'abc', '2'), /operando a \("abc"\)/);
  });

  test('rejeita segundo operando não numérico', () => {
    assert.throws(() => calculate('addition', '2', 'xyz'), /operando b \("xyz"\)/);
  });

  test('rejeita operando vazio', () => {
    assert.throws(() => calculate('addition', '', '2'), /operando a/);
  });

  test('rejeita operando só com espaços', () => {
    assert.throws(() => calculate('addition', '   ', '2'), /operando a/);
  });

  test('rejeita Infinity como operando', () => {
    assert.throws(() => calculate('multiplication', 'Infinity', '2'), /operando a/);
  });

  test('rejeita nomes herdados do protótipo como operação', () => {
    assert.throws(() => calculate('constructor', '1', '2'), /operação desconhecida/);
  });
});

describe('interface de linha de comando', () => {
  const run = (...args) => spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8' });

  test('imprime o resultado e sai com código 0', () => {
    const result = run('multiplication', '45', '2');
    assert.equal(result.status, 0);
    assert.equal(result.stdout.trim(), '90');
  });

  test('sai com código 1 e mensagem de erro na divisão por zero', () => {
    const result = run('division', '1', '0');
    assert.equal(result.status, 1);
    assert.match(result.stderr, /divisão por zero/);
  });

  test('sai com código 1 e mostra uso quando faltam argumentos', () => {
    const result = run('addition', '2');
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Uso:/);
  });

  test('execução com símbolos da imagem produz os resultados esperados', () => {
    const output = execFileSync(process.execPath, [CLI, '-', '10', '4'], { encoding: 'utf8' });
    assert.equal(output.trim(), '6');
  });
});
