// Starts the Flow helper (moves downloads into the promo folder) and Chrome with the settings the extension needs.
//   npm run flow:chrome      Quit Chrome completely first (Mac: Cmd+Q), then leave this window open. Ctrl+C stops the helper.
// The Chrome settings keep the Flow tab working while Chrome is behind another window. Your profile and logins stay the same.
import { spawn, spawnSync } from "node:child_process";
import path from "node:path";

const mac = process.platform === "darwin";
const running = mac
  ? spawnSync("pgrep", ["-x", "Google Chrome"]).status === 0
  : spawnSync("tasklist", ["/FI", "IMAGENAME eq chrome.exe"], { encoding: "utf8" }).stdout?.includes("chrome.exe");
if (running) {
  console.error(`Chrome is still open. Quit it completely (${mac ? "Cmd+Q in Chrome" : "close every window and the tray icon"}), then run this again.`);
  process.exit(1);
}
const flags = ["--disable-backgrounding-occluded-windows", "--disable-renderer-backgrounding", "--disable-background-timer-throttling"];
if (!mac) flags.unshift("--disable-features=CalculateNativeWinOcclusion");
const url = "https://flow.google.com/";
const [cmd, args] = mac
  ? ["open", ["-a", "Google Chrome", url, "--args", ...flags]]
  : ["C:/Program Files/Google/Chrome/Application/chrome.exe", [...flags, url]];
spawn(cmd, args, { detached: true, stdio: "ignore" }).on("error", (e) => console.error(`Could not start Chrome: ${e.message}`)).unref();
spawn(process.execPath, [path.join(import.meta.dirname, "server.cjs")], { stdio: "inherit" }).on("exit", (code) => process.exit(code ?? 0));
