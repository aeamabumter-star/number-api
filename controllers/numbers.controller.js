import { getNumberFact } from '../services/numbers.service.js';

export async function getNumberFactHandler(req, res, next) {
  try {
    const { type, number } = req.params;
    const data = await getNumberFact(type, number);
    res.json(data);
  } catch (err) {
    next(err);
  }
}
