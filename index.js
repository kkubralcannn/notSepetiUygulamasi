const yeniGorev = document.querySelector('.input-gorev');
//form-item butonda da oldugu ıcın input-gorev dedim.kullanıcıdan aldıgımız gorev ınput
const yeniGorevEkleBtn = document.querySelector('.btn-gorev-ekle');
const gorevListesi = document.querySelector('.gorev-listesi');

//ekle butonuna ne zaman tıklanıcak click eventi calıscak
yeniGorevEkleBtn.addEventListener('click', gorevEkle);
//html de kı görev lıstelerıne ıhtıyac duymadan js de yazıcam.asagıda
gorevListesi.addEventListener('click', gorevSilTamamla);
//butun dokumanı bır event listener verıyorum yanı dom yapısı yuklendıkten sonra DOMContentLoaded olduktan sonra  localstorageokuyu cagır dıyorum.
document.addEventListener('DOMContentLoaded', localStorageOku);//hali hazırda onceden var olan gorevlerın alt kısımda gelmesı ıcın localstorageokuyu cagırmam lazım



function gorevSilTamamla(e) {
    //olayın gerceklestıgı yer her zaman targettır.
    const tiklanilanEleman = e.target;//her seferınde bunu yazmammak ıcın bır degıskene aldım
    if (tiklanilanEleman.classList.contains('gorev-btn-tamamlandi')) {//tıklanan elemanın class listesi iceriyosa(contains) grv-btn-tmmlndi yi
        //checked tiklandi calıssın
        //tamamlandı olan yerde tıklanan elelmanın parentına gıdıp gorev tamamlandı dıye bır sınıf eklemem lazım
        //varsa silmem lazım yoksa eklmeme lazım(toggle ile )parenta ama bu onemli bu yuzden parent element dedık
        tiklanilanEleman.parentElement.classList.toggle('gorev-tamamlandi');
    }
    if (tiklanilanEleman.classList.contains('gorev-btn-sil')) {
        if (confirm('Emin misiniz')) {       /*gorevı sıldıgımde kuculması ıcın bır sınıf actım .kaybol{} diye */
            /*sil butına basıldıgında bu clası ılgılı dıve vermme lazım kı kaybolsun*/
            tiklanilanEleman.parentElement.classList.toggle('kaybol');//ilgili dive sınıf atamasıyaptım su an
            //toggle:varsa siliyor yoksa eklıyor
            //animasyon bıttıkten sonra gıt bu kodları calıstır diyorum 

            //bu kodu sıl fonksnunda local storage dan da silmek icin yazdım
            //benım bu ıslemı yapmam ıcın goreve erısmem lazım aslında komsu ılıskısınden parenta gidip nexsibling diyebılırım fakat
            // coccuklarına gidip . indexinide secebılırım.
            const silinecekGorev = tiklanilanEleman.parentElement.children[0].innerText;
            localStorageSil(silinecekGorev);


            tiklanilanEleman.parentElement.addEventListener('Transitionend', function () {
                // ve transition eventListener da bır anımasyon varsa bıtmesını beklıyor sonrasında remove kodunu calıstırıyor.
                //  // tiklanilanEleman.remove(); basıldıgında sıl butonunu tamamen sıler ıstedıgım bu degıl
                tiklanilanEleman.parentElement.remove();//parentını sılmem lazım ki sile basınca gorevde gitsin.}

            });
        }
    }
}
function gorevEkle(e) {// eventi temsıl edıcek sekılde e parametresi alıyodu.

    e.preventDefault();// baska sayfaya gıtmesını engellıyoruz*/
    //hıc bır gorev yazmadan ekleme ıslemı yapılmak ıstendıgınde ekleme yapılmaması ıcın if in icine almamız lazım  lazım 
    //bos karekter gırdıgınde alert ıle uyarı verdık.
    if (yeniGorev.value.length > 1) {
        gorevItemOlustur(yeniGorev.value);
        localStorageKaydet(yeniGorev.value);//LOCAL STORAGE A GELEN GOREVI EKLEMEK ICIN KAYDET FONKS YOLLADIM YENI GOREVI
        yeniGorev.value = '';//gorevı gırıp ekledıkten sonra not gırınız alalnının bos olması ıcın 
    } else {

        alert('Boş görev tanimi olamazzz!!');
    }

}

//locale storage arrayye donusturma ıslemı sureklı yapıldıgı ıcın ayrı bır functıon yazdım gereken local fons-ksiyonda bu yard fonks direk cagır.

function localStorageArrayeDonustur() {

    let gorevler;
    if (localStorage.getItem('gorevler') === null) {
        gorevler = [];
    } else {
        gorevler = JSON.parse(localStorage.getItem('gorevler'));//json formatında aldıgım degerlerı arrayıme atadım
    }
    return gorevler;
}

//LOCAL STORAGE       kullanıcı acıp kapadıgında da gormek ıcın kayıtlı olması ıcın gereklı
function localStorageKaydet(yeniGorev) {//YENI GOREVI YOLLAMAM LAZIM KI LOCAL STORAGE A KAYDEDEBILEYIM
    let gorevler = localStorageArrayeDonustur();
    gorevler.push(yeniGorev);//yenı gelen gorevı buraya kaydederım.
    localStorage.setItem('gorevler', JSON.stringify(gorevler));
    //YUKARIDA YENI GOREVI AALDIGIM YERDE LOCALSTRG CAGIRDIM VE YENI GOREVI YOLLADIM
}

