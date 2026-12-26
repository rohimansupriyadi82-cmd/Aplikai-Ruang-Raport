/* Data TP - Auto TP e-Rapor SD - Created Rohiman Supriyadi
 * Sumber: TP_CP_046_2025_Kelas_1-6_eRapor_SD (kolom "Tujuan Pembelajaran (siap salin)")
 * Acuan: KepKa BSKAP No. 046/H/KR/2025 dan KepKa BKPDM No. 020 Tahun 2026 (PAI).
 * Tambahan di luar PDF: lihat properti "tambahan".
 * Struktur: fase -> kelas -> mapel -> semester ("1" = Ganjil, "2" = Genap)
 */
globalThis.ERAPOR_TP = {
  // TP draf TAMBAHAN (bukan dari PDF): Muatan Lokal Bahasa Sunda Kelas 1-6 dan Bahasa Inggris Kelas 1-2.
  tambahan: { mulok: ["1", "2", "3", "4", "5", "6"], bing: ["1", "2"] },
  mapel: [
    { id: "pai", nama: "Pendidikan Agama Islam dan Budi Pekerti", alias: ["pendidikan agama islam dan budi pekerti", "pendidikan agama islam", "agama islam", "pai", "paibp", "pai dan budi pekerti"] },
    { id: "kepercayaan", nama: "Pendidikan Kepercayaan terhadap Tuhan YME dan Budi Pekerti", alias: ["pendidikan kepercayaan terhadap tuhan yme dan budi pekerti", "pendidikan kepercayaan", "kepercayaan terhadap tuhan"] },
    { id: "pp", nama: "Pendidikan Pancasila dan Kewarganegaraan", alias: ["pendidikan pancasila dan kewarganegaraan", "pendidikan pancasila", "ppkn", "pkn"] },
    { id: "bin", nama: "Bahasa Indonesia", alias: ["bahasa indonesia", "b indonesia"] },
    { id: "bing", nama: "Bahasa Inggris", alias: ["bahasa inggris", "b inggris"] },
    { id: "mulok", nama: "Muatan Lokal Bahasa Daerah", alias: ["muatan lokal bahasa daerah", "muatan lokal", "mulok", "bahasa daerah", "bahasa sunda", "bahasa jawa"] },
    { id: "mtk", nama: "Matematika (Umum)", alias: ["matematika umum", "matematika"] },
    { id: "ipas", nama: "Ilmu Pengetahuan Alam dan Sosial (IPAS)", alias: ["ilmu pengetahuan alam dan sosial ipas", "ilmu pengetahuan alam dan sosial", "ipas"] },
    { id: "pjok", nama: "Pendidikan Jasmani, Olahraga, dan Kesehatan", alias: ["pendidikan jasmani olahraga dan kesehatan pjok", "pendidikan jasmani olahraga dan kesehatan", "pendidikan jasmani", "pjok", "penjas", "penjasorkes"] },
    { id: "smusik", nama: "Seni Musik", alias: ["seni musik", "seni budaya seni musik"] },
    { id: "stari", nama: "Seni Tari", alias: ["seni tari", "seni budaya seni tari"] },
    { id: "srupa", nama: "Seni Rupa", alias: ["seni rupa", "seni budaya seni rupa"] },
    { id: "steater", nama: "Seni Teater", alias: ["seni teater", "seni budaya seni teater"] },
    { id: "kka", nama: "Koding dan Kecerdasan Artifisial", alias: ["koding dan kecerdasan artifisial", "koding dan ka", "koding", "kka"] },
  ],
  fase: {
    "A": {
      fase: "A",
      kelas: {
        "1": {
          "bing": {
            "1": [
              "Merespons sapaan dan salam perpisahan sederhana dalam bahasa Inggris secara lisan.",
              "Menyebutkan nama diri menggunakan ungkapan pendek dalam bahasa Inggris.",
              "Mengikuti instruksi kelas yang sangat sederhana dalam bahasa Inggris dengan bantuan gerak.",
              "Menyebutkan angka satu sampai sepuluh dalam bahasa Inggris.",
            ],
            "2": [
              "Menyebutkan warna benda di sekitar dalam bahasa Inggris.",
              "Menyebutkan nama anggota keluarga dalam bahasa Inggris dengan bantuan gambar.",
              "Menunjuk dan menyebutkan anggota tubuh dalam bahasa Inggris melalui lagu atau permainan.",
              "Menirukan pelafalan kosakata nama hewan dalam bahasa Inggris.",
            ],
          },
          "mulok": {
            "1": [
              "Menyimak dan menjawab salam serta sapaan sederhana dalam bahasa Sunda dengan santun.",
              "Memperkenalkan diri menggunakan kalimat pendek bahasa Sunda dengan bimbingan guru.",
              "Menyebutkan nama anggota tubuh dan benda di sekitar dalam bahasa Sunda.",
              "Menyanyikan kawih anak berbahasa Sunda dengan gembira dan percaya diri.",
            ],
            "2": [
              "Menyebutkan nama anggota keluarga menggunakan sebutan dalam bahasa Sunda.",
              "Menyimak dongeng pendek berbahasa Sunda dan menyebutkan tokohnya.",
              "Membaca kata dan kalimat sangat sederhana berbahasa Sunda dengan lafal yang jelas.",
              "Menulis kata sederhana berbahasa Sunda tentang lingkungan rumah.",
            ],
          },
          "pai": {
            "1": [
              "Membaca dan membedakan huruf hijaiah serta harakat fathah, kasrah, dan damah dengan tepat.",
              "Melafalkan dan menghafal Surah al-Fatihah dengan bimbingan secara benar.",
              "Menyebutkan enam rukun iman dan menunjukkan keyakinan kepada Allah Swt. melalui contoh ciptaan-Nya.",
              "Membiasakan ucapan pujian kepada Allah Swt. serta perilaku bersih dan santun dalam keseharian.",
            ],
            "2": [
              "Melafalkan dua kalimat syahadat dan menyebutkan lima rukun Islam secara berurutan.",
              "Mempraktikkan tata cara bersuci sederhana dan gerakan pokok salat fardu dengan bimbingan.",
              "Menceritakan kembali keteladanan nabi pilihan secara sederhana.",
              "Menunjukkan perilaku menjaga kebersihan diri dan menghormati orang tua serta guru.",
            ],
          },
          "pp": {
            "1": [
              "Mengenali bendera Merah Putih, lagu Indonesia Raya, dan lambang negara Garuda Pancasila.",
              "Menyebutkan simbol dan bunyi sila-sila Pancasila dengan bantuan gambar.",
              "Mengidentifikasi aturan sederhana di rumah dan alasan mematuhinya.",
              "Menyebutkan identitas diri, hobi, dan bahasa yang digunakan di lingkungan keluarga.",
            ],
            "2": [
              "Menunjukkan contoh perilaku sesuai nilai Pancasila dalam keluarga.",
              "Menceritakan pengalaman menaati aturan dan akibat jika aturan dilanggar.",
              "Menghargai perbedaan hobi, bahasa, dan kebiasaan teman.",
              "Mengenali lingkungan rumah dan sekolah serta bekerja sama menjaga kebersihannya.",
            ],
          },
          "bin": {
            "1": [
              "Menyimak percakapan sederhana dan menyebutkan informasi tentang diri serta keluarga.",
              "Mengenali bunyi huruf dan membaca suku kata serta kata sederhana secara bertahap.",
              "Memperkenalkan diri dan menjawab pertanyaan sederhana dengan santun.",
              "Menulis huruf, suku kata, dan kata dengan bentuk serta arah penulisan yang benar.",
            ],
            "2": [
              "Menyampaikan pesan utama dari cerita pendek yang dibacakan guru.",
              "Membaca kalimat sederhana dan menjelaskan isi bacaan atau gambar.",
              "Menceritakan pengalaman sehari-hari dengan kalimat sederhana dan runtut.",
              "Menulis beberapa kalimat sederhana tentang keluarga atau lingkungan sekitar.",
            ],
          },
          "mtk": {
            "1": [
              "Membaca, menulis, dan membandingkan bilangan cacah sampai 20 dengan benda konkret.",
              "Menyusun dan mengurai bilangan sampai 20 menjadi beberapa bagian.",
              "Mengenali dan melanjutkan pola gambar, warna, atau bunyi sederhana.",
              "Mengenali segitiga, segiempat, lingkaran, dan posisi benda di sekitar.",
            ],
            "2": [
              "Menyelesaikan penjumlahan dan pengurangan sampai 20 menggunakan benda atau gambar.",
              "Menentukan kesamaan dua kelompok benda menggunakan simbol sama dengan.",
              "Membandingkan panjang, berat, dan durasi kegiatan secara langsung.",
              "Mengelompokkan benda dan menyajikan banyaknya melalui turus atau piktogram sederhana.",
            ],
          },
          "pjok": {
            "1": [
              "Mempraktikkan gerak berjalan, berlari, melompat, dan meloncat secara aman.",
              "Mempraktikkan gerak membungkuk, memutar, dan menyeimbangkan tubuh.",
              "Mengikuti aturan permainan sederhana dan bersikap sportif.",
              "Berpartisipasi dalam aktivitas gerak yang menyenangkan dan menyebutkan manfaatnya.",
            ],
            "2": [
              "Mempraktikkan gerak melempar, menangkap, dan menendang benda dengan koordinasi dasar.",
              "Mengikuti gerak berirama dan latihan kebugaran sederhana.",
              "Mengenali kebiasaan menjaga kebersihan diri dan makan bergizi seimbang.",
              "Mengenali situasi berbahaya dan meminta bantuan orang dewasa tepercaya.",
            ],
          },
          "smusik": {
            "1": [
              "Membedakan bunyi tinggi dan rendah serta cepat dan lambat secara sederhana.",
              "Menirukan pola irama dengan tepuk tangan atau gerak tubuh.",
              "Membuat pola ketukan sederhana menggunakan anggota tubuh.",
              "Menceritakan pengalaman menyenangkan ketika bernyanyi atau bermusik.",
            ],
            "2": [
              "Mengenali bunyi alat musik sederhana yang ada di sekitar.",
              "Menirukan nada atau irama lagu anak dengan bimbingan.",
              "Menampilkan pola irama pendek menggunakan alat ritmis sederhana.",
              "Menunjukkan rasa senang dan menghargai teman saat bermusik.",
            ],
          },
          "stari": {
            "1": [
              "Mengenali gerak anggota tubuh dan arah gerak melalui permainan tari.",
              "Menirukan gerak sederhana sesuai irama dengan aman.",
              "Merangkai dua atau tiga gerak menjadi tarian pendek.",
              "Menceritakan perasaan setelah menampilkan gerak tari.",
            ],
            "2": [
              "Mengenali perbedaan gerak cepat dan lambat dalam tari.",
              "Menyesuaikan gerak dengan ruang dan ketukan sederhana.",
              "Menampilkan tari sederhana berdasarkan pengalaman sehari-hari.",
              "Menunjukkan keberanian dan rasa senang saat bergerak bersama.",
            ],
          },
          "srupa": {
            "1": [
              "Mengenali titik, garis, bentuk, dan warna pada benda di sekitar.",
              "Mencoba alat gambar dan bahan karya seni secara aman.",
              "Membuat gambar sederhana berdasarkan pengalaman diri.",
              "Menyebutkan bagian karya sendiri yang paling disukai.",
            ],
            "2": [
              "Mengidentifikasi bentuk dan warna pada gambar atau karya teman.",
              "Menggunakan kertas, pensil, dan pewarna sesuai fungsinya.",
              "Membuat karya tempel atau kolase sederhana dari bahan sekitar.",
              "Menunjukkan perasaan senang dan percaya diri setelah berkarya.",
            ],
          },
          "steater": {
            "1": [
              "Mengenali ekspresi wajah dan gerak tubuh untuk menunjukkan perasaan.",
              "Menirukan suara, gerak, dan ekspresi tokoh sederhana.",
              "Memainkan peran singkat dari cerita yang dikenal.",
              "Menceritakan pengalaman saat bermain peran.",
            ],
            "2": [
              "Mengidentifikasi tokoh dan peristiwa dalam cerita bergambar.",
              "Menggunakan suara dan gerak yang sesuai dengan tokoh.",
              "Memerankan adegan sederhana bersama teman.",
              "Menunjukkan rasa percaya diri dan menghargai teman dalam permainan peran.",
            ],
          },
        },
        "2": {
          "bing": {
            "1": [
              "Memperkenalkan nama dan umur menggunakan kalimat pendek dalam bahasa Inggris.",
              "Menyebutkan nama benda di kelas dalam bahasa Inggris.",
              "Mengenali huruf alfabet dan bunyinya dalam bahasa Inggris.",
              "Merespons instruksi dan pertanyaan sederhana dalam bahasa Inggris.",
            ],
            "2": [
              "Menyebutkan nama makanan dan minuman serta kesukaannya dalam bahasa Inggris.",
              "Menyebutkan nama hari dan kegiatan sederhana dalam bahasa Inggris.",
              "Mencocokkan gambar dengan kata sederhana berbahasa Inggris.",
              "Menyalin kata sederhana berbahasa Inggris tentang benda di sekitar.",
            ],
          },
          "mulok": {
            "1": [
              "Menggunakan ungkapan meminta izin, meminta tolong, dan berterima kasih dalam bahasa Sunda.",
              "Menceritakan kegiatan sehari-hari dengan kalimat sederhana berbahasa Sunda.",
              "Membaca teks pendek berbahasa Sunda tentang lingkungan sekolah.",
              "Menulis kalimat sederhana berbahasa Sunda dengan huruf kapital dan tanda titik.",
            ],
            "2": [
              "Menyimak dongeng berbahasa Sunda dan menceritakan kembali isinya secara sederhana.",
              "Menyebutkan nama hewan, tumbuhan, dan warna dalam bahasa Sunda.",
              "Melakukan percakapan pendek berbahasa Sunda dengan teman secara santun.",
              "Melantunkan pupujian atau kawih anak berbahasa Sunda dengan lafal yang tepat.",
            ],
          },
          "pai": {
            "1": [
              "Membaca huruf hijaiah bersambung dan menghafal surah pendek pilihan secara lancar.",
              "Menyampaikan isi sederhana hadis tentang kebersihan dan menerapkannya di sekolah.",
              "Menjelaskan makna beberapa asmaulhusna dan menyebutkan malaikat beserta tugasnya.",
              "Membiasakan sikap jujur, disiplin, dan memuji Allah Swt. dalam kegiatan sehari-hari.",
            ],
            "2": [
              "Mempraktikkan urutan bersuci dan tata cara salat fardu sesuai tuntunan dasar.",
              "Melafalkan zikir dan doa sesudah salat serta menjelaskan kegunaannya.",
              "Menceritakan sikap terpuji beberapa nabi dan rasul yang dapat diteladani.",
              "Menjelaskan iman kepada Allah Swt. dan malaikat melalui contoh perilaku baik.",
            ],
          },
          "pp": {
            "1": [
              "Menjelaskan hubungan simbol dengan sila-sila Pancasila melalui contoh sederhana.",
              "Memberi contoh penerapan nilai Pancasila dalam kegiatan keluarga.",
              "Menceritakan aturan di rumah dan manfaatnya bagi seluruh anggota keluarga.",
              "Menjelaskan arti sederhana semboyan Bhinneka Tunggal Ika.",
            ],
            "2": [
              "Mempraktikkan perilaku menaati kesepakatan keluarga dengan penuh tanggung jawab.",
              "Menghargai identitas teman yang berbeda bahasa, agama, atau kebiasaan.",
              "Mengidentifikasi ciri lingkungan tempat tinggal dan sekolah sebagai bagian Indonesia.",
              "Mempraktikkan kerja sama menjaga lingkungan dalam kelompok yang beragam.",
            ],
          },
          "bin": {
            "1": [
              "Menyebutkan informasi penting dari percakapan dan cerita yang didengar.",
              "Membaca teks pendek tentang keluarga dan kesehatan dengan lancar.",
              "Mengajukan dan menjawab pertanyaan secara santun sesuai isi pembicaraan.",
              "Menulis kalimat sederhana dengan penggunaan huruf kapital dan tanda titik yang tepat.",
            ],
            "2": [
              "Menjelaskan pesan dan urutan peristiwa dari cerita yang didengarkan.",
              "Mengidentifikasi informasi penting dalam teks atau tayangan sederhana.",
              "Menceritakan kembali isi bacaan menggunakan kata-kata sendiri.",
              "Menulis teks pendek tentang pengalaman dan lingkungan dengan kalimat yang saling berkaitan.",
            ],
          },
          "mtk": {
            "1": [
              "Membaca, menulis, dan menentukan nilai tempat bilangan cacah sampai 100.",
              "Membandingkan, mengurutkan, serta menyusun dan mengurai bilangan sampai 100.",
              "Menemukan pola gambar dan melanjutkannya sesuai aturan yang diamati.",
              "Mengidentifikasi ciri bangun datar dan bangun ruang dalam kehidupan sehari-hari.",
            ],
            "2": [
              "Menyelesaikan penjumlahan dan pengurangan sampai 20 dalam masalah kontekstual.",
              "Menunjukkan pecahan setengah dan seperempat melalui pembagian benda sama besar.",
              "Mengukur panjang dan berat benda menggunakan satuan tidak baku.",
              "Membuat serta membaca piktogram atau turus paling banyak empat kategori.",
            ],
          },
          "pjok": {
            "1": [
              "Mengombinasikan gerak berpindah tempat dan gerak di tempat dalam permainan sederhana.",
              "Mempraktikkan gerak menggunakan bola atau alat sederhana secara terarah.",
              "Mematuhi aturan permainan dan menunjukkan sikap menghargai teman.",
              "Menjelaskan manfaat aktivitas fisik bagi tubuh melalui pengalaman bergerak.",
            ],
            "2": [
              "Mempraktikkan rangkaian gerak senam lantai dasar dengan aman.",
              "Mengikuti pola gerak berirama sesuai ketukan atau musik.",
              "Mengidentifikasi contoh makanan bergizi dan kebiasaan hidup sehat.",
              "Menjelaskan cara menjaga keselamatan saat bermain dan berolahraga.",
            ],
          },
          "smusik": {
            "1": [
              "Mengenali pola irama dan perbedaan tinggi rendah nada pada lagu sederhana.",
              "Menirukan irama lagu menggunakan alat musik ritmis.",
              "Menyusun pola ketukan sederhana dengan variasi cepat dan lambat.",
              "Memberi tanggapan sederhana terhadap penampilan musik sendiri.",
            ],
            "2": [
              "Mengidentifikasi jenis alat musik dan sumber bunyinya.",
              "Mempraktikkan cara memainkan dan merawat alat musik sederhana.",
              "Menampilkan iringan ritmis untuk lagu anak atau lagu daerah.",
              "Menunjukkan sikap percaya diri dan gembira saat tampil bersama.",
            ],
          },
          "stari": {
            "1": [
              "Mengamati gerak tari sederhana dari lingkungan atau budaya setempat.",
              "Mempraktikkan variasi gerak tangan, kaki, dan kepala sesuai irama.",
              "Menyusun rangkaian gerak pendek dengan pola pengulangan.",
              "Menjelaskan gerak yang mudah dan sulit dilakukan.",
            ],
            "2": [
              "Mengidentifikasi penggunaan ruang dan tempo dalam tarian.",
              "Mempraktikkan gerak tari dengan koordinasi dan keseimbangan.",
              "Menampilkan tari sederhana secara berpasangan atau kelompok.",
              "Menghargai penampilan tari teman dan berpartisipasi aktif.",
            ],
          },
          "srupa": {
            "1": [
              "Mengidentifikasi unsur garis, warna, dan bentuk pada karya seni di sekitar.",
              "Mencoba beberapa teknik menggambar dan mewarnai.",
              "Membuat karya dua dimensi bertema rumah, keluarga, atau lingkungan.",
              "Menceritakan pilihan warna dan bentuk pada karya sendiri.",
            ],
            "2": [
              "Mengamati bentuk benda sebagai inspirasi membuat karya seni.",
              "Memilih alat dan bahan sesuai rencana karya sederhana.",
              "Membuat karya tiga dimensi sederhana menggunakan bahan yang tersedia.",
              "Menghargai karya sendiri dan teman melalui tanggapan positif.",
            ],
          },
          "steater": {
            "1": [
              "Mengidentifikasi karakter tokoh melalui ekspresi dan gerak.",
              "Mempraktikkan intonasi dan gerak saat memerankan tokoh.",
              "Membuat dialog singkat berdasarkan pengalaman sehari-hari.",
              "Menyebutkan bagian penampilan yang sudah baik dan perlu dilatih.",
            ],
            "2": [
              "Mengenali urutan awal, tengah, dan akhir cerita sederhana.",
              "Menggunakan benda sekitar sebagai properti bermain peran.",
              "Menampilkan adegan pendek bersama kelompok kecil.",
              "Menunjukkan sikap saling mendukung saat bermain teater.",
            ],
          },
        },
      }
    },
    "B": {
      fase: "B",
      kelas: {
        "3": {
          "mulok": {
            "1": [
              "Melakukan percakapan berbahasa Sunda sesuai tata krama kepada teman, guru, dan orang tua.",
              "Menemukan informasi penting dalam bacaan pendek berbahasa Sunda.",
              "Menulis karangan pendek berbahasa Sunda tentang pengalaman pribadi.",
              "Mengenal dan melantunkan pupuh sederhana dengan bimbingan guru.",
            ],
            "2": [
              "Menceritakan kembali dongeng berbahasa Sunda secara runtut.",
              "Membaca teks percakapan berbahasa Sunda dengan lafal dan intonasi yang tepat.",
              "Mengenal bentuk dasar aksara Sunda swara dan ngalagena.",
              "Menulis kalimat berbahasa Sunda dengan pilihan kata yang sesuai.",
            ],
          },
          "pai": {
            "1": [
              "Membaca dan menulis huruf hijaiah bersambung serta menghafal surah pendek pilihan.",
              "Menjelaskan sifat-sifat Allah Swt. dan meneladani makna beberapa asmaulhusna.",
              "Menerapkan sikap berbaik sangka kepada Allah Swt. dan berbakti kepada orang tua.",
              "Mempraktikkan azan dan ikamah sesuai urutan dan lafal yang benar.",
            ],
            "2": [
              "Menjelaskan pesan surah pendek dan hadis tentang kewajiban salat.",
              "Menjelaskan iman kepada kitab-kitab Allah Swt. beserta contoh pengamalannya.",
              "Mempraktikkan tata cara salat Jumat secara sederhana melalui simulasi.",
              "Menceritakan kehidupan Nabi Muhammad saw. sebelum menjadi rasul dan mengambil keteladanannya.",
            ],
          },
          "pp": {
            "1": [
              "Mengidentifikasi makna setiap sila Pancasila melalui contoh kehidupan sehari-hari.",
              "Menjelaskan aturan sekolah dan melaksanakannya secara konsisten.",
              "Mengidentifikasi keragaman budaya, bahasa, dan kebiasaan keluarga serta teman.",
              "Mengenali RT, RW, desa atau kelurahan sebagai bagian dari wilayah Indonesia.",
            ],
            "2": [
              "Menceritakan karakter terpuji tokoh perumus Pancasila dan meneladaninya.",
              "Membedakan hak dan kewajiban sebagai anggota keluarga serta warga sekolah.",
              "Menunjukkan sikap menghargai perbedaan suku, bahasa, dan agama di sekitar.",
              "Mempraktikkan kerja sama dalam kegiatan kelas yang melibatkan teman beragam latar belakang.",
            ],
          },
          "bin": {
            "1": [
              "Menentukan ide pokok informasi dari teks yang dibacakan atau didengarkan.",
              "Membaca kata baru dan menemukan informasi penting dalam teks sederhana.",
              "Menyampaikan pendapat dengan volume suara dan sikap yang sesuai.",
              "Menulis paragraf sederhana dengan kalimat beragam dan ejaan yang tepat.",
            ],
            "2": [
              "Menjelaskan tokoh, peristiwa, dan pesan dalam cerita yang didengarkan.",
              "Menemukan ide pokok dan ide pendukung dalam teks bacaan.",
              "Menceritakan kembali teks yang dibaca secara runtut dan santun.",
              "Menulis teks deskripsi atau narasi sederhana dengan kosakata yang sesuai.",
            ],
          },
          "bing": {
            "1": [
              "Merespons sapaan, perkenalan, dan instruksi kelas sederhana secara lisan.",
              "Menyebutkan nama, umur, dan benda kelas menggunakan ungkapan pendek.",
              "Memahami kosakata dasar pada gambar dan teks pendek tentang diri.",
              "Menulis kata dan frasa sederhana untuk memperkenalkan diri.",
            ],
            "2": [
              "Menanyakan dan menjawab informasi sederhana tentang warna, angka, dan benda.",
              "Memahami teks pendek bergambar tentang keluarga atau sekolah.",
              "Membuat kalimat sangat sederhana tentang benda atau anggota keluarga.",
              "Merespons percakapan sederhana tentang kegiatan sehari-hari dengan bantuan visual.",
            ],
          },
          "mtk": {
            "1": [
              "Membaca, menulis, dan menentukan nilai tempat bilangan cacah sampai 1.000.",
              "Menyelesaikan penjumlahan dan pengurangan bilangan cacah sampai 1.000.",
              "Menentukan bilangan yang belum diketahui dalam kalimat penjumlahan atau pengurangan sederhana.",
              "Mengukur panjang dan berat dengan satuan baku sentimeter, meter, gram, dan kilogram.",
            ],
            "2": [
              "Menyelesaikan perkalian dan pembagian bilangan cacah sampai 100 dengan model konkret.",
              "Membandingkan pecahan berpembilang satu menggunakan gambar atau benda konkret.",
              "Mengidentifikasi ciri segitiga, segiempat, dan segi banyak.",
              "Menyajikan serta membaca data sederhana melalui tabel dan diagram gambar.",
            ],
          },
          "ipas": {
            "1": [
              "Mengidentifikasi bentuk dan fungsi pancaindra melalui pengamatan sederhana.",
              "Mengamati tahapan siklus hidup hewan atau tumbuhan dan mencatat hasilnya.",
              "Mengelompokkan wujud benda serta menjelaskan perubahan wujud yang diamati.",
              "Mengidentifikasi sumber dan bentuk energi dalam kegiatan sehari-hari.",
            ],
            "2": [
              "Menguji pengaruh gaya terhadap gerak atau bentuk benda melalui percobaan.",
              "Menjelaskan peran dan tanggung jawab anggota keluarga serta warga sekolah.",
              "Mengidentifikasi bentang alam sekitar dan kaitannya dengan pekerjaan masyarakat.",
              "Menyampaikan hasil pengamatan secara lisan atau tulisan disertai data sederhana.",
            ],
          },
          "pjok": {
            "1": [
              "Mempraktikkan kombinasi gerak dasar dalam permainan bola sederhana.",
              "Mengembangkan keterampilan gerak lokomotor, nonlokomotor, dan manipulatif.",
              "Menerapkan strategi gerak sederhana untuk mencapai tujuan permainan.",
              "Berpartisipasi dalam aktivitas jasmani dan menjelaskan hal yang membuatnya menyenangkan.",
            ],
            "2": [
              "Mempraktikkan gerak berirama dan senam lantai sesuai kemampuan.",
              "Menunjukkan sportivitas dan kerja sama dalam aktivitas kelompok.",
              "Mengidentifikasi pola makan bergizi seimbang untuk mendukung aktivitas.",
              "Menjelaskan langkah dasar pertolongan pertama pada cedera ringan.",
            ],
          },
          "smusik": {
            "1": [
              "Mengidentifikasi pola irama dan nada pada lagu anak atau daerah.",
              "Menirukan pola irama menggunakan alat musik ritmis dan melodis.",
              "Membuat variasi bunyi sederhana menggunakan benda sekitar.",
              "Menilai kesesuaian tempo dan irama pada penampilan musik sendiri.",
            ],
            "2": [
              "Membedakan karakter bunyi beberapa alat musik.",
              "Mempraktikkan cara memainkan dan merawat alat musik.",
              "Menampilkan pola irama sederhana secara berkelompok.",
              "Menunjukkan minat dan kerja sama dalam kegiatan bermusik.",
            ],
          },
          "stari": {
            "1": [
              "Mengidentifikasi unsur gerak, ruang, dan waktu pada tari sederhana.",
              "Menirukan rangkaian gerak tari daerah dengan bimbingan.",
              "Mengembangkan variasi gerak berdasarkan kegiatan sehari-hari.",
              "Menjelaskan pengalaman dan kesulitan saat berlatih tari.",
            ],
            "2": [
              "Mengamati makna gerak pada tari tradisi sederhana.",
              "Menyesuaikan gerak dengan tempo dan pola lantai dasar.",
              "Menampilkan rangkaian gerak tari sederhana bersama kelompok.",
              "Menunjukkan rasa ingin tahu dan menghargai keragaman tari daerah.",
            ],
          },
          "srupa": {
            "1": [
              "Mengidentifikasi unsur garis, warna, tekstur, dan bentuk pada karya rupa.",
              "Mengeksplorasi alat dan teknik menggambar serta kolase.",
              "Membuat karya berdasarkan hasil pengamatan lingkungan sekitar.",
              "Menjelaskan kelebihan dan bagian yang dapat diperbaiki dari karya sendiri.",
            ],
            "2": [
              "Mengenali prinsip pengulangan dan keseimbangan dalam susunan bentuk.",
              "Menentukan bahan yang tepat untuk karya dua atau tiga dimensi.",
              "Menghasilkan karya seni rupa dengan susunan bentuk dan warna terencana.",
              "Menyampaikan pesan atau perasaan yang ingin ditunjukkan melalui karya.",
            ],
          },
          "steater": {
            "1": [
              "Mengenali teknik dasar akting melalui kegiatan meniru tokoh.",
              "Menggunakan ekspresi, suara, dan gerak sesuai karakter.",
              "Menyusun adegan singkat berdasarkan cerita yang dibaca.",
              "Menjelaskan pengalaman dan perasaan saat bermain peran.",
            ],
            "2": [
              "Mengamati tokoh dan konflik sederhana dalam cerita.",
              "Memilih properti sederhana yang sesuai dengan peran.",
              "Memainkan lakon pendek secara berkelompok.",
              "Menunjukkan keberanian dan kerja sama dalam penampilan teater.",
            ],
          },
        },
        "4": {
          "mulok": {
            "1": [
              "Menyimpulkan isi dongeng atau cerita berbahasa Sunda yang disimak.",
              "Menggunakan ragam bahasa Sunda hormat dan akrab sesuai lawan bicara.",
              "Membaca dan menulis kata sederhana menggunakan aksara Sunda.",
              "Melantunkan pupuh Kinanti dan menjelaskan isinya secara sederhana.",
            ],
            "2": [
              "Mengidentifikasi isi dan jenis sisindiran serta melantunkannya.",
              "Menemukan gagasan pokok dalam teks bacaan berbahasa Sunda.",
              "Menulis surat pribadi sederhana dalam bahasa Sunda dengan santun.",
              "Menceritakan permainan tradisional Sunda dan cara memainkannya.",
            ],
          },
          "pai": {
            "1": [
              "Membaca dan menulis huruf hijaiah bersambung serta menjelaskan isi surah pendek pilihan.",
              "Menjelaskan iman kepada rasul-rasul Allah Swt. dan meneladani sifat wajib rasul.",
              "Menerapkan akhlak santun terhadap orang tua, keluarga, dan guru dalam keseharian.",
              "Mempraktikkan tata cara salat sunah pilihan dan menjelaskan manfaatnya.",
            ],
            "2": [
              "Menghafal hadis tentang menjaga hubungan baik dengan sesama dan menerapkan pesannya.",
              "Menjelaskan makna asmaulhusna dan sifat-sifat Allah Swt. melalui contoh konkret.",
              "Menjelaskan tanda balig serta tanggung jawab ibadah yang menyertainya.",
              "Menceritakan perjuangan Nabi Muhammad saw. pada periode Makkah beserta nilai keteladanannya.",
            ],
          },
          "pp": {
            "1": [
              "Menjelaskan penerapan nilai sila-sila Pancasila dalam lingkungan sekolah dan masyarakat.",
              "Meneladani sikap para perumus Pancasila dan menggunakan bahasa Indonesia sebagai bahasa persatuan.",
              "Mengidentifikasi hak dan kewajiban di rumah serta sekolah dan menerapkannya.",
              "Membandingkan keberagaman suku, budaya, bahasa, dan agama di lingkungan sekitar.",
            ],
            "2": [
              "Menjelaskan manfaat aturan sekolah dan tanggung jawab mematuhinya.",
              "Menunjukkan sikap menghormati identitas budaya keluarga dan teman.",
              "Menunjukkan letak kecamatan dan wilayah tempat tinggal dalam kesatuan Indonesia.",
              "Mempraktikkan gotong royong untuk menjaga persatuan dalam keberagaman.",
            ],
          },
          "bin": {
            "1": [
              "Mengidentifikasi ide pokok dan informasi rinci dari teks lisan.",
              "Menjelaskan gagasan utama dan gagasan pendukung dari teks cetak atau digital.",
              "Menyampaikan pendapat dan menanggapi diskusi sesuai tata cara.",
              "Menulis teks deskripsi dan narasi menggunakan kalimat bervariasi.",
            ],
            "2": [
              "Menyimpulkan isi dan pesan cerita yang didengarkan.",
              "Menafsirkan informasi dan pesan dalam teks sastra maupun nonsastra.",
              "Mempresentasikan hasil membaca dengan intonasi, gestur, dan pilihan kata yang tepat.",
              "Menulis teks informasi atau prosedur sederhana dengan struktur dan ejaan yang sesuai.",
            ],
          },
          "bing": {
            "1": [
              "Memahami dan merespons percakapan pendek tentang kegiatan sehari-hari.",
              "Menemukan informasi sederhana dalam teks bergambar tentang rumah dan sekolah.",
              "Menulis kalimat pendek untuk mendeskripsikan benda atau orang.",
              "Menggunakan ungkapan sederhana untuk menyatakan kesukaan dan ketidaksukaan.",
            ],
            "2": [
              "Menanyakan dan menjawab waktu atau aktivitas harian secara sederhana.",
              "Memahami pesan dari teks pendek atau poster sederhana.",
              "Membuat teks pendek tentang rutinitas sehari-hari dengan contoh.",
              "Menyampaikan informasi sederhana tentang lokasi atau arah dengan bantuan gambar.",
            ],
          },
          "mtk": {
            "1": [
              "Membaca, menulis, membandingkan, dan mengurutkan bilangan cacah sampai 10.000.",
              "Menyelesaikan operasi hitung bilangan cacah sesuai batasan Fase B dalam masalah sehari-hari.",
              "Menentukan faktor, kelipatan, dan pecahan senilai melalui berbagai representasi.",
              "Mengembangkan pola bilangan membesar dan mengecil melalui penjumlahan atau pengurangan.",
            ],
            "2": [
              "Membandingkan pecahan serta mengubah pecahan sederhana ke desimal dan persen.",
              "Mengonversi satuan panjang dan berat serta mengestimasi luas atau volume sederhana.",
              "Menyusun dan mengurai bangun datar serta menjelaskan ciri-cirinya.",
              "Menginterpretasikan informasi pada tabel, piktogram, dan diagram batang.",
            ],
          },
          "ipas": {
            "1": [
              "Menjelaskan perubahan bentuk energi melalui percobaan sederhana.",
              "Menyimpulkan perubahan wujud zat berdasarkan hasil pengamatan.",
              "Menganalisis upaya pelestarian makhluk hidup dan sumber daya alam.",
              "Mengidentifikasi letak kabupaten/kota dan provinsi melalui peta.",
            ],
            "2": [
              "Menghubungkan bentang alam dengan mata pencaharian dan budaya masyarakat.",
              "Menceritakan sejarah masyarakat setempat berdasarkan sumber sederhana.",
              "Menjelaskan nilai uang, fungsi uang, dan cara mengelola uang secara bijak.",
              "Merencanakan penyelidikan sederhana dan mengomunikasikan hasilnya dengan tabel atau diagram.",
            ],
          },
          "pjok": {
            "1": [
              "Mempraktikkan variasi gerak dasar dalam permainan invasi, net, dan lapangan.",
              "Memperagakan gerak berirama, senam lantai, dan dasar bela diri secara aman.",
              "Menyesuaikan strategi gerak dalam permainan target sederhana.",
              "Menerapkan aturan dan sikap sportif dalam permainan beregu.",
            ],
            "2": [
              "Menjelaskan manfaat aktivitas jasmani rutin dan faktor yang memotivasi bergerak.",
              "Mengidentifikasi risiko kesehatan dari kebiasaan kurang bergerak.",
              "Memilih makanan bergizi seimbang sesuai kebutuhan aktivitas sehari-hari.",
              "Mempraktikkan penanganan cedera ringan sesuai arahan guru.",
            ],
          },
          "smusik": {
            "1": [
              "Mengidentifikasi nada, pola irama, dan melodi dalam lagu sederhana.",
              "Memainkan pola irama atau melodi sederhana dengan alat yang tersedia.",
              "Menyusun variasi bunyi untuk mengiringi lagu pilihan.",
              "Memberikan umpan balik penampilan musik menggunakan istilah dasar musik.",
            ],
            "2": [
              "Mengenali karakter alat musik daerah dan cara menghasilkan bunyinya.",
              "Mempraktikkan teknik dasar memainkan alat musik dengan tepat.",
              "Menampilkan kreasi musik sederhana bersama kelompok.",
              "Menunjukkan sikap menghargai karya musik dan penampilan teman.",
            ],
          },
          "stari": {
            "1": [
              "Mengidentifikasi unsur tenaga, ruang, dan waktu dalam tari daerah.",
              "Mempraktikkan gerak tari dengan perubahan tempo dan arah.",
              "Menyusun rangkaian gerak tari berdasarkan tema sederhana.",
              "Memberikan tanggapan santun terhadap penampilan tari sendiri dan teman.",
            ],
            "2": [
              "Mengamati properti dan pola lantai dalam pertunjukan tari.",
              "Menggunakan properti sederhana sesuai fungsi dan keselamatan.",
              "Menampilkan tari kelompok dengan gerak yang kompak.",
              "Menunjukkan sikap percaya diri dan menghargai budaya melalui tari.",
            ],
          },
          "srupa": {
            "1": [
              "Mengidentifikasi unsur rupa dan prinsip desain pada benda serta karya seni.",
              "Menguji berbagai bahan dan teknik untuk menghasilkan tekstur berbeda.",
              "Membuat karya dua dimensi berdasarkan pengalaman atau pengamatan.",
              "Memberi tanggapan santun terhadap karya diri dan teman.",
            ],
            "2": [
              "Menjelaskan hubungan warna, bentuk, dan komposisi dalam karya rupa.",
              "Merencanakan proses pembuatan karya sesuai alat dan bahan.",
              "Membuat karya tiga dimensi sederhana yang menampilkan gagasan pribadi.",
              "Menjelaskan harapan atau perasaan yang disampaikan melalui karya.",
            ],
          },
          "steater": {
            "1": [
              "Mengidentifikasi peran, karakter, dan alur dalam cerita sederhana.",
              "Mempraktikkan ekspresi, vokal, dan gerak untuk membangun tokoh.",
              "Menyusun dialog serta adegan pendek dari cerita yang dikenal.",
              "Menilai kesesuaian ekspresi dengan karakter yang dimainkan.",
            ],
            "2": [
              "Mengamati penggunaan properti dan ruang dalam pertunjukan sederhana.",
              "Menyiapkan properti yang aman dan sesuai peran.",
              "Menampilkan lakon sederhana dengan pembagian peran.",
              "Menghargai pendapat dan kontribusi teman selama latihan teater.",
            ],
          },
        },
      }
    },
    "C": {
      fase: "C",
      kelas: {
        "5": {
          "mulok": {
            "1": [
              "Menjelaskan tokoh, latar, dan pesan dalam cerita rakyat atau sasakala berbahasa Sunda.",
              "Menyampaikan pengalaman secara lisan dalam bahasa Sunda yang runtut dan santun.",
              "Menulis karangan deskripsi berbahasa Sunda tentang lingkungan sekitar.",
              "Membaca dan menulis kalimat sederhana menggunakan aksara Sunda.",
            ],
            "2": [
              "Melakukan wawancara sederhana menggunakan bahasa Sunda sesuai tata krama.",
              "Membaca sajak berbahasa Sunda dengan lafal, intonasi, dan ekspresi yang tepat.",
              "Menyimpulkan isi teks informasi berbahasa Sunda tentang budaya daerah.",
              "Menyusun sisindiran sederhana sesuai kaidahnya.",
            ],
          },
          "pai": {
            "1": [
              "Membaca dan menulis huruf hijaiah bersambung serta menjelaskan pesan surah pendek pilihan.",
              "Menjelaskan iman kepada hari akhir dan menunjukkan perilaku bertanggung jawab.",
              "Membiasakan berdoa dan bertawakal kepada Allah Swt. dalam berbagai kegiatan.",
              "Menjelaskan dan mempraktikkan ketentuan puasa wajib serta puasa sunah sesuai kemampuan.",
            ],
            "2": [
              "Menjelaskan pesan hadis tentang berbuat baik kepada orang tua, guru, dan teman.",
              "Menjelaskan makna beberapa asmaulhusna dan penerapannya dalam kehidupan.",
              "Membedakan makanan dan minuman halal serta haram berdasarkan contoh sehari-hari.",
              "Menceritakan peristiwa penting kehidupan Nabi Muhammad saw. pada periode Madinah.",
            ],
          },
          "pp": {
            "1": [
              "Menjelaskan urutan peristiwa penting sejarah kelahiran Pancasila.",
              "Menghubungkan nilai antarsila Pancasila sebagai satu kesatuan yang utuh.",
              "Mengidentifikasi norma, hak, dan kewajiban dalam kehidupan sebagai warga negara.",
              "Menyajikan contoh perilaku menjaga keberagaman budaya di lingkungan sekitar.",
            ],
            "2": [
              "Meneladani sikap para perumus Pancasila melalui kegiatan nyata di masyarakat.",
              "Mengenali isi pokok Pembukaan UUD Negara Republik Indonesia Tahun 1945.",
              "Menjelaskan kabupaten/kota dan provinsi tempat tinggal sebagai bagian dari NKRI.",
              "Menunjukkan perilaku gotong royong untuk memperkuat persatuan di sekolah.",
            ],
          },
          "bin": {
            "1": [
              "Menganalisis informasi penting dan hubungan antargagasan dalam teks yang didengar.",
              "Menganalisis isi, nilai, dan informasi dari teks sastra serta nonsastra.",
              "Mempresentasikan gagasan dari bacaan secara efektif dan santun.",
              "Menulis teks laporan hasil pengamatan dengan kalimat kompleks yang jelas.",
            ],
            "2": [
              "Menjelaskan pesan tersurat dan tersirat dari teks sastra yang didengarkan.",
              "Membandingkan informasi dari dua bacaan atau tayangan sederhana.",
              "Menyampaikan perasaan dan pendapat berdasarkan fakta dengan bahasa kreatif.",
              "Menulis teks narasi atau puisi sederhana menggunakan kosakata denotatif dan konotatif.",
            ],
          },
          "bing": {
            "1": [
              "Memahami informasi utama dari dialog pendek tentang kegiatan dan lingkungan.",
              "Mengidentifikasi gagasan utama dan rincian dalam teks pendek sehari-hari.",
              "Menulis deskripsi singkat tentang orang, tempat, atau benda.",
              "Menyampaikan informasi sederhana tentang jadwal dan kebiasaan harian.",
            ],
            "2": [
              "Memahami urutan peristiwa dalam teks pendek bergambar.",
              "Membuat teks pendek tentang pengalaman atau kegiatan sederhana.",
              "Merespons pertanyaan tentang teks lisan menggunakan kalimat pendek.",
              "Mempresentasikan deskripsi sederhana dengan dukungan gambar.",
            ],
          },
          "mtk": {
            "1": [
              "Membaca, menulis, dan membandingkan bilangan cacah sampai 1.000.000.",
              "Menyelesaikan operasi hitung bilangan cacah sampai 100.000 dalam soal kontekstual.",
              "Menentukan KPK dan FPB serta menggunakannya dalam pemecahan masalah.",
              "Membandingkan dan mengurutkan pecahan biasa, campuran, dan desimal sederhana.",
            ],
            "2": [
              "Menyelesaikan penjumlahan serta pengurangan pecahan dengan penyebut berbeda.",
              "Menentukan keliling dan luas segitiga, segiempat, dan segi banyak sederhana.",
              "Mengenali sifat kubus, balok, dan tampak depan, samping, serta atas bangun ruang.",
              "Menyajikan dan menganalisis data dalam tabel frekuensi atau diagram batang.",
            ],
          },
          "ipas": {
            "1": [
              "Menjelaskan sistem organ tubuh manusia dan cara menjaga kesehatannya.",
              "Menganalisis hubungan komponen biotik dan abiotik dalam ekosistem.",
              "Menjelaskan sifat bunyi dan cahaya melalui percobaan sederhana.",
              "Mengidentifikasi sumber energi dan merancang tindakan penghematan energi.",
            ],
            "2": [
              "Menjelaskan letak geografis Indonesia dengan membaca peta konvensional atau digital.",
              "Mengidentifikasi perjuangan pahlawan di lingkungan sekitar.",
              "Mengkaji keragaman budaya dan kearifan lokal serta cara melestarikannya.",
              "Menyajikan hasil penyelidikan sederhana menggunakan data, gambar, dan simpulan.",
            ],
          },
          "pjok": {
            "1": [
              "Mempraktikkan keterampilan gerak dalam berbagai jenis permainan dan olahraga.",
              "Menyesuaikan strategi gerak saat menghadapi situasi permainan yang berbeda.",
              "Menjelaskan efektivitas strategi sederhana dalam kerja tim.",
              "Menjelaskan pengaruh aktivitas jasmani teratur terhadap kesehatan.",
            ],
            "2": [
              "Mempraktikkan rangkaian senam dan gerak berirama secara terkoordinasi.",
              "Mengusulkan modifikasi aturan permainan agar semua teman dapat berpartisipasi.",
              "Menghubungkan kebiasaan hidup dengan risiko kesehatan serta pencegahannya.",
              "Menjelaskan informasi gizi sederhana pada kemasan makanan.",
            ],
          },
          "smusik": {
            "1": [
              "Mengidentifikasi unsur nada, irama, dan melodi pada karya musik.",
              "Memainkan pola ritmis atau melodis dengan teknik yang sesuai.",
              "Mengembangkan iringan sederhana untuk lagu daerah atau lagu anak.",
              "Menilai kekompakan dan ketepatan irama dalam penampilan kelompok.",
            ],
            "2": [
              "Menjelaskan karakter alat musik ritmis dan melodis.",
              "Melatih bagian musik secara mandiri maupun berkelompok.",
              "Menyajikan karya musik sederhana dengan variasi tempo atau dinamika.",
              "Menunjukkan apresiasi dan tanggung jawab dalam kegiatan bermusik.",
            ],
          },
          "stari": {
            "1": [
              "Mengamati ragam gerak tari tradisi dan unsur pendukungnya.",
              "Menjelaskan hubungan gerak, ruang, waktu, dan tenaga dalam tari.",
              "Merancang rangkaian gerak berdasarkan inspirasi tari daerah.",
              "Mengevaluasi ketepatan gerak dan kekompakan latihan tari.",
            ],
            "2": [
              "Mengidentifikasi fungsi musik dan properti dalam pertunjukan tari.",
              "Mengembangkan variasi pola lantai dan perpindahan posisi.",
              "Menampilkan karya tari kelompok dengan tema yang disepakati.",
              "Menunjukkan kepedulian terhadap pelestarian tari tradisi.",
            ],
          },
          "srupa": {
            "1": [
              "Menjelaskan unsur rupa dan prinsip desain pada karya seni di lingkungan.",
              "Memilih alat, bahan, serta teknik yang sesuai dengan gagasan karya.",
              "Membuat karya dua dimensi yang menunjukkan hasil pengamatan lingkungan.",
              "Mengevaluasi hasil karya berdasarkan gagasan, teknik, dan kerapian.",
            ],
            "2": [
              "Mengamati karya seni daerah dan menjelaskan ciri visualnya.",
              "Mengembangkan rancangan karya dengan pertimbangan fungsi dan estetika.",
              "Membuat karya tiga dimensi dari bahan lokal atau daur ulang.",
              "Menghasilkan karya yang menyampaikan pesan positif bagi lingkungan.",
            ],
          },
          "steater": {
            "1": [
              "Mengidentifikasi unsur tokoh, konflik, alur, dan latar dalam lakon.",
              "Melatih ekspresi, artikulasi, dan gerak sesuai karakter tokoh.",
              "Menyusun naskah dialog pendek bertema kehidupan sehari-hari.",
              "Mengevaluasi penampilan berdasarkan kejelasan dialog dan kerja sama.",
            ],
            "2": [
              "Mengamati bentuk pertunjukan teater tradisional atau modern sederhana.",
              "Merancang penggunaan properti dan tata ruang sederhana.",
              "Memainkan lakon pendek dengan pembagian peran yang jelas.",
              "Menunjukkan sikap percaya diri dan tanggung jawab dalam pementasan.",
            ],
          },
          "kka": {
            "1": [
              "Menguraikan masalah sehari-hari menjadi langkah-langkah penyelesaian yang teratur.",
              "Menyusun instruksi logis menggunakan kata atau simbol untuk kegiatan sederhana.",
              "Menjelaskan manfaat dan dampak teknologi digital dalam kehidupan sehari-hari.",
              "Mengidentifikasi data pribadi dan mempraktikkan cara menjaganya saat menggunakan internet.",
            ],
            "2": [
              "Membedakan mesin cerdas dan mesin noncerdas melalui contoh sekitar.",
              "Menjelaskan manfaat dan risiko sederhana penggunaan kecerdasan artifisial.",
              "Mengelompokkan benda berdasarkan ciri dan mengenali pola klasifikasi.",
              "Membuat konten digital sederhana berupa teks atau gambar secara bertanggung jawab.",
            ],
          },
        },
        "6": {
          "mulok": {
            "1": [
              "Menganalisis isi dan pesan cerita pendek berbahasa Sunda.",
              "Menyampaikan biantara singkat dalam bahasa Sunda dengan percaya diri.",
              "Menulis teks eksposisi sederhana berbahasa Sunda berdasarkan hasil pengamatan.",
              "Membaca teks pendek beraksara Sunda dengan lancar.",
            ],
            "2": [
              "Memerankan paguneman atau drama pendek berbahasa Sunda sesuai karakter tokoh.",
              "Menyusun ringkasan bacaan berbahasa Sunda menggunakan kalimat sendiri.",
              "Melantunkan pupuh pilihan dan menjelaskan nilai yang terkandung di dalamnya.",
              "Menulis kalimat menggunakan aksara Sunda dengan tanda vokalisasi yang tepat.",
            ],
          },
          "pai": {
            "1": [
              "Menjelaskan isi surah pendek dan hadis tentang berbuat baik kepada sesama.",
              "Menjelaskan iman kepada qada dan qadar serta menunjukkan sikap ikhtiar dan tawakal.",
              "Menerapkan akhlak baik kepada teman, tetangga, dan pemeluk agama lain.",
              "Menjelaskan ketentuan zakat, infak, dan sedekah serta menyajikan contoh penerapannya.",
            ],
            "2": [
              "Membaca dan menulis penggalan ayat atau hadis pilihan dengan benar sesuai kemampuan.",
              "Menunjukkan kepedulian terhadap hewan dan tumbuhan sebagai wujud akhlak terpuji.",
              "Menjelaskan pengertian wakaf dan membedakannya dari zakat, infak, dan sedekah.",
              "Menceritakan keteladanan khulafaurasyidin dan menghubungkannya dengan kehidupan sehari-hari.",
            ],
          },
          "pp": {
            "1": [
              "Menguraikan makna Pancasila sebagai dasar negara dan pandangan hidup bangsa.",
              "Menjelaskan keterkaitan kelima sila dan penerapannya dalam pengambilan keputusan.",
              "Mempraktikkan musyawarah untuk menyusun kesepakatan kelas yang adil.",
              "Mengidentifikasi cara menghormati dan melestarikan keberagaman budaya daerah.",
            ],
            "2": [
              "Menerapkan norma, hak, dan kewajiban sebagai anggota masyarakat secara bertanggung jawab.",
              "Menyajikan gagasan sederhana untuk menjaga tradisi dan budaya dalam keberagaman.",
              "Menghubungkan wilayah kabupaten/kota dan provinsi dengan kesatuan wilayah NKRI.",
              "Merancang kegiatan gotong royong sebagai wujud menjaga persatuan dan bela negara.",
            ],
          },
          "bin": {
            "1": [
              "Menganalisis informasi, alasan, dan simpulan dari paparan lisan.",
              "Menelaah informasi serta nilai dalam teks visual dan audiovisual.",
              "Menyampaikan gagasan dan tanggapan berdasarkan bukti secara runtut serta santun.",
              "Menulis teks eksplanasi atau laporan berdasarkan hasil pengamatan dan sumber tepercaya.",
            ],
            "2": [
              "Menganalisis isi cerita dan menghubungkan pesan dengan pengalaman sehari-hari.",
              "Menyimpulkan serta membandingkan informasi dari berbagai teks sederhana.",
              "Mempresentasikan karya sastra atau hasil diskusi dengan bahasa yang menarik.",
              "Menulis teks argumentasi sederhana dan karya kreatif menggunakan ejaan serta kosakata yang tepat.",
            ],
          },
          "bing": {
            "1": [
              "Menangkap alur informasi dari dialog sederhana tentang kehidupan sehari-hari.",
              "Menemukan gagasan utama dan informasi rinci dalam teks pendek.",
              "Menulis paragraf pendek tentang kegiatan, tempat, atau pengalaman.",
              "Menceritakan aktivitas sehari-hari menggunakan kalimat sederhana yang runtut.",
            ],
            "2": [
              "Membandingkan informasi dari dua teks pendek atau tayangan sederhana.",
              "Menulis pesan atau petunjuk singkat sesuai konteks.",
              "Menyampaikan pendapat sederhana tentang topik yang dikenal.",
              "Mempresentasikan informasi singkat dengan teks dan gambar pendukung.",
            ],
          },
          "mtk": {
            "1": [
              "Menyelesaikan masalah operasi hitung bilangan cacah dan penggunaan uang.",
              "Menyelesaikan perkalian serta pembagian pecahan dengan bilangan asli.",
              "Menentukan nilai yang belum diketahui dan mengembangkan pola perkalian atau pembagian.",
              "Menghitung keliling dan luas gabungan bangun datar serta durasi waktu.",
            ],
            "2": [
              "Menyelesaikan masalah rasio satuan dan proporsi dalam kehidupan sehari-hari.",
              "Mengukur besar sudut dan menyelesaikan masalah sudut sederhana.",
              "Mengonstruksi bangun ruang dan menentukan posisi pada peta berpetak.",
              "Menganalisis data serta membandingkan kemungkinan kejadian dalam percobaan acak.",
            ],
          },
          "ipas": {
            "1": [
              "Menganalisis interaksi antarmakhluk hidup dan dampak perubahan lingkungan pada ekosistem.",
              "Menjelaskan tata surya serta hubungan rotasi dan revolusi bumi dengan gejala alam.",
              "Menjelaskan pemanfaatan energi alternatif sebagai upaya menjaga lingkungan.",
              "Menjelaskan cara menjaga kesehatan organ tubuh berdasarkan pengetahuan ilmiah.",
            ],
            "2": [
              "Menganalisis karakteristik geografis Indonesia dan pengaruhnya terhadap kehidupan masyarakat.",
              "Menelaah keteladanan pahlawan serta nilai persatuan dalam sejarah setempat.",
              "Menjelaskan kegiatan ekonomi masyarakat dan contoh penerapannya di lingkungan sekitar.",
              "Menyusun laporan penyelidikan dengan pertanyaan, prediksi, data, simpulan, dan refleksi.",
            ],
          },
          "pjok": {
            "1": [
              "Menerapkan variasi keterampilan gerak dalam permainan dengan situasi yang berubah.",
              "Menguji strategi gerak dan menjelaskan pilihan strategi yang efektif.",
              "Menjalankan peran dalam tim dengan sportivitas dan kepemimpinan.",
              "Mengidentifikasi anjuran aktivitas jasmani dan cara mengurangi kebiasaan duduk terlalu lama.",
            ],
            "2": [
              "Menampilkan rangkaian gerak kebugaran, senam, atau aktivitas ritmis dengan aman.",
              "Merancang modifikasi permainan yang inklusif dan adil.",
              "Menghubungkan kandungan gizi makanan dengan kebutuhan aktivitas jasmani.",
              "Mempraktikkan prinsip pertolongan pertama pada cedera sesuai tingkat kemampuan.",
            ],
          },
          "smusik": {
            "1": [
              "Menganalisis penerapan unsur nada, irama, dan melodi pada karya musik sederhana.",
              "Mempraktikkan teknik bermain alat musik untuk mendukung ansambel sederhana.",
              "Menyusun pola irama dan melodi pendek secara kreatif.",
              "Mengevaluasi proses latihan serta hasil penampilan musik.",
            ],
            "2": [
              "Membandingkan karakter karya musik daerah dan karya musik lain yang dikenal.",
              "Menyesuaikan tempo, dinamika, dan kekompakan saat bermain musik.",
              "Menampilkan kreasi musik kelompok berdasarkan gagasan bersama.",
              "Menjelaskan manfaat bermusik bagi ekspresi diri dan kerja sama.",
            ],
          },
          "stari": {
            "1": [
              "Menjelaskan ciri gerak dan unsur pendukung berbagai tari tradisi.",
              "Mengolah unsur ruang, waktu, dan tenaga untuk memperkuat ekspresi tari.",
              "Menyusun rancangan karya tari sederhana berdasarkan budaya setempat.",
              "Menilai proses penciptaan dan penampilan tari menggunakan kriteria sederhana.",
            ],
            "2": [
              "Membandingkan penggunaan pola lantai dan properti pada tari yang diamati.",
              "Menyesuaikan gerak, iringan, dan formasi dalam latihan kelompok.",
              "Menampilkan tari kreasi dengan tema, urutan gerak, dan ekspresi yang jelas.",
              "Menyampaikan nilai positif tari bagi identitas budaya dan kerja sama.",
            ],
          },
          "srupa": {
            "1": [
              "Menganalisis unsur rupa dan prinsip desain pada karya dua dan tiga dimensi.",
              "Merancang karya dengan mempertimbangkan alat, bahan, fungsi, dan keselamatan.",
              "Menghasilkan karya rupa yang mengekspresikan pengalaman dan gagasan pribadi.",
              "Menilai proses dan hasil berkarya serta menyusun rencana perbaikan.",
            ],
            "2": [
              "Mengapresiasi karya seni lokal berdasarkan unsur dan pesan visualnya.",
              "Mengembangkan teknik yang telah dikuasai untuk menyelesaikan karya.",
              "Membuat karya seni yang merespons isu sederhana di lingkungan sekitar.",
              "Mempresentasikan pesan karya dan manfaatnya bagi orang lain.",
            ],
          },
          "steater": {
            "1": [
              "Menjelaskan hubungan tokoh, konflik, alur, dan pesan dalam cerita drama.",
              "Mengembangkan karakter melalui olah suara, gerak, dan ekspresi.",
              "Menulis serta mengembangkan naskah drama singkat bertema lingkungan atau persahabatan.",
              "Menilai kekuatan dan kelemahan pementasan berdasarkan kriteria sederhana.",
            ],
            "2": [
              "Membandingkan cara penyajian beberapa pertunjukan teater yang diamati.",
              "Mengelola latihan, properti, dan ruang pertunjukan secara bertanggung jawab.",
              "Menampilkan pementasan drama sederhana dengan kerja sama kelompok.",
              "Menjelaskan pesan positif yang disampaikan melalui pertunjukan teater.",
            ],
          },
          "kka": {
            "1": [
              "Menyusun dan menguji urutan instruksi untuk menyelesaikan masalah sederhana.",
              "Memperbaiki langkah instruksi yang kurang logis atau tidak menghasilkan tujuan.",
              "Menggunakan internet secara aman serta menghargai privasi dan hak orang lain.",
              "Membuat dan membagikan konten digital sederhana dengan memperhatikan etika.",
            ],
            "2": [
              "Menjelaskan perbedaan cara manusia dan komputer mengenali informasi.",
              "Menunjukkan sikap empati dan tanggung jawab saat memanfaatkan teknologi KA.",
              "Menyimulasikan cara sistem KA mengenali pola dari contoh data atau benda konkret.",
              "Menjelaskan bahwa hasil prediksi sistem KA dapat berubah sesuai masukan yang diberikan.",
            ],
          },
        },
      }
    },
  }
};
