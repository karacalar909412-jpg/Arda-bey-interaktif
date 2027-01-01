// Menü ve giriş ekranları. Yeni oyun: OYUNLAR listesine bir satır ekle.
const OYUNLAR = { takim: { ad: "Takım Oyunu", ikon: "⚽", dosya: "oyun.html", bilgi: "13 takım, tek şampiyon" } };
const kabuk = (baslik, bas, govde) => `<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${baslik}</title>${bas}<style>
*{box-sizing:border-box;margin:0}html{background:#f3f7f2}body{font-family:system-ui;color:#10281a;padding-bottom:32px}
header{background:#0b6b3a;color:#fff;padding:26px 20px 30px;border-radius:0 0 32px 32px}header h1{font-size:30px;line-height:1.1}header p{opacity:.85;margin-top:6px}
main{max-width:430px;margin:auto;padding:20px 16px}h2{font-size:15px;color:#4b6355;margin:8px 4px 12px}
.oyun{display:flex;gap:16px;align-items:center;background:#0b6b3a;color:#fff;border-radius:22px;padding:20px;text-decoration:none}.oyun i{font-style:normal;font-size:34px;background:#fff;border-radius:16px;padding:10px 14px}.oyun b{display:block;font-size:21px}
.liste{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}.liste div{background:#fff;border:1px solid #d5e3d8;border-radius:18px;padding:18px 4px;text-align:center;color:#7b9084;font-weight:700;font-size:14px}.liste div:before{content:"🔒";display:block;font-size:24px;margin-bottom:6px}
.btn,input,select{display:block;width:100%;font:700 18px system-ui;padding:16px;border-radius:16px;margin-top:12px;text-align:center}
input,select{border:2px solid #c9dccd;background:#fff;color:#10281a}.btn{border:0;background:#0b6b3a;color:#fff;text-decoration:none}.ikinci{background:#fff;color:#0b6b3a;border:2px solid #0b6b3a}
#m{color:#a4330f;font-weight:700;text-align:center;margin-top:12px}a.geri{color:#fff;text-decoration:none;display:inline-block;margin-bottom:12px}
footer{text-align:center;color:#6d8275;font-size:13px;margin-top:24px}footer a{color:#0b6b3a;font-weight:700}
</style>${govde}<footer>Bu site @ardabeyy16 tarafından yapıldı 💚🤍<br><a href="https://www.tiktok.com/@ardabeyy16" target="_blank" rel="noopener">TikTok’ta takip et</a></footer></html>`;

const menu = bas => kabuk("@ardabeyy16 Oyunları", bas, `<header style="background:#000;text-align:center;padding:12px"><img src="/logo/site" alt="@ardabeyy16 interaktif oyunlar" style="width:100%;max-width:340px;display:block;margin:auto"></header>
<main><h2>Oyna</h2>${Object.entries(OYUNLAR).map(([k, o]) => `<a class="oyun" href="?oyun=${k}"><i>${o.ikon}</i><span><b>${o.ad}</b>${o.bilgi}</span></a>`).join("")}
<h2 style="margin-top:22px">Sırada</h2><div class="liste">${"<div>Yakında</div>".repeat(6)}</div></main>`);

const giris = (bas, kod, o) => kabuk(o.ad, bas, `<header><a class="geri" href="/">← Oyunlar</a><h1>${o.ikon} ${o.ad}</h1><p>Yayını aç, adını yaz, başlat</p></header>
<main><form id="f"><h2>TikTok kullanıcı adı (@ olmadan)</h2><input id="u" placeholder="kullaniciadi" required autocapitalize="off" autocorrect="off">
<h2 style="margin-top:16px">Tur sayısı</h2><select id="n"><option value="1">1 Tur</option><option value="3" selected>3 Tur</option><option value="5">5 Tur</option></select>
<button class="btn">Başlat</button></form><p id="m"></p><a class="btn ikinci" id="d" href="#">Demo dene</a></main>
<script>
const git=ad=>location.search="?oyun=${kod}&user="+ad+"&tur="+n.value;
d.onclick=e=>{e.preventDefault();git("demo")};
f.onsubmit=async e=>{e.preventDefault();const ad=u.value.trim().replace(/^@/,"").toLowerCase();
 if(!/^[a-z0-9._]{2,24}$/.test(ad))return m.textContent="Kullanıcı adını kontrol et (görünen isim değil).";
 m.textContent="Kontrol ediliyor...";
 try{const j=await(await fetch("/kontrol?user="+ad)).json();
  if(j.yayinda===true)return git(ad);
  if(j.yayinda===false)return m.textContent="Bu kullanıcı şu anda canlı yayında değil.";
  m.textContent="Kontrol edilemedi. Yayındaysan yine de başlatabilirsin.";
  const b=document.createElement("button");b.type="button";b.className="btn ikinci";b.textContent="Yine de başlat";b.onclick=()=>git(ad);m.append(b)
 }catch(x){m.textContent="Sunucuya ulaşılamadı, tekrar dene."}};
</script>`);
module.exports = { OYUNLAR, menu, giris };
