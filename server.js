import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const DIST_DIR = path.join(__dirname, 'dist');
const DATA_DIR = path.join(__dirname, 'data');
const RESUME_FILE = path.join(DATA_DIR, 'resume.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

app.use(express.json({ limit: '2mb' }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'Karan Kumar Manjhi Live Resume Backend',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// Get saved resume data if present on server
app.get('/api/resume', (req, res) => {
  try {
    if (fs.existsSync(RESUME_FILE)) {
      const content = fs.readFileSync(RESUME_FILE, 'utf-8');
      return res.json({ source: 'server', data: JSON.parse(content) });
    }
    return res.json({ source: 'default', data: null });
  } catch (err) {
    console.error('Error reading resume data:', err);
    return res.status(500).json({ error: 'Failed to read resume data' });
  }
});

// Persist resume updates to server
app.put('/api/resume', (req, res) => {
  try {
    const payload = req.body;
    if (!payload || !payload.personal) {
      return res.status(400).json({ error: 'Invalid resume payload' });
    }
    fs.writeFileSync(RESUME_FILE, JSON.stringify(payload, null, 2), 'utf-8');
    return res.json({ success: true, savedAt: new Date().toISOString() });
  } catch (err) {
    console.error('Error saving resume data:', err);
    return res.status(500).json({ error: 'Failed to save resume data' });
  }
});

// Receive contact form messages
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    let messages = [];
    if (fs.existsSync(MESSAGES_FILE)) {
      messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf-8'));
    }

    const entry = {
      id: `msg-${Date.now()}`,
      name: String(name).slice(0, 120),
      email: String(email).slice(0, 120),
      subject: String(subject || 'General Inquiry').slice(0, 200),
      message: String(message).slice(0, 4000),
      receivedAt: new Date().toISOString()
    };

    messages.unshift(entry);
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf-8');

    return res.status(201).json({ success: true, id: entry.id, receivedAt: entry.receivedAt });
  } catch (err) {
    console.error('Error saving contact message:', err);
    return res.status(500).json({ error: 'Failed to save message' });
  }
});

// Serve static production frontend files
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.status(200).send('Backend is running. Run "npm run build" first to serve the frontend bundle.');
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Live Resume Backend & App running on http://0.0.0.0:${PORT}`);
});
