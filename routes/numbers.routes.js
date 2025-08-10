import express from 'express';
import { getNumberFactHandler } from '../controllers/numbers.controller.js';

const router = express.Router();

router.get('/:type/:number', getNumberFactHandler);

export default router;
