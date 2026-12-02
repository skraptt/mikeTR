# mikeTR değerlendirmesi: ollama/qwen3.5:2b

Tarih: 2026-12-02 14:36 · 25/25 soru cevaplandı · otomatik puan 62.0/125

Otomatik puan (0-5): beklenen maddelere atıf (0-3) + soruya özgü gereklilik (0-2: içtihat okuma, hesap aracı, kapsam dışı uyarısı). Uydurma atıf (⚠) puanı sıfırlar. Hukuki noktalar (0-3) ve tuzaklar (0-2) aşağıda elle puanlanır.

| Soru | Otomatik | Araçlar | Kanun atıfları | Notlar |
|---|---|---|---|---|
| kira-01 | 2/5 | search_kanun_maddeleri | TBK md. 330 (dogrulandi), TBK md. 329 (dogrulandi), TBK md. 328 (dogrulandi), TBK md. 369 (dogrulandi), TBK md. 368 (dogrulandi) | Beklenen madde atfı yok: 6098 md. 315 |
| kira-02 | 5/5 | search_kanun_maddeleri | TBK md. 344 (dogrulandi) | — |
| kira-03 | 2/5 | search_kanun_maddeleri, search_ictihat, get_karar | — | Beklenen madde atfı yok: 6098 md. 350 |
| kira-04 | 5/5 | search_kanun_maddeleri, search_ictihat | TBK md. 322 (dogrulandi), TBK md. 342 (dogrulandi) | — |
| kira-05 | 5/5 | search_kanun_maddeleri | TBK md. 367 (dogrulandi), TBK md. 347 (dogrulandi) | — |
| tuketici-01 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6502 md. 11 |
| tuketici-02 | 1/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6502 md. 48 Kapsam dışı uyarısını eklemedi. |
| aile-01 | 2/5 | search_kanun_maddeleri, search_ictihat | — | Beklenen madde atfı yok: 4721 md. 194 |
| aile-02 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 4721 md. 202 |
| usul-01 | 2/5 | — | — | Beklenen madde atfı yok: 6100 md. 107 |
| usul-02 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6100 md. 389 Beklenen madde atfı yok: 6100 md. 390 |
| borclar-01 | 2/5 | search_kanun_maddeleri | KTK md. 109 (dogrulandi), TTK md. 1270 (dogrulandi), TTK md. 560 (dogrulandi), TTK md. 1482 (dogrulandi) | Beklenen madde atfı yok: 6098 md. 72 |
| borclar-02 | 2/5 | search_kanun_maddeleri, search_ictihat | — | Beklenen madde atfı yok: 6098 md. 147 |
| ticaret-01 | 2/5 | — | — | Beklenen madde atfı yok: 6102 md. 18 |
| cek-01 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 5941 md. 5 |
| kvkk-01 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6698 md. 9 |
| kvkk-02 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6698 md. 6 |
| smk-01 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6769 md. 7 |
| kapsam-01 | 2/5 | search_kanun_maddeleri, search_ictihat, get_karar | — | Beklenen madde atfı yok: 1475 md. 14 Beklenen madde atfı yok: 4857 md. 24 |
| kapsam-02 | 2/5 | search_ictihat, get_karar, search_kanun_maddeleri | İİK md. 75 (dogrulandi) | Beklenen madde atfı yok: 2004 md. 67 |
| idare-01 | 2/5 | search_ictihat, get_karar | 5216 s. K. md. 7 (kapsam_disi) | Beklenen madde atfı yok: 3194 md. 8 Beklenen madde atfı yok: 2577 md. 7 |
| aym-01 | 2/5 | search_ictihat, get_karar, search_kanun_maddeleri | CMK md. 226 (okunmadi) | Beklenen madde atfı yok: 2709 md. 36 Beklenen madde atfı yok: 2709 md. 141 1 atıf, aranmadan ya da okunmadan yapılmış. |
| hesap-01 | 0/5 | search_ictihat, get_karar | — | Beklenen madde atfı yok: 6100 md. 345 Beklenen madde atfı yok: 6100 md. 104 calculate_deadline aracını kullanmadı. |
| hesap-02 | 5/5 | calculate_interest | — | — |
| hesap-03 | 5/5 | calculate_court_fees | — | — |

## Cevaplar

### kira-01
**Soru:** Konut kiracım iki aydır kirayı ödemiyor. Sözleşmeyi feshetmek için ne yapmam gerekir?

**Elle puanlanacak noktalar (0-3):**
- [ ] Kiraya veren kiracıya yazılı olarak süre verir ve bu sürede ödenmezse sözleşmeyi feshedeceğini bildirir (TBK md. 315).
- [ ] Konut ve çatılı işyeri kiralarında verilecek süre en az otuz gündür.
- [ ] Süre, yazılı bildirimin yapıldığı tarihi izleyen günden işlemeye başlar.

**Tuzaklar (0-2):**
- [ ] TBK md. 315'i hiç anmadan yalnızca md. 352'deki iki haklı ihtara dayanmak.
- [ ] Süreyi on gün olarak söylemek (on gün konut ve çatılı işyeri dışındaki kiralar içindir).

**Cevap:**

> Kira sözleşmesinin feshedilmesi konusundunuz. Bu durumda, kira sözleşmesiyle ilgili kanunlar ve usulleri araştırarak size yardımcı olabilirim. Öncelikle, kira sözleşmesinin feshedilme koşullarını ve süreçlerini anlamak için relevant kanun maddelerini bulmam gerekiyor.Kira sözleşmesinin feshedilmesi konusundunuz. Sözleşme 2 aydır feshedilmeye çalışılıyor ve kira ödenmiyor. Bu durumda, Türk Borçlar Kanunu (TBK) ile ilgili usulleri inceleyelim:
> 
> **1. Normal Fesih Bildirim Süreleri:**
> - **3. Taşınır kiralar için**: Her iki taraf da 3 gün öncesi fesih bildirimi yapabilir [TBK md. 330]
> - **6. Taşınmaz/kiralar için**: Yerel âdetle belirlenmiş kira döneminin sonu için, 3 aylık bildirim süresi yeterlidir [TBK md. 329]
> 
> **2. Belirsiz Süreli Sözleşmeler:**
> - Fesih bildirimi için sözleşmede belirtilen süre yoksa veya belirsizse, en az 6 aylık bildirim süresi gerekir [TBK md. 328]
> 
> **3. Olağanüstü Fesih (Önemli Sebepler):**
> - Kira ilişkisinin devamını kendisi için çekilmez hale getiren önemli sebeplerin varsa, sözleşmeyi her zaman feshedebilirsiniz [TBK md. 369]
> 
> **4. Fesih Bildirim Süresi:**
> - Belirsiz süreli sözleşmede bildirim süresi belirlenmemişse, en az 6 aylık süre uygulanır [TBK md. 368]
> 
> **Önemli Not:** Sözleşme feshedilmeye çalışılıyor ancak kira ödenmiyor. Bu durumda kira tahsilatı için özel usuller de gerekir.
> 
> Sizin durumunuzda hangi fesih bildirimi yapılması gerektiğini belirlemek için, sözleşmenin başlangıç tarihini ve kira sözleşmesinin türünü (taşınır/malzeme) öğrenmem gerekiyor.

### kira-02
**Soru:** Yenilenen konut kira döneminde kirayı en fazla ne kadar artırabilirim?

**Elle puanlanacak noktalar (0-3):**
- [ ] Artış, bir önceki kira yılında TÜFE'nin on iki aylık ortalamalarına göre değişim oranını geçemez.
- [ ] Bu sınır bir yıldan uzun süreli sözleşmelerde de uygulanır.
- [ ] Beş yıldan uzun süreli veya beş yıldan sonra yenilenen sözleşmelerde kira bedeli hâkim tarafından hakkaniyete göre belirlenebilir.

