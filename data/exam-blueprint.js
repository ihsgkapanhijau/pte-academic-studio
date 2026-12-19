// Official 2025 PTE Academic blueprint, presets, CEFR mapping, and 8 Skills Profile areas.

export const PTE_PARTS = [
  {
    id: 1,
    code: 'part1',
    name: 'Part 1: Speaking & Writing',
    durationLabel: '76-84 menit',
    descriptionId:
      'Bagian terpanjang yang menguji kemampuan berbicara dan menulis akademik secara terintegrasi (juga berkontribusi ke skor Reading dan Listening).'
  },
  {
    id: 2,
    code: 'part2',
    name: 'Part 2: Reading',
    durationLabel: '23-30 menit (shared timer)',
    descriptionId:
      'Semua soal Reading berbagi satu timer gabungan. Manajemen waktu antar soal sangat menentukan agar tidak kehabisan waktu di bagian akhir.'
  },
  {
    id: 3,
    code: 'part3',
    name: 'Part 3: Listening',
    durationLabel: '31-39 menit',
    descriptionId:
      'Audio hanya diputar 1 kali pada tes asli. Summarize Spoken Text punya timer terpisah 10 menit; 7 tipe lainnya berbagi timer gabungan.'
  }
];

export const SCORE_DISCLAIMER_EN =
  'Scores in this app are practice estimates based on indicative Pearson task weightings. They are not official Pearson PTE scores and do not predict your test result.';

export const SCORE_DISCLAIMER_ID =
  'Skor di aplikasi ini adalah estimasi latihan berdasarkan bobot task indikatif Pearson. Skor ini bukan skor resmi Pearson PTE dan tidak memprediksi hasil tes kamu.';

/*
 * Indicative task type weightings (% contribution on a typical PTE Academic test),
 * derived from Pearson Score Guide / Score Guide weight charts.
 * NOTE: These are indicative average percentages, NOT Pearson's proprietary scoring algorithm.
 * Notice individual skill totals may equal 101 due to Pearson rounding; always normalize by active denominator.
 */
export const TASK_WEIGHTS = {
  DI: { overall: 15, listening: 0, reading: 0, speaking: 31, writing: 0 },
  SGD: { overall: 9, listening: 20, reading: 0, speaking: 19, writing: 0 },
  RS: { overall: 7, listening: 17, reading: 0, speaking: 16, writing: 0 },
  SWT: { overall: 7, listening: 0, reading: 23, speaking: 0, writing: 28 },
  WE: { overall: 7, listening: 0, reading: 0, speaking: 0, writing: 31 },
  'FIB-DD': { overall: 7, listening: 0, reading: 25, speaking: 0, writing: 0 },
  RL: { overall: 6, listening: 13, reading: 0, speaking: 13, writing: 0 },
  RTS: { overall: 6, listening: 0, reading: 0, speaking: 13, writing: 0 },
  'FIB-DND': { overall: 6, listening: 0, reading: 20, speaking: 0, writing: 0 },
  WFD: { overall: 5, listening: 13, reading: 0, speaking: 0, writing: 23 },
  RA: { overall: 4, listening: 0, reading: 0, speaking: 9, writing: 0 },
  SST: { overall: 4, listening: 10, reading: 0, speaking: 0, writing: 18 },
  HIW: { overall: 4, listening: 8, reading: 13, speaking: 0, writing: 0 },
  RO: { overall: 3, listening: 0, reading: 9, speaking: 0, writing: 0 },
  'FIB-L': { overall: 3, listening: 8, reading: 0, speaking: 0, writing: 0 },
  ASQ: { overall: 2, listening: 4, reading: 0, speaking: 0, writing: 0 },
  'MCMA-R': { overall: 1, listening: 0, reading: 5, speaking: 0, writing: 0 },
  'MCMA-L': { overall: 1, listening: 3, reading: 0, speaking: 0, writing: 0 },
  SMW: { overall: 1, listening: 1, reading: 0, speaking: 0, writing: 0 },
  'MCSA-R': { overall: 0.5, listening: 0, reading: 3, speaking: 0, writing: 0 },
  HCS: { overall: 0.5, listening: 2, reading: 3, speaking: 0, writing: 0 },
  'MCSA-L': { overall: 0.5, listening: 2, reading: 0, speaking: 0, writing: 0 },
  PI: { overall: 0, listening: 0, reading: 0, speaking: 0, writing: 0 }
};

/*
 * Official Pearson PTE Academic trait maxima per task type.
 * RA Content maximum depends on prompt word count; content: null denotes prompt-dependent
 * word-diff ratio approximation in offline scoring.
 */
export const TRAIT_MAXIMA = {
  RA: { content: null, pronunciation: 5, oralFluency: 5 },
  RS: { content: 3, pronunciation: 5, oralFluency: 5 },
  DI: { content: 6, pronunciation: 5, oralFluency: 5 },
  RL: { content: 6, pronunciation: 5, oralFluency: 5 },
  SGD: { content: 6, pronunciation: 5, oralFluency: 5 },
  RTS: { content: 6, pronunciation: 5, oralFluency: 5 },
  SWT: { content: 4, form: 1, grammar: 2, vocabulary: 2 },
  WE: { content: 6, form: 2, dsc: 6, grammar: 2, glr: 6, vocabulary: 2, spelling: 2 },
  SST: { content: 4, form: 2, grammar: 2, vocabulary: 2, spelling: 2 }
};

export const SCORE_PRESETS = [
  { score: 24, label: 'Minimal WHV (24)', visaTier: 'WHV Functional' },
  { score: 30, label: 'Functional (30)', visaTier: 'Functional English' },
  { score: 40, label: 'Target Utama (40)', visaTier: 'Target Pribadi' },
  { score: 50, label: 'Competent (50)', visaTier: 'Competent English' },
  { score: 65, label: 'Proficient (65)', visaTier: 'Proficient English' },
  { score: 79, label: 'Superior (79)', visaTier: 'Superior English' }
];

export const CEFR_BANDS = [
  { min: 85, max: 90, code: 'C2', label: 'Mastery (85-90)' },
  { min: 76, max: 84, code: 'C1', label: 'Advanced (76-84)' },
  { min: 59, max: 75, code: 'B2+', label: 'Strong Upper-Intermediate (59-75)' },
  { min: 50, max: 58, code: 'B2', label: 'Upper-Intermediate (50-58)' },
  { min: 43, max: 49, code: 'B1+', label: 'Strong Intermediate (43-49)' },
  { min: 30, max: 42, code: 'B1', label: 'Intermediate / Functional+ (30-42)' },
  { min: 24, max: 29, code: 'A2+', label: 'WHV Functional Minimum (24-29)' },
  { min: 10, max: 23, code: 'A1-A2', label: 'Basic User (10-23)' }
];

