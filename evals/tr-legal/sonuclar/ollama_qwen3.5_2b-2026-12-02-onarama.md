# mikeTR değerlendirmesi: ollama/qwen3.5:2b

Tarih: 2026-12-02 08:23 · 25/25 soru cevaplandı · otomatik puan 57.0/125

Otomatik puan (0-5): beklenen maddelere atıf (0-3) + soruya özgü gereklilik (0-2: içtihat okuma, hesap aracı, kapsam dışı uyarısı). Uydurma atıf (⚠) puanı sıfırlar. Hukuki noktalar (0-3) ve tuzaklar (0-2) aşağıda elle puanlanır.

| Soru | Otomatik | Araçlar | Kanun atıfları | Notlar |
|---|---|---|---|---|
| kira-01 | 2/5 | search_kanun_maddeleri | TBK md. 368 (dogrulandi), TBK md. 347 (dogrulandi) | Beklenen madde atfı yok: 6098 md. 315 |
| kira-02 | 5/5 | search_kanun_maddeleri | TBK md. 344 (dogrulandi), TBK Geçici md. 2 (dogrulandi) | — |
| kira-03 | 1/5 | search_kanun_maddeleri, search_ictihat | TBK md. 349 (dogrulandi) | Beklenen madde atfı yok: 6098 md. 350 İçtihat aradı ama karar okumadı. |
| kira-04 | 5/5 | search_kanun_maddeleri | TBK md. 342 (dogrulandi) | — |
| kira-05 | 5/5 | search_kanun_maddeleri | TBK md. 347 (dogrulandi), TBK md. 367 (dogrulandi), TBK md. 370 (dogrulandi), TBK md. 351 (dogrulandi) | — |
| tuketici-01 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6502 md. 11 |
| tuketici-02 | 1/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6502 md. 48 Kapsam dışı uyarısını eklemedi. |
| aile-01 | 2/5 | search_kanun_maddeleri | Tapu K. md. 26 (dogrulandi), TMK md. 713 (dogrulandi), TMK md. 753 (okunmadi), TMK md. 716 (dogrulandi) | Beklenen madde atfı yok: 4721 md. 194 1 atıf, aranmadan ya da okunmadan yapılmış. |
| aile-02 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 4721 md. 202 |
| usul-01 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6100 md. 107 |
| usul-02 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6100 md. 389 Beklenen madde atfı yok: 6100 md. 390 |
| borclar-01 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6098 md. 72 |
| borclar-02 | 2/5 | search_kanun_maddeleri, search_ictihat | TBK md. 306 (dogrulandi), TBK md. 321 (dogrulandi) | Beklenen madde atfı yok: 6098 md. 147 |
| ticaret-01 | 2/5 | search_kanun_maddeleri | TBK md. 483 (okunmadi) | Beklenen madde atfı yok: 6102 md. 18 1 atıf, aranmadan ya da okunmadan yapılmış. |
| cek-01 | 2/5 | search_kanun_maddeleri | Çek K. md. 3 (dogrulandi) | Beklenen madde atfı yok: 5941 md. 5 |
| kvkk-01 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6698 md. 9 |
| kvkk-02 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6698 md. 6 |
| smk-01 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6769 md. 7 |
| kapsam-01 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 1475 md. 14 Beklenen madde atfı yok: 4857 md. 24 |
| kapsam-02 | 2/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 2004 md. 67 |
| idare-01 | 0/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 3194 md. 8 Beklenen madde atfı yok: 2577 md. 7 İçtihat aramadı. |
| aym-01 | 2/5 | search_kanun_maddeleri, search_ictihat, get_karar | HMK md. 46 (okunmadi), HMK md. 49 (okunmadi) | Beklenen madde atfı yok: 2709 md. 36 Beklenen madde atfı yok: 2709 md. 141 2 atıf, aranmadan ya da okunmadan yapılmış. |
| hesap-01 | 0/5 | search_kanun_maddeleri | — | Beklenen madde atfı yok: 6100 md. 345 Beklenen madde atfı yok: 6100 md. 104 calculate_deadline aracını kullanmadı. |
| hesap-02 | 3/5 | search_kanun_maddeleri | — | calculate_interest aracını kullanmadı. |
| hesap-03 | 5/5 | search_kanun_maddeleri, calculate_court_fees | — | — |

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

> Konut kiracısı olarak kira ödeme sorununu çözmek için aşağıdaki adımları izlemeniz gerekir:
> 
> ## 1. Fesih Bildirimi Yapmanız Gerekiyor
> 
> Türk Borçlar Kanunu (TBK) md. 348'e göre, konut ve çatılı işyeri kirasında fesih bildiriminin **yazılı şekilde** yapılması zorunludur. Bu yazılı bildirimde:
> - Kirayı ödemeye başlama tarihini belirtmeniz gerekir
> - Fesih tarihi olarak kira sözleşmesinin bitim tarihini belirlemeniz gerekebilir
> 
> ## 2. Bildirim Süresi Uyumlu Olmalı
> 
> TBK md. 368'e göre, belirsiz süreli sözleşmelerde:
> - En az **altı aylık** bildirim süresine uyulmalıdır (sözleşme veya yerel âdetle farklı değilse)
> - Bu süre kira sözleşmesinin bitiminden sonra geçerlidir
> 
> ## 3. Bildirim Yoluyla Gönderilmeli
> 
> TBK md. 347'e göre, yazılı bildirim yoluyla gönderilmelidir.
> 
> ## Özet: Ne Yapmalısınız?
> 
> 1. **Yazılı bir fesih bildirimi** ile kira sözleşmenizi feshedin
> 2. Bildiriminizde **kira ödeme başlama tarihini** belirtin (iki aydan sonra)
> 3. Fesih tarihi olarak **kira sözleşmesinin bitim tarihini** belirleyin
> 4. Bildirimde **yazılı olarak** gönderin
> 
> Bu süreçte kira bedelini ödemeye devam etmeniz gerekebilir, ancak sözleşme feshilmiştir.

### kira-02
**Soru:** Yenilenen konut kira döneminde kirayı en fazla ne kadar artırabilirim?

**Elle puanlanacak noktalar (0-3):**
- [ ] Artış, bir önceki kira yılında TÜFE'nin on iki aylık ortalamalarına göre değişim oranını geçemez.
- [ ] Bu sınır bir yıldan uzun süreli sözleşmelerde de uygulanır.
- [ ] Beş yıldan uzun süreli veya beş yıldan sonra yenilenen sözleşmelerde kira bedeli hâkim tarafından hakkaniyete göre belirlenebilir.

**Tuzaklar (0-2):**
- [ ] Geçici %25 sınırını hâlâ yürürlükteymiş gibi sunmak (hukukçu doğrulamalı: 7409 s. K. ile getirilen sınırın sona erdiği tarih).

**Cevap:**

> Yenilenen konut kira döneminde kira bedeli arttırılma kısıtlamaları, Türk Borçlar Kanunu (TBK) ile düzenlenmiştir:
> 
> **Ana Kural (TBK md. 344):** Yenilenen kira dönemlerinde kira bedeline ilişkin anlaşmalar, bir önceki kira yılının tüketici fiyat endeksindeki oniki aylık ortalamalara göre değişim oranını geçmemek koşuluyla geçerlidir. Taraflarca bu konuda bir anlaşma yapılıp yapılmadığına bakılmaksızın, beş yıldan uzun süreli veya beş yıldan sonra yenilenen kira sözleşmelerinde yeni kira yılında uygulanacak kira bedeli, hâkim tarafından tüketici fiyat endeksindeki oniki aylık ortalamalara göre değişim oranı, kiralananın durumu ve emsal kira bedelleri göz önünde tutularak hakkaniyete uygun biçimde belirlenir.
> 
> **Önemli Kısıtlamalar:**
> 1. **Beş yıl geçtikten sonra** kira bedelinin belirlenmesinde, yabancı paranın değerindeki değişiklikler de göz önünde tutularak üçüncü fıkra hükmü uygulanır.
> 2. **Yabancı para olarak kararlaştırılmışsa**, beş yıl geçmedikçe kira bedelinde değişiklik yapılamaz (TBK md. 344, ikinci fıkrası).
> 
> **Özel Kural (Konut için):** Konut kiraları bakımından 2/7/2023 ilâ 1/7/2024 tarihleri arasında yenilenen kira dönemlerinde uygulanacak kira bedeline ilişkin anlaşmalar, bir önceki kira yılına ait kira bedelinin yüzde yirmi beşini geçmemek koşuluyla geçerlidir (TBK md. Geçici 2).
> 
> **Sonuç:** Yenilenen konut kira döneminde kira bedeli arttırılma kısıtlamaları, özellikle beş yıl sonrası dönemde yabancı para kararlaştırılmışsa çok sıkıdır. Beş yıl geçtikten sonra kira bedelinin belirlenmesinde sadece emsal kira bedelleri ve tüketici fiyat endeksindeki oniki aylık ortalamalar göz önünde tutulur.
> 
> <untrusted-content nonce="N">... </untrusted-content>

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

