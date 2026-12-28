import { createHash, timingSafeEqual } from 'node:crypto';
import { INITIAL_LEADS } from './_leads.js';

const MIN_LENGTH = 10;
const hash = (value) => createHash('sha256').update(value).digest();

// A lista só sai do servidor com a senha certa (variável PAINEL_SENHA na Vercel).
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'metodo' });

  const expected = process.env.PAINEL_SENHA || '';
  if (expected.length < MIN_LENGTH) return res.status(503).json({ error: 'sem-senha' });

  const given = typeof req.body?.senha === 'string' ? req.body.senha : '';
  if (!timingSafeEqual(hash(given), hash(expected))) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return res.status(401).json({ error: 'senha' });
  }
  return res.status(200).json({ leads: INITIAL_LEADS });
}
