import { ChapterData } from '../types/biology';

export const bab1Data: ChapterData = {
  id: 'bab1',
  number: '01',
  title: 'Pertumbuhan dan Perkembangan',
  subtitle: 'Faktor Eksternal, Metode Ilmiah Percobaan & Analisis Kurva Sigmoid',
  tagline: 'Memahami faktor pendorong tumbuh tumbuhan, merancang eksperimen valid, dan membaca grafik etiolasi.',
  kisiKisiItems: [
    'Faktor luar yang memengaruhi pertumbuhan',
    'Merancang percobaan (rumusan masalah, hipotesis, variabel penelitian, kesimpulan)',
    'Grafik pertumbuhan (Kurva Sigmoid & interpretasi data percobaan)',
  ],
  overview:
    'Pertumbuhan adalah pertambahan ukuran (tinggi, volume, massa, jumlah sel) yang bersifat kuantitatif (dapat diukur) dan irreversibel (tidak dapat kembali ke ukuran semula). Perkembangan adalah proses menuju kedewasaan/spesialisasi fungsi organ yang bersifat kualitatif (misal munculnya bunga). Bab ini fokus pada 3 pilar kisi-kisi ASAS: faktor eksternal, rancangan percobaan ilmiah, serta analisis grafik pertumbuhan.',
  sections: [
    {
      id: 'bab1-faktor-luar',
      title: '1.1 Faktor Luar (Eksternal) yang Memengaruhi Pertumbuhan',
      kisiKisiRef: 'Faktor luar yang memengaruhi pertumbuhan',
      summary:
        'Pertumbuhan tumbuhan dipengaruhi faktor internal (gen dan fitohormon seperti auksin, giberelin, sitokinin) serta faktor eksternal dari lingkungan. Berikut bedah lengkap tiap komponen faktor eksternal dan perannya.',
      components: [
        {
          name: 'Nutrisi — Makronutrien',
          role: 'Unsur hara yang dibutuhkan dalam jumlah besar sebagai bahan baku penyusun tubuh dan sumber energi.',
          locationOrCategory: 'Faktor Eksternal (Kimiawi)',
          detail:
            'Terdiri atas 9 unsur utama: Karbon (C), Hidrogen (H), Oksigen (O), Nitrogen (N), Fosfor (P), Kalium (K), Kalsium (Ca), Magnesium (Mg), dan Sulfur (S). Kekurangan unsur hara menyebabkan defisiensi (misalnya klorosis/daun menguning akibat kurang N atau Mg penyusun klorofil).',
          example: 'Jembatan keledai: "C H O N P K Ca Mg S" — Nitrogen (N) penting untuk daun & protein, Magnesium (Mg) inti klorofil.',
        },
        {
          name: 'Nutrisi — Mikronutrien',
          role: 'Unsur hara yang dibutuhkan dalam jumlah sangat sedikit, umumnya berperan sebagai kofaktor enzim.',
          locationOrCategory: 'Faktor Eksternal (Kimiawi)',
          detail:
            'Terdiri atas Besi (Fe), Mangan (Mn), Seng (Zn), Tembaga (Cu), Boron (B), Molibdenum (Mo), dan Klor (Cl). Meski sedikit, kekurangannya tetap menghambat metabolisme.',
          example: 'Fe membantu pembentukan klorofil dan sitokrom; Zn berperan dalam sintesis auksin.',
        },
        {
          name: 'Cahaya & Fenomena Etiolasi',
          role: 'Sumber energi fotosintesis sekaligus pengatur kerja hormon auksin pada ujung batang.',
          locationOrCategory: 'Faktor Eksternal (Fisika)',
          detail:
            'Cahaya merusak/menghambat aktivitas hormon auksin. Akibatnya, di tempat gelap auksin bekerja sangat aktif sehingga batang memanjang sangat cepat tetapi lemah, tipis, dan daun pucat/kuning karena klorofil tidak terbentuk optimal — kondisi ini disebut ETIOLASI.',
          example: 'Kecambah kacang hijau di lemari gelap tumbuh 2x lebih tinggi dibanding di luar ruangan, tetapi batangnya pucat dan mudah rebah.',
        },
        {
          name: 'Air dan Kelembapan',
          role: 'Pemicu perkecambahan (imbibisi), pelarut unsur hara, bahan baku fotosintesis, dan penjaga turgor sel.',
          locationOrCategory: 'Faktor Eksternal (Fisika-Kimia)',
          detail:
            'Saat perkecambahan, air masuk ke biji secara imbibisi lalu mengaktifkan hormon giberelin dan enzim amilase untuk memecah cadangan makanan (amilum -> glukosa). Kelembapan udara tinggi menurunkan laju transpirasi sehingga sel tetap turgid dan mudah memanjang.',
          example: 'Biji kering tidak berkecambah karena metabolisme dorman sampai terjadi imbibisi air.',
        },
        {
          name: 'Suhu (Temperatur)',
          role: 'Mengendalikan kecepatan kerja enzim metabolisme pada sel tumbuhan.',
          locationOrCategory: 'Faktor Eksternal (Fisika)',
          detail:
            'Setiap tumbuhan memiliki 3 titik kardinal: suhu minimum (batas terendah bisa tumbuh), suhu optimum (pertumbuhan paling cepat), dan suhu maksimum (batas tertinggi sebelum enzim terdenaturasi dan tanaman mati).',
          example: 'Sebagian besar tanaman tropis tumbuh optimal pada suhu 25°C–35°C.',
        },
        {
          name: 'Oksigen dan pH Tanah',
          role: 'Oksigen untuk respirasi aerob menghasilkan ATP; pH tanah mengatur ketersediaan serapan hara akar.',
          locationOrCategory: 'Faktor Eksternal (Kimiawi)',
          detail:
            'Tanah yang gembur kaya oksigen (aerasi baik) memudahkan akar berespirasi untuk transpor aktif unsur hara. pH tanah terlalu asam (<5) atau terlalu basa (>8) membuat unsur hara terikat secara kimia sehingga sulit diserap akar.',
          example: 'Tanah rawa tergenang membuat akar kekurangan O2; tanah terlalu asam diatasi dengan pengapuran (dolomit).',
        },
      ],
      memorizeNotes: [
        {
          id: 'mem-bab1-nutrisi',
          chapterId: 'bab1',
          topic: 'Faktor Eksternal',
          title: 'Makronutrien vs Mikronutrien',
          priority: 'sangat-sering',
          content:
            'Makronutrien (9 unsur): C, H, O, N, P, K, Ca, Mg, S. Mikronutrien (7 unsur): Fe, Mn, Zn, Cu, B, Mo, Cl.',
          mnemonic: 'Makro: "C-H-O-N-P-K Ca-Mg-S" (CHONPK CaMaS). Mikro: "Fe-Mn-Zn-Cu-B-Mo-Cl" (FeMan ZinCu BoMoCl).',
          examTip: 'Jika soal menanyakan unsur pembentuk inti klorofil, jawab Mg (makro); jika kofaktor penyusun enzim dalam jumlah kecil, pilih Fe/Zn/Mn (mikro).',
        },
        {
          id: 'mem-bab1-etiolasi',
          chapterId: 'bab1',
          topic: 'Cahaya & Auksin',
          title: 'Konsep Etiolasi (Sering Jadi Jebakan!)',
          priority: 'jebakan-soal',
          content:
            'Cahaya MENGHAMBAT hormon auksin. Tumbuhan di tempat GELAP mengalami ETIOLASI: batang cepat tinggi/panjang, tetapi pucat (kuning), kurus, dan lemah. Di tempat TERANG: batang lebih pendek tetapi kokoh dan daun hijau segar.',
          mnemonic: 'GELAP = Auksin Ganas -> Panjang tapi Pucat (Etiolasi).',
          examTip: 'Hati-hati! "Tumbuh lebih tinggi" belum tentu "lebih sehat". Pada grafik perbandingan terang vs gelap, garis yang lebih tinggi adalah tempat gelap.',
        },
      ],
    },
    {
      id: 'bab1-percobaan',
      title: '1.2 Merancang Percobaan Ilmiah',
      kisiKisiRef: 'Merancang percobaan (rumusan masalah, hipotesis, variabel penelitian, kesimpulan)',
      summary:
        'Soal ASAS sering menyajikan skenario eksperimen perkecambahan/pertumbuhan lalu meminta kamu menentukan rumusan masalah, hipotesis, ketiga jenis variabel, atau kesimpulan yang paling tepat.',
      components: [
        {
          name: 'Rumusan Masalah',
          role: 'Kalimat tanya operasional yang menghubungkan variabel bebas dengan variabel terikat.',
          locationOrCategory: 'Tahap 1 — Perencanaan',
          detail:
            'Harus berupa kalimat tanya (diawali "Bagaimana pengaruh..." atau "Apakah ada pengaruh..."), spesifik, dan dapat diuji melalui percobaan nyata.',
          example: '"Bagaimana pengaruh intensitas cahaya terhadap kecepatan pertumbuhan tinggi batang kacang hijau?"',
        },
        {
          name: 'Hipotesis (H0 dan H1)',
          role: 'Dugaan/jawaban sementara yang akan dibuktikan kebenarannya lewat data eksperimen.',
          locationOrCategory: 'Tahap 2 — Prediksi',
          detail:
            'Terdiri dari Hipotesis Nol ($H_0$): menyatakan TIDAK ADA pengaruh variabel bebas terhadap variabel terikat; dan Hipotesis Kerja/Alternatif ($H_1$): menyatakan ADA pengaruh variabel bebas terhadap variabel terikat.',
          example: '$H_0$: Intensitas cahaya tidak memengaruhi tinggi batang kacang hijau. $H_1$: Intensitas cahaya memengaruhi tinggi batang kacang hijau.',
        },
        {
          name: 'Variabel Bebas (Manipulasi)',
          role: 'Faktor penyebab yang SENGAJA diubah atau dibuat berbeda antar kelompok perlakuan oleh peneliti.',
          locationOrCategory: 'Variabel Penelitian',
          detail:
            'Cara cepat mendeteksi di soal: cari kata "berbeda-beda", "variasi", atau kolom/perlakuan yang sengaja dibedakan (misal: tempat gelap vs terang, pupuk 0g, 5g, 10g, 15g).',
          example: 'Intensitas cahaya (gelap, remang, terang) atau konsentrasi pupuk urea.',
        },
        {
          name: 'Variabel Terikat (Respon)',
          role: 'Hasil/akibat yang DIUKUR atau diamati karena adanya perubahan variabel bebas.',
          locationOrCategory: 'Variabel Penelitian',
          detail:
            'Cara cepat mendeteksi di soal: lihat angka hasil pengukuran pada tabel atau sumbu vertikal (sumbu Y) pada grafik.',
          example: 'Pertambahan tinggi batang (cm), jumlah daun, berat basah/kering tanaman.',
        },
        {
          name: 'Variabel Kontrol',
          role: 'Semua faktor luar lain yang dibuat SAMA persis pada seluruh kelompok percobaan.',
          locationOrCategory: 'Variabel Penelitian',
          detail:
            'Fungsinya menjaga validitas percobaan agar hasil yang muncul murni disebabkan oleh variabel bebas, bukan faktor pengganggu lain.',
          example: 'Jenis & ukuran biji, jenis media tanam (kapas/tanah), volume air penyiraman, suhu ruang, ukuran pot.',
        },
        {
          name: 'Kesimpulan',
          role: 'Pernyataan ringkas yang menjawab rumusan masalah secara objektif berdasarkan data percobaan.',
          locationOrCategory: 'Tahap Akhir — Evaluasi',
          detail:
            'Kesimpulan harus merujuk langsung pada tren data (menerima atau menolak hipotesis), tidak boleh mengarang informasi di luar data yang diuji.',
          example: '"Intensitas cahaya menghambat pertambahan tinggi batang; tanaman di tempat gelap tumbuh lebih tinggi (etiolasi) dibanding tempat terang."',
        },
      ],
      memorizeNotes: [
        {
          id: 'mem-bab1-variabel',
          chapterId: 'bab1',
          topic: 'Merancang Percobaan',
          title: 'Trik Kilat Membedakan 3 Variabel Penelitian',
          priority: 'sangat-sering',
          content:
            'Variabel BEBAS = yang DIBEDAKAN (penyebab, sumbu X). Variabel TERIKAT = yang DIUKUR (akibat/hasil, sumbu Y). Variabel KONTROL = yang DISAMAKAN (penjaga keadilan percobaan).',
          mnemonic: 'Be-Di (Bebas Dibedakan) | Te-Di (Terikat Diukur) | Kon-Sa (Kontrol Disamakan).',
          examTip: 'Dalam judul "Pengaruh X terhadap Y pada Z": X = Variabel Bebas, Y = Variabel Terikat, Z yang seragam = Variabel Kontrol!',
        },
      ],
      examples: [
        {
          id: 'ex-bab1-percobaan',
          title: 'Menentukan Variabel & Rumusan Masalah dari Rancangan Percobaan',
          difficulty: 'Sedang',
          question:
            'Seorang siswa menanam 3 pot berisi masing-masing 5 biji kacang hijau varietas sama pada media kapas basah dengan volume air 10 mL/hari. Pot A diletakkan di ruang gelap, Pot B di tempat teduh, dan Pot C di bawah cahaya matahari langsung. Setelah 7 hari, siswa mengukur rata-rata tinggi batang tiap pot. Tentukan variabel bebas, variabel terikat, variabel kontrol, dan rumusan masalahnya!',
          steps: [
            {
              label: 'Identifikasi hal yang sengaja dibedakan (Variabel Bebas)',
              detail: 'Pot A (gelap), Pot B (teduh), Pot C (terang langsung). Artinya yang dimanipulasi adalah intensitas cahaya.',
            },
            {
              label: 'Identifikasi hal yang diukur sebagai hasil (Variabel Terikat)',
              detail: 'Siswa mengukur rata-rata tinggi batang (cm) setelah 7 hari.',
            },
            {
              label: 'Identifikasi hal yang dibuat sama di semua pot (Variabel Kontrol)',
              detail: 'Varietas dan jumlah biji (5 biji kacang hijau), jenis media tanam (kapas), volume air (10 mL/hari), dan lama pengamatan (7 hari).',
            },
            {
              label: 'Susun Rumusan Masalah (Kalimat Tanya: Bebas -> Terikat)',
              detail: '"Bagaimana pengaruh intensitas cahaya terhadap pertumbuhan tinggi batang kecambah kacang hijau?"',
            },
          ],
          finalAnswer:
            'Bebas: intensitas cahaya | Terikat: tinggi batang kacang hijau | Kontrol: varietas biji, media kapas, volume air, lama pengamatan.',
          keyTakeaway: 'Rumusan masalah WAJIB berbentuk kalimat tanya dan menyebut sekaligus variabel bebas serta variabel terikat.',
        },
      ],
    },
    {
      id: 'bab1-grafik',
      title: '1.3 Grafik Pertumbuhan (Kurva Sigmoid & Kurva Percobaan)',
      kisiKisiRef: 'Grafik pertumbuhan',
      summary:
        'Pertumbuhan normal makhluk hidup membentuk pola kurva huruf S (Kurva Sigmoid) yang terbagi menjadi empat fase utama. Kamu juga harus mampu membaca perbandingan dua kurva pada percobaan faktor eksternal.',
      diagramId: 'sigmoid-growth',
      table: {
        title: 'Empat Fase Kurva Sigmoid Pertumbuhan',
        headers: ['Fase', 'Bentuk Kurva', 'Aktivitas Sel & Fisiologi', 'Ciri Utama'],
        rows: [
          ['1. Fase Lag (Lambat)', 'Landai di bagian bawah', 'Sel baru beradaptasi, imbibisi, pembelahan sel masih sangat lambat', 'Pertambahan tinggi/massa masih kecil'],
          ['2. Fase Log / Eksponensial (Cepat)', 'Menanjak curam/tajam', 'Pembelahan mitosis & pemanjangan sel berlangsung sangat cepat (optimal)', 'Laju pertumbuhan paling tinggi'],
          ['3. Fase Stasioner (Tetap)', 'Mendatar di puncak', 'Laju pertumbuhan melambat hingga nol; sel baru seimbang dengan sel mati', 'Tumbuhan mencapai ukuran dewasa/matang'],
          ['4. Fase Senesens (Penuaan)', 'Menurun di ujung', 'Penurunan aktivitas fisiologis, cadangan nutrisi habis, organ gugur', 'Menuju kematian organisme'],
        ],
        footnote: 'Sumbu X grafik selalu berupa Waktu (hari/minggu), sedangkan Sumbu Y adalah ukuran pertumbuhan (tinggi/berat kering).',
      },
      memorizeNotes: [
        {
          id: 'mem-bab1-sigmoid',
          chapterId: 'bab1',
          topic: 'Grafik Pertumbuhan',
          title: 'Urutan 4 Fase Kurva Sigmoid',
          priority: 'sangat-sering',
          content:
            '1. Lag (lambat/adaptasi) -> 2. Log/Eksponensial (cepat/menanjak tajam) -> 3. Stasioner (mendatar/dewasa) -> 4. Senesens (penuaan/menurun).',
          mnemonic: 'LA-LO-STA-SE (Lag - Log - Stasioner - Senesens).',
          examTip: 'Jika soal menunjuk bagian kurva yang paling curam menanjak, itu selalu Fase Log (Eksponensial)!',
        },
      ],
      examples: [
        {
          id: 'ex-bab1-grafik',
          title: 'Membaca Grafik Pertumbuhan Tempat Gelap vs Terang',
          difficulty: 'HOTS / ASAS',
          question:
            'Pada grafik pertumbuhan kecambah selama 10 hari, Kurva X mencapai tinggi 18 cm pada hari ke-10 (naik sangat curam), sedangkan Kurva Y hanya mencapai 9 cm namun memiliki batang lebih tebal dan daun hijau tua. Analisis perlakuan apa yang diberikan pada Kurva X dan Y beserta alasannya!',
          steps: [
            {
              label: 'Bandingkan laju pertambahan tinggi (Sumbu Y)',
              detail: 'Kurva X tumbuh 2 kali lebih tinggi (18 cm vs 9 cm) dan kurvanya lebih curam.',
            },
            {
              label: 'Kaitkan dengan hormon auksin & cahaya',
              detail: 'Cahaya menghambat/menguraikan auksin. Karena Kurva X tumbuh jauh lebih cepat memanjang, berarti hormon auksinnya bekerja maksimal tanpa hambatan cahaya (tempat gelap -> etiolasi).',
            },
            {
              label: 'Verifikasi dengan kualitas organ (batang & daun)',
              detail: 'Kurva Y berbatang kokoh dan berdaun hijau tua, bukti bahwa fotosintesis & pembentukan klorofil berlangsung baik berkat cahaya (tempat terang).',
            },
          ],
          finalAnswer:
            'Kurva X = tempat gelap (mengalami etiolasi karena auksin tidak terurai cahaya); Kurva Y = tempat terang (pertumbuhan lebih lambat karena auksin terhambat cahaya, tetapi kualitas tanaman lebih baik).',
          keyTakeaway: 'Kurva lebih tinggi pada uji cahaya = tempat gelap (etiolasi), bukan tempat yang paling subur.',
        },
      ],
    },
  ],
};