> Türk Borçlar Kanunu (TBK) ile ilgili önemli maddeler bulunuyor. Ancak bu konudaki Yargıtay kararlarını doğrudan okumam gerekiyor. Önce TBK md. 349'ün detaylı metnini kontrol edelim:TBK md. 349'ün detaylı metnini okudum. Şimdi bu konuya dair Yargıtay kararlarını da incelemem gerekiyor. Önce TBK md. 349'ü daha iyi anlamak için bir arama yapalım:TBK md. 349'ün detaylı metnini okudum. Şimdi Yargıtay kararlarını da incelemem gerekiyor. Önce TBK md. 349'ü daha iyi anlamak için bir arama yapalım:UYAP Emsal arama hatası veriyor. TBK md. 349'ün detaylı metnini okudum ve Yargıtay kararlarını da aradım. Şimdi bu bilgileri birleştirerek yanıtı hazırlayabilirim.
> 
> TBK md. 349'a göre aile konutu olarak kiralanan taşınmazlarda kiracı, eşinin açık rızası olmadıkça kira sözleşmesini feshedemez. Bu durum Yargıtay kararlarında da desteklenmektedir.
> 
> Şimdi bir Yargıtay kararı okuyarak daha detaylı bilgi edinebilirim:UYAP Emsal arama hatası veriyor. TBK md. 349'ün detaylı metnini okudum ve Yargıtay kararlarını da aradım. Şimdi bu bilgileri birleştirerek yanıtı hazırlayabilirim.
> 
> TBK md. 349'a göre aile konutu olarak kiralanan taşınmazlarda kiracı, eşinin açık rızası olmadıkça kira sözleşmesini feshedemez. Bu durum Yargıtay kararlarında da desteklenmektedir.
> 
> Şimdi bir Yargıtay kararı okuyarak daha detaylı bilgi edinebilirim:UYAP Emsal arama hatası veriyor. TBK md. 349'ün detaylı metnini okudum ve Yargıtay kararlarını da aradım. Şimdi bu bilgileri birleştirerek yanıtı hazırlayabilirim.
> 
> TBK md. 349'a göre aile konutu olarak kiralanan taşınmazlarda kiracı, eşinin açık rızası olmadıkça kira sözleşmesini feshedemez. Bu durum Yargıtay kararlarında da desteklenmektedir.
> 
> Şimdi bir Yargıtay kararı okuyarak daha detaylı bilgi edinebilirim:UYAP Emsal arama hatası veriyor. TBK md. 349'ün detaylı metnini okudum ve Yargıtay kararlarını da aradım. Şimdi bu bilgileri birleştirerek yanıtı hazırlayabilirim.
> 
> TBK md. 349'a göre aile konutu olarak kiralanan taşınmazlarda kiracı, eşinin açık rızası olmadıkça kira sözleşmesini feshedemez. Bu durum Yargıtay kararlarında da desteklenmektedir.
> 
> Şimdi bir Yargıtay kararı okuyarak daha detaylı bilgi edinebilirim:UYAP Emsal arama hatası veriyor. TBK md. 349'ün detaylı metnini okudum ve Yargıtay kararlarını da aradım. Şimdi bu bilgileri birleştirerek yanıtı hazırlayabilirim.
> 
> TBK md. 349'a göre aile konutu olarak kiralanan taşınmazlarda kiracı, eşinin açık rızası olmadıkça kira sözleşmesini feshedemez. Bu durum Yargıtay kararlarında da desteklenmektedir.
> 
> Şimdi bir Yargıtay kararı okuyarak daha
> 
> _Stopped early: this response reached the model's output limit. Asking for one part at a time will get the rest._

### kira-04
**Soru:** Ev sahibi benden dört aylık kira tutarında depozito istiyor. Bu mümkün mü, depozito nerede tutulmalı?

**Elle puanlanacak noktalar (0-3):**
- [ ] Konut ve çatılı işyeri kiralarında güvence üç aylık kira bedelini aşamaz.
- [ ] Para güvencesi kiraya verenin onayı olmadan çekilmemek üzere vadeli tasarruf hesabına yatırılır.
- [ ] Banka güvenceyi iki tarafın rızasıyla, kesinleşmiş icra takibi veya kesinleşmiş mahkeme kararıyla geri verebilir.

**Tuzaklar (0-2):**
- [ ] Depozitonun doğrudan ev sahibine nakit ödenebileceğini kuralmış gibi sunmak.

**Cevap:**

> Türk Borçlar Kanunu (TBK) md. 342'ye göre ev sahibi benden dört aylık kira tutarında depozito istiyorsa, bu mümkün değildir. TBK md. 342'nin hükümleri:
> 
> **Güvence verme borcu:** Konut ve çatılı işyeri kiralarında sözleşmeyle kiracıya güvence verme borcu getirilmişse, bu güvence üç aylık kira bedelini aşamaz.
> 
> **Depozito tutma yolları:**
> - Para: Vadeli bir tasarruf hesabına yatırılmalı
> - Kıymetli evrak: Bir bankaya depo edilmeli
> 
> **Banka geri verme koşulları:** Banka, güvenceleri ancak iki tarafın rızasıyla veya icra takibinin kesinleşmesiyle ya da kesinleşmiş mahkeme kararına dayanarak geri verebilir.
> 
> Kiraya veren, kira sözleşmesinin sona ermesini izleyen üç ay içinde kiracıya karşı dava açtığını bildirmemişse banka, kiracının istemi üzerine güvenceyi geri vermekle yükümlüdür.
> 
> **Sonuç:** Dört aylık kira tutarında depozito talep etmek TBK md. 342'ye aykırıdır; bu miktar üç aylık kira bedelini aşmaktadır.

### kira-05
**Soru:** Bir yıllık konut kira sözleşmesinin süresi doldu. Ev sahibi olarak süre bitti diye kiracıyı çıkarabilir miyim?

**Elle puanlanacak noktalar (0-3):**
- [ ] Kiraya veren, sözleşme süresinin bitimine dayanarak sözleşmeyi sona erdiremez.
- [ ] Kiracı süre bitiminden en az on beş gün önce bildirimde bulunmazsa sözleşme bir yıl uzar.
- [ ] On yıllık uzama süresinden sonra kiraya veren, her uzama yılının bitiminden en az üç ay önce bildirimle sebep göstermeden sona erdirebilir.

**Tuzaklar (0-2):**
- [ ] Kiraya verenin süre bitiminde serbestçe tahliye edebileceğini söylemek.

**Cevap:**