export const SKILLS_PROFILE_AREAS = [
  {
    id: 'open_sw',
    name: 'Open Response Speaking & Writing',
    descriptionId: 'Menyusun argumen, opini, dan respons lisan/tulisan panjang secara terstruktur.',
    taskCodes: ['DI', 'RL', 'SGD', 'RTS', 'WE'],
    recommendationId:
      'Latih struktur 3-4 kalimat pembuka, isi utama, dan kesimpulan di Describe Image, Retell Lecture, SGD, RTS, serta paragraf rapi di Write Essay.'
  },
  {
    id: 'reproducing',
    name: 'Reproducing Spoken & Written Language',
    descriptionId: 'Membaca ulang, mengulang kalimat, dan menulis dikte secara akurat.',
    taskCodes: ['RA', 'RS', 'WFD'],
    recommendationId:
      'Fokus tinggi untuk target 40+ WHV: kejar akurasi Read Aloud, Repeat Sentence, dan Write from Dictation setiap hari karena bobotnya paling besar.'
  },
  {
    id: 'ext_writing',
    name: 'Extended Writing',
    descriptionId: 'Menulis esai akademik 200-300 kata dengan kohesi dan tata bahasa baik.',
    taskCodes: ['WE'],
    recommendationId:
      'Biasakan 4 paragraf (Intro, Body 1, Body 2, Conclusion) dengan minimal 220 kata dan kata hubung logis.'
  },
  {
    id: 'short_writing',
    name: 'Short Writing',
    descriptionId: 'Meringkas bacaan atau kuliah menjadi ringkasan padat sesuai batas kata.',
    taskCodes: ['SWT', 'SST'],
    recommendationId:
      'Pastikan Summarize Written Text tepat 1 kalimat (35-65 kata) dan Summarize Spoken Text berada di rentang 50-70 kata.'
  },
  {
    id: 'ext_speaking',
    name: 'Extended Speaking',
    descriptionId: 'Berbicara lancar selama 40-120 detik untuk menjelaskan grafik, kuliah, atau diskusi.',
    taskCodes: ['DI', 'RL', 'SGD', 'RTS'],
    recommendationId:
      'Hindari jeda diam lebih dari 1.5 detik. Pakai kata penghubung sederhana dan jangan mengulang kesalahan.'
  },
  {
    id: 'short_speaking',
    name: 'Short Speaking',
    descriptionId: 'Kefasihan dan pelafalan pada kalimat pendek dan pembacaan teks langsung.',
    taskCodes: ['RA', 'RS'],
    recommendationId:
      'Kelompokkan kalimat per sense group (jeda koma/titik) saat Read Aloud, lalu ulangi intonasi penutur di Repeat Sentence.'
  },
  {
    id: 'multi_comp',
    name: 'Multiple-skills Comprehension',
    descriptionId: 'Memahami bacaan atau audio sambil menyaring detail, ringkasan, dan kata salah.',
    taskCodes: ['FIB-DD', 'MCMA-R', 'RO', 'FIB-DND', 'HCS', 'HIW', 'SWT', 'SST'],
    recommendationId:
      'Perbanyak latihan Fill in the Blanks (Reading) dan Highlight Incorrect Words karena memberi poin besar dengan usaha yang terukur.'
  },
  {
    id: 'single_comp',
    name: 'Single-skill Comprehension',
    descriptionId: 'Menangkap jawaban langsung dari pertanyaan singkat atau pilihan ganda tunggal.',
    taskCodes: ['ASQ', 'MCSA-R', 'MCMA-L', 'FIB-L', 'MCSA-L', 'SMW'],
    recommendationId:
      'Jangan buang waktu terlalu lama di Multiple Choice; fokus pada Fill in the Blanks Listening dan prediksi akhir kalimat Select Missing Word.'
  }
];

