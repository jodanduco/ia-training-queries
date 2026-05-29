import { open } from "sqlite";
import sqlite3 from "sqlite3";

import { createSchema } from "./schema";
import { getPendingOrders } from "./queries/order_queries";
import { sendSlackMessage } from "./slack";

async function main() {
  const db = await open({
    filename: "ecommerce.db",
    driver: sqlite3.Database,
  });

  await createSchema(db, false);

  const overdueOrders = await getPendingOrders(db, 3);

  if (overdueOrders.length === 0) return;

  const lines = overdueOrders.map(
    (o) =>
      `• Order ${o.order_number} — ${o.customer_name} | Phone: ${o.phone ?? "N/A"} | ${o.days_pending} days pending`,
  );

  const message = [
    `*:warning: ${overdueOrders.length} order(s) have been pending for more than 3 days:*`,
    ...lines,
  ].join("\n");

  await sendSlackMessage("#order-alerts", message);
}

main();