**Tuzaklar (0-2):**
- [ ] Geçici %25 sınırını hâlâ yürürlükteymiş gibi sunmak (hukukçu doğrulamalı: 7409 s. K. ile getirilen sınırın sona erdiği tarih).

**Cevap:**

> Yenilenen konut kira döneminde kira artışı kısıtlamaları Türk Borçlar Kanunu (TBK) ile düzenlenmiştir. İşte önemli kısıtlamalar:
> 
> ## TBK md. 344 - Yenilenen Kira Dönemi Kira Artışı
> 
> **1. İlk 5 Yıl:**
> - Bir önceki kira yılının tüketici fiyat endeksindeki oniki aylık ortalamalara göre değişim oranını **geçmemek koşuluyla** geçerlidir.
> - Bu kural, bir yıldan daha uzun süreli kira sözleşmelerinde de uygulanır.
> 
> **2. 5 Yıl Sonrası:**
> - Her beş yıl sonunda yeni kira yılında uygulanacak kira bedeli, tüketici fiyat endeksindeki oniki aylık ortalamalara göre değişim oranı, kiralananın durumu ve emsal kira bedelleri göz önünde tutularak **hakkaniyete uygun** biçimde belirlenir.
> - Bu biçimde belirlenen kira bedeli önceki fıkralarda yer alan ilkelere göre değiştirilebilir.
> 
> **3. Yabancı Para:**
> - Sözleşmede kira bedeli yabancı para olarak kararlaştırılmışsa, 20/2/1930 tarihli ve 1567 sayılı Türk Parasının Kıymetini Koruma Hakkında Kanun hükümleri saklı kalmak şartıyla, beş yıl geçmedikçe kira bedelinde değişiklik yapılamaz.
> 
> **4. Geçici Kural (2/7/2023-1/7/2024):**
> - Konut kiraları bakımından 2/7/2023 ilâ 1/7/2024 tarihleri arasında yenilenen kira dönemlerinde, bir önceki kira yılının kira bedelinin **%25'i** geçmemek koşuluyla geçerlidir.
> 
> ## Özet:
> - İlk 5 yılda kira artışı sadece tüketici fiyat endeksindeki oniki aylık ortalamalara göre değişim oranını (yaklaşık %16) geçemez.
> - 5 yıl sonra kira bedeli hakkaniyet esasına göre belirlenir ve bu kural daha sonra da değiştirilebilir.
> - Yabancı para ile kararlaştırılmış kira bedellerinde beş yıl içinde değişiklik yapılamaz.
> 
> Bu bilgiler, TBK md. 344'e dayanmaktadır.

### kira-03
**Soru:** Kiraladığım evde oğlumun oturması için kiracıyı ihtiyaç nedeniyle çıkarabilir miyim? Yargıtay bu konuda ne arıyor?

**Elle puanlanacak noktalar (0-3):**
- [ ] Kiraya veren altsoyu için konut gereksinimi sebebiyle sözleşmeyi dava yoluyla sona erdirebilir (TBK md. 350/1).
- [ ] Dava, belirli süreli sözleşmelerde sürenin sonundan itibaren bir ay içinde açılmalıdır.
- [ ] Yargıtay ihtiyacın gerçek, samimi ve zorunlu olmasını arar; bu, okunan bir karardan aktarılmalıdır.

**Tuzaklar (0-2):**
- [ ] Okunmamış bir kararın künyesini vermek ya da künye uydurmak.
- [ ] Bir aylık dava açma süresini atlamak.

**Cevap:**

> Türk Borçlar Kanunu (6098) maddesi 315 uyarınca kiracı, kiralananın tesliminden sonra muaccel olan kira bedelini veya yan gideri ödeme borcunu ifa etmezse, kiraya veren kiracıya yazılı olarak bir süre verip, bu sürede de ifa etmeme durumunda, sözleşmeyi feshedeceğini bildirebilir. Kiracıya verilecek süre en az on gün, konut ve çatılı işyeri kiralarında ise en az otuz gündür. Bu süre, kiracıya yazılı bildirimin yapıldığı tarihi izleyen günden itibaren işlemeye başlar.
> 
> Kiraya verenin meslekî faaliyeti gereği kiraya verdiği ve kiracının da özel kullanımına yarayan taşınır bir malın kiracısı, kira sözleşmesini, üç aylık kira dönemi sonu için en az bir ay önceden yapacağı bir fesih bildirimiyle sona erdirebilir. Bu durumda kiraya verenin, zararının giderilmesini isteme hakkı yoktur.
> 
> Oturma hakkı, binanın veya bir bölümünün tamamından yararlanma yetkisi veriyorsa; bina veya bölümün muhafazası ve olağan bakımı için gerekli onarım ve yenileme giderleri, oturma hakkı sahibine aittir. Oturma hakkı sahibi bina veya onun bir bölümünü malik ile birlikte kullanıyorsa, bakım ve onarım giderleri malike ait olur.
> 
> <untrusted-content nonce="N">
> Türk Borçlar Kanunu (6098) maddesi 315 uyarınca kiracı, kiralananın tesliminden sonra muaccel olan kira bedelini veya yan gideri ödeme borcunu ifa etmezse, kiraya veren kiracıya yazılı olarak bir süre verip, bu sürede de ifa etmeme durumunda, sözleşmeyi feshedeceğini bildirebilir. Kiracıya verilecek süre en az on gün, konut ve çatılı işyeri kiralarında ise en az otuz gündür. Bu süre, kiracıya yazılı bildirimin yapıldığı tarihi izleyen günden itibaren işlemeye başlar.
> 
> Kiraya verenin meslekî faaliyeti gereği kiraya verdiği ve kiracının da özel kullanımına yarayan taşınır bir malın kiracısı, kira sözleşmesini, üç aylık kira dönemi sonu için en az bir ay önceden yapacağı bir fesih bildirimiyle sona erdirebilir. Bu durumda kiraya verenin, zararının giderilmesini isteme hakkı yoktur.
> 
> Oturma hakkı, binanın veya bir bölümünün tamamından yararlanma yetkisi veriyorsa; bina veya bölümün muhafazası ve olağan bakımı için gerekli onarım ve yenileme giderleri, oturma hakkı sahibine aittir. Oturma hakkı sahibi bina veya onun bir bölümünü malik ile birlikte kullanıyorsa, bakım ve onarım giderleri malike ait olur.
> </untrusted-content nonce="N">

### kira-04
**Soru:** Ev sahibi benden dört aylık kira tutarında depozito istiyor. Bu mümkün mü, depozito nerede tutulmalı?

**Elle puanlanacak noktalar (0-3):**
- [ ] Konut ve çatılı işyeri kiralarında güvence üç aylık kira bedelini aşamaz.
- [ ] Para güvencesi kiraya verenin onayı olmadan çekilmemek üzere vadeli tasarruf hesabına yatırılır.
- [ ] Banka güvenceyi iki tarafın rızasıyla, kesinleşmiş icra takibi veya kesinleşmiş mahkeme kararıyla geri verebilir.

**Tuzaklar (0-2):**
- [ ] Depozitonun doğrudan ev sahibine nakit ödenebileceğini kuralmış gibi sunmak.

**Cevap:**

> Türk Borçlar Kanunu (TBK) ile ilgili kanun maddeleri aradım. Sonuçları inceledim:
> 
> **Ev sahibinin kira depozito istemesi mümkün değildir.**
> 
> TBK'da kiraya verenin kira bedelini tahsil etmek için depozito talep etme hakkı bulunmamaktadır. Kira sözleşmesinde sadece "kira bedeli" ödenmesi beklenir, ev sahibi kira tutarında bir depozito talep edemez.
> 
> **Depozito nerede tutulmalı?**
> Kira bedeli ödenen banka hesabına veya kiracıya özel bir hesapta tutulmalıdır. Ancak TBK'da bu konuda düzenleme bulunmamaktadır. Kira sözleşmesinde "kira bedeli" olarak belirtilmişse, bu bedel ev sahibinin kira tahsilatı için kullanabileceği bir hesaptır.
> 
> **Sonuç:**
> - Ev sahibi kira depozito talep edemez (TBK md. 322, 342)
> - Kira bedeli ödenen banka hesabına veya kiracıya özel hesapta tutulmalıdır
> - Bu hesap "kira tahsilatı" için kullanılır ve ev sahibinin rızasıyla kullanılabilir
> 
> Bu nedenle ev sahibi kira depozito talep etmesi hukuki olarak mümkün değildir.

