import type { PeriodData, PeriodInfobox, PeriodSection } from "@/types/history";
import { POLITY_GROUPS_BY_PERIOD } from "@/data/polities";

function sectionsToMarkdown(sections: PeriodSection[]): string {
  return sections
    .map((sec) => {
      const lines: string[] = [`## ${sec.heading}`];
      for (const p of sec.paragraphs) {
        lines.push(p);
      }
      if (sec.bullets && sec.bullets.length > 0) {
        for (const b of sec.bullets) {
          lines.push(`- **${b.title}:** ${b.detail}`);
        }
      }
      if (sec.note) {
        lines.push(`> Not: ${sec.note}`);
      }
      return lines.join("\n\n");
    })
    .join("\n\n");
}

interface RawPeriodInput {
  id: number;
  slug: string;
  short_title: string;
  full_title: string;
  date_range: string;
  is_parallel: boolean;
  grid_col_start: number;
  grid_col_end: number;
  sort_order: number;
  summary: string;
  cover_image: string | null;
  cover_caption?: string;
  infobox_json: PeriodInfobox;
  sections: PeriodSection[];
}

const RAW_PERIODS: RawPeriodInput[] = [
  {
    id: 1,
    slug: "on-turkler",
    short_title: "Ön Türkler",
    full_title: "Ön Türkler (Proto-Türkler) ve İskitler / Sakalar",
    date_range: "MÖ 4000 – MÖ 3. yy",
    is_parallel: false,
    grid_col_start: 1,
    grid_col_end: 2,
    sort_order: 1,
    summary:
      "Orta Asya'daki Anav, Afanasyevo, Andronovo, Karasuk ve Tagar arkeolojik bozkır kültürleri ile atlı göçebe yaşamın ilk büyük temsilcileri sayılan İskitler (Sakalar) dönemi.",
    cover_image: "/iskitler.png",
    cover_caption: "İskit / Saka Bozkır Geyik Motifi",
    infobox_json: {
      time_range: "MÖ 4000 – MÖ 3. yüzyıl",
      geography:
        "Orta Asya (Hazar Denizi ve Aral'dan Kingan Dağları'na; Sibirya ormanlarından Tanrı Dağları'na) ve Karadeniz'in kuzey bozkırları",
      capitals: "Sabit başkent yok; göçebe ordugâhlar ve kurgan merkezleri",
      key_figures: ["Alp Er Tunga (Efrasiyab)", "Tomris Hatun"],
      turning_points: [
        "Atın evcilleştirilmesi ve tekerlekli savaş arabaları (Andronovo)",
        "Tunçtan demire geçiş (Karasuk ve Tagar kültürleri)",
        "MÖ 530 — Tomris Hatun'un Pers Kralı II. Kyros'u mağlup etmesi",
        "MÖ 513 — Pers Kralı I. Darius'un İskit seferinin yıpratma taktiğiyle durdurulması",
      ],
      states_or_cultures: [
        "Anav, Afanasyevo, Andronovo, Karasuk, Tagar Kültürleri",
        "İskitler / Sakalar (MÖ 8.–3. yy)",
      ],
      historical_note:
        "İskitlerin (Sakaların) Türklüğü geleneksel Türk tarih yazımında kabul edilir; modern bilimsel çevrelerde dillerinin Doğu İran kökenli olduğu görüşü ağır bastığından etnik kökenleri tartışmalıdır.",
      period_maps: [
        {
          src: "/haritalar/Türk_Tarihi_M.Ö.3'ncüYY2.jpg",
          alt: "MÖ 3. yüzyılda İskitler ve Orta Asya haritası",
          caption: "MÖ 3. Yüzyılda İskitler ve Orta Asya Bozkır Dünyası",
        },
      ],
    },
    sections: [],
  },
  {
    id: 2,
    slug: "hunlar",
    short_title: "Hunlar",
    full_title: "Asya Hunları, Kavimler Göçü, Avrupa Hunları ve Ak Hunlar",
    date_range: "MÖ 220 – MS 567",
    is_parallel: false,
    grid_col_start: 2,
    grid_col_end: 3,
    sort_order: 2,
    summary:
      "Teoman ve Mete Han ile kurulan ilk büyük teşkilatlı bozkır imparatorluğu, onlu ordu sistemi, 375 Kavimler Göçü, Attila yönetimindeki Avrupa Hunları ve İpek Yolu'nda Ak Hunlar (Eftalitler).",
    cover_image: "/asya_hun.png",
    cover_caption: "Asya Hun İmparatorluğu Bayrağı",
    infobox_json: {
      time_range: "MÖ 220 – MS 567",
      geography:
        "Moğolistan ve Ötüken'den Orta Avrupa (Macaristan / Pannonia) ve Kuzey Hindistan'a uzanan Avrasya kuşağı",
      capitals: "Ötüken yöresi (Asya Hun), Pannonia / Macaristan Ovası (Avrupa Hun), Belh ve Badakşan (Ak Hunlar)",
      key_figures: [
        "Teoman (Tuman)",
        "Mete Han (MÖ 209–174)",
        "Balamir",
        "Attila (434–453)",
        "Akhşunvar & Mihirakula",
      ],
      turning_points: [
        "MÖ 209 — Mete Han'ın tahta çıkışı ve onlu ordu sisteminin kuruluşu",
        "MÖ 200 — Pingçeng Kuşatması ve Çin ile antlaşma",
        "MS 375 — Kavimler Göçü'nün başlaması ve Avrupa haritasının dönüşümü",
        "MS 435 — Margus Antlaşması ile Doğu Roma'nın vergiye bağlanması",
        "MS 560–567 — Göktürk-Sasani ittifakıyla Ak Hun Devleti'nin yıkılışı",
      ],
      states_or_cultures: [
        "Asya (Büyük) Hun İmparatorluğu",
        "Avrupa Hun İmparatorluğu",
        "Ak Hun İmparatorluğu (Eftalitler)",
      ],
      period_maps: [
        {
          src: "/haritalar/Türk_Tarihi_M.Ö.2'nciYY2.jpg",
          alt: "MÖ 2. yüzyıl Asya Hun İmparatorluğu haritası",
          caption: "MÖ 2. Yüzyılda Asya Hun İmparatorluğu",
        },
        {
          src: "/haritalar/Türk_Tarihi_451.jpg",
          alt: "MS 451 Attila dönemi Avrupa Hun ve Ak Hun haritası",
          caption: "MS 451'de Avrupa Hun ve Ak Hun İmparatorlukları",
        },
      ],
    },
    sections: [],
  },
  {
    id: 3,
    slug: "gokturk-uygur",
    short_title: "Göktürk & Uygur",
    full_title: "I. Göktürk, II. Göktürk (Kutluk) ve Uygur Kağanlıkları",
    date_range: "552 – 840",
    is_parallel: false,
    grid_col_start: 3,
    grid_col_end: 4,
    sort_order: 3,
    summary:
      "'Türk' adını resmî devlet adı olarak kullanan ilk kağanlık, Orhun Yazıtları ile Türkçe yazılı tarihin başlaması ve Uygurlarla yerleşik şehir, matbaa ve sanat medeniyetine geçiş.",
    cover_image: "/1.gokturkler.jpg",
    cover_caption: "Göktürk Kağanlığı Kurt Başlı Sancağı",
    infobox_json: {
      time_range: "MS 552 – 840",
      geography:
        "Ötüken (Orhun–Selenge havzası) merkezli olmak üzere Mançurya'dan Karadeniz kuzeyine, Hazar'dan Turfan havzasına uzanan coğrafya",
      capitals: "Ötüken (Göktürkler), Ordubalık / Karabalgasun (Uygurlar)",
      key_figures: [
        "Bumin Kağan & İstemi Yabgu",
        "Mukan Kağan",
        "Kutluk (İlteriş) Kağan",
        "Bilge Kağan, Kültigin ve Vezir Tonyukuk",
        "Kutluk Bilge Kül Kağan & Bögü Kağan",
      ],
      turning_points: [
        "552 — Bumin Kağan'ın I. Göktürk Kağanlığı'nı kurması",
        "568 — İstemi Yabgu'nun Bizans'a elçi göndermesi",
        "682 — Kutluk (İlteriş) Kağan'ın II. Göktürk Devleti'ni kurması",
        "720'ler–735 — Orhun Yazıtları'nın dikilmesi",
        "744 & 762 — Uygur Kağanlığı'nın kuruluşu ve yerleşik şehir hayatına geçiş",
      ],
      states_or_cultures: [
        "I. Göktürk Kağanlığı (552–630/659)",
        "II. Göktürk / Kutluk Kağanlığı (682–744)",
        "Uygur Kağanlığı (744–840)",
      ],
      period_maps: [
        {
          src: "/haritalar/Türk_Tarihi_565.jpg",
          alt: "565 yılı I. Göktürk Kağanlığı haritası",
          caption: "MS 565'te I. Göktürk Kağanlığı",
        },
        {
          src: "/haritalar/Türk_Tarihi_800yılı.jpg",
          alt: "800 yılı Uygur Kağanlığı haritası",
          caption: "MS 800'de Uygur Kağanlığı ve Avrasya",
        },
      ],
    },
    sections: [],
  },
  {
    id: 4,
    slug: "bozkir-boylari",
    short_title: "Bozkır Boyları",
    full_title: "Diğer İslamiyet Öncesi Türk Devlet ve Toplulukları",
    date_range: "6. – 13. yy",
    is_parallel: true,
    grid_col_start: 3,
    grid_col_end: 6,
    sort_order: 4,
    summary:
      "Göktürk, Uygur ve İlk Türk-İslam dönemleriyle eş zamanlı olarak Orta Asya'da Türgişler, Karluklar, Kırgızlar ile Doğu Avrupa ve Karadeniz kuzeyinde Avarlar, Hazarlar, Bulgarlar, Peçenekler, Kıpçaklar, Oğuzlar ve Sabirler.",
    cover_image: "/avarlar.jpg",
    cover_caption: "Avar Kağanlığı Bayrağı",
    infobox_json: {
      time_range: "6. – 13. yüzyıl",
      geography:
        "Orta Asya (Yenisey, Issık Göl, Çu ve Seyhun boyları) ile Doğu Avrupa, Kafkasya, Tuna ve Deşt-i Kıpçak bozkırları",
      capitals: "Suyab (Türgiş), Ötüken (Kırgız), İtil & Semender (Hazar), Bulgar (İtil Bulgar), Pliska (Tuna Bulgar), Yenigend (Oğuz)",
      key_figures: [
        "Baga Tarkan & Sulu Kağan (Türgişler)",
        "Bayan Kağan (Avarlar)",
        "Almış Han (İtil Bulgarları)",
        "Asparuh, Krum ve Boris Hanlar (Tuna Bulgarları)",
      ],
      turning_points: [
        "626 — Avarların Sasanilerle birlikte İstanbul'u kuşatması",
        "751 — Karlukların Talas Savaşı'nda Abbasileri desteklemesi",
        "840 — Kırgızların Uygur Kağanlığı'na son verip Ötüken'e hâkim olması",
        "922 — İtil Bulgarlarının Almış Han döneminde İslamiyet'i resmen kabulü",
      ],
      states_or_cultures: [
        "Orta Asya Boyları: Türgişler, Karluklar, Kırgızlar",
        "Doğu Avrupa: Avarlar, Hazarlar, İtil ve Tuna Bulgarları, Peçenekler, Kıpçaklar, Oğuzlar, Sabirler",
      ],
      period_maps: [
        {
          src: "/haritalar/Hazar_Hanlığı_820.jpg",
          alt: "820 yılında Hazar, Bulgar, Karluk, Peçenek ve Oğuz haritası",
          caption: "820 Yılında Hazar, İdil ve Tuna Bulgarları, Peçenekler, Oğuzlar ve Karluklar",
        },
        {
          src: "/haritalar/Türk_Tarihi_900yılında.jpg",
          alt: "900 yılında Türk dünyası haritası",
          caption: "900 Yılında Avrasya Türk Devlet ve Boyları",
        },
      ],
    },
    sections: [],
  },
  {
    id: 5,
    slug: "ilk-turk-islam",
    short_title: "İlk Türk-İslam",
    full_title: "İlk Türk-İslam Devletleri Dönemi",
    date_range: "751 – 1231",
    is_parallel: false,
    grid_col_start: 4,
    grid_col_end: 5,
    sort_order: 5,
    summary:
      "751 Talas Savaşı'ndan Türk-İslam sentezine: Mısır'da Tolunoğulları ve İhşidiler; Orta Asya, İran ve Hindistan'da Karahanlılar, Gazneliler, Büyük Selçuklu İmparatorluğu, Harezmşahlar ve Delhi Sultanlığı.",
    cover_image: "/buyuk_selcuklu_devleti.png",
    cover_caption: "Büyük Selçuklu İmparatorluğu Bayrağı",
    infobox_json: {
      time_range: "751 – 1231 (Delhi Sultanlığı 1526'ya dek uzanır)",
      geography:
        "Mâverâünnehir, Doğu Türkistan, Horasan, İran, Irak, Suriye, Mısır ve Kuzey Hindistan",
      capitals:
        "Balasagun & Kaşgar (Karahanlı), Gazne & Lahor (Gazneli), Nişabur, Rey, İsfahan & Merv (Büyük Selçuklu), Gürgenç (Harezmşah), Delhi",
      key_figures: [
        "Ahmed bin Tolun",
        "Satuk Buğra Han",
        "Gazneli Sultan Mahmud",
        "Tuğrul ve Çağrı Beyler, Alparslan, Melikşah, Nizamülmülk",
        "Yusuf Has Hacib, Kaşgarlı Mahmud, Biruni, Ömer Hayyam",
      ],
      turning_points: [
        "751 — Talas Savaşı ve Türk-İslam yakınlaşmasının başlaması",
        "960 — Karahanlılarda İslamiyet'in resmî devlet dini olması",
        "1040 — Dandanakan Savaşı ile Büyük Selçuklu Devleti'nin yükselişi",
        "26 Ağustos 1071 — Malazgirt Zaferi ile Anadolu'nun kapılarının açılması",
      ],
      states_or_cultures: [
        "Mısır: Tolunoğulları, İhşidiler",
        "Türkistan-İran-Hindistan: Karahanlılar, Gazneliler, Büyük Selçuklu, Harezmşahlar, Delhi Sultanlığı",
      ],
      period_maps: [
        {
          src: "/haritalar/Türk_Tarihi_1000.jpg",
          alt: "1000 yılında Karahanlılar ve Gazneliler haritası",
          caption: "1000 Yılında Karahanlılar, Gazneliler ve Oğuzlar",
        },
        {
          src: "/haritalar/Türk_Tarihi_1092.jpg",
          alt: "1092 yılında Büyük Selçuklu İmparatorluğu haritası",
          caption: "1092 Yılında Büyük Selçuklu İmparatorluğu",
        },
      ],
    },
    sections: [],
  },
  {
    id: 6,
    slug: "anadolu-selcuklu",
    short_title: "Anadolu Selçuklu",
    full_title: "Beylikler ve Anadolu (Türkiye) Selçuklu Devleti",
    date_range: "1071 – 1308",
    is_parallel: false,
    grid_col_start: 5,
    grid_col_end: 7,
    sort_order: 6,
    summary:
      "Malazgirt sonrası I. Anadolu Beylikleri (Saltuklu, Danişmentli, Mengücek, Artuklu, Çaka), İznik ve Konya merkezli Anadolu Selçuklu Devleti, 1176 Miryokefalon Zaferi ve Kösedağ sonrası II. Anadolu Beylikleri.",
    cover_image: "/anadolu_selcuklu.png",
    cover_caption: "Anadolu Selçuklu Devleti Çift Başlı Kartal Sancağı",
    infobox_json: {
      time_range: "1071 – 1308 (II. Beylikler 15.–16. yy'a dek sürer)",
      geography: "Anadolu yarımadası, Karadeniz (Sinop, Kırım/Sudak) ve Akdeniz (Antalya, Alanya) kıyıları",
      capitals: "İznik (1075–1097), Konya (1097–1308)",
      key_figures: [
        "Kutalmışoğlu Süleyman Şah",
        "I. Kılıçarslan & II. Kılıçarslan",
        "I. Alaeddin Keykubat",
        "Çaka Bey, Danişmend Gazi, Karamanoğlu Mehmed Bey",
        "Mevlâna, Yunus Emre, Hacı Bektaş-ı Veli, Ahi Evran",
      ],
      turning_points: [
        "1075 — Kutalmışoğlu Süleyman Şah'ın İznik'te devleti kurması",
        "1081 — Çaka Bey'in İzmir'de ilk Türk donanmasını oluşturması",
        "17 Eylül 1176 — Miryokefalon Zaferi ile Anadolu'nun kesin Türk yurdu olması",
        "26 Haziran 1243 — Kösedağ Savaşı ve II. Beylikler döneminin başlaması",
        "13 Mayıs 1277 — Karamanoğlu Mehmed Bey'in Türkçe dil fermanı",
      ],
      states_or_cultures: [
        "I. Beylikler: Saltuklu, Danişmentli, Mengücek, Artuklu, Çaka",
        "Anadolu (Türkiye) Selçuklu Devleti",
        "II. Beylikler: Karamanoğulları, Germiyan, Aydın, Karesi, Osmanoğulları vd.",
      ],
      period_maps: [
        {
          src: "/haritalar/Türk_Tarihi-1071.jpg",
          alt: "1071 Malazgirt döneminde Türk dünyası ve Anadolu haritası",
          caption: "1071 Malazgirt Zaferi Döneminde Anadolu ve Selçuklu Dünyası",
        },
        {
          src: "/haritalar/Türk_Tarihi_1100yılında.jpg",
          alt: "1100 yılında Anadolu Selçuklu ve I. Beylikler haritası",
          caption: "1100 Yılında Anadolu Selçuklu ve I. Beylikler",
        },
      ],
    },
    sections: [],
  },
  {
    id: 7,
    slug: "dogu-imparatorluklari",
    short_title: "Doğu İmparatorlukları",
    full_title: "Anadolu Dışındaki Büyük Türk-İslam İmparatorlukları",
    date_range: "13. – 19. yy",
    is_parallel: true,
    grid_col_start: 6,
    grid_col_end: 9,
    sort_order: 7,
    summary:
      "Osmanlı ve Beylikler çağlarıyla eş zamanlı olarak Mısır'da Memlükler, Karadeniz kuzeyinde Altın Orda ve Kırım Hanlığı, Türkistan'da Çağatay ve Timur, İran-Doğu Anadolu'da Karakoyunlu, Akkoyunlu, Safeviler ve Hindistan'da Babür İmparatorluğu.",
    cover_image: "/Buyuk-Timur-Imparatorlugu-Bayrak.jpg",
    cover_caption: "Timur İmparatorluğu Bayrağı",
    infobox_json: {
      time_range: "13. – 19. yüzyıl (1225 – 1858)",
      geography:
        "Mısır-Suriye, Deşt-i Kıpçak ve Kırım, Mâverâünnehir (Semerkant-Herat), Azerbaycan-İran ve Hindistan yarımadası",
      capitals: "Kahire (Memlük), Saray (Altın Orda), Bahçesaray (Kırım), Semerkant & Herat (Timur), Tebriz & İsfahan (Safevi), Agra & Delhi (Babür)",
      key_figures: [
        "Sultan Baybars (Memlükler)",
        "Batu Han & Özbek Han (Altın Orda)",
        "Emir Timur, Uluğ Bey & Ali Şir Nevai",
        "Uzun Hasan (Akkoyunlular)",
        "Şah İsmail & Şah Abbas (Safeviler)",
        "Babür Şah, Ekber Şah & Şah Cihan",
      ],
      turning_points: [
        "1260 — Memlüklerin Ayn Calut Savaşı'nda Moğol ilerleyişini durdurması",
        "1370 — Timur İmparatorluğu'nun kuruluşu ve Timurlu Rönesansı",
        "1473 — Otlukbeli Savaşı (Fatih Sultan Mehmed – Uzun Hasan)",
        "1501 — Safevi Devleti'nin kuruluşu",
        "1526 — I. Panipat Savaşı ile Hindistan'da Babür İmparatorluğu'nun kuruluşu",
      ],
      states_or_cultures: [
        "Memlükler, Altın Orda, Kırım ve İdil Hanlıkları",
        "Çağatay Hanlığı ve Timur İmparatorluğu",
        "Karakoyunlular, Akkoyunlular, Safeviler ve Babür İmparatorluğu",
      ],
      period_maps: [
        {
          src: "/haritalar/Mongol_Empire_map.gif",
          alt: "13. yüzyıl Avrasya genişlemesi ve Altın Orda - Çağatay coğrafyalarının oluşumu",
          caption: "13. Yüzyıl Avrasya Siyasi Dönüşümü ve Hanlık Coğrafyalarının Oluşumu",
        },
        {
          src: "/haritalar/Türk_Tarihi_1400.jpg",
          alt: "1400 yılında Timur İmparatorluğu haritası",
          caption: "1400 Yılında Timur İmparatorluğu, Altın Orda ve Yakındoğu",
        },
      ],
    },
    sections: [],
  },
  {
    id: 8,
    slug: "osmanli",
    short_title: "Osmanlı",
    full_title: "Osmanlı İmparatorluğu",
    date_range: "1299 – 1922",
    is_parallel: false,
    grid_col_start: 7,
    grid_col_end: 9,
    sort_order: 8,
    summary:
      "Söğüt'teki uç beyliğinden üç kıtaya yayılan 623 yıllık imparatorluk tarihi: Kuruluş, Yükselme, Duraklama, Gerileme ve Dağılma dönemleri.",
    cover_image: "/Hilafet ve Üç Hilal Dönemi (1517–1793).png",
    cover_caption: "Osmanlı İmparatorluğu Üç Hilalli Sancağı",
    infobox_json: {
      time_range: "1299 – 1 Kasım 1922 (623 yıl, 36 padişah)",
      geography:
        "Anadolu, Balkanlar ve Orta Avrupa, Ortadoğu, Hicaz, Mısır, Kuzey Afrika ve Kırım/Karadeniz havzası",
      capitals: "Söğüt, Bursa (1326), Edirne (1363), İstanbul (1453–1922)",
      key_figures: [
        "Osman Gazi & Orhan Gazi",
        "Fatih Sultan Mehmed",
        "Yavuz Sultan Selim & Kanuni Sultan Süleyman",
        "Mimar Sinan, Barbaros Hayreddin Paşa, Piri Reis, Evliya Çelebi",
        "III. Selim, II. Mahmud, Ahmed Cevdet Paşa",
      ],
      turning_points: [
        "1299 / 1302 — Osman Gazi ve Koyunhisar Zaferi ile kuruluş",
        "29 Mayıs 1453 — İstanbul'un Fethi",
        "1517 & 1538 — Mısır Seferi ve Preveze Deniz Zaferi",
        "1699 — Karlofça Antlaşması",
        "1839 & 1876 — Tanzimat Fermanı ve Kanun-ı Esasi",
        "1 Kasım 1922 — Saltanatın kaldırılması",
      ],
      states_or_cultures: [
        "1. Kuruluş Dönemi (1299–1453)",
        "2. Yükselme Dönemi (1453–1579)",
        "3. Duraklama Dönemi (1579–1699)",
        "4. Gerileme Dönemi (1699–1792)",
        "5. Dağılma Dönemi (1792–1922)",
      ],
      period_maps: [
        {
          src: "/yukselme_donemi.png",
          alt: "Yükselme dönemi Osmanlı İmparatorluğu üç kıta sınırları haritası",
          caption: "Üç Kıtada Osmanlı İmparatorluğu Sınırları",
        },
        {
          src: "/duraklama_donemi.png",
          alt: "1699 yılında Osmanlı İmparatorluğu ve bağlı hanlık/eyaletler haritası",
          caption: "17. Yüzyıl Sonunda (1699) Osmanlı Toprakları ve Bağlı Yönetimler",
        },
      ],
    },
    sections: [],
  },
  {
    id: 9,
    slug: "turkiye-cumhuriyeti",
    short_title: "Türkiye Cumhuriyeti",
    full_title: "Türkiye Cumhuriyeti",
    date_range: "1923 – Günümüz",
    is_parallel: false,
    grid_col_start: 9,
    grid_col_end: 10,
    sort_order: 9,
    summary:
      "Milli Mücadele zaferinin ardından 29 Ekim 1923'te Gazi Mustafa Kemal Atatürk önderliğinde kurulan Türkiye Cumhuriyeti, çağdaşlaşma inkılapları, çok partili demokrasi süreci ve ikinci yüzyılında modern Türkiye.",
    cover_image: "/TURK_bayragi_193-gunumuz.png",
    cover_caption: "Türkiye Cumhuriyeti Bayrağı",
    infobox_json: {
      time_range: "29 Ekim 1923 – Günümüz (Milli Mücadele: 1919–1923)",
      geography: "Türkiye Cumhuriyeti — Anadolu ve Doğu Trakya (~783.562 km²)",
      capitals: "Ankara (13 Ekim 1923'ten itibaren resmî başkent)",
      key_figures: [
        "Gazi Mustafa Kemal Atatürk",
        "İsmet İnönü & Mareşal Fevzi Çakmak",
        "Kazım Karabekir, Celal Bayar, Adnan Menderes, Turgut Özal",
      ],
      turning_points: [
        "1919–1922 — Milli Mücadele, TBMM'nin açılışı (23 Nisan 1920), Sakarya ve Büyük Taarruz",
        "24 Temmuz 1923 & 29 Ekim 1923 — Lozan Barış Antlaşması ve Cumhuriyet'in ilanı",
        "1924–1934 — Eğitim, Hukuk, Harf ve Kadın Hakları İnkılapları",
        "1936 & 1939 — Montrö Boğazlar Sözleşmesi ve Hatay'ın anavatana katılması",
        "1946–1950 & 1952 — Çok partili hayata geçiş ve NATO üyeliği",
        "29 Ekim 2023 — Türkiye Cumhuriyeti'nin 100. yılı",
      ],
      states_or_cultures: [
        "Milli Mücadele ve TBMM Hükûmeti (1919–1923)",
        "Türkiye Cumhuriyeti (1923–Günümüz)",
      ],
      period_maps: [
        {
          src: "/turkiye_haritası.jpg",
          alt: "Türkiye Cumhuriyeti haritası",
          caption: "Türkiye Cumhuriyeti Haritası",
        },
      ],
    },
    sections: [],
  },
  {
    id: 10,
    slug: "turk-dunyasi",
    short_title: "Türk Dünyası",
    full_title: "Türk Dünyası",
    date_range: "Günümüz",
    is_parallel: false,
    grid_col_start: 10,
    grid_col_end: 11,
    sort_order: 10,
    summary:
      "Türkiye Cumhuriyeti'nden Orta Asya, Kafkasya ve Doğu Akdeniz'e uzanan çağdaş Türk devletleri, özerk Türk coğrafyaları ve Türk Devletleri Teşkilatı (TDT).",
    cover_image: "/turk_dunyasi.jpg",
    cover_caption: "Türk Dünyası Haritası ve Bayrakları",
    infobox_json: {
      time_range: "Günümüz",
      geography:
        "Anadolu, Kuzey Kıbrıs, Kafkasya (Azerbaycan), Batı ve Doğu Türkistan (Kazakistan, Özbekistan, Kırgızistan, Türkmenistan, Doğu Türkistan) ile İdil-Ural, Sibirya ve Balkanlar",
      capitals: "Ankara, Bakü, Astana, Bişkek, Taşkent, Aşkabat, Lefkoşa ve Urumçi (idari merkez)",
      key_figures: [
        "Çağdaş Türk Cumhuriyetlerinin kurucu ve görevdeki devlet başkanları",
      ],
      turning_points: [
        "29 Ekim 1923 — Türkiye Cumhuriyeti'nin kuruluşu",
        "15 Kasım 1983 — Kuzey Kıbrıs Türk Cumhuriyeti'nin ilanı",
        "Ağustos–Aralık 1991 — Azerbaycan, Kırgızistan, Özbekistan, Türkmenistan ve Kazakistan'ın bağımsızlıkları",
        "2009 & 2021 — Nahçıvan Anlaşması (Türk Konseyi) ve İstanbul Zirvesi (Türk Devletleri Teşkilatı)",
        "2020–2023 & 2024 — Karabağ Zaferi, Orta Koridor ve 34 harfli Ortak Türk Alfabesi mutabakatı",
      ],
      states_or_cultures: [
        "Türkiye, Azerbaycan, Kazakistan, Kırgızistan, Özbekistan, Türkmenistan, KKTC",
        "Doğu Türkistan ve Özerk Türk Cumhuriyet/Toplulukları",
        "Türk Devletleri Teşkilatı (TDT)",
      ],
      period_maps: [],
    },
    sections: [],
  },
];

