import { ChapterData } from '../types/biology';

export const bab5Data: ChapterData = {
  id: 'bab5',
  number: '05',
  title: 'Hukum Mendel I dan II (Hereditas)',
  subtitle: 'Persilangan Monohibrid, Dihibrid, Rasio Genotip-Fenotip & Hitungan Jumlah Individu',
  tagline: 'Panduan langkah demi langkah perhitungan persilangan genetika: dari menentukan gamet 2ⁿ hingga menghitung proporsi keturunan.',
  kisiKisiItems: [
    'Hukum Mendel I (Segregasi) & Persilangan Monohibrid (Dominasi Penuh & Intermediet)',
    'Hukum Mendel II (Asortasi Bebas) & Persilangan Dihibrid',
    'Menentukan perbandingan genotip dan fenotip',
    'Menghitung jumlah individu berdasarkan rasio dan total keturunan',
  ],
  overview:
    'Hereditas mempelajari pewarisan sifat dari induk (Parental, P) ke keturunan (Filial, F). Bagian ini adalah lumbung nilai pasti di ASAS asalkan kamu disiplin mengikuti 5 langkah perhitungan baku: (1) Tulis Parental & tentukan sifat dominan/resesif, (2) Hitung & tulis macam gamet ($2^n$), (3) Gabungkan pada papan catur Punnett, (4) Rekap rasio genotip & fenotip, lalu (5) Hitung jumlah individu dengan rumus proporsi.',
  sections: [
    {
      id: 'bab5-istilah',
      title: '5.1 Bedah Komponen & Istilah Wajib Hereditas',
      kisiKisiRef: 'Konsep dasar pewarisan sifat Mendel',
      summary:
        'Sebelum menghitung persilangan, pastikan kamu tidak tertukar antara genotip, fenotip, homozigot, heterozigot, dominan, resesif, dan intermediet.',
      components: [
        {
          name: 'Gen & Alel',
          role: 'Gen adalah unit pewarisan sifat; Alel adalah variasi pasangan bentuk alternatif suatu gen pada lokus yang sama.',
          locationOrCategory: 'Simbol Huruf (misal T dan t)',
          detail: 'Alel dominan ditulis huruf KAPITAL ($T, B, K$), sedangkan alel resesif ditulis huruf KECIL ($t, b, k$).',
        },
        {
          name: 'Genotip vs Fenotip',
          role: 'Genotip = susunan kode genetik/huruf (tidak tampak mata); Fenotip = sifat fisik yang tampak/teramati.',
          locationOrCategory: 'Dasar Rasio',
          detail: 'Contoh: Genotip $TT$ dan $Tt$ sama-sama memiliki fenotip "Batang Tinggi" (pada dominasi penuh), sedangkan genotip $tt$ berfenotip "Batang Pendek".',
        },
        {
          name: 'Homozigot vs Heterozigot',
          role: 'Menunjukkan apakah kedua alel pada satu lokus sama atau berbeda.',
          locationOrCategory: 'Penentu Jumlah Gamet (n)',
          detail: 'Homozigot dominan ($TT, BBKK$): kedua alel huruf kapital. Homozigot resesif ($tt, bbkk$): kedua alel huruf kecil. Heterozigot ($Tt, BbKk$): campuran 1 huruf besar + 1 huruf kecil.',
        },
        {
          name: 'Parental (P), Gamet (G) & Filial (F1, F2)',
          role: 'Notasi standar bagan persilangan genetika.',
          locationOrCategory: 'Alur Persilangan',
          detail: '$P_1$ = induk pertama, $G_1$ = sel kelamin dari $P_1$, $F_1$ = keturunan pertama. Jika $F_1$ disilangkan sesamanya ($F_1 \\times F_1$), itu menjadi $P_2$ yang menghasilkan $F_2$.',
        },
        {
          name: 'Dominasi Penuh vs Intermediet (Dominasi Tidak Penuh)',
          role: 'Menentukan penampakan fenotip individu heterozigot.',
          locationOrCategory: 'Pola Ekspresi Sifat',
          detail: 'Pada dominasi penuh, heterozigot ($Tt$) menampilkan sifat dominan penuh (Tinggi). Pada INTERMEDIET, heterozigot ($Mm$) menampilkan SIFAT ANTARA/CAMPURAN (misal Merah $MM \\times$ Putih $mm \\to$ Merah Muda $Mm$).',
        },
      ],
      memorizeNotes: [
        {
          id: 'mem-bab5-gamet',
          chapterId: 'bab5',
          topic: 'Rumus Gamet',
          title: 'Rumus Jumlah Macam Gamet = $2^n$',
          priority: 'kunci-hitungan',
          content:
            'Jumlah macam gamet suatu individu = $2^n$, di mana $n$ = jumlah pasangan alel HETEROZIGOT saja! Contoh: $BBKK$ ($n=0 \\to 2^0=1$ gamet: $BK$); $BbKK$ ($n=1 \\to 2^1=2$ gamet: $BK, bK$); $BbKk$ ($n=2 \\to 2^2=4$ gamet: $BK, Bk, bK, bk$).',
          mnemonic: 'Hitung HANYA pasangan huruf belang (Besar+kecil) sebagai n!',
          examTip: 'Jangan sampai menghitung lokus homozigot ke dalam n! Untuk $AaBBCcDd$, lokus heterozigot adalah $Aa, Cc, Dd$ ($n=3$), jadi macam gamet = $2^3 = 8$.',
        },
      ],
    },
    {
      id: 'bab5-monohibrid',
      title: '5.2 Hukum Mendel I (Segregasi) & Persilangan Monohibrid',
      kisiKisiRef: 'Persilangan monohibrid & Menentukan perbandingan genotip dan fenotip',
      summary:
        'Hukum Mendel I (Hukum Segregasi Bebas) menyatakan bahwa pada saat pembentukan gamet (meiosis), pasangan alel dari satu gen akan memisah secara bebas sehingga tiap gamet hanya menerima satu alel. Berlaku pada persilangan MONOHIBRID (1 sifat beda).',
      formulaBlock: 'P_2: Tt \\times Tt \\;\\Rightarrow\\; \\text{Genotip } F_2 = 1\\,TT : 2\\,Tt : 1\\,tt \\;\\; | \\;\\; \\text{Fenotip } F_2 = 3\\text{ Tinggi} : 1\\text{ Pendek}',
      table: {
        title: 'Perbandingan Rasio F2 Monohibrid (Dominasi Penuh vs Intermediet)',
        headers: ['Jenis Monohibrid', 'Persilangan P2 (F1 × F1)', 'Rasio Genotip F2', 'Rasio Fenotip F2'],
        rows: [
          ['Dominasi Penuh (contoh: Tinggi T, Pendek t)', 'Tt × Tt', '1 TT : 2 Tt : 1 tt  (1 : 2 : 1)', '3 Tinggi (TT, Tt) : 1 Pendek (tt)  (3 : 1)'],
          ['Intermediet / Dominasi Tidak Penuh (Merah M, Putih m)', 'Mm × Mm', '1 MM : 2 Mm : 1 mm  (1 : 2 : 1)', '1 Merah : 2 Merah Muda : 1 Putih  (1 : 2 : 1)'],
          ['Uji Silang (Testcross) Monohibrid', 'Tt × tt', '1 Tt : 1 tt  (1 : 1)', '1 Tinggi : 1 Pendek  (1 : 1 atau 50% : 50%)'],
        ],
        footnote: 'Pada Intermediet, rasio fenotip F2 SAMA PERSIS dengan rasio genotipnya yaitu 1 : 2 : 1.',
      },
      memorizeNotes: [
        {
          id: 'mem-bab5-monohibrid',
          chapterId: 'bab5',
          topic: 'Hukum Mendel I',
          title: 'Rasio Wajib Hafal Monohibrid F2',
          priority: 'sangat-sering',
          content:
            'Monohibrid Dominasi Penuh ($Tt \\times Tt$): Genotip = 1 : 2 : 1, Fenotip = 3 : 1. Monohibrid Intermediet ($Mm \\times Mm$): Genotip = 1 : 2 : 1, Fenotip = 1 : 2 : 1 (Merah : Merah muda : Putih).',
          examTip: 'Baca teliti apakah soal menyebut kata "intermediet" atau "merah muda/abu-abu"! Jika ya, fenotip F2 bukan 3:1 melainkan 1:2:1.',
        },
      ],
      examples: [
        {
          id: 'ex-bab5-mono-intermediet',
          title: 'Langkah Lengkap Persilangan Monohibrid Intermediet (Mirabilis jalapa)',
          difficulty: 'Dasar',
          question:
            'Bunga pukul empat warna merah ($MM$) disilangkan dengan warna putih ($mm$) bersifat INTERMEDIET sehingga menghasilkan $F_1$ berwarna merah muda ($Mm$). Jika $F_1$ disilangkan sesamanya dan menghasilkan 120 tanaman $F_2$, tentukan rasio genotip, rasio fenotip, dan jumlah tanaman berbunga merah muda!',
          steps: [
            {
              label: 'Langkah 1 — Tulis Parental 2 ($P_2$) dan Gamet ($G_2$)',
              detail: '$P_2: Mm\\text{ (Merah muda)} \\times Mm\\text{ (Merah muda)}$. Karena $n = 1$, masing-masing membentuk $2^1 = 2$ gamet: $G_2 = \\{M, m\\}$ dan $\\{M, m\\}$.',
            },
            {
              label: 'Langkah 2 — Buat Papan Catur Punnett 2 × 2',
              detail: 'Kombinasi: $M \\times M = MM$ (Merah), $M \\times m = Mm$ (Merah muda), $m \\times M = Mm$ (Merah muda), $m \\times m = mm$ (Putih). Total = 4 kotak.',
            },
            {
              label: 'Langkah 3 — Tentukan Rasio Genotip & Fenotip $F_2$',
              detail: 'Rasio Genotip: $MM : Mm : mm = 1 : 2 : 1$. Karena intermediet, $Mm$ berfenotip Merah Muda, sehingga Rasio Fenotip = $1\\text{ Merah} : 2\\text{ Merah Muda} : 1\\text{ Putih}$.',
            },
            {
              label: 'Langkah 4 — Hitung Jumlah Tanaman Merah Muda dari 120 keturunan',
              detail: 'Rasio Merah Muda = 2 dari total 4 bagian $\\Rightarrow \\frac{2}{4} \\times 120 = 60\\text{ tanaman}$.',
            },
          ],
          finalAnswer: 'Rasio Genotip & Fenotip = $1 : 2 : 1$; jumlah bunga merah muda = 60 tanaman (50%).',
          keyTakeaway: 'Gunakan Kalkulator Hereditas Interaktif di menu atas untuk mensimulasikan berbagai persilangan monohibrid dan dihibrid secara langsung!',
        },
      ],
    },
    {
      id: 'bab5-dihibrid',
      title: '5.3 Hukum Mendel II (Asortasi Bebas) & Persilangan Dihibrid',
      kisiKisiRef: 'Persilangan dihibrid, Perbandingan genotip-fenotip & Menghitung jumlah individu',
      summary:
        'Hukum Mendel II (Hukum Asortasi Bebas) menyatakan bahwa saat pembentukan gamet, alel-alel dari gen yang BERBEDA akan mengelompok secara bebas. Pada persilangan dihibrid (2 sifat beda) antara sesama heterozigot ($BbKk \\times BbKk$), terbentuk 16 kombinasi keturunan dengan 4 fenotip ($9:3:3:1$) dan 9 macam genotip.',
      formulaBlock: '\\text{Jumlah Individu} = \\frac{\\text{Rasio genotip / fenotip yang ditanyakan}}{\\text{Total seluruh rasio}} \\times \\text{Total keturunan}',
      diagramId: 'heredity-preview',
      table: {
        title: 'Peta Lengkap 16 Kombinasi F2 Dihibrid (BbKk × BbKk — B=Bulat, b=Kisut, K=Kuning, k=Hijau)',
        headers: ['Fenotip F2', 'Kode Fenotip', 'Rincian Genotip Penyusun (9 Macam)', 'Jumlah Rasio (dari 16)', 'Persentase'],
        rows: [
          ['Bulat Kuning (Dominan — Dominan)', 'B_K_', '1 BBKK, 2 BBKk, 2 BbKK, 4 BbKk', '9 / 16', '56,25%'],
          ['Bulat Hijau (Dominan — Resesif)', 'B_kk', '1 BBkk, 2 Bbkk', '3 / 16', '18,75%'],
          ['Kisut Kuning (Resesif — Dominan)', 'bbK_', '1 bbKK, 2 bbKk', '3 / 16', '18,75%'],
          ['Kisut Hijau (Resesif — Resesif)', 'bbkk', '1 bbkk', '1 / 16', '6,25%'],
        ],
        footnote: 'Rasio 9 macam genotip F2: 1 BBKK : 2 BBKk : 2 BbKK : 4 BbKk : 1 BBkk : 2 Bbkk : 1 bbKK : 2 bbKk : 1 bbkk. Total = 16.',
      },
      memorizeNotes: [
        {
          id: 'mem-bab5-dihibrid',
          chapterId: 'bab5',
          topic: 'Hukum Mendel II & Dihibrid',
          title: 'Rasio 9:3:3:1 + Trik Cepat Genotip Homozigot & Bibit Unggul',
          priority: 'kunci-hitungan',
          content:
            'Pada $BbKk \\times BbKk$ (total 16): Rasio Fenotip = 9 (Dom-Dom) : 3 (Dom-Res) : 3 (Res-Dom) : 1 (Res-Res). Setiap genotip HOMOZIGOT MURNI ($BBKK, BBkk, bbKK, bbkk$) masing-masing berjumlah TEPAT 1/16! Genotip heterozigot ganda ($BbKk$) berjumlah 4/16. Genotip 1 homozigot + 1 heterozigot ($BBKk, BbKK, Bbkk, bbKk$) masing-masing berjumlah 2/16.',
          mnemonic: 'Pola angka genotip di Punnett 4×4: Homozigot murni = 1, Campuran = 2, Heterozigot ganda (BbKk) = 4!',
          examTip: 'Jika soal menanyakan "tanaman BERGALUR MURNI / BIBIT UNGGUL (homozigot)" berfenotip Bulat Kuning, jawabannya HANYA $BBKK = 1/16$, BUKAN 9/16! Ini jebakan klasik ASAS!',
        },
        {
          id: 'mem-bab5-rumus-jumlah',
          chapterId: 'bab5',
          topic: 'Menghitung Jumlah Individu',
          title: 'Rumus Proporsi Jumlah Individu & Metode Perkalian Cepat',
          priority: 'kunci-hitungan',
          content:
            'Rumus: Jumlah Individu = (Rasio ditanyakan / Total rasio) × Total keturunan. Trik cepat untuk persilangan non-standar (misal $BbKk \\times Bbkk$): pisahkan per sifat! Hitung $Bb \\times Bb$ ($3/4$ Bulat, $1/4$ Kisut) dan $Kk \\times kk$ ($1/2$ Kuning, $1/2$ Hijau), lalu KALIKAN peluangnya! Contoh Bulat Hijau ($B\\_kk$) = $3/4 \\times 1/2 = 3/8$.',
          mnemonic: 'Pisah sifat -> Hitung masing-masing -> KALIKAN peluangnya (jauh lebih cepat & anti salah hitung daripada bikin 16 kotak!).',
        },
      ],
      examples: [
        {
          id: 'ex-bab5-320',
          title: 'Contoh Standar ASAS: Menghitung Jumlah Individu dari 320 Tanaman Dihibrid',
          difficulty: 'Sedang',
          question:
            'Persilangan kacang ercis biji bulat kuning heterozigot ($BbKk$) dengan sesamanya ($BbKk \\times BbKk$) menghasilkan 320 tanaman $F_2$. Tentukan:\n(a) Jumlah tanaman berfenotip Bulat Hijau ($B\\_kk$)\n(b) Jumlah tanaman bergenotip homozigot dominan ($BBKK$)\n(c) Jumlah tanaman bergenotip heterozigot ganda ($BbKk$)',
          given: [
            '$P_2: BbKk \\times BbKk$',
            '$B$ = Bulat (dominan), $b$ = Kisut (resesif)',
            '$K$ = Kuning (dominan), $k$ = Hijau (resesif)',
            'Total keturunan $F_2 = 320$ tanaman',
          ],
          steps: [
            {
              label: 'Langkah 1 — Tentukan macam gamet ($2^n$)',
              detail: 'Pada $BbKk$ terdapat $n = 2$ lokus heterozigot ($Bb$ dan $Kk$), sehingga terbentuk $2^2 = 4$ macam gamet: $BK, Bk, bK, bk$ pada kedua induk. Total kotak Punnett = $4 \\times 4 = 16$.',
            },
            {
              label: 'Langkah 2 — Hitung (a) Fenotip Bulat Hijau ($B\\_kk$)',
              detail: 'Pada rasio $9:3:3:1$, Bulat Hijau ($B\\_kk$, terdiri dari $1\\,BBkk + 2\\,Bbkk$) memiliki rasio $3$ dari $16$. Maka: $\\frac{3}{16} \\times 320 = 3 \\times 20 = 60\\text{ tanaman}$.',
            },
            {
              label: 'Langkah 3 — Hitung (b) Genotip Homozigot Dominan ($BBKK$)',
              detail: 'Di dalam papan catur 16 kotak, $BBKK$ hanya muncul $1$ kali (gamet $BK \\times BK$). Maka: $\\frac{1}{16} \\times 320 = 20\\text{ tanaman}$.',
            },
            {
              label: 'Langkah 4 — Hitung (c) Genotip Heterozigot Ganda ($BbKk$)',
              detail: '$BbKk$ muncul di diagonal papan catur sebanyak $4$ kali dari $16$. Maka: $\\frac{4}{16} \\times 320 = \\frac{1}{4} \\times 320 = 80\\text{ tanaman}$.',
            },
          ],
          finalAnswer: '(a) Bulat Hijau = 60 tanaman | (b) Homozigot Dominan ($BBKK$) = 20 tanaman | (c) Heterozigot Ganda ($BbKk$) = 80 tanaman.',
          keyTakeaway: 'Bedakan pertanyaan FENOTIP ("Bulat Kuning" = 9/16) dengan pertanyaan GENOTIP/GALUR MURNI ("$BBKK$" = 1/16).',
        },
        {
          id: 'ex-bab5-nonstandar',
          title: 'Contoh HOTS ASAS: Persilangan Dihibrid Non-Standar (BbKk × Bbkk)',
          difficulty: 'HOTS / ASAS',
          question:
            'Mangga buah besar rasa manis heterozigot ($BbMm$) disilangkan dengan mangga buah besar heterozigot rasa masam ($Bbmm$). Jika dihasilkan 240 bibit mangga, berapakah jumlah bibit berfenotip buah KECIL rasa MANIS ($bbM\\_$) dan buah BESAR rasa MASAM ($B\\_mm$)?',
          steps: [
            {
              label: 'Langkah 1 — Tentukan gamet kedua induk (atau gunakan metode pisah sifat)',
              detail: 'Induk 1 ($BbMm$, $n=2$) $\\to 4$ gamet: $BM, Bm, bM, bm$. Induk 2 ($Bbmm$, $n=1$) $\\to 2$ gamet: $Bm, bm$. Total kombinasi papan catur = $4 \\times 2 = 8$ kotak.',
            },
            {
              label: 'Langkah 2 — Hitung dengan Metode Pisah Sifat (Super Cepat & Akurat)',
              detail: 'Sifat ukuran ($Bb \\times Bb$): $1\\,BB : 2\\,Bb : 1\\,bb \\Rightarrow$ Besar ($B\\_$)= $3/4$, Kecil ($bb$)= $1/4$. Sifat rasa ($Mm \\times mm$): $1\\,Mm : 1\\,mm \\Rightarrow$ Manis ($M\\_$)= $1/2$, Masam ($mm$)= $1/2$.',
            },
            {
              label: 'Langkah 3 — Kalikan peluang & hitung jumlah bibit dari 240',
              detail: 'Kecil Manis ($bbM\\_$): peluang = $\\frac{1}{4} \\times \\frac{1}{2} = \\frac{1}{8} \\Rightarrow \\frac{1}{8} \\times 240 = 30\\text{ bibit}$. Besar Masam ($B\\_mm$): peluang = $\\frac{3}{4} \\times \\frac{1}{2} = \\frac{3}{8} \\Rightarrow \\frac{3}{8} \\times 240 = 90\\text{ bibit}$.',
            },
          ],
          finalAnswer: 'Kecil Manis = 30 bibit ($1/8$); Besar Masam = 90 bibit ($3/8$).',
          keyTakeaway: 'Tidak semua soal dihibrid adalah $9:3:3:1$! Cek dulu genotip kedua induk; jika bukan sesama heterozigot ($BbMm \\times BbMm$), gunakan papan catur $4\\times 2$ atau metode pisah sifat!',
        },
      ],
    },
  ],
};