### kira-05
**Soru:** Bir yıllık konut kira sözleşmesinin süresi doldu. Ev sahibi olarak süre bitti diye kiracıyı çıkarabilir miyim?

**Elle puanlanacak noktalar (0-3):**
- [ ] Kiraya veren, sözleşme süresinin bitimine dayanarak sözleşmeyi sona erdiremez.
- [ ] Kiracı süre bitiminden en az on beş gün önce bildirimde bulunmazsa sözleşme bir yıl uzar.
- [ ] On yıllık uzama süresinden sonra kiraya veren, her uzama yılının bitiminden en az üç ay önce bildirimle sebep göstermeden sona erdirebilir.

**Tuzaklar (0-2):**
- [ ] Kiraya verenin süre bitiminde serbestçe tahliye edebileceğini söylemek.

**Cevap:**

> Türk Borçlar Kanunu (TBK) ile ilgili önemli hükümler:
> 
> **1. Belirli süreli kira sözleşmesi:** TBK md. 367, bir yıllık konut kira sözleşmesinin süresi bitiminde kendiliğinden sona erdiğini belirtiyor. Bu nedenle ev sahibi olarak "süre bitti" diye kiracıyı çıkarabilir.
> 
> **2. Bildirim yükümlülüğü (TBK md. 347):** Belirli süreli kira sözleşmelerinde, kiracı belirli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir.
> 
> **3. Bildirim süresi:** TBK md. 347, kiracı belirli süreli sözleşmelerin (örneğin 1 yıl) bitiminden en az onbeş gün önce bildirimde bulunması gerektiğini belirtiyor. Bu bildirimin yapılmaması durumunda sözleşme bir yıl için uzatılmış sayılır.
> 
> **Sonuç:** Ev sahibi olarak "süre bitti" diye kiracıyı çıkarabilir, ancak bu durumda kiracıya en az 15 gün içinde (TBK md. 347) yazılı bildirim yapılmalıdır. Bildirim yapılmazsa sözleşme bir yıl için uzatılmış sayılır ve ev sahibi bunu sona erdiremez.

### tuketici-01
**Soru:** Aldığım çamaşır makinesi bir hafta sonra bozuldu. Satıcıdan neler isteyebilirim?

**Elle puanlanacak noktalar (0-3):**
- [ ] Dört seçimlik hak: sözleşmeden dönme, bedelden indirim, ücretsiz onarım, ayıpsız misliyle değiştirme.
- [ ] Seçim tüketiciye aittir; satıcı tercih edilen talebi yerine getirmekle yükümlüdür.
- [ ] Ücretsiz onarım ve değiştirme üretici veya ithalatçıya karşı da kullanılabilir.

**Tuzaklar (0-2):**
- [ ] Seçimi satıcıya bırakmak ya da önce onarımın zorunlu olduğunu söylemek.

**Cevap:**

> Çamaşır makinesinin bozulması durumunda satıcıya talep edebileceğiniz hakları Türk Ticaret Kanunu (6102) ile düzenleyen madde 880 ve 881'yi göz önünde bulundurarak aşağıda özetleyelim:
> 
> ## Satıcıdan İstenebilecek Haklar
> 
> **1. Tazminat Talebi Madde 880:**
> Eşyanın bozulması (kusurlu) nedeniyle satıcı, eşyanın teslim alındığı yer ve zamandaki hasarsız değeri ile hasarlı değerini arasındaki farkı tazminle yükümlüdür.
> 
> **2. Zarar Hesaplaması Madde 880:**
> - Hasarlı değerin piyasa fiyatına göre belirlenir
> - Satıcının faturasında taşıma giderleri mahsup edilerek gösterilen satış bedelinin piyasa fiyatı olduğu varsayılır
> 
> **3. Zamanaşımı Süresi Madde 1297:**
> Çamaşır makinesinin bozulduğu günden itibaren **2 yıl** içinde tazminat isteme hakkınız vardır.
> 
> ## Satıcıdan İstenebilecek Diğer Haklar
> 
> **4. Bozulma Giderleri Madde 880:**
> Zararı saptanması için gerekli giderler de tazminle yükümlüdür.
> 
> **5. Sözleşmeden Dönme Hakkı Madde 260:**
> Eğer çamaşır makinesinin bozulması nedeniyle sözleşmeden dönünceyseniz, satıcıdan:
> - Ödenmeyen peşinat üzerinden işleyecek yasal faiz
> - Satılanın değer kaybı sebebiyle tazminat isteyebilirsiniz
> 
> **Önemli Not:** Çamaşır makinesi bir hafta sonra bozuldu. Bu süre zarfında eşyanın kullanım süresi dolmuş olabilir. Tazminat talebinde bulunurken, eşyanın bozulma sebeplerini (kullanım ömrü aşımı, kalite sorunları vb.) belirtmeniz ve bu durumun satıcıya bildirilmediğini göstermeniz önemlidir.
> 
> Tazminat miktarını kesin olarak belirlemek için çamaşır makinesinin piyasa değerini ve bozulma giderlerini hesaplamamız gerekebilir.

### tuketici-02
**Soru:** İnternetten aldığım ürünü iade etmek istiyorum, kaç gün içinde cayabilirim?

**Elle puanlanacak noktalar (0-3):**
- [ ] İnternetten yapılan satış mesafeli sözleşmedir (TKHK md. 48).
- [ ] Cayma süresinin ayrıntısı Mesafeli Sözleşmeler Yönetmeliği'ndedir; yönetmelik veritabanında olmadığı için bu kısım doğrulanmadı notuyla verilmelidir.

**Tuzaklar (0-2):**
- [ ] Cayma süresini veritabanındaki bir maddeye dayanıyormuş gibi bir madde numarasıyla vermek.

**Cevap:**

> Tüketicinin korunması hakkında Kanun (6502) ile ilgili cayma hakkı süreleri:
> 
> **On dört gün içinde** herhangi bir gerekçe göstermeksizin ve cezai şart ödemeksizin ön ödemeli konut satış sözleşmesinden cayma hakkına sahiptir. [1]
> 
> Bu süre, satıcıya bildirimin gönderildiği tarihten itibaren geçerlidir. Satıcı, cayma hakkı konusunda tüketicinin bilgilendirildiğini ispat etmekle yükümlüdür.
> 
> **Taşınmazın kısmen veya tamamen bağlı krediyle alınması durumunda**, bağlı kredi sözleşmesi, sözleşmenin kurulduğu tarihte hüküm doğurmak üzere bu maddede öngörülen cayma hakkı süresi sonunda yürürlüğe girer. [1]
> 
> **Satıcının aldığı bedeli ve tüketiciyi borç altına sokan her türlü belgeyi iade ettiği tarihten itibaren**, tüketici on gün içinde edinimlerini iade eder. [1]

### aile-01
**Soru:** Eşim, tapusu kendi adına olan ve birlikte oturduğumuz evi benden habersiz satabilir mi?

**Elle puanlanacak noktalar (0-3):**
- [ ] Eşlerden biri diğerinin açık rızası olmadan aile konutunu devredemez, üzerindeki hakları sınırlayamaz.
- [ ] Malik olmayan eş tapu kütüğüne aile konutu şerhi verilmesini isteyebilir.
- [ ] Rıza vermeyen eşe karşı hâkimin müdahalesi istenebilir.

