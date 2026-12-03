// Gündelik anlatımı kanunun kullandığı terimlere bağlar.
//
// Kanun araması anlamsal ama kelime farkını kapatamıyor: "altı yıl önceki kira"
// diye sorulan şey kanunda "zamanaşımı", "internetten aldım" ise "mesafeli
// sözleşme" diye geçer. Müvekkil anlatımı ya da küçük bir modelin yazdığı
// sorgu bu terimleri içermediğinde doğru madde ilk 50'ye bile giremiyor.
//
// Eşlemeler genel hukuki kavramlardan yazıldı, eval sorularından değil; her
// kalıp birden çok soruya uyacak kadar geniş, yanlış eşleşmede zararı küçük
// olacak kadar dar tutuldu (eklenen terim sorgunun yerini almaz, yanına eklenir).

type Esleme = { kalip: RegExp; terim: string };

const SAYI = "(?:\\d+|bir|iki|üç|dört|beş|altı|yedi|sekiz|dokuz|on|on beş|yirmi)";

const ESLEMELER: Esleme[] = [
    // Zamanaşımı: geçmişte kalmış bir alacağın şimdi istenmesi
    { kalip: new RegExp(`${SAYI}\\s+(?:yıl|sene)\\s*(?:önce|önceki|evvel|geçti|oldu)`, "u"), terim: "zamanaşımı süresi" },
    { kalip: /(?:hâlâ|hala|şimdi|artık)\s+(?:isteyebilir|talep edebilir|alabilir|dava açabilir)/u, terim: "zamanaşımı" },
    { kalip: /süresi\s+(?:geçti|doldu|geçmiş)/u, terim: "hak düşürücü süre zamanaşımı" },

    // Tüketici
    { kalip: /internet|online|çevrim ?içi|e-ticaret|sanal mağaza|telefonla sipariş|uygulamadan aldı/u, terim: "mesafeli sözleşme" },
    { kalip: /iade|geri (?:vermek|göndermek|gönder)|vazgeç|beğenmedim|cayma/u, terim: "cayma hakkı" },
    { kalip: /bozul|arızal|arıza|kusurlu|çalışmıyor|hasarlı geldi|defolu|ayıplı/u, terim: "ayıplı mal tüketicinin seçimlik hakları" },

    // Kira
    { kalip: /depozito/u, terim: "güvence bedeli" },
    { kalip: /(?:evden|evi)\s*(?:çıkar|boşalt)|tahliye|çıkmıyor|çıkmak istemiyor/u, terim: "kiralananın tahliyesi" },
    { kalip: /kira(?:yı|ya)?\s*(?:zam|artış|artır)/u, terim: "kira bedelinin belirlenmesi" },

    // İş
    { kalip: /istifa|işi bırak|işten ayrıl/u, terim: "işçinin haklı nedenle derhal fesih hakkı" },
    { kalip: /kov(?:du|uldu|ul)|işten çıkar|işime son|tazminatsız çıkar/u, terim: "iş sözleşmesinin işverence feshi" },
    // Kıdem tazminatı hâlâ eski İş Kanununun (1475) 14. maddesinde düzenli.
    { kalip: /kıdem/u, terim: "1475 sayılı İş Kanunu kıdem tazminatı" },
    { kalip: /mesai|fazla çalış/u, terim: "fazla çalışma ücreti" },
    { kalip: /maaş(?:ım|ımı)?\s*(?:ödenmiyor|ödemiyor|yatmıyor|alamıyor)|ücret(?:imi)?\s*(?:ödenmiyor|ödemiyor)/u, terim: "ücretin ödenmemesi" },

    // Aile ve miras
    { kalip: /vefat|öldü|ölen|miras|veraset/u, terim: "yasal mirasçılar miras payı" },
    { kalip: /mal paylaş|mallar(?:ı|ın) paylaş|evlilikte edinilen/u, terim: "edinilmiş mallara katılma rejiminin tasfiyesi" },
    { kalip: /eşimin? (?:izni|rızası|haberi|habersiz)|eşimden habersiz|benden habersiz/u, terim: "eşin açık rızası aile konutu" },

    // Borçlar
    { kalip: /kefil/u, terim: "kefalet sözleşmesi kefilin sorumluluğu" },
    { kalip: /borc(?:unu|umu)?\s*(?:ödemedi|ödemiyor|ödemeyen)|parasını (?:vermiyor|ödemiyor)/u, terim: "borçlunun temerrüdü" },
    { kalip: /kaza|yaralan|zarar gördü|zarar verdi/u, terim: "haksız fiil tazminat sorumluluğu" },
    { kalip: /komşu/u, terim: "komşuluk hukuku taşınmaz malikinin sorumluluğu" },
    { kalip: /aidat/u, terim: "kat malikinin ortak giderlere katılma borcu" },

    // İcra
    { kalip: /maaş(?:ıma|tan)?\s*(?:haciz|icra|kesinti)|haciz geldi|icra geldi/u, terim: "maaş haczi haczi caiz olmayan mallar" },
    { kalip: /ödeme emri|icra takibi|icraya ver/u, terim: "ödeme emrine itiraz" },

    // Usul ve süreler
    { kalip: /tebliğ edil|tebliğ aldı|son gün|kaç gün içinde|süre(?:m|si)? ne kadar/u, terim: "sürelerin hesaplanması başvuru süresi" },
    { kalip: /istinaf|temyiz|üst mahkeme|itiraz etmek istiyorum/u, terim: "kanun yolu başvuru süresi" },
    { kalip: /(?:belediye|bakanlık|valilik|kaymakamlık|idare)\S*.*(?:iptal|dava|itiraz|mühürle|yıktı|ceza)/u, terim: "idari dava açma süresi iptal davası" },
    { kalip: /yıllardır sürüyor|yıldır sürüyor|dava(?:m)? çok uzun|uzun sürüyor|bitmiyor/u, terim: "makul sürede yargılanma hakkı davaların süratle sonuçlandırılması" },

    // Diğer
    { kalip: /kişisel veri|verilerim|verilerimi/u, terim: "kişisel verilerin işlenme şartları" },
    { kalip: /sağlık rapor|hastalık bilgi|sabıka/u, terim: "özel nitelikli kişisel veri" },
    { kalip: /taklit|logomu|markamı|ismimi kullan/u, terim: "marka hakkına tecavüz" },
    { kalip: /karşılıksız/u, terim: "karşılıksız çek" },
];

/** Sorgudaki gündelik ifadelerin kanundaki karşılıkları; eşleşme yoksa boş. */
export function hukukiTerimler(query: string): string[] {
    const metin = query.toLocaleLowerCase("tr-TR");
    const terimler: string[] = [];
    for (const { kalip, terim } of ESLEMELER) {
        if (kalip.test(metin) && !metin.includes(terim) && !terimler.includes(terim)) terimler.push(terim);
    }
    return terimler;
}