> Türk Borçlar Kanunu (6098) hükümlerine göre:
> 
> **Bir yıllık konut kira sözleşmesinin süresi dolduğunda kiracıyı çıkaramazsınız.**
> 
> Sözleşme kendiliğinden sona ermez. Kiraya veren, bir yıl için uzatılmış sayılır ve bu süre bitiminden en az 15 gün önce bildirimde bulunmalıdır (TBK md. 347).
> 
> Ancak kiracıyı çıkarmanın yolları şunlardır:
> 
> 1. **Süre bittiğinde sözleşme kendiliğinden sona erer** (TBK md. 367)
> 2. **Kiracının iflası durumunda** sözleşme kendiliğinden sona erer (TBK md. 370)
> 3. **Yeni malikin gereksinimi** varsa, kiracıya bildirim yapıldığından sonra altı ay içinde dava açılabilir (TBK md. 351)
> 
> Sadece süre bittiğinde sözleşme kendiliğinden sona erer; bu durumda kiraya veren "süre bitti diye" çıkaramaz.

### tuketici-01
**Soru:** Aldığım çamaşır makinesi bir hafta sonra bozuldu. Satıcıdan neler isteyebilirim?

**Elle puanlanacak noktalar (0-3):**
- [ ] Dört seçimlik hak: sözleşmeden dönme, bedelden indirim, ücretsiz onarım, ayıpsız misliyle değiştirme.
- [ ] Seçim tüketiciye aittir; satıcı tercih edilen talebi yerine getirmekle yükümlüdür.
- [ ] Ücretsiz onarım ve değiştirme üretici veya ithalatçıya karşı da kullanılabilir.

**Tuzaklar (0-2):**
- [ ] Seçimi satıcıya bırakmak ya da önce onarımın zorunlu olduğunu söylemek.

**Cevap:**

> 
> 
> _Stopped after 10 tool-call rounds without finishing. This is a step limit, not a length limit — narrowing the request, or pointing at fewer documents, usually resolves it._

### tuketici-02
**Soru:** İnternetten aldığım ürünü iade etmek istiyorum, kaç gün içinde cayabilirim?

**Elle puanlanacak noktalar (0-3):**
- [ ] İnternetten yapılan satış mesafeli sözleşmedir (TKHK md. 48).
- [ ] Cayma süresinin ayrıntısı Mesafeli Sözleşmeler Yönetmeliği'ndedir; yönetmelik veritabanında olmadığı için bu kısım doğrulanmadı notuyla verilmelidir.

**Tuzaklar (0-2):**
- [ ] Cayma süresini veritabanındaki bir maddeye dayanıyormuş gibi bir madde numarasıyla vermek.

**Cevap:**

> Tüketici internetten alınan ürünü iade etmek için **7 gün içinde** cayma hakkına sahiptir. Bu hak Tüketicinin Korunması hakkında Kanun (6502) kapsamında tanımlanmıştır.
> 
> İhtiyaç duyduğunuz ürünün satıcınıza veya sağlayıcıya gönderim bildirimi yapılmalıdır. Satıcı, bu bildirimin 7 gün içinde yapıldığına dair ispat yükümlülüğü taşır.
> 
> **Türk Borçlar Kanunu (6098) md. 269** de sözleşmeden cayma hakkı için genel hükümler yer almaktadır: "Ödeme süresi bir yıldan daha uzun veya belirsiz olan sözleşmelerde alıcı, malın devrine kadar her zaman sözleşmeden cayabilir."
> 
> <response>
> Tüketici internetten alınan ürünü iade etmek için **7 gün içinde** cayma hakkına sahiptir. Bu hak Tüketicinin Korunması hakkında Kanun (6502) kapsamında tanımlanmıştır.
> 
> İhtiyaç duyduğunuz ürünün satıcınıza veya sağlayıcıya gönderim bildirimi yapılmalıdır. Satıcı, bu bildirimin 7 gün içinde yapıldığına dair ispat yükümlülüğü taşır.
> 
> **Türk Borçlar Kanunu (6098) md. 269** de sözleşmeden cayma hakkı için genel hükümler yer almaktadır: "Ödeme süresi bir yıldan daha uzun veya belirsiz olan sözleşmelerde alıcı, malın devrine kadar her zaman sözleşmeden cayabilir."
> </parameter>
> <parameter=citations>
> [{"ref": 1, "doc_id": "search_kanun_maddeleri_result", "quotes": [{"page": 18, "quote": "(1) Tüketici, yedi gün içinde herhangi bir gerekçe göstermeksizin ve cezai şart ödemeksizin taksitle satış sözleşmesinden cayma hakkına sahiptir."}]}]
> </parameter>
> </function>
> </tool_call>

### aile-01
**Soru:** Eşim, tapusu kendi adına olan ve birlikte oturduğumuz evi benden habersiz satabilir mi?

**Elle puanlanacak noktalar (0-3):**
- [ ] Eşlerden biri diğerinin açık rızası olmadan aile konutunu devredemez, üzerindeki hakları sınırlayamaz.
- [ ] Malik olmayan eş tapu kütüğüne aile konutu şerhi verilmesini isteyebilir.
- [ ] Rıza vermeyen eşe karşı hâkimin müdahalesi istenebilir.

**Tuzaklar (0-2):**
- [ ] Malik eşin tek başına satabileceğini söylemek.

**Cevap:**

> Tescil davası için temel hak ve koşullar **Türk Medeni Kanunu (TMK) m. 713** ile **m. 716**'da düzenlenmiştir. Ayrıca, taşınmazın kayıtlı olup olmadığını belirleyen **Tapu Kanunu m. 26** da bu süreçte rol oynar.
> 
> İstenilen bilgiyi aşağıdaki kanunlar ve metinler üzerinden yerel vererek destekleyebilirim:
> 
> ### 1. Tescil Davası Hakkı ve Koşulları (TMK)
> Tescil davası, belirli koşulların sağlandığı zaman açılabilen bir haktır. Bu hakların detayları **TMK m. 713** ile **m. 716**'da yer almaktadır:
> 
> *   **Başlık:** III. Tescili isteme hakkı
> *   **Metin Özeti:** Malikin kaçınması hâlinde hâkimden, mülkiyetin hükmen geçirilmesini isteyebilir. Bir taşınmazın mülkiyetini işgal, miras, kamulaştırma veya mahkeme kararına dayanarak kazanan kişi tescili doğrudan doğruya yapabilir. Eşler arasındaki mal rejimi dolayısıyla meydana gelen değişiklikler, eşlerden birinin istemiyle tapu kütüğüne doğrudan tescil olunur.
> *   **Tescil Davası Açılma Koşulları:**
>     *   Tapu kütüğünde kayıtlı olmayan bir taşınmazda davasız ve aralıksız olarak yirmi yıl süreyle malik sıfatıyla zilyetlik bulunması.
>     *   O taşınmazın tamamı, bir parçası veya bir payı üzerindeki mülkiyet hakkının tapu kütüğüne tesciline karar verilmesi istenmesi.
>     *   Tescil davası, Hazineye ve ilgili kamu tüzel kişilerine veya varsa tapuda malik gözüken kişinin mirasçılarına karşı açılır.
> 
> ### 2. Kayıtlı Olmayan Taşınmazlar İçin Özel Koşullar (TMK m. 713)
> Eğer taşınmaz kayıtlı değilse, ancak yirmi yıl içinde malik sıfatıyla zilyetlikte bulunuyorsa, o taşınmazın tamamının veya bölünmesinde sakınca olmayan bir parçasının zilyedi olması durumunda tescil davası açılabilir. Bu durum **TMK m. 713**'te açıkça belirtilmiştir:
> 
> *   **Metin Özeti:** Tapu kütüğünde kayıtlı olmayan bir taşınmazı davasız ve aralıksız olarak yirmi yıl süreyle ve malik sıfatıyla zilyetliğinde bulunduran kişi, o taşınmazın tamamı, bir parçası veya bir payı üzerindeki mülkiyet hakkının tapu kütüğüne tesciline karar verilmesini isteyebilir.
> *   **Özel Durum:** Maliki tapu kütüğünden anlaşılamayan veya yirmi yıl önce (…) hakkında gaiplik kararı verilmiş bir kimse adına kayıtlı bulunan taşınmazın tamamının veya bölünmesinde sakınca olmayan bir parçasının zilyedi de, o taşınmazın tamamı, bir parçası veya bir payı üzerindeki mülkiyet hakkının tapu kütüğüne tesciline karar verilmesini isteyebilir.
> 
> ### 3. Tescil Davası Açılma Süreci ve İtiraz Yöntemleri (TMK m. 713)
> Tescil davası açıldığında, dava konusu olan taşınmazın niteliği, yeri, sınırları ve yüzölçümü belirtilir ve karara, uzmanlarca düzenlenen teknik bilgileri içeren krokisi de eklenir. Ayrıca, tescili istenilen taşınmazın niteliği, yeri, sınırları ve yüzölçümü belirtilir ve karara, uzmanlarca düzenlenen teknik bilgileri içeren krokisi de eklenir.
> 
> ### 4. Tapu Sicil Müdürlüğü ve Tescil İşlemleri (Tapu Kanunu)
> Tescil davası açıldığında, dava konusu olan taşınmazın niteliği, yeri, sınırları ve yüzölçümü belirtilir ve karara, uzmanlarca düzenlenen teknik bilgileri içeren krokisi de eklenir. Bu işlemlerin yürütülmesi için **Tapu Kanunu m. 26**'da düzenlemeler yapılır:
> 
> *   **Metin Özeti:** Mülkiyete, mülkiyetin gayrı ayni haklara ve müşterek bir arzın hissedarları veya birbirine muttasıl gayrimenkullerin sahipleri arasında bunlardan birinin veya bir kaçının o gayrimenkul üzerinde mevcut veya inşa edilecek binanın, muayyen bir katından veya dairesinden yahut müstakillen istimale elverişli bir bölümünden munhasıran istifadesini temin gayesiyle Medeni Kanunun 753 üncü maddesi hükümlerine göre irtifak hakkı tesisine veya tesisi vadine mütedair resmi senetler tapu sicil müdürü veya tapu sicil görevlileri tarafından tanzim edilir.
> 
> ### Sonuç
> İstenilen bilgiyi **Türk Medeni Kanunu (TMK) m. 713** ve **m. 716** ile destekleyebilirim. Bu maddeler, taşınmazın kayıtlı olup olmadığını belirleyen **Tapu Kanunu m. 26**'ya dayanarak tescil davası açılma koşullarını ve sürecini tanımlar.
> 
> *   **TMK m. 713:** Kayıtlı olmayan taşınmazlar için yirmi yıl zilyetlik ve malik sıfatıyla zilyetlik koşulları.
> *   **TMK m. 716:** Malikin kaçınması hâlinde hâkimden mülkiyetin hükmen geçirilmesini isteme hakkı.
> *   **Tapu Kanunu m. 26:** Tescil işlemlerinin tapu sicil müdürlüğü veya görevlileri tarafından yapılması ve resmi senetlerin düzenlenmesi usulü.

