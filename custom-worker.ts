/**
 * Cloudflare Worker entry of the STANDALONE WomenRehab product (wrangler.rehabverse.jsonc). It is built from the same code as the WomenRehab site with
 * REHABVERSE_ONLY=1 and shares nothing with it: its own Cloudflare account, its own Supabase project, its own address.
 *
 * - Until the real domain is chosen (REHABVERSE_INDEXABLE is not "1") every response says noindex.
 * - The hourly cron sends WomenRehab follow-up reminders through the same reminder job as the WomenRehab site, but ONLY when this Worker has its own
 *   Supabase address: the job's built-in default address belongs to the WomenRehab site and is never used here.
 * - No members-only gate, no WomenRehab page cache.
 */
// @ts-ignore — built by `opennextjs-cloudflare build`
import openNextWorker from "./.open-next/worker.js";
import { runReminderJob, type ReminderEnv } from "./src/lib/reminders/job";
// @ts-ignore — re-exported so Wrangler still finds OpenNext's Durable Object classes
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

type Ctx = { waitUntil(promise: Promise<unknown>): void; passThroughOnException?(): void };
type Handler = { fetch(request: Request, env: unknown, ctx: Ctx): Promise<Response> };
const worker = openNextWorker as Handler;

/** The WomenRehab site's production Supabase project: this product must never talk to it. */
const WR_SUPABASE_REF = "your-project-ref";

type Env = ReminderEnv & { REHABVERSE_INDEXABLE?: string };

export default {
  async scheduled(_event: unknown, env: Env, ctx: Ctx): Promise<void> {
    const url = env.NEXT_PUBLIC_SUPABASE_URL ?? "";
    // Keep-alive: a free Supabase project is paused after about a week without activity. One tiny read an hour keeps it awake, whatever else this job does.
    if (url && env.SUPABASE_SERVICE_ROLE_KEY) {
      ctx.waitUntil(
        fetch(`${url.replace(/\/$/, "")}/rest/v1/rehab_research_mode?select=singleton&limit=1`, { headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}` } })
          .then((r) => console.log("Health for Her keep-alive", r.status))
          .catch((error) => console.error("Health for Her keep-alive failed", error instanceof Error ? error.message : error)),
      );
    }
    if (!url || url.includes(WR_SUPABASE_REF)) {
      console.log("WomenRehab reminders skipped: this Worker has no Supabase address of its own");
      return;
    }
    ctx.waitUntil(
      runReminderJob(env)
        .then((result) => console.log("WomenRehab reminders", JSON.stringify(result)))
        .catch((error) => console.error("WomenRehab reminders crashed", error instanceof Error ? error.message : error)),
    );
  },
  async fetch(request: Request, env: Env, ctx: Ctx): Promise<Response> {
    const response = await worker.fetch(request, env, ctx);
    if (env.REHABVERSE_INDEXABLE === "1") return response;
    const out = new Response(response.body, response);
    out.headers.set("x-robots-tag", "noindex, nofollow");
    return out;
  },
};
