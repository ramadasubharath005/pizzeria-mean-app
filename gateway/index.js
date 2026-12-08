const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 5000;

app.use(cors());

app.use(
  createProxyMiddleware({
    pathFilter: '/api/pizzas',
    target: 'http://127.0.0.1:5001',
    changeOrigin: true,
    pathRewrite: { '^/api/pizzas': '/pizzas' },
  })
);

app.use(
  createProxyMiddleware({
    pathFilter: '/api/ingredients',
    target: 'http://127.0.0.1:5002',
    changeOrigin: true,
    pathRewrite: { '^/api/ingredients': '/ingredients' },
  })
);

app.listen(PORT, () => {
  console.log(`API gateway running on http://localhost:${PORT}`);
});