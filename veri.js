// İçeriği buradan değiştirin. Duyuru ve haberler örnek veridir.
// Her ana başlığın altında sütunlar, her sütunun altında bağlantılar var.
const MENU = {
  "Üniversitemiz": {
    "Kurumsal": ["Tanıtım","Tarihçe","Organizasyon Şeması","Kurumsal Kimlik","Stratejik Plan","Önceki Rektörlerimiz","Emekli Öğretim Elemanlarımız"],
    "Yönetim": ["Rektör","Rektör Yardımcıları","Rektör Danışmanları","Genel Sekreter","Senato","Yönetim Kurulu","Kalite-Üst Yönetim","İç Denetim Birimi"],
    "Kurul-Komisyon ve Koordinatörlükler": ["Kurullar","Komisyonlar","Koordinatörlükler"],
    "Mevzuatlar": ["Genel ve Özel Mevzuatlar","Protokoller ve İş Birlikleri","SAYP Programı"]
  },
  "Akademik": {
    "Enstitüler": ["Lisansüstü Eğitim Enstitüsü"],
    "Fakülteler": ["Mühendislik ve Doğa Bilimleri Fakültesi","Mimarlık ve Tasarım Fakültesi","Bilgisayar ve Bilişim Bilimleri Fakültesi"],
    "Yüksekokullar": ["Teknik Bilimler Meslek Yüksekokulu"]
  },
  "İdari": {
    "Genel Sekreterlik": ["Genel Sekreterlik"],
    "Daire Başkanlıkları": ["Bilgi İşlem Daire Başkanlığı","İdari ve Mali İşler Daire Başkanlığı","Kütüphane ve Dokümantasyon Daire Başkanlığı","Öğrenci İşleri Daire Başkanlığı","Personel Daire Başkanlığı","Strateji Geliştirme Daire Başkanlığı","Yapı İşleri ve Teknik Daire Başkanlığı","Sağlık Kültür ve Spor Daire Başkanlığı"],
    "Diğer Birimler": ["Hukuk Müşavirliği","Kurumsal İletişim Koordinatörlüğü","İş Sağlığı ve Güvenliği Koordinatörlüğü","Döner Sermaye İşletmesi Müdürlüğü","Yazı İşleri Şube Müdürlüğü","Koruma ve Güvenlik Şube Müdürlüğü","Destek Hizmetleri Şube Müdürlüğü"]
  },
  "Araştırma": {
    "Araştırma Merkezleri": ["Sürekli Eğitim Uygulama ve Araştırma Merkezi Müdürlüğü","Enerji Teknolojileri Araştırmaları Geliştirme Uygulama ve Araştırma Merkezi","Konya Teknik Üniversitesi Mimarlık ve Kentsel Tasarım Uygulama ve Araştırma Merkezi","Kariyer Merkezi","Savunma Uzay ve Havacılık Teknolojileri Uygulama ve Araştırma Merkezi","Merkezi Laboratuvar Uygulama ve Araştırma Merkezi Müdürlüğü","Nanoteknoloji ve İleri Malzemeler Geliştirilmesi Uygulama ve Araştırma Merkezi","Uzaktan Eğitim Uygulama ve Araştırma Merkezi","Yapay Zeka Uygulama ve Araştırma Merkezi","Teknoloji Transfer Ofisi Uygulama ve Araştırma Merkezi","Obruk Uygulama, Araştırma Merkezi","Süstaşları Uygulama ve Araştırma Merkezi","Psikolojik Danışma ve Rehberlik Uygulama ve Araştırma Merkezi"]
  },
  "Öğrenci": {
    "Lisansüstü": ["Öğrenci Bilgi Sistemi","Akademik Takvim"],
    "Lisans / Ön Lisans": ["Öğrenci Bilgi Sistemi","Akademik Takvim","Aday Öğrenci","Online İlişik Kesme"],
    "Uzaktan Öğretim": ["Uzaktan Öğretim Giriş","Uzaktan Öğretim Merkez Sayfası"],
    "Sosyal Tesisler": ["Kütüphane","Yemekhane","Öğrenci Toplulukları"]
  },
  "İletişim": { "İletişim": ["KTÜNİMER","Fikrim Var","Bilgi Edinme","Konum ve Kampüs","Telefon Rehberi"] },
  "e-KTÜN": { "e-KTÜN": ["E-Posta","Öğrenci Bilgi Sistemi","Personel Bilgi Sistemi","Uzaktan Eğitim"] }
};
const UST = ["Aday","Mezun","Sektörel Hizmet","E-Bülten","Ktünsem","Kütüphane","Kalite","Sıralamalarımız","English"];
const DUYURULAR = [
  ["26.12.2026","Öğretim Üyesi İlanı"],
  ["24.12.2026","4/B Sözleşmeli Personel İlanı Yedek Aday Duyurusu"],
  ["18.12.2026","2026 Yılı Akademik Teşvik Ödeneği Duyurusu"],
  ["18.12.2026","2025 Sözleşme Dönemi Personel Ders Verme Hareketliliği İlanı"]
];
const HABERLER = [
  ["25.12.2026","Rektör, basın mensuplarıyla bir araya geldi"],
  ["25.12.2026","Rektörden Bakan Murat Kurum’a ziyaret"],
  ["17.12.2026","Öğrenci topluluklarıyla tanışma toplantısı"],
  ["16.12.2026","Teknoloji geliştirme ve yapay zekânın geleceği ele alındı"]
];
const DIGER = [
  ["13.11.2026","1416 Bursları ile Yurt Dışında Lisansüstü Eğitim Fırsatı"],
  ["24.09.2026","Milli Teknoloji Kulüpler Birliği Programı Hk"],
  ["11.09.2026","Tuyafed Yazılımcılar Federasyonu Fuarı"],
  ["10.07.2026","TÜBİTAK BİGG 1812 2026-02 Başvuruları Başladı!"]
];
const AFISLER = ["images/afis1.jpg","images/afis2.jpg"];
const SAYILAR = [[3199,"Ön lisans öğrenci sayısı"],[5155,"Lisans öğrenci sayısı"],[2224,"Lisansüstü öğrenci sayısı"],[10578,"Toplam öğrenci sayısı"]];
const ALT = {
  "Linkler": ["CİMER (Cumhurbaşkanlığı İletişim Merkezi)","YÖK (Yükseköğretim Kurulu)","NVİ (Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü)","TÜBİTAK (Türkiye Bilimsel ve Teknolojik Araştırma Kurumu)","UNİKOP (KOP Bölgesi Üniversiteler Birliği)","Sıralamalarımız","E-DEVLET","MYK Ulusal Meslek Standartları","MYK Ulusal Yeterlilik","EUROPASS","KTÜNSEM","TAGEM","BASIN İLAN KURUMU","KVKK Aydınlatma Metni"],
  // Her grupta ilk yazı kalın başlık, sonrakiler alt satırdır.
  "İletişim": [
    ["Santral","Telefon: (0332) 205 10 00"],
    ["Rektörlük","Fax : 0(332) 354 00 12","Email : iletisim@ktun.edu.tr"],
    ["Lisansüstü Eğitim Enstitüsü","Email: lee@ktun.edu.tr","Telefon : 0(332) 205 14 58"],
    ["Mühendislik ve Doğa Bilimleri Fakültesi","Email: muhendislik@ktun.edu.tr","Telefon : 0(332) 205 13 64","Fax : 0(332) 241 06 35"],
    ["Mimarlık ve Tasarım Fakültesi","Email: mimarliktasarim@ktun.edu.tr","Telefon : 0(332) 205 1277-1447","Fax : 0(332) 241 23 00"],
    ["Bilgisayar ve Bilişim Bilimleri Fakültesi","Email: 3bf@ktun.edu.tr","Telefon : 0(332) 205 14 19","Fax : 0(332) 241 06 35"],
    ["Teknik Bilimler Meslek Yüksekokulu","Email: teknikbilimler@ktun.edu.tr","Telefon : 0(332) 205 1488"]
  ],
  "Adres": [
    ["Rektörlük / Mimarlık ve Tasarım Fakültesi","Akademi Mah. Yeni İstanbul Cad. No:235/1, Selçuklu/KONYA"],
    ["Lisansüstü Eğitim Enstitüsü","Ardıçlı Mah. Rauf Orbay Cad. 42250 Selçuklu, KONYA Mühendislik ve Doğa Bilimleri Fakültesi B Blok 1. Kat"],
    ["Mühendislik ve Doğa Bilimleri Fakültesi","Ardıçlı Mah. Rauf Orbay Cad. 42250, Selçuklu/KONYA"],
    ["Bilgisayar ve Bilişim Bilimleri Fakültesi","Ardıçlı Mah. Rauf Orbay Cad. 42250, Selçuklu/KONYA"],
    ["Teknik Bilimler Meslek Yüksekokulu","Ardıçlı Mah. İsmet Paşa Cad. No:351, 42250, Selçuklu/KONYA"],
    ["Kep Adresi","konyateknikuniversitesi@hs01.kep.tr"],
    ["Ulusal Elektronik Tebligat Adresi","35118-88118-25698"]
  ]
};
