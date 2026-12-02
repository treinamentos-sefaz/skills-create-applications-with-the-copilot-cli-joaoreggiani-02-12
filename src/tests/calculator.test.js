const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const path = require('node:path');
const { calculate, modulo, power, squareRoot } = require('../calculator.js');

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

describe('modulo', () => {
  test('retorna o resto da divisão (5 % 2)', () => {
    assert.equal(modulo(5, 2), 1);
  });

  test('resto zero quando a divisão é exata', () => {
    assert.equal(modulo(10, 5), 0);
  });

  test('zero como dividendo resulta em zero', () => {
    assert.equal(modulo(0, 7), 0);
  });

  test('resto segue o sinal do dividendo', () => {
    assert.equal(modulo(-7, 3), -1);
    assert.equal(modulo(7, -3), 1);
  });

  test('módulo com decimais', () => {
    assert.equal(modulo(5.5, 2), 1.5);
  });

  test('lança erro ao usar zero como divisor', () => {
    assert.throws(() => modulo(5, 0), {
      message: 'módulo por zero não é permitido.',
    });
  });

  test('aceita o nome modulo pela CLI', () => {
    assert.equal(calculate('modulo', '5', '2'), 1);
  });

  test('lança erro de módulo por zero pela CLI', () => {
    assert.throws(() => calculate('modulo', '5', '0'), /módulo por zero/);
  });
});

describe('power', () => {
  test('eleva a base ao expoente (2 ^ 3)', () => {
    assert.equal(power(2, 3), 8);
  });

  test('qualquer número elevado a zero é 1', () => {
    assert.equal(power(9, 0), 1);
  });

  test('zero elevado a zero é 1', () => {
    assert.equal(power(0, 0), 1);
  });

  test('zero elevado a expoente positivo é zero', () => {
    assert.equal(power(0, 5), 0);
  });

  test('expoente negativo retorna o inverso da potência', () => {
    assert.equal(power(2, -1), 0.5);
    assert.equal(power(4, -2), 0.0625);
  });

  test('base negativa com expoente par é positiva', () => {
    assert.equal(power(-2, 4), 16);
  });

  test('base negativa com expoente ímpar é negativa', () => {
    assert.equal(power(-2, 3), -8);
  });

  test('expoente fracionário calcula raiz', () => {
    assert.equal(power(9, 0.5), 3);
  });

  test('aceita o nome exponentiation pela CLI', () => {
    assert.equal(calculate('exponentiation', '2', '3'), 8);
  });
});

describe('squareRoot', () => {
  test('calcula a raiz quadrada (√16)', () => {
    assert.equal(squareRoot(16), 4);
  });

  test('raiz de zero é zero', () => {
    assert.equal(squareRoot(0), 0);
  });

  test('raiz de um é um', () => {
    assert.equal(squareRoot(1), 1);
  });

  test('raiz de decimal', () => {
    assert.equal(squareRoot(0.25), 0.5);
  });

  test('raiz de número não quadrado perfeito', () => {
    assert.equal(squareRoot(2), Math.SQRT2);
  });

  test('lança erro para número negativo', () => {
    assert.throws(() => squareRoot(-4), {
      message: 'raiz quadrada de número negativo não é permitida.',
    });
  });

  test('aceita square-root pela CLI', () => {
    assert.equal(calculate('square-root', '9'), 3);
  });

  test('lança erro de raiz de negativo pela CLI', () => {
    assert.throws(() => calculate('square-root', '-4'), /raiz quadrada de número negativo/);
  });

  test('ignora segundo operando na operação unária', () => {
    assert.equal(calculate('square-root', '16', 'abc'), 4);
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
