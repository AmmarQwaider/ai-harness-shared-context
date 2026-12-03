import { createApp } from './app.js';
import { loadConfig } from './config.js';
import { JsonStore } from './store/jsonStore.js';

const config = loadConfig();
const store = new JsonStore(config.dataFile);
const server = createApp({ config, store });

server.listen(config.port, config.host, () => {
  console.log(`${config.serviceName} listening on http://${config.host}:${config.port}`);
});
