const $ = id => document.getElementById(id);
const li = (dizi, f) => dizi.map((x, i) => `<li>${f(x, i)}</li>`).join("");

$("menu").innerHTML = Object.entries(MENU).map(([baslik, alt]) =>
  `<details name="m"><summary>${baslik}</summary><ul>${li(alt, a => `<a href="#">${a}</a>`)}</ul></details>`
).join("");
$("ustLink").innerHTML = li(UST, a => `<a href="#">${a}</a>`);

const AYLAR = ["OCAK","ŞUBAT","MART","NİSAN","MAYIS","HAZİRAN","TEMMUZ","AĞUSTOS","EYLÜL","EKİM","KASIM","ARALIK"];
$("duyurular").innerHTML = li(DUYURULAR, ([t, b]) => {
  const [g, a, y] = t.split(".");
  return `<time><b>${g}</b>${AYLAR[a - 1]}<br>${y}</time><h3>${b}</h3>`;
});
$("haberler").innerHTML = li(HABERLER, ([t, b], i) =>
  `<span class="resim"><img src="images/haber${i + 1}.jpg" alt="" onerror="this.onerror=null;this.src='images/ornek-haber${i + 1}.svg'"></span><div><h3>${b}</h3><time>${t}</time></div>`);
$("diger").innerHTML = li(DIGER, ([t, b]) => `<time>${t}</time><h3>${b}</h3>`);
$("sayilar").innerHTML = li(SAYILAR, ([n, ad]) => `<b>${n}</b>${ad}`);
const satir = x => Array.isArray(x)
  ? `<b>${x[0]}</b>${x.slice(1).map(s => `<p>${s}</p>`).join("")}`
  : x;
$("alt").innerHTML = Object.entries(ALT).map(([baslik, dizi]) =>
  `<section><h2>${baslik}</h2><ul>${li(dizi, satir)}</ul></section>`).join("");

let sira = 0;
const goster = n => { sira = (n + AFISLER.length) % AFISLER.length; $("afis").src = AFISLER[sira]; };
$("afis").onerror = () => { $("afis").src = `images/ornek-afis${sira + 1}.svg`; };
$("geri").onclick = () => goster(sira - 1);
$("ileri").onclick = () => goster(sira + 1);
goster(0);

$("menuBtn").onclick = () => {
  const acik = $("menu").classList.toggle("acik");
  $("menuBtn").setAttribute("aria-expanded", acik);
};
