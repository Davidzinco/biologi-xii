import { QuizQuestion } from '../types/biology';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // BAB 1 — Pertumbuhan dan Perkembangan (5 soal)
  {
    id: 'q-b1-1',
    chapterId: 'bab1',
    kisiKisiTopic: 'Faktor luar (Nutrisi)',
    difficulty: 'Dasar',
    question:
      'Berikut ini kelompok unsur hara yang seluruhnya termasuk MAKRONUTRIEN bagi tumbuhan adalah...',
    options: [
      'C, H, O, Fe, Zn',
      'N, P, K, Ca, Mg',
      'Fe, Mn, Zn, Cu, B',
      'N, P, K, Mo, Cl',
      'Ca, Mg, S, Cu, B',
    ],
    correctIndex: 1,
    explanation:
      'Makronutrien terdiri atas 9 unsur: C, H, O, N, P, K, Ca, Mg, dan S. Sementara Fe, Mn, Zn, Cu, B, Mo, dan Cl merupakan mikronutrien.',
    memorizeTip: 'Hafalkan CHONPK CaMgS untuk makronutrien.',
  },
  {
    id: 'q-b1-2',
    chapterId: 'bab1',
    kisiKisiTopic: 'Faktor luar (Cahaya & Etiolasi)',
    difficulty: 'Sedang',
    question:
      'Kecambah kacang hijau yang diletakkan di ruang gelap memiliki batang yang tumbuh jauh lebih panjang namun kurus, lemah, dan daunnya berwarna pucat kekuningan. Fenomena ini terjadi karena...',
    options: [
      'Cahaya merangsang kerja auksin sehingga di tempat gelap auksin rusak',
      'Di tempat gelap hormon auksin bekerja aktif tanpa hambatan cahaya sehingga terjadi etiolasi',
      'Di tempat gelap laju fotosintesis meningkat drastis untuk pemanjangan batang',
      'Imbibisi air hanya dapat berlangsung pada kondisi tanpa cahaya',
      'Suhu ruang gelap menonaktifkan seluruh enzim perusak klorofil',
    ],
    correctIndex: 1,
    explanation:
      'Cahaya menghambat/menguraikan aktivitas hormon auksin. Tanpa cahaya (gelap), auksin sangat aktif memacu pemanjangan sel batang secara cepat tetapi rapuh dan klorofil gagal berkembang optimal (etiolasi).',
    memorizeTip: 'Gelap -> Auksin aktif -> Etiolasi (panjang, pucat, lemah).',
  },
  {
    id: 'q-b1-3',
    chapterId: 'bab1',
    kisiKisiTopic: 'Merancang percobaan (Variabel)',
    difficulty: 'Sedang',
    question:
      'Dina melakukan percobaan dengan judul "Pengaruh Konsentrasi Pupuk Organik Cair (0%, 5%, 10%, 15%) terhadap Jumlah Daun Tanaman Cabai". Dalam percobaan tersebut, variabel bebas dan variabel kontrolnya secara berturut-turut adalah...',
    options: [
      'Jumlah daun cabai; konsentrasi pupuk organik cair',
      'Konsentrasi pupuk organik cair; jumlah daun cabai',
      'Konsentrasi pupuk organik cair; jenis tanah, volume air, dan intensitas cahaya',
      'Jenis tanaman cabai; konsentrasi pupuk organik cair',
      'Intensitas cahaya; jumlah daun cabai',
    ],
    correctIndex: 2,
    explanation:
      'Variabel bebas (manipulasi) adalah faktor yang sengaja dibedakan (konsentrasi pupuk 0%, 5%, 10%, 15%). Variabel terikat (respon) adalah jumlah daun. Variabel kontrol adalah faktor yang dibuat sama di semua pot (jenis tanah, volume air, cahaya, jenis bibit).',
    memorizeTip: 'Be-Di (Bebas Dibedakan), Te-Di (Terikat Diukur), Kon-Sa (Kontrol Disamakan).',
  },
  {
    id: 'q-b1-4',
    chapterId: 'bab1',
    kisiKisiTopic: 'Merancang percobaan (Hipotesis)',
    difficulty: 'Dasar',
    question:
      'Pernyataan "Tidak terdapat pengaruh pemberian kadar air terhadap kecepatan perkecambahan biji jagung" dalam rancangan percobaan ilmiah disebut sebagai...',
    options: [
      'Rumusan masalah',
      'Hipotesis kerja ($H_1$)',
      'Hipotesis nol ($H_0$)',
      'Variabel terikat',
      'Kesimpulan akhir',
    ],
    correctIndex: 2,
    explanation:
      'Hipotesis nol ($H_0$) adalah dugaan sementara yang menyatakan TIDAK ADA pengaruh atau tidak ada hubungan antara variabel bebas dan variabel terikat.',
    memorizeTip: '$H_0$ = Nol pengaruh (tidak ada pengaruh); $H_1$ = Ada pengaruh.',
  },
  {
    id: 'q-b1-5',
    chapterId: 'bab1',
    kisiKisiTopic: 'Grafik pertumbuhan (Kurva Sigmoid)',
    difficulty: 'Sedang',
    question:
      'Pada kurva sigmoid pertumbuhan tumbuhan, fase ketika pembelahan dan pemanjangan sel berlangsung sangat cepat sehingga grafik menanjak paling curam disebut...',
    options: [
      'Fase Lag',
      'Fase Log / Eksponensial',
      'Fase Stasioner',
      'Fase Senesens',
      'Fase Dormansi',
    ],
    correctIndex: 1,
    explanation:
      'Urutan kurva sigmoid: (1) Lag = adaptasi lambat, (2) Log/Eksponensial = pertumbuhan sangat cepat/curam, (3) Stasioner = mendatar/dewasa, (4) Senesens = penuaan/menurun.',
    memorizeTip: 'LA-LO-STA-SE: Log = Lonjakan curam!',
  },

  // BAB 2 — Metabolisme (7 soal)
  {
    id: 'q-b2-1',
    chapterId: 'bab2',
    kisiKisiTopic: 'Komponen Enzim',
    difficulty: 'Dasar',
    question:
      'Bagian non-protein pada holoenzim yang berupa senyawa organik dan terikat secara LONGGAR pada apoenzim (contohnya $\\text{NAD}^+$, FAD, dan vitamin B) disebut...',
    options: [
      'Apoenzim',
      'Gugus prostetik',
      'Koenzim',
      'Ion anorganik',
      'Sisi alosterik',
    ],
    correctIndex: 2,
    explanation:
      'Kofaktor terbagi atas ion anorganik ($\\text{Mg}^{2+}, \\text{Fe}^{2+}$), koenzim (organik terikat longgar seperti $\\text{NAD}^+$, FAD, vitamin B), dan gugus prostetik (terikat kuat seperti gugus heme).',
    memorizeTip: 'KO-LO (Koenzim Longgar) vs PRO-KU (Prostetik Kuat).',
  },
  {
    id: 'q-b2-2',
    chapterId: 'bab2',
    kisiKisiTopic: 'Sifat & Mekanisme Enzim',
    difficulty: 'Sedang',
    question:
      'Pernyataan yang TEPAT mengenai grafik energi aktivasi ($E_a$) reaksi kimia yang dikatalisis enzim dibandingkan reaksi tanpa enzim adalah...',
    options: [
      'Enzim menaikkan energi aktivasi sehingga reaksi lebih stabil',
      'Enzim menurunkan energi aktivasi ($E_a$) tanpa mengubah energi awal substrat dan energi akhir produk',
      'Enzim ikut habis bereaksi untuk meningkatkan energi produk',
      'Enzim mengubah posisi energi produk menjadi jauh lebih tinggi dari substrat',
      'Enzim hanya menurunkan energi aktivasi pada suhu di atas $80^\\circ\\text{C}$',
    ],
    correctIndex: 1,
    explanation:
      'Sebagai biokatalisator, enzim mempercepat reaksi dengan cara menurunkan bukit energi aktivasi ($E_a$) tanpa ikut bereaksi habis dan tanpa mengubah tingkat energi substrat maupun produk.',
    memorizeTip: 'Kurva dengan enzim selalu punya puncak bukit $E_a$ lebih rendah.',
  },
  {
    id: 'q-b2-3',
    chapterId: 'bab2',
    kisiKisiTopic: 'Percobaan Enzim Katalase',
    difficulty: 'HOTS',
    question:
      'Perhatikan tabel hasil percobaan enzim katalase (Ekstrak Hati + $\\text{H}_2\\text{O}_2$) berikut. Kesimpulan yang paling tepat dari data tersebut adalah...',
    tableContext: {
      headers: ['Perlakuan', 'Gelembung Gas', 'Nyala Bara Api'],
      rows: [
        ['Ekstrak hati + H2O2 (Netral, 37°C)', '+++', 'Menyala terang'],
        ['Ekstrak hati + H2O2 + HCl (Asam)', '-', 'Mati'],
        ['Ekstrak hati + H2O2 + NaOH (Basa)', '+', 'Mati'],
        ['Ekstrak hati dipanaskan 70°C + H2O2', '-', 'Mati'],
      ],
    },
    options: [
      'Enzim katalase bekerja optimal pada suasana asam kuat dan suhu tinggi',
      'Enzim katalase menghasilkan gas $\\text{CO}_2$ yang memadamkan bara api',
      'Enzim katalase bekerja optimal pada pH netral serta suhu ruang, dan rusak (denaturasi) pada pH ekstrem maupun suhu tinggi',
      'Suhu $70^\\circ\\text{C}$ hanya membuat enzim inaktif sementara tetapi tetap menghasilkan banyak $\\text{O}_2$',
      'Penambahan $\\text{NaOH}$ mempercepat pemecahan $\\text{H}_2\\text{O}_2$ menjadi air dan oksigen',
    ],
    correctIndex: 2,
    explanation:
      'Gelembung terbanyak dan bara api menyala terang (tanda gas $\\text{O}_2$) hanya muncul pada kondisi netral dan suhu $37^\\circ\\text{C}$. Pada HCl, NaOH, dan suhu $70^\\circ\\text{C}$, apoenzim mengalami denaturasi.',
    memorizeTip: 'Katalase memecah $2\\text{H}_2\\text{O}_2 \\to 2\\text{H}_2\\text{O} + \\text{O}_2$; optimal di pH netral & suhu ruang.',
  },
  {
    id: 'q-b2-4',
    chapterId: 'bab2',
    kisiKisiTopic: 'Faktor Kerja Enzim (Inhibitor)',
    difficulty: 'Sedang',
    question:
      'Suatu zat racun menempel pada SISI ALOSTERIK enzim sehingga mengubah bentuk sisi aktif enzim dan substrat tidak lagi dapat menempel meski konsentrasi substrat ditambah terus-menerus. Zat tersebut termasuk...',
    options: [
      'Koenzim aktif',
      'Inhibitor kompetitif',
      'Inhibitor non-kompetitif',
      'Apoenzim termolabil',
      'Aktivator alosterik',
    ],
    correctIndex: 2,
    explanation:
      'Inhibitor non-kompetitif menempel di sisi alosterik (bukan sisi aktif), mengubah konformasi sisi aktif, dan hambatannya TIDAK bisa diatasi dengan menambah substrat.',
    memorizeTip: 'Kompetitif = sisi aktif (bisa diatasi tambah substrat). Non-kompetitif = sisi alosterik (tidak bisa diatasi).',
  },
  {
    id: 'q-b2-5',
    chapterId: 'bab2',
    kisiKisiTopic: 'Katabolisme (Respirasi Aerob)',
    difficulty: 'Sedang',
    question:
      'Pasangan yang TEPAT antara tahapan respirasi aerob, tempat terjadinya, dan hasil akhirnya (per 1 molekul glukosa) adalah...',
    options: [
      'Glikolisis — Matriks mitokondria — 2 Asetil-KoA, 2 CO2, 2 NADH',
      'Dekarboksilasi Oksidatif — Sitoplasma — 2 Asam Piruvat, 2 ATP, 2 NADH',
      'Siklus Krebs — Matriks mitokondria — 4 CO2, 2 ATP, 6 NADH, 2 FADH2',
      'Sistem Transpor Elektron — Sitoplasma — 34 ATP dan 6 CO2',
      'Siklus Krebs — Krista mitokondria — 34 ATP dan 6 H2O',
    ],
    correctIndex: 2,
    explanation:
      'Siklus Krebs berlangsung di matriks mitokondria dari 2 Asetil-KoA menghasilkan 4 CO2, 2 ATP, 6 NADH, dan 2 FADH2. Glikolisis di sitoplasma, DO di matriks, dan STE di krista.',
    memorizeTip: 'Tempat respirasi aerob: Si-Ma-Ma-Kris (Sitoplasma, Matriks, Matriks, Krista).',
  },
  {
    id: 'q-b2-6',
    chapterId: 'bab2',
    kisiKisiTopic: 'Katabolisme (Fermentasi)',
    difficulty: 'Dasar',
    question:
      'Perbedaan mendasar antara fermentasi alkohol oleh ragi dan fermentasi asam laktat pada sel otot manusia adalah...',
    options: [
      'Fermentasi alkohol terjadi di mitokondria, sedangkan asam laktat di sitoplasma',
      'Fermentasi alkohol menghasilkan 36 ATP, sedangkan asam laktat 2 ATP',
      'Fermentasi alkohol menghasilkan gas $\\text{CO}_2$ dan etanol, sedangkan fermentasi asam laktat tidak menghasilkan $\\text{CO}_2$',
      'Fermentasi asam laktat membutuhkan oksigen bebas, sedangkan alkohol tidak',
      'Fermentasi alkohol membentuk asam piruvat, sedangkan asam laktat tidak melewati glikolisis',
    ],
    correctIndex: 2,
    explanation:
      'Kedua fermentasi terjadi di sitoplasma tanpa $\\text{O}_2$ dan sama-sama menghasilkan 2 ATP. Namun fermentasi alkohol melepas $2\\text{CO}_2$ (membentuk asetaldehida -> etanol), sedangkan fermentasi asam laktat TIDAK menghasilkan $\\text{CO}_2$.',
    memorizeTip: 'Alkohol Ada CO2 (roti mengembang); Laktat Langsung tanpa CO2.',
  },
  {
    id: 'q-b2-7',
    chapterId: 'bab2',
    kisiKisiTopic: 'Anabolisme (Fotosintesis & Ingenhousz)',
    difficulty: 'HOTS',
    question:
      'Pada percobaan Ingenhousz menggunakan Hydrilla di bawah cahaya matahari langsung, penambahan serbuk $\\text{NaHCO}_3$ ke dalam air menyebabkan jumlah gelembung meningkat sangat drastis. Hal ini terjadi karena...',
    options: [
      '$\\text{NaHCO}_3$ bertindak sebagai katalis yang memecah langsung molekul air menjadi $\\text{O}_2$',
      '$\\text{NaHCO}_3$ terurai menyediakan tambahan gas $\\text{CO}_2$ terlarut untuk Siklus Calvin sehingga laju fotosintesis dan pelepasan $\\text{O}_2$ meningkat',
      '$\\text{NaHCO}_3$ menurunkan suhu air sehingga enzim Rubisco tidak terdenaturasi',
      'Gelembung yang muncul adalah gas $\\text{CO}_2$ hasil respirasi akar Hydrilla',
      '$\\text{NaHCO}_3$ menggantikan peran klorofil dalam menyerap cahaya hijau',
    ],
    correctIndex: 1,
    explanation:
      'Natrium bikarbonat ($\\text{NaHCO}_3$) adalah sumber $\\text{CO}_2$ terlarut di air. Ketersediaan $\\text{CO}_2$ tinggi mempercepat fotosintesis secara keseluruhan sehingga gelembung oksigen ($\\text{O}_2$) hasil fotolisis air pada reaksi terang meningkat tajam.',
    memorizeTip: 'Ingenhousz = bukti hasil O2; $\\text{NaHCO}_3$ = sumber $\\text{CO}_2$.',
  },

  // BAB 3 — Materi Genetik (5 soal)
  {
    id: 'q-b3-1',
    chapterId: 'bab3',
    kisiKisiTopic: 'Kromosom (Formula Kariotipe)',
    difficulty: 'Dasar',
    question:
      'Penulisan formula kromosom yang BENAR untuk sel tubuh (somatis) laki-laki normal dan sel ovum normal manusia secara berturut-turut adalah...',
    options: [
      '$22A + XY$ dan $22A + X$',
      '$44A + XY$ dan $22A + X$',
      '$44A + XX$ dan $22A + Y$',
      '$46A + XY$ dan $23A + X$',
      '$22AA + XX$ dan $22A + X$',
    ],
    correctIndex: 1,
    explanation:
      'Sel tubuh laki-laki diploid ($2n = 46$) ditulis $44A + XY$ (atau $22AA + XY$). Ovum bersifat haploid ($n = 23$) ditulis $22A + X$.',
    memorizeTip: 'Sel tubuh = 44A + XX/XY (total 46). Gamet = 22A + X/Y (total 23).',
  },
  {
    id: 'q-b3-2',
    chapterId: 'bab3',
    kisiKisiTopic: 'Struktur DNA',
    difficulty: 'Sedang',
    question:
      'Sepotong molekul DNA utas ganda memiliki total 200 nukleotida. Jika diketahui jumlah basa nitrogen Adenin (A) adalah 40 buah, maka jumlah basa Sitosin (C) dan total ikatan hidrogen pada segmen DNA tersebut adalah...',
    options: [
      '40 Sitosin dan 200 ikatan hidrogen',
      '60 Sitosin dan 260 ikatan hidrogen',
      '60 Sitosin dan 240 ikatan hidrogen',
      '80 Sitosin dan 260 ikatan hidrogen',
      '120 Sitosin dan 300 ikatan hidrogen',
    ],
    correctIndex: 1,
    explanation:
      'Menurut Aturan Chargaff: $A = T = 40$ (total $A+T = 80$). Sisa basa $G + C = 200 - 80 = 120$, karena $G = C$, maka $G = 60$ dan $C = 60$. Ikatan hidrogen: terdapat 40 pasang $A=T$ ($40 \\times 2 = 80$ ikatan) dan 60 pasang $G\\equiv C$ ($60 \\times 3 = 180$ ikatan). Total = $80 + 180 = 260$ ikatan hidrogen.',
    memorizeTip: 'A = T (2 ikatan H), G ≡ C (3 ikatan H), total basa = jumlah nukleotida.',
  },
  {
    id: 'q-b3-3',
    chapterId: 'bab3',
    kisiKisiTopic: 'Replikasi DNA',
    difficulty: 'Sedang',
    question:
      'Pada replikasi DNA secara semikonservatif, enzim yang berperan membuka rantai ganda DNA dan enzim yang menyambungkan fragmen Okazaki pada lagging strand secara berturut-turut adalah...',
    options: [
      'DNA polimerase dan Primase',
      'Helikase dan DNA ligase',
      'RNA polimerase dan Helikase',
      'Primase dan DNA polimerase',
      'DNA ligase dan Helikase',
    ],
    correctIndex: 1,
    explanation:
      'Helikase memutus ikatan hidrogen untuk membuka pilinan DNA ganda. DNA ligase menyambungkan fragmen-fragmen Okazaki menjadi untai utuh.',
    memorizeTip: 'He-Pri-Po-Li: Helikase buka, Primase awali, Polimerase susun 5\'->3\', Ligase lem Okazaki.',
  },
  {
    id: 'q-b3-4',
    chapterId: 'bab3',
    kisiKisiTopic: 'Sintesis Protein (Transkripsi)',
    difficulty: 'Sedang',
    question:
      'Jika diketahui urutan basa nitrogen pada rantai DNA template (antisense, $3\' \\to 5\'$) adalah TAC – GGC – AGA – ATT, maka urutan kodon pada mRNA yang terbentuk saat transkripsi adalah...',
    options: [
      'ATG – CCG – TCT – TAA',
      'AUG – CCG – UCU – UAA',
      'UAC – GGC – AGA – AUU',
      'AUG – GGC – UCU – UAA',
      'TUG – CCG – UCU – UAA',
    ],
    correctIndex: 1,
    explanation:
      'Aturan transkripsi dari DNA template ke mRNA: $A \\to U, T \\to A, G \\to C, C \\to G$. Maka TAC -> AUG, GGC -> CCG, AGA -> UCU, ATT -> UAA.',
    memorizeTip: 'Pada mRNA tidak pernah ada huruf T! Selalu pakai U.',
  },
  {
    id: 'q-b3-5',
    chapterId: 'bab3',
    kisiKisiTopic: 'Sintesis Protein (Translasi)',
    difficulty: 'HOTS',
    question:
      'Sepotong mRNA memiliki urutan: $5\'$-AUG-UUU-GGG-UAG-CCC-$3\'$. Berapakah jumlah asam amino yang terbentuk dalam rantai polipeptida hasil translasinya?',
    options: [
      '2 asam amino',
      '3 asam amino',
      '4 asam amino',
      '5 asam amino',
      '15 asam amino',
    ],
    correctIndex: 1,
    explanation:
      'Translasi dimulai pada AUG (asam amino ke-1: Metionin), dilanjutkan UUU (ke-2: Fenilalanin), GGG (ke-3: Glisin), lalu bertemu UAG yang merupakan KODON STOP sehingga translasi berhenti! Kodon CCC setelah stop tidak diterjemahkan. Total = 3 asam amino.',
    memorizeTip: 'Kodon STOP (UAA, UAG, UGA) menghentikan translasi dan TIDAK mengkode asam amino!',
  },

  // BAB 4 — Pembelahan Sel (4 soal)
  {
    id: 'q-b4-1',
    chapterId: 'bab4',
    kisiKisiTopic: 'Tahapan Mitosis',
    difficulty: 'Dasar',
    question:
      'Ciri utama fase Metafase dan fase Anafase pada pembelahan mitosis secara berturut-turut adalah...',
    options: [
      'Kromatin memadat; membran inti terbentuk kembali',
      'Kromosom berjajar rapi di bidang ekuator; kromatid saudara berpisah menuju kutub berlawanan',
      'Kromosom homolog berpasangan; terjadi pindah silang di kiasma',
      'Sentriol mengganda pada fase S; sitoplasma membelah',
      'Membran inti melebur; kromosom homolog bergerak ke kutub berlawanan',
    ],
    correctIndex: 1,
    explanation:
      'Metafase (Middle) ditandai kromosom berjajar di bidang ekuator. Anafase (Apart) ditandai sentromer membelah dan kromatid saudara ditarik ke kutub berlawanan.',
    memorizeTip: 'P-M-A-T = Padat, Middle (tengah), Apart (pisah), Two (dua inti).',
  },
  {
    id: 'q-b4-2',
    chapterId: 'bab4',
    kisiKisiTopic: 'Tahapan Meiosis (Profase I)',
    difficulty: 'Sedang',
    question:
      'Peristiwa pindah silang (crossing over) yang menghasilkan rekombinasi dan variasi genetik pada sel gamet terjadi saat pembelahan meiosis tahap...',
    options: [
      'Profase I subfase Leptoten',
      'Profase I subfase Zigoten',
      'Profase I subfase Pakiten',
      'Metafase I',
      'Anafase II',
    ],
    correctIndex: 2,
    explanation:
      'Pada Profase I subfase Pakiten, kromosom homolog membentuk tetrad (4 kromatid) dan terjadi pindah silang (crossing over). Kiasma baru tampak jelas saat Diploten.',
    memorizeTip: 'PAkiten = Pindah silang! Urutan: Le-Zi-Pa-Di-Di.',
  },
  {
    id: 'q-b4-3',
    chapterId: 'bab4',
    kisiKisiTopic: 'Gametogenesis',
    difficulty: 'Sedang',
    question:
      'Pada proses oogenesis manusia, satu sel Oosit Primer ($2n$) yang menyelesaikan seluruh tahapan meiosis I dan meiosis II akan menghasilkan...',
    options: [
      '4 sel ovum fungsional bersifat haploid ($n$)',
      '2 sel ovum fungsional ($n$) dan 2 badan polar ($n$)',
      '1 sel ovum fungsional ($n$) dan 3 badan polar ($n$) yang mengalami degenerasi',
      '1 sel ovum fungsional diploid ($2n$) dan 3 badan polar haploid ($n$)',
      '4 ootid diploid ($2n$) yang identik dengan induknya',
    ],
    correctIndex: 2,
    explanation:
      'Oogenesis menghasilkan 1 ovum fungsional haploid ($n$) yang mewarisi sebagian besar sitoplasma + 3 badan polar (polosit) haploid ($n$) yang kemudian berdegenerasi.',
    memorizeTip: 'Spermatogenesis = 4 sperma fungsional; Oogenesis = 1 ovum fungsional + 3 badan polar.',
  },
  {
    id: 'q-b4-4',
    chapterId: 'bab4',
    kisiKisiTopic: 'Perbedaan Mitosis vs Meiosis',
    difficulty: 'Dasar',
    question:
      'Manakah pernyataan berikut yang merupakan ciri KHAS pembelahan Meiosis dibandingkan Mitosis?',
    options: [
      'Terjadi pada sel-sel somatis untuk pertumbuhan tubuh',
      'Menghasilkan 2 sel anakan yang diploid ($2n$) dan identik induk',
      'Mengalami 2 kali pembelahan berturut-turut dan menghasilkan 4 sel anak haploid ($n$) yang bervariasi',
      'Tidak mengalami peristiwa sinapsis maupun pindah silang',
      'Hanya terjadi satu kali pemisahan kromatid pada fase anafase',
    ],
    correctIndex: 2,
    explanation:
      'Meiosis terjadi di gonad, membelah 2 kali (Meiosis I & II), mengalami crossing over di Pakiten, dan menghasilkan 4 sel anak haploid ($n$) yang bervariasi secara genetik.',
    memorizeTip: 'Mitosis = 2 sel $2n$ identik. Meiosis = 4 sel $n$ bervariasi.',
  },

  // BAB 5 — Hukum Mendel I dan II / Hereditas (5 soal)
  {
    id: 'q-b5-1',
    chapterId: 'bab5',
    kisiKisiTopic: 'Monohibrid Intermediet',
    difficulty: 'Dasar',
    question:
      'Tanaman bunga merah ($MM$) disilangkan dengan bunga putih ($mm$) menghasilkan $F_1$ seluruhnya berwarna merah muda ($Mm$, intermediet). Jika $F_1$ disilangkan sesamanya, perbandingan FENOTIP pada $F_2$ adalah...',
    options: [
      '3 Merah : 1 Putih',
      '1 Merah : 2 Merah Muda : 1 Putih',
      '2 Merah : 1 Merah Muda : 1 Putih',
      '1 Merah : 1 Putih',
      '9 : 3 : 3 : 1',
    ],
    correctIndex: 1,
    explanation:
      'Pada persilangan monohibrid intermediet ($Mm \\times Mm$), $MM$ = Merah (1), $Mm$ = Merah Muda (2), $mm$ = Putih (1). Sehingga rasio fenotip = rasio genotip = $1 : 2 : 1$.',
    memorizeTip: 'Intermediet F2: Genotip = Fenotip = 1 : 2 : 1.',
  },
  {
    id: 'q-b5-2',
    chapterId: 'bab5',
    kisiKisiTopic: 'Menentukan Macam Gamet',
    difficulty: 'Sedang',
    question:
      'Individu dengan genotip $AaBBCcDd$ akan membentuk macam gamet sebanyak...',
    options: ['4 macam gamet', '6 macam gamet', '8 macam gamet', '12 macam gamet', '16 macam gamet'],
    correctIndex: 2,
    explanation:
      'Hitung pasangan alel heterozigot ($n$): $Aa$ (heterozigot), $BB$ (homozigot — tidak dihitung), $Cc$ (heterozigot), $Dd$ (heterozigot). Maka $n = 3$, jumlah macam gamet = $2^3 = 8$.',
    memorizeTip: 'Rumus gamet = $2^n$ dengan $n$ = jumlah lokus heterozigot saja!',
  },
  {
    id: 'q-b5-3',
    chapterId: 'bab5',
    kisiKisiTopic: 'Dihibrid & Menghitung Jumlah Individu',
    difficulty: 'Sedang',
    question:
      'Kacang ercis biji bulat kuning heterozigot ($BbKk$) disilangkan dengan sesamanya ($BbKk \\times BbKk$) dan menghasilkan 320 tanaman keturunan. Jumlah tanaman berfenotip Bulat Hijau ($B\\_kk$) dan yang bergenotip homozigot dominan ($BBKK$) secara berturut-turut adalah...',
    options: [
      '180 dan 20 tanaman',
      '60 dan 20 tanaman',
      '60 dan 80 tanaman',
      '20 dan 60 tanaman',
      '120 dan 40 tanaman',
    ],
    correctIndex: 1,
    explanation:
      'Pada $BbKk \\times BbKk$ (total 16): Bulat Hijau ($B\\_kk$) rasionya $3/16 \\Rightarrow \\frac{3}{16} \\times 320 = 60$ tanaman. Homozigot dominan ($BBKK$) rasionya $1/16 \\Rightarrow \\frac{1}{16} \\times 320 = 20$ tanaman.',
    memorizeTip: 'Rasio 9:3:3:1 (total 16). Setiap genotip homozigot murni ($BBKK, BBkk, bbKK, bbkk$) selalu $1/16$.',
  },
  {
    id: 'q-b5-4',
    chapterId: 'bab5',
    kisiKisiTopic: 'Dihibrid Non-Standar (Testcross)',
    difficulty: 'HOTS',
    question:
      'Tanaman jagung batang tinggi biji kuning heterozigot ($TtKk$) diuji silang (testcross) dengan tanaman batang pendek biji putih ($ttkk$). Jika dihasilkan 400 tanaman, berapakah jumlah tanaman yang berfenotip batang tinggi biji putih ($T\\_kk$)?',
    options: ['25 tanaman', '50 tanaman', '75 tanaman', '100 tanaman', '200 tanaman'],
    correctIndex: 3,
    explanation:
      'Gamet $TtKk$ = $TK, Tk, tK, tk$ (4 gamet); Gamet $ttkk$ = $tk$ (1 gamet). Kombinasi keturunan: $TtKk : Ttkk : ttKk : ttkk = 1 : 1 : 1 : 1$ (total 4). Batang tinggi biji putih ($Ttkk$) = $\\frac{1}{4} \\times 400 = 100$ tanaman.',
    memorizeTip: 'Testcross dihibrid ($BbKk \\times bbkk$) selalu menghasilkan rasio $1 : 1 : 1 : 1$ (masing-masing 25%!).',
  },
  {
    id: 'q-b5-5',
    chapterId: 'bab5',
    kisiKisiTopic: 'Dihibrid Non-Standar & Jumlah Individu',
    difficulty: 'HOTS',
    question:
      'Persilangan antara tanaman mangga berbuah besar manis ($BbMm$) dengan tanaman berbuah besar masam ($Bbmm$) menghasilkan 160 keturunan. Berapakah jumlah keturunan yang berbuah besar manis ($B\\_M\\_$)?',
    options: ['20 tanaman', '40 tanaman', '60 tanaman', '80 tanaman', '90 tanaman'],
    correctIndex: 2,
    explanation:
      'Gunakan metode pisah sifat: $Bb \\times Bb \\to$ Besar ($B\\_$)= $3/4$, Kecil ($bb$)= $1/4$. Lalu $Mm \\times mm \\to$ Manis ($M\\_$)= $1/2$, Masam ($mm$)= $1/2$. Peluang Besar Manis ($B\\_M\\_$)= $\\frac{3}{4} \\times \\frac{1}{2} = \\frac{3}{8}$. Jumlah tanaman = $\\frac{3}{8} \\times 160 = 60$ tanaman.',
    memorizeTip: 'Untuk persilangan bukan $F_1 \\times F_1$, pisahkan tiap sifat lalu kalikan peluangnya!',
  },
];
