const path = require('path');

// Cafe24 Node.js hosting entry point
// This runs the standalone Next.js server produced by 'next build'

process.env.NODE_ENV = 'production';
process.env.PORT = process.env.PORT || 8001; // Cafe24 assigns a port, often 8001

// The standalone server is located at .next/standalone/server.js
// We require it to start the server.
require('./.next/standalone/server.js');
