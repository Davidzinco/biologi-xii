import { ChapterData } from '../types/biology';

export const bab3Data: ChapterData = {
  id: 'bab3',
  number: '03',
  title: 'Materi Genetik',
  subtitle: 'Kromosom & Kariotipe, Struktur DNA, Replikasi & Sintesis Protein',
  tagline: 'Kuasai formula kromosom manusia, struktur double helix antiparalel, enzim replikasi, dan alur transkripsi-translasi.',
  kisiKisiItems: [
    'Kromosom (formula kromosom / kariotipe)',
    'Struktur DNA (nukleotida, aturan Chargaff, perbedaan DNA vs RNA)',
    'Replikasi DNA (3 hipotesis & enzim replikasi)',
    'Sintesis protein (Transkripsi & Translasi, kodon start/stop)',
  ],
  overview:
    'Materi genetik menyimpan dan mewariskan instruksi biologis makhluk hidup dari induk ke keturunan. Pada tingkat makroskopik DNA dikemas menjadi kromosom, digandakan sebelum pembelahan sel lewat replikasi, dan diekspresikan menjadi protein lewat transkripsi serta translasi.',
  sections: [
    {
      id: 'bab3-kromosom',
      title: '3.1 Kromosom & Formula Kariotipe Manusia',
      kisiKisiRef: 'Kromosom (formula kromosom / kariotipe)',
      summary:
        'Kromosom terdiri atas benang DNA yang melilit protein histon. Berdasarkan fungsinya, kromosom dibagi menjadi AUTOSOM (kromosom tubuh, simbol A) dan GONOSOM (kromosom kelamin, X atau Y). Manusia memiliki 46 kromosom (23 pasang) pada sel somatis.',
      components: [
        {
          name: 'Autosom (Kromosom Tubuh)',
          role: 'Mengatur sifat-sifat tubuh non-kelamin (warna mata, tinggi badan, golongan darah, dll.).',
          locationOrCategory: '44 buah (22 pasang) pada sel tubuh manusia',
          detail: 'Disimbolkan dengan huruf A (untuk tunggal) atau AA (untuk berpasangan). Jumlahnya sama pada laki-laki maupun perempuan.',
        },
        {
          name: 'Gonosom (Kromosom Kelamin)',
          role: 'Menentukan jenis kelamin individu (dan membawa beberapa gen tertaut kelamin seperti buta warna/hemofilia).',
          locationOrCategory: '2 buah (1 pasang) pada sel tubuh manusia',
          detail: 'Perempuan memiliki pasangan XX (homogametik), sedangkan laki-laki memiliki pasangan XY (heterogametik).',
        },
        {
          name: 'Komponen Fisik Kromosom',
          role: 'Kromatid (lengan berisi DNA), Sentromer/Kinetokor (pusat pelekatan benang spindel), dan Telomer (ujung pelindung).',
          locationOrCategory: 'Anatomi Kromosom',
          detail: 'Letak sentromer membedakan 4 bentuk kromosom: Metasentrik (tengah), Submetasentrik (agak ke ujung), Akrosentrik (dekat ujung), dan Telosentrik (tepat di ujung).',
        },
      ],
      table: {
        title: 'Formula Kromosom (Kariotipe) Normal Manusia',
        headers: ['Jenis Sel', 'Ploidi & Total', 'Formula Penulisan 1 (Satuan)', 'Formula Penulisan 2 (Pasangan)'],
        rows: [
          ['Sel Tubuh (Somatis) Perempuan', 'Diploid (2n = 46)', '44A + XX', '22AA + XX'],
          ['Sel Tubuh (Somatis) Laki-laki', 'Diploid (2n = 46)', '44A + XY', '22AA + XY'],
          ['Sel Telur (Ovum)', 'Haploid (n = 23)', '22A + X', '(hanya 1 macam gamet)'],
          ['Sel Sperma (Tipe X atau Tipe Y)', 'Haploid (n = 23)', '22A + X  atau  22A + Y', '(ada 2 macam gamet sperma)'],
        ],
        footnote: 'Hati-hati pada penulisan 44A vs 22AA: 22AA artinya 22 pasang autosom = 44 buah autosom. Totalnya tetap 44 + 2 = 46 kromosom!',
      },
      memorizeNotes: [
        {
          id: 'mem-bab3-kariotipe',
          chapterId: 'bab3',
          topic: 'Formula Kromosom',
          title: 'Rumus Cepat Sel Tubuh (2n) vs Gamet (n)',
          priority: 'sangat-sering',
          content:
            'Sel somatis manusia (2n = 46): Perempuan 44A+XX (atau 22AA+XX), Laki-laki 44A+XY (atau 22AA+XY). Sel gamet (n = 23): Ovum 22A+X, Sperma 22A+X atau 22A+Y. Jika organisme punya total 2n kromosom, autosom sel tubuh = (2n - 2)A + gonosom.',
          mnemonic: 'Sel tubuh = Total kurang 2 untuk Autosom! Contoh sapi 2n=60 -> 58A + XX/XY; gamet sapi n=30 -> 29A + X/Y.',
          examTip: 'Jebakan klasik: 22A + XX itu SALAH (jumlahnya cuma 24)! Untuk sel tubuh harus 44A + XX atau 22AA + XX.',
        },
      ],
    },
    {
      id: 'bab3-dna',
      title: '3.2 Struktur DNA & Perbedaan DNA vs RNA',
      kisiKisiRef: 'Struktur DNA',
      summary:
        'DNA berbentuk untai ganda berpilin (double helix) yang tersusun secara ANTIPARALEL ($5\' \\to 3\'$ berpasangan dengan $3\' \\to 5\'$). Monomer penyusunnya adalah NUKLEOTIDA yang berikatan melalui ikatan fosfodiester di tulang punggung dan ikatan hidrogen di pasangan basa.',
      diagramId: 'dna-replication',
      components: [
        {
          name: '1 Nukleotida (Monomer DNA)',
          role: 'Unit dasar penyusun rantai polinukleotida DNA.',
          locationOrCategory: '3 Komponen Utama',
          detail: 'Tersusun atas: (1) 1 Gugus Fosfat ($\\text{PO}_4^{3-}$), (2) 1 Gula Pentosa Deoksiribosa (karbon 5), dan (3) 1 Basa Nitrogen. Catatan: Gula + Basa Nitrogen TANPA fosfat disebut NUKLEOSIDA.',
          example: 'Jika pada gambar ada 6 pasang basa nitrogen, berarti ada 12 nukleotida (6 di untai kiri + 6 di untai kanan).',
        },
        {
          name: 'Basa Nitrogen Purin (Cincin Ganda)',
          role: 'Basa nitrogen berukuran lebih lebar yang selalu berpasangan dengan pirimidin.',
          locationOrCategory: 'Adenin (A) & Guanin (G)',
          detail: 'Menurut Aturan Chargaff, jumlah total Purin selalu sama dengan Pirimidin ($A + G = T + C$, serta $A = T$ dan $G = C$).',
        },
        {
          name: 'Basa Nitrogen Pirimidin (Cincin Tunggal)',
          role: 'Basa nitrogen bercincin tunggal pasangan purin.',
          locationOrCategory: 'Timin (T) & Sitosin (C) pada DNA',
          detail: 'Pada RNA, basa Timin (T) digantikan oleh URASIL (U).',
        },
        {
          name: 'Ikatan Hidrogen Antarpasangan Basa',
          role: 'Menghubungkan kedua untai DNA di bagian tengah anak tangga double helix.',
          locationOrCategory: 'A = T (2 ikatan H) | G ≡ C (3 ikatan H)',
          detail: 'Adenin (A) selalu berpasangan dengan Timin (T) melalui 2 ikatan hidrogen. Guanin (G) selalu berpasangan dengan Sitosin (C) melalui 3 ikatan hidrogen (lebih kuat diputus).',
        },
      ],
      table: {
        title: 'Tabel Perbedaan Struktur DNA vs RNA',
        headers: ['Pembeda', 'DNA (Deoxyribonucleic Acid)', 'RNA (Ribonucleic Acid)'],
        rows: [
          ['Bentuk Rantai', 'Rantai ganda berpilin (double helix), panjang', 'Rantai tunggal (single strand), pendek'],
          ['Gula Pentosa', 'Deoksiribosa (kurang 1 atom O di C-2)', 'Ribosa'],
          ['Basa Nitrogen', 'Purin (A, G) & Pirimidin (Timin/T, Sitosin/C)', 'Purin (A, G) & Pirimidin (Urasil/U, Sitosin/C)'],
          ['Letak Utama', 'Nukleus (inti sel), mitokondria, kloroplas', 'Nukleus, sitoplasma, ribosom'],
          ['Kadar dalam Sel', 'Tetap (tidak dipengaruhi laju sintesis protein)', 'Berubah-ubah sesuai aktivitas sintesis protein'],
          ['Fungsi Utama', 'Pewarisan sifat & pengendali sintesis protein', 'Pelaksana sintesis protein (mRNA, tRNA, rRNA)'],
        ],
      },
      memorizeNotes: [
        {
          id: 'mem-bab3-dna',
          chapterId: 'bab3',
          topic: 'Struktur DNA',
          title: 'Nukleotida vs Nukleosida & Ikatan Hidrogen Chargaff',
          priority: 'sangat-sering',
          content:
            '1 Nukleotida = Fosfat + Gula Deoksiribosa + Basa Nitrogen. Nukleosida = Gula + Basa (tanpa fosfat). Pasangan Basa: A = T (2 ikatan hidrogen), G ≡ C (3 ikatan hidrogen). Purin = A, G; Pirimidin = T, C (U pada RNA).',
          mnemonic: 'Purin = "AG" (Perak/Ag = cincin 2 berharga) | Ikatan: "AT-2, GC-3" (Aturan 2, Gacoor 3).',
          examTip: 'Sering keluar soal gambar segmen DNA: jumlah nukleotida = jumlah total basa nitrogen (bukan jumlah pasangan!). Jadi 4 pasang basa = 8 nukleotida.',
        },
      ],
    },
    {
      id: 'bab3-replikasi',
      title: '3.3 Replikasi DNA (Hipotesis & Enzim)',
      kisiKisiRef: 'Replikasi DNA',
      summary:
        'Replikasi adalah penggandaan DNA sebelum pembelahan sel (fase S interfase). Dari 3 hipotesis, model SEMIKONSERVATIF terbukti benar melalui eksperimen Meselson-Stahl.',
      bullets: [
        {
          term: '1. Hipotesis Konservatif',
          explanation: 'Rantai ganda DNA induk tetap utuh tidak memisah, lalu terbentuk 1 molekul DNA ganda yang seluruhnya baru.',
        },
        {
          term: '2. Hipotesis Semikonservatif (TERBUKTI BENAR)',
          explanation: 'Kedua untai DNA lama memisah; masing-masing menjadi cetakan bagi untai baru, sehingga setiap DNA anak mengandung 1 untai lama + 1 untai baru.',
        },
        {
          term: '3. Hipotesis Dispersif',
          explanation: 'DNA lama terpotong-potong menjadi segmen pendek lalu tersebar berselang-seling dengan segmen DNA baru pada kedua molekul anak.',
        },
      ],
      components: [
        {
          name: 'Enzim Helikase',
          role: 'Memutus ikatan hidrogen antarbasa nitrogen untuk membuka pilinan rantai ganda DNA.',
          locationOrCategory: 'Garpu Replikasi',
          detail: 'Membentuk "garpu replikasi" (replication fork) sehingga kedua untai cetakan terbuka.',
        },
        {
          name: 'Enzim Primase',
          role: 'Menyintesis primer RNA pendek sebagai titik awal (start) penempelan DNA polimerase.',
          locationOrCategory: 'Inisiasi Replikasi',
          detail: 'DNA polimerase tidak dapat memulai rantai dari nol tanpa ujung 3\'-OH bebas dari primer RNA.',
        },
        {
          name: 'Enzim DNA Polimerase',
          role: 'Memanjangkan untai DNA baru dengan menambahkan nukleotida komplementer hanya dari arah 5\' -> 3\'.',
          locationOrCategory: 'Elongasi (Leading & Lagging Strand)',
          detail: 'Untai cepat (Leading strand) disintesis secara KONTINU searah bukaan garpu. Untai lambat (Lagging strand) disintesis PUTUS-PUTUS membentuk potongan pendek bernama FRAGMEN OKAZAKI.',
        },
        {
          name: 'Enzim DNA Ligase',
          role: 'Menyambungkan (mengelem) fragmen-fragmen Okazaki pada lagging strand menjadi satu untai DNA utuh.',
          locationOrCategory: 'Penyelesaian Replikasi',
          detail: 'Membentuk ikatan fosfodiester antar potongan DNA setelah primer RNA diganti menjadi DNA.',
        },
      ],
      memorizeNotes: [
        {
          id: 'mem-bab3-replikasi',
          chapterId: 'bab3',
          topic: 'Replikasi DNA',
          title: '4 Enzim Replikasi & Arah 5\' -> 3\'',
          priority: 'sangat-sering',
          content:
            'Model benar = SEMIKONSERVATIF. Helikase = membuka pilinan (putus ikatan H). Primase = bikin primer RNA. DNA Polimerase = menyusun DNA baru arah 5\' -> 3\' (leading kontinu, lagging bentuk fragmen Okazaki). DNA Ligase = menyambung fragmen Okazaki.',
          mnemonic: 'He-Pri-Po-Li (Helikase buka, Primase awali, Polimerase bangun, Ligase lem Okazaki).',
        },
      ],
    },
    {
      id: 'bab3-sintesis-protein',
      title: '3.4 Sintesis Protein (Transkripsi & Translasi)',
      kisiKisiRef: 'Sintesis protein',
      summary:
        'Sintesis protein menerjemahkan kode genetik pada DNA menjadi rantai asam amino (polipeptida) melalui dua tahapan: Transkripsi di nukleus dan Translasi di ribosom (sitoplasma).',
      formulaBlock: '\\text{DNA} \\xrightarrow[\\text{Nukleus}]{\\text{Transkripsi (RNA Polimerase)}} \\text{mRNA (Kodon)} \\xrightarrow[\\text{Ribosom}]{\\text{Translasi (tRNA)}} \\text{Polipeptida (Protein)}',
      components: [
        {
          name: 'Tahap 1: Transkripsi (di Nukleus)',
          role: 'Pencetakan rantai tunggal mRNA (duta/kodon) menggunakan cetakan untai DNA template (antisense, 3\' -> 5\').',
          locationOrCategory: 'Inisiasi — Elongasi — Terminasi',
          detail: 'Dikatalisis oleh enzim RNA Polimerase. Aturan pemasangan dari DNA template ke mRNA: A -> U, T -> A, G -> C, C -> G. Trik cepat: urutan mRNA SAMA PERSIS dengan DNA coding/sense (5\' -> 3\'), cukup ganti huruf T menjadi U!',
          example: 'DNA template 3\'-TAC GGC ATT-5\' -> mRNA 5\'-AUG CCG UAA-3\'.',
        },
        {
          name: 'Tahap 2: Translasi (di Ribosom / Sitoplasma)',
          role: 'Penerjemahan tiap 3 basa mRNA (triplet kodon) menjadi urutan asam amino spesifik.',
          locationOrCategory: 'Inisiasi — Elongasi — Terminasi',
          detail: 'Molekul tRNA membawa asam amino dari sitoplasma dan menempelkan ANTIKODON-nya ke kodon mRNA di ribosom. Translasi dimulai pada kodon start AUG (Metionin) dan berhenti saat mencapai kodon stop (UAA, UAG, atau UGA).',
          example: 'Kodon mRNA AUG berpasangan dengan antikodon tRNA UAC (membawa Metionin).',
        },
      ],
      memorizeNotes: [
        {
          id: 'mem-bab3-sintesis',
          chapterId: 'bab3',
          topic: 'Sintesis Protein',
          title: 'Kodon Start, Kodon Stop & Trik Cepat DNA -> mRNA -> tRNA',
          priority: 'kunci-hitungan',
          content:
            'Kodon START = AUG (Metionin). Kodon STOP = UAA, UAG, UGA (tidak mengkode asam amino!). Trik Cepat: mRNA (kodon) = DNA Coding (sense) ganti T jadi U. tRNA (antikodon) = DNA Template (antisense) ganti T jadi U! Membaca tabel asam amino SELALU pakai mRNA (KODON), bukan tRNA!',
          mnemonic: 'Start: "AUGustus mulai" | Stop: "UAA (Ulah Ada Apa), UAG (Ulah Ada Ganguan), UGA (Ulah Ganggu Aku)".',
          examTip: 'JEBAKAN TERBESAR ASAS: Jika soal memberi tabel kodon, JANGAN baca pakai DNA template atau tRNA! Selalu konversi dulu menjadi mRNA (kodon), baru cocokkan dengan tabel asam amino!',
        },
      ],
      examples: [
        {
          id: 'ex-bab3-sintesis',
          title: 'Menerjemahkan Untai DNA Template Menjadi Polipeptida',
          difficulty: 'HOTS / ASAS',
          question:
            'Diketahui sepotong untai DNA template ($3\' \\to 5\'$) memiliki urutan basa: TAC – GGA – CGT – ACC – ATT. Tentukan urutan DNA coding, mRNA (kodon), tRNA (antikodon), serta jumlah asam amino yang terbentuk! (Gunakan: AUG=Met, CCU=Pro, GCA=Ala, UGG=Trp, UAA=Stop).',
          steps: [
            {
              label: 'Langkah 1 — Cari DNA Coding / Sense (komplemen DNA template: A↔T, G↔C)',
              detail: 'DNA template: `TAC - GGA - CGT - ACC - ATT` -> DNA coding ($5\' \\to 3\'$): `ATG - CCT - GCA - TGG - TAA`.',
            },
            {
              label: 'Langkah 2 — Transkripsi ke mRNA / Kodon (dari template: A→U, T→A, G→C, C→G)',
              detail: 'mRNA ($5\' \\to 3\'$): `AUG - CCU - GCA - UGG - UAA`. (Cek trik cepat: sama dengan DNA coding tapi T diganti U!).',
            },
            {
              label: 'Langkah 3 — Cari tRNA / Antikodon (komplemen mRNA: A↔U, G↔C)',
              detail: 'tRNA: `UAC - GGA - CGU - ACC - AUU` (kodon stop UAA tidak diikat tRNA pada translasi nyata, melainkan oleh release factor).',
            },
            {
              label: 'Langkah 4 — Translasi mRNA memakai tabel kodon',
              detail: '`AUG` (Metionin) – `CCU` (Prolin) – `GCA` (Alanin) – `UGG` (Triptofan) – `UAA` (STOP -> translasi berhenti!).',
            },
          ],
          finalAnswer:
            'Polipeptida: Metionin – Prolin – Alanin – Triptofan (terbentuk 4 asam amino, karena kodon ke-5 UAA adalah kodon stop).',
          keyTakeaway: 'Kodon stop (UAA, UAG, UGA) TIDAK dihitung sebagai asam amino! Kamu bisa langsung mencoba urutan DNA lain di Simulator Sintesis Protein di menu Lab Interaktif.',
        },
      ],
    },
  ],
};