export const PERIODS: PeriodData[] = RAW_PERIODS.map((item) => {
  const groups = POLITY_GROUPS_BY_PERIOD[item.slug] ?? [];
  const generatedSections: PeriodSection[] = groups.flatMap((g) =>
    g.items.map((pol) => ({
      id: pol.id,
      heading: pol.name,
      paragraphs: pol.description,
      bullets: pol.achievements.map((a, idx) => ({
        title: `Katkı ${idx + 1}`,
        detail: a,
      })),
      note: pol.historical_note,
    }))
  );

  return {
    ...item,
    sections: generatedSections,
    content_md: sectionsToMarkdown(generatedSections),
  };
});

export const CONTINUITY_OVERVIEW = {
  badge: "Altı Bin Yıllık Tarihsel Süreklilik",
  title: "Bozkır Kurganlarından Çağdaş Cumhuriyetlere Kesintisiz Miras",
  lead:
    "Türk tarihi; Orta Asya bozkırlarından Anadolu'ya, Hindistan'dan Balkanlar'a, Kuzey Afrika'dan Doğu Avrupa'ya uzanan geniş bir coğrafyada yaklaşık altı bin yıllık kesintisiz bir devlet, dil ve kültür yolculuğudur.",
  paragraphs: [
    "Atlı göçebe bozkır kültürünün disiplinli teşkilat gücüyle başlayan bu yürüyüş; Hunların onlu ordu düzeni, Göktürklerin Orhun taşlarına kazıdığı devlet-millet sorumluluğu ve Uygurların şehir, kâğıt ve matbaa birikimiyle olgunlaşmıştır. Talas'tan itibaren İslam medeniyetiyle buluşan Türk boyları; Karahanlılardan Büyük Selçuklu'ya uzanan çizgide Kutadgu Bilig, Divanü Lügati't-Türk ve Nizamiye Medreseleri ile yüksek bir bilim ve siyaset geleneği inşa etmiştir.",
    "1071 Malazgirt ve 1176 Miryokefalon zaferleriyle Anadolu'yu kervansaraylar ve şifahanelerle donatan bu miras, Osmanlı İmparatorluğu'nda üç kıtayı asırlarca bir arada tutan çok kültürlü bir cihan düzenine dönüşmüş; Milli Mücadele destanının ardından kurulan Türkiye Cumhuriyeti ve çağdaş bağımsız Türk cumhuriyetleriyle modern çağda yerini sağlamlaştırmıştır.",
  ],
  highlights: [
    {
      label: "Coğrafi Ufuk",
      value: "Orhun'dan Tuna'ya, İdil'den Hindistan'a",
    },
    {
      label: "Kurumsal Miras",
      value: "Onlu Sistem, Töre, Vakıf, Kervansaray, Cumhuriyet",
    },
    {
      label: "Yazılı Hafıza",
      value: "Orhun Abideleri, Divanü Lügati't-Türk, Nutuk",
    },
  ],
};

