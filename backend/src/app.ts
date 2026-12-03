import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import userRoutes from './routes/userRoutes';
import floodZoneRoutes from './routes/floodZoneRoutes';
import infrastructureRoutes from './routes/infrastructureRoutes';
import resourceRoutes from './routes/resourceRoutes';
import alertRoutes from './routes/alertRoutes';
import weatherRoutes from './routes/weatherRoutes';
import reportRoutes from './routes/reportRoutes';
import statsRoutes from './routes/statsRoutes';
import { logger } from './utils/logger';

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } }));

app.use('/api/users', userRoutes);
app.use('/api/flood-zones', floodZoneRoutes);
app.use('/api/infrastructure', infrastructureRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/stats', statsRoutes);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', environment: process.env.NODE_ENV });
});

app.get('/', (req, res) => {
  res.send('Flood Emergency Management API is running');
});

app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  logger.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack
  });
});

export default app;
