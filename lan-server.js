#!/usr/bin/env node
// −34° · сервер совместной игры по локальной сети.
// Запуск в Windows: play.bat. Вручную: node lan-server.js [порт]   (Node.js 16 или новее, без зависимостей)
//
// Сервер раздаёт minus-34.html и пересылает данные между двумя игроками.
// Созданная игра объявляется в локальной сети, чтобы второй компьютер увидел её в меню.
// Физика каждой машины считается на устройстве её водителя.
"use strict";
const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");
const zlib = require("zlib");
const dgram = require("dgram");
const { createHash } = require("crypto");
const { performance } = require("perf_hooks");

const PORT = Number(process.argv[2] || process.env.PORT || 8034);
const GAME = "/minus-34.html";
const COUNTDOWN = 3500;
const FRAME_LIMIT = 4096;
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  console.error("Неверный порт: " + (process.argv[2] || process.env.PORT));
  process.exit(1);
}

// ---------------------------------------------------------------- раздача игры
const files = {
  "/minus-34.html": "text/html; charset=utf-8",
  "/wheel-beta.html": "text/html; charset=utf-8",
  // Своя модель машины напарника, необязательный файл. Его создаёт add-car.js.
  "/lan-car.json": "application/json"
};
const cache = new Map();

function load(url) {
  const file = path.join(__dirname, url);
  const { mtimeMs, size } = fs.statSync(file);
  const tag = '"' + size.toString(36) + "-" + Math.round(mtimeMs).toString(36) + '"';
  let item = cache.get(url);
  if (item?.tag !== tag) {
    item = { tag, body: fs.readFileSync(file), zip: null };
    cache.set(url, item);
    const target = item;
    zlib.gzip(target.body, { level: 6 }, (error, zip) => { if (!error) target.zip = zip; });
  }
  return item;
}

// Виртуальные адаптеры и VPN обычно недоступны со второго устройства, поэтому они в конце списка.
function addresses() {
  const found = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) {
    for (const a of list) {
      if (a.internal || a.family !== "IPv4" && a.family !== 4 || a.address.startsWith("169.254.")) continue;
      let rank = a.address.startsWith("192.168.") ? 0 : a.address.startsWith("10.") ? 1 : 2;
      if (/virtual|vethernet|vmware|vbox|docker|wsl|hyper-v|tailscale|zerotier|radmin|hamachi|vpn|^(tun|tap|br-|veth)/i.test(name)) rank += 10;
      found.push({ rank, url: "http://" + a.address + ":" + PORT + "/" });
    }
  }
  return found.sort((a, b) => a.rank - b.rank).map((a) => a.url);
}

// ------------------------------------------------------ поиск игр в этой сети
const FIND_PORT = 8034;
const games = new Map();
const own = () => Object.values(os.networkInterfaces()).flat().filter((a) => a.family === "IPv4" || a.family === 4);

function nearby() {
  const now = Date.now();
  for (const [key, g] of games) if (now - g.at > 6000) games.delete(key);
  return [...games.values()].map(({ name, url }) => ({ name, url }));
}

const finder = dgram.createSocket({ type: "udp4", reuseAddr: true });
finder.on("error", () => {
  // Без поиска игра работает: адрес можно ввести вручную.
  finder.close();
  finder.dead = true;
});
finder.on("message", (data, from) => {
  if (data.length > 300) return;
  let m;
  try {
    m = JSON.parse(data.toString());
  } catch {
    return;
  }
  if (m?.app !== "minus34-lan" || !Number.isInteger(m.port) || m.port < 1 || m.port > 65535 || typeof m.name !== "string") return;
  if (m.port === PORT && own().some((a) => a.address === from.address)) return;
  const id = typeof m.id === "string" ? m.id.slice(0, 40) : from.address;
  if (games.size >= 20 && !games.has(id)) return;
  games.set(id, { name: m.name.replace(/[^\p{L}\p{N} ._-]/gu, "").slice(0, 40) || "PC", url: "http://" + from.address + ":" + m.port + "/", at: Date.now() });
});
finder.bind(FIND_PORT, () => finder.setBroadcast(true));
const myId = createHash("sha1").update(os.hostname() + PORT + process.pid + Date.now()).digest("hex");
setInterval(() => {
  // Объявляем только созданную игру со свободным местом.
  if (finder.dead || !seats.some(Boolean) || seats.every(Boolean)) return;
  const text = Buffer.from(JSON.stringify({ app: "minus34-lan", id: myId, port: PORT, name: os.hostname().slice(0, 40) }));
  for (const a of own()) {
    if (a.internal) continue;
    const mask = a.netmask.split(".").map(Number);
    const all = a.address.split(".").map((n, i) => n | ~mask[i] & 255).join(".");
    finder.send(text, FIND_PORT, all, () => {});
  }
}, 1500);

