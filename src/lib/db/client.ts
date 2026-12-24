import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Cloudflare port: Workers cannot reuse a TCP connection pool across requests
// (the runtime reports "code had hung"). Neon's HTTP driver sends each query as
// a stateless fetch, so there is nothing to share. No transactions are used.
export const db = drizzle(neon(process.env.DATABASE_URL!), { schema });
