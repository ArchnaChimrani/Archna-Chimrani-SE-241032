
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello! I am Archna Chimrani - SE-241032');
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});
