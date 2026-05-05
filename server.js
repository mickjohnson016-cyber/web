import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { Resend } from 'resend';

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY || process.env.resend);

// Middleware
const allowedOrigins = [
  'https://sagieventures.com', 
  'http://localhost:3000', 
  'http://localhost:5000',
  'http://127.0.0.1:5500', 
  'http://localhost:5500',
  'http://127.0.0.1:3000'
];

app.use(cors({
  origin: function(origin, callback) {
    if(!origin) return callback(null, true);
    if(allowedOrigins.indexOf(origin) === -1) {
      console.warn(`[CORS] Blocked request from origin: ${origin}`);
      return callback(new Error('CORS policy violation'), false);
    }
    return callback(null, true);
  },
  credentials: true
}));

app.use(express.json());

// Request Logger
app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  }
  next();
});

// Health Check
app.get('/health', (req, res) => res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() }));

// --- CONTACT FORM ---
// --- SEO ROUTES ---
app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send(`User-agent: *\nAllow: /\nSitemap: https://sagieventures.com/sitemap.xml`);
});

app.get('/sitemap.xml', (req, res) => {
  const pages = [
    '', 'index.html', 'about.html', 'services.html', 
    'real-estate.html', 'nipex.html', 'contact.html',
    'map-search.html', 'blog/nipex-registration-guide.html'
  ];
  
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${pages.map(p => `
  <url>
    <loc>https://sagieventures.com/${p}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${p === '' || p === 'index.html' ? '1.0' : '0.8'}</priority>
  </url>`).join('')}
</urlset>`;

  res.type('application/xml');
  res.send(xml);
});

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, company, service, message } = req.body;
  console.log(`[CONTACT] New Inquiry from ${name} (${email})`);

  if (!name || !email || !message) {
    console.warn("[CONTACT] Rejected: Missing required fields.");
    return res.status(400).json({ error: "Missing fields" });
  }

  try {
    const result = await resend.emails.send({
      from: 'Sagie Ventures <onboarding@resend.dev>',
      to: ['sagieventuresltd@gmail.com'],
      subject: `Sagie Inquiry: ${service || 'General'}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
          <h2 style="color: #B89A2A;">New Executive Inquiry</h2>
          <p><b>Client Name:</b> ${name}</p>
          <p><b>Client Email:</b> ${email}</p>
          <p><b>Interested Service:</b> ${service || 'Not specified'}</p>
          <hr style="border: 0; border-top: 1px solid #eee;">
          <p><b>Message:</b></p>
          <p style="background: #f9f9f9; padding: 15px; border-radius: 5px;">${message}</p>
        </div>
      `
    });

    if (result.error) {
      console.error("[RESEND ERROR]", result.error);
      throw result.error;
    }

    console.log(`[CONTACT SUCCESS] Email sent to sagieventuresltd@gmail.com | ID: ${result.data.id}`);
    res.json({ success: true, id: result.data.id });
  } catch (err) {
    console.error("[CONTACT CRITICAL] Failure:", err.message);
    res.status(500).json({ 
      error: "Transmission failed", 
      details: err.message,
      note: "Note: Resend onboarding keys can only send to the account's registered email."
    });
  }
});

app.listen(PORT, () => {
  console.log(`[${new Date().toISOString()}] Sagie Backend Online | Port: ${PORT}`);
});