export const FEATURED_YOUTUBE_VIDEO = {
  title: "Geçmişten Günümüze Türk Devletlerinin Tarihi — Kronolojik Belgesel",
  subtitle:
    "Orta Asya bozkır kültürlerinden Hun, Göktürk, Selçuklu, Osmanlı ve Türkiye Cumhuriyeti'ne uzanan devletler zincirini görsel zaman akışıyla izleyin.",
  embedUrl: "https://www.youtube-nocookie.com/embed/99V9nMEFvnw?rel=0",
  watchUrl: "https://www.youtube.com/watch?v=99V9nMEFvnw",
};

export function getPeriodBySlug(slug: string): PeriodData | undefined {
  return PERIODS.find((p) => p.slug === slug);
}

export function getAdjacentPeriods(sortOrder: number): {
  prev: PeriodData | null;
  next: PeriodData | null;
} {
  const prev = PERIODS.find((p) => p.sort_order === sortOrder - 1) ?? null;
  const next = PERIODS.find((p) => p.sort_order === sortOrder + 1) ?? null;
  return { prev, next };
}

export interface PeriodSearchMatch {
  period: PeriodData;
  matchedIn: string[];
  excerpt: string;
}

export function searchPeriods(rawQuery: string): PeriodSearchMatch[] {
  const q = rawQuery.trim().toLocaleLowerCase("tr-TR");
  if (!q) return [];

  const results: PeriodSearchMatch[] = [];

  for (const period of PERIODS) {
    const matchedIn: string[] = [];
    let excerpt = period.summary;

    if (
      period.short_title.toLocaleLowerCase("tr-TR").includes(q) ||
      period.full_title.toLocaleLowerCase("tr-TR").includes(q)
    ) {
      matchedIn.push("Dönem Başlığı");
    }

    if (period.summary.toLocaleLowerCase("tr-TR").includes(q)) {
      matchedIn.push("Dönem Özeti");
    }

    const groups = POLITY_GROUPS_BY_PERIOD[period.slug] ?? [];
    for (const grp of groups) {
      for (const pol of grp.items) {
        const kunyeFields = [
          pol.name,
          pol.capital,
          pol.language,
          pol.religion,
          pol.rulers,
          pol.currency,
          pol.geography,
          pol.governance ?? "",
        ];
        if (kunyeFields.some((f) => f.toLocaleLowerCase("tr-TR").includes(q))) {
          if (!matchedIn.includes(pol.name)) matchedIn.push(pol.name);
          excerpt = pol.description[0] ?? excerpt;
        }
        const descMatch = pol.description.find((d) => d.toLocaleLowerCase("tr-TR").includes(q));
        if (descMatch) {
          if (!matchedIn.includes(pol.name)) matchedIn.push(pol.name);
          excerpt = descMatch;
        }
        const achMatch = pol.achievements.find((a) => a.toLocaleLowerCase("tr-TR").includes(q));
        if (achMatch) {
          if (!matchedIn.includes(pol.name)) matchedIn.push(pol.name);
          excerpt = achMatch;
        }
      }
    }

    if (matchedIn.length > 0) {
      results.push({
        period,
        matchedIn: matchedIn.slice(0, 3),
        excerpt,
      });
    }
  }

  return results;
}
