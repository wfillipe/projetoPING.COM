import cron from "node-cron";
import { config } from "./config";
import { app } from "./app";
import { DeviceModel } from "./models/Device";
import { CheckModel } from "./models/Check";
import { ping } from "./services/monitoring";

let running = false;
async function monitor() {
  if (running) return;
  running = true;
  try {
    for (const d of DeviceModel.allForMonitor()) {
      try { CheckModel.create(d, await ping(d.ip)); }
      catch (e) {
        CheckModel.create(d, { status: "error", latencyMs: null, packetLossPercent: 100,
          message: e instanceof Error ? e.message.slice(0, 200) : "Erro no ping" });
      }
    }
  } finally { running = false; }
}
if (!cron.validate(config.monitorCron)) throw new Error("MONITOR_CRON inválido no .env");
cron.schedule(config.monitorCron, () => void monitor().catch(console.error));
app.listen(config.port, () => console.log(`PING.COM em http://localhost:${config.port}`));
