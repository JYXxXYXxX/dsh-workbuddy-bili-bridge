// Final live verification: new WB account via bili bridge, real chat completion.
// Reads vault token, pins current DSH session, sends a tiny stream:true request.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

const VAULT = join(homedir(), ".dsh", "workbuddy-vault", "cn");
const STATUS = "http://127.0.0.1:18787/__bili/plugin/status?conversationId=dsh&fallback=latest";
const TUNNEL = "http://127.0.0.1:18787/bili/https://copilot.tencent.com/v2/chat/completions";
const MODEL = process.env.BILI_TEST_MODEL?.trim() || "hy4flash";
const SID = process.env.BILI_BRIDGE_SID?.trim() || (await (async () => {
	const r = await fetch(STATUS, { signal: AbortSignal.timeout(3000) });
	if (!r.ok) throw new Error("bili status " + r.status);
	const j = await r.json();
	if (typeof j?.conversationId !== "string" || !j.conversationId) throw new Error("no sid");
	return j.conversationId;
})());

const files = readdirSync(VAULT).filter((f) => f.endsWith(".json"));
if (!files.length) throw new Error("no vault credential");
const vault = JSON.parse(readFileSync(join(VAULT, files[0]), "utf8"));
const token = vault?.auth?.accessToken;
if (!token) throw new Error("no accessToken in vault " + files[0]);

const rid = crypto.randomUUID();
const headers = {
	"content-type": "application/json",
	accept: "text/event-stream",
	authorization: `Bearer ${token}`,
	"x-bili-plugin": "1",
	"x-bili-plugin-conversation": SID,
	"x-bili-plugin-agent": "main",
	"x-bili-plugin-purpose": "conversation",
	"x-conversation-id": rid,
	"x-conversation-request-id": crypto.randomUUID(),
	"x-conversation-message-id": crypto.randomUUID(),
	"x-user-id": vault?.auth?.userId || "",
	"x-domain": "copilot.tencent.com",
	"x-product": "WorkBuddy",
	"user-agent": "WorkBuddy/1.0",
	origin: "https://www.workbuddy.ai",
	referer: "https://www.workbuddy.ai/"
};
const body = {
	model: MODEL,
	messages: [{ role: "user", content: "Reply with exactly: PONG-BRIDGE-LIVE" }],
	stream: true,
	max_tokens: 32
};

console.error(`[live] SID=${SID} vault=${files[0]} model=${MODEL}`);
const started = Date.now();
const res = await fetch(TUNNEL, { method: "POST", headers, body: JSON.stringify(body), signal: AbortSignal.timeout(60000) });
const text = await res.text();
console.log(JSON.stringify({
	status: res.status,
	ms: Date.now() - started,
	biliSession: res.headers.get("x-bili-session"),
	requestId: res.headers.get("x-request-id") || res.headers.get("x-bili-request-id"),
	body: text.slice(0, 1600)
}, null, 2));