const server = http.createServer((req, res) => {
  let url = req.url.split("?")[0];
  if (url === "/lan/car.json") url = "/lan-car.json";
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405).end();
    return;
  }
  if (url === "/" || url === "/index.html") {
    res.writeHead(302, { Location: GAME, "Cache-Control": "no-store" }).end();
    return;
  }
  if (url === "/lan/info") {
    res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
    res.end(JSON.stringify({ app: "minus34-lan", urls: addresses(), games: nearby(), car: fs.existsSync(path.join(__dirname, "lan-car.json")) }));
    return;
  }
  if (!Object.hasOwn(files, url)) {
    res.writeHead(404).end();
    return;
  }
  let item;
  try {
    item = load(url);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Не найден файл " + url.slice(1) + ". Положи его в одну папку с lan-server.js.");
    return;
  }
  const headers = { "Content-Type": files[url], ETag: item.tag, "Cache-Control": "no-cache", Vary: "Accept-Encoding" };
  if (req.headers["if-none-match"] === item.tag) {
    res.writeHead(304, headers).end();
    return;
  }
  const zip = item.zip && /\bgzip\b/.test(req.headers["accept-encoding"] || "");
  const body = zip ? item.zip : item.body;
  if (zip) headers["Content-Encoding"] = "gzip";
  headers["Content-Length"] = body.length;
  res.writeHead(200, headers);
  res.end(req.method === "HEAD" ? undefined : body);
});

// ------------------------------------------------------------------- WebSocket
function frame(op, data) {
  const n = data.length;
  const head = n < 126 ? Buffer.from([0x80 | op, n]) : Buffer.from([0x80 | op, 126, n >> 8, n & 255]);
  return Buffer.concat([head, data]);
}

class Link {
  constructor(socket) {
    this.socket = socket;
    this.rest = Buffer.alloc(0);
    this.alive = Date.now();
    this.open = true;
    socket.setNoDelay(true);
    socket.on("data", (chunk) => this.read(chunk));
    socket.on("error", () => this.drop());
    socket.on("close", () => this.drop());
  }
  read(chunk) {
    if (!this.open) return;
    this.alive = Date.now();
    this.rest = this.rest.length ? Buffer.concat([this.rest, chunk]) : chunk;
    while (this.open && this.rest.length >= 2) {
      const b = this.rest, op = b[0] & 15;
      let n = b[1] & 127, at = 2;
      // Клиент всегда маскирует кадры. Сообщения игры короткие и не делятся на части.
      if (!(b[0] & 0x80) || !(b[1] & 0x80) || n === 127) return this.drop();
      if (n === 126) {
        if (b.length < 4) return;
        n = b.readUInt16BE(2);
        at = 4;
      }
      if (n > FRAME_LIMIT) return this.drop();
      if (b.length < at + 4 + n) return;
      const mask = b.subarray(at, at + 4), data = Buffer.from(b.subarray(at + 4, at + 4 + n));
      for (let i = 0; i < n; i++) data[i] ^= mask[i & 3];
      this.rest = b.subarray(at + 4 + n);
      if (op === 8) return this.drop();
      if (op === 9) this.socket.write(frame(10, data));
      else if (op === 1) this.message?.(data);
      else if (op !== 10) return this.drop();
    }
  }
  raw(data) {
    // Устаревшие позиции не копим: при заторе в Wi-Fi важна только самая новая.
    if (this.open && this.socket.writableLength < 32768) this.socket.write(frame(1, data));
  }
  send(object) {
    if (this.open) this.socket.write(frame(1, Buffer.from(JSON.stringify(object))));
  }
  ping() {
    if (Date.now() - this.alive > 9000) this.drop();
    else if (this.open) this.socket.write(frame(9, Buffer.alloc(0)));
  }
  drop() {
    if (!this.open) return;
    this.open = false;
    this.socket.destroy();
    this.closed?.();
  }
}

// --------------------------------------------------------------- пара игроков
const seats = [null, null];
let route = { key: null, rev: 0 };
let counting = false;

