import { ChapterData } from '../types/biology';

export const bab4Data: ChapterData = {
  id: 'bab4',
  number: '04',
  title: 'Pembelahan Sel',
  subtitle: 'Mitosis, Meiosis, Gametogenesis Manusia & Perbedaan Mitosis vs Meiosis',
  tagline: 'Bedah lengkap PMAT mitosis, 5 subfase Profase I (Le-Zi-Pa-Di-Di), serta alur Spermatogenesis dan Oogenesis.',
  kisiKisiItems: [
    'Tahapan pembelahan mitosis (Interfase + PMAT)',
    'Tahapan pembelahan meiosis (Meiosis I & II) dan gametogenesis',
    'Perbedaan pembelahan mitosis dan meiosis',
  ],
  overview:
    'Pembelahan sel menjaga kelangsungan hidup organisme: Mitosis berperan untuk pertumbuhan dan perbaikan jaringan tubuh (menghasilkan 2 sel anakan diploid identik), sedangkan Meiosis terjadi pada organ reproduksi untuk membentuk gamet haploid (4 sel bervariasi genetik) agar jumlah kromosom spesies tetap konstan antar generasi.',
  sections: [
    {
      id: 'bab4-mitosis',
      title: '4.1 Tahapan Pembelahan Mitosis (Interfase & PMAT)',
      kisiKisiRef: 'Tahapan pembelahan mitosis',
      summary:
        'Sebelum membelah secara mitosis, sel melewati INTERFASE (fase persiapan terpanjang: $G_1$ pertumbuhan sel, $S$ replikasi/penggandaan DNA, $G_2$ persiapan organel & protein spindel), kemudian masuk ke 4 fase mitosis (PMAT) dan sitokinesis.',
      diagramId: 'cell-division',
      components: [
        {
          name: 'Interfase (G1 — S — G2)',
          role: 'Fase persiapan metabolisme dan penggandaan materi genetik sebelum pembelahan inti.',
          locationOrCategory: 'Pra-Mitosis (~90% siklus sel)',
          detail: 'Fase $G_1$: pertumbuhan ukuran sel dan sintesis organel. Fase $S$ (Sintesis): REPLIKASI DNA berlangsung sehingga tiap kromosom mengganda menjadi 2 kromatid saudara. Fase $G_2$: pembentukan protein tubulin untuk benang spindel.',
        },
        {
          name: '1. Profase',
          role: 'Pemadatan kromatin menjadi kromosom dan pembongkaran membran inti.',
          locationOrCategory: 'Fase P — Mitosis',
          detail: 'Benang kromatin memendek & menebal menjadi kromosom (masing-masing terdiri atas 2 kromatid saudara di sentromer). Membran inti & nukleolus menghilang; sentriol bergerak ke kutub berlawanan membentuk benang spindel.',
        },
        {
          name: '2. Metafase',
          role: 'Penjajaran kromosom tepat di bidang tengah (ekuator) sel.',
          locationOrCategory: 'Fase M — Mitosis',
          detail: 'Benang spindel melekat pada kinetokor sentromer dan mengatur seluruh kromosom berjajar rapi pada SATU baris di bidang ekuator (pelat metafase). Fase paling mudah mengamati bentuk & jumlah kromosom.',
        },
        {
          name: '3. Anafase',
          role: 'Pemisahan kromatid saudara menuju kutub yang berlawanan.',
          locationOrCategory: 'Fase A — Mitosis',
          detail: 'Sentromer membelah; benang spindel memendek menarik KROMATID SAUDARA ke dua kutub berlawanan sehingga tiap kutub mendapat salinan genetik identik.',
        },
        {
          name: '4. Telofase & Sitokinesis',
          role: 'Pembentukan kembali dua inti sel dan pembelahan sitoplasma menjadi 2 sel anak diploid (2n).',
          locationOrCategory: 'Fase T — Mitosis',
          detail: 'Kromatid tiba di kutub lalu mengurai kembali menjadi benang kromatin, membran inti & nukleolus muncul kembali. Diikuti SITOKINESIS: pada sel hewan membentuk lekukan pembelahan (cleavage furrow), pada sel tumbuhan membentuk pelat sel (cell plate). Hasil: 2 sel anakan diploid ($2n$) identik induk.',
        },
      ],
      memorizeNotes: [
        {
          id: 'mem-bab4-mitosis',
          chapterId: 'bab4',
          topic: 'Mitosis',
          title: 'Kata Kunci Gambar Setiap Fase PMAT Mitosis',
          priority: 'sangat-sering',
          content:
            'Pro = Padat (kromatin memadat, inti melebur). Meta = Middle/Tengah (berjajar di ekuator). Ana = Apart/Berpisah (kromatid ditarik ke kutub berlawanan). Telo = Two/Terbentuk dua inti baru + sitokinesis. Replikasi DNA terjadi pada FASE S INTERFASE (bukan profase!).',
          mnemonic: 'P-M-A-T = Padat — Middle — Apart — Two.',
          examTip: 'Jika gambar menunjukkan kromosom berjajar rapi di tengah = Metafase. Jika ditarik menjauh ke kiri-kanan = Anafase.',
        },
      ],
    },
    {
      id: 'bab4-meiosis',
      title: '4.2 Pembelahan Meiosis (I & II) dan Gametogenesis',
      kisiKisiRef: 'Tahapan pembelahan meiosis (gametogenesis)',
      summary:
        'Meiosis berlangsung dua kali pembelahan berturut-turut (Meiosis I dan Meiosis II) TANPA replikasi DNA di antaranya, sehingga mereduksi jumlah kromosom dari diploid ($2n$) menjadi haploid ($n$) dan menghasilkan 4 sel gamet bervariasi genetik.',
      components: [
        {
          name: 'Profase I — 5 Subfase (Le-Zi-Pa-Di-Di)',
          role: 'Tahap paling krusial tempat terjadinya sinapsis kromosom homolog dan pindah silang (crossing over).',
          locationOrCategory: 'Meiosis I (Pembelahan Reduksi)',
          detail:
            '(1) LEPTOTEN: benang kromatin menebal menjadi kromosom. (2) ZIGOTEN: kromosom homolog saling berpasangan (sinapsis) membentuk bivalen. (3) PAKITEN: terbentuk TETRAD (4 kromatid) dan terjadi PINDAH SILANG (crossing over) pertukaran segmen DNA yang menciptakan variasi genetik! (4) DIPLOTEN: kromosom homolog mulai menjauh, tampak titik persilangan bernama KIASMA. (5) DIAKINESIS: membran inti & nukleolus menghilang, benang spindel siap.',
        },
        {
          name: 'Metafase I — Anafase I — Telofase I',
          role: 'Memisahkan pasangan KROMOSOM HOMOLOG sehingga jumlah kromosom berkurang setengahnya ($2n \\to n$).',
          locationOrCategory: 'Meiosis I',
          detail:
            'Metafase I: pasangan kromosom homolog (tetrad) berjajar berhadapan di bidang ekuator. Anafase I: KROMOSOM HOMOLOG berpisah ke kutub berlawanan (INGAT: kromatid saudara BELUM berpisah!). Telofase I: terbentuk 2 sel anak haploid ($n$).',
        },
        {
          name: 'Meiosis II (Profase II — Metafase II — Anafase II — Telofase II)',
          role: 'Memisahkan KROMATID SAUDARA (mekanisme mirip mitosis) sehingga total terbentuk 4 sel anak haploid ($n$).',
          locationOrCategory: 'Meiosis II',
          detail:
            'Pada Anafase II barulah sentromer membelah dan kromatid saudara berpisah ke kutub berlawanan. Akhir Telofase II + sitokinesis menghasilkan 4 sel anakan haploid ($n$) yang tidak identik.',
        },
        {
          name: 'Spermatogenesis (di Testis)',
          role: 'Proses pembentukan sel sperma pada laki-laki.',
          locationOrCategory: 'Gametogenesis Pria (Hasil: 4 Fungsional)',
          detail:
            'Spermatogonium ($2n$) $\\xrightarrow{\\text{mitosis}}$ Spermatosit primer ($2n$) $\\xrightarrow{\\text{Meiosis I}}$ 2 Spermatosit sekunder ($n$) $\\xrightarrow{\\text{Meiosis II}}$ 4 Spermatid ($n$) $\\xrightarrow{\\text{spermiogenesis/diferensiasi}}$ 4 Spermatozoa fungsional ($n$).',
        },
        {
          name: 'Oogenesis (di Ovarium)',
          role: 'Proses pembentukan sel telur (ovum) pada perempuan.',
          locationOrCategory: 'Gametogenesis Wanita (Hasil: 1 Ovum + 3 Badan Polar)',
          detail:
            'Oogonium ($2n$) $\\xrightarrow{\\text{mitosis}}$ Oosit primer ($2n$) $\\xrightarrow{\\text{Meiosis I}}$ 1 Oosit sekunder ($n$) + 1 Badan polar I ($n$) $\\xrightarrow{\\text{Meiosis II}}$ 1 Ootid/Ovum fungsional ($n$) + 3 Badan polar (mengalami degenerasi). Pembagian sitoplasma tidak merata agar ovum kaya cadangan makanan.',
        },
      ],
      memorizeNotes: [
        {
          id: 'mem-bab4-profase1',
          chapterId: 'bab4',
          topic: 'Meiosis I',
          title: '5 Subfase Profase I & Pindah Silang (Crossing Over)',
          priority: 'sangat-sering',
          content:
            'Urutan Profase I: Leptoten (menebal) -> Zigoten (sinapsis homolog) -> Pakiten (tetrad & PINDAH SILANG / crossing over) -> Diploten (kiasma) -> Diakinesis (membran inti hilang). Pemisahan kromosom HOMOLOG = Anafase I; pemisahan KROMATID SAUDARA = Anafase II.',
          mnemonic: 'LE-ZI-PA-DI-DI: "LEmbut ZIg-zag PAkai DIsiplin DIri" (Leptoten – Zigoten – Pakiten – Diploten – Diakinesis). PAkiten = Pindah silang (sama-sama huruf P!).',
          examTip: 'Jebakan gambar Anafase I vs Anafase Mitosis/II: di Anafase I, yang ditarik ke kutub masih berbentuk huruf X (2 kromatid utuh); di Anafase Mitosis/II, yang ditarik berbentuk huruf V/I tunggal (1 kromatid).',
        },
        {
          id: 'mem-bab4-gametogenesis',
          chapterId: 'bab4',
          topic: 'Gametogenesis',
          title: 'Ploidi (2n vs n) & Jumlah Sel Fungsional Gametogenesis',
          priority: 'jebakan-soal',
          content:
            'Yang masih DIPLOID (2n): Spermatogonium, Spermatosit PRIMER, Oogonium, Oosit PRIMER. Yang sudah HAPLOID (n): mulai dari Spermatosit SEKUNDER, Oosit SEKUNDER, Badan Polar, Spermatid, Sperma, Ovum! Spermatogenesis = 4 sperma fungsional; Oogenesis = 1 ovum fungsional + 3 badan polar.',
          mnemonic: 'Gonium & Primer = 2n (Diploid) | Mulai Sekunder ke bawah = n (Haploid)!',
        },
      ],
    },
    {
      id: 'bab4-perbedaan',
      title: '4.3 Perbedaan Pembelahan Mitosis dan Meiosis',
      kisiKisiRef: 'Perbedaan pembelahan mitosis dan meiosis',
      summary:
        'Tabel perbandingan ini adalah sumber soal pilihan ganda paling konsisten di setiap ASAS Biologi XII. Hafalkan keenam pembeda utamanya.',
      table: {
        title: 'Tabel Pembeda Lengkap Mitosis vs Meiosis',
        headers: ['Aspek Pembeda', 'Mitosis', 'Meiosis'],
        rows: [
          ['Tempat Terjadi', 'Sel tubuh (sel somatis)', 'Sel kelamin / organ reproduksi (gonad: testis & ovarium)'],
          ['Tujuan Utama', 'Pertumbuhan, perbanyakan sel, dan regenerasi sel rusak', 'Pembentukan sel gamet & menjaga jumlah kromosom spesies tetap'],
          ['Jumlah Pembelahan', '1 kali pembelahan (PMAT)', '2 kali pembelahan berturut-turut (Meiosis I dan Meiosis II)'],
          ['Jumlah Sel Anakan', '2 sel anakan', '4 sel anakan'],
          ['Sifat Kromosom Anakan', 'Diploid (2n), IDENTIK secara genetik dengan induk', 'Haploid (n), BERVARIASI (tidak identik dengan induk)'],
          ['Pindah Silang (Crossing Over)', 'Tidak terjadi', 'Terjadi pada Profase I (subfase Pakiten)'],
        ],
      },
      memorizeNotes: [
        {
          id: 'mem-bab4-perbedaan',
          chapterId: 'bab4',
          topic: 'Mitosis vs Meiosis',
          title: 'Ringkasan 1 Detik Mitosis vs Meiosis',
          priority: 'sangat-sering',
          content:
            'Mitosis: Somatis, 1x belah -> 2 sel 2n identik, tanpa crossing over. Meiosis: Gonad, 2x belah -> 4 sel n bervariasi, ada crossing over di Pakiten.',
        },
      ],
      examples: [
        {
          id: 'ex-bab4-gametogenesis',
          title: 'Menentukan Fase Pembelahan & Ploidi pada Diagram Oogenesis',
          difficulty: 'Sedang',
          question:
            'Pada bagan oogenesis manusia ($2n = 46$), sebuah Oosit Primer membelah membentuk Oosit Sekunder dan Badan Polar I. Pembelahan apakah yang terjadi pada tahap tersebut, dan berapakah jumlah kromosom pada Oosit Sekunder?',
          steps: [
            {
              label: 'Identifikasi transisi Oosit Primer -> Oosit Sekunder',
              detail: 'Oogonium ($2n$) bermitosis menjadi Oosit Primer ($2n$). Perubahan Oosit Primer menjadi Oosit Sekunder + Badan Polar I adalah tahap MEIOSIS I (pembelahan reduksi).',
            },
            {
              label: 'Hitung jumlah kromosom haploid (n)',
              detail: 'Karena terjadi reduksi pada Meiosis I, jumlah kromosom berkurang setengah dari $2n = 46$ menjadi $n = 23$ kromosom ($22A + X$).',
            },
          ],
          finalAnswer: 'Terjadi pembelahan Meiosis I, dan Oosit Sekunder bersifat haploid ($n = 23$ kromosom).',
          keyTakeaway: 'Semua tahapan "Primer -> Sekunder" pada spermatogenesis maupun oogenesis adalah Meiosis I (reduksi $2n \\to n$).',
        },
      ],
    },
  ],
};
