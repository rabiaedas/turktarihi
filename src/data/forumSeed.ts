export interface SampleForumComment {
  id: string;
  author_name: string;
  author_email: string;
  content: string;
  created_at: string;
}

export interface SampleForumPost {
  id: string;
  title: string;
  author_name: string;
  author_email: string;
  /** null ise "Genel / Serbest" kategorisi görünür */
  period_slug: string | null;
  period_label: string;
  image_url: string | null;
  created_at: string;
  likes_count: number;
  content: string[];
  comments: SampleForumComment[];
}

export const SAMPLE_FORUM_POSTS: SampleForumPost[] = [
  {
    id: "orhun-yazitlari-sosyal-devlet",
    title: "Orhun Yazıtları'nda 'Aç Milleti Doyurmak': Göktürklerde Sosyal Devlet Bilinci",
    author_name: "Bilge Kaya",
    author_email: "b@demo.com",
    period_slug: "gokturk-uygur",
    period_label: "Göktürk & Uygur",
    image_url: "/2.gokturkler.jpg",
    created_at: "14 Aralık 2026",
    likes_count: 24,
    content: [
      "732'de Kültigin ve 735'te Bilge Kağan adına dikilen Orhun Abideleri yalnızca askerî seferlerin kaydı değil, aynı zamanda erken Orta Çağ'da eşine az rastlanır bir siyasetname ve toplumsal sözleşme metnidir.",
      "Bilge Kağan'ın 'Tanrı buyurduğu için, kutum olduğu için kağan oturdum. Aç, fakir milleti hep toplattım; fakir milleti zengin kıldım, az milleti çok kıldım' ifadeleri, Türk töresinde hükümdarın meşruiyetinin halkın refahını sağlamakla doğrudan bağlantılı olduğunu açıkça gösterir.",
      "Vezir Tonyukuk'un Çin ipeği ve lüks tüketim karşısındaki uyarıları da ekonomik bağımsızlık olmadan siyasi bağımsızlığın korunamayacağını ortaya koyan zamansız bir tarih dersidir.",
    ],
    comments: [
      {
        id: "c-1",
        author_name: "Ahmet Yılmaz",
        author_email: "a@demo.com",
        content:
          "Özellikle Vilhelm Thomsen'in 1893'te 'Tengri' ve 'Türk' kelimelerinden yola çıkarak alfabeyi çözmesi dil tarihi açısından muazzam bir dönüm noktasıdır.",
        created_at: "14 Aralık 2026",
      },
      {
        id: "c-2",
        author_name: "Selin Demir",
        author_email: "selin@ornek.com",
        content:
          "Kutadgu Bilig'de Yusuf Has Hacib'in adalet vurgusu da Orhun'daki bu töre anlayışının İslami dönemdeki doğrudan devamı niteliğinde.",
        created_at: "15 Aralık 2026",
      },
    ],
  },
  {
    id: "mete-han-onlu-sistem",
    title: "MÖ 209'dan Günümüze: Mete Han'ın Onlu Ordu Teşkilatı Savaş Tarihini Nasıl Değiştirdi?",
    author_name: "Ahmet Yılmaz",
    author_email: "a@demo.com",
    period_slug: "hunlar",
    period_label: "Hunlar",
    image_url: "/haritalar/Türk_Tarihi_M.Ö.2'nciYY2.jpg",
    created_at: "13 Aralık 2026",
    likes_count: 19,
    content: [
      "Asya Hun İmparatoru Mete Han'ın tahta çıktığı MÖ 209 yılı, bugün Türk Kara Kuvvetleri'nin kuruluş yılı olarak kabul edilmektedir. Bunun temel sebebi kabile sadakatine dayalı dağınık boy kuvvetlerini on, yüz, bin ve on bin (tümen) birimlerine ayırarak emir-komuta zincirini kurumsallaştırmasıdır.",
      "Islıklı ok (çavuş oku) ile sağlanan eş zamanlı hedef disiplini ve sahte geri çekilmeye dayalı hilal (Turan) taktiği, MÖ 200 Pingçeng Kuşatması'nda kendisinden sayıca çok üstün Han ordusunu çember içine almasını sağlamıştır.",
    ],
    comments: [
      {
        id: "c-3",
        author_name: "Bilge Kaya",
        author_email: "b@demo.com",
        content:
          "Bu sistemin Göktürkler, Selçuklular, Timur ve Osmanlı üzerinden modern ordulara kadar kesintisiz ulaşması teşkilatçılık gücünün en somut kanıtı.",
        created_at: "13 Aralık 2026",
      },
    ],
  },
  {
    id: "anadolu-kervansaray-sigorta",
    title: "Anadolu Selçuklu Kervansarayları ve Dünyanın İlk Devlet Ticaret Sigortası",
    author_name: "Ahmet Yılmaz",
    author_email: "a@demo.com",
    period_slug: "anadolu-selcuklu",
    period_label: "Anadolu Selçuklu",
    image_url: "/anadolu_selcuklu.png",
    created_at: "12 Aralık 2026",
    likes_count: 31,
    content: [
      "13. yüzyılda I. Gıyaseddin Keyhüsrev, I. İzzeddin Keykavus ve I. Alaeddin Keykubat dönemlerinde Antalya, Alanya ve Sinop limanlarını iç kervan yollarına bağlayan Sultanhanı, Ağzıkara Han ve Karatay Han gibi anıtsal kervansaraylar inşa edildi.",
      "Deve yürüyüşüyle yaklaşık 35–40 kilometrelik (bir günlük) menziller halinde dizilen bu yapılarda yerli ve yabancı tüccarlar din, dil ayrımı olmaksızın üç gün ücretsiz konaklar, hayvanları nalbant ve veterinerlerce bakıma alınırdı.",
      "Daha da çarpıcı olanı, Selçuklu hazinesinin eşkıya veya deniz korsanı saldırısına uğrayan tüccarların zararını devlet hazinesinden tazmin ederek tarihte bilinen ilk devlet destekli ticaret sigortasını uygulamasıdır.",
    ],
    comments: [
      {
        id: "c-4",
        author_name: "Murat Arslan",
        author_email: "murat@ornek.com",
        content:
          "Aksaray-Konya yolundaki Sultanhanı'nın taç kapısındaki taş işçiliği gerçekten bir kale ile sarayın birleşimi gibidir.",
        created_at: "13 Aralık 2026",
      },
    ],
  },
  {
    id: "bozkirdan-cumhuriyete-dil-surekliligi",
    title: "Orhun'dan Karamanoğlu Fermanı'na ve Harf İnkılabı'na: Türkçenin 1300 Yıllık Yazı Yolculuğu",
    author_name: "Bilge Kaya",
    author_email: "b@demo.com",
    period_slug: null,
    period_label: "Genel / Serbest",
    image_url: null,
    created_at: "11 Aralık 2026",
    likes_count: 27,
    content: [
      "Türk tarihini dönemler üstü bir gözle okuduğumuzda en güçlü süreklilik unsurunun dil olduğunu görüyoruz: 8. yüzyılda Orhun Vadisi'nde taşlara kazınan 'su, at, yol, gök, yer, gün' kelimeleri bugün hâlâ günlük Türkçemizde aynı anlamla yaşıyor.",
      "11. yüzyılda Kaşgarlı Mahmud'un Bağdat'ta Divanü Lügati't-Türk'ü yazarak Türk lehçelerinin haritasını çıkarması, 1277'de Karamanoğlu Mehmed Bey'in Konya'da Türkçeyi divan dili ilan etmesi, 15. yüzyılda Herat'ta Ali Şir Nevai'nin Muhakemetü'l-Lügateyn savunusu ve 1928–1932 Cumhuriyet dil hamlesi aynı zincirin birbirini tamamlayan halkalarıdır.",
    ],
    comments: [],
  },
  {
    id: "hazar-barisi-ve-hosgoru",
    title: "820 Yılında İdil Boylarında 'Hazar Barışı' (Pax Khazarica) ve Yedi Yargıçlı Mahkeme",
    author_name: "Emre Çelik",
    author_email: "emre@ornek.com",
    period_slug: "bozkir-boylari",
    period_label: "Bozkır Boyları",
    image_url: "/haritalar/Hazar_Hanlığı_820.jpg",
    created_at: "10 Aralık 2026",
    likes_count: 16,
    content: [
      "Karadeniz kuzeyi ve Kuzey Kafkasya'da üç asır hüküm süren Hazar Kağanlığı, Orta Çağ dünyasında eşine zor rastlanır bir çoğulcu hukuk düzeni kurmuştu.",
      "İslam coğrafyacısı Mesudî'nin aktardığına göre başkent İtil'de iki Müslüman, iki Hristiyan, iki Musevi ve bir Gök Tanrı/Şaman inancına mensup toplam yedi yüksek yargıç aynı divanda görev yapıyor; her topluluk kendi hukukuna göre yargılanabiliyordu.",
    ],
    comments: [
      {
        id: "c-5",
        author_name: "Ahmet Yılmaz",
        author_email: "a@demo.com",
        content:
          "İdil ve Kürk Yolu ticaretinin İskandinavya'dan Bağdat'a kadar güvenle akabilmesinin sırrı tam olarak bu hukuki güvenceydi.",
        created_at: "11 Aralık 2026",
      },
    ],
  },
  {
    id: "semerkant-rasathanesi-ulug-bey",
    title: "Tahttaki Gökbilimci Uluğ Bey ve Semerkant'tan İstanbul'a Uzanan Bilim Köprüsü",
    author_name: "Zeynep Karaca",
    author_email: "zeynep@ornek.com",
    period_slug: "dogu-imparatorluklari",
    period_label: "Doğu İmparatorlukları",
    image_url: "/Buyuk-Timur-Imparatorlugu-Bayrak.jpg",
    created_at: "9 Aralık 2026",
    likes_count: 22,
    content: [
      "Timur'un torunu Uluğ Bey, Semerkant'ta yalnızca bir hükümdar olarak değil, bizzat ders veren bir matematikçi ve astronom olarak 1420'lerde dev sekstantlı Semerkant Rasathanesi'ni kurdu.",
      "Burada hazırlanan 'Zic-i Uluğ Bey' yıldız kataloğu 17. yüzyılda Oxford ve Paris'te Latinceye çevrilerek Avrupa astronomisine kaynaklık etti. Uluğ Bey'in yetiştirdiği büyük âlim Ali Kuşçu'nun Fatih Sultan Mehmed'in davetiyle İstanbul Ayasofya Medresesi'ne başmüderris olması ise Türkistan bilimini doğrudan Osmanlı'ya taşıdı.",
    ],
    comments: [],
  },
  {
    id: "mimar-sinan-ve-klasik-osmanli",
    title: "16. Yüzyıl Osmanlı Şehir Planlamasında Külliye Sistemi ve Mimar Sinan'ın Akustik Dehası",
    author_name: "Ahmet Yılmaz",
    author_email: "a@demo.com",
    period_slug: "osmanli",
    period_label: "Osmanlı",
    image_url: "/haritalar/Türk_Tarihi_1600.jpg",
    created_at: "8 Aralık 2026",
    likes_count: 29,
    content: [
      "Osmanlı klasik çağında şehirler yalnızca tekil binalarla değil; merkezinde cami, çevresinde medrese, darüşşifa, imaret (aşevi), kütüphane, hamam ve arastanın yer aldığı vakıf külliyeleri etrafında büyüdü.",
      "50 yıl Hassa Başmimarı olarak görev yapan Mimar Sinan, Süleymaniye Camii'nde kubbe ağırlığını fil ayaklarına dengeli dağıtırken ses yankısını mükemmel kılmak için kubbe eteklerine içi boş küpler yerleştirmiş ve kandil isini toplayıp mürekkep yapan bir hava akımı odası (is odası) tasarlamıştır.",
    ],
    comments: [
      {
        id: "c-6",
        author_name: "Bilge Kaya",
        author_email: "b@demo.com",
        content:
          "İs odasından elde edilen kurum mürekkebiyle yazılan el yazmalarının böceklenmeye karşı asırlarca dayanması geri dönüşüm mühendisliğinin zirvesi!",
        created_at: "9 Aralık 2026",
      },
    ],
  },
  {
    id: "sakarya-ve-lozan-diplomasisi",
    title: "Sakarya'dan Lozan'a: Savaş Meydanındaki Zaferin Masada Tam Bağımsızlığa Dönüşümü",
    author_name: "Bilge Kaya",
    author_email: "b@demo.com",
    period_slug: "turkiye-cumhuriyeti",
    period_label: "Türkiye Cumhuriyeti",
    image_url: "/ataturk.jpg",
    created_at: "7 Aralık 2026",
    likes_count: 38,
    content: [
      "Mustafa Kemal Paşa'nın Sakarya Meydan Muharebesi'nde uyguladığı 'Hattı müdafaa yoktur, sathı müdafaa vardır; o satıh bütün vatandır' stratejisi 1683 Viyana'dan beri süren geri çekilmeyi durdurmuş, 26–30 Ağustos 1922 Büyük Taarruz ise askeri sonucu kesinleştirmiştir.",
      "Ancak Milli Mücadele'yi kalıcı kılan ikinci aşama, 24 Temmuz 1923 Lozan Barış Antlaşması'nda kapitülasyonların ve Düyun-ı Umumiye mali denetiminin tavizsiz biçimde kaldırılmasıdır; böylece genç Türkiye Cumhuriyeti siyasi olduğu kadar iktisadi bağımsızlığını da kazanmıştır.",
    ],
    comments: [],
  },
];

export function searchSampleForumPosts(rawQuery: string): SampleForumPost[] {
  const q = rawQuery.trim().toLocaleLowerCase("tr-TR");
  if (!q) return [];
  return SAMPLE_FORUM_POSTS.filter(
    (post) =>
      post.title.toLocaleLowerCase("tr-TR").includes(q) ||
      post.period_label.toLocaleLowerCase("tr-TR").includes(q) ||
      post.author_name.toLocaleLowerCase("tr-TR").includes(q) ||
      post.content.some((p) => p.toLocaleLowerCase("tr-TR").includes(q))
  );
}