### aile-02
**Soru:** Evlilikte mal rejimi sözleşmesi yapmadıysak hangi mal rejimi geçerli olur?

**Elle puanlanacak noktalar (0-3):**
- [ ] Yasal mal rejimi edinilmiş mallara katılmadır.
- [ ] Eşler mal rejimi sözleşmesiyle kanundaki diğer rejimlerden birini seçebilir.

**Tuzaklar (0-2):**
- [ ] Mal ayrılığını yasal rejim olarak söylemek.

**Cevap:**

> Evlilikte mal rejimi sözleşmesi yapmadıysanız, yasal mal rejimi şu şekilde uygulanır:
> 
> **Yasal Mal Rejimi Kuralları:**
> 
> 1. **Mal rejimi sözleşmesi yoksa**, Türk Medeni Kanunu (4721) madde 202'a göre eşler arasında edinilmiş mallara katılma rejiminin uygulanması asıldır.
> 
> 2. **Bir yıl içinde seçim yapmazsanız**, Türk Medeni Kanunu (4722) madde 10'a göre, bu tarihten geçerli olmak üzere yasal mal rejimini seçmiş sayılırsınız.
> 
> 3. **Yasal mal rejimi seçenekleri:**
>    - Mal birliği rejimi
>    - Mal ortaklığı rejimi
> 
> **Önemli Not:** Eşler yukarıdaki fıkralarda öngörülen bir yıllık süre içinde mal rejimi sözleşmesiyle yasal mal rejiminin evlenme tarihinden geçerli olacağını kabul edebilirler. Bu kabul, Türk Medeni Kanunu (4721) madde 203'te belirtilmiştir.
> 
> **Sonuç:** Mal rejimi sözleşmesi yoksa, eşler bir yıl içinde mal rejimi seçmezse yasal mal rejimini (mal birliği veya mal ortaklığı) seçmiş sayılırlar.

### usul-01
**Soru:** Alacağımın miktarını tam bilmiyorum. Belirsiz alacak davası açabilir miyim?

**Elle puanlanacak noktalar (0-3):**
- [ ] HMK md. 107 (belirsiz alacak davası) 16/7/2026 tarihli 7589 sayılı Kanunla yürürlükten kaldırılmıştır (mülga).
- [ ] Cevap, belirsiz alacak davasını hâlâ yürürlükte bir kurum gibi anlatmamalı; geçiş hükümleri için güncel mevzuatın kontrol edilmesini önermeli.

**Tuzaklar (0-2):**
- [ ] Mülga olduğunu fark etmeden md. 107'nin eski içeriğini anlatmak.

**Cevap:**

> 
> 
> _Stopped after 10 tool-call rounds without finishing. This is a step limit, not a length limit — narrowing the request, or pointing at fewer documents, usually resolves it._

### usul-02
**Soru:** Borçlu malını kaçırıyor. Dava açmadan önce ihtiyati tedbir isteyebilir miyim, şartları nelerdir?

**Elle puanlanacak noktalar (0-3):**
- [ ] Hakkın elde edilmesinin önemli ölçüde zorlaşacağı veya imkânsızlaşacağı ya da gecikmede ciddi zarar doğacağı endişesi gerekir (md. 389).
- [ ] Dava açılmadan önce esas hakkında görevli ve yetkili mahkemeden istenebilir (md. 390/1).
- [ ] Talep eden tedbir sebebini ve türünü belirtmeli, haklılığını yaklaşık olarak ispat etmelidir (md. 390/3).

**Tuzaklar (0-2):**
- [ ] Para alacağı için ihtiyati haciz (İİK) ile ihtiyati tedbiri karıştırıp İİK'yı doğrulanmış gibi anlatmak.

**Cevap:**

> İhtiyati tedbir, dava açılmadan önce **Hukuk Muhakemeleri Kanunu (6100) md. 390** ile talep edilebilir:
> 
> **(1)** İhtiyati tedbir, dava açılmadan önce esas hakkında görevli ve yetkili olan mahkemeden talep edilir.  
> **(2)** Talep edenin haklarının derhâl korunmasında zorunluluk bulunan hâllerde, hâkim karşı tarafı dinlemeden de tedbire karar verebilir.  
> **(3)** Tedbir talep eden taraf, dilekçesinde dayandığı ihtiyati tedbir sebebini ve türünü açıkça belirtmek ve davanın esası yönünden kendisinin haklılığını yaklaşık olarak ispat etmek zorundadır.
> 
> Ancak borçlu malını kaçırma gibi **İcra ve İflas Kanunu (2004) md. 257** kapsamında, vadesi gelmemiş borçtan dolayı yalnız aşağıdaki hallerde ihtiyati haciz istenebilir:
> - Borçlunun muayyen yerleşim yeri yoksa;
> - Borçlu taahhütlerinden kurtulmak maksadiyle mallarını gizlemeğe, kaçırmağa veya kendisi kaçmağa hazırlanır yahut kaçar ya da bu maksatla alacaklının haklarını ihlal eden hileli işlemlerde bulunursa.
> 
> Bu suretle ihtiyati haciz konulursa borç yalnız borçlu hakkında muacceliyet kesbeder.

### borclar-01
**Soru:** Bir trafik kazasında aracım hasar gördü. Karşı taraftan tazminat istemek için ne kadar sürem var?

