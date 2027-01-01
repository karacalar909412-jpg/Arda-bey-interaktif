// Her yayıncı: site-adresi/?user=kullaniciadi   (deneme: ?user=demo)
const http = require("http"), fs = require("fs");
const PORT = process.env.PORT || 8080, SINIR = Number(process.env.SINIR) || 5;
const odalar = new Map(); // kullanıcı adı -> { izleyiciler, kapat }

function odaAc(ad) {
  const izleyiciler = new Set();
  const gonder = e => izleyiciler.forEach(r => r.write("data: " + JSON.stringify(e) + "\n\n"));
  const nabiz = setInterval(() => gonder({ type: "nabiz" }), 3000);
  const oda = { izleyiciler };
  let kapali = false, t = null, sayac = null, demo = null;
  oda.kapat = () => { kapali = true; clearInterval(nabiz); clearInterval(demo); clearTimeout(sayac); try { t?.disconnect(); } catch (e) {} odalar.delete(ad); };
  if (ad === "demo") {
    const sec = a => a[Math.random() * a.length | 0];
    demo = setInterval(() => {
      const user = "izleyici" + (Math.random() * 15 | 0), r = Math.random();
      if (r < .35) gonder({ type: "chat", user, text: sec(["fb", "gs", "bjk", "ts"]) });
      else if (r < .85) gonder({ type: "like", user, count: 5 });
      else gonder({ type: "gift", user, gift: "Deneme", coins: sec([1, 5, 10, 30, 99]), count: 1 });
    }, 500);
    return oda;
  }
  const { TikTokLiveConnection, WebcastEvent: E } = require("tiktok-live-connector");
  t = new TikTokLiveConnection(ad);
  const ilk = x => x?.urlList?.[0] || x?.urls?.[0] || x?.url?.[0];
  const bilgi = d => {
    const user = d.user?.uniqueId || d.user?.displayId || d.uniqueId || d.user?.nickname || "izleyici";
    return { user, name: d.user?.nickname || d.nickname || user,
      foto: ilk(d.user?.avatarThumb) || ilk(d.user?.profilePicture) || ilk(d.user?.avatarMedium) || d.profilePictureUrl || "" };
  };
  t.on(E.CHAT, d => gonder({ type: "chat", ...bilgi(d), text: d.comment || d.content || "" }));
  t.on(E.LIKE, d => gonder({ type: "like", ...bilgi(d), count: Number(d.likeCount || d.count) || 1 }));
  t.on(E.FOLLOW, d => gonder({ type: "follow", ...bilgi(d) }));
  t.on(E.SHARE, d => gonder({ type: "share", ...bilgi(d) }));
  t.on(E.GIFT, d => {
    const g = d.giftDetails || d.gift || {};
    if ((g.giftType ?? g.type) === 1 && !d.repeatEnd) return;
    gonder({ type: "gift", ...bilgi(d), gift: g.giftName || g.name || "Hediye",
      coins: Number(g.diamondCount) || 1, count: Number(d.repeatCount) || 1 });
  });
  const tekrar = () => { if (kapali) return; clearTimeout(sayac); sayac = setTimeout(baglan, 15000); };
  const baglan = () => t.connect()
    .then(() => { if (kapali) t.disconnect(); else console.log(ad, "TikTok bağlandı"); })
    .catch(e => { console.log(ad, "Bağlanamadı:", e.message); tekrar(); });
  t.on("disconnected", tekrar);
  t.on("error", e => console.log(ad, "uyarı:", e?.info || e?.message || e));
  baglan();
  return oda;
}

const UYGULAMA = JSON.stringify({ name: "@ardabeyy16 Oyunları", short_name: "Oyunlarım", start_url: "/", scope: "/",
  display: "fullscreen", orientation: "portrait", background_color: "#000000", theme_color: "#000000",
  icons: [192, 512].map(n => ({ src: "/ikon-" + n + ".png", sizes: n + "x" + n, type: "image/png", purpose: "any" })) });
