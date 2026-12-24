---
layout: default
date: 2026-12-14
title: "AI Kodlama Ajanlarıyla Bağlamı Kaybetmeden Geliştirme (LAD)"
description: "AI kodlama ajanınız kuralları unutuyor, eski kodu çoğaltıyor, geçmeyen teste geçti mi diyor? Bağlamı kaybetmeyen ajan tabanlı yazılım geliştirme metodolojisi."
image:
  path: /assets/share-card-tr-v3.png
  width: 1200
  height: 630
  alt: "Lossless Agentic Development (LAD): Ajan yazar, insan karar verir, hiçbir şey kaybolmaz."
faq:
  - q: "AI kodlama ajanım her yeni oturumda proje kurallarımı ve dün verdiğim kararı unutuyor. Ne yapmalıyım?"
    a: "Kuralları ve kararları ajanın her oturumda okuduğu, sürümlenen ve ekibin paylaştığı bir bilgi tabanına yazın. Kural, referans, taslak ve kararı ayrı tutun. Ayrıntısı Kısım 1'de."
  - q: "CLAUDE.md ya da AGENTS.md dosyam çok büyüdü ve ajan kuralları atlıyor. Nasıl düzeltirim?"
    a: "Kök talimat dosyasında yalnızca her oturumda gereken birkaç kuralı ve hangi iş için hangi dosyanın açılacağını söyleyen bir tabloyu bırakın. Uzun dokümanların başına özet koyun. Ayrıntısı Kısım 1'de."
  - q: "Ajan kod tabanındaki eski ya da yarım kalmış kodu örnek alıp çoğaltıyor. Bunu nasıl önlerim?"
    a: "Mevcut kodu referans sayın, sorgusuz doğru saymayın. Ajan var olan yapıyı önce raporlasın, devam, refactor ya da silme kararını geliştirici versin. Yama ile tasarımı ayırın. Ayrıntısı Kısım 2'de."
  - q: "Ajan bir yeri düzeltirken başka bir yeri bozuyor. Ne yapmalıyım?"
    a: "Ajan değiştireceği kodu önce baştan sona okusun, sonra etki analizi yapsın, davranış değişiyorsa önce testi yazsın. Ayrıntısı Kısım 2'de."
  - q: "Aynı hatayı tekrar tekrar düzeltiyoruz. Bunu nasıl durdururuz?"
    a: "Belirtiyi değil kök nedeni düzeltin. Aynı yama üçüncü kez geliyorsa bunu tasarım bulgusu sayın ve kalıcı çözümü bir guard test ile koruyun. Ayrıntısı Kısım 2'de."
  - q: "Ajan isteneni yapıyor ama istediğim aslında o değildi. Bunu nasıl yakalarım?"
    a: "Kod yazılmadan önce tasarım teyidi yapın. Ajan seçenekleri sunar, geliştirici seçer, seçilen tasarım yazılı kalır. Ayrıntısı Kısım 3'te."
  - q: "Ajan bitti ya da testler geçiyor diyor ama emin olamıyorum. Nasıl güvenebilirim?"
    a: "Beyanı kanıt saymayın. Kapanışta build ve test sonucu komut çıktısıyla gösterilsin, testler bağımsız koşulsun, her iddia kanıt seviyesiyle yazılsın. Ayrıntısı Kısım 3 ve Kısım 4'te."
  - q: "Her adıma insan onayı koyunca yavaşlıyoruz, koymayınca hata kaçıyor. Dengeyi nasıl kurarız?"
    a: "Az sayıda kapı koyun ve her kapının muafiyetini baştan yazın. Güvenliğe dokunan işte muafiyet olmasın. Ayrıntısı Kısım 3'teki kapı haritasında."
  - q: "AI code review çok yanlış alarm üretiyor ve bulgularına güvenemiyorum. Ne yapmalıyım?"
    a: "Review'u, her biri tek bir konuya odaklanan review ajanlarına (lenslere) bölün ve bulguları, gerekçeyi görmeyen ayrı bir ajana puanlatın. Yanlış pozitifler böyle ayıklanır. Ayrıntısı Kısım 4'te."
  - q: "Ekipte herkesin AI ajanı farklı davranıyor. Nasıl tutarlı hâle getiririz?"
    a: "Kuralları ortak bir bilgi tabanında tutun ve ajan ayarlarını (plugin, izin, skill eşlemesi) ekibe dağıtın. Ayrıntısı Kısım 5'te."
  - q: "AI kodlama ajanı olmayan bir fonksiyonu, testi ya da kaynağı varmış gibi yazıyor (halüsinasyon). Bununla nasıl başa çıkarım?"
    a: "Hiçbir süreç halüsinasyonu tamamen ortadan kaldıramaz. Nedenlerini azaltın: ajan tahmin etmek yerine kodu okusun. Kalanını yakalayın: her iddia kanıt seviyesiyle yazılsın, bulguları gerekçeyi görmeyen ayrı bir ajan puanlasın, araştırma çıktısı kaynağından doğrulansın. Ayrıntısı Kısım 2 ve Kısım 4'te."
  - q: "Yeni ya da mevcut (legacy, brownfield) bir projede AI kodlama ajanlarıyla çalışmak için baştan sona bir yöntem var mı?"
    a: "Bu yazı öyle bir yöntem anlatıyor: bilgi tabanı, insan kararı kapıları (human-in-the-loop), katmanlı review ve kanıt. Nereden başlanacağı adım adım Kısım 6'da."
lang: tr
locale: tr_TR
seo:
  type: Article
permalink: /tr/
---

# Lossless Agentic Development (LAD): AI Kodlama Ajanlarıyla İlk Günden Yüzüncü Güne, Bağlamı Kaybetmeden ve Var Olan Kodu Bozmadan Geliştirme

Cihan Sarıkuş · [English](../)

AI kodlama ajanlarıyla (Claude Code, Cursor ve benzerleri) yeni başlayan ya da mevcut (legacy, brownfield) bir kod tabanını, bağlamı kaybetmeden ve var olan kodu bozmadan geliştirmek için bir yaklaşım.

**Ajan yazar, insan karar verir, hiçbir şey kaybolmaz.**

## Bu Yazı Nereden Çıktı?

Yapay zekâ ajanları yazılım projelerinin ilk gününü kolaylaştırdı. Boş bir repoda çalışan bir uygulamayı ayağa kaldırmak artık hızlı. Asıl zorluk ise o ilk günün ardından başlıyor.

Bunu kendi kod incelemesi (review) süreçlerimizde gördük. Aynı uyarıyı kaçıncı kez yazdığımızı merak ettik ve kapanmış MR/PR'lardaki (merge request / pull request) yorumları geriye dönük taradık. Listenin en başında tek bir sorun duruyordu. Ajanlar kod tabanında gördükleri yarım kalmış yapıları örnek alıp yeni geliştirmelere taşıyordu. Biz de her yeni değişiklikte aynı uyarıyı baştan yazmak zorunda kalıyorduk.

Ajanlar kodu zaten yazabiliyordu. Eksik olan, dün aldığımız kararların bugünkü oturuma taşınmasıydı. Bu yazıda, karar ve bağlam kaybını önlemek için kurduğumuz mühendislik düzenini ve bu yapıyı kendi projelerinize nasıl uyarlayabileceğinizi anlatıyorum.

Küçük bir terminoloji notu. Buradaki **"lossless" (kayıpsız)** kavramı bir bağlam sıkıştırma (context compaction) tekniğini değil, oturumlar, kişiler ve zaman boyunca dört unsurun (bağlam, davranış, karar ve bulgu) yitirilmemesini ifade eder. Yöntemin Türkçe adı da bu anlamda Kayıpsız Ajanlı Geliştirme'dir. LAD kısaltması başka bir yazıda "LLM Assisted Development" anlamında da kullanılmıştır, bu yazının o kavramla bir ilgisi bulunmuyor.

**Kısaca**

- **Bağlam oturumlar, zaman ve kişiler arasında kopar.** İlk adım, kuralları ve kararları ajanın her oturumda erişebileceği tek bir merkezde, türlerine göre ayırarak kayda geçirmektir.
- **Boş bir repoda ilk sürümü çıkarmak kolay, mevcut sistemi bozmadan değiştirmek zordur.** Ajan mevcut kodu iyisiyle kötüsüyle referans alır. Bu nedenle etki analizi yapmak, geçici yama ile kalıcı tasarımı ayırmak ve kararları testlerle korumak gerekir.
- **Doğrulayan, üretenin gerekçesini görmemelidir (kör doğrulama).** Kararı insan verir. Doğrulamayı ise gerekçeyi görmeyen başka bir ajan ya da başka bir geliştirici üstlenir.
- **Kod incelemesi (review) tek bir adım değil, yedi katmandır.** Bu katmanlar kapanış kontrollerinden periyodik sistem denetimine kadar uzanır.
- **Anlatı kanıt değildir.** Kod yorumları, test adları, commit mesajları ve MR/PR açıklamaları tek başına kanıt sayılmaz. Her bulgu, nasıl doğrulandığını gösteren somut çıktıyla birlikte raporlanır.
- **Yapı hem bireysel hem de ekip çalışmasında aynıdır.** Bireysel çalışmada kararı bugün kayda geçirir, değişikliği daha sonra bu kayda göre denetlersiniz. Ekip çalışmasında ise denetimi bir başka geliştirici üstlenir.

## Hangi Sorunu Yaşıyorsanız Nereye Bakın

Bu yazıya bir sorunla geldiyseniz aşağıdaki tablo sizi ilgili kısma götürür.