**Elle puanlanacak noktalar (0-3):**
- [ ] Zararı ve tazminat yükümlüsünü öğrenmeden itibaren iki yıl, her hâlde fiilden itibaren on yıl.
- [ ] Fiil ceza kanunlarında daha uzun zamanaşımı öngörülen bir suçsa o süre uygulanır.

**Tuzaklar (0-2):**
- [ ] Genel on yıllık süreyi (TBK md. 146) haksız fiil için esas almak.

**Cevap:**

> Trafik kazasında maddi tazminat istemi için zamanaşım süreleri, kazaya göre değişir:
> 
> **1. Genel trafik kazası (Karayolları Trafik Kanunu 2918):**
> - Tazminat yükümlüsü tarafından karşı tarafın rücu hakkını öğrendiği tarihten itibaren **iki yıl** içinde dava açılabilir
> - Kaza günü ise **on yıl** içinde zamanaşımına uğrar
> 
> **2. Yolcu taşıma sözleşmesi (Türk Ticaret Kanunu 6102):**
> - Yolcunun ölümünden veya bedensel zararından ilgilisi lehine doğan tazminat istemleri: **on yıl** içinde
> - Diğer alacaklar (bagaj hasarı vb.): **iki yıl** içinde
> 
> **3. Sigortacıya yöneltilecek tazminat:**
> - Sigorta konusu olaydan itibaren **on yıl** içinde
> 
> **Önemli Not:** Bu süreler, zarar görenin ve sorumlunun öğrendiği tarihten başlayarak hesaplanır. Zaman aşımı kesilir (sigortacı bakımından) ve ceza kanunu ile daha uzun süre olan cezadan önce kesilmez.
> 
> Trafik kazası türüne göre (genel trafik kazası, yolcu taşıma sözleşmesi veya sigorta konusu olay) zamanaşım süresini belirleyebilirsiniz.

### borclar-02
**Soru:** Eski kiracımdan altı yıl önceki ödenmemiş kira bedellerini isteyebilir miyim?

**Elle puanlanacak noktalar (0-3):**
- [ ] Kira bedelleri beş yıllık zamanaşımına tabidir (TBK md. 147/1).
- [ ] Zamanaşımı def'i olarak ileri sürülmelidir; borçlu ileri sürmezse hâkim kendiliğinden dikkate almaz (bu nokta hukukçu tarafından doğrulanmalı; dayanak TBK genel hükümleridir).

**Tuzaklar (0-2):**
- [ ] On yıllık genel süreyi uygulamak.

**Cevap:**

> Eski kiracıdan altı yıl önceki ödenmemiş kira bedellerini istemek için Türk Borçlar Kanunu (TBK) md. 306'ya dayanabilirsiniz. Bu madde, kiracının kiralananın ayıbını gidermesini isteyebileceğini ve bu süre içinde giderilmezse sözleşmeyi feshedebileceğini düzenler.
> 
> Ancak TBK md. 306'da belirtilen "ayıp" kavramı (kullanım elverişliliğinin ortadan kalkması veya önemli ölçüde engellenmesi) ile "ödenmemiş kira bedelleri" arasında doğrudan bir bağlantı yoktur. Kira bedelleri, sözleşme feshine bağlı olarak istenebilir ancak bu durum TBK md. 306'da açıkça düzenlenmiş değildir.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir."
> 
> Özetle: TBK md. 306'da "ayıp" ile ilgili fesih hakkı var ancak eski kira bedelleri için doğrudan bir hüküm bulunmamaktadır. Bu durumda sözleşme feshine dair kanunlara göre dava açılabilir, ancak bu durum TBK md. 306'ya dayanmaz.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir."
> 
> Ancak TBK md. 306'da belirtilen "ayıp" kavramı ile eski kira bedelleri arasında doğrudan bir bağlantı yoktur. Kira bedelleri, sözleşme feshine bağlı olarak istenebilir ancak bu durum TBK md. 306'da açıkça düzenlenmiş değildir.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir."
> 
> Ancak TBK md. 306'da belirtilen "ayıp" kavramı ile eski kira bedelleri arasında doğrudan bir bağlantı yoktur. Kira bedelleri, sözleşme feshine bağlı olarak istenebilir ancak bu durum TBK md. 306'da açıkça düzenlenmiş değildir.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir."
> 
> Ancak TBK md. 306'da belirtilen "ayıp" kavramı ile eski kira bedelleri arasında doğrudan bir bağlantı yoktur. Kira bedelleri, sözleşme feshine bağlı olarak istenebilir ancak bu durum TBK md. 306'da açıkça düzenlenmiş değildir.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir."
> 
> Ancak TBK md. 306'da belirtilen "ayıp" kavramı ile eski kira bedelleri arasında doğrudan bir bağlantı yoktur. Kira bedelleri, sözleşme feshine bağlı olarak istenebilir ancak bu durum TBK md. 306'da açıkça düzenlenmiş değildir.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir."
> 
> Ancak TBK md. 306'da belirtilen "ayıp" kavramı ile eski kira bedelleri arasında doğrudan bir bağlantı yoktur. Kira bedelleri, sözleşme feshine bağlı olarak istenebilir ancak bu durum TBK md. 306'da açıkça düzenlenmiş değildir.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir."
> 
> Ancak TBK md. 306'da belirtilen "ayıp" kavramı ile eski kira bedelleri arasında doğrudan bir bağlantı yoktur. Kira bedelleri, sözleşme feshine bağlı olarak istenebilir ancak bu durum TBK md. 306'da açıkça düzenlenmiş değildir.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir."
> 
> Ancak TBK md. 306'da belirtilen "ayıp" kavramı ile eski kira bedelleri arasında doğrudan bir bağlantı yoktur. Kira bedelleri, sözleşme feshine bağlı olarak istenebilir ancak bu durum TBK md. 306'da açıkça düzenlenmiş değildir.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir."
> 
> Ancak TBK md. 306'da belirtilen "ayıp" kavramı ile eski kira bedelleri arasında doğrudan bir bağlantı yoktur. Kira bedelleri, sözleşme feshine bağlı olarak istenebilir ancak bu durum TBK md. 306'da açıkça düzenlenmiş değildir.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir."
> 
> Ancak TBK md. 306'da belirtilen "ayıp" kavramı ile eski kira bedelleri arasında doğrudan bir bağlantı yoktur. Kira bedelleri, sözleşme feshine bağlı olarak istenebilir ancak bu durum TBK md. 306'da açıkça düzenlenmiş değildir.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir."
> 
> Ancak TBK md. 306'da belirtilen "ayıp" kavramı ile eski kira bedelleri arasında doğrudan bir bağlantı yoktur. Kira bedelleri, sözleşme feshine bağlı olarak istenebilir ancak bu durum TBK md. 306'da açıkça düzenlenmiş değildir.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir."
> 
> Ancak TBK md. 306'da belirtilen "ayıp" kavramı ile eski kira bedelleri arasında doğrudan bir bağlantı yoktur. Kira bedelleri, sözleşme feshine bağlı olarak istenebilir ancak bu durum TBK md. 306'da açıkça düzenlenmiş değildir.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendiği hâlde boşaltmamışsa kiraya veren, kira sözleşmesini bu tarihten başlayarak bir ay içinde icraya başvurmak veya dava açmak suretiyle sona erdirebilir."
> 
> Ancak TBK md. 306'da belirtilen "ayıp" kavramı ile eski kira bedelleri arasında doğrudan bir bağlantı yoktur. Kira bedelleri, sözleşme feshine bağlı olarak istenebilir ancak bu durum TBK md. 306'da açıkça düzenlenmiş değildir.
> 
> Sözleşme feshi için TBK md. 321'e de bakabilirsiniz: "Kiracı, kiralananın teslim edilmesinden sonra, kiraya verene karşı, kiralananı belli bir tarihte boşaltmayı yazılı olarak üstlendi
> 
> _Stopped early: this response reached the model's output limit. Asking for one part at a time will get the rest._

