export interface QuizQuestion {
  id: string;
  eraLabel: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export const QUIZ_DURATION_SECONDS = 180;
export const POINTS_PER_CORRECT = 10;

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1-on-turkler",
    eraLabel: "1. Ön Türkler",
    question:
      "Orta Asya'da MÖ 4000–MÖ 1200 dönemine tarihlenen ve atın evcilleştirilmesiyle öne çıkan en eski kültür merkezleri arasında hangileri yer alır?",
    options: [
      "Anav ve Afanasyevo Kültürleri",
      "Karahanlı ve Gazneli Kültürleri",
      "Saltuklu ve Mengücek Merkezleri",
      "İtil ve Bahçesaray Kültürleri",
    ],
    correctIndex: 0,
    explanation:
      "Anav (Türkmenistan) ve Afanasyevo (Güney Sibirya), Ön Türk döneminin en erken arkeolojik kültür merkezlerindendir.",
  },
  {
    id: "q2-hunlar",
    eraLabel: "2. Hunlar",
    question:
      "Asya Hun İmparatoru Mete Han'ın MÖ 209'da tahta çıkmasıyla kurumsallaştırdığı ve günümüz Türk Kara Kuvvetleri'nin temeli sayılan askerî düzen hangisidir?",
    options: [
      "Tımar ve Zeamet Sistemi",
      "Onlu Ordu Teşkilatı",
      "Gulâm ve İkta Sistemi",
      "Nizam-ı Cedid Ordusu",
    ],
    correctIndex: 1,
    explanation:
      "Mete Han kabile kuvvetlerini on, yüz, bin ve on bin (tümen) birimlerine ayırarak Onlu Ordu Teşkilatı'nı kurmuştur.",
  },
  {
    id: "q3-gokturk-uygur",
    eraLabel: "3. Göktürk & Uygur",
    question:
      "Türk adıyla kurulan ilk devlet olan I. Göktürk Kağanlığı'nın kurucusu kimdir ve Orhun Yazıtları hangi kağanlık döneminde dikilmiştir?",
    options: [
      "Bumin Kağan — II. Göktürk (Kutluk) Kağanlığı",
      "Bögü Kağan — Uygur Kağanlığı",
      "Attila — Avrupa Hun Devleti",
      "İstemi Yabgu — Hazar Kağanlığı",
    ],
    correctIndex: 0,
    explanation:
      "I. Göktürk Devleti 552'de Bumin Kağan tarafından kurulmuş; Bilge Kağan, Kültigin ve Tonyukuk yazıtları II. Göktürk (Kutluk) döneminde dikilmiştir.",
  },
  {
    id: "q4-uygur",
    eraLabel: "3. Göktürk & Uygur",
    question:
      "Bozkır geleneğinden yerleşik şehir hayatına, matbaacılığa ve Maniheizm etkisinde kâğıt-kitap kültürüne geçiş yapan ilk Türk devleti hangisidir?",
    options: [
      "Peçenekler",
      "Uygur Kağanlığı",
      "Avrupa Hunları",
      "Kıpçaklar",
    ],
    correctIndex: 1,
    explanation:
      "Uygur Kağanlığı Karabalgasun gibi şehirler kurmuş, hareketli harf/tahta kalıp matbaa ve kütüphane geleneğini geliştirmiştir.",
  },
  {
    id: "q5-bozkir-boylari",
    eraLabel: "4. Bozkır Boyları",
    question:
      "820'li yıllarda başkenti İtil'de farklı dinlerden yedi yüksek yargıçlı çoğulcu mahkeme düzeniyle bilinen ve 'Pax Khazarica' barışını kuran Türk devleti hangisidir?",
    options: [
      "Türgiş Kağanlığı",
      "Hazar Kağanlığı",
      "Sabir Birliği",
      "Tuna Bulgar Devleti",
    ],
    correctIndex: 1,
    explanation:
      "Hazar Kağanlığı, Karadeniz kuzeyinde ticaret güvenliği ve hukuki çoğulculuğuyla 'Hazar Barışı' dönemini sağlamıştır.",
  },
  {
    id: "q6-ilk-turk-islam",
    eraLabel: "5. İlk Türk-İslam",
    question:
      "Kaşgarlı Mahmud'un 'Divânu Lügati't-Türk' ve Yusuf Has Hacib'in 'Kutadgu Bilig' adlı eserleri hangi Türk-İslam devletinin kültür havzasında yazılmıştır?",
    options: [
      "Karahanlı Devleti",
      "Gazneli Devleti",
      "Tolunoğulları",
      "Delhi Sultanlığı",
    ],
    correctIndex: 0,
    explanation:
      "Türkçe İslami edebiyatın iki kurucu eseri olan Kutadgu Bilig ve Divânu Lügati't-Türk Karahanlılar döneminde kaleme alınmıştır.",
  },
  {
    id: "q7-anadolu-selcuklu",
    eraLabel: "6. Anadolu Selçuklu",
    question:
      "1176 yılında Bizans'a karşı kazanılan ve Anadolu'nun kesin olarak Türk yurdu olduğunu tescilleyen savaş hangisidir?",
    options: [
      "Dandanakan Savaşı",
      "Pasinler Savaşı",
      "Miryokefalon Savaşı",
      "Kösedağ Savaşı",
    ],
    correctIndex: 2,
    explanation:
      "II. Kılıçarslan komutasındaki 1176 Miryokefalon Zaferi, Anadolu'nun tapusunu kesinleştiren dönüm noktasıdır.",
  },
  {
    id: "q8-dogu-imparatorluklari",
    eraLabel: "7. Doğu İmparatorlukları",
    question:
      "1260 Ayn Calut Savaşı'nda Moğol ordusunu ilk kez durduran ve Arapça kaynaklarda 'ed-Devletü't-Türkiyye' olarak anılan devlet hangisidir?",
    options: [
      "Memlük Devleti",
      "Safevi Devleti",
      "Karakoyunlu Devleti",
      "Çağatay Hanlığı",
    ],
    correctIndex: 0,
    explanation:
      "Sultan Kutuz ve Baybars önderliğindeki Memlük Devleti, 1260 Ayn Calut Zaferi ile Moğol ilerleyişini durdurmuştur.",
  },
  {
    id: "q9-timur",
    eraLabel: "7. Doğu İmparatorlukları",
    question:
      "Semerkant Rasathanesi'ni kurarak 'Zic-i Uluğ Bey' yıldız kataloğunu hazırlayan ve Ali Kuşçu'yu yetiştiren Timurlu hükümdar-bilgini kimdir?",
    options: [
      "Babür Şah",
      "Uluğ Bey",
      "Uzun Hasan",
      "Şah Abbas",
    ],
    correctIndex: 1,
    explanation:
      "Uluğ Bey, Semerkant'ta kurduğu rasathane ile Timurlu Rönesansı'na öncülük etmiştir.",
  },
  {
    id: "q10-osmanli",
    eraLabel: "8. Osmanlı",
    question:
      "1538 Preveze Deniz Zaferi ile Akdeniz'de Osmanlı deniz hâkimiyetini kuran ünlü Osmanlı Kaptan-ı Deryası kimdir?",
    options: [
      "Piri Reis",
      "Seydi Ali Reis",
      "Barbaros Hayreddin Paşa",
      "Kılıç Ali Paşa",
    ],
    correctIndex: 2,
    explanation:
      "Barbaros Hayreddin Paşa 28 Eylül 1538 Preveze Deniz Zaferi ile Akdeniz'de Osmanlı üstünlüğünü sağlamıştır.",
  },
  {
    id: "q11-cumhuriyet",
    eraLabel: "9. Türkiye Cumhuriyeti",
    question:
      "Türkiye Cumhuriyeti'nin tam bağımsızlığını uluslararası alanda tescilleyen ve kapitülasyonları kaldıran antlaşma hangisidir?",
    options: [
      "Gümrü Antlaşması (1920)",
      "Mudanya Ateşkesi (1922)",
      "Lozan Barış Antlaşması (24 Temmuz 1923)",
      "Montrö Boğazlar Sözleşmesi (1936)",
    ],
    correctIndex: 2,
    explanation:
      "24 Temmuz 1923 Lozan Barış Antlaşması ile kapitülasyonlar kaldırılmış ve tam bağımsız Türkiye Cumhuriyeti'nin temeli atılmıştır.",
  },
  {
    id: "q12-turk-dunyasi",
    eraLabel: "10. Türk Dünyası",
    question:
      "2009 Nahçıvan Anlaşması ile 'Türk Konseyi' adıyla kurulan ve 2021 İstanbul Zirvesi'nde bugünkü adını alan uluslararası teşkilat hangisidir?",
    options: [
      "Türk Devletleri Teşkilatı (TDT)",
      "Karadeniz Ekonomik İşbirliği",
      "Avrasya Gümrük Birliği",
      "Şanghay İşbirliği Örgütü",
    ],
    correctIndex: 0,
    explanation:
      "2009 Nahçıvan Anlaşması ile kurulan Türk Konseyi, 2021 İstanbul Zirvesi'nde Türk Devletleri Teşkilatı (TDT) adını almıştır.",
  },
];
