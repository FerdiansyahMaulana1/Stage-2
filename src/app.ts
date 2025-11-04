import express from 'express';
import userRoutes from './routes/user-route';
import postRoutes from './routes/post';

const app = express();
const PORT = 3000;

app.use(express.json());

// Gunakan router
app.use('/api/user', userRoutes);
app.use('/api/post', postRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