//bu fonksiyonu yazma sebebım zaten girili görevler var ise onları da local de gormek ıstememden. ustune ondekı görevı ekrandada gormek ısterım
function localStorageOku() {
    let gorevler = localStorageArrayeDonustur();
    gorevler.forEach(function (gorev) {
        gorevItemOlustur(gorev);
    });


}
//div olusturma durumu artık fonks cagırarak olabılcek diger yazdıgım fonks ıtem olusturu sureklı manuel kullanmamak ıcın bır fonksıyonda yazdım.
function gorevItemOlustur(gorev) {
    // kullanıcıdan aldıgımız inputu lısteye ekleyebılmem lazım bu yuzden div ve icerigindeki kısmı js de yazabılmem lazım tamamıyla
    /*  asagıdakı kısmı sımdı js de yazcam
      <div class="gorev-item gorev-tamamlandi">
                     <!-- tamamlanmıs gorevlerın ustune cızgı atmak ıcın bu sınıfı burda bu sekılde kullandım.-->
                     <!--gorevin kendisi ,tamamlandı butonu,silme butonunu bır arada tutmak ıcın dıv oluşturdum.bunun adı gorev-item-->
                     <li class="gorev-tanim">Markete Git</li>
                     <button class="gorev-btn gorev-tamamlandi"><!--tamamlandı butonu-->
                         <i
                             class="far fa-check-square"></i><!--tamamlandı kısmında tamamlandı butonu tik seklınde  gozukmesı ıcın kullandık font awesome check square-->
                     </button>
                     <button class="gorev-btn gorev-btn-sil">
                         <i
                             class="far fa-trash-alt"></i><!--silme kısmında cop kovası butonu cop seklınde  gozukmesı ıcın kullandık font awesome trash-alt-->
                     </button>
     
                 </div>   
 
 */
    //oNCE DİV OLUŞTURALIM!!
    const gorevDiv = document.createElement('div');
    //yapıyı bozmamamk ıcın class tanımları var onları da eklemelıyız
    gorevDiv.classList.add('gorev-item');// bir tane yazmak yeterli


    //Lİ OLUŞTURALIM!!
    const gorevLi = document.createElement('li');
    gorevLi.classList.add('gorev-tanim');//markete git temizlik yap gıbı kısmı alcagımızı yerı tanımladık
    gorevLi.innerText = gorev;// kullanıcının gırdıgı gorevi gorevLi ye innerText ile atadık
    // li yi divin icine eklemem lazım
    gorevDiv.appendChild(gorevLi);


    //TAMAMLANDI BUTONU EKLE 
    const gorevTamamBtn = document.createElement('button');//elementın adı buton bunun da sınıfları var
    gorevTamamBtn.classList.add('gorev-btn');
    gorevTamamBtn.classList.add('gorev-btn-tamamlandi');//ikisini de yazma sebebım acık yesil cıkmasının ıstememden kaynaklı correct tatamlandı butonunn
    gorevTamamBtn.innerHTML = '<i class="far fa-check-square" ></i> '//goruntuus ıcınde buraya html kodunun ınnerhtml ıle kullanabılırım ınnertext dersem dırek gösterırı innerhtml oyle degıl
    gorevDiv.appendChild(gorevTamamBtn);//bu buton li de degıl div de olmalı divin bir parcası bu yuzden div e eklemeliyiz. bu sayede tamamlandı butonu geldi.


    //SİL BUTONU EKLE 
    const gorevSilBtn = document.createElement('button');//elementın adı buton bunun da sınıfları var
    gorevSilBtn.classList.add('gorev-btn');
    gorevSilBtn.classList.add('gorev-btn-sil');
    gorevSilBtn.innerHTML = ' <i class="far fa-trash-alt" ></i > '
    gorevDiv.appendChild(gorevSilBtn);


    //UL YE OLUSTURDGUMUZ DİVİ EKLYEEİM
    gorevListesi.appendChild(gorevDiv);// artık girilen görevler alt kısımda listelenıyor henuz butonlar yok simdi butonları olusturlaım.


}

//bu fonksiyonuda ekrandan sıldıgımde local storage dan da gorevın sılınmesı ıcın yazıyorum.
function localStorageSil(gorev) {
    //local storegadan verılerı alıp bır arraye donusturdum asagıdakı ıslemle 
    let gorevler = localStorageArrayeDonustur();

    //SPLİCE İLE İTEM SİLİCEZ.
    //burya parametre olarak yolladııgmız elelmanın ındexını bulmam lazım 
    const silinecekElemanIndex = gorevler.indexOf(gorev);// parametre olarak gelen gorevi indexof ile indexini buldum bu zaten gorevler arrayının ıcındeydı.
    gorevler.splice(silinecekElemanIndex, 1);//silinecek eleman ındexını verdık ve kac tane silcegını
    //silinmiş diziyi tekrardan local setıtem yapıp yenı arrayı gerı atmam lazım.
    //stringfy ile locale storage a gerı bastan array yazıyoruz.
    localStorage.setItem('gorevler', JSON.stringify(gorevler));
}