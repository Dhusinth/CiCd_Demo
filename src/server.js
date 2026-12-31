const app = require('./app');
const port = process.env.PORT || 3000;

app.listen(port, () => console.log(`Listening on ${port}`));
process.on('SIGTERM', () => app.close(() => process.exit(0)));