const other = (p) => seats[1 - p.slot];
const validKey = (k) => k === "fire" || k === "#sprint" || typeof k === "string" && /^#rally=[0-9a-f]{8}$/i.test(k);
const phases = new Set(["menu", "grid", "run", "pause", "crash", "done"]);
const tellPeer = (to, about) => to?.link.send(about ? { t: "peer", here: true, phase: about.phase, key: about.key } : { t: "peer", here: false });
const follow = (p) => p.link.send({ t: "follow", key: route.key, rev: route.rev });

function status(p, m) {
  if (!phases.has(m.phase) || m.key !== null && !validKey(m.key)) return;
  const mate = other(p), was = p.phase;
  if (m.phase === "grid" && m.key !== route.key) {
    // Оба выбрали трассу одновременно: действует выбор, который пришёл первым.
    if (m.rev !== route.rev && mate) {
      follow(p);
      return;
    }
    route = { key: m.key, rev: route.rev + 1 };
    p.link.send({ t: "rev", rev: route.rev });
  }
  p.phase = m.phase;
  p.key = m.key;
  tellPeer(mate, p);
  if (counting && p.phase !== "grid" && p.phase !== "run") {
    counting = false;
    for (const q of seats) q?.link.send({ t: "stop" });
  }
  if (!mate || p.phase !== "grid") return;
  if (mate.key !== p.key || mate.phase !== "grid") {
    if (was !== "grid" || mate.phase === "grid") follow(mate);
    return;
  }
  counting = true;
  const at = performance.now() + COUNTDOWN;
  for (const q of seats) q.link.send({ t: "go", in: COUNTDOWN, at });
}

function join(link) {
  const slot = seats.indexOf(null);
  if (slot < 0) {
    link.send({ t: "full" });
    setTimeout(() => link.drop(), 200);
    return;
  }
  const p = { slot, link, phase: "menu", key: null };
  seats[slot] = p;
  console.log("Игрок " + (slot + 1) + " подключился (" + (link.socket.remoteAddress || "").replace("::ffff:", "") + ")");
  const mate = other(p);
  link.send({ t: "hi", slot, rev: route.rev });
  tellPeer(p, mate);
  tellPeer(mate, p);
  if (mate && mate.phase !== "menu" && mate.key) {
    if (mate.key !== route.key) route = { key: mate.key, rev: route.rev + 1 };
    follow(p);
  }
  link.message = (data) => {
    if (data[0] === 91) {
      other(p)?.link.raw(data);
      return;
    }
    let m;
    try {
      m = JSON.parse(data.toString());
    } catch {
      return;
    }
    if (m?.t === "st") status(p, m);
    else if (m?.t === "ping" && Number.isFinite(m.c)) link.send({ t: "pong", c: m.c, at: performance.now() });
    else if (m?.t === "bump" && [m.x, m.s, m.w].every(Number.isFinite)) other(p)?.link.send({ t: "bump", x: m.x, s: m.s, w: m.w });
  };
  link.closed = () => {
    seats[slot] = null;
    const left = seats[1 - slot];
    if (counting) left?.link.send({ t: "stop" });
    counting = false;
    tellPeer(left, null);
    console.log("Игрок " + (slot + 1) + " отключился");
  };
}

server.on("upgrade", (req, socket) => {
  const key = req.headers["sec-websocket-key"];
  let sameSite = false;
  // Чужой сайт, открытый в браузере, не должен занимать место игрока.
  try {
    sameSite = new URL(req.headers.origin).host === req.headers.host;
  } catch {
  }
  if (req.url !== "/lan/ws" || !key || !sameSite) {
    socket.on("error", () => {});
    socket.end("HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n");
    return;
  }
  const accept = createHash("sha1").update(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64");
  socket.write("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + accept + "\r\n\r\n");
  join(new Link(socket));
});
setInterval(() => { for (const p of seats) p?.link.ping(); }, 3000);

server.on("error", (error) => {
  console.error(error.code === "EADDRINUSE"
    ? "Порт " + PORT + " занят. Закрой другую копию сервера или укажи порт: node lan-server.js 8035"
    : String(error));
  process.exit(1);
});
server.listen(PORT, "0.0.0.0", () => {
  try {
    load(GAME);
  } catch {
    console.error("Рядом с lan-server.js нет файла minus-34.html.");
    process.exit(1);
  }
  const list = addresses();
  console.log("\n  −34° · игра вдвоём по локальной сети\n");
  console.log("  Игра открыта здесь:   http://localhost:" + PORT + "/");
  console.log("  На втором устройстве: " + (list[0] || "сеть не найдена, подключись к Wi-Fi"));
  for (const url of list.slice(1)) console.log("                 или    " + url);
  console.log("\n  Чтобы остановить сервер, нажми Ctrl+C.\n");
});