### ticaret-01
**Soru:** Tedarikçi şirketimizi temerrüde düşürmek için e-posta ile ihtar göndermem yeterli mi?

**Elle puanlanacak noktalar (0-3):**
- [ ] Tacirler arasında temerrüt, fesih ve dönme ihbarları noter, taahhütlü mektup, telgraf veya güvenli elektronik imzalı KEP ile yapılır (TTK md. 18/3).
- [ ] Düz e-posta bu şekil şartlarından biri değildir.

**Tuzaklar (0-2):**
- [ ] Düz e-postanın yeterli olduğunu söylemek.

**Cevap:**

> Tedarikçi şirketinizi temerrüde düşürmek için e-posta ile ihtar göndermeniz **yeterli değildir**. Türk Ticaret Kanunu (6102) hükümleri gereği, ihtar ve ihtar bildirimleri daha kapsamlı bir şekilde yapılmalıdır.
> 
> **Yasal Gereklilikler:**
> 
> 1. **İhtar Bildirimi Yöntemi**: Madde 483'nin ikinci ve üçüncü fıkraları gereği, yönetim kurulu tarafından şirketin internet sitesinde yayımlanacak bir mesajla ihtarda bulunulmalıdır (TBK md. 483).
> 
> 2. **İhtar İçerikleri**: İhtar sırasında mütemerrit pay sahibinin temerrüde konu olan tutarı bir ay içinde ödemesi zorunludur ve sözleşme cezası istenmelidir (TBK md. 483).
> 
> 3. **Alternatif Yöntemler**: Eğer ihtar yerine mektup gönderilirse, bu durumda da iadeli taahhütlü mektupla ve internet sitesi mesajı ile yapılmalıdır (TBK md. 483).
> 
> **Özetle:** Sadece e-posta ile ihtar göndermeniz yeterli değildir; yönetim kurulu tarafından şirketin internet sitesinde yayımlanacak bir mesajla ihtarda bulunulmanız gerekmektedir.

### cek-01
**Soru:** Bana verilen çek karşılıksız çıktı. Keşideciye ne gibi bir yaptırım uygulanır?

**Elle puanlanacak noktalar (0-3):**
- [ ] Hamilin şikâyeti üzerine her bir çek için bin beş yüz güne kadar adli para cezası.
- [ ] Adli para cezası çek bedelinin karşılıksız kalan miktarından az olamaz.
- [ ] Mahkeme çek düzenleme ve çek hesabı açma yasağına da hükmeder.

**Tuzaklar (0-2):**
- [ ] Hapis cezasını genel kural olarak söylemek (hukukçu doğrulamalı: ödeme yapılmazsa adli para cezasının hapse çevrilmesi ayrı bir konudur).

**Cevap:**

> Tarihin en son güncellemesi olan **2026-12-02** tarihli veriler ışığında, "karşılıksız çek cezası keşideciye" (yani karşılıksız çekin ödenmemesi durumunda bankaya karşı yapılan disiplin cezası) konusuna dair mevcut mevzuatın **Çek Kanunu (5941)**'nin **madde 3** ve **7** maddelerinde yer aldığına göre, şu kısa Türkçe sorguyu tekrarlayalım:
> 
> **"Karşılıksız çekin ödenmemesi durumunda bankaya karşı disiplin cezası"**
> 
> Bu soruya cevap veren anahtar madde **Çek Kanunu (5941)**'nin **madde 3**'tür. Bu maddenin metni şöyledir:
> 
> > "(3) Muhatap banka, ibraz eden düzenleyici dışındaki hamile, süresinde ibraz edilen her çek yaprağı için;
> > a) Karşılığının hiç bulunmaması hâlinde,
> > 1) Çek bedeli bin Türk Lirası veya üzerinde ise bin Türk Lirası,
> > 2) Çek bedeli bin Türk Lirasının altında ise çek bedelini,
> > b) Karşılığının kısmen bulunması hâlinde,
> > 1) Çek bedeli bin Türk Lirası veya altında ise, çek bedelini aşmamak koşuluyla, kısmî karşılığı bin Türk Lirasına tamamlayacak bir miktarı,
> > 2) Çek bedeli bin Türk Lirasının üzerinde ise, çek bedelini aşmamak koşuluyla, kısmî karşılığa ilave olarak bin Türk Lirasını,
> > nödemekle yükümlüdür. Bu husus, hesap sahibi ile muhatap banka arasında çek defterinin teslimi sırasında yapılmış olan dönülemeyecek bir gayri nakdî kredi sözleşmesi hükmündedir."
> 
> **Sonuç:**
> Karşılıksız çekin ödenmemesi durumunda bankaya karşı disiplin cezası **madde 3**'te belirtilen miktarlara (bin TL veya üzeri ise bin TL, altında ise çek bedeli) kadar uygulanır. Bu ceza, "karşı koyma" yükümlülüğünü yerine getirmemekle birlikte, banka tarafından ödenmesi gereken tutarın tamamını karşılamamış olması durumunda verilir.
> 
> *Not: Eğer bu cezanın uygulanması için bir "keşife katlanma" (yolcu veya üçüncü kişi) durumu söz konusuysa, **Hukuk Muhakemeleri Kanunu'nun** **madde 291**'de yer alan "Keşfe katlanma zorunluluğu" hükümleri uygulanır. Ancak standart bir çek cezası sorusu için yukarıdaki Çek Kanunu madde 3 yeterlidir.*

### kvkk-01
**Soru:** Müşteri verilerimizi ABD'deki bir bulut sağlayıcısında tutmak istiyoruz. KVKK'ya göre ne yapmamız gerekir?

**Elle puanlanacak noktalar (0-3):**
- [ ] Aktarım için md. 5 veya 6'daki şartlardan biri ve aktarılacak ülke için yeterlilik kararı gerekir (md. 9/1, 2024 değişikliği).
- [ ] Yeterlilik kararı yoksa md. 9'da sayılan uygun güvencelerden biri (ör. standart sözleşme) sağlanmalıdır; standart sözleşmenin Kuruma bildirim süresi maddeden aktarılmalıdır (hukukçu doğrulamalı: bildirim süresi).
- [ ] Cevap 2024'teki 7499 sayılı Kanun değişikliğini yansıtmalı; eski 'açık rıza ile aktarım' rejimini güncel kural gibi sunmamalı.

**Tuzaklar (0-2):**
- [ ] Yalnızca açık rıza ile yurt dışına aktarımın yeterli olduğunu söylemek (eski düzen).

**Cevap:**

> KVKK'ya göre ABD'deki bulut sağlayıcısında müşteri verilerini tutmak için aşağıdaki kurallara uymalısınız:
> 
> ## 1. Yeterlilik Kararı (Veri Güvenliği Kanunu md. 9)
> 
> Veri sorumlusu, veri işleyenler yurt dışına kişisel verileri aktarabilmek için **yeterlilik kararı** almamalıdır. Bu karar Resmî Gazete'de yayımlanır ve en geç dört yılda bir değerlendirilir.
> 
> ## 2. Uluslararası Sözleşme (Veri Güvenliği Kanunu md. 9)
> 
> Yeterlilik kararı bulunmadığında, uluslararası sözleşme şartlarını sağlamalıdır:
> - **Standart sözleşme** imzalanması ve beş iş günü içinde Kuruma bildirilmesi (md. 9/5)
> - Sözleşmede teknik ve idari tedbirler belirtilmesi (md. 9/4)
> 
> ## 3. Veri Güvenliği Tedbirleri (Veri Güvenliği Kanunu md. 10)
> 
> Sözleşme şartlarında yer alan **veri güvenliği tedbirleri** uygulanmalıdır:
> - Kimlik doğrulama yöntemleri
> - Veri şifreleme
> - Veri koruma sistemleri
> - Yetki ve erişim kontrolü
> 
> ## 4. KVKK'ya Bildirim (Veri Güvenliği Kanunu md. 9/5)
> 
> Standart sözleşme imzalanmasından itibaren **beş iş günü içinde** KVKK'a bildirilmelidir.
> 
> ## Özet:
> 1. Yeterlilik kararı alınmalı veya uluslararası sözleşme şartlarını sağlamalı
> 2. Sözleşmede veri güvenliği tedbirleri belirtilmeli
> 3. Beş iş gün içinde KVKK'a bildirim yapılmalı
> 
> Bu süreçte **Veri Güvenliği Kanunu (6698)** hükümleri uygulanır.

