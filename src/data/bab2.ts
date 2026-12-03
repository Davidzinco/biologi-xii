import { ChapterData } from '../types/biology';

export const bab2Data: ChapterData = {
  id: 'bab2',
  number: '02',
  title: 'Metabolisme',
  subtitle: 'Enzim, Katabolisme (Respirasi Aerob & Anaerob) & Anabolisme (Fotosintesis)',
  tagline: 'Bedah tuntas struktur & mekanisme enzim, hitungan ATP respirasi sel, hingga reaksi terang-gelap fotosintesis.',
  kisiKisiItems: [
    'Struktur enzim / komponen enzim',
    'Sifat kerja enzim (gambar, grafik, data percobaan)',
    'Mekanisme kerja enzim (Lock and Key vs Induced Fit)',
    'Faktor yang memengaruhi kerja enzim & Percobaan Katalase',
    'Katabolisme: Respirasi aerob & anaerob (fermentasi)',
    'Anabolisme: Fotosintesis (Reaksi Terang & Gelap) & Percobaan Ingenhousz',
  ],
  overview:
    'Metabolisme adalah seluruh reaksi kimia di dalam sel makhluk hidup yang dikatalisis oleh enzim. Metabolisme terbagi menjadi Katabolisme (pemecahan molekul kompleks menjadi sederhana sambil menghasilkan energi/ATP, misal respirasi) dan Anabolisme (penyusunan molekul sederhana menjadi kompleks dengan menyerap energi, misal fotosintesis).',
  sections: [
    {
      id: 'bab2-enzim-struktur',
      title: '2.1 Struktur, Sifat & Mekanisme Kerja Enzim',
      kisiKisiRef: 'Struktur enzim, Sifat kerja enzim, Mekanisme kerja enzim',
      summary:
        'Enzim lengkap yang aktif disebut HOLOENZIM. Memahami bedah komponen holoenzim, kurva energi aktivasi, serta dua teori pengikatan substrat adalah kunci utama soal gambar dan grafik pada Bab Metabolisme.',
      components: [
        {
          name: 'Holoenzim (Enzim Lengkap)',
          role: 'Kesatuan enzim aktif yang siap mengkatalisis substrat.',
          locationOrCategory: 'Struktur Enzim',
          detail: 'Tersusun atas gabungan bagian protein (Apoenzim) dan bagian non-protein (Kofaktor). Tanpa kofaktornya, apoenzim tidak dapat bekerja aktif.',
          example: 'Holoenzim = Apoenzim + Kofaktor.',
        },
        {
          name: 'Apoenzim',
          role: 'Bagian PROTEIN dari enzim yang menentukan spesifisitas substrat.',
          locationOrCategory: 'Komponen Protein',
          detail: 'Bersifat termolabil (mudah rusak/denaturasi bila dipanaskan berlebih atau terkena pH ekstrem). Di bagian inilah terdapat sisi aktif tempat substrat menempel.',
        },
        {
          name: 'Kofaktor — Ion Anorganik',
          role: 'Logam/ion anorganik pembantu aktivasi sisi aktif enzim.',
          locationOrCategory: 'Komponen Non-Protein',
          detail: 'Berikatan sementara dengan enzim untuk menstabilkan muatan atau membantu pengikatan substrat.',
          example: '$\\text{Mg}^{2+}$, $\\text{Fe}^{2+}$, $\\text{Zn}^{2+}$, $\\text{Cu}^{2+}$.',
        },
        {
          name: 'Kofaktor — Koenzim',
          role: 'Senyawa ORGANIK non-protein yang terikat LONGGAR pada apoenzim.',
          locationOrCategory: 'Komponen Non-Protein',
          detail: 'Berfungsi sebagai pembawa elektron, atom hidrogen, atau gugus kimia tertentu selama reaksi berlangsung.',
          example: '$\\text{NAD}^+$, $\\text{FAD}$, $\\text{NADP}^+$, Koenzim A, dan turunan Vitamin B.',
        },
        {
          name: 'Kofaktor — Gugus Prostetik',
          role: 'Senyawa organik/anorganik yang terikat KUAT (permanen/kovalen) pada apoenzim.',
          locationOrCategory: 'Komponen Non-Protein',
          detail: 'Tidak mudah lepas dari protein enzim selama reaksi kimia berlangsung.',
          example: 'Gugus heme (mengandung Fe) pada enzim katalase, peroksidase, dan sitokrom.',
        },
        {
          name: 'Sisi Aktif & Sisi Alosterik',
          role: 'Sisi aktif tempat menempelnya substrat; sisi alosterik tempat menempelnya inhibitor non-kompetitif.',
          locationOrCategory: 'Topografi Enzim',
          detail: 'Pada teori Lock and Key, sisi aktif bersifat kaku dan pas persis dengan substrat. Pada teori Induced Fit, sisi aktif fleksibel dan menyesuaikan bentuk saat substrat menempel.',
        },
      ],
      bullets: [
        {
          term: 'Biokatalisator (Menurunkan Energi Aktivasi / $E_a$)',
          explanation: 'Enzim mempercepat laju reaksi dengan MENURUNKAN energi aktivasi ($E_a$) tanpa ikut habis bereaksi. Pada grafik energi, puncak bukit dengan enzim lebih rendah daripada tanpa enzim, namun energi awal substrat & energi akhir produk tetap sama.',
        },
        {
          term: 'Bekerja Spesifik (Khas)',
          explanation: 'Satu jenis enzim hanya mengkatalisis satu jenis substrat tertentu (misal amilase hanya memecah amilum, katalase hanya memecah $\\text{H}_2\\text{O}_2$).',
        },
        {
          term: 'Bekerja Bolak-Balik (Reversibel)',
          explanation: 'Enzim dapat menguraikan substrat menjadi produk sekaligus menyusun kembali produk menjadi substrat (misal lipase mengurai lemak menjadi asam lemak + gliserol dan sebaliknya).',
        },
        {
          term: 'Dibutuhkan Sedikit & Termolabil',
          explanation: 'Karena tidak ikut habis bereaksi, enzim bisa dipakai berulang kali dalam jumlah sedikit, tetapi sangat peka terhadap suhu tinggi dan pH ekstrem.',
        },
      ],
      diagramId: 'enzyme-energy-mechanism',
      memorizeNotes: [
        {
          id: 'mem-bab2-holoenzim',
          chapterId: 'bab2',
          topic: 'Komponen Enzim',
          title: 'Bagan Holoenzim & Pembeda Koenzim vs Gugus Prostetik',
          priority: 'sangat-sering',
          content:
            'Holoenzim = Apoenzim (protein, termolabil) + Kofaktor (non-protein: Ion anorganik [Mg2+, Fe2+], Koenzim [organik, ikatan LONGGAR, misal NAD+, FAD, Vit B], Gugus Prostetik [ikatan KUAT, misal heme]).',
          mnemonic: 'KO-LO (Koenzim Longgar) | PRO-KU (Prostetik Kuat).',
          examTip: 'Jika soal menanyakan sifat grafik energi aktivasi: enzim HANYA menurunkan puncak $E_a$, TIDAK mengubah total energi produk maupun substrat!',
        },
        {
          id: 'mem-bab2-mekanisme',
          chapterId: 'bab2',
          topic: 'Mekanisme Kerja Enzim',
          title: 'Lock and Key vs Induced Fit',
          priority: 'sangat-sering',
          content:
            'Lock and Key (Emil Fischer): sisi aktif KAKU, bentuk pas persis sejak awal. Induced Fit (Koshland): sisi aktif FLEKSIBEL, menyesuaikan bentuk setelah berikatan dengan substrat.',
          mnemonic: 'Lock = Kaku (Kunci besi kaku) | Induced = Fleksibel (Sarung tangan karet menyesuaikan jari).',
        },
      ],
    },
    {
      id: 'bab2-enzim-faktor',
      title: '2.2 Faktor Kerja Enzim & Percobaan Katalase',
      kisiKisiRef: 'Faktor-faktor yang memengaruhi kerja enzim (percobaan tentang enzim)',
      summary:
        'Kerja enzim sangat sensitif terhadap suhu, pH, konsentrasi enzim, konsentrasi substrat, dan keberadaan inhibitor. Percobaan laboratorium yang hampir pasti keluar di ASAS adalah Percobaan Enzim Katalase (Ekstrak Hati + $\\text{H}_2\\text{O}_2$).',
      formulaBlock: '2\\text{H}_2\\text{O}_2 \\xrightarrow{\\text{enzim katalase}} 2\\text{H}_2\\text{O} + \\text{O}_2 \\text{ (gelembung gas)}',
      components: [
        {
          name: 'Suhu (Inaktif vs Denaturasi)',
          role: 'Memengaruhi energi kinetik tumbukan dan kestabilan struktur protein enzim.',
          locationOrCategory: 'Faktor Kerja Enzim',
          detail:
            'Suhu optimum enzim tubuh manusia sekitar $30^\\circ\\text{C} - 40^\\circ\\text{C}$. Suhu terlalu RENDAH ($0^\\circ\\text{C}$) membuat enzim INAKTIF sementara (bisa aktif lagi jika dihangatkan). Suhu terlalu TINGGI ($>55^\\circ\\text{C}$) menyebabkan DENATURASI permanen (struktur 3D protein rusak).',
        },
        {
          name: 'Derajat Keasaman (pH)',
          role: 'Memengaruhi muatan asam amino di sisi aktif enzim.',
          locationOrCategory: 'Faktor Kerja Enzim',
          detail:
            'Tiap enzim punya pH optimum khas: Pepsin lambung ($\\text{pH} \\approx 2$, asam), Amilase/Ptialin mulut & Katalase hati ($\\text{pH} \\approx 7$, netral), Tripsin usus halus ($\\text{pH} \\approx 8$, basa). pH ekstrem menyebabkan denaturasi.',
        },
        {
          name: 'Konsentrasi Enzim & Konsentrasi Substrat',
          role: 'Menentukan frekuensi terbentuknya kompleks enzim-substrat.',
          locationOrCategory: 'Faktor Kerja Enzim',
          detail:
            'Penambahan konsentrasi enzim terus mempercepat reaksi secara linear (jika substrat berlebih). Penambahan substrat mempercepat reaksi hingga mencapai TITIK JENUH ($V_{max}$, grafik mendatar) karena seluruh sisi aktif enzim sudah penuh terpakai.',
        },
        {
          name: 'Inhibitor Kompetitif vs Non-Kompetitif',
          role: 'Zat penghambat yang menurunkan kecepatan katalisis enzim.',
          locationOrCategory: 'Faktor Kerja Enzim',
          detail:
            'Inhibitor KOMPETITIF bentuknya mirip substrat dan bersaing masuk ke SISI AKTIF -> BISA diatasi dengan menambah konsentrasi substrat. Inhibitor NON-KOMPETITIF menempel di SISI ALOSTERIK sehingga bentuk sisi aktif berubah -> TIDAK bisa diatasi meski substrat ditambah.',
          example: 'Kompetitif: asam malonat menghambat suksinat dehidrogenase. Non-kompetitif: ion logam berat ($\\text{Hg}^{2+}$, $\\text{Pb}^{2+}$) dan sianida.',
        },
      ],
      diagramId: 'katalase-lab',
      table: {
        title: 'Interpretasi Data Percobaan Enzim Katalase (Ekstrak Hati + H2O2)',
        headers: ['Perlakuan Tabung', 'Gelembung Gas (O2)', 'Nyala Bara Api', 'Alasan Biologis'],
        rows: [
          ['Netral (pH 7) + Suhu Ruang (37°C)', '+++ (Sangat banyak)', '+++ (Menyala terang)', 'Enzim katalase bekerja pada suhu & pH optimumnya'],
          ['Ditambah Asam (HCl)', '- / + (Sangat sedikit)', '- (Mati)', 'pH terlalu asam merusak/mendenaturasi enzim katalase'],
          ['Ditambah Basa (NaOH)', '- / + (Sangat sedikit)', '- (Mati)', 'pH terlalu basa mendenaturasi enzim katalase'],
          ['Dipanaskan / Dididihkan (>60°C)', '- (Tidak ada)', '- (Mati)', 'Suhu tinggi menyebabkan denaturasi permanen pada apoenzim'],
          ['Didinginkan / Es (0°C)', '+ (Sedikit/lambat)', '- / + (Redup)', 'Enzim inaktif sementara (energi kinetik rendah), belum rusak permanen'],
        ],
        footnote: 'Indikator: Gelembung gas membuktikan terbentuknya O2; nyala bara api membuktikan sifat oksigen yang membantu pembakaran.',
      },
      memorizeNotes: [
        {
          id: 'mem-bab2-katalase',
          chapterId: 'bab2',
          topic: 'Percobaan Katalase & Inhibitor',
          title: 'Aturan Emas Suhu, pH & Inhibitor',
          priority: 'jebakan-soal',
          content:
            'Dingin = INAKTIF (bisa pulih). Panas / HCl / NaOH = DENATURASI (rusak permanen). Inhibitor KOMPETITIF (sisi aktif) = bisa diatasi tambah substrat. NON-KOMPETITIF (sisi alosterik) = tidak bisa diatasi.',
          mnemonic: 'Pepsin-2 (Asam), Amilase/Katalase-7 (Netral), Tripsin-8 (Basa) -> "PAT = 2-7-8".',
          examTip: 'Pada tabel percobaan katalase, ekstrak HATI selalu menghasilkan gelembung jauh lebih banyak dari jantung/kentang karena hati adalah organ detoksifikasi kaya peroksisom (sumber enzim katalase).',
        },
      ],
    },
    {
      id: 'bab2-katabolisme',
      title: '2.3 Katabolisme: Respirasi Aerob & Anaerob (Fermentasi)',
      kisiKisiRef: 'Respirasi aerob & Respirasi anaerob/Fermentasi',
      summary:
        'Respirasi sel memecah glukosa ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) untuk menghasilkan energi ATP. Respirasi aerob membutuhkan $\\text{O}_2$ (4 tahap, 36–38 ATP), sedangkan anaerob/fermentasi berlangsung tanpa $\\text{O}_2$ di sitoplasma (hanya 2 ATP).',
      formulaBlock: '\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\longrightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + 36\\text{ atau }38\\text{ ATP}',
      table: {
        title: 'Ringkasan 4 Tahap Respirasi Aerob (Per 1 Molekul Glukosa)',
        headers: ['Tahapan', 'Tempat Terjadi', 'Bahan Masuk (Substrat)', 'Hasil Akhir'],
        rows: [
          ['1. Glikolisis', 'Sitoplasma (sitosol)', '1 Glukosa (6C)', '2 Asam Piruvat (3C), 2 ATP, 2 NADH'],
          ['2. Dekarboksilasi Oksidatif (DO)', 'Matriks mitokondria', '2 Asam Piruvat (3C)', '2 Asetil-KoA (2C), 2 CO2, 2 NADH'],
          ['3. Siklus Krebs', 'Matriks mitokondria', '2 Asetil-KoA (2C)', '4 CO2, 2 ATP, 6 NADH, 2 FADH2'],
          ['4. Sistem Transpor Elektron (STE)', 'Krista (membran dalam mitokondria)', '10 NADH, 2 FADH2, 6 O2', '6 H2O, 34 ATP (teoritis)'],
        ],
        footnote: 'Konversi standar soal SMA: 1 NADH = 3 ATP, 1 FADH2 = 2 ATP. Total = 4 ATP langsung + (10×3) + (2×2) = 38 ATP (prokariotik) atau 36 ATP bersih (eukariotik, dikurangi 2 ATP untuk transpor 2 NADH glikolisis ke mitokondria).',
      },
      components: [
        {
          name: 'Glikolisis (Tahap 1)',
          role: 'Memecah glukosa berkarbon 6 menjadi 2 molekul asam piruvat berkarbon 3.',
          locationOrCategory: 'Sitoplasma',
          detail: 'Dapat berlangsung baik ada maupun tanpa oksigen. Menghasilkan 4 ATP kotor - 2 ATP investasi = 2 ATP bersih + 2 NADH + 2 Asam Piruvat.',
        },
        {
          name: 'Dekarboksilasi Oksidatif (Tahap 2)',
          role: 'Reaksi transisi mengubah asam piruvat (3C) menjadi Asetil-KoA (2C) dengan melepas $\\text{CO}_2$.',
          locationOrCategory: 'Matriks Mitokondria',
          detail: 'Tiap 1 piruvat melepas 1 $\\text{CO}_2$ dan membentuk 1 NADH. Karena ada 2 piruvat dari 1 glukosa, hasilnya: 2 Asetil-KoA, 2 $\\text{CO}_2$, 2 NADH (tidak menghasilkan ATP langsung).',
        },
        {
          name: 'Siklus Krebs / Asam Sitrat (Tahap 3)',
          role: 'Mengoksidasi tuntas Asetil-KoA menjadi $\\text{CO}_2$ dan memanen elektron berenergi tinggi (NADH & $\\text{FADH}_2$).',
          locationOrCategory: 'Matriks Mitokondria',
          detail: 'Berputar 2 kali per 1 glukosa. Total hasil: 4 $\\text{CO}_2$, 2 ATP (GTP), 6 NADH, dan 2 $\\text{FADH}_2$.',
        },
        {
          name: 'Sistem Transpor Elektron & Kemiosmosis (Tahap 4)',
          role: 'Mengubah energi elektron dari NADH & $\\text{FADH}_2$ menjadi ATP dalam jumlah terbesar.',
          locationOrCategory: 'Krista (Membran Dalam Mitokondria)',
          detail: 'Oksigen ($\\text{O}_2$) bertindak sebagai AKSEPTOR ELEKTRON TERAKHIR yang menangkap elektron dan $H^+$ membentuk air ($6\\text{H}_2\\text{O}$). Menghasilkan 34 ATP.',
        },
        {
          name: 'Fermentasi Alkohol (Anaerob)',
          role: 'Pemecahan glukosa tanpa $\\text{O}_2$ oleh ragi (Saccharomyces cerevisiae) menghasilkan etanol dan gas $\\text{CO}_2$.',
          locationOrCategory: 'Sitoplasma (2 ATP)',
          detail: 'Alur: Glukosa $\\to$ 2 Asam Piruvat $\\to$ 2 Asetaldehida + $2\\text{CO}_2$ $\\to$ 2 Etanol ($\\text{C}_2\\text{H}_5\\text{OH}$) + 2 ATP. Menghasilkan gelembung $\\text{CO}_2$ (membuat adonan roti mengembang).',
        },
        {
          name: 'Fermentasi Asam Laktat (Anaerob)',
          role: 'Pemecahan glukosa tanpa $\\text{O}_2$ pada sel otot kelelahan & bakteri Lactobacillus.',
          locationOrCategory: 'Sitoplasma (2 ATP)',
          detail: 'Alur: Glukosa $\\to$ 2 Asam Piruvat $\\to$ 2 Asam Laktat ($\\text{C}_3\\text{H}_6\\text{O}_3$) + 2 ATP. TIDAK menghasilkan $\\text{CO}_2$! Penumpukan asam laktat memicu pegal/kram otot.',
        },
      ],
      memorizeNotes: [
        {
          id: 'mem-bab2-aerob',
          chapterId: 'bab2',
          topic: 'Respirasi Aerob',
          title: 'Tempat, Hasil & Hitungan ATP Respirasi Aerob',
          priority: 'kunci-hitungan',
          content:
            'Tempat: Glikolisis (Sitoplasma) -> DO (Matriks) -> Krebs (Matriks) -> STE (Krista). Akseptor elektron terakhir di STE = Oksigen (O2) membentuk H2O. Konversi SMA: 1 NADH = 3 ATP, 1 FADH2 = 2 ATP -> 38 ATP (prokariotik) / 36 ATP (eukariotik).',
          mnemonic: 'Tempat: "Si-Ma-Ma-Kris" (Sitoplasma, Matriks, Matriks, Krista). Hasil CO2: DO (2) + Krebs (4) = 6 CO2.',
          examTip: 'Tahap yang paling banyak menghasilkan ATP = STE (34 ATP). Tahap yang TIDAK menghasilkan ATP langsung = DO. Tahap yang TIDAK menghasilkan CO2 = Glikolisis & STE.',
        },
        {
          id: 'mem-bab2-fermentasi',
          chapterId: 'bab2',
          topic: 'Respirasi Anaerob',
          title: 'Pembeda Kunci Fermentasi Alkohol vs Asam Laktat',
          priority: 'sangat-sering',
          content:
            'Keduanya terjadi di SITOPLASMA dan hanya menghasilkan 2 ATP. Fermentasi ALKOHOL (ragi/tapai/roti) menghasilkan Etanol + 2 CO2 (lewat senyawa antara Asetaldehida). Fermentasi ASAM LAKTAT (otot/yogurt) menghasilkan Asam Laktat TANPA CO2.',
          mnemonic: 'Alkohol Ada CO2 (roti mengembang) | Laktat Langsung tanpa CO2 (otot pegal).',
        },
      ],
      examples: [
        {
          id: 'ex-bab2-atp',
          title: 'Menghitung Total ATP & CO2 dari 3 Molekul Glukosa',
          difficulty: 'Sedang',
          question:
            'Jika 3 molekul glukosa mengalami respirasi aerob sempurna di dalam sel otot manusia (eukariotik), hitunglah jumlah molekul $\\text{CO}_2$ yang dilepaskan pada Siklus Krebs dan total ATP bersih yang dihasilkan!',
          steps: [
            {
              label: 'Ingat rasio per 1 molekul glukosa',
              detail: 'Pada Siklus Krebs, 1 glukosa menghasilkan $4\\text{CO}_2$. Total ATP bersih sel eukariotik = 36 ATP per glukosa (38 ATP dikurangi 2 ATP transpor NADH sitoplasma).',
            },
            {
              label: 'Kalikan dengan jumlah glukosa (3 molekul)',
              detail: '$\\text{CO}_2$ di Siklus Krebs = $3 \\times 4 = 12\\text{ molekul CO}_2$. Total ATP bersih = $3 \\times 36 = 108\\text{ ATP}$.',
            },
          ],
          finalAnswer: '$12\\text{ molekul CO}_2$ pada Siklus Krebs dan $108\\text{ ATP}$ bersih.',
          keyTakeaway: 'Selalu cek apakah soal menyebut sel EUKARIOTIK (36 ATP) atau PROKARIOTIK (38 ATP), dan apakah menanyakan $\\text{CO}_2$ total (6/glukosa) atau khusus Siklus Krebs (4/glukosa).',
        },
      ],
    },
    {
      id: 'bab2-anabolisme',
      title: '2.4 Anabolisme: Fotosintesis & Percobaan Ingenhousz',
      kisiKisiRef: 'Fotosintesis (Reaksi Terang & Reaksi Gelap) dan Percobaan Ingenhousz',
      summary:
        'Fotosintesis menyusun glukosa dari $\\text{CO}_2$ dan $\\text{H}_2\\text{O}$ menggunakan energi cahaya matahari di kloroplas. Reaksi terang terjadi di grana/tilakoid (membuat ATP, NADPH, $\\text{O}_2$), lalu dipakai reaksi gelap di stroma (membuat glukosa).',
      formulaBlock: '6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{cahaya, klorofil}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2',
      diagramId: 'photosynthesis-ingenhousz',
      table: {
        title: 'Perbandingan Lengkap Reaksi Terang vs Reaksi Gelap (Siklus Calvin)',
        headers: ['Aspek Pembeda', 'Reaksi Terang', 'Reaksi Gelap (Siklus Calvin)'],
        rows: [
          ['Tempat Terjadi', 'Grana (membran tilakoid kloroplas)', 'Stroma kloroplas'],
          ['Bahan Masuk (Input)', 'Cahaya matahari, H2O, ADP, NADP+', 'CO2, ATP, dan NADPH (kiriman reaksi terang)'],
          ['Proses Utama', 'Fotolisis air (H2O -> 2H+ + 2e- + 1/2 O2), Fotofosforilasi Siklik (PS I/P700 -> ATP) & Nonsiklik (PS II/P680 & PS I/P700 -> ATP, NADPH, O2)', '1) Fiksasi: CO2 diikat RuBP oleh enzim Rubisco -> 3-PGA. 2) Reduksi: 3-PGA -> PGAL (G3P) pakai ATP & NADPH. 3) Regenerasi: sisa PGAL -> RuBP pakai ATP'],
          ['Hasil Akhir (Output)', 'O2 (dilepas ke udara), ATP, dan NADPH', 'Glukosa (C6H12O6), ADP, dan NADP+'],
        ],
      },
      components: [
        {
          name: 'Fotolisis Air & Fotofosforilasi Nonsiklik',
          role: 'Memecah molekul air untuk mengganti elektron Fotosistem II (P680) dan melepaskan oksigen.',
          locationOrCategory: 'Membran Tilakoid (Grana)',
          detail: 'Melibatkan PS II (P680) dan PS I (P700). Menghasilkan ATP, NADPH, dan gas $\\text{O}_2$. Jadi oksigen fotosintesis berasal dari pemecahan AIR ($\\text{H}_2\\text{O}$), bukan dari $\\text{CO}_2$!',
        },
        {
          name: 'Fotofosforilasi Siklik',
          role: 'Aliran elektron berputar hanya pada Fotosistem I (P700) untuk menambah pasokan ATP.',
          locationOrCategory: 'Membran Tilakoid (Grana)',
          detail: 'Hanya menghasilkan ATP (TIDAK terjadi fotolisis air, TIDAK menghasilkan NADPH maupun $\\text{O}_2$).',
        },
        {
          name: '3 Tahap Siklus Calvin (Fiksasi — Reduksi — Regenerasi)',
          role: 'Mengubah gas $\\text{CO}_2$ menjadi gula PGAL lalu glukosa di stroma.',
          locationOrCategory: 'Stroma Kloroplas',
          detail: 'Fiksasi: $3\\text{CO}_2 + 3\\text{RuBP (5C)} \\xrightarrow{\\text{Rubisco}} 6\\text{ 3-PGA (3C)}$. Reduksi: $6\\text{ 3-PGA}$ direduksi dengan ATP & NADPH menjadi $6\\text{ PGAL (G3P)}$; 1 PGAL keluar untuk bahan glukosa. Regenerasi: 5 PGAL disusun ulang menjadi 3 RuBP dengan ATP.',
        },
        {
          name: 'Percobaan Ingenhousz (Hydrilla verticillata)',
          role: 'Membuktikan fotosintesis menghasilkan gas OKSIGEN ($\\text{O}_2$) serta dipengaruhi cahaya, $\\text{CO}_2$, dan suhu.',
          locationOrCategory: 'Praktikum Anabolisme',
          detail: 'Rangkaian: tanaman air Hydrilla di bawah corong kaca terbalik dalam gelas kimia berisi air. Gelembung gas yang terkumpul di tabung reaksi adalah $\\text{O}_2$. Penambahan $\\text{NaHCO}_3$ (soda kue) meningkatkan $\\text{CO}_2$ terlarut sehingga gelembung meningkat drastis; di tempat gelap/air es gelembung sangat sedikit.',
        },
      ],
      memorizeNotes: [
        {
          id: 'mem-bab2-fotosintesis',
          chapterId: 'bab2',
          topic: 'Fotosintesis',
          title: 'Tempat, Asal Oksigen & 3 Tahap Calvin',
          priority: 'sangat-sering',
          content:
            'Reaksi TERANG di GRANA (Tilakoid) -> hasil O2, ATP, NADPH. O2 berasal dari FOTOLISIS AIR (H2O). Reaksi GELAP (Calvin) di STROMA -> Fiksasi (CO2 + RuBP oleh Rubisco -> PGA), Reduksi (PGA -> PGAL/glukosa), Regenerasi (PGAL -> RuBP).',
          mnemonic: 'TE-GRA (Terang Grana) | GE-STRO (Gelap Stroma) | Calvin: FI-RE-RE (Fiksasi, Reduksi, Regenerasi).',
          examTip: 'Siklik (hanya PS I/P700) = cuma hasil ATP. Nonsiklik (PS II/P680 + PS I/P700) = hasil ATP + NADPH + O2.',
        },
        {
          id: 'mem-bab2-ingenhousz',
          chapterId: 'bab2',
          topic: 'Percobaan Ingenhousz',
          title: 'Fungsi NaHCO3 pada Percobaan Ingenhousz',
          priority: 'jebakan-soal',
          content:
            'Percobaan Ingenhousz (Hydrilla) membuktikan fotosintesis menghasilkan OKSIGEN (gelembung udara). Penambahan NaHCO3 berfungsi sebagai SUMBER CO2 terlarut sehingga laju fotosintesis dan jumlah gelembung O2 meningkat paling banyak!',
          examTip: 'Jangan tertukar dengan Percobaan Sachs (daun ditutup kertas timah + uji lugol/iodium) yang membuktikan fotosintesis menghasilkan AMILUM!',
        },
      ],
      examples: [
        {
          id: 'ex-bab2-ingenhousz',
          title: 'Analisis Data Percobaan Ingenhousz dengan NaHCO3 dan Suhu',
          difficulty: 'Sedang',
          question:
            'Dalam percobaan Ingenhousz menggunakan Hydrilla: Tabung 1 (cahaya matahari langsung) menghasilkan 42 gelembung/menit; Tabung 2 (cahaya langsung + 5 gram $\\text{NaHCO}_3$) menghasilkan 85 gelembung/menit; Tabung 3 (cahaya langsung + air es $10^\\circ\\text{C}$) menghasilkan 8 gelembung/menit; Tabung 4 (tempat gelap) menghasilkan 0 gelembung/menit. Apa kesimpulan percobaan ini?',
          steps: [
            {
              label: 'Bandingkan Tabung 1 vs Tabung 4 (Variabel Cahaya)',
              detail: 'Di tempat gelap gelembung = 0, sedangkan di cahaya langsung = 42. Membuktikan cahaya mutlak diperlukan untuk reaksi terang (fotolisis air penghasil $\\text{O}_2$).',
            },
            {
              label: 'Bandingkan Tabung 1 vs Tabung 2 (Penambahan NaHCO3)',
              detail: '$\\text{NaHCO}_3$ terurai di air menghasilkan $\\text{CO}_2$. Kenaikan dari 42 ke 85 gelembung membuktikan ketersediaan $\\text{CO}_2$ mempercepat laju fotosintesis.',
            },
            {
              label: 'Bandingkan Tabung 1 vs Tabung 3 (Air Es / Suhu Rendah)',
              detail: 'Suhu $10^\\circ\\text{C}$ menurunkan gelembung dari 42 ke 8 karena enzim-enzim fotosintesis (seperti Rubisco) bekerja lambat pada suhu dingin.',
            },
          ],
          finalAnswer:
            'Fotosintesis menghasilkan oksigen ($\\text{O}_2$) dan lajunya dipengaruhi secara positif oleh intensitas cahaya, ketersediaan $\\text{CO}_2$ ($\\text{NaHCO}_3$), serta suhu optimum.',
          keyTakeaway: 'Perlakuan Cahaya Langsung + $\\text{NaHCO}_3$ + Suhu Ruang selalu menghasilkan gelembung $\\text{O}_2$ terbanyak.',
        },
      ],
    },
  ],
};