const BAS = `<link rel="manifest" href="/manifest.webmanifest"><link rel="icon" href="/ikon-192.png"><meta name="theme-color" content="#000000"><script>navigator.serviceWorker?.register("/sw.js")</script>`;

const { OYUNLAR, menu, giris } = require("./sayfalar");

process.on("uncaughtException", e => console.log("Hata:", e.message));
process.on("unhandledRejection", e => console.log("Hata:", e?.message || e));

http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  const ad = (url.searchParams.get("user") || "").replace("@", "").trim().toLowerCase();
  const gecerli = /^[a-z0-9._]{2,24}$/.test(ad);
  const bitir = (kod, tur, veri) => { res.writeHead(kod, { "Content-Type": tur }); res.end(veri); };
  if (url.pathname === "/ping") return bitir(200, "text/plain", "ok");
  if (url.pathname === "/manifest.webmanifest") return bitir(200, "application/manifest+json", UYGULAMA);
  if (url.pathname === "/ikon-192.png") return bitir(200, "image/png", fs.readFileSync(__dirname + "/ikon-192.png"));
  if (url.pathname === "/ikon-512.png") return bitir(200, "image/png", fs.readFileSync(__dirname + "/ikon-512.png"));
  if (url.pathname === "/sw.js") return bitir(200, "text/javascript", 'self.addEventListener("fetch", () => {});');
  if (url.pathname === "/kontrol") {
    const cevap = v => bitir(200, "application/json", JSON.stringify({ yayinda: v }));
    if (!gecerli) return cevap(null);
    Promise.resolve()
      .then(() => new (require("tiktok-live-connector").TikTokLiveConnection)(ad).fetchIsLive())
      .then(v => cevap(!!v))
      .catch(e => { console.log(ad, "kontrol hatası:", e.message); cevap(null); });
    return;
  }
  if (url.pathname === "/olaylar") {
    if (!gecerli || (!odalar.has(ad) && odalar.size >= SINIR)) return bitir(503, "text/plain", "dolu");
    if (!odalar.has(ad)) odalar.set(ad, odaAc(ad));
    const oda = odalar.get(ad);
    clearTimeout(oda.bos);
    res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache" });
    oda.izleyiciler.add(res);
    req.on("close", () => {
      oda.izleyiciler.delete(res);
      if (!oda.izleyiciler.size) oda.bos = setTimeout(oda.kapat, 60000);
    });
    return;
  }
  if (url.pathname.startsWith("/logo/")) {
    const istek = url.pathname.slice(6).toUpperCase(), dir = fs.existsSync(__dirname + "/logos") ? __dirname + "/logos" : __dirname;
    const f = fs.existsSync(dir) && fs.readdirSync(dir).find(f => /\.(png|jpe?g|webp)$/i.test(f) && f.replace(/\.(png|jpe?g|webp)$/i, "").toUpperCase() === istek);
    if (!f) return bitir(404, "text/plain", "");
    return bitir(200, "image/" + (/png$/i.test(f) ? "png" : /webp$/i.test(f) ? "webp" : "jpeg"), fs.readFileSync(dir + "/" + f));
  }
  const kod = url.searchParams.get("oyun") || (gecerli ? "takim" : "");
  const oyun = Object.prototype.hasOwnProperty.call(OYUNLAR, kod) ? OYUNLAR[kod] : null;
  if (!oyun) return bitir(200, "text/html; charset=utf-8", menu(BAS));
  if (!gecerli) return bitir(200, "text/html; charset=utf-8", giris(BAS, kod, oyun));
  const sayfa = fs.readFileSync(__dirname + "/" + oyun.dosya, "utf8")
    .replace("</title>", "</title>" + BAS)
    .replace('new EventSource("/olaylar")', 'new EventSource("/olaylar"+location.search)')
    .replace("</script></html>", 'setInterval(()=>fetch("/ping"),240000);\n</script></html>');
  bitir(200, "text/html; charset=utf-8", sayfa);
}).listen(PORT, "0.0.0.0", () => console.log("Site açık, port " + PORT));