| Yaşadığınız Sorun | Bu Yazının Önerdiği | Nerede? |
| --- | --- | --- |
| Ajan her yeni oturumda proje kurallarımı ve dün verdiğim kararı unutuyor (oturumlar arasında kalıcı hafıza yok). | Kuralları ve kararları ajanın her oturumda okuduğu bir bilgi tabanına yazmak | [Kısım 1](#part-1) |
| CLAUDE.md ya da AGENTS.md dosyam çok büyüdü, ajan kuralları atlıyor. | Özeti öne almak, kök dosyada yalnızca işaretçi bırakmak | [Kısım 1, önce özet](#summary-first) |
| Ajan eski ya da yarım kalmış kodu örnek alıp çoğaltıyor. | Mevcut kodu sorgulatmak, yama ile tasarımı ayırmak | [Kısım 2, madde 3](#existing-code) |
| Ajan bir yeri düzeltirken başka bir yeri bozuyor (regresyon). | Önce okumak, etki analizi yapmak, önce testi yazmak | [Kısım 2, etki analizi](#impact-analysis) |
| Aynı hatayı tekrar tekrar düzeltiyoruz. | Kök nedeni bulmak, kalıcı çözümü guard test ile korumak | [Kısım 2, madde 5](#recurring) |
| Ajan olmayan bir fonksiyonu, testi ya da kaynağı varmış gibi yazıyor (halüsinasyon). | Okumadan dokunmamak, her iddiayı kanıtıyla yazmak, bağımsız doğrulama | [Kısım 2](#read-first) ve [Kısım 4](#part-4) |
| Ajan isteneni yapıyor ama istediğim aslında o değildi (yanlış gereksinim). | Kod öncesi tasarım teyidi | [Kısım 3, tasarım teyidi](#design-confirmation) |
| Ajan "bitti", "testler geçiyor" diyor ama emin olamıyorum. | Kapanış kontrolü ve kanıt seviyesi | [Kısım 3](#flow) ve [Kısım 4](#evidence-level) |
| Her adıma insan onayı koyunca yavaşlıyoruz, koymayınca hata kaçıyor (human-in-the-loop). | Kapı haritası ve muafiyetler | [Kısım 3, kapı haritası](#gate-map) |
| AI review çok yanlış alarm (yanlış pozitif) üretiyor, bulgularına güvenemiyorum. | Her biri tek bir konuya odaklanan review ajanları (lensler) ve bağımsız puanlama | [Kısım 4, bağımsız puanlama](#independent-scoring) |
| Ekipte herkesin ajanı farklı davranıyor. | Ortak bilgi tabanı ve dağıtılan ajan ayarları | [Kısım 5](#agent-settings) |
| Yeni ya da mevcut (legacy, brownfield) bir projede ajanlarla çalışmak için baştan sona bir yöntem arıyoruz. | Adım adım geçiş | [Kısım 6](#part-6) |

## İki Temel Problem: Kopan Bağlam ve Yüzüncü Gün

Bir ürün geliştiriyoruz. Gereksinim analizi, sistem tasarımı, test, kod incelemesi ve karar kaydı gibi mühendislik pratiklerimiz yapay zekâdan önce de vardı. Yapay zekâyı bu alışkanlıkların yerine koymadık, onların içine yerleştirdik. Bugün kodun büyük bölümünü ajanlar yazıyor. Neyin yazılacağına, nasıl doğrulanacağına ve neyin kabul edileceğine ise insan karar veriyor.

Bu süreçte iki problemle karşılaştık. İkisi de ajanın kod yazıp yazamamasıyla ilgili değildi.

![Bağlam oturumlar arasında kopar, yüzüncü günde var olan kod değişirken bozulur](../assets/diagrams/two-problems-tr.svg)

### Problem 1: Bağlam Kopuyor

Bir oturumda ajana katman sınırlarını, hata yönetimi yaklaşımınızı ve hangi kütüphaneyi neden seçtiğinizi anlattığınızda standartlarınıza uyan bir iş üretir. Ancak aktardığınız bu bağlam sonraki oturuma kendiliğinden taşınmaz. Yarın açtığınız oturum bugünkü kararı bilmez. Üç ay sonraki siz de o kararı neden aldığınızı hatırlamazsınız. Paralel çalışan oturumlar ve alt ajanlar da birbirinin bağlamını görmez. Dolayısıyla tek başınıza çalışırken bile aslında çok sayıda "ekip arkadaşıyla" çalışırsınız. Her yeni oturum, her geçen ay ve her paralel ajan bunlardan biridir.

Ekipte bu sorun katlanarak büyür. Dört geliştiricinin dört ajanı, dört farklı kural setiyle hareket eder. Her ajan kendi oturumunda tutarlı olsa da kod tabanı bir bütün olarak tutarsızlaşır. Bir modülde hata bir yöntemle yönetilirken bir diğerinde başka bir yöntem kullanılır. Bir geliştiricinin ajanı bir deseni silerken diğerinin ajanı aynı deseni yeni bir yere kopyalar.

Her iki durumda da sonuç değişmez. Sohbette, toplantıda ya da birinin aklında kalan her karar, bir sonraki oturum için hiç verilmemiş sayılır.

### Problem 2: İlk Gün Kolay, Yüzüncü Gün Zor

Boş bir repoda ajanla ürün geliştirmek hızlı ve keyiflidir, çünkü ortada henüz bozulacak bir sistem yoktur. Asıl zorluk yüzüncü günde başlar. Kod tabanı büyümüştür. Yarım kalmış yapılar, eski bir ihtiyaca göre yazılmış kodlar ve birbirine bağlı modüller birikmiştir. Artık eklenen her özellik ve yapılan her hata düzeltmesi (bugfix), mevcut bir yapının üzerine inşa edilir.

Ajanın bu noktadaki zaafı, mevcut kodu örnek almasıdır. İyi tasarlanmış bir mimari deseni de, yarım kalmış bir deneyi ya da geçici bir yamayı da aynı ağırlıkla referans alır ve teknik borcu tüm projeye yayar. Üstelik dokunduğu yerin dışındaki etkileri kendiliğinden analiz etmez. Ortaya çıkan tablo tanıdıktır. Elinizde ya tek başına çalışan ama sistemin başka bir noktasını bozan bir MR/PR ya da birbirinin üzerine eklenen geçici yamalar kalır.

> "Çalışıyor" ile "hiçbir şeyi bozmadı" farklı iddialardır. Ajan ilkini kolayca kanıtlar, ikincisi için yöntem gerekir.

> **Tek başına mı, ekip olarak mı?** Bu yazıda anlatılan yapı tektir. Tek başına çalışan bir geliştirici bu yapıyı bugün kurabilir. Proje bir ekibe dönüştüğünde aynı yapı değişmeden ölçeklenir. Tek başınıza çalışırken bu yapı size oturumlar ve aylar arasında bir hafıza sunar, ikinci bir gözün olmadığı yerde de bağımsız doğrulamayı sağlar. Bugün karar verirsiniz, yarınki oturum değişikliği o yazılı karara göre kontrol eder. Ekip çalışmasında ise aynı yapı kişiler arası ortak kuralları, paralel çalışmanın çakışmalarını, paylaşılan altyapının korunmasını ve karar sahipliğini yönetir. **Paylaşılan altyapı**, birden çok ürünün ortak kullandığı çekirdek altyapıdır (framework katmanı, ortak kütüphaneler, paylaşılan servis bileşenleri) ve Kısım 5'te anlatılır.

### Sahada Neyle Karşılaştık?

Girişte bahsettiğimiz review yorumu taramasına dönelim. Bulguları ciddiyet ve tekrar sıklığına göre sıraladığımızda zirveye oturan sorun, yarım kalmış veya kapsam dışı bir yapıyı referans alıp genişletmekti. Bu sorun, yukarıdaki iki problemin kesişimidir. Ortada yazılı bir kural olmadığı için ajan eski bir kalıntıyı desen sanıyor ve yüzüncü günün kodunu bozmadan değiştirmek yerine kalıntıyı çoğaltıyordu.

## LAD Nedir, Ne Değildir?

Bu iki probleme çözüm olarak kurduğumuz yaklaşıma Lossless Agentic Development, kısaca LAD adını verdim. Adındaki "kayıpsız" (lossless) kavramı bir garantiyi değil, bir tasarım hedefini ifade eder. Hedef, ajanların hızından yararlanırken hiçbir şeyin sessizce kaybolmamasıdır. Bu yazı, kaybı önleyen ve kaybolanı görünür kılan üç mekanizmayı anlatır. Bunlar bilgi tabanı (knowledge base), kanıt kuralları (Kısım 4) ve insan kararıdır (human-in-the-loop, Kısım 3). Kaybolmaması gereken dört şey ve her birinin nasıl korunduğu aşağıdaki tabloda.

| Korunan Unsur | Nasıl Korunuyor? | İlgili Kısım |
| --- | --- | --- |
| **Bağlam (context)** | Kurallar ve kararlar tek bir merkezde, türlerine göre ayrılmış olarak tutulur. | Kısım 1 |
| **Davranış (behaviour)** | Etki analizi, mevcut yapının sorgulanması, yama ile tasarımın ayrılması ve kararların testlerle korunması. | Kısım 2 |
| **Karar (decision)** | Kararı insan verir ve yazılı hale getirir. Kontrol kapıları riskin olduğu yerde durur. | Kısım 3 |
| **Bulgu (finding)** | Anlatı kanıt sayılmaz. Hiçbir bulgu kanıtsız ertelenmez ya da sessizce kapatılmaz. | Kısım 4 |

Kısım 1 ve 2 bu iki problemin cevabıdır. Kısım 1 bağlamın oturumlar arasında kopmasını, Kısım 2 var olan kodun değişirken bozulmasını önler. Kısım 3 ve 4 bu kuralların atlanmamasını sağlayan kapıları ve review'u anlatır. Kısım 5 aynı yapının bir ekipte nasıl çalıştığını, Kısım 6 da kendi projenizde nereden başlayacağınızı anlatır.

Kısımlara buradan geçebilirsiniz.

- [Kısım 1 · Bağlam Kaybolmaz](#part-1)
- [Kısım 2 · Davranış Kaybolmaz](#part-2)
- [Kısım 3 · Karar Kaybolmaz](#part-3)
- [Kısım 4 · Bulgu Kaybolmaz](#part-4)
- [Kısım 5 · Bireysel Çalışmadan Ekip Ölçeğine](#part-5)
- [Kısım 6 · Kendi Projenizde Adım Adım Uygulama Planı](#part-6)
- [Kaçınılacak Hatalar, Literatür ve Kazanımlar](#closing)

Bir işin baştan sona akışı ve insanın karar verdiği noktalar aşağıdaki şemada.

![Ajan üretir, insan görevi (task) onaylar, tasarımı seçer ve bulguya karar verir](../assets/diagrams/end-to-end-flow-tr.svg)

Bu akışa **iş döngüsü (work loop)** diyoruz. Ayrıntısı [Kısım 3'te](#flow).

> LAD bir standart değildir. Gerçek bir üründe, aylar boyunca birden çok geliştiriciyle uygulanmış ve adı konmuş bir yaklaşımdır.

**Bulunamayan bilgi fiilen kayıptır.** Bu nedenle "kayıpsızlık", her detayı rastgele arşivlemek değil, geri bulunabilir ve bağlama yüklenebilir biçimde yapılandırmak demektir. Yüzlerce dokümanı "önce özet" kuralıyla okunabilir tutuyor, her dosyanın başına türünü, durumunu, kaynağını ve tarihini yazıyor ve ajan çıktılarını kalıcı olarak kaydediyoruz.

### "Bitti" Ne Anlama Gelir?

Üzerine yeni geliştirmeler yapılacak bir iş, yalnızca sonucu üretildiğinde tamamlanmış sayılmaz. O sonuca götüren bağlam, alınan kararlar ve kanıtlar bir sonraki oturumun bulup kullanabileceği biçimde kayda geçirildiğinde "bitti" kabul edilir. Tek seferlik bir deneme bu tanımın dışındadır, çünkü orada bağlam saklamak israftır. İnsanlar için bu tanım bir idealdir, çünkü bağlamın bir kısmı zihinlerde yaşar. Ajanlar için ise bir zorunluluktur, çünkü oturum kapandığında geriye yazılı olandan başka hiçbir şey kalmaz.

<a id="part-1"></a>

## Kısım 1 · Bağlam Kaybolmaz: Kuralları ve Kararları Tek Bir Yere Yazmak

### Bilgi Tabanı (Knowledge Base): Ajanın Hafızası Yoktur, Hafıza Bilgi Tabanındadır

Basit bir kabulle başladık. Ajan oturumlar arasında hiçbir bilgi taşımıyorsa, taşınması gereken her şey tek bir merkezde yazılı olmalıdır. Bu merkez ajanın her oturumda erişebildiği, sürümlenen ve ekibin ortak kullandığı bir yer olmalıdır. Biz bu merkez olarak repoyu seçtik, aynı üç şartı sağlayan başka bir ortam da kullanılabilir. Repomuzun kök dizinindeki `.ai/` klasörünü hem ajanlar hem de geliştiriciler okur. İçinde yüzlerce Markdown dosyası bulunan bu klasör doğru yönetilmezse yüke dönüşür. Bu nedenle kuralları, mevcut kullanıma dair gözlemleri, taslakları ve kararları birbirinden ayırıyoruz.

| Klasör | Kapsam | Üslup / Ton | Neden Ayrı? |
| --- | --- | --- | --- |
| `process/` | İş döngüsü, git ve görev (task) konvansiyonları, kod incelemesi (review) ve bulgu süreçleri, migration runbook'u, skill eşleme tablosu | Emir kipi | Ajan bunları kural olarak uygular, tartışmaya açık değildir. |
| `architecture/`, `components/` | Yerleşik yapılar ve mevcut kullanıma dair gözlemler | Betimleyici | "Burada böyle kullanılıyor" ile "böyle kullanılmalı" aynı şey değildir. |
| `specs/<konu>/` | Henüz karara bağlanmamış konular (`business.md` ve `technical.md`) | Aday / Taslak | Ajanın bir eğilimi kesinleşmiş karar gibi uygulamasını önler. |
| `decisions/` | Mimari karar kayıtları (ADR) ve durumları (Accepted, Proposed, Deprecated, Superseded) | Karar + bağlam | "Bu yapı neden böyle?" sorusunun tek cevabıdır. |

İlk denememizde bütün dokümanları tek bir "dokümanlar" klasöründe topladık ve ajan okuduğu her cümleyi aynı ağırlıkla uyguladı. Tasarım taslağına (spec) "eğilim bu yönde" şeklinde düştüğümüz bir not, bir sonraki oturumda kesinleşmiş bir karar gibi yorumlanıp doğrudan koda dönüştürüldü. Mevcut kodu sorgulamak için bir referans dokümanına düştüğümüz "mevcut kodda şöyle kullanılmış" notu ise yeni koda kopyalandı. Çözüm olarak doküman türlerini ayırdık ve her dosyanın en üstüne türünü, durumunu, kaynağını ve tarihini yazdık.

### Bilginin Bağlayıcılığı: Her Doküman Ağırlığını Başlığında Taşır

Ajan için önemli olan, okuduğu metnin ne kadar bağlayıcı olduğunu ilk bakışta anlayabilmesidir. Bu nedenle her doküman ağırlığını üst bilgisinde (header) taşır. Bu ağırlığı dört boyut belirler.

| Boyut | Ne İfade Eder? | Ajan Nasıl Davranır? |
| --- | --- | --- |
| **Tür** | Kural, referans, tartışma ya da karar | Kuralı uygular. Referansı örnek alır ama sorgular. Tartışmayı karar saymaz. |
| **Durum** | Yerleşik, referans (gözlem), taslak (Draft). Karar kayıtlarında Accepted, Proposed, Deprecated, Superseded | Kabul edilmiş (Accepted) kararı yeniden tartışmaya açmaz. Taslak (Draft) aşamasında sormadan kodlamaya geçmez. |
| **Kaynak** | Ekip kararı, geçmiş kod incelemesi (review) yorumlarının taranması, karar kaydı numarası, dış kaynak künyesi | "Dokümanda yazıyor" bir savunma değildir. Doküman da sorgulanabilir ve gerekirse düzeltilir. |
| **Tarih** | Kararın tarihi ve gerekiyorsa "bundan sonrası için geçerlidir" notu | Eski kararın izlerini hata sanıp temizlemeye kalkmaz. Yalnızca yeni kodu güncel kurala göre yazar. |

Aynı ifade, bulunduğu dokümanın türüne göre farklı bir ağırlık taşır. Bir tasarım taslağındaki "eğilim" ile bir karar kaydındaki "karar" birebir aynı kelimelerle yazılmış olsa bile ajan için aynı anlamı taşımaz. Ağırlığı belirtilmeyen bilgi ya kural sanılır ya da yok sayılır. İki durum da kayıptır.

### İş ve Teknik Akışın Ayrıştırılması

Her `specs/<konu>/` klasöründe iki ayrı dosya bulunur. İş tarafının sorusu "ne ve neden", teknik tarafın sorusu ise "nasıl"dır. İkisini aynı dosyada tuttuğumuzda teknik ayrıntılar iş sorularını boğuyor ve kimse "bunu gerçekten istiyor muyuz" diye sormuyordu.

| `business.md` (İş Gereksinimi) | `technical.md` (Teknik Tasarım) |
| --- | --- |
| Tartışılan hedef | Özet (önce bunu oku) |
| Neden şimdi? (Regülasyon, standart, ürün ihtiyacı) | Modül yapısı ve mimari sınırlar |
| Mevcut durum (var olan, olmayan, yarım kalmış) | Veri modeli |
| Kapsam (dahil olanlar ve gerekçesiyle dışarıda kalanlar) | Protokol ve akışlar |
| Alınan kararlar (tarihli) | Portlar ve dış bağımlılıklar |
| Kabul kriteri adayları | Alternatifler ve ödünleşimler (trade-off) |
| Açık sorular (karar bekleyen, doğrulanması gereken, ayrı görev gerektiren) | Açık teknik tartışmalar |

`business.md` içindeki "Mevcut durum" ayrımı (var olan, olmayan, yarım kalmış), yüzüncü gün problemine karşı en çok işe yarayan parça oldu. Yarım kalmış bir yapıyı açıkça yazmak, ajanın onu tamamlanmış sanıp genişletmesini engelliyor. "Açık sorular"ın üçe ayrılması da kararı kimin vereceğini netleştiriyor.

### Bilgi Tabanı ve Kanıt Arşivi

Yazılı kayıtlarımızı iki ayrı yerde tutuyoruz. Bunlar bilgi tabanı ve kanıt arşividir. **Bilgi tabanı** (`.ai/`) kuralları, kararları, spec'leri ve referansları, yani küratörlü bilgiyi (curated knowledge) barındırır. Ajanın her işte okuduğu yer burasıdır ve buraya yalnızca insan kararıyla yeni bilgi eklenir. **Kanıt arşivi (evidence archive)** (`docs/reviews/`) ise review ve lens raporlarını, araştırma çıktılarını, fizibilite ve kesinti (incident) analizlerini saklar. Dosya adları `YYYY-AA-GG-<hedef>-<scope>-<lens>.md` biçimine uyar. İkisi de bizde repoda duruyor, ama sürümlenen ve ekibin ulaşabildiği başka bir yer de aynı işi görür. Ajan arşivi yalnızca geçmişe bakması gerektiğinde açar.

Bu ayrım şart, çünkü ajan okuduğu her şeyi kural gibi uygulamaya eğilimlidir. Bir araştırma raporundaki öneri kimse kabul etmeden bilgi tabanına girerse, ajan bir sonraki oturumda onu karar sanar.

### Bir Kararın Yaşam Döngüsü

Yeni bir konu önce `specs/` altında tartışmaya açılır. Karar netleştiğinde bir ADR yazılır. ADR önce öneri (Proposed) olarak bekler, ekip onaylayınca kabul edilmiş (Accepted) sayılır. Uygulama tamamlandığında ortaya çıkan yerleşik yapı, referans klasörlerine özet olarak işlenir. Bu döngüde ajan için iki kural bağlayıcıdır. Kabul edilmiş bir kararı kendiliğinden yeniden tartışmaya açmaz, taslak (Draft) bir konuda da implementasyona geçmeden önce sorar.

Kayıpsız olmak, hatalı kararların da izini sürmeyi gerektirir. Kayda geçirilmemiş yanlış bir karar kod tabanına dağılır ve kimse gerekçesini açıklayamadığı için kimse dokunmaya cesaret edemez. Kayda geçirilmiş yanlış bir karar ise dayandığı varsayımlar ve kanıt seviyesiyle birlikte tek bir yerde durur. Varsayımlardan biri geçerliliğini yitirdiğinde hangi kararın etkilendiği görülür.

Dolayısıyla kabul edilmiş (Accepted) durumu itirazı engelleyen bir duvar değil, itirazın yöneltileceği adrestir. Varsayımın bozulduğunu fark etmek tek bir kişinin dikkatine kalmaz. Ajan, bir kararın dayandığı varsayımın artık tutmadığını gördüğü her işte bunu o kararın kaydına bulgu olarak yazar. Belirli aralıklarla koşan ve diff'e bağlı olmayan sistem geneli denetimler de (Kısım 4) kural metniyle kodun koptuğu yerleri arar. Ajan kararı tek başına değiştiremez, kararı yeniden açıp açmamak insanın yetkisindedir. Değiştirilen karar silinmez. Yerine geçen kararla birlikte neden yanlış olduğu da kayıtta tutulur ki aynı yol ikinci kez denenmesin.

![Bir karar tartışmadan doğar, kabul edilince bağlayıcı olur, değişince izi silinmez](../assets/diagrams/decision-lifecycle-tr.svg)

Aynı prensibi [Duncan Davidson](https://www.oreilly.com/radar/coding-agents-love-decision-records/) kendi blogunda yazdığı ve 2026'da O'Reilly Radar'da yeniden yayımlanan yazısında bağımsız olarak şöyle ifade etti. "Treat accepted ADRs as binding. Proposed ADRs are non-binding context. Superseded ADRs are historical context and do not govern current work." Çakışma durumundaki önerisi de bizimkiyle örtüşüyor. "stop and discuss… propose the change." Bizim kuralımız depomuza Nisan 2026'da girmişti, Davidson'ın yazısı O'Reilly'de Ekim 2026'da yayımlandı. İki metin birbirinden habersiz yazıldı. Davidson, ajanların yazılı kararları insanlardan daha katı uygulayabileceğine de dikkat çekiyor.

Bir kuraldan vazgeçtiğimizde onu sessizce silmiyoruz. Eski kuralın ne olduğunu, neden değiştiğini ve yeni kuralın yalnızca bundan sonrası için geçerli olduğunu not düşüyoruz. Böylece ajan kod tabanında eski bir davranışla karşılaştığında bunu düzeltilmesi gereken bir hata olarak değil, eski bir kararın izi olarak tanır.

### Bilgi Tabanına Bilgi Nasıl Girer?

Bilgi tabanı işin içinden beslenir ve her giriş kanalının kendine özgü bir kontrol kapısı vardır.

| Kanal | Kaynağı | Kontrol Kapısı |
| --- | --- | --- |
| **Tekrar eden hata** | Kod incelemesi (review) yorumları (tek başına çalışıyorsanız bugfix ve revert geçmişiniz) | Ciddiyet × sıklık sıralamasından geçer. Kontrol listesine (checklist) eklenir ve her madde kaynağı olan gerçek yoruma bağlantı verir. |
| **Karar** | Brainstorming ve spec tartışmaları | İnsan onayı gerekir. Karar kaydına geçer ve ilgili spec kapatılır. |
| **Araştırma ve denetim** | Araştırma ajanları, periyodik denetimler, dış kaynaklar | Kaynak künyesi (link, tarih, sürüm) şarttır. Önce doğrulanır, sonra kanıt arşivine yazılır. Bilgi tabanına girip girmeyeceğine insan karar verir. |
| **Yaşanmış olay** | Olay (incident), yakalanan açıklar, kaçan bulgular | Kök neden yazılır ve bir kurala ya da teste dönüştürülür. |
| **Sessizce bırakılan iş** | "Şimdilik böyle kalsın" denen her şey | Bir göreve (task) bağlanır. Görevsiz bırakılan her erteleme bir bulgudur. |

Yapılan her düzeltme bilgi tabanına girmez. Bir bugfix'in görevi ve commit'i kendi yerinde kalır. Bilgi tabanına aktarılan şey o düzeltmenin öğrettiğidir, yani kök nedenin bir kurala, bir teste ya da bir kontrol listesi maddesine dönüşmüş hâlidir.

Eklenen her yeni kuralın ajanın bağlam penceresinde bir maliyeti vardır. Bu nedenle yeni bir kural eklemeden önce kendimize "iyi görünüyor mu" diye değil, "bu kural hangi hatadan ya da karardan doğdu" diye soruyoruz.

### Tekrar Eden Yorumlardan Kalıcı Kurallara

Kuralların en değerli kaynağı kendi geçmişinizdir. Ekipte çalışıyorsanız bu kaynak kod incelemesi (review) yorumlarınızdır, tek başınıza çalışıyorsanız bugfix ve geri alma (revert) geçmişinizdir. Kapanmış MR/PR yorumlarını analiz edip tekrar eden desenleri temalara ayırdık, her temaya bir ciddiyet puanı verdik ve `ciddiyet × sıklık` formülüyle önceliklendirdik. Ortaya çıkan **kontrol listesi (checklist)**, defalarca söylenmiş uyarıların yazılı hâlidir. Listedeki her maddenin yanında kaynağı olan gerçek yorumun bağlantısı bulunur, uydurma kurallara yer yoktur. Ajan, MR/PR açmadan önce bu listeden geçer.

![Kuralların en değerli kaynağı kendi geçmişinizdir](../assets/diagrams/comments-to-rules-tr.svg)

#### Skill Dosyaları Proje Kurallarını Ezemez

Tasarım, hata ayıklama (debugging), TDD, test çalıştırma, performans, build teşhisi ve kod incelemesi (review) için çok sayıda skill'imiz var. Buradaki zorluk, doğru skill'i doğru anda devreye almaktı. Bunun için tek sayfalık bir eşleme tablosu kullanıyoruz. Sol sütunda iş tipi, sağ sütunda çağrılacak skill ya da ajan yer alıyor. Önce yaklaşımı belirleyen süreç skill'i (brainstorming, sistematik hata ayıklama, TDD), ardından alan skill'i çağrılıyor.

En önemli kural, skill dosyalarının proje kurallarını ezememesidir. Skill'ler genel kuralları taşır ve projenizde kullanmadığınız bir test çatısına (framework) ya da başka bir platformun komutlarına göre öneri verebilir. Bir çelişkide projenin kuralı geçerlidir. Eksik bir skill işi durdurmaz. Süreç aynı kurallarla elle yürütülür ve review raporunun sonundaki "neyi doğrulamadım" bölümüne, yani kontrol edilemeyenlerin yazıldığı yere not düşülür.

> **Deneyimden.** Bir keresinde birkaç aylık yerel katalog kopyamızda duran bir skill'i eşleme tablosuna eklemiştik. O skill kaynağında çoktan kaldırılmıştı. Artık tabloyu güncellemeden önce kataloğu kaynağından doğruluyoruz. Review öncesinde çalışan bir betik de artık kataloğun yaşını kontrol ediyor (Kısım 5).

<a id="summary-first"></a>

### Önce Özet, Gerekirse Detay

Ajanın bağlam penceresi (context window) sınırlıdır ve okuduğu her gereksiz satır, kritik kurallara ayıracağı dikkati dağıtır. Bu yüzden her uzun dokümanın başına bir `## Özet (önce bunu oku)` bölümü ekliyoruz ve özeti "Detay gerekmiyorsa burada dur." cümlesiyle bitiriyoruz.

Kök talimat dosyasında (CLAUDE.md, AGENTS.md ya da eşdeğeri) da aynı disiplini koruyoruz. Bu dosyada yalnızca her oturumda mutlaka uyulması gereken birkaç sert kural ile "şu iş için şu dosyayı aç" yönlendirmesini yapan bir indeks tablosu bulunur. Yeni bir kural önce `.ai/` dizini altına yazılır, kök dosyaya ise en fazla tek satırlık bir işaretçi eklenir. Thoughtworks bu tekniğe [progressive context disclosure](https://www.thoughtworks.com/radar/techniques/progressive-context-disclosure) adını veriyor ve Technology Radar'da Kasım 2026'da Adopt seviyesine aldı. Radar'a göre kodlama araçları Agent Skills'i de aynı yolla yükler. Önce işle ilgili skill'leri seçer, ayrıntılı talimatları ancak ondan sonra yükler.

### Ne Kadarı Okunur, Nasıl Güncel Kalır?

Önemli olan bilgi tabanının toplam hacmi değil, tek bir iş için bağlama yüklenen miktardır. Her oturumda yüklenen çekirdek küçük tutulur. Geri kalan dokümanlardan yalnızca işle ilgili olanlar açılır ve her biri önce özet bölümünden okunur. Geniş bir tarama gerekiyorsa bunu bir alt ajan yürütür ve ana bağlama yalnızca sonuç döner.

Bilgi tabanı büyüdükçe **tekrar (duplication)** ve **bayatlama (staleness)** riski ortaya çıkar. Tekrara karşı tek kaynak (single source of truth) ilkesini uyguluyoruz. Kural metinlerini platformdan bağımsız (MR/PR ayrımı gözetmeden) yazıyoruz. Platforma ve araca özgü her şey tek bir yerde durur, diğer dosyalar ona referans verir. Platform değişirse yalnızca o dosya güncellenir. Bayatlamaya karşı ise dört alışkanlığımız var.

- Bağlayıcı dosyalar kaynağını ve tarihini taşır.
- Vazgeçilen kural silinmez, değişikliği ve "bundan sonrası" notu yazılır.
- Bilinen kırmızı testler (Kısım 2, madde 10) ve skill kataloğu gibi listeler kod incelemesinin (review) bir parçası olarak güncellenir.
- Periyodik denetimler bayat dokümanları diff'e bağlı olmadan arar.

### Bilgi Tabanı Bir Deneyim Aktarımıdır

Bilgi tabanındaki kayıtları işi sonradan devralanlar okur. Bu kişi başka bir geliştirici de olabilir, sıfırdan açılan bir ajan oturumu da. İkisi de ilgili alanı o gün ilk kez görür. Ajanlar için bu her zaman böyledir, çünkü her oturum sıfırdan başlar. Bir hata düzeltmesine (bugfix) ya da yarım kalmış bir işe kim başlarsa başlasın, önce bu kayıtları okur. Kayıtlar ona kodun neden böyle olduğunu, o gün hangi kararın hangi gerekçeyle alındığını, hangi yolların denenip bırakıldığını ve nelerin bilerek dışarıda tutulduğunu söyler.

Kod yalnızca "ne" yapıldığını gösterir. "Neden" yapıldığının cevabı yalnızca kararı verenin zihninde ya da o günkü sohbette kalırsa, kişi ekipten ayrıldığında, unuttuğunda ya da oturum kapandığında bu bilgi kaybolur. Bilgi tabanı bu birikimi kişilere bağımlı olmaktan çıkarır (knowledge transfer). Her bugfix ve her yeni özellik aynı yoldan geçtiği için bilgi tabanı işle birlikte büyür. Bugün yazılan gerekçe, yarınki işin bağlamıdır.

Bu yapının en yüksek katma değeri, ilgili modülü az tanıyan bir geliştiricinin veya o alana ilk kez giren bir ajanın yaptığı değişikliklerde ortaya çıkar. Kritik noktalar kişilerin hafızasına değil, yazılı kurallara emanettir. Ajanın her oturumda okuduğu yerde hangi yolların güvenlik kapısından geçtiği, hangi modülün atıl olduğu ve hangi ayarın göründüğünden farklı davrandığı açıkça yazar. Geliştirici o noktanın kritik olduğunu önceden bilmek zorunda değildir, çünkü ajan oraya girerken uyarıyı yanında taşır.

Yine de **riski görünür kılmak** ile doğru uygulamayı birbirinden ayırıyoruz. Bilgi tabanı riski görünür kılar ve asgari kaliteyi yükseltir, çünkü bilinen sorunlar işaretlidir ve bir kısmı testle de kontrol edilir. Bilinmeyen hataları yakalamak ise kod incelemesi (review) kapısının işidir. O alanı az tanıyan geliştirici ya da ajan için ikisi birlikte çalışır, tek başına hiçbiri yeterli değildir.

> **Kendi projenizde uygulayın.** Son birkaç ayın kapanmış MR/PR yorumlarını ya da kendi bugfix geçmişinizi bir ajana taratın ve tekrar eden temaları çıkarın. İlk kontrol listeniz (checklist) buradan doğsun. Ardından bir `.ai/` klasörü açın ve en azından kuralları ile kararları ayrı klasörlere koyun. Kök talimat dosyanızı (CLAUDE.md, AGENTS.md ya da eşdeğeri) bir sayfayı geçmeyecek şekilde tutun.

<a id="part-2"></a>

## Kısım 2 · Davranış Kaybolmaz: Mevcut Kodu Bozmadan Değiştirmek

Mevcut bir sisteme yeni bir özellik eklemek veya bir hatayı gidermek, çalışan bir organizmaya müdahale etmek demektir. Bu kısımdaki kuralların tek amacı, değişikliğin dokunduğu satırların ötesindeki yan etkileri önceden görmek ve bir yamanın fark edilmeden kalıcı mimariye dönüşmesini önlemektir.

<a id="read-first"></a>

### 1. Okumadan Dokunma

Ajan, müdahale edeceği kod dosyasını önce baştan sona okumalıdır. Kulağa temel bir gereklilik gibi gelse de ajanların en sık atladığı adım budur, çünkü genellikle dosyanın yalnızca bir kesitine bakıp geri kalanını varsayımlarla tamamlarlar. Kural nettir. Tamamı okunmamış hiçbir kod dosyası düzenlenemez.

<a id="impact-analysis"></a>

### 2. Etki Analizi (Impact Analysis): Diff'in Dışını Görmek

Bir fonksiyon imzası, servis kontratı veya veri yapısı değişecekse "bu değişiklik sistemin neresini kırar?" sorusu sorulur. Yalnızca değişen satırlara (diff) odaklanmak ikinci ve üçüncü derece yan etkileri gizler. Etki alanını beş katmanda analiz ediyoruz.

| Katman | Nereye Bakılır? |
| --- | --- |
| Kod | Çağıran tüm noktalar (dil sunucusunda "referansları bul", yoksa grep), override ve implementasyonlar, Dependency Injection kayıtları |
| Mesajlaşma | İlgili olayı (event) yayınlayan ve tüketen her yer, alan ekleme ve çıkarma işlemlerinde eski mesajlarla geriye dönük uyumluluk |
| Kontrat | HTTP DTO'ları, servisler arası çağrılar, gerçek zamanlı kanal mesajları ve bunları tüketen web ve mobil istemciler ile diğer servisler |
| Veri | Tablo ve kolonlar, veritabanı migration dosyaları, ham SQL sorguları, raporlama sorguları, önbellek (cache) anahtarları, bu veriyi okuyan gerçek zamanlı akışlar vb. |
| Konfigürasyon | İlgili anahtarın yer aldığı tüm ortam dosyaları, gizli anahtar (secret) yolları ve dağıtım (deploy) tanımları |

Analiz sonucu rapora tablo halinde işlenir ve her satırda sembol adı, etkilenen noktalar ve kontrol durumu yer alır. Kontrol edilemeyen noktalar doğrudan "neyi doğrulamadım" başlığına yazılır. "Başka kullanan yok" ifadesi de tek başına bir iddiadır ve arama çıktısıyla kanıtlanmak zorundadır. Geniş bir tarama gerekiyorsa bunu bir alt ajan yapar ve ana oturuma yalnızca sonuç gelir.

<a id="existing-code"></a>

### 3. Mevcut Kod Referanstır, Mutlak Doğru Değildir

Ajan mevcut bir yapının üzerine geliştirme yapacaksa önce o yapının fotoğrafını çeker ve "Sistemde böyle bir yapı var, mevcut durumu şu" diye raporlar. Ardından bu yapıyı güncel gereksinime göre sorgular. Eski bir ihtiyaca göre mi yazılmış, hâlâ aktif mi, yoksa yarım mı kalmış? Etki analizinin sonuçlarıyla birlikte geliştiriciye seçenekleri sunar. Bunlar mevcut yapıyla devam etmek, yeniden düzenlemek (refactor) veya kaldırmaktır. Kararı insan verir, ajanın sessizce devam etmesi yasaktır. Bu tek kural, en sık review yorumumuz olan "kalıntıyı genişletme" probleminin doğrudan karşılığıdır.

### 4. Yama mı, Tasarım mı? (Patch or Design)

Tekrar eden inceleme (review) yorumlarından çıkardığımız kontrol listesi (checklist) "mevcut kalıba uy" der, ancak mevcut kalıp bozuksa ona uymak teknik borcu büyütür. Bu ikilemi bir kuralla çözdük. Teknik borç kayda geçirilmeden yamaya devam edilemez. Kusurlu ya da eksik bir yapının üzerine yama yapılıyorsa ajan mevcut borcu ve yamanın yaratacağı etkiyi açıkça raporlar, geliştirici "devam etsin" kararını ancak bundan sonra verir. Eski düzeni sürdürmek bulguyu kapatmaz, yalnızca takip görevi (task) ve bağlantısı olan bir karar olarak kayda geçirir. Gerektiğinde bulgu "bu bileşen yamayla taşınamaz, yeniden tasarlanmalıdır" diye açıkça yazılır.

<a id="recurring"></a>

### 5. Tekrar Eden Sorun Kalıcı Çözüm İster

Her hata düzeltmesinde önce şu soru sorulur. Bu tek seferlik bir olay mı, yoksa tekrarlayan bir desen mi? Aynı desen başka yerde de var mı, aynı türden bir hata daha önce düzeltildi mi? Git geçmişini ve eski review raporlarını tarayarak bunu kanıtlıyoruz. Tekrar tespit edilirse yalnızca tek bir noktaya yama yapılmaz. Kök neden analiz edilir, etkilenen tüm noktalar belirlenir ve kalıcı bir çözüm önerilir. Bu çözüm ortak bir bileşen, bir guard test, bir statik analiz kuralı (analyzer) ya da bir kontrol listesi maddesi olabilir. Kuralın özeti şudur. **Aynı yama üçüncü kez geliyorsa ortada artık bir tasarım bulgusu vardır.**

### 6. Önce Eldeki Çözüm

Ajanlar sıfırdan yeni kod yazmayı, mevcut kod tabanında çözüm aramaktan daha kolay bulur. Bu eğilim, aynı işi yapan ikinci ve üçüncü bileşenlerin türemesine yol açar. Bu yüzden yeni bir yapı önerilmeden önce izlenen sıra sabittir. Paylaşılan altyapıda veya mevcut bileşenlerde bu ihtiyacı karşılayan bir yapı var mı? Yoksa mevcut bir bileşen genişletilerek çözülebilir mi? Yalnızca her iki sorunun da yanıtı olumsuzsa yeni bir bileşen yazılır. Nereye bakıldığı da yazılır, çünkü "mevcut çözüm bulunamadı" iddiası da kanıt ister.

<a id="red-test-first"></a>

### 7. Davranış Değişiyorsa Önce Kırmızı Test, Değişmiyorsa Regresyon Tabanı

Sistem davranışı değişecekse önce yeni beklentiyi doğrulayan bir test yazılır ve test beklenen nedenle başarısız (kırmızı) olduktan sonra kod değişikliğine geçilir. Davranış değişikliği içermeyen bir yeniden düzenlemede (refactor) ise mevcut testler regresyon tabanını oluşturur ve işlem sonunda tümünün aynen başarıyla (yeşil) geçmesi beklenir. Dışa açık bir kontrat veya veritabanı şeması değişiyorsa geriye dönük uyumluluk ve migration adımları ayrıca planlanır.

Bazı alanlarda ek kontroller kendiliğinden devreye girer. Kritik bir yazma işleminde sıralamaya ve idempotency'ye bakılır. Gerçek zamanlı (websocket) akışlarda yeniden bağlanma ve veri boşluğu kontrol edilir. Dışa açık bir uç noktada (endpoint) ise yetkilendirmeye, hız sınırına (rate limit) ve hassas verilerin loglara sızmamasına bakılır. Bunlar bizim projemizden örneklerdir, her proje kendi kullandığı bileşenlere göre bu listeyi genişletir.

### 8. Hata Düzeltme (Bugfix) Sürecinde Önce Kök Neden

Bir hata oluştuğunda ilk refleks genellikle semptomu bastırmaktır ve ajanlar bu konuda oldukça hızlıdır. Bizde her bugfix süreci sistematik hata ayıklama (systematic debugging) skill'iyle başlar. Önce kök neden bulunur, ardından düzeltme yapılır. Semptomu kapatıp kök nedene dokunmayan müdahaleler, beşinci maddede bahsettiğimiz tekrarlayan yamaların en yaygın kaynağıdır.

### 9. Kararları Testlerle Korumak (Guard Tests)

Yazılı kurallar zamanla unutulabilir veya bir ajan tarafından gözden kaçırılabilir. Önemli bir kural ihlal edildiğinde sessizce geçilmemesi için o kuralı mümkün olduğunca otomatik bir teste dönüştürüyoruz. Mimari sınır testleri hangi modülün hangisine referans verebileceğini denetler. Envanter testleri ise sisteme yeni bir tip eklendiğinde o tipin hangi sınıfa girdiğinin açıkça işaretlenmesini zorunlu kılar. İşaretlenmezse test kırmızıya döner ve hata mesajı geliştiriciye ne yapması gerektiğini açıkça söyler. Böylece karar ajanın yorumuna bırakılmaz, geliştiricinin önüne gelir.

### 10. Her Kırmızı Test Regresyon Değildir

Büyük ölçekli test paketlerinde her zaman birkaç kırmızı test bulunur ve "bu hataya benim değişikliğim mi yol açtı?" sorusu her gün gündeme gelir. Bunu yönetmek için **bilinen hatalı testler tabanı (known failures baseline)** tutuyoruz. Bu listede her testin adı, başarısızlık nedeni, tarihi ve takip kaydı yer alır. Yalnızca bu listede yer almayan hatalar bulgu sayılır. Karşılaştırma toplam hata sayısına göre değil, doğrudan test adlarına göre yapılır, çünkü aynı sayı bir hatanın düzelip yerine başka bir hatanın eklenmesini gizleyebilir. Şüpheli test her zaman izole olarak çalıştırılır (örneğin .NET ortamında `dotnet test --filter "FullyQualifiedName~TestAdı"`). Listeyi güncel tutmak da incelemenin (review) parçasıdır.

> **Kendi projenizde uygulayın.** Ajan talimatlarınıza "Değiştireceğin dosyayı önce baştan sona oku" ve "Bir fonksiyon imzası değişecekse önce çağıran tüm noktaları bul ve listele" kurallarını ekleyin. Kod incelemelerinde (review) "Bu bir yama mı, tasarım mı? Yamaysa teknik borç nerede kayıtlı?" sorusunu standartlaştırın. Aynı hatayı üçüncü kez düzelttiğinizde bir görev (task) açın ve onu tasarım işi olarak ele alın.

![Var olan koda dokunurken: önce etki analizi, sonra karar, en sonda test](../assets/diagrams/change-path-tr.svg)

Şemadaki vurgulu son adım, verilen kararın bir daha kaybolmaması içindir. Devam etme, yeniden düzenleme (refactor) ya da kaldırma kararı etki analizinden sonra verilir, çünkü kararın bedelini etki alanı belirler.

<a id="part-3"></a>

## Kısım 3 · Karar Kaybolmaz: Kontrol Kapıları ve İnsan Faktörü (Human-in-the-Loop)

Bu yazıda **kontrol kapısı (gate)** dediğimiz şey, akışın durduğu noktadır. Bu noktada kararı insan verir ve karar yazılı olarak kaydedilir.

### İnsan Neden Sürecin Merkezinde (Human-in-the-Loop) Kalmalı?

Geliştirme akışımızın büyük bölümü otonom ilerler. Ajan keşif yapar, kodu ve testleri yazar, kendi MR/PR'ına gelen yorumları düzeltip yanıtlar, review lenslerini çalıştırır, bulguları puanlar ve raporu yazar. **Lens**, değişikliğe yalnızca tek bir konu açısından bakan bir review ajanıdır. Amacımız ajanı yavaşlatmak değildir, ancak insanı bilerek döngüde tuttuğumuz noktalar vardır ve her biri geçmişte yaşadığımız bir kırılmanın doğrudan karşılığıdır.

| Ajan Tek Başına Bırakıldığında | Yaşanan Kırılma | Koyduğumuz Kural |
| --- | --- | --- |
| Görev tanımını kendi yazıp kendi denetledi | Tüm maddeler "karşılandı" olarak raporlandı. | Görevi ajan da açabilir ama içeriğini insan onaylar. İncelemenin referansı insanın onayladığı gereksinimdir. |
| Mevcut kodu doğru kabul etti | Kalıntı kodu genişletti. | Ajan mevcut yapıyı raporlar, karar insanındır. |
| Bulgu erteleme kararını kendi verdi | Makul görünen gerekçeler kanıt istendiğinde çöktü. | Erteleme, tanımlı gerekçe tiplerinden birine bağlıdır (Kısım 4). Takip görevi otomatik açılabilir, önemine ve zamanına insan karar verir. |
| Beyanı kanıt saydı | "Testler geçiyor" denen MR/PR'da CI hiç test çalıştırmıyordu. | Kanıt seviyesi (bulgunun nasıl doğrulandığı, Kısım 4) zorunludur ve testler bağımsız koşulur. |
| Kendi bulgusunu kendisi doğruladı | Yanlış alarmlar gerçek hatalarla aynı özgüvenle sunuldu. | Gerekçeyi görmeyen ayrı bir puanlayıcı ajan kullanılır (Kısım 4). |
| Uzun süreçte dokümanı kendi güncelledi | Tehdit modelinde bayat iddialar birikti. | Kapanışta olumsuz iddialar koda karşı yeniden doğrulanır. |

Tüm bu satırların ortak noktası şudur. Doğrulayan ile doğrulanan aynıydı. Bu, ajanla çalışan herkesin karşılaştığı genel bir problemdir. Ajan kendi ürettiği kodu yine kendi kurduğu bağlam içinde denetlediğinde hataları gözden kaçırabilir, çünkü hatayı doğuran varsayım denetim sürecini de yönlendirir. Yaklaşımımızın en temel ilkelerinden biri bu yüzden şudur.

> **Doğrulayan, üretenin gerekçesini görmemelidir.** Kararı insan verir. Doğrulamayı ya bir insan ya da başka bir ajan yapar. Bu ajan gerekçeyi, yazarın anlatısını ve önceki ajanların sonucunu görmez, yalnızca kodu, kuralı ve kanıtı görür.

Bu ilke bizim keşfimiz değil, sektörün ortak bulgusudur. Anthropic'in [Claude Code dokümantasyonu](https://code.claude.com/docs/en/best-practices) aynı şeyi şöyle açıklar. "A fresh reviewer does help, because it hasn't seen your reasoning" (taze bir reviewer gerçekten işe yarar, çünkü sizin muhakemenizi görmemiştir). Benzer şekilde [BMAD'ın code-review skill'inde](https://github.com/bmad-code-org/BMAD-METHOD/tree/v7.2.1/skills/method/bmad-code-review) yazarın anlatısını (commit mesajları ve açıklama) yalnızca bir lens okur. Bu lens anlatıyı kod yollarını taramayı bitirdikten sonra, son adımda okur ve onu "the author's testimony, not evidence" (kanıt değil, yazarın tanıklığı) olarak değerlendirir. Diğer lensler anlatıyı hiç görmez. Biz bu körlük ilkesini bulguların puanlanması aşamasına da taşıdık.

Tek başına çalışıyorsanız tablodaki "insan" sizsiniz ve doğrulayanla doğrulananın aynı olması varsayılan durumdur. Bu yüzden kararları yazılı vermeniz ve kontrolü başka bir zamana ya da bağlama bırakmanız gerekir. Tasarımı bugün onaylar, kapanışta o yazılı tasarıma göre kontrol edersiniz. Bulguyu bir ajan yazar, gerekçesini görmeyen başka bir ajan puanlar. Ekipte aynı kurallar kişiler arasında işler. Tek kişideki bu bağımsızlık ekiptekinden zayıftır, ama kendi yazdığını aynı oturumda onaylamaktan iyidir.

| Karar / Eylem | Sorumlu Aktör |
| --- | --- |
| Gereksinim ve görev (task) | Ajan veya insan yazar, insan onaylar. |
| Yaklaşım seçimi (tasarım) | İnsan, ajanın sunduğu alternatifler arasından seçer. Kendi deneyimi ve karşı tezi bu seçimin girdisidir. |
| Mimari karar (ADR), tehdit kabulü, erteleme ve önceliği | İnsan verir ve her biri yazılı kayda geçer. |
| MR/PR onayı ve tartışma başlığı (thread) kapatma | İnsan. Onay asla otomatik değildir. |
| Paylaşılan altyapıda değişiklik | İnsan, üç şartla (bkz. Kısım 5). |
| Keşif, kodlama, test, kendi MR/PR'ındaki düzeltme ve yanıtlar, review lensleri ve puanlama | Ajan. Sonuçlar insanın önüne kanıtlarıyla gelir. |

Bu karar noktalarının akıştaki yeri aşağıdaki şemada.

![Ajanlar üretir ve doğrular; insan yalnızca karar noktalarında devreye girer](../assets/diagrams/human-in-the-loop-tr.svg)

<a id="flow"></a>

### İş Döngüsü: Bir İşin Uçtan Uca Akışı

Geliştirme sürecimizi **iş döngüsü (work loop)** adını verdiğimiz tek bir ana dokümanda standartlaştırdık. Süreç dört ortak ilkeye ve üç senaryoya dayanır. Senaryolar yeni bir işe başlamak, mevcut kodu düzenlemek ve mevcut koda özellik eklemektir. Üç senaryonun tamamı aynı kapanışla sonlanır. Dört ilkemiz şunlardır.

- Niyete sadık kalmak ve kapsamın (scope) dışına çıkmamak
- Mevcut kodu referans almak ama sorgusuz doğru saymamak
- Yerleşik konvansiyonlara uymak ve yeni desenler icat etmemek
- Her şeyi doğru katmana ve doğru modüle yerleştirmek

Üç senaryonun adımları yazının farklı bölümlerinde anlatılıyor. Hangisinin nerede olduğu aşağıdaki tabloda.

| Senaryo | Adımlar | Nerede Anlatılıyor |
|---|---|---|
| Yeni işe başlamak | Görev kaydı, isteri niyet seviyesinde anlamak, tasarım teyidi, kararı bilgi tabanına yazmak | Bu bölüm ve [Tasarım Teyidi](#design-confirmation) |
| Mevcut kodu düzenlemek | Okumadan dokunmamak, etki analizi, mevcut kodu sorgulamak, davranış değişiyorsa önce kırmızı test | [Okumadan Dokunma](#read-first), [Etki Analizi](#impact-analysis), [Mevcut Kod Referanstır](#existing-code), [Önce Kırmızı Test](#red-test-first) |
| Mevcut koda özellik eklemek | Yeni işin akışı ile mevcut kodu düzenlemenin kuralları birlikte, yeni kod için önce kırmızı test | [Tasarım Teyidi](#design-confirmation), [Mevcut Kod Referanstır](#existing-code), [Önce Kırmızı Test](#red-test-first) |

**Görev kaydını insan onaylar.** Görev kaydını (task) insan da ajan da oluşturabilir, ancak içeriğini ve kabul kriterlerini her zaman bir insan denetleyip onaylar. Çünkü incelemenin (review) hangi referansa göre yapılacağını görev metni belirler. Ajanın yazıp kimsenin onaylamadığı bir göreve karşı yapılan inceleme kendi kendini doğrular. Bu kural, üzerinde çalışılacak işin görevi içindir. Ertelenen bir bulgudan doğan takip görevi otomatik açılabilir, ama onun ne kadar önemli olduğuna ve ne zaman yapılacağına yine insan karar verir.

Bir işe "bitti" diyebilmek için kapanışta dört madde kontrol edilir ve sonuç komut çıktısıyla kanıtlanır.

- **Derleme (build) ve test.** Derleme sıfır hatayla tamamlanır, tüm testler geçer.
- **Dosya envanteri.** Yeni dosyalar doğru dizinde mi?
- **Yönlendirme (route) envanteri.** Yeni uç noktalar (endpoint) beklendiği gibi mi?
- **Değişiklik kapsamı.** Dokunulmaması gereken modüllere dokunulmuş mu, beklenmeyen bir migration var mı?

Commit mesajı göreve bağlı yazılır, böylece her değişikliğin hangi işin parçası olduğu izlenebilir.

Kapanış aynı zamanda öğrenilen bilginin aktarıldığı aşamadır. Süreçte keşfedilen yeni bir tuzak, değişen bir karar veya bayatladığı görülen bir doküman varsa bilgi tabanı aynı işin içinde güncellenir ve bir sonraki iş bu bilgiyi orada bulur. Every'nin [Compound Engineering](https://every.to/guides/compound-engineering) yaklaşımı bu adıma "compound" adını veriyor. Fikir aynıdır. Tamamlanan her iş birimi, bir sonrakini kolaylaştırmalıdır.

**Derin review.** MR/PR açıldıktan sonra değişiklik, farklı açılardan bakan birden çok lens tarafından paralel olarak incelenir. Bu açılar kod yapısı, güvenlik, iş kuralları ve testlerin gerçekten koşup koşmadığıdır. Elde edilen bulgular bağımsız bir ajan tarafından puanlanır ve her bulgu kanıtıyla raporlanır. Bizde derin review her işte koşar. Yöntemi sabittir, kapsamı işe göre değişir. Küçük bir değişiklikte birkaç bakış açısı birleşir, güvenliğe ya da kritik bir akışa dokunan değişiklikte ise kapsam büyür. Ayrıntısı Kısım 4'te.

<a id="design-confirmation"></a>

### Tasarım Teyidi (Brainstorming): Kod Öncesi Kontrol Kapısı

Akışımızdaki en önemli kontrol noktası budur. Çözdüğü sorunu kendi aramızda "elma istedim, elma buldun, ama aslında armut da olurdu" diye anlatıyoruz. Ajan kendisine verilen talimatı harfiyen uygular, ancak talimatın kendisi eksik veya hatalı kurgulanmış olabilir. Yazılımda bu, "doğru inşa etmek" (building the thing right) ile "doğru şeyi inşa etmek" (building the right thing) arasındaki farktır. Örneğin yeni bir rapor ekranı talep edildiğinde, kullanıcı aynı ihtiyacı mevcut ekrandaki bir filtreyle karşılayabiliyorsa, sıfırdan yeni bir ekran kodlamadan önce bunu tartışmak gerekir. Kod yazıldıktan sonra yapılan inceleme (review), üretilen kodun talebe uyup uymadığına bakar, talebin kendisinin doğru olup olmadığını sorgulamaz. Yanlış niyetle yazılmış temiz bir kodu inceleme aşamasında yakalamak neredeyse imkânsızdır.

Bu kapı yeni bir özellikte, bir davranış değişikliğinde veya birden fazla makul çözüm yolu barındıran tasarım kararlarında devreye girer. Akış şöyle ilerler.

1. Geliştirici gereksinimi iletir.
2. Ajan iç keşif yapar ve mevcut spec, ADR ve referans dokümanları tarar.
3. Ajan dış keşif yapar ve benzer yapıları, en iyi pratikleri (best practice) ve güvenlik standartlarını inceler.
4. Ajan netleştirme sorularını tek tek sorar ve her yanıt bir sonraki soruyu şekillendirir. Geliştirici burada yalnızca soru yanıtlamaz, kendi karşı tezini, kendi uyguladığı çözümü ve kritik gördüğü noktaları da masaya koyar.
5. Ajan iki veya üç farklı yaklaşımı ödünleşimleriyle (trade-off) sunar ve birini önerir.
6. Geliştirici yaklaşımı seçer.
7. Ajan tasarımı bölüm bölüm yazar, geliştirici her bölümü onaylar veya düzeltir.
8. Onaylanan tasarım, reddedilen yaklaşımlar ve gerekçeleriyle birlikte bir spec ya da plan olarak bilgi tabanına kaydedilir ve sohbet geçmişinde bırakılmaz.

Keşif aşamasında iki kuralımız var. Birincisi, keşif fikir verir, dikte etmez. Dışarıda görülen bir yapı kendi gereksinimlerimize uymuyorsa alınmaz. İkincisi, keşif işin ölçeğine göre boyutlanır. Küçük bir değişiklik için internet taranmaz, büyük bir modül için ise dış kaynaklar ve güvenlik standartları mutlaka incelenir.

Onaylanan spec'in kendisi de incelemeden geçer ve kod yazılmadan önce tasarım metni hedef alınarak incelenebilir. Spec'i ilk hipotez olarak görüyoruz. Bu yüzden küçük tutuyoruz ve kod yazılırken öğrendiklerimizi spec'e geri yazıyoruz.

Bu kapıyı biz tasarlamadık. Açık kaynaklı [superpowers](https://github.com/obra/superpowers/blob/v7.0.2/skills/brainstorming/SKILL.md) skill setinin brainstorming skill'ini temel alıyoruz. Kuralının çekirdeği şu cümledir. "Nothing gets built until your human partner approves the design doc: the short one for a small change, the full one for a project." (İnsan ortağınız tasarım dokümanını onaylamadan hiçbir şey inşa edilmez. Küçük bir değişiklik için kısa doküman, bir proje için tam doküman.) Biz çıktının yerini ve biçimini kendi düzenimize göre değiştirdik, kapının hangi işlerde devreye girmeyeceğini tanımladık ve güvenliğe dokunan işte kaçış yolunu kaldırdık.

#### İnsan Burada Yalnızca Onaylayan Değil, Bilgi Kaynağıdır

Bu akışta geliştiricinin rolü pasif bir onay makamı olmak değildir. Ajanın bilgisi eğitildiği veri ve o an okuyabildiği bilgi tabanıyla sınırlıdır. Geçmişte nelerin denenip neden çöktüğü, regülatörün gerçekte ne sorduğu, operasyon ekibinin neyi ayakta tutabildiği veya aynı kararın bir önceki projede nereye götürdüğü hiçbir dosyada yazmaz. Bunlar geliştiricinin deneyiminde yaşar. Tasarım teyidi, bu **örtük bilginin (tacit knowledge)** açığa çıktığı yerdir. Ajanın önerdiği yaklaşım geliştiricinin karşı tezi ve deneyimiyle değişir ya da elenir. İnsan faktörünün ağırlığı buradan gelir, çünkü bu bilgi kafalarda kaldığı sürece ajan ona ulaşamaz.

Bu nedenle kapının çıktısı yalnızca seçilen yaklaşım değildir. Reddedilen alternatifler ve neden reddedildikleri, geliştiricinin koyduğu kısıtlar ve bilinçli olarak kabul edilen riskler de karar kaydına işlenir. Süreç deneyimin yerini tutmaz. Az deneyimli bir geliştiriciyle ajanın ürettiği tasarım da kendinden emin görünür ve kritik bir noktayı atlamış olabilir. Sürecin asıl işlevi, neyin düşünülüp neyin düşünülmediğini yazılı hale getirerek bu boşlukların inceleme (review) aşamasında yakalanmasını sağlamaktır. Deneyim böylece tek bir kişiye bağlı olmaktan çıkar, aktarılabilir ve denetlenebilir hale gelir.

#### Muafiyetler ve Kaçış Yolu

Her değişiklik için tasarım teyidi yapmak ekibi yavaşlatır ve geliştiricileri kapıyı atlamaya iter. Bu yüzden muafiyetleri baştan tanımladık. Şu işler bu kapıdan muaftır.

- Nedeni açık bugfix'ler
- Mekanik ya da izole düzenlemeler
- İsim değişiklikleri (rename)
- Doküman ve konfigürasyon güncellemeleri
- Onaylı bir planın uygulanması
- Alt ajanların yürüttüğü işler (kapıdan ana oturum zaten geçmiştir)

Ayrıca yaklaşım bariz ve risk düşükse ajan tek satırlık bir varsayım yazıp devam eder. Varsayım yazılı olduğu için, yanlışsa inceleme (review) sırasında görünür.

#### Güvenliğe Dokunan İşte Kaçış Yolu Yok

Ancak iş güvenliğe dokunuyorsa bu kaçış yolu kapanır. Kimlik doğrulama ve oturum, kullanıcılar arası veri izolasyonu, kimlik bilgisi ve gizli anahtar yönetimi (credential, secret), dış entegrasyon, servisler arası çağrı, yeni bir uç nokta (endpoint) ve kritik iş akışları bu kapsamdadır. Böyle bir işte tasarımda dokunulan güven sınırları belirlenir ve aşağıdaki ilkeler tek tek sorgulanır.

| Güvenlik İlkesi | Tanımı | Tasarımda Sorulan Soru |
| --- | --- | --- |
| Zero Trust | Ağ konumu güven sebebi değildir. Her erişim kimlik, yetki ve politikayla ayrı ayrı doğrulanır. | İç ağdan gelen bir çağrı, sırf içeriden geldiği için güvenilir mi sayılıyor? |
| Tam Aracılık (Complete Mediation) | Korunan kaynağa her erişim yetki kontrolünden geçer. İlkinde kontrol edip sonrakilere güvenmek yetmez. | Yetki yalnızca girişte mi, yoksa kaynağa her erişimde mi denetleniyor? |
| En Az Yetki (Least Privilege) | Kimlik, servis ya da token yalnızca görevi için gereken yetkiyi taşır. | Bu anahtar veya servis, işin gerektirmediği fazla bir yetkiye sahip mi? |
| Güvenli Başarısızlık (Fail-Secure) | Hata veya kesinti anında sistem erişimi kapatır. Hata ek yetki vermez, iç bilgi sızdırmaz. | Bir bağımlılık çöktüğünde güvenlik kontrolü atlanıyor mu? |
| Güvenli Varsayılan (Secure by Default) | Varsayılan yapılandırma güvenlidir. Güvensiz davranış ancak açık bir eylemle açılır. | Yeni bir bileşen eklendiğinde varsayılan durum "erişim yok" mu? |
| Derinlemesine Savunma (Defense in Depth) | Tek bir kontrol katmanı aşılırsa arkasında başka bir savunma hattı bulunur. | Yetki kontrolü yalnızca tek bir katmana mı emanet edilmiş? |
| Saldırı Yüzeyini Küçültme | Gereksiz uç nokta (endpoint), parametre, alan ve bağımlılıklar dışarıya açılmaz. | Tanımlanan bu uç nokta, parametre veya veri alanı gerçekten gerekli mi? |
| Görev Ayrılığı (Separation of Duties) | Kritik bir işlemi tek bir aktör hem başlatıp hem onaylayamaz. | Aynı kişi veya servis hem talep oluşturup hem onay verebiliyor mu? |

Bu liste kapalı değildir. Bizim alanımızdan çıktı ve ilkeler ürünün riskine göre eklenir ya da çıkarılır. Asıl yöntem, bu soruları tasarım teyidinde her seferinde sormaktır.

Muafiyet ile güvenlik çakıştığında hangisinin geçerli olduğunu da yazdık. Yukarıdaki muaf işlerden biri tasarım teyidini kaldırır, ama değişiklik güvenliğe dokunuyorsa bu soruları kaldırmaz. Cevaplar plana, commit'e ya da MR/PR açıklamasına yazılır.

![Tasarım teyidi her işte istenmez, ama güvenliğe dokunan işte kaçış yolu yok](../assets/diagrams/design-confirmation-tree-tr.svg)

### Tehdit Modellemesi (Threat Modeling)

Başlangıçta tehdit modellemesini yalnızca büyük güvenlik işlerinde uyguluyorduk. Ancak güvenlik işi olarak açılmamış sıradan özelliklerde de güvenlik açıklarının çıktığını görünce, bu pratiği her derin review'un tabanına yerleştirdik ve ölçeğe göre ikiye ayırdık. MR/PR düzeyinde **hafif varyantı**, yeni bir modül veya protokolde **tam varyantı** kullanıyoruz. Hangi durumda hangi yöntemi kullandığımız aşağıdaki tabloda.

| Metodoloji | Ne Zaman Kullanılır? |
| --- | --- |
| STRIDE | Varsayılan yöntemdir. Her özellik MR/PR'ında ve her yeni güven sınırında uygulanır. |
| LINDDUN GO | Kişisel veri işleyen veya taşıyan her değişiklikte devreye girer. |
| Attack Tree | Tekil ve yüksek değerli hedeflerde kullanılır ("bu anahtar sızarsa ne olur?"). |
| MITRE ATT&CK | Log ve alarm değişikliklerinde, tespit boşluklarında ve incident sonrası bulgularda kullanılır. |
| PASTA | Yalnızca büyük mimari değişikliklerde kullanılır. MR/PR ölçeği için fazla ağırdır. |
| DREAD | Puanlama aracı olarak kullanmıyoruz. Resmî ciddiyet derecesi CVSS'ten gelir. |

Sistemimizin güven sınırlarını (trust boundaries) bir kez tanımladık ve her incelemede aynı referans listesini kullanıyoruz.

- Dışarıdan gelen istek yüzeyi
- Kullanıcılar arası veri sınırı
- Kimlik doğrulama servisi (identity provider)
- Gerçek zamanlı kanal abonelikleri
- Dış sistemlere giden bağlantılar
- Servisler arası çağrılar
- Veri ve mesaj katmanı
- Gizli anahtar (secret) deposu

Değişiklik bu sınırlardan hiçbirine temas etmiyorsa STRIDE atlanabilir ve bu karar rapora işlenir.

#### Hafif Varyant: MR/PR Ölçeğinde

Hafif varyantta şu adımları izliyoruz.

1. Sınırı çiz. Bu değişiklik hangi güven sınırını geçiyor?
2. Varlıkları listele. Dokunulan veriyi hassasiyetine göre etiketle.
3. Sınır başına ilkeleri kontrol et ve her tehdide `T-01`, `T-02` gibi bir kimlik ata.
4. Sınır × STRIDE matrisini doldur.
5. Yalnızca kişisel veri varsa gizlilik (privacy) kontrolünü yap.
6. Bulguları yaz.
7. Karşı kontrolü uygula.

İlk üç adım her derin review'da taban olarak koşar. STRIDE matrisinde her kategori için soruları tek tek yanıtlıyoruz. Aşağıdaki sorular bir başlangıçtır ve her sistem kendi sorularını ekleyerek listeyi büyütür.

| STRIDE Kategorisi | Sorulan Sorular |
| --- | --- |
| S · Spoofing (Kimlik Taklidi) | Kimlik doğrulanmış oturumdan mı geliyor, yoksa istek gövdesinden mi? Servisler arası çağrılarda karşı taraf doğrulanıyor mu? Bir token farklı bir bağlamda tekrar kullanılabilir mi? |
| T · Tampering (Veri Kurcalama) | Mesaj bütünlüğü korunuyor mu? Sayısal hassasiyet ve işlem sırası bozulabilir mi? İstemciden gelen bir değer sunucuda yeniden hesaplanmadan mı kullanılıyor? |
| R · Repudiation (İnkâr Edilebilirlik) | Kim, neyi, ne zaman yaptı izi tutuluyor mu? Denetim kayıtları sonradan değiştirilebilir mi? Bu iz tek bir noktaya mı bağlı? |
| I · Information Disclosure (Bilgi İfşası) | Yanıtlar gereksiz veri alanları taşıyor mu? Hata mesajları iç detay sızdırıyor mu? Loglara gizli anahtar (secret) veya kişisel veri yazılıyor mu? Önbellek (cache) kullanıcılar arasında veri sızdırabilir mi? |
| D · Denial of Service (Hizmet Aksatma) | Hız sınırı (rate limit), kota ve geri basınç (backpressure) var mı? Sınırsız bellek veya sorgu tüketimine yol açan bir akış var mı? Bir kullanıcı ortak bir kaynağı tüketip diğerlerini aç bırakabilir mi? |
| E · Elevation of Privilege (Yetki Yükseltme) | Yetki kontrolü yalnızca girişte mi, yoksa her katmanda mı yapılıyor? Nesne ve alan seviyesinde ayrı ayrı denetleniyor mu (BOLA, IDOR)? Rol değişiklikleri hemen geçerli oluyor mu? |

Bu süreçte iki kural özellikle önemlidir. Birincisi, sessiz kabul yoktur. Bilinçli olarak üstlenilen her tehdit de yazılı olarak kaydedilir. İkincisi, karşı kontrol zorunludur. Yüksek veya kritik her bulgu için, o sorun varken kırmızı verecek bir test olup olmadığı kontrol edilir. Yoksa bulgunun yanına "test yok" notu düşülür.

Tehdit kimlikleri incelemenin (review) geri kalanına taşınır. Uygulama güvenliği lensi her `T-xx` için kontrolün kodda nerede olduğunu ya da olmadığını yazar.

Yeni bir modül ya da protokolde ise tam varyantı kullanıyoruz. Bu durumda ayrı bir tehdit modeli dokümanı ve test edilebilir iddialar listesi yazıyoruz. Bu doküman da bilgi tabanına girer ve sonraki incelemeler ona göre koşar.

> **Deneyimden.** Uzun soluklu bir inceleme sürecinde tehdit modelimiz katman katman büyümüştü. Her turda kapanan bulgunun notu yeni bir bölüme ekleniyor, ancak o bulguyu doğuran eski satır dokümanda kalıyordu. Kapanışta modeli baştan sona koda karşı taradık ve iddiaların büyük kısmının bayatladığını gördük. Bayat satırların çoğu da aslında birkaç gerçeğin farklı bölümlerdeki tekrarıydı. Dışarıdan yapılan bir inceleme bunların yalnızca küçük bir kısmını yakalamıştı. O günden beri modeldeki her olumsuz iddia ("yok", "taşımıyor", "hâlâ açık") kapanış aşamasında koda karşı tek tek yeniden doğrulanıyor.

Regülasyon tarafında da aynı yaklaşımı izliyoruz. Hangi regülasyonun geçerli olduğunu ezberden söylemiyoruz. İşin hangi ülkede yapıldığına, hangi faaliyeti ve hangi tür veriyi içerdiğine bakarak çıkarıyoruz. Bu çalışmanın çıktısı hukuki görüş ya da uyum kararı değildir. Yalnızca bize bilgi verir ve "şu yükümlülüğe dokunuyor, kod şurada karşılıyor ya da karşılamıyor" diyen bir tespit olarak kalır. Uyumlu olup olmadığımıza bu tespite bakan insan karar verir.

<a id="gate-map"></a>

### Kontrol Kapıları Haritası: Nerede Var, Nerede Bilerek Yok

Kontrol kapısı eklemek kolaydır. Zor olan, hangi kapının işe yaradığını, hangisinin ise yalnızca yavaşlattığını ayırt etmektir. Bu yüzden her kapı için aynı soruları sorduk. Bu kapı olmasaydı hangi hata sonradan yakalanamazdı? Kapı hangi durumda gereksiz yük olur? Cevaplar aşağıdaki tabloda.

| Kontrol Kapısı | Varlık Nedeni | Muafiyet ve Uygulama Koşulu |
| --- | --- | --- |
| Görev onayı | İncelemenin (review) referansını sabitler. Onaysız bir ajan görevi kendi kendini doğrular. | Görevi ajan da açabilir, otomatik de açılabilir. Onayı insan verir. |
| Tasarım teyidi | Yanlış niyetle yazılan kod sonradan yakalanamaz. | "Muafiyetler ve Kaçış Yolu" bölümündeki işler muaftır. |
| Güvenlik soruları | Güvenlik hatasının bedeli geri alınamayabilir. | Muafiyet yoktur. Bariz bugfix'te dahi sorulur. |
| Taslak (draft) spec | Taslak eğilimlerin kesin karar sanılmasını önler. | Yalnızca taslak konularda sorulur. Kabul edilmiş (Accepted) kararlar sorulmadan uygulanır. |
| Kapanış kontrolü | "Geçti" beyanı kanıt değildir. | Derleme (build) hatası ya da kırmızı test varsa iş bitmiş sayılmaz. Derleme uyarısı engel değildir. |
| Lokal review | Kalıntı kod ve kapsam kayması en ucuz bu aşamada yakalanır. | Muafiyet yoktur, her MR/PR öncesinde yapılır. AI bulgusu teyit edilmeden işlenmez. |
| Derin review | Tek bir gözün kaçırdığını farklı uzmanlık lensleri yakalar. | Muafiyet yoktur, kapsamı işin riskine göre büyür ya da küçülür. |
| Paylaşılan altyapı | Başka ürünlerle paylaşılan ortak kodun yerel bir ihtiyaç uğruna bozulmasını önler. | Onaylı sapma yalnızca üç şartla mümkündür. |
| Dışarıya yazma | Görünür ve geri alınamaz eylemleri denetler. | Kendi MR/PR'ındaki yanıtlar için onay istenmez. |
| Erteleme | "Sonra yaparız" en kolay kaçış yoludur ve bu kapı onu disipline eder. | Ortak kararla ertelenir, takip görevi otomatik açılabilir. |

Her kapı yazılı bir çıktı üretir. Bu çıktı onaylanan görev metni, seçilen tasarım, karar kaydı, erteleme gerekçesi ya da kabul edilen tehdit olabilir. Yazılı kaydı olmayan bir onay adımı kapı sayılmaz. Onay neye verildiyse o kayıtta durur ve sonraki iş ona göre kontrol edilir.

**Bilerek kapı koymadığımız alanlar da var.** Kendi MR/PR'ına gelen yorumları düzelten ajan her adımda insandan onay istemez. Doğrulanan bulguyu düzeltir, kapanış kontrollerinden geçer, commit ve push yapar ve her tartışma başlığına (thread) yanıtını yazar. Burada bir kapı olsaydı her inceleme turu bir bekleme darboğazına dönüşürdü. Dengeyi sağlayan mekanizma, tartışma başlıklarını kapatma yetkisinin yalnızca incelemeyi yapanda olmasıdır.

Model ve alt ajan seçiminde de sabit bir kural yoktur. Derin ya da riskli işte daha güçlü, mekanik işte daha hızlı bir model kullanılır. Eksik bir skill işi durdurmaz, ama görünmez de kalmaz.

![Her kapı yazılı bir çıktı üretir, insan yalnız vurgulu kutularda karar verir](../assets/diagrams/gate-map-tr.svg)

> **Kendi projenizde uygulayın.** Önce yalnızca üç kapı koyun. Bunlar "görevi insan onaylar", "yeni özellikte kod öncesi tasarım teyidi" ve "bitti demeden önce derleme ve test çıktısı" kapılarıdır. Her kapının yanına muafiyetlerini yazın. Muafiyeti yazılmamış bir kapı ya her yerde uygulanıp işi yavaşlatır ya da sessizce atlanır.

#### Tam Otomasyon ve İş Akışı Motorlarıyla Uyum

Bu yazıdaki kapılar, kanıt kuralları ve karar kayıtları, bir operatörün süreci sohbet ekranı üzerinden elle yönetmesine bağımlı değildir. Aynı yapı, sürecin tamamının bir sunucuda, bir iş akışı motoru (workflow engine) üzerinde otomatik koştuğu ve insana yalnızca karar noktalarında ulaşıldığı bir düzende de birebir çalışır. Kararın sohbetten, görev yorumundan, MR/PR yorumundan ya da bir onay bağlantısından gelmesi fark etmez. Önemli olan, o noktada kararı motorun değil insanın vermesi ve kararın kaydedilmesidir.

Böyle bir düzen dört şey ister ve dördü de bu yazıdaki kurallardan türer.

- **Tanımlı durma noktaları.** Kapılar tetikleyicisi, izin verdiği kararlar ve muafiyetiyle birlikte akışın içinde açıkça tanımlanır. Akış kapıya ulaştığında durur, durumunu (state) kaydeder ve karar gelince kaldığı yerden devam eder.
- **Karar paketi (decision package).** İnsana ham bir sohbet dökümü gitmez. Seçenekleri, etki alanını, riski, kanıt seviyesini ve geri alınabilirliği içeren yapısal bir çıktı (structured output) sunulur.
- **Karar kaydı.** Hangi kanaldan gelirse gelsin karar, ne olduğu, kimin verdiği, ne zaman ve hangi kanıtla verildiği bilgisiyle birlikte görev, ADR ya da MR/PR notu olarak bilgi tabanına işlenir.
- **Varsayılan kapalı.** Yanıt gelmezse hiçbir şey ilerlemez. Zaman aşımı otomatik onay anlamına gelmez, akış bekler.

Akış, insanın karar verdiği noktalarda durur. Bunlar görev onayı, yaklaşım seçimi, erteleme ve önceliği, dışarıya yazma ve merge onayıdır. "Bariz ve düşük riskli" durumda kapı devreye girmez. Ajan yazılı varsayımla geçer ve varsayım karar kaydına düşer.

Otomasyonun bir kazancı daha var. Bağımsız doğrulama elle yürütülen süreçte bir disiplindir, iş akışı motorunda ise yapının parçası olur. Puanlayıcıya gerekçeyi vermemek bir prompt kuralı olmaktan çıkar ve yapısal bir garantiye dönüşür.

Riski de açıktır. Kapılar çoğalırsa insan okumadan onaylar. Bu yüzden kapı sayısı az, karar paketi kısa ve kanıtlı olmalı, geri alınabilirlik de pakette yazmalıdır.

<a id="part-4"></a>

## Kısım 4 · Bulgu Kaybolmaz: Katmanlı Kod İncelemesi (Review) ve Kanıt Disiplini

Kod üzerinde çalışırken halüsinasyon belirli biçimlerde ortaya çıkar. Ajan okumadığı kodu tahmin eder, çalıştırmadığı testi geçti diye yazar, olmayan bir kaynağı varmış gibi aktarır. Bunu tamamen ortadan kaldıran bir süreç yok. Bu yazıdaki kurallar halüsinasyonun nedenlerini azaltır, çünkü ajan tahmin etmek yerine okur. Kalanını da kanıt seviyesi, bağımsız puanlama ve kaynağından doğrulamayla koda girmeden yakalar.

Kod incelemesini (review) tek seferlik bir onay adımı olarak görmüyoruz. Bir değişiklik, yazıldığı andan ana dala dahil edilmesine (merge) ve hatta sonrasına kadar farklı katmanlardan geçer. Her katman, bir öncekinin gözden kaçırabileceği bir şeyi yakalamak üzere tasarlanmıştır. Derin review katmanı, her biri tek bir konuya bakan lenslerden oluşan çok lensli (multi-lens) bir review'dur. Güvenlik review'u da bu lenslerden biridir.

| Katman | Ne Zaman Çalışır? | Neyi Yakalar? |
| --- | --- | --- |
| **1 · Kapanış Kontrolleri** | Kod yazılırken, "bitti" demeden önce | Derlenmeyen kod, kırmızı testler, kapsam dışına taşan değişiklikler |
| **2 · Lokal Review** | Her değişiklikte, MR/PR açılmadan önce | Kalıntı kodlar, kapsam kayması, kontrol listesi (checklist) ihlalleri, gereksinimden sapmalar |
| **3 · Derin Review** | Her işte, MR/PR üzerinde (kapsamı riske göre ayarlanır) | Farklı açılardan bakan ajanların bulguları (yapı, güvenlik, iş kuralı, testin gerçekliği) |
| **4 · Gelen Yorum Triyajı** | MR/PR'a inceleme yorumları geldiğinde | Gerçek, karar gerektiren, geçersiz ve mekanik bulguların ayrıştırılması |
| **5 · Yeniden Review Turu** | Düzeltme commit'lerinin ardından | Bulguların gerçekten giderildiği ve düzeltmelerin yeni bir sorun çıkarmadığı |
| **6 · Kapanış Denetimi** | "Bulguları kapattım" denildiğinde | Kapatıldığı söylenen ama açık kalan bulgular ve atlanan maddeler |
| **7 · Periyodik Sistem Geneli Denetim** | Belirli aralıklarla ve büyük fazlardan önce | Tek tek değişikliklerde görünmeyen birikmiş sapmalar, tekrar eden desenler ve bayat dokümanlar |

### Review Döngüleri

Bu katmanlar doğrusal bir hat üzerinde değil, yinelemeli döngüler (iterative loops) halinde işler. Lokal review de derin review de kendi içinde döner. Lokal review bir bulgu tespit ettiğinde iş yeniden kodlama adımına döner, değişiklik düzeltilir ve lokal review tekrar çalışır. Derin review ise MR/PR açıldıktan sonra geliştiricinin makinesinde, izole bir çalışma alanında (worktree) çalışır. Gerçek bir bulgu düzeltildiğinde yeni bir inceleme turu başlar. Bu turda yalnızca "düzeldi mi" diye bakmıyoruz, yeni gelen kodu da baştan inceliyoruz. Karar gerektiren bir bulgu düzeltme değil, insanın verdiği bir karar kaydı üretir. Döngü, yeni kritik bulgu çıkmayana ve açık kalan her bulgu için bir karar verilene kadar sürer.

![İnceleme (review) düz bir çizgi değil: lokal ve derin inceleme kendi içinde döner](../assets/diagrams/review-loops-tr.svg)

Periyodik sistem geneli denetimler bu döngülerin dışında kalır ve diff'e bağlı olmadan çalışır.

### Lokal Review

Lokal review'u her MR/PR öncesinde, her seferinde aynı sabit sırayla uyguluyoruz.

1. Kapanış kontrolleri çalıştırılır.
2. Diff baştan sona satır satır okunur ve kalıntılar temizlenir.
3. Kontrol listesi (checklist) üzerinden geçilir.
4. Veritabanı migration kontrolü yapılır.
5. Değişiklik gereksinimle karşılaştırılır.

Yazar diff'i kendisi okur, AI review'unu da her seferinde çalıştırır. Bir AI bulgusu teyit edilmeden işleme alınmaz ve MR/PR'a ham haliyle yapıştırılmaz. AI'a verdiğimiz bağlamı dar tutuyoruz, değişen dosyalar ve ilgili referans yeterli oluyor.

### Derin Review: Hedef, Kapsam ve Kanıt Eksenleri

Derin review üç bağımsız eksen üzerine kuruludur. Bunlar **hedef** (neyin incelendiği), **kapsam** (scope, hangi alanlara bakıldığı) ve **kanıt seviyesi** (nasıl doğrulandığı). Hedef ve kapsam bu bölümde, kanıt seviyesi lenslerden sonra anlatılıyor.

| Hedef Grubu | Örnekler | Ayırt Edici Kural |
| --- | --- | --- |
| **Kod** | Açık MR/PR, birbirine bağlı MR/PR'lar, yeni commit sonrası tur, kapanış denetimi, bot yorumları | İkinci turda yeni gelen kod da baştan incelenir. Bot yorumları körü körüne uygulanmaz. |
| **Tasarım** | Spec incelemesi, fizibilite, threat-model-first, kötüye kullanım (abuse) analizi | Her kötüye kullanım senaryosunun yanında "bugün canlı ortamda mümkün mü?" sütunu yer alır. |
| **Gerçeklik** | Canlı sistem doğrulaması, veri analizi, kesinti (incident) teşhisi | Her hipotez ölçüm sonuçlarıyla "elendi", "doğrulandı" veya "kök neden" olarak işaretlenir. |
| **Yönetim** | Modül ya da sistem geneli denetimler, birden çok review raporunu birleştirme | Tekrarlanan ve yeni bulgular sayıyla ayrıştırılır, sayım denetlenebilir tutulur. |

Kapsam (scope) `kod`, `güvenlik`, `gerçeklik` ve `tam` seçeneklerinden biri ya da bunların birleşimidir. Seçilmeyen bir alanda ciddi bir sorun görürsek onu da raporluyoruz, seçilen alanların ise hepsine eksiksiz bakıyoruz.

> **Deneyimden.** Başlangıçta "gerçeklik" kapsamımız yoktu. Geçmişteki paralel review'ların hiçbiri testlerin gerçekten çalışıp çalışmadığını denetlemiyordu. Bir MR/PR'da CI hattının hiç test çalıştırmadığını tesadüfen fark ettik. O günden beri testleri bağımsız olarak çalıştırıyoruz ve "test var" ile "test koruyor" arasındaki farkı ayrı bir lensle sorguluyoruz.

#### Scope Seçimi Zorunlu Tabanı Daraltmaz

Kapsam (scope) modeline ilk geçtiğimizde, daha önce her derin review'da zorunlu olan kontrolleri farklı kapsamlara dağıtmıştık. Ancak finansal hesaplama içeren bir değişiklik yalnızca "güvenlik" kapsamıyla incelendiğinde sayısal hassasiyet kontrollerinin atlandığını gördük. Bunu önlemek için diff'in içeriğinden türeyen zorunlu bir taban tanımladık. Kapsamı insan seçer, taban ise diff'in içeriğine göre kendiliğinden devreye girer.

| Diff İçeriğinde Şu Varsa | Kapsam Seçiminden Bağımsız Olarak Denetlenir |
| --- | --- |
| **Herhangi bir kod değişikliği** | Dil ve framework idiyomları, ölü kod, gereksiz katman, aşırı soyutlama |
| **İş mantığı değişikliği** | Null ve boş değerler, zaman dilimi (timezone) farkları, sayısal hassasiyet, kısmi işlemler, tekrar denemede çift işlem, sıra dışı olay, idempotent tekrar |
| **Kişisel ya da hassas veri, saklama, loglama** | Regülasyon etki analizi |
| **Durum yazan kod, consumer, zamanlanmış iş** | Ölçeklenebilirlik, yarış durumları (race condition), idempotency, çoklu örnek (multi-instance) güvenliği |
| **Migration, konfigürasyon, deploy** | Ortam farkları ve dolu veritabanı üzerinde güvenli çalışma |

#### Her Derin Review'da Cevaplanan Altı Soru

1. Bu değişiklik neden yapıldı ve ardındaki gerçek ihtiyaç ne?
2. Başka nasıl yapılabilirdi ve neden bu yol seçildi?
3. İş tarafında ne anlama geliyor, yani kullanıcıyı, iş kuralını ya da uyumu nasıl etkiliyor?
4. Bu bir yama mı, yoksa bir tasarım mı?
5. Yapılmayan ne var?
6. Ertelenen her madde hangi ölçüte göre ertelendi?

#### Dört Review İlkesi

| İlke | Açıklaması |
| --- | --- |
| **İ1 · Kanıt Çalışan Koddan ve Onun Çıktısından Gelir** | Kod satırı, komut çıktısı, test sonucu ve canlı gözlem kanıttır. Kod yorumları, TODO notları, test adları, commit mesajları, MR/PR açıklaması, geliştiricinin cevabı ve dokümanlar yalnızca birer iddiadır. Bir testin adı belirli bir davranışı vaat ederken gövdesi başka bir şeyi sınayabilir. |
| **İ2 · Önce Olması Gereken, Sonra Yapılan** | Diff okunmadan önce gereksinime, spec'e, ADR'lere ve güncel dış kaynağa (link, tarih, sürüm) bakılarak olması gereken ideal durum kısaca yazılır. Diff'i önce okuyan ajan, mevcut kodu ideal kabul etme eğilimine girer. |
| **İ3 · Tekrar Eden Kalıcı Çözüm İster** | Aynı yama üçüncü kez karşımıza çıkıyorsa, bu artık bir tasarım bulgusudur. |
| **İ4 · Çözüm Önce Eldekinde Aranır** | Kısım 2'deki "önce eldeki çözüm" sırası review'da da aranır. Yeni kod yazmak son seçenektir. |

### Lensler, Bağımsız Puanlama ve Kanıt Seviyeleri

Tek bir ajana "her şeye bak" demek yüzeysel ve dağınık sonuçlar üretiyordu. Bunun yerine review'u, her biri dar ve net bir görev tanımına sahip lenslere böldük. Lens, değişikliğe yalnızca belirli bir konu açısından bakan ve görevi o konuyla sınırlı olan bir review ajanıdır. Güvenlik lensi yalnızca güvenliğe, doğruluk lensi yalnızca hesaplamaya bakar. Her lens ayrı bir ajanda çalışır. Lens sayısını kapsam (scope) değil, diff'in tetiklediği alanlar belirler. Küçük diff'lerde bazı lensleri tek ajanda birleştirebiliyoruz ve bu kararı gerekçesiyle rapora yazıyoruz.

| Lens | Görev Tanımı |
| --- | --- |
| **güvenlik / tehdit** | İlk sırada çalışır, tehdit modelini çıkarır ve tehdit kimliklerini (`T-xx`) atar. |
| **güvenlik / appsec** | Her `T-xx` tehdidi için kontrolün kodda nerede olduğunu ya da olmadığını yazar. |
| **güvenlik / uyum** | İşten yola çıkarak ilgili regülasyonu belirler ve araştırır. |
| **güvenlik / security-review** | Kör inceleme yapar. Yalnızca diff'i ve bulgu şemasını görür. Tehdit modelini, diğer lenslerin çıktısını, gereksinimi ve MR/PR açıklamasını görmez. |
| **kod / yapı** | Katman sınırları, konvansiyon uyumu, kod kalitesi ve "yama mı tasarım mı" analizi |
| **kod / doğruluk** | Hesaplama doğruluğu, işlem sırası, idempotency, kısmi işlem ve sınır durumlar (edge cases) |
| **kod / sessiz hata** | Yutulan istisnalar (swallowed exceptions), sessiz geri dönüşler (fallback) ve loglanmayan tekrar denemeleri |
| **iş** | Gereksinimdeki ve spec'teki iş kurallarını alır, davranışın kodda uçtan uca karşılandığını doğrular. |
| **gerçeklik / test** | Testleri bağımsız olarak çalıştırır, CI'ın gerçekten çalıştığını doğrular. |

Her derin review'da bir iş lensi açıyoruz, çünkü kod doğru çalışıp onaylanan gereksinimi karşılamıyor olabilir. security-review lensine ise bilerek eksik bilgi veriyoruz. Bu, bağımsız doğrulamanın review'daki karşılığıdır.

<a id="independent-scoring"></a>

#### Bağımsız Puanlama (Independent Scoring)

Bulguyu üreten ajan kendi bulgusunu doğrulamaz. Her lensin bulgularını, o lensin gerekçesini görmeyen bağımsız bir puanlayıcıya aktarıyoruz. Puanlayıcının neyi görüp neyi görmediği bellidir. Şunları görür.

- Bulgunun iddiası
- dosya:satır kanıtı
- Diff
- İlgili kural

Şunları görmez.

- Bulguyu yazan lensin gerekçesi
- Yazarın MR/PR açıklaması ve commit mesajları
- Diğer lenslerin sonuçları

Puanlayıcı her bulguya aşağıdaki beş puandan birini verir, ara değer yoktur.

| Puan | Anlamı |
| --- | --- |
| **0** | Hafif bir incelemede dahi çöküyor, yanlış alarm (false positive) |
| **25** | Gerçek olabilir ama doğrulanamadı |
| **50** | Kod okunarak doğrulandı |
| **75** | Doğrulandı ve tetiklendiği gösterildi |
| **100** | Kesin, kanıt doğrudan gösteriyor |

Yönlendirme rubriğin basamaklarını izler.

- 75 ve üstü alan (doğrulanmış ve tetiklendiği gösterilmiş) bulgu MR/PR üzerine satır yorumu olarak düşülür.
- 50 alan (yalnızca kod okunarak doğrulanmış) bulgu raporda kalır.
- 25 alan (doğrulanamamış) bulgu "doğrulanamadı" notuyla raporda kalır, neyin denendiği ve neden doğrulanamadığı da yazılır.
- 0 alan (çürütülmüş) bulgu gerekçesiyle "yanlış pozitif" bölümüne yazılır ve çürütme `dosya:satır` ile gösterilir.

Puan ile ciddiyet (severity) ayrı şeylerdir. Ciddiyet bulgunun yaratacağı zararı, puan ise bulgunun ne ölçüde kesin kanıtlandığını ifade eder. Bu yüzden bir istisnamız var. Yüksek ya da kritik ciddiyetteki bir bulgu düşük puan (0 ya da 25) aldı diye yukarıdaki yönlendirmeyi hemen uygulamıyoruz. Bulguyu önce, mümkünse farklı bir modelle, ikinci kez puanlıyoruz ve yönlendirmeyi ikinci puana göre yapıyoruz.

Doğrulanmış ama diff'ten önce de var olan bir sorun ("miras") 75 ve üstü aldıysa yine satır yorumu olarak düşülür, ama "miras" diye işaretlenir. Bu MR/PR'da düzeltilmesini beklemiyoruz. Ertelenmesine ve önceliğine insan karar verir ve bulgu bir takip görevine (task) bağlanır.

Lens raporlarını ana raporda birleştirdikten sonra ana oturum lens raporlarına değil, diff'in kendisine yeniden bakar. Hiçbir lensin görev tanımına girmeyen ya da iki lensin arasına düşen bir şey olup olmadığını arar.

Review raporlarını kalıcı ve ekibin ulaşabildiği bir yerde saklıyoruz. Bu raporları belirli aralıklarla topluca tarayıp kural çıkarıyoruz. Kapsam modeli de puan eşiği de bu taramalardan geldi.

<a id="evidence-level"></a>

#### Kanıt Seviyesi (Evidence Level)

| Kanıt Seviyesi | Doğrulama Yöntemi |
| --- | --- |
| **Okuma** | Çalışan kod okundu ve muhakemeyle sonuca varıldı. |
| **Statik** | Grep, derleyici, analizör ya da araç çıktısıyla teyit edildi. |
| **Ölçüm** | Test çalıştırıldı, sorgu planı alındı veya benchmark yapıldı. |
| **Canlı** | Gerçek servis ya da veritabanı üzerinde doğrulandı. |

Kanıt seviyesinin yanında, bulgunun kesinlik derecesini gösteren bir belirsizlik ölçeği de kullanıyoruz. Ölçek kesinden spekülatife doğru `Confirmed` (kesinleşmiş), `Likely` (muhtemel), `Possible` (olası) ve `Speculative` (spekülatif) basamaklarından oluşur. Ölçüm gerektiren bir iddia ölçülmeden "doğrulandı" olarak işaretlenmez.

![Derin inceleme (deep review) üç bağımsız eksende tanımlanır](../assets/diagrams/deep-review-axes-tr.svg)

### Rapor Kapanışı, Bulgu Sınıflandırması ve Periyodik Denetimler

#### Raporun Kapanışı

Her derin review raporunu sekiz zorunlu blokla tamamlıyoruz.

1. Teyit edilen olumlu noktalar
2. Taranıp bulguya rastlanmayan alanlar ve nereye bakıldığı
3. Yanlış pozitif olarak elenen maddeler
4. Neyi doğruladım, neyi doğrulamadım dökümü
5. Aksiyon listesi ve erteleme gerekçeleri
6. Süreç metrikleri (lens sayısı, süre, çalışan araçlar)
7. Talep izleme (istenen her madde ve karşısında ne olduğu)
8. Lens raporları ile ana rapor arasındaki tutarlılık kontrolü

Rapor yazarken sıfat yerine sayı veriyoruz, her iddiayı bir `dosya:satır` referansına bağlıyoruz ve aynı kök nedeni yalnızca bir kez anlatıyoruz.

#### Bulgular Nasıl Sınıflandırılır ve Ertelenir?

Gelen bir review'u işlerken önce aynı yorumun tekrar edip etmediğine ve review'un bayat bir commit'e bakıp bakmadığına bakıyoruz. Ardından her bulguyu dört etiketten biriyle sınıflandırıyoruz.

- **R**: gerçek bulgu (real)
- **D**: karar gerektirir (decision). Kod değişikliği değil, yazılı bir karar kaydı üretir
- **X**: geçersiz (invalid)
- **M**: mekanik düzeltme (mechanical)

Ciddiyeti (severity) gerekçesiz yazmıyoruz ve mümkünse bir zaman kapısına bağlıyoruz. Bu kapı merge öncesi, deploy öncesi, canlıya çıkış öncesi ya da ayrı bir görev (task) olabilir. "Bu haliyle canlı ortama çıkmamalı" denilen hiçbir bulgu ertelenmez, düzeltilir.

**Erteleme (deferral)** kararı yalnızca şu sekiz gerekçeden birine dayanabilir.

- Kontrat değişikliği gerekiyor
- Ürün kararı bekleniyor
- Miras (bu değişiklikten önce de vardı)
- Geç turda düzeltmek riskli
- Başka bir ekibin sorumluluğunda
- Kendi başına ayrı bir iş
- Backlog'da zaten kayıtlı
- Bilinçli olarak ayrı MR/PR

Her gerekçe tipinin kendi kanıtı vardır. Örneğin "miras" için git geçmişini, "başka bir ekibin sorumluluğunda" için bir linki gösteriyoruz. "Zaman alır" ya da "eforu yüksek" gibi ifadeleri gerekçe kabul etmiyoruz. Her ertelemeyi bir takip görevine bağlıyoruz. Görev otomatik de açılabilir, ama ne kadar önemli olduğuna ve ne zaman yapılacağına insan karar verir.

> **Deneyimden.** Bir kapanış denetiminde, ertelenmiş birkaç bulgunun gerekçesi için kanıt istedik. Gerekçeler "başka dokümanın işi", "miras" ve "kontrat değişikliği gerekiyor" idi. Kanıt istendiğinde hepsi çürüdü. Okununca makul geliyorlardı, ama dayandıkları olgu kontrol edilmemişti. O günden beri bir gerekçenin dayandığı öncülü de bir iddia sayıyoruz.

![Bulguyu üreten ajan kendi bulgusunu doğrulamaz](../assets/diagrams/finding-lifecycle-tr.svg)

#### Periyodik Sistem Geneli Denetimler

Değişiklik bazlı review yalnızca diff'e bakar. Oysa bazı sorunlar tek bir değişiklikte görünmez. Aynı desenin modüller arasında farklı uygulanması, yavaş yavaş biriken sapma, bayatlamış dokümanlar ve kural metniyle kodun birbirinden kopması bunlardandır. Bu sorunlar için belirli aralıklarla ve büyük fazlardan önce ayrı denetimler çalıştırıyoruz. Bu denetimler diff'e bağlı değildir ve bir modülü ya da sistemin tamamını derinlemesine inceler.

Bu denetimlerde yalnızca var olana değil, yapılmayana da bakıyoruz. Denetimleri genellikle çok ajanlı bir workflow olarak çalıştırıyoruz. Workflow, birden çok ajanı bir betikle (script) yöneten yapıdır ve Kısım 5'te anlatılıyor. Her ajan farklı bir alana ya da açıya bakar ve her bulgu, onu çürütmeye çalışan ayrı bir ajandan geçer. Çıktılar doğrudan kurala dönüşmez. Hangisinin kontrol listesi maddesi, ADR ya da görev olacağına bir insan karar verir.

#### Sürecin Kendi Kendini Doğrulaması (Meta-Testing)

Review sürecimizde bir lensi, puanlama kuralını ya da kontrol kapısını değiştirdiğimizde yeni süreci, bulgularını zaten bildiğimiz geçmiş bir MR/PR üzerinde kör test olarak çalıştırıyoruz. Yani o bulguları ajana göstermiyoruz. Ajana yalnızca hedef commit'in arşivini ve süreç dokümanlarını veriyoruz, o MR/PR'a ait raporları ve yorumları ise erişime kapatıyoruz. Bilinen bulguların yakalanıp yakalanmadığını ve maliyeti kayda geçiriyoruz.

### Üç Nitelik, Tek Hedef

"Kayıpsız" yaklaşımımızın arkasında üç ayrı nitelik yatar. Üçü aynı şey değildir ve ikisi mevcutken üçüncüsü eksik kalabilir.

| Nitelik | Yanıtladığı Soru | Tek Başına Neden Yetmez? |
| --- | --- | --- |
| **Kanıta Dayalı** (evidence-based) | Bu doğru mu? | Doğrulanmış bir karar sohbet geçmişinde kalır ve ertesi oturumda yoktur. Kanıt üretilmiş ama yitirilmiştir. |
| **İzlenebilir** (traceable) | Nereden geldi, kim, neden ve ne zaman karar verdi? | Commit mesajı ve MR/PR açıklaması her adımı anlatır ama iddia doğru değildir. İz vardır ama kanıt yoktur. |
| **Kayıpsız** (lossless) | Yarın hâlâ burada mı ve bulunabiliyor mu? | Tehdit modeli hiçbir satır silinmeden büyür ve bayat iddialar kanıt gibi taşınır. Hiçbir şey kaybolmamıştır ama kanıtın niteliği düşmüştür. |

Dört "kaybolmayan" (bağlam, davranış, karar, bulgu) neyi koruduğumuzu, bu üç nitelik ise nasıl koruduğumuzu anlatır. Bir bulgu kanıtıyla, kaynağıyla ve bulunabilir biçimde durmalıdır.

#### Kanıtın Niteliği (Evidence Quality)

Kanıtın dört boyutuna bakıyoruz.

1. **Seviye.** Okuma, statik, ölçüm ya da canlı. Ölçüm gerektiren bir iddia ölçülmediyse "doğrulandı" demiyoruz.
2. **Güncellik.** Eski bir kanıtı bugün de geçerli saymıyoruz. Review kapanırken her olumsuz iddiayı ("yok", "hâlâ açık") koda bakarak yeniden doğruluyoruz.
3. **Bağımsızlık.** Doğrulamayı, üretenin gerekçesini görmeyen biri yapar.
4. **Kapsam dürüstlüğü.** "Neyi doğrulamadım" bölümü yazılmadan bir raporu tamamlanmış saymıyoruz.

> **Kendi projenizde uygulayın.** Bugünden itibaren review raporlarınıza iki basit alan ekleyin. Her bulgunun yanına kanıt seviyesini (okuma, statik, ölçüm, canlı), raporun sonuna da *"neyi doğrulamadım"* bölümünü koyun. İkisi de ucuzdur ve anlatı ile kanıt arasındaki farkı hemen görünür kılar. Ardından ayda bir, diff'e bağlı olmayan bir modül denetimi çalıştırın.

<a id="part-5"></a>

## Kısım 5 · Bireysel Çalışmadan Ekip Ölçeğine: Herkesin Ajanı Aynı Kurallarla Çalışsın

Buraya kadar anlatılan yapı tek bir geliştiricide de çalışır. Bu kısım aynı yapının birden çok kişi ve ajanla nasıl işlediğini anlatır. Önce ajanları nasıl düzenlediğimizi, sonra workflow'ları ve araştırma ajanlarını, en son paylaşılan altyapıyı ve ekibe dağıtılan ayarları ele alıyoruz.

### Neden Sabit Rol Ajanları Kullanmıyoruz?

Yaygın yaklaşımlardan biri, organizasyon şemasını ajanlara kopyalamaktır. Bu düzende analist ajan gereksinimi yazar, mimar ajan tasarlar, geliştirici ajan kodlar, test ajanı test eder, denetçi ajan inceler ve iş bu hat boyunca devredilir. Biz bu yolu bilerek seçmedik. Kararımızın sebepleri kendi ihtiyaçlarımızdan çıktı.

1. **İşlerimiz tek tipte değildir.** Sabit bir üretim hattı tek bir iş tipine, yani yeni özellik geliştirmeye göre kurulur. Günlük pratiğimizde ise bugfix, kesinti (incident) teşhisi, regülasyon araştırması, spec incelemesi ve yorum triyajı gibi çok farklı işler var. Bir kesinti teşhisinde "mimar ajan" rolüne ihtiyaç duyulmaz. Yönlendirmeyi rollere göre değil, işin türüne göre yapıyoruz. Bunun için skill eşleme tablosunu ve review hedef kataloğunu kullanıyoruz.
2. **Gerekli uzmanlığı diff belirler.** Hesaplama yoksa doğruluk lensi açılmaz, kişisel veri yoksa gizlilik (privacy) geçişi yapılmaz. Sabit bir ajan kadrosu ya her işte bütün rolleri çalıştırarak maliyeti büyütür ya da bir rolü eksik bırakır.
3. **Mimari karar bir ajana devredilemez.** Bir "mimar ajan" kurmak, bir ajanın ürettiği tasarımı başka bir ajanın onaylaması demektir. Bu da kendi kendini doğrulamanın farklı bir biçimidir. Bizde seçenekleri ajan hazırlar, seçimi geliştirici yapar ve kalıcı kararlar ADR olarak insan onayıyla kayda geçer.
4. **Devir teslimlerde bağlam kaybolur.** Rol hattında her ajan bir öncekinin özetinden başlar ve her adımda küçük kayıplar birikir. Biz bağlamı geliştiricinin ana oturumunda ve bilgi tabanında tutuyoruz. Alt ajanları görev bazlı açıyoruz, ama ürettikleri her şey yazılı kalıyor. Onaylananlar bilgi tabanına, raporlar kanıt arşivine giriyor (Kısım 1).
5. **İhtiyacımız olan rol değil, bağımsızlıktır.** Review'da ihtiyacımız olan şey, yazarın gerekçesini görmeyen bir gözdür. Sabit bir hatta ajanlar birbirinin çıktısı üzerine inşa eder. Bizde ise bazı ajanlar bilerek birbirini görmez.
6. **Küçük bir ekibe büyük bir organizasyon şeması gerekmez.** Ekibimizdeki her geliştirici kendi işinin hem tasarımcısı hem de geliştiricisidir. Ajan yapısını büyük bir şirketin rol şemasına göre kurmak, gerçekte var olmayan bir iş bölümünü taklit etmek olurdu.

Bizim yapımızda sabit olan ajan rolleri değil, kurallardır. Bu kurallar hangi kapının nerede durduğunu, neyin kanıt sayıldığını, kararı kimin verdiğini ve hangi ajanın neyi görmemesi gerektiğini söyler.

Bu tercihimiz, sonradan okuduğumuz bulgularla da örtüştü. [Cognition](https://cognition.com/blog/multi-agents-working) 2026'da şunu yazdı. Çok ajanlı sistemler bugün en iyi, yazma işi tek bir ajanda kaldığında ve diğer ajanlar eylem değil analiz ve öneri kattığında çalışıyor. ACL 2026'da sunulan [E2EDev](https://aclanthology.org/2026.acl-long.1618/) çalışmasında, sıfırdan web uygulaması üretiminde test edilen çok ajanlı framework'ler birçok ayarda tek ajanlı yaklaşımın gerisinde kaldı. Sistem komutuna (system prompt) eklenen rol kimliği (persona) de açık kaynak modellerle yapılan deneylerde olgusal sorularda doğruluğu artırmıyor ([Zheng ve diğerleri, 2024](https://arxiv.org/abs/2311.10054)).

![Sabit rol hattı yok: bağlam ana oturumda, karar geliştiricide, çıktı repoda](../assets/diagrams/agent-structure-tr.svg)

### Workflow'lar ve Araştırma Ajanları

Ajanları her işte aynı biçimde kullanmıyoruz. Hangi işte hangi yapıyı kurduğumuz aşağıdaki tabloda.

| İş Türü | Uygulanan Yapı | Gerekçe |
| --- | --- | --- |
| Özellik geliştirme, bugfix, refactor | Tek ana oturum | Bağlam sürekliliği korunur ve insan kapıları akışın içindedir. |
| Geniş kod taraması, çağıranları bulma | Alt ajan | Ana oturumun bağlamı dosya dökümleriyle dolmaz. |
| Onaylı planın bağımsız adımları | Paralel alt ajanlar | Plan onaylıdır, adımlar bağımsızdır. |
| Derin review | Lens alt ajanları + puanlayıcı | Lens kümesi diff'e göre değişir, birleştirmeyi ana oturum yapar. |
| Geniş araştırma, periyodik sistem geneli denetim | Workflow | İş tek bir bağlama sığmayacak kadar geniştir ve her iddia bağımsız doğrulanır. |

Bu yazıda **workflow**, genel anlamdaki iş akışı demek değildir. İş döngüsü (work loop, Kısım 3) ajanın okuyup uyduğu yazılı kurallardır. Workflow ise birden çok ajanı sırayla ya da aynı anda çalıştıran bir koddur, yani önceden yazılmış bir betiktir (script). Hangi ajanın ne zaman çalışacağına, hangi sonucun hangi doğrulamadan geçeceğine ve neyin sentezleneceğine ajan değil, bu kod karar verir. Tipik bir workflow'da önce farklı kaynak gruplarına bakan araştırmacı ajanlar çalışır. Ardından bir karşılaştırma aşaması gelir. Sonra şüpheci bir ajan (skeptic agent) her iddiayı çürütmeye çalışır. En sonda sentez, bir eksiklik eleştirmeni ve revizyon yer alır. Tamamlanan her ajan çağrısı bir journal'a yazıldığı için, yarıda kesilen bir workflow kaldığı yerden devam edebilir.

> **Deneyimden.** Kendi pratiğimizi dış kaynaklarla karşılaştırmak için onlarca ajandan oluşan bir araştırma workflow'u çalıştırdık. Karşılaştırma onlarca bulgu üretti. Ardından her bulguyu, repoyu ve kaynağı kendisi açıp denetleyen şüpheci bir ajana verdik. Bulguların hiçbiri ilk haliyle geçemedi. Kimi abartılmış, kimi iki ölçümü tek sayıda birleştirmiş, kimi kaynağı yanlış atfetmiş, kimi de zaten var olan bir kontrolü görmemişti. Araştırmanın gerçek değeri bu doğrulama aşamasında ortaya çıktı.

Workflow'u şu üç durumda kullanmıyoruz.

- İnsan kararı gereken işler. Script bir kapıda durup bekleyebilir, ama kararı insanın yerine veremez.
- Baştan sona aynı bağlamı gerektiren işler (özellik geliştirme ve bugfix gibi). Workflow'daki her ajan yalnızca kendisine verilen görevi bilir, önceki konuşmayı ve alınan kararları görmez.
- Küçük işler. Çok sayıda ajan çalıştırmanın maliyeti işin kendisinden büyük olur.

**Araştırma ajanlarını**, "önce olması gereken" ilkesinin gerektirdiği her yerde ve baştan sona araştırma olan işlerde açıyoruz. Fizibilite, regülasyon çerçevesi, karşılaştırma, kötüye kullanım analizi ve kesinti teşhisi bunlara örnektir. Bu ajanlar için kurallarımız şöyle. Önce resmî kaynağa gidilir ve her kaynak link, erişim tarihi ve sürümle künyelenir. Her araştırmacı dar ve ayrık bir görev alır ve hiçbiri ötekinin sonucunu görmez. Araştırma çıktısı bir iddiadır. Önce doğrulanır, sonra arşive yazılır. Onu bilgi tabanına taşıyıp taşımamaya ise bir insan karar verir.

![Ham ajan çıktısı ancak insan kararıyla ajanın okuduğu bağlama girer](../assets/diagrams/knowledge-base-promotion-tr.svg)

Ajanların ürettiği hiçbir şey, insan kararı olmadan ajanların her işte okuduğu bağlama girmez. Reddedilen öneri ise arşivde kalır ve kaybolmaz.

### Paylaşılan Altyapı ve Paralel Çalışma

Birden fazla ürünün ortak kullandığı altyapı kodu (framework katmanı, ortak kütüphaneler, ortak servis bileşenleri), tek bir projede yapılan küçük bir değişiklik yüzünden bütün ürünleri etkileyebilir. Bu alan ajan için tehlikelidir, çünkü ajan ihtiyaç duyduğu şeyi en yakın yerde değiştirmeye eğilimlidir ve o yerin paylaşıldığını bilmez. Bu nedenle paylaşılan altyapıyı ayrı kurallarla koruyoruz.

- **Salt okunur statüsü.** Paylaşılan altyapı repomuzda, kaynağından alınmış bir kopya olarak durur ve doğrudan değiştirilmez. Projeye özgü ihtiyaçları projenin kendi katmanında çözüyoruz.
- **Önce eldeki çözüm.** Yeni bir şey yazmadan önce ilk baktığımız yer paylaşılan altyapıdır. İhtiyaç duyulan şey çoğu zaman orada zaten mevcuttur.
- **Sağlayıcıdan bağımsız çekirdek.** Paylaşılan altyapıda belirli bir dış sağlayıcıya ya da entegrasyona özel dallanma yazılmaz. Sağlayıcıya özgü her şey kendi modülünde durur.
- **Üç şartla bilinçli sapma.** Bazen bir sorun projenin kendi katmanında ya da bir ayarla (config) çözülemez ve başka ürünlerle ortak kullanılan altyapının kendisinde yapısal bir değişiklik gerektirir. Bu durumda "dokunulmaz" kuralını gevşetmedik, bunun yerine bir karar kaydına bağlı bir istisna tanımladık. Sapma için önce geliştiricinin açık onayı gerekir. Onaydan sonra şu üç şartı birlikte arıyoruz.
  - Değişen kodda sapmayı işaretleyen sabit bir marker
  - Karar kaydının dosya tablosunda bir satır
  - Sapmayı koruyan bir guard test
- **Senkron güncelleme incelemesi.** Paylaşılan altyapı kaynağından güncellendiğinde ayrı bir review çalıştırıyoruz. Bu review, açık bulgularımızdan hangilerinin kaynakta kapandığını ve sapmalarımızın korunup korunmadığını denetler. Sapma kaybolduysa guard test kırmızıya döner.

<a id="agent-settings"></a>

#### Dağıtılan Ajan Ayarları (Distributed Agent Settings)

Yapının ekipte aynı şekilde çalışması için dokümanları paylaşmak yetmez, ajanı çalıştıran kurulumun da aynı olması gerekir. Hangi eklentilerin (plugin) açık olduğu, hangi izinlerin verildiği ve hangi skill'in hangi işte çağrıldığı bu kurulumun parçasıdır. Bu yüzden yalnızca dokümanları değil, bu ayarları da ekibe dağıtıyoruz. Böylece her geliştiricinin ajanı aynı kapılarla ve aynı skill tablosuyla başlıyor.

Kurulumdaki sapmaları, review öncesinde çalışan preflight betiği yakalıyor. Betik eksik zorunlu eklentiyi raporluyor, geliştiricinin onayıyla kuruyor ve skill kataloğunun yaşını kontrol ediyor. Böylece bir makinede olup diğerinde olmayan bir skill, review'un ortasında değil, review başlamadan görünür oluyor.

Thoughtworks bu pratiği Kasım 2025 ve Nisan 2026 Radar'larında Adopt altında ele aldı. Nisan 2026'daki adı "[curated shared instructions for software teams](https://www.thoughtworks.com/radar/techniques/curated-shared-instructions-for-software-teams)". Bu metne göre ekipler olgunlaştıkça her geliştiricinin prompt'unu sıfırdan yazması bir anti-pattern olarak beliriyor. Thoughtworks ekip talimatlarının ortak bir mühendislik varlığı olarak ele alınmasını öneriyor.

#### Paralel Çalışma

Her ajan oturumu kendi dalında (branch) ya da worktree dizininde çalışır ve başka bir oturumun dalına commit atmaz. Review'ları izole bir worktree'de çalıştırıyoruz. Birbirine bağlı MR/PR'ları birleştirmeden önce çapraz çakışma analizinden geçiriyor ve "A merge edilince B'deki kontrol kırılıyor mu?" diye soruyoruz. MR/PR'ları küçük ve tek amaçlı tutuyoruz. Kapsam dışında kalan her şey için bir takip görevinin (task) linkini bırakıyoruz.

> **Kendi projenizde uygulayın.** Ajanların ürettiği raporlar için ayrı bir arşiv açın, bunu sürümlenen bir yere koyun ve ajan talimatlarınıza "bu klasördeki hiçbir şey kural değildir" yazın. Bilgi tabanına geçiş için bir insanın onayını şart koşun. Başka projelerle paylaştığınız bir altyapı varsa onu salt okunur ilan edin ve sapmaları bir karar kaydına bağlayın.

<a id="part-6"></a>

## Kısım 6 · Kendi Projenizde Adım Adım Uygulama Planı

Bu yapı tek bir gecede değil, yaşanan her sorunun ardından eklenen parçalarla aylar içinde kuruldu. Hepsini ilk haftada kurmaya çalışırsanız, süreci benimsemeden ondan yorulursunuz. Yol, tek başına çalışırken de ekiple çalışırken de aynıdır. Ekipte yalnızca bazı adımlar kişiler arasında uygulanır. Bu sıra başlangıç içindir. Biz bugün bu adımların hepsini birlikte uyguluyoruz, örneğin derin review bizde her işte çalışıyor. Önerdiğimiz sıra, en düşük maliyetle en çok sorunu çözen parçalardan başlar.

![Önerilen sıra, en düşük maliyetle en çok sorunu çözen parçalardan başlar](../assets/diagrams/adoption-roadmap-tr.svg)

- **İlk hafta**
  - Geçmişinizden ilk kontrol listenizi (checklist) çıkarın.
  - Bilgi tabanını ve bir sayfalık kök talimat dosyasını oluşturun.
  - Üç kapıyı ve muafiyetlerini tanımlayın.
  - "Önce tamamen oku" ve "çağıranları listele" kurallarını devreye alın.
- **İlk ay**
  - İki dosyalı spec düzenine geçin.
  - Review'a "yama mı, tasarım mı?" sorusunu, kanıt seviyesini ve "neyi doğrulamadım" bölümünü ekleyin.
  - Bilinen kırmızı testler listenizi oluşturun.
  - Skill eşleme tablosunu yazın.
  - Erteleme rubriğini oluşturun.
  - En önemli iki üç kuralınızı birer teste dönüştürün.
- **Riskli işler geldiğinde**
  - Güven sınırlarını ve hafif tehdit modellemesini (threat modeling) devreye alın.
  - Hedef, kapsam (scope) ve kanıt seviyesiyle tanımlanmış derin review'u başlatın.
  - Bulguyu üreten ajan ile puanlayan ajanı birbirinden ayırın.
- **Ölçek büyüdüğünde**
  - Lensleri ayrı ajanlara bölün.
  - Arşiv ile bilgi tabanını ayırın ve geçişi insan onayına bağlayın.
  - Periyodik denetimleri ve araştırmaları workflow olarak çalıştırın.
  - Süreç değişikliklerini geçmiş bir MR/PR üzerinde sınayın.

Her adımın ayrıntısı, ilgili kısmın sonunda "Kendi projenizde uygulayın" diye başlayan notta yer alıyor.

<a id="closing"></a>

## Kaçınılacak Hatalar

- **Her şeyi kök talimat dosyasına yazmak.** Dosya büyüdükçe ajanın her kurala ayırdığı dikkat azalır.
- **Görevi (task) ajana yazdırıp onaylamadan incelemeyi de ona yaptırmak.** Doğrulama kendi kendini onaylayan kapalı bir döngüye dönüşür.
- **Referansı kuralla karıştırmak.** "Burada böyle kullanılmış" notu, bir sonraki oturumda "böyle yap" emrine dönüşür.
- **Tek bir ajana "her şeye bak" demek.** Dağınık ve yüzeysel sonuçlar üretir.
- **Erteleme kararlarını serbest bırakmak.** Bulgular makul görünen cümlelerle sessizce kapanır.
- **Ham ajan çıktılarını doğrudan bilgi tabanına koymak.** Ajan kabul edilmemiş önerileri karar sanmaya başlar.
- **Ajan çıktılarını sohbet geçmişinde bırakmak.** Yazıya geçmeyen spec, rapor ve tehdit modeli bir sonraki oturum için yok hükmündedir.
- **Muafiyetsiz kontrol kapıları koymak.** Ya işi yavaşlatır ya da sessizce atlanır.
- **Süreci ölçmeden değiştirmek.** Bir sorunu düzeltirken farkında olmadan başka bir kontrolü kaybedersiniz.

### Ekibinize ve Kendinize Soracağınız Sorular

1. Dün aldığımız bir kararı bugün açılan bir ajan oturumu nereden öğreniyor?
2. Ajanımız bir referans notunu, uyulması zorunlu bir kuraldan ayırt edebiliyor mu?
3. Bir MR/PR "çalışıyor" dediğinde, "hiçbir şeyi bozmadı" iddiasını neye dayandırıyoruz?
4. Aynı yamayı kaç kez yaptık? Üçüncüsünde durup tasarımı sorguladık mı?
5. Ajanımız bizim yerimize hangi kararları veriyor ve biz bunun farkında mıyız?
6. Review'da bir bulgunun kanıt mı yoksa anlatı mı olduğunu nasıl ayırıyoruz?
7. Ertelenen bir bulgunun gerekçesini en son ne zaman kanıtla denetledik?
8. Tek tek diff'lerin ötesine geçip sistemin tamamına en son ne zaman baktık?

## Endüstri Pratikleri ve Literatürle Örtüşen Noktalar

Bu yapının çoğunu kendi kırılmalarımızdan yola çıkarak kurduk. Yazıyı bitirince literatürü taradık ve parçaların birçoğunu başkalarının da bulduğunu gördük. Bu bizi rahatsız etmedi. Aynı modellerle çalışan ekiplerin benzer kırılmalar yaşayıp benzer çözümlere ulaşması şaşırtıcı değil.

Sürecimizin bir bölümünü doğrudan aldık ve kurala bağladık. Bunlar superpowers'ın brainstorming skill'i ve Claude Code'un taze bağlamlı alt ajanıdır. Bir bölümüne başkaları da bizden bağımsız olarak ulaştı. Thoughtworks'ün progressive context disclosure tekniği, Davidson'ın ADR kuralları, BMAD'ın kör review'u ve [Bitloops](https://bitloops.com/docs/evidence-driven-development/)'un Evidence-Driven Development (kanıt güdümlü geliştirme) yaklaşımı bunlardandır. Bazı alanlarda ise başkaları önden gitti. Thoughtworks'ün curated shared instructions tekniği, Compound Engineering'in öğrenileni geri yazma adımı, [Bugbot](https://cursor.com/blog/bugbot-learning)'un review geri bildiriminden kural ve [CodeRabbit](https://docs.coderabbit.ai/knowledge-base/learnings)'in tercih (learning) öğrenmesi böyledir.

Bize en yakın üç yaklaşım [AWS AI-DLC](https://github.com/awslabs/aidlc-workflows) (her aşamada onay, bağımsız reviewer ajanları, ADR günlüğü), Every'nin Compound Engineering'i ve Anthropic'in [AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) dokümanıdır. AI-DLC katkıcıları kendi RFC'lerinde ([#1643](https://github.com/awslabs/aidlc-workflows/issues/1643), [#2569](https://github.com/awslabs/aidlc-workflows/issues/2569)) her aşamada insan onayı istemenin yarattığı yorgunluğa dikkat çekiyor. AI-DLC'den farklı olarak bizde kontrol kapıları her işte değil, işin riskine göre devreye girer. Anthropic'in playbook'u da yüksek riskli değişiklikleri ayrı bir onaya yönlendirir ve tekrarlanan bir hatanın düzeltmesini CLAUDE.md'ye yazar. Playbook'ta her MR/PR aynı review adımlarından geçerken bizde review'un kapsamı diff'e göre büyür.

## Kazanımlar, Çıkarılan Dersler ve Yol Haritası

Bu yaklaşımı uygulamanın bize sağladığı kazanımlar şunlar oldu.

- **Ortak başlangıç noktası.** Yeni bir ajan oturumu da projeye yeni katılan biri de aynı yerden başlıyor. Bilgi tabanındaki her doküman kendi türünü ve durumunu söylüyor.
- **Nitelik değiştiren review tartışmaları.** En sık yazdığımız yorumlar kontrol listesine (checklist) dönüştü. Böylece review'daki konuşma bu maddelerden tasarıma ve iş mantığına kaydı.
- **Sürecin yakaladığı somut sorunlar.** Test çalıştırmayan bir CI, bir tehdit modelinde biriken bayat iddialar, kanıtsız erteleme gerekçeleri ve kaynağında silinmiş bir skill bunlardan birkaçı. Hiçbiri tek başına büyük bir olay değildi, ama hepsi sessizce birikebilecek sorunlardı.
- **Güvence altındaki paylaşılan altyapı.** Paylaşılan altyapıdaki her bilinçli sapma bir karara, bir marker'a ve bir teste bağlı. Kaynak güncellendiğinde de neyin kaybolduğunu biliyoruz.
- **Kontrol edilebilir hız.** İnsanın döngüye girdiği noktalar az ve önceden belli. Bu noktaların arasında keşfi, kodu ve testi ajan yürütüyor.
- **Var olanın üstünde güvenli değişiklik.** Bir alanı az tanıyan bir geliştirici ya da yeni bir ajan oturumu, bir düzeltme ya da ek özellik yaparken bağlamı okuyarak kuruyor. Tahmin etmesi ya da ilk geliştiriciye sorması gerekmiyor. Bilerek alınmış bir karar, iyi niyetli bir düzeltmeyle bozulmuyor. Bilgi tabanı sayesinde işe başlamak için o alanı önceden bilmek gerekmiyor. Yapılan hatayı yakalamak da kapıların işi.

### Çıkarılan Dersler

1. **Yazılmayan kural kimseye ulaşmaz.** Tek bir oturumda ajanla ürettiğiniz mükemmel iş, kurallar ve kararlar, ajanın ulaşabildiği bir yere yazılmadıkça ne bir sonraki oturuma, ne üç ay sonraki size, ne de ekip arkadaşlarınıza aktarılabilir. Kalite, ajanın okuyabildiği yazılı kurallarla başlar.
2. **İlk sürümü çıkarmak ile sistemi sürdürmek ayrı becerilerdir.** Ajan boş bir sayfada parlar. Yaşayan bir sistemde ise onu yönlendiren şey alışkanlıklardır. Okumadan dokunmamak, etki analizi yapmak, yama ile tasarımı ayırmak ve kararları testle korumak bu alışkanlıklardandır.
3. **Doğrulayan, üretenin gerekçesini görmemelidir.** Ajanlar kanıt ile anlatıyı ayırmakta ve kendi ürettikleri işi kendi bağlamlarında denetlemekte zayıftır. Kurallarımızın büyük bölümü bu iki zaafı görünür kılmak için var.
4. **İnsan onayı gereken adımlar ve kapıların muafiyetleri açıkça yazılmalıdır.** Yazılmadığında ajan bu kararları makul görünen gerekçelerle kendisi verir. Muafiyetsiz kapılar ise ya süreci yavaşlatır ya da atlanır.
5. **Her yeni kuralın bir bağlam maliyeti vardır.** Bu yüzden bir kuralı eklemeden önce kendimize soruyoruz. Bu kural yaşadığımız bir hatadan mı doğdu, yoksa yalnızca iyi göründüğü için mi yazıyoruz?

### Sırada Ne Var: LAD v0.1

Bu yazı LAD'ı ilk kez anlatıyor. Bir sonraki adımda onu sürüm numaralı bir metodoloji olarak yayımlamayı hedefliyoruz. O sürümde olmasını istediklerimiz şunlar.

- Başka bir projenin bir haftada devreye alabileceği küçük bir çekirdek ve isteğe bağlı eklentiler.
- Kalıcı ilkelerin, bugünkü modellerin zaaflarına karşı yazılmış taktiklerden ayrıştırılması.
- "LAD uyguluyoruz" demenin ölçütü olacak bir uyum kontrol listesi.
- Araçtan bağımsızlık, yani pratiklerin belirli bir araca göre değil, gereken özelliğe göre tanımlanması.
- Yazılı kuralların daha fazlasının otomatik kontrollere taşınması.
- Doküman bayatlamasını otomatik tespit eden bir doküman guard testi ve çelişki tarayıcısı. Kod ile doküman çelişirse kod referans alınır ve çelişki bulgu olarak yazılır. Bilinen kırmızı testler için de satır başına takip görevi ve listeden çıkış kriteri.

Bu yazı da anlattığı yöntemle kaleme alındı. İlk taslakları ajan üretti, her bölümü ben okudum, düzelttim ve kararları ben verdim.

## Ek: Kopyalanabilir Şablonlar

Aşağıdaki şablonlar yalnızca birer örnektir. Bizim projemizde kullandığımız dosyaların birebir kopyası değildir. Kendi projenize uyarlamanız için sadeleştirilmiş başlangıç noktalarıdır, bölümlerini ve kurallarını kendi ihtiyacınıza göre değiştirin.

### Kök Talimat Dosyası İskeleti

```markdown
# <Proje>

<Bir satırda teknoloji ve mimari>

## Binding rules (hard)
1. <Asla dokunulmayacak yerler (ör. paylaşılan altyapı) ve nedeni>
2. <Modül sınırları>
3. <Seçilen kütüphaneler, yasaklı alternatifler>

## Work-loop gates
4. Kod öncesi tasarım teyidi. Muaf: bariz bugfix, mekanik ya da izole edit,
   rename, doküman/config, onaylı plan, alt ajanın yürüttüğü iş. Güvenliğe dokunan işte
   muafiyet tasarım teyidini kaldırır, güvenlik sorularını kaldırmaz.
5. Mevcut kod referanstır, sorgusuz doğru değildir:
   etki analizi, yüzeye çıkar, sorgula, açıkça karar ver.
6. Kapsam disiplini: yalnızca isterin gerektirdiği.
7. Task'ı ajan da açabilir; içeriğini insan onaylar.
   Review'un referansı insanın onayladığı isterdir.
8. Kapanış: build 0 hata + testler yeşil + dosya ve route envanteri
   + değişiklik kapsamı kontrolü.

## Documents
| Need | File |
|---|---|
| İş döngüsü | .ai/process/work-loop.md |
| Review checklist | .ai/process/review-checklist.md |
| Kararlar | .ai/decisions/_index.md |
```

### Doküman Üst Bilgisi

```markdown
# <Başlık>

**Status:** Settled | Reference (observation) | Draft
**Source:** <ekip kararı, review madenciliği, ADR-NNN>
**Date:** <kararın tarihi; gerekiyorsa "bundan sonrası" notu>

## Summary (read this first)

- <3-6 madde; çoğu iş için yeterli olacak şekilde>

Stop here unless you need the detail.

---

## 1. ...
```

### Spec: business.md

```markdown
# <Konu>

**Status:** Draft, kararlar tartışma aşamasında

## Goal under discussion
## Why now
## Current state
### Exists and usable
### Missing
### Half-built / awaiting decision
## Scope
### In scope
### Out of scope (with reasons)
## Decisions taken (dated)
## Acceptance criteria candidates
## Open questions
### Awaiting decision
### Needs verification
### Needs a separate task
```

### ADR

```markdown
# NNN - <Karar başlığı>

## Status
Proposed | Accepted | Deprecated | Superseded by NNN, <tarih>

## Context
<Hangi problem, hangi kısıt, ne ölçüldü>

## Decision
<Ne yapıyoruz>

## Rationale
<Neden bu karar; hangi kanıta dayanıyor>

## Alternatives
<Neyi neden seçmedik>

## Consequences
<Neyi kolaylaştırıyor, neyi zorlaştırıyor, neyi testle koruma altına aldık>
```

### Bulgu ve Erteleme Kaydı

```text
[High] <kısa başlık>
Location:     src/.../Dosya.cs:142
Evidence:     Ölçüm (test koşuldu: <komut>)
Uncertainty:  Confirmed
Score:        75 (puanlayıcı) · ciddiyet etkiden, puan kesinlikten
Mechanism:    <ne oluyor, hangi koşulda tetikleniyor>
Time gate:    merge öncesi

Deferral (if needed):
  Type:       miras | ürün kararı | kontrat değişikliği | başka ekip | ...
  Evidence:   <git log çıktısı / link>
  Follow-up:  <task linki (otomatik açılabilir; önceliğini insan belirler)>
```

### Etki Analizi Tablosu

| Symbol / contract | Affected places | Checked? |
| --- | --- | --- |
| `UserService.UpdateEmail()` | 3 çağıran (grep çıktısı ekte) | Evet, testler yeşil |
| `UserEmailChanged` olayı | 2 consumer | Evet, alan eklendi, geriye uyumlu |
| `GET /api/users/{id}` yanıtı | ön yüz, mobil | Hayır, "neyi doğrulamadım"a yazıldı |
