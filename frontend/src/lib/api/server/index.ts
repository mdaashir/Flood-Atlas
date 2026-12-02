import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import userRoutes from './routes/userRoutes';
import floodZoneRoutes from './routes/floodZoneRoutes';
import infrastructureRoutes from './routes/infrastructureRoutes';
import resourceRoutes from './routes/resourceRoutes';
import alertRoutes from './routes/alertRoutes';
import weatherRoutes from './routes/weatherRoutes';
import reportRoutes from './routes/reportRoutes';
import statsRoutes from './routes/statsRoutes';

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/flood-zones', floodZoneRoutes);
app.use('/api/infrastructure', infrastructureRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/stats', statsRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('Flood Emergency Management API is running');
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/flood-emergency')
  .then(() => {
    console.log('Connected to MongoDB');
    // Start the server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });

export default app; 