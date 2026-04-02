const ARTICLES = [
  {
    id: 1,
    category: "DENEME",
    title: "Teselli, En Zarif Yalan",
    summary: "Anlam arayışımız değil, anlamsızlıktan kaçma alışkanlığımız bizi mahvediyor.",
    content: `<p>Teselli ederek yaşıyoruz. Acı geldiğinde, hemen onu örtecek bir anlam arıyoruz. "Bir gün geçer." "Bir nedeni vardır." "Daha iyisi gelecek." Bu cümleler duvarları değil, perde kuran kelimelerdir.</p>
    <p>Schopenhauer'ın dediği gibi, hayat özünde acıdır; zevk ise yalnızca ağrının geçici yokluğudur. Bu gerçekle yüzleşmek, tesellinin tam karşısında durmaktır. Ama modern insan buna tahammül edemiyor. Anlamsızlık karşısında hemen bir anlam üretmek zorunda hissediyor kendini.</p>
    <p>Camus'nun Sisifos'u teselli bulmuyor. Kayayı her tekrar yukarı taşırken umursuz bir netlikle hareket ediyor. Kader onu ezmez çünkü o kaderine gözleri açık bakıyor. Teselli, gözleri kapamaktır. Netlik ise gözleri açık tutmaktır — acı verse de.</p>
    <p>Bu yazı bir çözüm sunmuyor. Sunabilmek yalanı sürdürmek olur. Soruyu sormak yeterlidir: Teselli mi istiyoruz, gerçek mi?</p>`
  },
  {
    id: 2,
    category: "ANALİZ",
    title: "Yorgunluk Toplumunun Performansçısı",
    summary: "Byung-Chul Han'ın öngördüğü yorgunluk, artık kimlik haline geldi.",
    content: `<p>Byung-Chul Han 2010'da yazdı: "Bugünün başarı toplumu, baskı toplumuna dönüşmektedir." O gün çok erken görünüyordu. Bugün bir gecikmeli kehanet gibi yaşıyoruz.</p>
    <p>Yorgunluğu performans olarak sunmaya başladık. "Çok çalıştım", "uyumadım", "burnout oldum" — bunlar artık şikâyet değil, statü ifadesi. Yıpranmak, önemsenmenin kanıtı sayılıyor. Ve bu tam da Han'ın uyardığı şey: baskıyı içselleştirmek.</p>
    <p>Özgürlük vaadi aslında baskıyı özelleştirmektir. Artık bir patron sizi sömürmüyor; kendiniz kendinizi sömürüyorsunuz. Ve kendinize bunu yaptığınız için, sömürülmüş hissetmiyorsunuz — yalnızca yorgun.</p>
    <p>Yorgunluk toplumunun en tehlikeli yanı budur: sınır koymayı başarısızlık saymak. Dinlenmek üretkenliğin önkoşulu olarak değil, zayıflık olarak görülüyor. Sormamız gereken soru şu: Kim için bu kadar yoruluyoruz?</p>`
  },
  {
    id: 3,
    category: "ELEŞTİRİ",
    title: "Dijital Teşhirciliğin Gönüllü Kurbanları",
    summary: "Kendini ifşa eden bir çağda mahremiyet, isyan biçimine dönüşmüştür.",
    content: `<p>Şeffaflık toplumunda her şey görünür olmak zorunda. Duyguları, ilişkileri, başarıları, hatta başarısızlıkları paylaşmak bir tür etik yükümlülük gibi sunuluyor. Saklamak şüphelilik, paylaşmak özgünlük sayılıyor.</p>
    <p>Ama mahremiyet, saklanmak değildir. Mahremiyet, seçmektir. Kime ne kadar göstereceğinizi belirleme özgürlüğüdür. Dijital teşhircilik bu özgürlüğü alıp yerine bir illüzyon koyuyor: "Daha fazla paylaşırsan daha çok sevilirsin."</p>
    <p>Han buna "şeffaflık zorbalığı" diyor. Güzelliğin şeffaflıkta değil, gizde olduğunu hatırlatıyor. Gösterilmeyenin yarattığı mesafe, gerçek bir ilişkinin önkoşuludur. Her şeyi gösteren hiçbir şey sunmuyor.</p>
    <p>Sosyal medya arşivi bir bellek değil, bir mahkeme kaydıdır. Her gönderi, ilerideki bir yargılamanın delili. Bu çağda gerçekten özgür olan kişi, paylaşmayı reddeden kişidir.</p>`
  },
  {
    id: 4,
    category: "BLOG",
    title: "Nietzsche'yi Yanlış Anlıyoruz",
    summary: "Güç istenci, saldırganlık değil; kendinin efendisi olmaktır.",
    content: `<p>Nietzsche, popüler kültürde yanlış anlaşılan filozofların başında geliyor. "Güç istenci" kavramı, bencilliğin felsefi meşruiyeti olarak okunuyor. Üstinsan, başkalarına hükmeden biri olarak hayal ediliyor. Her ikisi de ciddi yanlış okumalar.</p>
    <p>Güç istenci, başkalarını ezmek değil; kendinizi aşmaktır. Nietzsche için hayat durağan değildir — ya büyürsünüz ya çürürsünüz. Ve bu büyüme, dışarıya değil içeriye yönelik bir harekettir.</p>
    <p>Üstinsan ise bir ırk değil, bir olasılıktır. İnsan, köprüdür diyor Nietzsche: hedef değil geçiş. Bugünkü değerleri aşmak, kendinizi sürekli sorgulamak, rahatı değil doğruyu seçmek — bunlar üstinsanca tutumlar.</p>
    <p>Ve şunu da eklemek gerekir: Nietzsche güçsüzleri küçümsemiyordu. Asıl eleştirisi, güçsüzlüğü erdem olarak sunan ahlak anlayışınaydı. Fark büyük.</p>`
  },
  {
    id: 5,
    category: "İNCELEME",
    title: "Kafka'nın Mahkûmiyeti: Modern Bürokrasinin Anatomisi",
    summary: "Dava, bir roman değil; modern devlet-birey ilişkisinin en doğru şeması.",
    content: `<p>Josef K. suçsuz olup olmadığını bile bilmiyor. Davası var, ama suçlaması yok. Mahkeme var, ama nerede olduğu belirsiz. Yargıç var, ama yüzünü görmüyor. Kafka 1914'te yazdı; bugün haber bülteni gibi okunuyor.</p>
    <p>Modern bürokrasi, Kafka'nın anlattığı sistemin gelişmiş bir versiyonu. Hata kimin olduğunu kimse bilmiyor. Sorumluluk, alt birimlerden üst birimlere aktarılıyor. İnsan bu yapının içinde küçülüyor, şeffaflaşıyor, yok oluyor.</p>
    <p>Dava'nın en çarpıcı anı, romanın sonunda K.'nın infazına direnip direnmemesi meselesidir. Direnmiyor. Çünkü sistem onu uzun zamandır içselleştirmiştir. Suçsuz olmak yetmiyor — suçsuz olduğuna inanacak enerjin de gerekiyor.</p>
    <p>Kafka sizi kurtarmıyor. Ama en azından sistemi görmenizi sağlıyor. Görülmek, sistemin içindeyken mümkün olan en büyük direniştir.</p>`
  },
  {
    id: 6,
    category: "DENEME",
    title: "Yalnızlık ile Yapayalnızlık Arasında",
    summary: "Arendt'in ayrımı bugün her zamankinden daha keskin.",
    content: `<p>Hannah Arendt iki kavramı birbirinden ayırıyordu: solitude (yalnızlık) ve loneliness (yapayalnızlık). Yalnızlık, kendinizle birlikte olduğunuz andır — düşünen, sorgulayan, yazan biri olarak. Yapayalnızlık ise kendinizi bile bulamadığınız boşluktur.</p>
    <p>Totaliter rejimler, insanları yapayalnız bırakmak zorundaydı. Çünkü gerçekten yalnız olan biri — yani kendinizle baş başa kalan biri — düşünür. Ve düşünen biri sorgulamaya başlar. Sistem bunu kaldıramaz.</p>
    <p>Bugün teknoloji, bizi kalabalıkta yapayalnız bırakıyor. Sürekli bağlantılıyız ama gerçekten temas etmiyoruz. Bildirim geliyor, dikkat dağılıyor, düşünce yarım kalıyor. Arendt'in korktuğu yapayalnızlık, artık kendi isteğimizle satın aldığımız bir ürün.</p>
    <p>Yalnız kalmayı öğrenmek, belki de bu çağın en devrimci edimi.</p>`
  },
  {
    id: 7,
    category: "ANALİZ",
    title: "Absürdü Kucaklamak: Camus'dan Bir Yaşam Dersi",
    summary: "Anlamsızlıkla barışmak, pes etmek değil; gerçekle yüzleşmektir.",
    content: `<p>Camus şöyle bir soru sorar: Eğer hayat anlamsızsa, neden intihar etmiyoruz? Bu soru rahatsız eder çünkü doğrudan. Ama Camus'nun cevabı da o kadar doğrudan: Çünkü anlamsızlık, tek seçeneğimiz değil.</p>
    <p>Absürd, gerçeğin insan deneyimiyle çarpışmasıdır. İnsan anlam ister, evren vermez. Bu çarpışma, kaçınılmaz. Ama Camus için bu çarpışmanın üç yanıtı var: intihar, inanç sıçraması, ya da isyan.</p>
    <p>İsyan, kaderinizi bilip yine de yaşamayı seçmektir. Sisifos'u hatırlayın: Kayayı taşıyacağını biliyor. Yine de taşıyor. Ve bu bilinçli taşıma eylemi — bu absürd ısrar — onu özgür kılıyor.</p>
    <p>Bu iyimserlik değil. Bu, gözleri açık bir cesaret. Ve belki de en insanca tavır budur.</p>`
  },
  {
    id: 8,
    category: "ELEŞTİRİ",
    title: "Motivasyon Kültürünün Sessiz Zararı",
    summary: "Sürekli ilerleme söylemi, duraksayanı suçlu hissettiriyor.",
    content: `<p>"En iyi versiyonun ol." "Her gün biraz daha ilerle." "Başarı bir seçimdir." Bu cümleler masum görünüyor. Ama içinde bir suçlama var: Eğer iyi hissetmiyorsan, bu senin yeterince çabalamamandan kaynaklanıyor.</p>
    <p>Motivasyon kültürü, yapısal sorunları bireysel başarısızlığa dönüştürüyor. İşsizlik? Yeterince girişimci değilsin. Mutsuzluk? Yeterince şükretmiyorsun. Yalnızlık? Yeterince sosyal değilsin. Her şey sende.</p>
    <p>Bu söylem, sistemi görünmez kılıyor. Schopenhauer'ın çok önce söylediği şey hâlâ geçerli: Acının büyük kısmı yapısal ve kaçınılmazdır. Ama motivasyon kültürü bunu kabul etmez çünkü o zaman ürün satamaz.</p>
    <p>Duraksayan, sorgulayan, "neden" diye soran kişi — bu kültürde arızalı sayılıyor. Oysaki bu tam olarak sağlıklı tepkinin kendisidir.</p>`
  },
  {
    id: 9,
    category: "BLOG",
    title: "Ölümlülüğü Düşünmek: Memento Mori'nin Güncelliği",
    summary: "Ölümü unutmak yaşamayı değil, uyumayı sağlıyor.",
    content: `<p>Romalılar zafer alaylarında bir köle bulundururlardı generalin yanında. Bu kölenin tek görevi şunu tekrarlamaktı: "Memento mori." Ölümlü olduğunu unut. Yani: Ölümlü olduğunu hatırla.</p>
    <p>Stoacılar ölümü düşünmekten kaçmıyordu. Marcus Aurelius her sabah ölümlülüğünü hatırlayarak güne başlıyordu. Bu, depresyon değil; netlik arayışıydı. Ölümü aklında tutan biri, önemsiz şeyler için zaman harcamıyordu.</p>
    <p>Bugün tam tersi geçerli. Ölüm, konuşulmayan bir tabu. Sosyal medya ölümsüzlük yanılsaması satıyor. Her şey "kalıcı", her an "anı". Ama bu kaçış, yaşamayı zenginleştirmiyor — sadece erteliyoruz.</p>
    <p>Memento mori bir karamsar formül değil. Şu anda var olmanın, bu anda seçim yapmanın aciliyetini hatırlatan bir uyarıdır. Ölümünü düşün — ve sonra iyi yaşa.</p>`
  },
  {
    id: 10,
    category: "İNCELEME",
    title: "Dostoyevski'nin Yeraltı Adamı Neden Hâlâ Bizi Anlatıyor",
    summary: "Kendi zararına davranan insan, özgürlüğünü ispat etme çabasındadır.",
    content: `<p>"Yeraltından Notlar"ın anlatıcısı akıllıdır. Kendi zararına davranacağını bile bile davranıyor. Ve bunu neden yapıyor? Çünkü akılcı hesapların dışında da davranabileceğini ispat etmek istiyor. Çünkü özgürlüğü budur onun için.</p>
    <p>Dostoyevski, Aydınlanma'nın rasyonalist iyimserliğine itiraz ediyor. "İnsan akılcı olsaydı, doğal olarak iyiyi seçerdi" diyenlere yanıtı şu: Hayır. İnsan, hesabı bozmak için de kötüyü seçer. Çünkü hesap dışında olmak istiyordur.</p>
    <p>Yeraltı Adamı sempatik değil. Ama tanıdık. Kendi sabotajcısına tanık olmak, insanın en derin deneyimlerinden biri. Sormayı bırakmıyoruz: Neden kendime zarar veriyorum?</p>
    <p>Dostoyevski cevap vermiyor. Soruyu olabildiğince keskin kılıyor. Bu, en dürüst yazarlık biçimidir.</p>`
  },
  {
    id: 11,
    category: "DENEME",
    title: "Dikkat, Sevginin Asıl Biçimi",
    summary: "Simone Weil'in en az tanınan ama en keskin fikri: gerçek sevgi, var olmayı duraklatmaktır.",
    content: `<p>Simone Weil şunu söylüyor: Gerçek sevgi, karşındakine "Ne acı çekiyorsun?" diye sormak değil; "Ne istiyorsun?" diye sormaktır. Fark küçük görünüyor; aslında uçurum.</p>
    <p>"Ne acı çekiyorsun?" beni merkeze alıyor. Acını benim perspektifimden değerlendiriyorum. "Ne istiyorsun?" seni merkeze alıyor. Senin gerçekliğine tamamen açılıyorum.</p>
    <p>Weil buna "dikkat" (attention) diyor. Ve bu dikkat, en saf sevgi biçimi. Seni gerçekten görmek, benim beklentilerimi, yorumlarımı, çözümlerimi askıya almayı gerektiriyor. Bu, var olmayı geçici olarak duraklatmaktır.</p>
    <p>Bugün dikkat en kıt kaynak. Sürekli dağılan, bölünen, yarım kalan dikkat. Belki sevgi krizini buradan okumak gerekiyor: dikkat krizi.</p>`
  },
  {
    id: 12,
    category: "ANALİZ",
    title: "Kötülüğün Sıradanlığı: Eichmann'dan Günümüze",
    summary: "Arendt'in tezi rahatsız ediyor çünkü kötülüğü sıradan yapıyor — ve bu çok daha tehlikeli.",
    content: `<p>Hannah Arendt, Eichmann'ın yargılamasını izledi ve beklediği canavarı göremedi. Karşısında sıradan bir bürokrat vardı. Düşünmüyordu. Emirleri uyguluyordu. Sisteme uyuyordu. Ve bu tam da Arendt'i korkutan şeydi.</p>
    <p>Kötülük, alışılmış tasvirde dehşet verici bir şeydir. Karanlık, kasıtlı, açıkça seçilmiş. Ama Eichmann'ın kötülüğü bunlardan hiçbiriydi. Sıradandı. İçi boş bir itaatin ürünüydü.</p>
    <p>"Düşüncesizlik" — Arendt'in kullandığı terim. Düşünmemek, kötülüğün önü açık kapısıdır. Çünkü düşünen biri sonuçları görür, sorumluluk hisseder, hayır der. Düşünmeyen biri sadece rolünü oynar.</p>
    <p>Bugün bu tezi kurumlar içinde okumak gerekiyor. Kaç kişi "bu benim işim değil", "kural böyle", "üstlerim karar verdi" diyerek zarar üretiyor? Eichmann mahkemeye taşınmıyor çünkü o artık sıradan memur.</p>`
  }
];