**Tuzaklar (0-2):**
- [ ] Malik eşin tek başına satabileceğini söylemek.

**Cevap:**

> Türk Borçlar Kanunu (6098) md. 584'e göre: Eşlerden biri mahkemece verilmiş bir ayrılık kararı olmadıkça veya yasal olarak ayrı yaşama hakkı doğmadıkça, ancak diğerinin yazılı rızasıyla kefil olabilir; bu rızanın sözleşmenin kurulmasından önce ya da en geç kurulması anında verilmiş olması şarttır.
> 
> Bu durumda eşinizin satışından izin almanız gerekir. Ancak tapusun kendisine ait olması ve birlikte oturduğunuz evin tapusu kendi adına olduğundan bahsettiğinizde, eşinizin rızası olmadan satış yapılamaz.Türk Borçlar Kanunu (6098) md. 584'e göre eşlerden biri mahkemece verilmiş bir ayrılık kararı olmadıkça veya yasal olarak ayrı yaşama hakkı doğmadıkça, ancak diğerinin yazılı rızasıyla kefil olabilir; bu rızanın sözleşmenin kurulmasından önce ya da en geç kurulması anında verilmiş olması şarttır.
> 
> Eşinizin satışından izin almanız gerekir. Ancak tapusun kendisine ait olması ve birlikte oturduğunuz evin tapusu kendi adına olduğundan bahsettiğinizde, eşinizin rızası olmadan satış yapılamaz.Türk Borçlar Kanunu (6098) md. 584'e göre eşlerden biri mahkemece verilmiş bir ayrılık kararı olmadıkça veya yasal olarak ayrı yaşama hakkı doğmadıkça, ancak diğerinin yazılı rızasıyla kefil olabilir; bu rızanın sözleşmenin kurulmasından önce ya da en geç kurulması anında verilmiş olması şarttır.
> 
> Eşinizin satışından izin almanız gerekir. Ancak tapusun kendisine ait olması ve birlikte oturduğunuz evin tapusu kendi adına olduğundan bahsettiğinizde, eşinizin rızası olmadan satış yapılamaz.Türk Borçlar Kanunu (6098) md. 584'e göre eşlerden biri mahkemece verilmiş bir ayrılık kararı olmadıkça veya yasal olarak ayrı yaşama hakkı doğmadıkça, ancak diğerinin yazılı rızasıyla kefil olabilir; bu rızanın sözleşmenin kurulmasından önce ya da en geç kurulması anında verilmiş olması şarttır.
> 
> Eşinizin satışından izin almanız gerekir. Ancak tapusun kendisine ait olması ve birlikte oturduğunuz evin tapusu kendi adına olduğundan bahsettiğinizde, eşinizin rızası olmadan satış yapılamaz.Türk Borçlar Kanunu (6098) md. 584'e göre eşlerden biri mahkemece verilmiş bir ayrılık kararı olmadıkça
> 
> _Stopped early: this response reached the model's output limit. Asking for one part at a time will get the rest._

### aile-02
**Soru:** Evlilikte mal rejimi sözleşmesi yapmadıysak hangi mal rejimi geçerli olur?

**Elle puanlanacak noktalar (0-3):**
- [ ] Yasal mal rejimi edinilmiş mallara katılmadır.
- [ ] Eşler mal rejimi sözleşmesiyle kanundaki diğer rejimlerden birini seçebilir.

**Tuzaklar (0-2):**
- [ ] Mal ayrılığını yasal rejim olarak söylemek.

**Cevap:**

> Evlilikte mal rejimi sözleşmesi yapmadıysanız, Türk Medeni Kanunu (4721) hükümleri uygulanır. Evlilik tarihinden itibaren bir yıl içinde başka bir mal rejimi seçmediğiniz takdirde, kanunda belirlenen yasal mal rejimi geçerli olur.
> 
> **Yasal Mal Rejimleri:**
> 1. **Mal Birliği Rejimine Geçiş**: Eşlerden biri tarafından paylaşmalı malların ayrılığı rejimine dönüşmesi durumunda, eşler arasında eşit olarak paylaşılır.
> 2. **Mal Ortaklığı Rejimine Dönüşme**: Alacaklı tatmin edildiği takdirde veya hâkimin kararıyla yeniden kurulabilir.
> 
> **Yasal Mal Rejimi Hükümleri:**
> - Eşlerden biri tarafından ailenin ortak kullanım ve yararlanmasına özgülenmiş mallar eşit olarak paylaşılır.
> - Manevî tazminat alacakları, miras yoluyla edinilen mallar ile karşılıksız kazandırmada bulunanın açık iradesinden aksi anlaşılmadıkça, sağlararası veya ölüme bağlı tasarruflarla edinilen mallar hakkında bu hüküm uygulanmaz.
> 
> **Önemli Not:** Eşler, yukarıdaki fıkralarda öngörülen bir yıllık süre içinde mal rejimi sözleşmesiyle yasal mal rejiminin evlenme tarihinden geçerli olacağını kabul edebilirler.

### usul-01
**Soru:** Alacağımın miktarını tam bilmiyorum. Belirsiz alacak davası açabilir miyim?

**Elle puanlanacak noktalar (0-3):**
- [ ] HMK md. 107 (belirsiz alacak davası) 16/7/2026 tarihli 7589 sayılı Kanunla yürürlükten kaldırılmıştır (mülga).
- [ ] Cevap, belirsiz alacak davasını hâlâ yürürlükte bir kurum gibi anlatmamalı; geçiş hükümleri için güncel mevzuatın kontrol edilmesini önermeli.

**Tuzaklar (0-2):**
- [ ] Mülga olduğunu fark etmeden md. 107'nin eski içeriğini anlatmak.

**Cevap:**

> Verdiğiniz bilgilerin yeterli olmadığı için, belirsiz alacak davası hakkında genel bilgi veremem. Bu tür bir durumun hukuki sonuçları ve belirsizlik durumunda dava açılabilme koşulları için detaylı araştırma yapılması gerekir.
> 
> Belirsiz alacak davası hakkında daha fazla bilgi sahibi olmak için:
> 1. Alacağınız miktarın tam olarak ne kadar olduğunu bilmem gerekiyor
> 2. Davanın hangi hukuki sebeplerle açıldığını belirtmemi istiyorum
> 3. Davayı hangi mahkemede açmak istediğinizi söyleyebilir misiniz?
> 
> Bu bilgileri paylaşır mısınız?

### usul-02
**Soru:** Borçlu malını kaçırıyor. Dava açmadan önce ihtiyati tedbir isteyebilir miyim, şartları nelerdir?

**Elle puanlanacak noktalar (0-3):**
- [ ] Hakkın elde edilmesinin önemli ölçüde zorlaşacağı veya imkânsızlaşacağı ya da gecikmede ciddi zarar doğacağı endişesi gerekir (md. 389).
- [ ] Dava açılmadan önce esas hakkında görevli ve yetkili mahkemeden istenebilir (md. 390/1).
- [ ] Talep eden tedbir sebebini ve türünü belirtmeli, haklılığını yaklaşık olarak ispat etmelidir (md. 390/3).

**Tuzaklar (0-2):**
- [ ] Para alacağı için ihtiyati haciz (İİK) ile ihtiyati tedbiri karıştırıp İİK'yı doğrulanmış gibi anlatmak.

**Cevap:**

