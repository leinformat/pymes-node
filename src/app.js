import { createServer } from "./server.js";
/* import { startCronJobs } from "./jobs/cron.js"; */
import * as config from "./config/env.config.js";

const app = createServer();
const { PORT } = config.env;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});