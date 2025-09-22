const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const compression = require('compression');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = process.env.PORT || 3000;

// Create Next.js app
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer(async (req, res) => {
    try {
      // Apply compression middleware
      compression({
        level: 6, // Compression level (1-9, 6 is good balance)
        threshold: 1024, // Only compress files larger than 1KB
        filter: (req, res) => {
          // Don't compress if already compressed
          if (req.headers['x-no-compression']) {
            return false;
          }
          // Use compression for all other requests
          return compression.filter(req, res);
        }
      })(req, res, () => {
        // Continue to Next.js handler
        const parsedUrl = parse(req.url, true);
        handle(req, res, parsedUrl);
      });
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  });

  server.listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