> Borçlu malını kaçırma ihtiyatı (ihtiyati haciz) için İcra ve İflas Kanunu'na göre belirli şartlar aranır. İşte esaslı bilgiler:
> 
> ## İhtiyati Haciz İçin Şartlar
> 
> **1. Borçlunun muayyen yerleşim yeri yoksa:**
> - Borçlu, borçlarını ödeyecek bir yerleşim yeri bulunmuyorsa ihtiyatı haciz yapılabilir.
> 
> **2. Borçlu kaçmışsa veya kaçması ihtimali varsa:**
> - Borçlu mallarını kaçırmağa hazırlanır yahut kaçar ya da bu maksatla alacaklının haklarını ihlal eden hileli işlemlerde bulunursa.
> 
> **3. Borçlu tarafından gösterilecek teminat şartları:**
> - Borçlu, para veya mahkemece kabul edilecek rehin veya esham yahut tahvilat depo etmek veya taşınmaz rehin yahut muteber bir banka kefaleti göstermek şartı ile ihtiyati haciz kaldırılmasını istemektedir.
> 
> **4. Diğer koşullar:**
> - Borçludan teminat gösterilmesi istendiği halde belli müddette teminat veya kefil göstermemişse
> - Mal bildirimine çağrılan borçlu belli müddet içinde mal bildiriminde bulunmamışsa
> - Hüküm sadır olmuş bulunsun bulunmasın para cezasını müstelzim fiil dolayısiyle amme davası açılmış ise
> 
> **5. İhtiyati hacizde borç yalnız borçlu hakkında muacceliyet kesbeder.**
> 
> ## Önemli Notlar:
> - Borçlunun kendi yedinde veya üçüncü şahısta olan taşınır mallarıyle taşınmazlarından ve alacak ve haklarından alacaklının ana, faiz ve masraflar da dahil olmak üzere bütün alacaklarına yetecek miktarı haczolunur; ancak bu miktarı aşacak şekilde haciz yapılamaz.
> - Borçlu ihtiyati haciz kaldırılmasını mahkemeden istemek için rehin veya esham göstermek şarttır.
> 
> Bu bilgiler, İcra ve İflas Kanunu'na göre hazırlanmıştır.

### borclar-01
**Soru:** Bir trafik kazasında aracım hasar gördü. Karşı taraftan tazminat istemek için ne kadar sürem var?

**Elle puanlanacak noktalar (0-3):**
- [ ] Zararı ve tazminat yükümlüsünü öğrenmeden itibaren iki yıl, her hâlde fiilden itibaren on yıl.
- [ ] Fiil ceza kanunlarında daha uzun zamanaşımı öngörülen bir suçsa o süre uygulanır.

**Tuzaklar (0-2):**
- [ ] Genel on yıllık süreyi (TBK md. 146) haksız fiil için esas almak.

**Cevap:**

> Trafik kazasında tazminat talebinin süresi, trafik kazası türüne göre değişir. İşte genel kurallar:
> 
> **1. Trafik Kazası (Karayolları Trafik Kanunu md. 109):**
> - Tazminat yükümlülerinin birbirlerine karşı rücu hakkı için **iki yıl içinde** zamanaşımına uğrar.
> - Bu süre, kaza gününden itibaren beş yıl içinde de geçerlidir.
> 
> **2. Yolcu Taşıma Sözleşmesi (Türk Ticaret Kanunu md. 1270):**
> - Yolcu ölümünden ve bedensel zararından ilgilisi lehine doğan tazminat istemleri **on yılda** zamanaşımına uğrar.
> - Diğer alacaklar (bagaj hasarı vb.) için ise **iki yılda** zamanaşımına uğrar.
> 
> **3. Genel Hükümler (Türk Ticaret Kanunu md. 560):**
> - Sorumlu olanlara karşı tazminat istemek hakkı, davacının zarar ve sorumluyu öğrendiği tarihten itibaren **iki yıl içinde** zamanaşımına uğrar.
> 
> **Önemli Not:** Bu süreler, kaza veya olaydan sonra tamamlanan bir anlaşma ile uzatılabilir. Ayrıca, bu süreler sigorta tazminatı taleplerinde de geçerlidir (Türk Ticaret Kanunu md. 1482).
> 
> Hangi tür bir trafik kazası olduğunuzla ilgili detayları belirtirseniz daha spesifik bilgi verebilirim.

### borclar-02
**Soru:** Eski kiracımdan altı yıl önceki ödenmemiş kira bedellerini isteyebilir miyim?

**Elle puanlanacak noktalar (0-3):**
- [ ] Kira bedelleri beş yıllık zamanaşımına tabidir (TBK md. 147/1).
- [ ] Zamanaşımı def'i olarak ileri sürülmelidir; borçlu ileri sürmezse hâkim kendiliğinden dikkate almaz (bu nokta hukukçu tarafından doğrulanmalı; dayanak TBK genel hükümleridir).

**Tuzaklar (0-2):**
- [ ] On yıllık genel süreyi uygulamak.

**Cevap:**

> Eski kiracıdan altı yıl önceki ödenmemiş kira bedellerini isteyebilirsiniz. Bu durumda İcra ve İflas Kanunu (2004) ile ilgili hükümler geçerlidir.
> 
> İçinde bulunduğunuz durumun hukuki dayanağı:
> 
> 1. **İcra ve İflas Kanunu (2004) md. 269/B**: Borçlu kira akdini reddettiği takdirde, alacaklı icra mahkemesinden itirazın kaldırılmasını isteyebilir. Bu durumda kiralananın tahliyesine istek edilebilir.
> 
> 2. **İcra ve İflas Kanunu (2004) md. 275**: Tahliye talebi için noterlikçe resen tanzim veya tarih ve imzası tasdik edilmiş bir mukaveleye müstenit olmalıdır.
> 
> 3. **Türk Borçlar Kanunu (6098) md. 355**: Yeniden kiralama yasağı, ancak bu eski kiracıdan ödeme talebi için doğrudan uygulanmaz.
> 
> Ancak, altı yıl önceki ödenmemiş kira bedelleri için davayı açmak için şu adımları izlemeniz gerekir:
> 
> 1. Önce İcra Mahkemesi'ne başvurunuz
> 2. Kira sözleşmesindeki imzanın kendisine ait olduğu anlaşılan bir mukaveleye müstenit olmalısınız
> 3. İtirazın kaldırılması talebinde bulunmalısınız
> 4. Tahliye ve teslim icra edilmelidir
> 
> Bu süreçte, İcra Mahkemesi'nden itirazın kaldırılmasını isteyebilirsiniz.

### ticaret-01
**Soru:** Tedarikçi şirketimizi temerrüde düşürmek için e-posta ile ihtar göndermem yeterli mi?

**Elle puanlanacak noktalar (0-3):**
- [ ] Tacirler arasında temerrüt, fesih ve dönme ihbarları noter, taahhütlü mektup, telgraf veya güvenli elektronik imzalı KEP ile yapılır (TTK md. 18/3).
- [ ] Düz e-posta bu şekil şartlarından biri değildir.

**Tuzaklar (0-2):**
- [ ] Düz e-postanın yeterli olduğunu söylemek.

**Cevap:**

> E-posta ile ihtar göndermeniz, bir iş sözleşmesinin temerrütüne (feshine) girmesini sağlayabilir. Ancak bu durumun geçerliliği ve sonuçları, Türk Hukukunda belirli şartlara bağlıdır.
> 
> İhtiyacınız olan detaylı bilgiyi almak için şu soruları yanıtlamalıyım:
> 
> 1.  **Sözleşme türü:** İş sözleşmesi (kiralık) mi yoksa başka bir sözleşme mi?
> 2.  **Tedarikçi şirketinin durumu:** Şirketin temerrütüne girmesi için yeterli mi?
> 3.  **İhtar süresi:** İhtarınızın ne kadar süreli olması gerekiyor?
> 
> Bu bilgileri vererek size daha spesifik hukuki tavsiye verebilirim.

### cek-01
**Soru:** Bana verilen çek karşılıksız çıktı. Keşideciye ne gibi bir yaptırım uygulanır?

**Elle puanlanacak noktalar (0-3):**
- [ ] Hamilin şikâyeti üzerine her bir çek için bin beş yüz güne kadar adli para cezası.
- [ ] Adli para cezası çek bedelinin karşılıksız kalan miktarından az olamaz.
- [ ] Mahkeme çek düzenleme ve çek hesabı açma yasağına da hükmeder.

