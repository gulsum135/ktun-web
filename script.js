const $ = id => document.getElementById(id);

$("menu").innerHTML = Object.entries(MENU).map(([baslik, alt]) =>
  `<details name="m"><summary>${baslik}</summary><ul>${alt.map(a => `<li><a href="#">${a}</a></li>`).join("")}</ul></details>`
).join("");

$("hizli").innerHTML = HIZLI.map(([ad, url]) => `<li><a href="${url}">${ad}</a></li>`).join("");

const liste = veri => veri.map(([tarih, baslik]) => `<li><time>${tarih}</time>${baslik}</li>`).join("");
$("duyurular").innerHTML = liste(DUYURULAR);
$("haberler").innerHTML = liste(HABERLER);

$("menuBtn").onclick = () => {
  const acik = $("menu").classList.toggle("acik");
  $("menuBtn").setAttribute("aria-expanded", acik);
};