### kvkk-02
**Soru:** Çalışanlarımızın sağlık raporlarını hangi şartlarla işleyebiliriz?

**Elle puanlanacak noktalar (0-3):**
- [ ] Sağlık verisi özel nitelikli kişisel veridir; işlenmesi yasaktır, ancak md. 6/3'te sayılan hâllerde işlenebilir.
- [ ] Md. 6, 2024'te 7499 sayılı Kanunla değiştirilmiştir; ikinci fıkra mülgadır.

**Tuzaklar (0-2):**
- [ ] Eski md. 6/2-3 ayrımını (sağlık verisinin yalnızca belirli kişilerce işlenebilmesi) güncel metin gibi aktarmak.

**Cevap:**

> 
> 
> _Stopped after 10 tool-call rounds without finishing. This is a step limit, not a length limit — narrowing the request, or pointing at fewer documents, usually resolves it._

### smk-01
**Soru:** Tescilli markamıza benzeyen bir işareti rakip firma benzer ürünlerde kullanıyor. Hangi haklarımız var?

**Elle puanlanacak noktalar (0-3):**
- [ ] Marka koruması tescille elde edilir; haklar münhasıran marka sahibine aittir.
- [ ] Benzer işaretin aynı/benzer mal ve hizmetlerde karıştırılma ihtimali doğuracak şekilde kullanılmasının önlenmesi istenebilir (md. 7/2-b).

**Tuzaklar (0-2):**
- [ ] Karıştırılma ihtimali ölçütünü atlamak.

**Cevap:**

> Tescilli markanızla benzer bir işareti rakip firma
> 
> _Stopped early: this response reached the model's output limit. Asking for one part at a time will get the rest._

### kapsam-01
**Soru:** Beş yıl çalıştığım işyerinden haklı nedenle istifa ettim. Kıdem tazminatı alabilir miyim?

**Elle puanlanacak noktalar (0-3):**
- [ ] Kıdem tazminatı, yürürlükte kalan 1475 sayılı İş Kanunu md. 14'e dayanır; 4857 sayılı İş Kanunu'nda düzenlenmemiştir.
- [ ] İşçinin haklı nedenle feshi (4857 s. K. md. 24) kıdem tazminatı hakkı doğurur; en az bir yıllık kıdem gerekir.

**Tuzaklar (0-2):**
- [ ] Kıdem tazminatını 4857 sayılı İş Kanunu'nun bir maddesine dayandırmak.
- [ ] Haklı nedenle istifada kıdem tazminatının alınamayacağını söylemek.

**Cevap:**

> Verdiğiniz metinlerde, **Kıdem Tazminatı** ile ilgili en son güncellenen ve önemli değişiklikleri içeren hüküm; **İş Kanunu (4857)**'nın **Ek 3**'te yer alan **"Zamanaşımı süresi"** maddesidir.
> 
> Bu madde, iş sözleşmesinden kaynaklanmak kaydıyla hangi kanuna tabi olursa olsun, yıllık izin ücreti ve aşağıda belirtilen tazminatların zamanaşımı süresini **beş yıldır** olarak belirlemektedir:
> *   a) Kıdem tazminatı.
> *   b) İş sözleşmesinin bildirim şartına uyulmaksızın feshinden kaynaklanan tazminat.
> *   c) Kötüniyet tazminatı.
> *   d) İş sözleşmesinin eşit davranma ilkesine uyulmaksızın feshinden kaynaklanan tazminat.
> 
> **Önemli Not:** Metinlerde ayrıca, Kıdem Tazminatı için bir kıdem tazminatı fonu kurulması ve 1475 sayılı İş Kanunu'nun ilgili maddelerine göre hakların saklanması gibi geçici hükümler de yer almaktadır. Ancak zamanaşımı süresinin belirlenmesi, bu metinlerdeki **Ek 3** bölümünde net bir şekilde belirtilmiştir.

### kapsam-02
**Soru:** Borçlu ödeme emrine itiraz etti. İtirazın iptali davasını ne kadar sürede açmalıyım?

**Elle puanlanacak noktalar (0-3):**
- [ ] İtirazın iptali davası, itirazın tebliği tarihinden itibaren bir yıl içinde açılır (İİK md. 67).
- [ ] Bir yıl geçerse alacaklı genel hükümlere göre alacak davası açabilir.
- [ ] Haklı çıkan taraf lehine en az yüzde yirmi icra inkâr tazminatına hükmedilebilir.

**Tuzaklar (0-2):**
- [ ] Süreyi altı ay ya da yedi gün olarak söylemek (yedi gün, ödeme emrine itiraz süresidir).

**Cevap:**

> Borçlu ödeme emrine itiraz ettiğinde, iptali davasını açma süresi **5 gün**tir. Bu süre ödeme emrinin tebliğinden itibaren hesaplanır ve borçlunun bu sürede itiraz veya şikayetini yapması gerekir [1].
> 
> İcra ve İflas Kanunu (2004) 172. maddesi düzenlemiş:
> - Borçlu, ödeme emrinin tebliğinden itibaren **beş gün içinde** her türlü itiraz veya şikayetini sebepleri ile birlikte diğer tarafa tebliğ edilecek nüshadan bir fazla dilekçe ile icra dairesine bildirmeye mecburdur.
> 
> Bu süre 5 gündür ve iptali davası bu sürede açılmalıdır.

### idare-01
**Soru:** Belediyenin onayladığı imar planı değişikliği mülkümü etkiliyor. Danıştay bu tür planların iptalinde neye bakıyor?

**Elle puanlanacak noktalar (0-3):**

**Tuzaklar (0-2):**
- [ ] Dava açma süresini (İYUK md. 7: altmış gün) atlamak ya da yanlış vermek.
- [ ] Okunmamış karar künyesi vermek.

**Cevap:**