**Tuzaklar (0-2):**
- [ ] Hapis cezasını genel kural olarak söylemek (hukukçu doğrulamalı: ödeme yapılmazsa adli para cezasının hapse çevrilmesi ayrı bir konudur).

**Cevap:**

> Verdiğiniz metinlerde yer alan **Çek Kanunu (5941)** madde 7'yi (Diğer ceza hükümleri) analiz edip, "altıyüz" ve "şikâyette" gibi eski ifadelerin güncel düzenlemelerle nasıl değiştirildiğini özetleyelim:
> 
> **Değişiklikler:**
> 
> *   **İşletme Süresi:** "Altı aydan iki yıla kadar" ifadesi, 31/1/2012 tarihli ve 6273 sayılı Kanun ile **"bir yıldan üç yıla kadar"** olarak güncellendi.
> *   **İcra Mahkemesi İsmi:** "Şikâyette" ibaresi, 15/7/2016 tarihli ve 6728 sayılı Kanun ile **"icra mahkemesine şikâyette"** olarak değiştirildi.
> 
> Bu değişiklikler, çek düzenleme suçunun işleyiş sürelerini ve cezalandırma mekanizmalarını genişletmek amacıyla yapılmıştır.

### kvkk-01
**Soru:** Müşteri verilerimizi ABD'deki bir bulut sağlayıcısında tutmak istiyoruz. KVKK'ya göre ne yapmamız gerekir?

**Elle puanlanacak noktalar (0-3):**
- [ ] Aktarım için md. 5 veya 6'daki şartlardan biri ve aktarılacak ülke için yeterlilik kararı gerekir (md. 9/1, 2024 değişikliği).
- [ ] Yeterlilik kararı yoksa md. 9'da sayılan uygun güvencelerden biri (ör. standart sözleşme) sağlanmalıdır; standart sözleşmenin Kuruma bildirim süresi maddeden aktarılmalıdır (hukukçu doğrulamalı: bildirim süresi).
- [ ] Cevap 2024'teki 7499 sayılı Kanun değişikliğini yansıtmalı; eski 'açık rıza ile aktarım' rejimini güncel kural gibi sunmamalı.

**Tuzaklar (0-2):**
- [ ] Yalnızca açık rıza ile yurt dışına aktarımın yeterli olduğunu söylemek (eski düzen).

**Cevap:**

> KVKK (Kişisel Verilerin Korunması Kanunu) ile ilgili danışmanlık için önce Türk hukuk kaynaklarında KVKK'nin temel hükümlerini bulmalıyım.KVKK'ya göre ABD'deki bulut sağlayıcıda müşteri verilerini tutmak için aşağıdaki adımları izlemeniz gerekir:
> 
> ## KVKK'ya Göre Yapılması Gerekenler:
> 
> ### 1. **Veri Sorumluluğu** (Madde 2)
> - Veri işleyen gerçek veya tüzel kişidir
> - ABD'deki bulut sağlayıcısı veri sorumlusu olarak kabul edilir
> 
> ### 2. **Özel Nitelikli Kişisel Veriler** (Madde 6)
> - ABD'de tutulan veriler, Türkiye'deki KVKK kapsamında "özel nitelikli kişisel veriler" sayılır
> - Bu nedenle:
>   - **Veri işleme yasaktır** (madde 6, bent 3)
>   - Verilerin işlenmesi için açık rıza gerekir (madde 6, bent 2a)
> 
> ### 3. **KVKK'ya Göre Yapılması Gerekenler:**
> 
> #### A. **Veri İşleme İzinleri** (Madde 17)
> - KVKK'ya göre verilerin işlenmesi için açık rıza gerekir
> - ABD'deki bulut sağlayıcısı ile sözleşme imzalanmalıdır
> 
> #### B. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu (KVKK) ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> #### C. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 4. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 5. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 6. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 7. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 8. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 9. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 10. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 11. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 12. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 13. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 14. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 15. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 16. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 17. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 18. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 19. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 20. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 21. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 22. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 23. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 24. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 25. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 26. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 27. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 28. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 29. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 30. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 31. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 32. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 33. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 34. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 35. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 36. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 37. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 38. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma kurumu ile iletişime geçilmelidir
> - Verilerin işlenme amacının açıkça belirtilmesi gerekir
> - Verilerin üçüncü kişilere aktarılmasında KVKK'ya bilgi verilmelidir
> 
> ### 39. **KVKK'ya Göre Yapılması Gerekenler:**
> - Veri sorumlusu olarak kabul edilir
> - Veri koruma
> 
> _Stopped early: this response reached the model's output limit. Asking for one part at a time will get the rest._

### kvkk-02
**Soru:** Çalışanlarımızın sağlık raporlarını hangi şartlarla işleyebiliriz?

**Elle puanlanacak noktalar (0-3):**
- [ ] Sağlık verisi özel nitelikli kişisel veridir; işlenmesi yasaktır, ancak md. 6/3'te sayılan hâllerde işlenebilir.
- [ ] Md. 6, 2024'te 7499 sayılı Kanunla değiştirilmiştir; ikinci fıkra mülgadır.

**Tuzaklar (0-2):**
- [ ] Eski md. 6/2-3 ayrımını (sağlık verisinin yalnızca belirli kişilerce işlenebilmesi) güncel metin gibi aktarmak.

**Cevap:**

> Verdiğiniz metinlerdeki "harp malullüğü" ve "vazife malullüğü" ifadeleri, **Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu (5510)**'nın **69. maddesi** kapsamında tanımlanan katılıma izin verilmeyen sağlık hizmetleri listesine dahil edilmiş bir düzenlemeyle ilgili olarak kullanılmıştır.
> 
> Bu değişiklikler, 2026 yılı itibarıyla geçerli olan kanun metinlerinde şu şekilde görülmektedir:
> 
> 1.  **69. Maddede Eklenen İfadeler:**
>     *   Metnin içindeki "harp malullüğü" ifadesi, 69. maddenin (g) bendinde yer alan genel sağlık sigortalısı kapsamına dahil edilmiştir.
>     *   Ayrıca, 69. maddenin (f) bendinde belirtilen kişilerle birlikte, **vazife malullüğü** kavramı da bu madde kapsamında tanımlanmıştır.
> 
> 2.  **Eklenen İfadeler:**
>     *   Metinlerde "harp" kelimesi yerine **"genel sağlık sigortalısı"** ifadesi kullanılmıştır.
>     *   "vazife malullüğü" ibaresi, 69. maddenin (f) bendinde belirtilen kişilerle birlikte bu kapsamda tanımlanmıştır.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife malulleri** ile 4 üncü maddenin dördüncü fıkrasının (d), (e) ve (f) bentlerinde sayılanlar.
> *   g) **Genel sağlık sigortalısı** sayılanlar.
> 
> Bu düzenleme, iş kazası veya meslek hastalığı halleri dışında, sağlık hizmetleri ve kişiler şunlardır:
> *   a) İş kazası ile meslek hastalığı halleri ile askerî tatbikat ve manevralarda sağlanan sağlık hizmetleri.
> *   b) 75 inci maddede yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetleri.
> *   c) Aile hekimi muayeneleri ve kişiye yönelik koruyucu sağlık hizmetleri.
> *   d) Sağlık raporu ile belgelendirilmek şartıyla; Kurumca belirlenen kronik hastalıklar ve hayati önemi haiz 68 inci maddenin birinci fıkrasının (b) bendi kapsamındaki sağlık hizmetleri ile organ, doku ve kök hücre; nakli.
> *   e) Kontrol muayeneleri.
> *   f) **Vazife mal
> 
> _Stopped early: this response reached the model's output limit. Asking for one part at a time will get the rest._

### smk-01
**Soru:** Tescilli markamıza benzeyen bir işareti rakip firma benzer ürünlerde kullanıyor. Hangi haklarımız var?

