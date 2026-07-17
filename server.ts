import express from 'express';
import path from 'path';
import fs from 'fs/promises';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Increase payload limit for base64 images
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  const configPath = path.join(process.cwd(), 'src', 'custom_images_config.json');

  // API Route to get all permanent custom images
  app.get('/api/custom-images', async (req, res) => {
    try {
      const data = await fs.readFile(configPath, 'utf-8');
      res.json(JSON.parse(data));
    } catch (error) {
      res.json({});
    }
  });

  // API Route to save custom images to the filesystem permanently
  app.post('/api/save-custom-images', async (req, res) => {
    try {
      const { images } = req.body;
      if (!images || typeof images !== 'object') {
        res.status(400).json({ error: 'Invalid images data' });
        return;
      }

      await fs.writeFile(configPath, JSON.stringify(images, null, 2), 'utf-8');
      res.json({ success: true, message: 'התמונות נשמרו בהצלחה כברירת מחדל קבועה!' });
    } catch (error: any) {
      console.error('Error saving custom images:', error);
      res.status(500).json({ error: error.message || 'Failed to save images' });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