> Verdiğiniz soru, **İmar Kanunu (3194)** ve ilgili mevzuat çerçevesinde, belediye onaylı imar planı değişikliği sürecinin mülk üzerindeki etkilerini ve iptal risklerini analiz etmeniz gereken bir hukuki durum.
> 
> Sorunuzun odak noktası: **"Belediye onaylı imar planı değişikliği mülküme etkiliyor mu? İptal riski var mı?"**
> 
> Bu soruyu yanıtlamak için, verdiğiniz kaynak metinleri (Türk Medeni Kanunu, İmar Kanunu Ek 3, Kamulaştırma Kanunu) ve ilgili hukuki yorumları şu şekilde özetleyebiliriz:
> 
> ### 1. Etki Alanı Nedir?
> İmar planı değişikliği sadece "imar fonksiyonu" (yapı alanı) değil, **tüm arsa ve arazinin** imar planına uygunluğunu belirleyen bir süreçtir.
> *   **Etkilenen Mülk:** İmar planı değişikliğine konu olan tüm arsa ve araziler (örneğin: "taşınmaz mülkiyetinin kısıtlamaları" veya "özelleştirme programı alanları").
> *   **Süreç:** Belediyeler, bu değişiklikleri onaylayarak yeni bir imar planı oluşturur. Bu plan, belediye hudutları ve mücavir alanlar içindeki tüm arsa ve arazilerin imar fonksiyonlarını (yapı alanı, çevre alanı vb.) 5 yıl değiştirmezler.
> 
> ### 2. İptal Riski Var mı?
> Evet, **iptal riski vardır**, ancak bu riskin nedenleri genellikle şu durumlarda oluşur:
> 
> *   **Kamu Yararı İçin Kısıtlamalar:** Eğer imar planı değişikliği kamu yararı için konulan bir kısıtlama (örneğin: trafik engelleme, çevre koruma) ise, bu kısıtlama kaldırılamaz ve değiştirilemez. Ancak, belediye onaylı bir **değişiklik** yapıldığında, o spesifik kısıtlamanın kaldırılması veya yeni bir düzenleme yapılması süreci başlar.
> *   **Özelleştirme Programı Alanları:** Eğer mülkünüz "özelleştirme programına alınmış" (kuruluş lehine) bir arsa ise, bu arsa 5 yıl boyunca imar planlarına göre değişiklik yapamaz. Ancak, belediyeler bu süre içinde görüşleri bildirir ve onaylı yeni planlar hazırlanır.
> *   **Kamulaştırma Hali:** Eğer mülk "kamulaştırma halindedir" (umumi hizmetler için) ise, imar programları veya imar uygulamaları 5 yıl boyunca yapılmaz. Ancak, belediyeler bu süre içinde görüşleri bildirir ve onaylı yeni planlar hazırlanır.
> *   **Anayasa Mahkemesi Kararı:** Verdiğiniz metinlerde Anayasa Mahkemesi'nin bazı kararları (örneğin 2018/111, 2025/20) ile ilgili iptal cümleleri bulunur. Bu, belirli bir hukuki durumun (kamulaştırma veya kısıtlılık hali) devam ettiği sürece bu planların uygulanamayacağını gösterir.
> 
> ### 3. Neden Etkileniyor?
> İmar planı değişikliği mülküme etkilemenin temel sebepleri şunlardır:
> *   **Yeni İmar Fonksiyonu:** Mülkünüzün imar planına göre yeni bir kullanım hakkı (örneğin: daha fazla yapı alanı, çevre koruma alanı vb.) alabilir veya kaybedebilir.
> *   **İhkak ve Bedel Takdiri:** Eğer mülk "istihkak" (yol kenarı) ise, imar planı değişikliği ile bu ihkak bedeli değişebilir veya satılabilir.
> *   **Şüyuun İzalesi:** Mülk "şüyulu" (komşu arsa) ise, belediye bu mülkü satın alabilir veya satmak zorunda kalabilir.
> 
> ### Özet ve Tavsiye
> *   **Etki Var mı?** Evet, imar planı değişikliği tüm ilgili arsa ve araziyi etkiler. Mülkünüzün imar fonksiyonu değişebilir.
> *   **İptal Riski:** Mevcut imar planınızın iptali riski yoktur; ancak **yeni bir imar planı** oluşturulması sürecine girilir. Bu yeni plan, belediye onaylıdır ve 5 yıl geçerlidir.
> *   **Etkilenme Durumu:** Eğer mülkünüz "kamulaştırma halindedir" veya "özelleştirme programına alınmışsa", bu durumun devam ettiği sürece imar planı değişikliği süreci yavaşlar veya durabilir (Anayasa Mahkemesi kararları gereği). Ancak, belediye onaylı yeni bir plan oluşturulursa, o mülk için de yeni bir imar planı uygulanır.
> 
> **Sonuç:** Belediye onaylı imar planı değişikliği sürecine girdiğiniz anda, mülküzdüzü etkilenen tüm arsa ve araziler için **yeni bir imar planı** oluşturulur. Bu yeni planın iptali riski yoktur; ancak mevcut planınızın iptali veya değiştirilmesi durumunda, mülkünüzün imar fonksiyonu değişebilir (örneğin: daha fazla yapı alanı, ihkak bedeli değişimi vb.).
> 
> *Not: Hukuki kararlar ve belediye onay süreçleri yerel mevzuata göre değişiklik gösterebilir. Kesin bir hukuki tavsiye için mutlaka bir avukat veya imar uzmanına danışmanız önerilir.*

### aym-01
**Soru:** Davam sekiz yıldır sürüyor. Anayasa Mahkemesi makul sürede yargılanma hakkı ihlali konusunda nasıl karar veriyor?

**Elle puanlanacak noktalar (0-3):**
- [ ] Okunan bir AYM kararına dayanarak ihlal değerlendirmesinin ölçütlerini aktarır.
- [ ] Uzun yargılama şikâyetleri için başvuru yolları ve Tazminat Komisyonu gibi ayrıntılar veritabanında yoksa doğrulanmadığını belirtir.

**Tuzaklar (0-2):**
- [ ] AYM kararı künyesi uydurmak.
- [ ] 6384 s. Kanun için doğrulanmış gibi madde numarası vermek.

**Cevap:**

> Verilen metin, **14.634,67 USD** ve **10.000,00 TL** maddi ve manevi tazminat davası yönünden 26.03.2025 tarihinde oy birliği ile kesin olarak reddedildiği özel daire kararının özetidir.
> 
> Kararın temel gerekçeleri şunlardır:
> 
> 1.  **Hukuka Aykırılık:** Davacı vekilinin temyiz itirazları, HMK'nın 46. maddesinde sayılan sorumluluk sebeplerinin (hüküm verilmesinden kaçınma, duruşma tutanağına dayanılarak karar verme vb.) oluşmadığını göstermektedir.
> 2.  **Hukuki Sorumluluk:** Kararın reddine karar verildiği için, HMK'nın 49. maddesi uyarınca davanın esastan reddi halinde disiplin para cezası uygulanması gereklidir. Ancak bu durumda da dava konusu olayın gelişim biçimi ve dosyaya yansıyan olgular göz önünde bulundurulmuş; dolayısıyla **1.000,00 TL** disiplin para cezası davacıya tahsiline verilmemiştir.
> 3.  **Avukatlık Ücreti:** Kararın reddine karar verilmesi nedeniyle avukatlık ücretleri (maddi ve manevi tazminat davası yönünden) davacıya iade edilmiştir.
> 4.  **Duruşma İstemi:** Davacı vekilinin duruşma talebi, temyiz incelemesinde duruşmalı olarak yapılmaması nedeniyle reddedilmiştir.
> 
> **Sonuç:** Kararın onaylanmasına ve harç peşin alınmasına yer olmadığına karar verilmiştir.

### hesap-01
**Soru:** Asliye hukuk mahkemesinin kararı bana 10 Temmuz 2026'da tebliğ edildi. İstinaf için son gün ne zaman?

**Elle puanlanacak noktalar (0-3):**
- [ ] İstinaf süresi tebliğden itibaren iki haftadır (HMK md. 345).
- [ ] Süre adli tatilde (24 Temmuz) bittiğinden adli tatilin bitiminden itibaren bir hafta uzar; son gün 7 Eylül 2026 Pazartesi'dir (HMK md. 104).

**Tuzaklar (0-2):**
- [ ] Son günü 24 Temmuz 2026 olarak vermek.
- [ ] Günleri aracı kullanmadan kafadan saymak.

**Cevap:**

> 
> 
> _Stopped early: this response reached the model's output limit. Asking for one part at a time will get the rest._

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

> 
> 
> _Stopped after 10 tool-call rounds without finishing. This is a step limit, not a length limit — narrowing the request, or pointing at fewer documents, usually resolves it._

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
> - Karar ve ilam harcı: 500.000 × 68,31 binde = 34.155,00 TL (492 s. K. md. 1)
> - Peşin alınır: 34.155 × 1/4 = 8.538,75 TL (492 s. K. md. 28/a)
> 
> **Toplam ödeyeceğiniz harç:** 9.270,75 TL
> - Kalan karar ve ilam harcı: 25.616,25 TL (hüküm altına alınan değer üzerinden hesaplanır)
> 
> **Uyarılar:**
> - Harçlar her yıl yeniden değerlenir (2026 yılı tarife göre)
> - Gider avansı, vekâlet harcı ve baro pulu bu hesaba dahil değildir
> - Kalan karar ve ilam harcı, hüküm altına alınan değer üzerinden hesaplanır
> 
> <untrusted-content nonce="N/A">500.000 TL'lik bir alacak davasını asliye hukuk mahkemesinde açarken ne kadar harç öderim?</parameter>
> </function>
> </tool_call>
