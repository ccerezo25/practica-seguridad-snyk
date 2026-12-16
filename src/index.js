const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    service: 'practica-seguridad-snyk',
    status: 'ok',
    message: 'API de ejemplo monitorizada con Snyk y GitHub Actions'
  });
});

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'healthy' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
}

module.exports = app;