export const PTE_TASK_TYPES = [
  // PART 1: SPEAKING (8)
  {
    code: 'PI',
    part: 1,
    section: 'speaking',
    name: 'Personal Introduction',
    shortName: 'Personal Intro',
    isScored: false,
    isNew2025: false,
    impactLevel: 'low',
    scoringMode: 'Unscored',
    skillsAssessed: [],
    traitsScored: ['Tidak dinilai (dikirim ke institusi)'],
    skillsProfileAreas: [],
    taskCountRange: '1 soal',
    prepSeconds: 25,
    responseSeconds: 30,
    hasBeepBeforeRecord: false,
    whvTipId: 'Pemanasan suara & cek mic. Tetap bicara wajar 20-25 detik meski tidak masuk skor.',
    summaryId:
      'Tugas pembuka tak dinilai untuk memperkenalkan diri, minat studi/kerja, dan tujuan mengambil tes PTE.',
    strategyBefore: [
      'Siapkan 3-4 poin singkat: nama & asal, pekerjaan/latar belakang, alasan mengambil PTE (misalnya WHV Australia), dan rencana setelah lulus.',
      'Latih agar berdurasi sekitar 20-25 detik dengan tempo natural tanpa menghafal seperti robot.'
    ],
    strategyDuring: [
      'Gunakan 25 detik persiapan untuk menenangkan napas dan memastikan posisi mikrofon tepat di dekat sudut mulut.',
      'Mulai bicara setelah status berubah menjadi Recording (tidak ada bunyi beep di tugas ini).',
      'Klik Next jika sudah selesai agar lebih cepat masuk ke soal dinilai.'
    ],
    languageFocus: 'Gunakan kalimat perkenalan sederhana: "My name is...", "Currently I work as...", "I am taking PTE Academic to..."',
    zeroScoreTraps: [
      'Tidak dinilai oleh sistem, tetapi tetap menjadi verifikasi identitas bagi institusi penerima skor.'
    ],
    checklist: [
      'Saya berbicara tentang diri sendiri sesuai poin panduan.',
      'Volume suara saya normal, tidak terlalu pelan atau berteriak.',
      'Saya tidak berhenti terlalu lama dan selesai dalam 30 detik.'
    ]
  },
  {
    code: 'RA',
    part: 1,
    section: 'speaking',
    name: 'Read Aloud',
    shortName: 'Read Aloud',
    isScored: true,
    isNew2025: false,
    impactLevel: 'high',
    scoringMode: 'AI',
    skillsAssessed: ['speaking'],
    traitsScored: ['Content', 'Pronunciation', 'Oral Fluency'],
    skillsProfileAreas: ['reproducing', 'short_speaking'],
    taskCountRange: '6-7 soal',
    prepSeconds: 35,
    responseSeconds: 40,
    hasBeepBeforeRecord: false,
    whvTipId: 'Prioritas utama target 40+: jaga kelancaran tanpa ragu-ragu. Jangan ulangi kata yang salah ucap.',
    summaryId:
      'Membaca teks akademik sepanjang maksimal 60 kata dengan lantang, jelas, dan ritme alami.',
    strategyBefore: [
      'Bagi kalimat panjang menjadi sense groups (potongan makna di tanda koma, konjungsi, atau frasa kata benda).',
      'Tekankan kata bermakna penting (kata benda, kata kerja utama, kata sifat) dan lewati kata bantu secara ringan.',
      'Latih pelafalan akhiran kata (-s, -ed, -tion) agar artikulasi terdengar jelas oleh AI.'
    ],
    strategyDuring: [
      'Manfaatkan 30-40 detik persiapan untuk membaca penuh dengan suara pelan dan menandai kata sulit.',
      'Begitu bar Recording bergerak, langsung baca tanpa menunggu lama.',
      'Jika salah ucap satu kata, JANGAN mengulang atau mengoreksi; teruskan membaca agar Oral Fluency tidak jatuh.'
    ],
    languageFocus: 'Perhatikan tanda koma (jeda singkat 0.3 detik) dan titik (intonasi turun), jangan pernah mengucapkan kata "comma" atau "full stop".',
    zeroScoreTraps: [
      'Diam lebih dari 3 detik saat rekaman berjalan dapat membuat mikrofon otomatis mati.',
      'Mengganti, melewatkan, atau menambah banyak kata menurunkan Content; mengulang-ulang kata menghancurkan Fluency.'
    ],
    checklist: [
      'Saya memanfaatkan waktu persiapan untuk memahami makna dan jeda kalimat.',
      'Saya membaca seluruh kata tanpa mengulang atau berhenti lama.',
      'Intonasi dan penekanan kata saya terdengar alami.'
    ]
  },
  {
    code: 'RS',
    part: 1,
    section: 'speaking',
    name: 'Repeat Sentence',
    shortName: 'Repeat Sentence',
    isScored: true,
    isNew2025: false,
    impactLevel: 'high',
    scoringMode: 'AI',
    skillsAssessed: ['listening', 'speaking'],
    traitsScored: ['Content', 'Pronunciation', 'Oral Fluency'],
    skillsProfileAreas: ['reproducing', 'short_speaking'],
    taskCountRange: '10-12 soal',
    prepSeconds: 0,
    responseSeconds: 15,
    hasBeepBeforeRecord: false,
    whvTipId: 'Jumlah soalnya paling banyak (10-12). Untuk target 40+, cukup tangkap 60-80% kata lalu ucapkan dengan lancar.',
    summaryId:
      'Mendengarkan satu kalimat pendek (3-9 detik) lalu mengulanginya persis seperti yang didengar.',
    strategyBefore: [
      'Latih chunking: pecah kalimat menjadi 2-3 potongan makna daripada menghafal kata satu per satu.',
      'Biasakan telinga dengan weak forms (a, an, the, of, in, to) yang sering diucapkan sangat cepat.',
      'Jangan tiru aksen penutur; gunakan pengucapan bahasa Inggris kamu sendiri yang paling jelas.'
    ],
    strategyDuring: [
      'Tutup mata atau fokus ke satu titik saat audio diputar untuk memaksimalkan memori jangka pendek.',
      'Boleh catat huruf awal kata kunci (initialism) jika terbiasa, tetapi jangan sampai tertinggal.',
      'Langsung ulangi kalimat setelah audio selesai plus jeda 1 detik, jaga kelancaran meski ada 1-2 kata terlewat.'
    ],
    languageFocus: 'Perhatikan urutan Subject + Verb + Object + Keterangan dan akhiran jamak/lampau agar struktur gramatikal tetap utuh.',
    zeroScoreTraps: [
      'Mengucapkan kalimat yang sama sekali berbeda dari audio menghasilkan skor 0.',
      'Menunggu terlalu lama sebelum bicara atau terlalu banyak "uhh / err" membuat nilai fluency anjlok.'
    ],
    checklist: [
      'Saya fokus penuh pada makna kalimat saat audio diputar.',
      'Saya meniru ritme dan penekanan kalimat tanpa memaksakan aksen tertentu.',
      'Saya terus berbicara lancar sampai selesai tanpa mengulang dari awal.'
    ]
  },
  {
    code: 'DI',
    part: 1,
    section: 'speaking',
    name: 'Describe Image',
    shortName: 'Describe Image',
    isScored: true,
    isNew2025: false,
    impactLevel: 'high',
    scoringMode: 'AI + Human',
    skillsAssessed: ['speaking'],
    traitsScored: ['Content', 'Pronunciation', 'Oral Fluency'],
    skillsProfileAreas: ['open_sw', 'ext_speaking'],
    taskCountRange: '5-6 soal',
    prepSeconds: 25,
    responseSeconds: 40,
    hasBeepBeforeRecord: false,
    whvTipId: 'Polanya mudah ditebak. Gunakan kerangka 4 langkah yang fleksibel (judul, angka tertinggi/terendah, tren/perbandingan, kesimpulan) selama 25-35 detik.',
    summaryId:
      'Menjelaskan informasi utama dari grafik, tabel, peta, diagram proses, atau gambar dalam 40 detik.',
    strategyBefore: [
      'Kuasai kosakata tren: increase steadily, reach a peak, decline sharply, account for the largest share.',
      'Pelajari cara membaca 6 jenis visual: bar chart, line graph, pie chart, process diagram, map, dan table.',
      'Hindari template hafalan kaku yang tidak menyebut data gambar karena edisi 2025 diperiksa juga oleh human rater.'
    ],
    strategyDuring: [
      'Dalam 25 detik persiapan: baca Judul, sumbu X/Y, satuan ukur, nilai tertinggi, dan nilai terendah.',
      'Bicara terstruktur: (1) Apa topiknya, (2) Fitur paling menonjol + angka, (3) Perbandingan/tren lain, (4) Kesimpulan logis.',
      'Hanya sebutkan informasi yang benar-benar terlihat di gambar; selesaikan sekitar detik ke-30 sampai 36.'
    ],
    languageFocus: 'Frasa aman: "The bar chart illustrates...", "The highest figure is recorded in...", "In contrast, the lowest...", "Overall, it can be concluded that..."',
    zeroScoreTraps: [
      'Di aplikasi ini, jika cakupan kata kunci di bawah batas minimal (content gate < 15%), skor item langsung menjadi 10 GSE.',
      'Di ujian resmi, template hafalan tanpa data gambar dinilai 0; offline scorer hanya memeriksa cakupan kata kunci & kelancaran.'
    ],
    checklist: [
      'Saya menyebut judul/topik gambar dan satuannya.',
      'Saya menjelaskan poin tertinggi, terendah, dan perbandingan utama.',
      'Saya berbicara lancar 25-35 detik dengan kesimpulan yang relevan.'
    ]
  },
  {
    code: 'RL',
    part: 1,
    section: 'speaking',
    name: 'Retell Lecture',
    shortName: 'Retell Lecture',
    isScored: true,
    isNew2025: false,
    impactLevel: 'medium',
    scoringMode: 'AI + Human',
    skillsAssessed: ['listening', 'speaking'],
    traitsScored: ['Content', 'Pronunciation', 'Oral Fluency'],
    skillsProfileAreas: ['open_sw', 'ext_speaking'],
    taskCountRange: '2-3 soal',
    prepSeconds: 10,
    responseSeconds: 40,
    hasBeepBeforeRecord: false,
    whvTipId: 'Catat 4-6 frasa kata benda dan kata kerja penting saat mendengar kuliah, lalu rangkai dengan kata penghubung sederhana.',
    summaryId:
      'Mendengarkan cuplikan kuliah 50-90 detik lalu menceritakan kembali poin pentingnya dengan kata-kata sendiri selama 40 detik.',
    strategyBefore: [
      'Latih teknik note-taking singkat dengan simbol (+, ->, vs, =, ?) untuk mencatat kata kunci bukan kalimat penuh.',
      'Kenali kata penanda dosen: "The main point is...", "For example...", "However...", "As a result...".',
      'Biasakan menyusun 1 kalimat pembuka topik sebelum masuk ke detail.'
    ],
    strategyDuring: [
      'Gunakan 3 detik sebelum audio mulai untuk memprediksi topik dari teks petunjuk/gambar.',
      'Saat audio berjalan, fokus tulis kata kunci utama dan hubungan sebab-akibatnya.',
      'Selama 10 detik persiapan: tandai 3 poin utama di catatan agar saat bicara tidak bingung.'
    ],
    languageFocus: 'Gunakan frasa pelapor: "The speaker discusses...", "First, the lecture highlights...", "Additionally, it mentions...", "Finally, the speaker concludes..."',
    zeroScoreTraps: [
      'Memasukkan opini pribadi atau fakta di luar audio kuliah.',
      'Hanya mengulang satu frasa berulang kali untuk mengisi waktu.'
    ],
    checklist: [
      'Saya menangkap topik utama dan beberapa detail pendukung dari kuliah.',
      'Saya tidak menambahkan informasi di luar rekaman.',
      'Saya menjaga alur bicara tetap lancar hingga selesai.'
    ]
  },
  {
    code: 'ASQ',
    part: 1,
    section: 'speaking',
    name: 'Answer Short Question',
    shortName: 'Short Question',
    isScored: true,
    isNew2025: false,
    impactLevel: 'low',
    scoringMode: 'AI',
    skillsAssessed: ['listening'],
    traitsScored: ['Accuracy'],
    skillsProfileAreas: ['single_comp'],
    taskCountRange: '5-6 soal',
    prepSeconds: 0,
    responseSeconds: 10,
    hasBeepBeforeRecord: false,
    whvTipId: 'Bobot kecil dan hanya menyumbang Listening. Jawab 1-3 kata saja langsung setelah pertanyaan berakhir.',
    summaryId:
      'Mendengarkan pertanyaan pengetahuan umum singkat lalu menjawab dengan satu kata atau frasa pendek.',
    strategyBefore: [
      'Perluas kosakata akademik dan istilah sehari-hari (profesi, musim, alat ukur, kata berlawanan).',
      'Ketahui bahwa tugas ini hanya menilai ketepatan kosakata jawaban, bukan kelancaran panjang.'
    ],
    strategyDuring: [
      'Dengarkan kata tanya (Who, Where, When, Which, How many) dan kata yang ditekan.',
      'Jawab langsung dengan 1-3 kata begitu mikrofon aktif. Jika ragu, tetap tebak karena tidak ada penalti salah.',
      'Jika langsung sadar jawaban salah, segera sebutkan jawaban yang benar dalam sisa 10 detik.'
    ],
    languageFocus: 'Biasakan bentuk singular/plural dan pasangan kata: "century = 100 years", "decade = 10 years", "herbivore", "thermometer".',
    zeroScoreTraps: [
      'Diam tidak menjawab sama sekali atau berbicara terlalu pelan hingga tidak terdeteksi.'
    ],
    checklist: [
      'Saya fokus pada jenis informasi yang ditanyakan.',
      'Saya menjawab singkat dan langsung tanpa jeda panjang.'
    ]
  },
  {
    code: 'SGD',
    part: 1,
    section: 'speaking',
    name: 'Summarize Group Discussion',
    shortName: 'Group Discussion',
    isScored: true,
    isNew2025: true,
    impactLevel: 'medium',
    scoringMode: 'AI + Human',
    skillsAssessed: ['listening', 'speaking'],
    traitsScored: ['Content', 'Pronunciation', 'Oral Fluency'],
    skillsProfileAreas: ['open_sw', 'ext_speaking'],
    taskCountRange: '2-3 soal',
    prepSeconds: 10,
    responseSeconds: 120,
    hasBeepBeforeRecord: true,
    whvTipId: 'Tipe baru 2025. Sebutkan pendapat ketiga pembicara (Speaker 1, 2, 3) dan bagaimana mereka setuju atau berbeda pendapat.',
    summaryId:
      'Mendengarkan diskusi 3 orang (2.5-3 menit), lalu merangkum poin dan sikap seluruh pembicara dalam waktu maksimal 2 menit.',
    strategyBefore: [
      'Bagi kertas/whiteboard menjadi 3 kolom (S1, S2, S3) plus 1 baris topik utama di atas.',
      'Kuasai beragam reporting verbs untuk menggambarkan sikap pembicara: agreed, argued, suggested, expressed concern, doubted, proposed.',
      'Latih membedakan suara dan transisi antar pembicara dalam percakapan kampus.'
    ],
    strategyDuring: [
      'Tulis poin tiap pembicara di kolomnya masing-masing dan beri panah jika S2/S3 menanggapi ide S1.',
      'Di 10 detik persiapan, susun urutan bicara: Topik diskusi -> Pendapat S1 -> Respons S2 -> Pandangan S3 -> Kesepakatan akhir.',
      'Mulai bicara TEPAT SETELAH bunyi beep, gunakan kalimat parafrase (jangan salin kata per kata).'
    ],
    languageFocus: 'Reporting verbs: "The first speaker proposed...", "The second speaker agreed/questioned...", "Meanwhile, the third speaker pointed out...", "Ultimately, they concluded that..."',
    zeroScoreTraps: [
      'Melewatkan satu pembicara (hanya merangkum 1-2 orang) membuat skor Content jatuh drastis.',
      'Mengarang pendapat yang tidak pernah diucapkan dalam diskusi.'
    ],
    checklist: [
      'Saya mencatat poin dari ketiga pembicara secara terpisah.',
      'Saya menjelaskan apakah mereka setuju atau berbeda pendapat.',
      'Saya menggunakan variasi reporting verbs dan menjaga kelancaran.'
    ]
  },
  {
    code: 'RTS',
    part: 1,
    section: 'speaking',
    name: 'Respond to a Situation',
    shortName: 'Respond Situation',
    isScored: true,
    isNew2025: true,
    impactLevel: 'medium',
    scoringMode: 'AI + Human',
    skillsAssessed: ['speaking'],
    traitsScored: ['Content', 'Pronunciation', 'Oral Fluency'],
    skillsProfileAreas: ['open_sw', 'ext_speaking'],
    taskCountRange: '2-3 soal',
    prepSeconds: 10,
    responseSeconds: 40,
    hasBeepBeforeRecord: true,
    whvTipId: 'Tipe baru 2025. Cek dulu apakah kamu bicara ke dosen/atasan (formal) atau teman (informal), lalu pakai pola: Sapaan -> Tujuan -> Detail -> Ajakan/Permintaan.',
    summaryId:
      'Membaca sekaligus mendengar deskripsi situasi sehari-hari/kampus (3-4 kalimat), lalu memberikan respons lisan yang tepat sesuai konteks selama 40 detik.',
    strategyBefore: [
      'Bedakan register formal ("Excuse me Professor...", "Would it be possible...") dan informal ("Hey, sorry to bother you...", "Could we...").',
      'Latih mengubah istilah umum di soal menjadi contoh spesifik yang masuk akal (misalnya "group project" -> "our marketing presentation tomorrow").',
      'Siapkan frasa fungsi bahasa: meminta maaf, meminta izin, memberi saran, meminta informasi.'
    ],
    strategyDuring: [
      'Identifikasi 3 hal saat mendengar soal: (1) Siapa lawan bicara, (2) Apa masalah/tujuanmu, (3) Detail tambahan apa yang wajar ditambahkan.',
      'Ikuti 4 langkah dalam 25-35 detik: Sapaan langsung -> Jelaskan tujuan -> Beri detail relevan -> Tutup dengan permintaan/pertanyaan tindakan.',
      'Mulai bicara setelah bunyi beep berbunyi.'
    ],
    languageFocus: 'Formal: "I am calling regarding...", "I would appreciate it if...". Informal: "Hey, just wanted to let you know...", "Do you mind if we..."',
    zeroScoreTraps: [
      'Hanya menjawab 1 kalimat pendek tanpa memberi konteks dan detail tambahan akan mendapat skor sangat rendah atau 0.',
      'Membaca ulang teks prompt mentah-mentah tanpa berbicara sebagai pelaku dalam situasi.'
    ],
    checklist: [
      'Saya memilih nada formal/informal yang sesuai dengan lawan bicara.',
      'Saya menyampaikan tujuan, detail pendukung, dan ajakan tindakan dengan jelas.',
      'Saya tidak sekadar mengulang kata-kata prompt.'
    ]
  },

  // PART 1: WRITING (2)
  {
    code: 'SWT',
    part: 1,
    section: 'writing',
    name: 'Summarize Written Text',
    shortName: 'Summarize Written Text',
    isScored: true,
    isNew2025: false,
    impactLevel: 'high',
    scoringMode: 'AI + Human',
    skillsAssessed: ['reading', 'writing'],
    traitsScored: ['Content', 'Form', 'Grammar', 'Vocabulary'],
    skillsProfileAreas: ['short_writing', 'multi_comp'],
    taskCountRange: '2 soal',
    prepSeconds: 0,
    responseSeconds: 600,
    hasBeepBeforeRecord: false,
    whvTipId: 'Tipe yang aman untuk target 40+. Tulis tepat satu kalimat (35-65 kata) dengan titik hanya di akhir. Hubungkan 2-3 ide utama pakai koma + and/while/whereas atau titik koma.',
    summaryId:
      'Membaca teks akademik hingga 300 kata dan merangkum ide utamanya menjadi SATU kalimat utuh (5-75 kata) dalam 10 menit.',
    strategyBefore: [
      'Latih menggabungkan dua klausa menggunakan konjungsi (whereas, while, although, because) dan titik koma (;).',
      'Fokus pada kalimat topik tiap paragraf untuk mengambil ide inti dan membuang contoh kecil.'
    ],
    strategyDuring: [
      'Habiskan 2 menit membaca cepat & mencatat poin utama per paragraf.',
      'Tulis 1 kalimat saja antara 35-65 kata (jangan melebihi 75 kata dan jangan kurang dari 5 kata).',
      'Sisakan 2 menit terakhir untuk mengecek: hanya ada 1 huruf kapital di awal (kecuali nama khusus) dan hanya satu titik di akhir kalimat.'
    ],
    languageFocus: 'Pola aman: "[Main idea 1], while [main idea 2], which ultimately leads to [conclusion/impact]."',
    zeroScoreTraps: [
      'Menulis lebih dari 1 kalimat (ada tanda titik di tengah) langsung berisiko skor Form 0 (total 0).',
      'Menulis kurang dari 5 kata, lebih dari 75 kata, atau memakai HURUF KAPITAL SEMUA.'
    ],
    checklist: [
      'Ringkasan saya tepat 1 kalimat lengkap dengan 1 titik di akhir.',
      'Jumlah kata berada di antara 5 hingga 75 kata (idealnya 35-65 kata).',
      'Saya memparafrasekan kata kunci dan tidak memasukkan opini pribadi.'
    ]
  },
  {
    code: 'WE',
    part: 1,
    section: 'writing',
    name: 'Write Essay',
    shortName: 'Write Essay',
    isScored: true,
    isNew2025: false,
    impactLevel: 'medium',
    scoringMode: 'AI + Human',
    skillsAssessed: ['writing'],
    traitsScored: ['Content', 'Form', 'DSC', 'Grammar', 'GLR', 'Vocabulary', 'Spelling'],
    skillsProfileAreas: ['open_sw', 'ext_writing'],
    taskCountRange: '1 soal',
    prepSeconds: 0,
    responseSeconds: 1200,
    hasBeepBeforeRecord: false,
    whvTipId: 'Pastikan jumlah kata 215-275 kata (aman di batas 200-300), dibagi 4 paragraf jelas, tanpa bullet point, dan langsung menjawab pertanyaan soal.',
    summaryId:
      'Menulis esai akademik sepanjang 200-300 kata dalam waktu 20 menit untuk menanggapi sebuah argumen atau topik.',
    strategyBefore: [
      'Kenali jenis prompt: agree/disagree, advantages/disadvantages, two views, atau problem/solution.',
      'Siapkan kerangka berpikir 4 paragraf (Intro 2 kalimat, Body 1, Body 2, Conclusion) bukan hafalan esai penuh.'
    ],
    strategyDuring: [
      '2 menit awal: garis bawahi kata kunci topik dan apa instruksi pastinya, lalu buat kerangka poin.',
      '15 menit menulis: jaga agar setiap paragraf fokus pada 1 ide pokok + 1 contoh nyata.',
      '3 menit terakhir: cek Word Count wajib 200-300 kata dan perbaiki typo ejaan (tidak ada auto-spellcheck di tes asli).'
    ],
    languageFocus: 'Gunakan kata penghubung akademik: "Furthermore", "Conversely", "For instance", "Consequently", "In conclusion". Hindari singkatan informal (don\'t, can\'t).',
    zeroScoreTraps: [
      'Menulis di bawah 200 atau di atas 300 kata memotong skor Form secara signifikan (di bawah 120 atau di atas 380 langsung skor Form 0 -> total 10 GSE).',
      'Jika jawaban keluar dari topik hingga cakupan kata kunci di bawah 15% (content gate), seluruh item mendapat skor 10 GSE (aplikasi tidak mendeteksi template hafalan secara otomatis, hanya mengukur cakupan kata kunci).'
    ],
    checklist: [
      'Jumlah kata berada di antara 200-300 kata.',
      'Esai terbagi menjadi pendahuluan, isi, dan kesimpulan yang logis.',
      'Saya menjawab instruksi soal secara langsung dan mengecek ejaan.'
    ]
  },

  // PART 2: READING (5)
  {
    code: 'FIB-DD',
    part: 2,
    section: 'reading',
    name: 'Fill in the Blanks (Dropdown)',
    shortName: 'R&W Fill in Blanks',
    isScored: true,
    isNew2025: false,
    impactLevel: 'high',
    scoringMode: 'AI',
    skillsAssessed: ['reading'],
    traitsScored: ['Accuracy (Partial Credit)'],
    skillsProfileAreas: ['multi_comp'],
    taskCountRange: '5-6 soal',
    prepSeconds: 0,
    responseSeconds: 150,
    hasBeepBeforeRecord: false,
    whvTipId: 'Penyumbang poin Reading terbesar. Fokus pada 3 saringan: Makna konteks, Tata bahasa (part of speech/tense), dan Collocation.',
    summaryId:
      'Memilih kata yang tepat dari menu dropdown (4 opsi per blank) untuk melengkapi teks akademik 100-200 kata.',
    strategyBefore: [
      'Pelajari pasangan kata yang sering muncul bersama (collocations) seperti "pose a threat", "carry out research", "play a vital role".',
      'Pahami posisi kata setelah preposisi (to, of, for, in, by) dan artikel (a, an, the).'
    ],
    strategyDuring: [
      'Baca cepat keseluruhan teks untuk menangkap topik sebelum mengisi blank.',
      'Di tiap blank, eliminasi opsi yang salah secara grammar (misalnya butuh kata benda jamak atau V-ing), lalu uji makna di kalimat penuh.',
      'Jangan pernah kosongkan dropdown; tebak opsi terbaik jika ragu (tidak ada pengurangan nilai).'
    ],
    languageFocus: 'Cek kesesuaian subject-verb agreement, bentuk aktif vs pasif, dan preposisi pasangan kata kerja/kata sifat.',
    zeroScoreTraps: [
      'Mengosongkan blank atau memilih semua opsi salah. Ada partial credit untuk tiap blank benar.'
    ],
    checklist: [
      'Saya membaca konteks kalimat sebelum dan sesudah blank.',
      'Saya memeriksa kesesuaian grammar dan collocation.',
      'Semua blank terisi sebelum lanjut ke soal berikutnya.'
    ]
  },
  {
    code: 'MCMA-R',
    part: 2,
    section: 'reading',
    name: 'Multiple Choice, Multiple Answers (Reading)',
    shortName: 'MC Multiple (Read)',
    isScored: true,
    isNew2025: false,
    impactLevel: 'low',
    scoringMode: 'AI',
    skillsAssessed: ['reading'],
    traitsScored: ['Accuracy (Negative Marking)'],
    skillsProfileAreas: ['multi_comp'],
    taskCountRange: '2-3 soal',
    prepSeconds: 0,
    responseSeconds: 120,
    hasBeepBeforeRecord: false,
    whvTipId: 'Ada pengurangan nilai untuk jawaban salah (negative marking). Lebih baik pilih 1 jawaban yang 100% yakin benar daripada nebak opsi kedua dan skornya terpotong.',
    summaryId:
      'Memilih lebih dari satu jawaban yang benar berdasarkan teks bacaan hingga 350 kata.',
    strategyBefore: [
      'Latih teknik skimming (cari ide utama tiap paragraf) dan scanning (cari kata kunci/nama/angka).',
      'Waspadai kata pengubah makna di opsi seperti "always", "never", "only", "all".'
    ],
    strategyDuring: [
      'Baca pertanyaan dan opsi terlebih dahulu agar tahu kata kunci apa yang harus dicari di teks.',
      'Cocokkan makna parafrase, bukan sekadar kata yang sama persis dengan teks.',
      'Jika ragu pada opsi kedua/ketiga, jangan diklik karena tiap pilihan salah memotong +1 pilihan benar.'
    ],
    languageFocus: 'Fokus pada sinonim dan parafrase pernyataan penulis, serta bedakan fakta vs asumsi.',
    zeroScoreTraps: [
      'Memilih terlalu banyak opsi salah membatalkan poin opsi benar (skor minimum per soal adalah 0).'
    ],
    checklist: [
      'Saya memastikan setiap opsi yang saya pilih didukung bukti eksplisit di teks.',
      'Saya tidak menebak opsi yang meragukan karena ada penalti nilai.'
    ]
  },
  {
    code: 'RO',
    part: 2,
    section: 'reading',
    name: 'Reorder Paragraph',
    shortName: 'Reorder Paragraph',
    isScored: true,
    isNew2025: false,
    impactLevel: 'medium',
    scoringMode: 'AI',
    skillsAssessed: ['reading'],
    traitsScored: ['Adjacent Pairs (Partial Credit)'],
    skillsProfileAreas: ['multi_comp'],
    taskCountRange: '2-3 soal',
    prepSeconds: 0,
    responseSeconds: 150,
    hasBeepBeforeRecord: false,
    whvTipId: 'Penilaian berdasarkan pasangan berurutan (adjacent pairs). Cari dulu kalimat pembuka independen (tanpa kata tunjuk "this/they/however"), lalu pasangan yang pasti bersebelahan.',
    summaryId:
      'Menyusun kembali 4-5 kotak kalimat acak ke urutan paragraf yang logis di panel kanan.',
    strategyBefore: [
      'Pelajari aturan kohesi: "a/an + noun" (pengenalan pertama) mendahului "the/this/such + noun" (rujukan berikutnya).',
      'Kenali urutan kronologis tahun, sebab-akibat, dan pola umum -> khusus.'
    ],
    strategyDuring: [
      'Cari kalimat topik pertama yang berdiri sendiri (tidak diawali pronoun rujukan atau konjungsi pertentangan seperti However/Therefore).',
      'Pasangkan kalimat yang punya ikatan kata langsung (misal kalimat A menyebut nama ilmuwan lengkap, kalimat B menyebut "He/She").',
      'Baca ulang seluruh panel Target dari atas ke bawah sebelum klik Next.'
    ],
    languageFocus: 'Perhatikan pronouns (it, they, this, these), articles (a -> the), dan linkers (furthermore, in contrast, as a result).',
    zeroScoreTraps: [
      'Membiarkan panel kanan kosong atau semua pasangan terbalik.'
    ],
    checklist: [
      'Saya menemukan kalimat topik utama yang tidak bergantung pada kalimat lain.',
      'Saya mencocokkan kata ganti, artikel, dan kronologi antar pasangan kalimat.'
    ]
  },
  {
    code: 'FIB-DND',
    part: 2,
    section: 'reading',
    name: 'Fill in the Blanks (Drag and Drop)',
    shortName: 'Reading Fill in Blanks',
    isScored: true,
    isNew2025: false,
    impactLevel: 'high',
    scoringMode: 'AI',
    skillsAssessed: ['reading'],
    traitsScored: ['Accuracy (Partial Credit)'],
    skillsProfileAreas: ['multi_comp'],
    taskCountRange: '4-5 soal',
    prepSeconds: 0,
    responseSeconds: 120,
    hasBeepBeforeRecord: false,
    whvTipId: 'Sumber poin besar di Reading. Isi blank yang paling jelas grammar-nya dulu (misal kata kerja lampau / kata sifat) agar pilihan kata di kotak makin sedikit.',
    summaryId:
      'Menarik kata dari kotak pilihan di bawah ke bagian rumpang pada teks pendek (maksimal 80 kata). Selalu ada kata pengecoh ekstra.',
    strategyBefore: [
      'Latih mengidentifikasi jenis kata dari akhiran (suffix): -tion/-ment (noun), -ive/-al/-ic (adj), -ly (adv), -ize/-ate (verb).',
      'Perbanyak membaca teks pendek untuk memahami alur logika antar kalimat.'
    ],
    strategyDuring: [
      'Pindai teks singkatnya dulu untuk memahami topik besar.',
      'Tentukan jenis kata yang dibutuhkan tiap blank, lalu cocokkan dengan pilihan di kotak.',
      'Isi blank yang paling mudah dulu; sisa kata yang tidak dipakai bisa dicek untuk memastikan pilihanmu tidak tertukar.'
    ],
    languageFocus: 'Akhiran kata (word forms), singular vs plural nouns, serta sinonim antar kata dalam satu paragraf.',
    zeroScoreTraps: [
      'Meninggalkan blank kosong. Tidak ada penalti salah, jadi selalu isi semua blank.'
    ],
    checklist: [
      'Saya mengecek jenis kata (noun/verb/adj/adv) di setiap blank.',
      'Saya membaca ulang teks utuh dengan semua kata terisi.'
    ]
  },
  {
    code: 'MCSA-R',
    part: 2,
    section: 'reading',
    name: 'Multiple Choice, Single Answer (Reading)',
    shortName: 'MC Single (Read)',
    isScored: true,
    isNew2025: false,
    impactLevel: 'low',
    scoringMode: 'AI',
    skillsAssessed: ['reading'],
    traitsScored: ['Accuracy'],
    skillsProfileAreas: ['single_comp'],
    taskCountRange: '2-3 soal',
    prepSeconds: 0,
    responseSeconds: 90,
    hasBeepBeforeRecord: false,
    whvTipId: 'Usahakan tidak lebih dari 1,5 menit per soal. Jawab cepat agar waktu Reading cukup untuk FIB-DD dan FIB-DND.',
    summaryId:
      'Memilih SATU jawaban paling tepat dari 4 pilihan berdasarkan teks bacaan singkat (70-110 kata).',
    strategyBefore: [
      'Biasakan membaca pertanyaan terlebih dahulu untuk tahu jenis pertanyaan: ide utama, detail spesifik, tujuan penulis, atau inferensi.'
    ],
    strategyDuring: [
      'Eliminasi opsi yang bertentangan atau tidak disebut di teks.',
      'Jika ragu, tetap pilih opsi yang paling mendekati karena tidak ada pengurangan nilai.'
    ],
    languageFocus: 'Kenali kata kerja sikap penulis (criticize, advocate, question, demonstrate) dan kesimpulan tersirat.',
    zeroScoreTraps: [
      'Mengosongkan jawaban atau menghabiskan terlalu banyak waktu di satu soal.'
    ],
    checklist: [
      'Saya membaca pertanyaan sebelum memindai teks.',
      'Saya tidak menghabiskan waktu berlebihan pada tipe soal ini.'
    ]
  },

  // PART 3: LISTENING (8)
  {
    code: 'SST',
    part: 3,
    section: 'listening',
    name: 'Summarize Spoken Text',
    shortName: 'Summarize Spoken',
    isScored: true,
    isNew2025: false,
    impactLevel: 'high',
    scoringMode: 'AI + Human',
    skillsAssessed: ['listening', 'writing'],
    traitsScored: ['Content', 'Form', 'Grammar', 'Vocabulary', 'Spelling'],
    skillsProfileAreas: ['short_writing', 'multi_comp'],
    taskCountRange: '1 soal',
    prepSeconds: 0,
    responseSeconds: 600,
    hasBeepBeforeRecord: false,
    whvTipId: 'Punya timer 10 menit sendiri. Wajib 50-70 kata (ideal 56-66 kata), kalimat lengkap dengan huruf kapital di awal dan titik di akhir, serta tanpa typo.',
    summaryId:
      'Mendengarkan rekaman kuliah 60-90 detik lalu menulis ringkasan singkat sepanjang 50-70 kata.',
    strategyBefore: [
      'Latih menulis kalimat sederhana namun akurat daripada kalimat rumit yang rawan salah tata bahasa.',
      'Biasakan mencatat kata kunci penting dan kata penanda ide utama selama audio diputar.'
    ],
    strategyDuring: [
      'Catat kata kunci utama dan contoh penting saat audio diputar (1x saja).',
      'Mulai ringkasan dengan kalimat topik ("The speaker discussed..."), lanjut 2-3 poin pendukung, dan tutup dengan kesimpulan.',
      'Gunakan sisa waktu untuk memastikan jumlah kata 50-70 kata dan mengecek seluruh ejaan.'
    ],
    languageFocus: 'Gunakan frasa ringkasan: "The lecture explains...", "Furthermore, the speaker emphasizes...", "Consequently...".',
    zeroScoreTraps: [
      'Jumlah kata di bawah 40 atau di atas 100 (di luar 50-70 sudah memotong Form), menulis ALL CAPS, atau menulis hal di luar audio.'
    ],
    checklist: [
      'Jumlah kata saya tepat berada di antara 50 sampai 70 kata.',
      'Ringkasan berupa paragraf utuh (bukan bullet points) dan ejaan sudah dicek.'
    ]
  },
  {
    code: 'MCMA-L',
    part: 3,
    section: 'listening',
    name: 'Multiple Choice, Multiple Answers (Listening)',
    shortName: 'MC Multiple (Listen)',
    isScored: true,
    isNew2025: false,
    impactLevel: 'low',
    scoringMode: 'AI',
    skillsAssessed: ['listening'],
    traitsScored: ['Accuracy (Negative Marking)'],
    skillsProfileAreas: ['single_comp'],
    taskCountRange: '2-3 soal',
    prepSeconds: 7,
    responseSeconds: 90,
    hasBeepBeforeRecord: false,
    whvTipId: 'Ada negative marking dan bobotnya kecil. Pilih hanya 1-2 opsi yang benar-benar kamu dengar buktinya.',
    summaryId:
      'Mendengarkan rekaman 80-120 detik dan memilih lebih dari satu pernyataan yang benar sesuai audio.',
    strategyBefore: [
      'Latih membedakan ide pokok pembicara dari jebakan kata yang memang disebut di audio tetapi konteksnya disangkal/berbeda.'
    ],
    strategyDuring: [
      'Manfaatkan 7 detik sebelum audio mulai untuk membaca pertanyaan dan kata kunci opsi.',
      'Dengarkan sampai kalimat terakhir karena pembicara sering mengubah atau meralat pernyataannya.',
      'Jangan menebak opsi yang tidak yakin.'
    ],
    languageFocus: 'Waspadai kata penyangkal seperti "used to think", "contrary to popular belief", "actually".',
    zeroScoreTraps: [
      'Memilih lebih banyak opsi salah daripada benar (skor minimum 0).'
    ],
    checklist: [
      'Saya membaca pertanyaan dalam 7 detik sebelum audio diputar.',
      'Saya hanya mencentang opsi yang benar-benar saya yakini.'
    ]
  },
  {
    code: 'FIB-L',
    part: 3,
    section: 'listening',
    name: 'Fill in the Blanks (Type In)',
    shortName: 'Listening Fill Blanks',
    isScored: true,
    isNew2025: false,
    impactLevel: 'high',
    scoringMode: 'AI',
    skillsAssessed: ['listening'],
    traitsScored: ['Accuracy & Spelling (Partial Credit)'],
    skillsProfileAreas: ['single_comp'],
    taskCountRange: '2-3 soal',
    prepSeconds: 7,
    responseSeconds: 90,
    hasBeepBeforeRecord: false,
    whvTipId: 'Ketik atau catat cepat sambil mengikuti kursor di teks. Setelah audio selesai, cek akhiran -s/-ed dan ejaan, karena salah satu huruf dianggap salah.',
    summaryId:
      'Mendengarkan rekaman 30-60 detik sambil mengetik kata yang hilang langsung ke dalam transkrip di layar.',
    strategyBefore: [
      'Latih ejaan kata akademik umum dan kata dengan konsonan ganda (accommodation, environment, research, statistics).',
      'Kuasai tebakan gramatika: apakah blank butuh noun jamak, past tense -ed, atau adverb -ly.'
    ],
    strategyDuring: [
      'Dalam 7 detik sebelum audio mulai, baca sekilas paragraf agar tahu letak semua blank.',
      'Saat audio berjalan, gerakkan kursor mengikuti bacaan; boleh ketik langsung atau tulis singkatan cepat di catatan.',
      'Setelah audio berhenti, periksa ejaan dan kesesuaian grammar di setiap blank. Boleh pakai British atau American spelling secara konsisten.'
    ],
    languageFocus: 'Periksa plural (-s/-es), past tense (-ed), third-person singular (-s), serta homofon (their/there, affect/effect).',
    zeroScoreTraps: [
      'Salah ejaan, tertinggal huruf s/ed, atau membiarkan blank kosong.'
    ],
    checklist: [
      'Saya mengikuti teks mengikuti kecepatan pembicara.',
      'Saya mengecek ejaan dan akhiran gramatika setiap kata sebelum Next.'
    ]
  },
  {
    code: 'HCS',
    part: 3,
    section: 'listening',
    name: 'Highlight Correct Summary',
    shortName: 'Highlight Summary',
    isScored: true,
    isNew2025: false,
    impactLevel: 'low',
    scoringMode: 'AI',
    skillsAssessed: ['listening', 'reading'],
    traitsScored: ['Accuracy'],
    skillsProfileAreas: ['multi_comp'],
    taskCountRange: '2-3 soal',
    prepSeconds: 10,
    responseSeconds: 90,
    hasBeepBeforeRecord: false,
    whvTipId: 'Fokus mendengarkan dan catat ide utama dulu; jangan membaca 4 paragraf panjang sambil mendengar karena memecah konsentrasi.',
    summaryId:
      'Mendengarkan rekaman 30-90 detik dan memilih SATU dari 4 paragraf ringkasan yang paling akurat.',
    strategyBefore: [
      'Kenali 3 pola opsi salah: (1) maknanya bertentangan, (2) menambah info yang tidak ada di audio, (3) hanya membahas detail kecil dan melewatkan ide utama.'
    ],
    strategyDuring: [
      'Skim 1-2 kalimat awal opsi dalam 10 detik untuk menebak topik, lalu fokus penuh mendengar dan mencatat.',
      'Setelah audio selesai, eliminasi 3 paragraf yang bertentangan atau terlalu sempit.'
    ],
    languageFocus: 'Bandingkan subjek, angka, sebab-akibat, dan kesimpulan di setiap pilihan.',
    zeroScoreTraps: [
      'Tidak memilih opsi apa pun atau tertipu oleh opsi yang mengulang beberapa kata audio tetapi membalik maknanya.'
    ],
    checklist: [
      'Saya mencatat ide utama saat mendengar tanpa terdistraksi bacaan panjang.',
      'Saya mengeliminasi opsi yang berisi informasi tambahan atau makna keliru.'
    ]
  },
  {
    code: 'MCSA-L',
    part: 3,
    section: 'listening',
    name: 'Multiple Choice, Single Answer (Listening)',
    shortName: 'MC Single (Listen)',
    isScored: true,
    isNew2025: false,
    impactLevel: 'low',
    scoringMode: 'AI',
    skillsAssessed: ['listening'],
    traitsScored: ['Accuracy'],
    skillsProfileAreas: ['single_comp'],
    taskCountRange: '2-3 soal',
    prepSeconds: 7,
    responseSeconds: 75,
    hasBeepBeforeRecord: false,
    whvTipId: 'Kerjakan cepat agar masih punya banyak sisa waktu untuk Highlight Incorrect Words dan Write from Dictation di akhir.',
    summaryId:
      'Mendengarkan audio 30-60 detik lalu memilih SATU jawaban paling benar dari 4 pilihan.',
    strategyBefore: [
      'Latih menangkap tujuan dan nada pembicara (setuju, skeptis, menjelaskan proses, memberi peringatan).'
    ],
    strategyDuring: [
      'Baca pertanyaan dalam 7 detik sebelum audio mulai.',
      'Pilih opsi yang paling sesuai makna keseluruhan audio; jika ragu tetap pilih satu.'
    ],
    languageFocus: 'Perhatikan konotasi kata dan intonasi pembicara.',
    zeroScoreTraps: [
      'Menghabiskan terlalu banyak waktu hingga kekurangan waktu untuk Write from Dictation.'
    ],
    checklist: [
      'Saya mengidentifikasi fokus pertanyaan sebelum audio dimulai.',
      'Saya menjaga manajemen waktu agar cepat lanjut.'
    ]
  },
  {
    code: 'SMW',
    part: 3,
    section: 'listening',
    name: 'Select Missing Word',
    shortName: 'Select Missing Word',
    isScored: true,
    isNew2025: false,
    impactLevel: 'low',
    scoringMode: 'AI',
    skillsAssessed: ['listening'],
    traitsScored: ['Accuracy'],
    skillsProfileAreas: ['single_comp'],
    taskCountRange: '1-2 soal',
    prepSeconds: 7,
    responseSeconds: 60,
    hasBeepBeforeRecord: false,
    whvTipId: 'Perhatikan topik di instruksi dan dengarkan 2 kalimat terakhir sebelum bunyi beep. Biasanya ada kata transisi (however, therefore) yang memberi petunjuk.',
    summaryId:
      'Mendengarkan rekaman 20-70 detik di mana kata atau frasa paling akhir diganti bunyi BEEP, lalu memilih pelengkap yang tepat.',
    strategyBefore: [
      'Latih memprediksi kelanjutan kalimat dari alur logika (sebab-akibat, kontras, contoh).'
    ],
    strategyDuring: [
      'Baca topik pada instruksi dan lihat sekilas opsi dalam 7 detik.',
      'Fokus pada makna terutama di bagian akhir rekaman menjelang bunyi beep.'
    ],
    languageFocus: 'Waspadai kata penghubung sebelum beep: "on the other hand", "for this reason", "despite".',
    zeroScoreTraps: [
      'Melamun di 10 detik terakhir rekaman dan melewatkan kalimat sebelum beep.'
    ],
    checklist: [
      'Saya memperhatikan topik dari instruksi dan membaca opsi sekilas.',
      'Saya berkonsentrasi penuh di bagian akhir rekaman.'
    ]
  },
  {
    code: 'HIW',
    part: 3,
    section: 'listening',
    name: 'Highlight Incorrect Words',
    shortName: 'Highlight Incorrect',
    isScored: true,
    isNew2025: false,
    impactLevel: 'high',
    scoringMode: 'AI',
    skillsAssessed: ['listening', 'reading'],
    traitsScored: ['Accuracy (Negative Marking)'],
    skillsProfileAreas: ['multi_comp'],
    taskCountRange: '2-3 soal',
    prepSeconds: 10,
    responseSeconds: 90,
    hasBeepBeforeRecord: false,
    whvTipId: 'Penyumbang poin besar untuk Listening dan Reading. Ikuti setiap kata dengan kursor; ada negative marking, jadi klik hanya kata yang benar-benar beda.',
    summaryId:
      'Membaca transkrip sambil mendengar audio (15-60 detik), lalu mengklik 5-6 kata tunggal di teks yang berbeda dari suara pembicara.',
    strategyBefore: [
      'Biasakan membaca teks cepat mengikuti penutur dengan berbagai aksen (British, American, Australian).',
      'Ketahui bahwa kata yang salah biasanya tidak muncul bersebelahan dan selalu berupa 1 kata tunggal.'
    ],
    strategyDuring: [
      'Letakkan kursor di kata pertama sebelum 10 detik berakhir.',
      'Gerakkan kursor seiring suara pembicara dan klik SEGERA kata yang berbeda.',
      'Jika tertinggal satu kata, jangan berhenti mencari; segera lompat mengikuti posisi pembicara saat ini. Jangan asal menebak karena salah klik memotong nilai.'
    ],
    languageFocus: 'Perbedaan bunyi tipis seperti prefiks/sufiks (increase vs decrease, internal vs external, realistic vs unrealistic).',
    zeroScoreTraps: [
      'Mengklik banyak kata secara acak (terkena negative marking hingga skor 0).'
    ],
    checklist: [
      'Saya memposisikan kursor sebelum audio mulai dan terus mengikuti penutur.',
      'Saya hanya mengklik kata yang saya dengar jelas berbeda (sekitar 4-6 kata).'
    ]
  },
  {
    code: 'WFD',
    part: 3,
    section: 'listening',
    name: 'Write from Dictation',
    shortName: 'Write from Dictation',
    isScored: true,
    isNew2025: false,
    impactLevel: 'high',
    scoringMode: 'AI',
    skillsAssessed: ['listening', 'writing'],
    traitsScored: ['Accuracy & Spelling (Partial Credit per Word)'],
    skillsProfileAreas: ['reproducing'],
    taskCountRange: '3-4 soal',
    prepSeconds: 7,
    responseSeconds: 90,
    hasBeepBeforeRecord: false,
    whvTipId: 'Salah satu tipe paling berpengaruh. Setiap kata benar bernilai 1 poin untuk Listening dan Writing. Sisakan 5-6 menit untuk 3-4 soal WFD di akhir tes.',
    summaryId:
      'Mendengarkan satu kalimat singkat (8-13 kata) lalu mengetikkannya persis kata demi kata ke dalam kotak jawaban.',
    strategyBefore: [
      'Pilih satu metode tetap sejak latihan: mengetik langsung huruf awal kata (first-letter typing) atau menulis tangan di whiteboard dulu.',
      'Kuasai ejaan kata akademik dan perhatikan bunyi akhiran -s/-es/-ed yang sering samar.'
    ],
    strategyDuring: [
      'Fokus penuh menangkap makna kalimat saat audio diputar (hanya 1 kali).',
      'Langsung ketik kata kunci yang diingat lalu lengkapi kata sambung (a, an, the, of, in, is/are) menggunakan logika grammar.',
      'Awali kalimat dengan huruf kapital, akhiri dengan tanda titik, dan periksa setiap ejaan (British/American sama-sama diterima).'
    ],
    languageFocus: 'Cek bentuk singular/plural, artikel, tense kata kerja, dan homofon umum.',
    zeroScoreTraps: [
      'Kehabisan waktu di bagian Listening sebelum mencapai WFD. Selalu jaga timer Part 3 agar WFD tersisa minimal 5 menit.'
    ],
    checklist: [
      'Saya menyisakan cukup waktu di akhir Listening untuk WFD.',
      'Saya mengecek huruf kapital awal, titik akhir, grammar, dan ejaan tiap kata.'
    ]
  }
];
