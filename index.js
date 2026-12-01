// CODIGO DE TESTE
// DISCIPLINA: SEGURANÇA NO PROCESSO DE DESENVOLVIMENTO DE SOFTWARE
const express = require('express');
const jsonwebtoken = require('jsonwebtoken');

const app = express();
app.use(express.json());

// Rota de emissão de token (permanece disponível para testes)
const SECRET_KEY = process.env.SECRET_KEY || 'edu_learn_secret';
app.get('/token', (req, res) => {
  const user = req.query.user || 'guest';
  const role = req.query.role || 'professor';
  const payload = { sub: user, role };
  const token = jsonwebtoken.sign(payload, SECRET_KEY, { expiresIn: '1h' });
  res.json({ token });
});

// Inicia o servidor
const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`EduLearn User Service rodando na porta ${PORT}`);
  });
}

// Calcula apenas expressões aritméticas, sem executar código arbitrário.
function calculate(input) {
  if (typeof input !== 'string' || input.length > 200 || !/^[0-9+*/().\s-]+$/.test(input)) return null;
  const tokens = input.match(/\d+(?:\.\d+)?|[()+*/-]/g);
  if (!tokens || tokens.join('') !== input.replace(/\s/g, '')) return null;
  let i = 0;
  function factor() {
    if (tokens[i] === '+' || tokens[i] === '-') {
      const sign = tokens[i++] === '-' ? -1 : 1;
      return sign * factor();
    }
    if (tokens[i] === '(') {
      i++;
      const result = expression();
      if (tokens[i++] !== ')') throw new Error('expressão inválida');
      return result;
    }
    if (!/^\d+(?:\.\d+)?$/.test(tokens[i] || '')) throw new Error('número esperado');
    return Number(tokens[i++]);
  }
  function term() {
    let result = factor();
    while (tokens[i] === '*' || tokens[i] === '/') {
      const operator = tokens[i++];
      const next = factor();
      result = operator === '*' ? result * next : result / next;
    }
    return result;
  }
  function expression() {
    let result = term();
    while (tokens[i] === '+' || tokens[i] === '-') {
      const operator = tokens[i++];
      const next = term();
      result = operator === '+' ? result + next : result - next;
    }
    return result;
  }
  try {
    const result = expression();
    return i === tokens.length && Number.isFinite(result) ? result : null;
  } catch {
    return null;
  }
}

app.get('/calc', (req, res) => {
  const expr = req.query.expr || '2+2';
  res.json({ result: calculate(expr) });
});

module.exports = { app, calculate };
