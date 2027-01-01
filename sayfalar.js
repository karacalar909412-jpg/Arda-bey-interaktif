// Menü ve giriş ekranları. Yeni oyun: OYUNLAR listesine bir satır ekle.
const OYUNLAR = { takim: { ad: "Takım Oyunu", ikon: "⚽", dosya: "oyun.html", bilgi: "13 takım, tek şampiyon" } };
const kabuk = (baslik, bas, govde) => `<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${baslik}</title>${bas}<style>
*{box-sizing:border-box;margin:0}html{background:#f3f7f2}body{font-family:system-ui;color:#10281a;padding-bottom:32px}
header{background:#050805;color:#fff;padding:0;border-radius:0 0 28px 28px;overflow:hidden}
.hero-inner{width:min(1120px,100%);min-height:270px;margin:auto;padding:22px 34px;display:flex;align-items:center;justify-content:center;gap:clamp(28px,7vw,100px)}
.brand-logo{display:block;width:min(34vw,285px);height:auto;max-height:285px;object-fit:contain;flex:0 1 auto}
.tiktok-card{display:flex;align-items:center;gap:16px;min-width:245px;padding:14px 20px;border:1px solid #1f9d50;border-radius:20px;background:linear-gradient(135deg,#101810,#071008);color:#fff;text-decoration:none;box-shadow:0 0 24px #00d84b22;transition:transform .18s,border-color .18s}
.tiktok-card:hover{transform:translateY(-3px);border-color:#39ff78}
.tiktok-card img{width:82px;height:82px;object-fit:cover;border-radius:50%;border:2px solid #21d760;flex:none}
.tiktok-card strong{display:block;font-size:19px;line-height:1.2}.tiktok-card span{display:block;color:#9ee9b5;font-size:13px;margin-top:5px}
main{width:min(900px,100%);margin:auto;padding:24px 18px}h2{font-size:15px;color:#4b6355;margin:8px 4px 12px}
.oyun{display:flex;gap:16px;align-items:center;background:#0b6b3a;color:#fff;border-radius:22px;padding:20px;text-decoration:none;max-width:560px}.oyun i{font-style:normal;font-size:34px;background:#fff;border-radius:16px;padding:10px 14px}.oyun b{display:block;font-size:21px}
.liste{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-width:560px}.liste div{background:#fff;border:1px solid #d5e3d8;border-radius:18px;padding:18px 4px;text-align:center;color:#7b9084;font-weight:700;font-size:14px}.liste div:before{content:"🔒";display:block;font-size:24px;margin-bottom:6px}
.btn,input,select{display:block;width:100%;font:700 18px system-ui;padding:16px;border-radius:16px;margin-top:12px;text-align:center}
input,select{border:2px solid #c9dccd;background:#fff;color:#10281a}.btn{border:0;background:#0b6b3a;color:#fff;text-decoration:none}.ikinci{background:#fff;color:#0b6b3a;border:2px solid #0b6b3a}
#m{color:#a4330f;font-weight:700;text-align:center;margin-top:12px}a.geri{color:#fff;text-decoration:none;display:inline-block;margin-bottom:12px}
footer{text-align:center;color:#6d8275;font-size:13px;margin-top:24px}footer a{color:#0b6b3a;font-weight:700}
@media(max-width:600px){
 header{border-radius:0 0 18px 18px}
 .hero-inner{min-height:0;padding:10px 12px;gap:12px;justify-content:center}
 .brand-logo{width:clamp(96px,29vw,138px);max-height:138px}
 .tiktok-card{min-width:0;gap:9px;padding:9px 11px;border-radius:15px;max-width:190px}
 .tiktok-card img{width:52px;height:52px}
 .tiktok-card strong{font-size:14px}.tiktok-card span{font-size:11px;margin-top:3px}
 main{padding:16px 14px}.oyun{padding:15px;gap:12px;border-radius:18px}.oyun i{font-size:27px;padding:8px 10px}.oyun b{font-size:18px}.liste{gap:8px}.liste div{padding:14px 3px;font-size:12px;border-radius:15px}.liste div:before{font-size:21px}
}
@media(max-width:360px){.hero-inner{gap:8px;padding:9px 8px}.brand-logo{width:94px}.tiktok-card{padding:8px;gap:7px}.tiktok-card img{width:44px;height:44px}.tiktok-card strong{font-size:12px}.tiktok-card span{font-size:10px}}
</style>${govde}<footer>Bu site @ardabeyy16 tarafından yapıldı 💚🤍<br><a href="https://www.tiktok.com/@ardabeyy16" target="_blank" rel="noopener">TikTok’ta takip et</a></footer></html>`;

const menu = bas => kabuk("@ardabeyy16 Oyunları", bas, `<header><div class="hero-inner">
<img class="brand-logo" src="/ardabeyy16-logo.jpg" alt="ARDABEYY16 oyun logosu">
<a class="tiktok-card" href="https://www.tiktok.com/@ardabeyy16" target="_blank" rel="noopener" aria-label="TikTok'ta @ardabeyy16 profilini aç">
<img src="/tiktok-profile.jpg" alt="@ardabeyy16 TikTok profil fotoğrafı"><div><strong>@ardabeyy16</strong><span>TikTok profilini ziyaret et ↗</span></div></a>
</div></header>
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
