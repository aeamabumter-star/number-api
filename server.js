import express from 'express';
import numbersRoutes from './routes/numbers.routes.js';
import { createLogger } from './utils/logger.js';

const app = express();
const PORT = process.env.PORT || 3000;

const logger = createLogger('Server');

app.use((req, res, next) => {
  logger.http(`${req.method} ${req.url}`);
  next();
});

app.use('/api/numberfact', numbersRoutes);

app.use((err, req, res, next) => {
  logger.error(`Error: ${err.message}`);
  res.status(500).json({ message: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  logger.info(`Server is running  -->>> ${PORT}`);
});
