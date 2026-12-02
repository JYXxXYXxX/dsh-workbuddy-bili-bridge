import { bridgeChatRequest, resetBridgeCache } from "./lib/bili-bridge.js";

process.env.BILI_BRIDGE_MODE = "plugin";
resetBridgeCache();
const out = await bridgeChatRequest("https://copilot.tencent.com/v2/chat/completions", {
	"content-type": "application/json",
	authorization: "Bearer x"
});
console.log("URL:", out.url);
console.log("x-bili-plugin:", out.headers["x-bili-plugin"]);
console.log("conversation:", out.headers["x-bili-plugin-conversation"]);
console.log("orig preserved:", out.headers["content-type"], out.headers["authorization"]);

process.env.BILI_BRIDGE_MODE = "wire";
resetBridgeCache();
const wire = await bridgeChatRequest("https://copilot.tencent.com/v2/chat/completions", { authorization: "Bearer x" });
console.log("wire has plugin header:", "x-bili-plugin" in wire.headers, "url:", wire.url);

process.env.BILI_BRIDGE_ENABLED = "0";
const bypass = await bridgeChatRequest("https://copilot.tencent.com/v2/chat/completions", { a: "1" });
console.log("bypass url unchanged:", bypass.url === "https://copilot.tencent.com/v2/chat/completions");
