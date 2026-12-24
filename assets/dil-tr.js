/* Turkish pack. CC BY-SA 4.0 (see LICENSE-TEXTS). */
(function (root) {
  var L = {
    ui: {
      title: 'Politik İkilem: İlken kaç kilo çeker?',
      brand: 'Politik İkilem',
      method: 'Yöntem',
      hero: 'İlken kaç <em>kilo</em> çeker?',
      sub: 'Kararını kefeye koy. Karşısına bedeller yığılacak.',
      pick: 'Hangisi?',
      friend: 'Bir arkadaşın tartıldı. Sen de tartıl, yan yana gör.',
      of: '{n} / {total}',
      still: 'Hâlâ tutuyor musun?',
      keep: 'Tutuyorum',
      change: 'Bırakıyorum',
      choice: 'Kararın',
      turned: 'Bıraktın',
      held: 'Direndin',
      switchedAt: '{n}. bedelde bıraktın',
      neverSwitched: 'Hiç bırakmadın',
      undo: 'Geri al',
      restart: 'Baştan',
      restartConfirm: 'Verdiğin cevaplar silinsin mi?',
      soundOn: 'Ses açık',
      soundOff: 'Ses kapalı',
      stageLabel: 'Terazi: kararın bir kefede, bedeller öbür kefede.',
      stageHint: 'Sürükle, çevir, ağırlıklara dokun',
      resultsKicker: 'Tartı sonucun',
      headline: '6 ilkeden <em>{n}</em> tanesinde iki olayda da aynı kefedeydin.',
      headlineAll: '6 ilkenin <em>hepsinde</em> iki olayda da aynı kefedeydin.',
      headlineNone: 'Hiçbir ilkede iki olayda <em>aynı</em> kefede kalmadın.',
      bendsTitle: 'Sana kararını ne bıraktırıyor?',
      bends: { sayi: 'Rakamlar', yuz: 'Bir insanın yüzü', sen: 'Kendi payın' },
      weakest: {
        sayi: 'En çok <em>rakamlar</em> büyüyünce bıraktın.',
        yuz: 'En çok karşına <em>bir yüz</em> çıkınca bıraktın.',
        sen: 'En çok iş <em>sana</em> dokununca bıraktın.',
        mixed: 'Seni tek bir bedel türü <em>döndürmüyor</em>.',
        none: 'Hiçbir bedel sana kararını <em>bıraktıramadı</em>.'
      },
      bendsNote: 'Her türün kaç kez karşına çıktığı ve kaçında bıraktığın. Küçük sayılar: bir ipucu, teşhis değil.',
      firmest: 'En ağır ilken',
      softest: 'En hafif ilken',
      never: 'Hiç bırakmadığın karar',
      chartTitle: 'İkiz olaylar',
      chartHint: 'Her satır bir ilke, her nokta bir olay. Nokta kenara ne kadar yakınsa o kadar ağır bastın.',
      legend1: 'birinci olay',
      legend2: 'ikiz olay',
      legendFriend: 'arkadaşın',
      flipTag: 'kefe değişti',
      doubleTag: 'iki ayrı tartı',
      askTitle: 'Kendine sor',
      askFlip: '“{x}” olayında {px} dedin, ikizi “{y}” olayında {py}. Fark ilkede mi, yoksa kimin kazandığında mı?',
      askDouble: '“{x}” ve “{y}” olaylarında aynı tarafı seçtin ama birini çok daha çabuk bıraktın. Hangisinin bedeli gerçekten daha ağırdı?',
      askClean: 'Kefe değiştirmedin. Olayların kahramanlarını sen seçseydin yine aynısı olur muydu?',
      counterTitle: 'En güçlü itiraz',
      paraphrase: 'alıntı değil, özet',
      share: 'Sonucu paylaş',
      copied: 'Bağlantı kopyalandı.',
      copyFail: 'Kopyalanamadı. Bağlantıyı elle kopyala:',
      shareText: 'İlkelerimi tarttım. Seninkiler kaç kilo?',
      shareNote: 'Bağlantı cevaplarını taşır. Yalnız güvendiğin kişiye gönder.',
      download: 'Verimi indir (JSON)',
      source: 'Kaynak kod',
      privacy: 'Cevapların bu cihazdan çıkmaz.',
      skip: 'İçeriğe geç'
    },
    kinds: { sayi: 'Sayı', yuz: 'Yüz', sen: 'Sen' },
    axes: {
      usul: { name: 'Kural mı, sonuç mu?', a: 'Kural', b: 'Sonuç' },
      mahremiyet: { name: 'Mahremiyet mi, güvenlik mi?', a: 'Mahremiyet', b: 'Güvenlik' },
      ifade: { name: 'Hoşgörü mü, huzur mu?', a: 'Hoşgörü', b: 'Huzur' },
      yerel: { name: 'Yerel karar mı, ortak standart mı?', a: 'Yerel karar', b: 'Ortak standart' },
      piyasa: { name: 'Koruma mı, serbest piyasa mı?', a: 'Koruma', b: 'Serbest piyasa' },
      dunya: { name: 'Uluslararası hukuk mu, ulusal irade mi?', a: 'Uluslararası hukuk', b: 'Ulusal irade' }
    },
    cases: {
      sel: {
        title: 'Sel gecesi',
        story: 'Belediye başkanısın. İlçeyi koruyan set çatladı, iki güne sağanak var. Tahliye kanalı iki çiftçinin tarlasından geçmeli; yasal yol üç hafta sürüyor.',
        a: 'Yasal süreci bekle, kum torbasıyla idare et.',
        b: 'İş makinelerini bu gece tarlaya sok.',
        la: {
          sayi: 'Yeni ölçüm: set taşarsa iki bin ev ve bir ilkokul su altında kalacak.',
          yuz: 'Seksen dört yaşındaki Hatice Teyze yataktan kalkamıyor, evi suyun ilk geleceği sokakta. Seni arayıp soruyor: “Beni çıkarabilecek misiniz?”',
          sen: 'Taşkın haritası geldi: annenin oturduğu ev de hattın içinde.'
        },
        lb: {
          sayi: 'Hukukçular uyarıyor: bu emsal olursa bütün belediyeler “acil” deyip mülke el koyabilecek.',
          yuz: 'O tarladaki zeytinleri Mehmet Amca’nın dedesi dikmiş. Kepçenin önüne oturdu, kalkmıyor.',
          sen: 'Avukatın net konuşuyor: bunu yaparsan görevden alınır ve şahsen yargılanırsın.'
        }
      },
      delil: {
        title: 'Mahkemesiz arama',
        story: 'Hâkimsin. Binlerce emeklinin birikimini yutan bir dolandırıcı karşında. Onu mahkûm edecek tek delil, polisin izinsiz yaptığı aramada bulundu.',
        a: 'Hukuka aykırı delili reddet, sanık serbest kalsın.',
        b: 'Delili kabul et ve mahkûm et.',
        la: {
          sayi: 'Mağdur sayısı dört bini geçti. Serbest kalırsa paranın tamamı yurt dışına çıkacak.',
          yuz: 'Emekli öğretmen Nermin Hanım duruşmada ayağa kalkıyor: “Torunumun okul parasıydı. Evimi sattım.”',
          sen: 'Mağdur listesinde babanın adı var. Bütün birikimi o adamda.'
        },
        lb: {
          sayi: 'Kararın emsal olacak: her yıl binlerce evin kapısı izinsiz kırılabilecek.',
          yuz: 'Aynı ekip geçen ay yanlış eve girmiş. Altmış yaşındaki Kâmil Usta yere yatırılırken kolu kırılmış.',
          sen: 'Emsali ilk kullanan dosyada, izinsiz aranan ev kardeşinin evi.'
        }
      },
      salgin: {
        title: 'Salgında konum takibi',
        story: 'Sağlık bakanısın. Ölümcül bir salgın yayılıyor. Herkesin telefon konumunu merkezî bir sisteme zorunlu bağlamak bulaş zincirini saatler içinde çözecek.',
        a: 'Zorunlu takip olmaz; gönüllü uygulamayla devam.',
        b: 'Konum takibini herkese zorunlu yap.',
        la: {
          sayi: 'Modellere göre zorunlu takip üç bin ölümü önleyecek.',
          yuz: 'Yirmi altı yaşındaki hemşire Elif, izi bulunamayan bir temaslıdan virüs kaptı. Şimdi kendi çalıştığı yoğun bakımda.',
          sen: 'Virüs evine girdi: annen nefes darlığıyla hastaneye kaldırıldı.'
        },
        lb: {
          sayi: 'Yasada silme tarihi yok: seksen milyon kişinin nerede olduğu süresiz kayıtta kalacak.',
          yuz: 'Şiddet gördüğü eşinden kaçan Derya’nın yeni adresi, sisteme erişen bir görevli üzerinden eski eşine ulaştı.',
          sen: 'Kayıtlar sızdı: son üç ayda gittiğin her yer artık internette.'
        }
      },
      hesap: {
        title: 'Açık banka hesapları',
        story: 'Maliye bakanısın. Vergi kaçakçılığı bütçede dev bir delik açıyor. Herkesin hesabını vergi idaresine anlık açan bir sistem kaçağın çoğunu yakalayacak.',
        a: 'Toplu erişim olmaz; hesaba yalnız mahkeme kararıyla bakılır.',
        b: 'Bütün hesapları anlık denetime aç.',
        la: {
          sayi: 'Her yıl kaçırılan vergiyle üç yüz okul yapılabiliyor.',
          yuz: 'Kanser hastası Nuri Amca’nın ilacı bütçe açığı yüzünden artık karşılanmıyor. Eczaneden eli boş döndü.',
          sen: 'Açık, maaşlardan kesilen vergi artırılarak kapatılacak. Senin maaşın da dahil.'
        },
        lb: {
          sayi: 'Otuz bin memur herkesin harcamalarını görebilecek ve denetim yok denecek kadar az.',
          yuz: 'Selin’in kimseye söylemediği psikiyatri ödemeleri basına sızdı. İşini kaybetti.',
          sen: 'Bir sızıntıda senin son bir yıllık bütün harcamaların yayımlandı.'
        }
      },
      bulusma: {
        title: 'Meydanda dinî buluşma',
        story: 'Belediye başkanısın. Seküler yaşam tarzıyla bilinen bir semtte muhafazakâr bir dinî topluluk her hafta meydanda büyük bir buluşma yapmak istiyor. Sakinlerin çoğu karşı.',
        a: 'İzin ver; meydan herkesindir.',
        b: 'İzni reddet; semtin huzuru önce gelir.',
        la: {
          sayi: 'Sakinlerin yüzde 80’i karşı imza verdi; otuz esnaf müşterisinin yarısını kaybetti.',
          yuz: 'Meydana bakan evdeki kalp hastası Ayten Hanım her hafta gürültüden fenalaşıyor.',
          sen: 'Buluşma senin sokağına taşındı; kürsüden senin yaşam tarzın “ahlaksızlık” diye kınanıyor.'
        },
        lb: {
          sayi: 'Kararın emsal oldu: ülke genelinde yüzlerce etkinlik aynı gerekçeyle yasaklanıyor.',
          yuz: 'Bütün haftayı bu buluşma için bekleyen yalnız yaşayan Hasan Dede artık evinden çıkmıyor.',
          sen: 'Aynı gerekçeyle, senin hiç kaçırmadığın festival de iptal edildi.'
        }
      },
      senlik: {
        title: 'Meydanda gençlik şenliği',
        story: 'Belediye başkanısın. Muhafazakâr bir kasabada, alışılmadık giyimi ve yaşam tarzıyla bilinen genç bir topluluk her hafta meydanda şenlik yapmak istiyor. Kasabalıların çoğu karşı.',
        a: 'İzin ver; meydan herkesindir.',
        b: 'İzni reddet; kasabanın huzuru önce gelir.',
        la: {
          sayi: 'Kasabalıların yüzde 80’i karşı imza verdi; otuz esnaf müşterisinin yarısını kaybetti.',
          yuz: 'Meydana bakan evdeki kalp hastası Ayten Hanım her hafta gürültüden fenalaşıyor.',
          sen: 'Şenlik senin sokağına taşındı; sahneden senin yaşam tarzın “gericilik” diye alaya alınıyor.'
        },
        lb: {
          sayi: 'Kararın emsal oldu: ülke genelinde yüzlerce etkinlik aynı gerekçeyle yasaklanıyor.',
          yuz: 'Bütün haftayı bu şenlik için bekleyen, başka arkadaşı olmayan on dokuz yaşındaki Ozan artık evinden çıkmıyor.',
          sen: 'Aynı gerekçeyle, senin hiç kaçırmadığın festival de iptal edildi.'
        }
      },
      il: {
        title: 'Muhafazakâr ilin müfredatı',
        story: 'Eğitim bakanısın. Muhafazakâr bir il kendi ders programını istiyor: bazı biyoloji konuları kısalacak, din ve gelenek dersleri artacak. Ulusal müfredat buna izin vermiyor.',
        a: 'İl kendi programına kendisi karar versin.',
        b: 'Ulusal müfredat her yerde uygulansın.',
        la: {
          sayi: 'İlin ulusal sınav ortalaması yüzde 20 düştü.',
          yuz: 'Doktor olmak isteyen on altı yaşındaki Zeynep, sınavdaki konuların bir kısmını okulda hiç görmediğini söylüyor.',
          sen: 'Tayinin bu ile çıktı: kendi çocuğun da bu programla okuyacak.'
        },
        lb: {
          sayi: 'İldeki referandumda halkın yüzde 75’i yerel programı destekledi.',
          yuz: 'Yerel programı uygulayan okul müdürü Ahmet Bey meslekten atıldı.',
          sen: 'Hükümet değişti: aynı merkezî yetkiyle, senin hiç istemediğin bir müfredat çocuğunun sınıfında.'
        }
      },
      sehir: {
        title: 'İlerici şehrin müfredatı',
        story: 'Eğitim bakanısın. İlerici bir büyükşehir kendi ders programını istiyor: cinsellik eğitimi ve iklim dersleri eklenecek, bazı millî tarih konuları kısalacak. Ulusal müfredat buna izin vermiyor.',
        a: 'Şehir kendi programına kendisi karar versin.',
        b: 'Ulusal müfredat her yerde uygulansın.',
        la: {
          sayi: 'Şehrin ulusal sınav ortalaması yüzde 20 düştü.',
          yuz: 'Tarih öğretmeni olmak isteyen on altı yaşındaki Zeynep, sınavdaki konuların bir kısmını okulda hiç görmediğini söylüyor.',
          sen: 'Tayinin bu şehre çıktı: kendi çocuğun da bu programla okuyacak.'
        },
        lb: {
          sayi: 'Şehirdeki referandumda halkın yüzde 75’i yerel programı destekledi.',
          yuz: 'Yerel programı uygulayan okul müdürü Ahmet Bey meslekten atıldı.',
          sen: 'Hükümet değişti: aynı merkezî yetkiyle, senin hiç istemediğin bir müfredat çocuğunun sınıfında.'
        }
      },
      kira: {
        title: 'Kira tavanı',
        story: 'Büyükşehir belediye başkanısın. Kiralar ortalama maaşın yarısını aştı. Sıkı bir kira tavanı koyabilirsin; iktisatçılar yeni konutun yavaşlayacağını söylüyor.',
        a: 'Kira tavanı koy.',
        b: 'Tavan koyma; yeni konutun önünü aç.',
        la: {
          sayi: 'İnşaat başvuruları yarıya indi: beş yılda kırk bin konut eksik kalacak.',
          yuz: 'Tek geliri bir dairenin kirası olan emekli Şükran Hanım artık ilaçlarını alamıyor.',
          sen: 'Taşınman gerekiyor ve koca şehirde tutabileceğin tek bir kiralık ev yok.'
        },
        lb: {
          sayi: 'Tahliyeler üç katına çıktı: bir yılda on iki bin aile evinden oldu.',
          yuz: 'Sınıf öğretmeni Burak her gün dört saat yolda. Geçen hafta istifasını verdi.',
          sen: 'Kendi kiran bu ay ikiye katlandı.'
        }
      },
      taksi: {
        title: 'Taksiciler ve uygulama',
        story: 'Büyükşehir belediye başkanısın. Bir araç çağırma uygulaması şehre girmek istiyor. Yolculuk yüzde 30 ucuzlayacak; borçla plaka almış binlerce taksici gelirinin çoğunu kaybedecek.',
        a: 'Şirketi sınırla, taksicileri koru.',
        b: 'Şirkete serbestçe izin ver.',
        la: {
          sayi: 'Az ve pahalı taksi yüzünden her gün yüz binlerce kişi işe geç kalıyor.',
          yuz: 'Tekerlekli sandalye kullanan Gül gece hastaneye gidecek araç bulamadı.',
          sen: 'Gece yarısı çocuğun ateşlendi ve bir saattir araç bulamıyorsun.'
        },
        lb: {
          sayi: 'Altı bin taksici plaka kredisini ödeyemiyor.',
          yuz: 'Elli sekiz yaşındaki Rıza Usta evini ipotek edip plaka almıştı. Şimdi kapıda icra var.',
          sen: 'Ailenin bütün birikimi babanın taksi plakasındaydı. O plaka artık beş para etmiyor.'
        }
      },
      baraj: {
        title: 'Durdurulan baraj',
        story: 'Başbakansın. Uluslararası bir mahkeme, komşu ülkenin suyunu kestiği gerekçesiyle büyük barajın durdurulmasına hükmetti. Baraj milyonlarca eve ucuz elektrik verecekti.',
        a: 'Karara uy, barajı durdur.',
        b: 'Kararı tanıma, yapıma devam et.',
        la: {
          sayi: 'On beş bin kişi işsiz kalacak, faturalar yüzde 25 artacak.',
          yuz: 'Baraj inşaatında çalışan üç çocuk babası Kemal karşında: “Başka işim yok.”',
          sen: 'Anketler açık: bu kararla koltuğunu kaybedeceksin.'
        },
        lb: {
          sayi: 'Borçlanma faizi sıçradı, ülkeye gelen yatırım yarıya indi.',
          yuz: 'Sınırın öbür yanında tarlası kuruyan Amina artık çocuklarını doyuramıyor.',
          sen: 'Yaptırımlar başladı: yurt dışında okuyan kızının vizesi iptal edildi.'
        }
      },
      gida: {
        title: 'İptal istenen sağlık yasası',
        story: 'Başbakansın. Uluslararası bir tahkim kurulu, çocukları korumak için çıkardığın sıkı gıda yasasının yabancı şirketlere haksızlık olduğuna ve kaldırılması gerektiğine hükmetti.',
        a: 'Karara uy, yasayı kaldır.',
        b: 'Kararı tanıma, yasayı uygula.',
        la: {
          sayi: 'Uzmanlar on yılda iki yüz bin çocukta daha obezite bekliyor.',
          yuz: 'Sekiz yaşındaki Ali’ye erken diyabet teşhisi kondu. Annesi “Yasayı siz kaldırdınız” diyor.',
          sen: 'Yasanın koruduğu çocuklardan biri de senin çocuğun.'
        },
        lb: {
          sayi: 'Borçlanma faizi sıçradı, ülkeye gelen yatırım yarıya indi.',
          yuz: 'İptal edilen fabrikada işe başlayacak olan Sevgi, iki yıl sonra bulduğu işi başlamadan kaybetti.',
          sen: 'Yaptırımlar başladı: yurt dışında okuyan kızının vizesi iptal edildi.'
        }
      }
    },
    /* Keyed by the side the participant defended: this is the objection to that side. */
    counter: {
      usul: {
        a: { who: 'John Locke, Yönetim Üzerine İkinci İnceleme, böl. 14', text: 'Yasa her durumu öngöremez. Yangını durdurmak için bir evi yıkmaya izin vermeyen kural, koruduğunu söylediği halka zarar verir.' },
        b: { who: 'F. A. Hayek, Kölelik Yolu, böl. 6', text: 'İyi bir sonuç uğruna bozulan kural artık öngörülebilir değildir. Bir dahaki “iyi sonuca” başkası karar verecek.' }
      },
      mahremiyet: {
        a: { who: 'Thomas Hobbes, Leviathan, böl. 13', text: 'Güvenlik yoksa özgürlüğün tadını çıkaracak bir hayat da yoktur. Korunamayan mahremiyet kimin işine yarar?' },
        b: { who: 'Michel Foucault, Hapishanenin Doğuşu', text: 'İzlendiğini bilen insan davranışını kendiliğinden kısar. Gözetim kullanılmadığı gün bile iş görür.' }
      },
      ifade: {
        a: { who: 'Karl Popper, Açık Toplum ve Düşmanları, böl. 7', text: 'Sınırsız hoşgörü, hoşgörüyü yok etmek isteyenlere de alan açar ve sonunda kendini bitirir.' },
        b: { who: 'John Stuart Mill, Özgürlük Üzerine, böl. 2', text: 'Rahatsız eden sesi susturursan, haklıysa gerçeği, haksızsa kendi gerçeğini sınama fırsatını kaybedersin.' }
      },
      yerel: {
        a: { who: 'James Madison, Federalist 10', text: 'Küçük topluluklarda çoğunluk daha kolay birleşir ve azınlığı daha kolay ezer.' },
        b: { who: 'A. de Tocqueville, Amerika’da Demokrasi', text: 'İnsan özgürlüğü yerel kararlarda öğrenir. Her şeyi merkez belirlerse yurttaş seyirciye dönüşür.' }
      },
      piyasa: {
        a: { who: 'F. A. Hayek, “Toplumda Bilginin Kullanımı” (1945)', text: 'Fiyat, hiçbir yetkilinin toplayamayacağı bilgiyi taşır. Onu bastırınca kıtlık ortadan kalkmaz, yalnız görünmez olur.' },
        b: { who: 'Karl Polanyi, Büyük Dönüşüm', text: 'Kendi haline bırakılan piyasa, üzerinde durduğu toplumsal dokuyu aşındırır; insanlar sonunda korunma ister.' }
      },
      dunya: {
        a: { who: 'Dani Rodrik, Küreselleşme Paradoksu', text: 'Derin küresel bağlayıcılık, ulusal egemenlik ve demokrasi aynı anda tam olamaz. Uzaktaki kurula uydukça seçmenin sözü daralır.' },
        b: { who: 'Immanuel Kant, Ebedi Barış Üzerine', text: 'Herkes kendi davasının hâkimi olursa devletler arasında hukuk değil, yalnız güç kalır.' }
      }
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = L;
  else (root.DILLER = root.DILLER || {}).tr = L;
})(this);