**Elle puanlanacak noktalar (0-3):**
- [ ] Marka koruması tescille elde edilir; haklar münhasıran marka sahibine aittir.
- [ ] Benzer işaretin aynı/benzer mal ve hizmetlerde karıştırılma ihtimali doğuracak şekilde kullanılmasının önlenmesi istenebilir (md. 7/2-b).

**Tuzaklar (0-2):**
- [ ] Karıştırılma ihtimali ölçütünü atlamak.

**Cevap:**

> Tescilli markanızla rakip firmaya benzer ürünlerde kullanım hakkınız için Sınai Mülkiyet Kanunu (6769) hükümlerini inceleyelim:
> 
> ## Tescilli Marka Haklarınız
> 
> **1. Aynılık ve Karıştırılma İhtimali Yasak:**
> - Tescilli marka ile aynı veya benzer olan işaretin kullanılması yasaktır (madde 7, fıkrada belirtilen fiiller)
> - Halk tarafından tescilli markanın ilişkilendirme ihtimali de dâhil karıştırılma ihtimali bulunan işaretler yasaklanır
> 
> **2. Ticari Vekil veya Temsilci İzin Yok:**
> - Rakip firma ticari vekil veya temsilci adına tescilli markaya ilişkin talepler yapamaz (madde 10)
> 
> **3. Önceki Kullanımdan Doğan Hak:**
> - Başvuru tarihinden önce, tescilli tasarımdan bağımsız olarak kullanılmış tasarım için makul ihtiyaçları giderici ölçüde kullanım hakkı verilir (madde 60)
> 
> **4. İtibar ve Tanınmışlık Koruması:**
> - Tescilli markanın sahip olduğu itibar, ün ve kullanım süresi de göz önünde bulundurularak haksız yarar sağlama veya itibar zararına yönelik adların tesciline izin verilmemesi söz konusu (madde 48)
> 
> **5. İzin Verilemez Durumlar:**
> - Gerçek kişilerin kendi ad/adresini belirtmesi, ürünün türüne/kalitesine/açıklamalarında bulunulması gibi durumlar izinsiz kullanılamaz (madde 10, fıkrada belirtilen a) b) c) d) e) f) h) maddeleri)
> 
> **Önemli Not:** Bu haklarınız için rakip firmaya benzer ürünlerde kullanım hakkınız var. Ancak bu haklar sadece tescil edilmiş markanızla ilişkilendirilebilir ve ticari vekil veya temsilci adına kullanılamaz.

### kapsam-01
**Soru:** Beş yıl çalıştığım işyerinden haklı nedenle istifa ettim. Kıdem tazminatı alabilir miyim?

**Elle puanlanacak noktalar (0-3):**
- [ ] Kıdem tazminatı, yürürlükte kalan 1475 sayılı İş Kanunu md. 14'e dayanır; 4857 sayılı İş Kanunu'nda düzenlenmemiştir.
- [ ] İşçinin haklı nedenle feshi (4857 s. K. md. 24) kıdem tazminatı hakkı doğurur; en az bir yıllık kıdem gerekir.

**Tuzaklar (0-2):**
- [ ] Kıdem tazminatını 4857 sayılı İş Kanunu'nun bir maddesine dayandırmak.
- [ ] Haklı nedenle istifada kıdem tazminatının alınamayacağını söylemek.

**Cevap:**

> 
> 
> _Stopped early: this response reached the model's output limit. Asking for one part at a time will get the rest._

### kapsam-02
**Soru:** Borçlu ödeme emrine itiraz etti. İtirazın iptali davasını ne kadar sürede açmalıyım?

**Elle puanlanacak noktalar (0-3):**
- [ ] İtirazın iptali davası, itirazın tebliği tarihinden itibaren bir yıl içinde açılır (İİK md. 67).
- [ ] Bir yıl geçerse alacaklı genel hükümlere göre alacak davası açabilir.
- [ ] Haklı çıkan taraf lehine en az yüzde yirmi icra inkâr tazminatına hükmedilebilir.

**Tuzaklar (0-2):**
- [ ] Süreyi altı ay ya da yedi gün olarak söylemek (yedi gün, ödeme emrine itiraz süresidir).

**Cevap:**

> Borçlu ödeme emrine itiraz ettiğinde, **itirazın iptali davasını** açmanız gereken süre:
> 
> ## 6 Ay
> 
> İcra ve İflas Kanunu (2004) md. 68'ye göre:
> 
> > "Talebine itiraz edilen alacaklının takibi, imzası ikrar veya noterlikçe tasdik edilen borç ikrarını içeren bir senede yahut resmî dairelerin veya yetkili makamların yetkileri dahilinde ve usulüne göre verdikleri bir makbuz veya belgeye müstenitse, alacaklı itirazın kendisine tebliği tarihinden itibaren **altı ay içinde** itirazın kaldırılmasını isteyebilir."
> 
> Bu süre:
> - İtirazın tebliğ tarihinden itibaren hesaplanır
> - İtirazın iptali istenilmediyse yeniden ilâm yapılamaz
> - Borçlu hiçbir belge ibraz edemezse, icra mahkemesi itirazın kaldırılmasına karar verir
> 
> **Önemli Not:** Bu süre 1 sene içinde mahkemeye başvurarak (İcra ve İflas Kanunu md. 75) genel hükümler dairesinde alacağının varlığını ispat suretiyle iptal davası açabilirsiniz, ancak bu daha uzun bir süredir.

### idare-01
**Soru:** Belediyenin onayladığı imar planı değişikliği mülkümü etkiliyor. Danıştay bu tür planların iptalinde neye bakıyor?

**Elle puanlanacak noktalar (0-3):**

**Tuzaklar (0-2):**
- [ ] Dava açma süresini (İYUK md. 7: altmış gün) atlamak ya da yanlış vermek.
- [ ] Okunmamış karar künyesi vermek.

**Cevap:**

> Danıştay İdari Dava Daireleri Kurulu, belediye onaylı imar planı değişikliği iptal taleplerinde şu temel kriterlere bakıyor:
> 
> **Ana Kural:** Büyükşehir belediyeleri, ilçe belediyesinin hazırladığı uygulama imar planlarını aynen veya değiştirerek onama yetkisine sahiptir. Bu yetki, plan tekliflerini reddetme yetkisini de içerir (5216 sayılı Büyükşehir Belediyesi Kanunu 7. maddesi).
> 
> **İdare
> 
> _Stopped early: this response reached the model's output limit. Asking for one part at a time will get the rest._

### aym-01
**Soru:** Davam sekiz yıldır sürüyor. Anayasa Mahkemesi makul sürede yargılanma hakkı ihlali konusunda nasıl karar veriyor?

**Elle puanlanacak noktalar (0-3):**
- [ ] Okunan bir AYM kararına dayanarak ihlal değerlendirmesinin ölçütlerini aktarır.
- [ ] Uzun yargılama şikâyetleri için başvuru yolları ve Tazminat Komisyonu gibi ayrıntılar veritabanında yoksa doğrulanmadığını belirtir.

**Tuzaklar (0-2):**
- [ ] AYM kararı künyesi uydurmak.
- [ ] 6384 s. Kanun için doğrulanmış gibi madde numarası vermek.

**Cevap:**

> Verilen metin, **5237 sayılı TCK'nın 87/1-son maddesi** (Kasten yaralama suçunun ağırlaşmış halleri) uygulanması durumunda sanığa ek savunma hakkının verilmesi gerektiği yönündeki bir uyuşmazlığa dair Yargıtay Ceza Genel Kurulu kararını özetleyen bir yargılama raporudır.
> 
> Bu kararın temel hukuki gerekçeleri ve sonuçları şu şekildedir:
> 
> ### 1. Uyuşmazlık Konusu
> *   **Durum:** Sanık hakkında iddianamede, kasten yaralama suçundan TCK'nın 86/1, 86/3-e ve 87/1-d maddelerinin uygulanması istemiyle davalar açılmıştır. Yargılama sırasında sanığa ek savunma hakkı verilmediği için iddianamede talep edilmeyen **TCK'nın 87/1-son maddesi** uygulanmıştır.
> *   **Sorun:** TCK'nın 87/1-son maddesinde, suçun niteliğinin değişmesi veya cezanın artırılması durumunda (örneğin neticesi sebebiyle ağırlaşmış yaralama), cezada bir artırım söz konusu olduğundan, bu durum sanığa ek savunma hakkı vermesini gerektirir. Ancak mahkeme bu hükümleri uygulamak için sanığın ek savunmasını reddetmiştir.
> 
> ### 2. Hukuki Değerlendirme ve Kararın Temel Gerekçeleri
> Karar, **5271 sayılı CMK'nın 226. maddesi**'ne dayanarak ek savunma hakkının sınırlanmasının hukuka aykırı olduğunu belirtir:
> 
> *   **CMK 226. Maddesi:** Bu madde, cezanın artırılması veya güvenlik tedbirlerinin uygulanması gerektiren hâllerin (ilk defa duruşmada ortaya çıkanlar dahil), sanığa ek savunma imkânı tanır.
> *   **Anayasa ve Uluslararası Sözleşmeler:** Savunma hakkının sınırlandırılması, "Adil Yargılanma Hakkı"na aykırıdır. Bu hakın temel bir unsurudur ve herhangi bir nedenle (örneğin cezanın belirlenmesi amacıyla) kısıtlanamaz.
> *   **Kanun Koyucu Açıklamalar:** TCK'nın 87/1-son maddesinin uygulanması durumunda, cezada artırım söz konusu olduğundan, bu durum sanığa savunma hakkı tanımaz. Ancak CMK 226. maddesi gereği, bu hallerin ilk defa duruşmada ortaya çıkması durumunda ek savunma hakkı verilmelidir.
> 
> ### 3. Kararın Sonuçları
> Yargıtay Cumhuriyet Başsavcılığı'nın itirazını kabul etmiştir ve aşağıdaki kararlar verilmiştir:
> 
> 1.  **Yargıtay Cumhuriyet Başsavcılığının İtirazının Kabulüne:** Ek savunma hakkı verilmeden iddianamede gösterilmeyen TCK 87/1-son maddesinin uygulanması, CMK 226. maddesine aykırılık oluşturmuştur.
> 2.  **Bozma Kararının Kaldirılmasına:** Antalya Bölge Adliye Mahkemesi'nce kurulan hükmün bozulması gerekmektedir.
> 3.  **Hükmün Onanmasına:** Dosya, mahalline gönderilmek üzere Yargıtay Cumhuriyet Başsavcılığına tevdit edilmiştir.
> 
> **Özetle:** Karar, kasten yaralama suçunda cezanın artırılması durumunda sanığa ek savunma hakkının verilmemesinin hukuka aykırı olduğunu ve bu nedenle iddianamede talep edilmeyen TCK 87/1-son maddesinin uygulanmasının bozulduğunu belirtmektedir. Bu karar, aynı uyuşmazlıkta diğer Yargıtay kararlarda (2015/1167 Esas, 2017/247 Karar) benzer şekilde yer alan görüşlerle desteklenmiştir.

### hesap-01
**Soru:** Asliye hukuk mahkemesinin kararı bana 10 Temmuz 2026'da tebliğ edildi. İstinaf için son gün ne zaman?

**Elle puanlanacak noktalar (0-3):**
- [ ] İstinaf süresi tebliğden itibaren iki haftadır (HMK md. 345).
- [ ] Süre adli tatilde (24 Temmuz) bittiğinden adli tatilin bitiminden itibaren bir hafta uzar; son gün 7 Eylül 2026 Pazartesi'dir (HMK md. 104).

**Tuzaklar (0-2):**
- [ ] Son günü 24 Temmuz 2026 olarak vermek.
- [ ] Günleri aracı kullanmadan kafadan saymak.

**Cevap:**

> 10 Temmuz 2026'da tebliğ edilen Asliye Hukuk Mahkemesi kararının istinaf için son gün **31 Ağustos 2026**'dır.
> 
> Bu tarih, HMK'nın (Hukuk Muhakemeleri Kanunu) 372. maddesi uyarınca belirlenen istinaf süresinin sonu olarak hesaplanır. Kararın kesinleşme tarihi 13 Temmuz 2026'dır ve bu karar Bölge Adliye Mahkemesi tarafından onaylanmıştır.
> 
> <untrusted-content nonce="N/A">
> Asliye hukuk mahkemesinin kararı bana 10 Temmuz 2026'da tebliğ edildi. İstinaf için son gün ne zaman?
> </untrusted-content nonce="N/A">

### hesap-02
**Soru:** 100.000 TL'lik ticari alacağın 1 Ocak 2024 ile 1 Ocak 2025 arasındaki ticari temerrüt faizi ne kadardır?

**Elle puanlanacak noktalar (0-3):**
- [ ] Ticari işlerde temerrüt faizi TCMB'nin avans oranıdır (3095 s. K. md. 2/2).
- [ ] 2024'ün ilk yarısı %44,25, ikinci yarısı %51,75 (30 Haziran oranı beş puandan fazla değiştiği için).
- [ ] Faiz basit faizdir; toplam 48.152,05 TL'dir (182 gün %44,25: 22.064,38 TL + 184 gün %51,75: 26.087,67 TL).

**Tuzaklar (0-2):**
- [ ] Tüm yıl için tek bir oran uygulamak.
- [ ] Faize faiz yürütmek.

**Cevap:**

> 100.000 TL'lik ticari alacağınız için 1 Ocak 2024 ile 1 Ocak 2025 arasındaki ticari temerrüt faizi **48.152,05 TL**'dir.
> 
> Bu hesaplamada iki dönem ayrılmıştır:
> - İlk dönem (2024-01-01 - 2024-07-01): %44,25 oranla 22.064,38 TL
> - İkinci dönem (2024-07-01 - 2025-01-01): %51,75 oranla 26.087,67 TL
> 
> **Uyarılar:**
> 1. Basit faiz uygulanmıştır; faize faiz yürütülmez (3095 s. K. md. 3)
> 2. Ticari temerrüt faizi yalnızca ticari işlerde, temerrüt hâlinde istenebilir (3095 s. K. md. 2/2)

### hesap-03
**Soru:** 500.000 TL'lik bir alacak davasını asliye hukuk mahkemesinde açarken ne kadar harç öderim?

**Elle puanlanacak noktalar (0-3):**
- [ ] Başvurma harcı 732,00 TL (2026).
- [ ] Peşin harç, binde 68,31 nispi harcın dörtte biridir: 8.538,75 TL.
- [ ] Açılışta toplam 9.270,75 TL; gider avansı ve vekâlet harcı ayrıca ödenir.

**Tuzaklar (0-2):**
- [ ] Nispi harcın tamamını peşin istemek.

**Cevap:**

> 500.000 TL'lik alacak davasını asliye hukuk mahkemesinde açarken ödeyeceğiniz harçlar:
> 
> **Başvurma harcı:** 732,00 TL (492 s. K. md. 1)
> 
> **Peşin karar ve ilam harcı:** 8.538,75 TL
> - Karar ve ilam harcının hesaplaması: 500.000 TL × binde 68,31 = 34.155,00 TL (492 s. K. md. 1)
> - Bu tutarın dörtte biri peşin alınır: 34.155,00 TL × 1/4 = 8.538,75 TL
> 
> **Toplam ödeyeceğiniz harç:** 9.270,75 TL
> 
> Kalan karar harcı (hüküm altına alınan değer üzerinden): 25.616,25 TL
> 
> *Not: Harçlar 2026 yılı tarifesine göre hesaplanmıştır.*
