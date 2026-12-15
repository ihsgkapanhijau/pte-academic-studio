// 53 Speaking questions covering all 8 Speaking task types (including 2025 SGD & RTS).

export const SPEAKING_QUESTIONS = [
  // ================= PERSONAL INTRODUCTION (2) =================
  {
    id: 'pi-01',
    taskCode: 'PI',
    title: 'Perkenalan Umum & Tujuan WHV / Studi',
    difficulty: 'dasar',
    topic: 'Personal Goal',
    prompt:
      'Please introduce yourself. You could talk about one or more of the following: your current work or studies, your interests, why you are taking PTE Academic, and your plans for the future.',
    explanationId:
      'Tugas ini tidak masuk skor, tetapi rekamannya dikirim ke institusi bersama laporan skor. Bicara natural sekitar 20-25 detik.',
    modelAnswer:
      'Hello, my name is Andi, and I am from Jakarta, Indonesia. Currently, I work as an operations coordinator while preparing to apply for an Australian Work and Holiday Visa. In my free time, I enjoy hiking and learning about sustainable agriculture. I am taking PTE Academic to demonstrate my English proficiency and achieve my target score so I can gain international work experience in Australia.'
  },
  {
    id: 'pi-02',
    taskCode: 'PI',
    title: 'Latar Belakang Akademik & Pengalaman',
    difficulty: 'dasar',
    topic: 'Background',
    prompt:
      'Briefly introduce yourself to the test reviewers. Mention where you are from, what skills you have developed recently, and how English supports your upcoming goals.',
    explanationId:
      'Gunakan tempo wajar dan jaga jarak mikrofon sekitar 2 jari dari sudut mulut agar suara tidak pecah.',
    modelAnswer:
      'Hi, my name is Rina and I live in Surabaya. Over the past three years, I have worked in hospitality and customer service, which strengthened my communication skills. I am taking the PTE Academic test because I plan to relocate abroad for work and further training. Improving my spoken and written English will help me collaborate effectively in an international workplace.'
  },

  // ================= READ ALOUD (8) =================
  {
    id: 'ra-01',
    taskCode: 'RA',
    title: 'Logistics Planning Across Supply Chains',
    difficulty: 'dasar',
    topic: 'Business',
    prompt:
      'Effective supply chain coordination connects manufacturers, regional warehouses, and retail stores into one reliable network. When analysts forecast seasonal demand accurately, companies prevent costly shortages, cut unnecessary shipping delays, and deliver fresh products to customers on schedule.',
    senseGroups: [
      'Effective supply chain coordination / connects manufacturers, regional warehouses, and retail stores / into one reliable network.',
      'When analysts forecast seasonal demand accurately,',
      'companies prevent costly shortages, / cut unnecessary shipping delays, / and deliver fresh products to customers on schedule.'
    ],
    explanationId:
      'Beri jeda singkat setelah kata "accurately" dan di tiap tanda koma pada daftar tiga tindakan di akhir kalimat, lalu turunkan intonasi di kata "schedule".',
    modelAnswer:
      'Effective supply chain coordination connects manufacturers, regional warehouses, and retail stores into one reliable network. When analysts forecast seasonal demand accurately, companies prevent costly shortages, cut unnecessary shipping delays, and deliver fresh products to customers on schedule.'
  },
  {
    id: 'ra-02',
    taskCode: 'RA',
    title: 'Exoplanet Atmospheric Signals',
    difficulty: 'menengah',
    topic: 'Astronomy',
    prompt:
      'Space telescopes orbiting high above Earth’s clouds can detect faint chemical fingerprints when distant planets pass in front of their parent stars. By measuring tiny shifts in starlight wavelengths, astrophysicists identify water vapour and methane across worlds located dozens of light-years away.',
    senseGroups: [
      'Space telescopes orbiting high above Earth’s clouds / can detect faint chemical fingerprints',
      'when distant planets pass in front of their parent stars.',
      'By measuring tiny shifts in starlight wavelengths,',
      'astrophysicists identify water vapour and methane / across worlds located dozens of light-years away.'
    ],
    explanationId:
      'Perhatikan kata majemuk "astrophysicists", "wavelengths", dan "light-years". Tetap jaga ritme bicara tanpa mengulang suku kata.',
    modelAnswer:
      'Space telescopes orbiting high above Earth’s clouds can detect faint chemical fingerprints when distant planets pass in front of their parent stars. By measuring tiny shifts in starlight wavelengths, astrophysicists identify water vapour and methane across worlds located dozens of light-years away.'
  },
  {
    id: 'ra-03',
    taskCode: 'RA',
    title: 'Urban Green Infrastructure',
    difficulty: 'dasar',
    topic: 'Environment',
    prompt:
      'Municipal planners are increasingly investing in urban parks and shaded street corridors to reduce extreme summer temperatures. Beyond cooling crowded neighbourhoods, these green spaces absorb heavy rainfall and provide accessible areas where residents can exercise and unwind.',
    senseGroups: [
      'Municipal planners are increasingly investing / in urban parks and shaded street corridors / to reduce extreme summer temperatures.',
      'Beyond cooling crowded neighbourhoods,',
      'these green spaces absorb heavy rainfall / and provide accessible areas / where residents can exercise and unwind.'
    ],
    explanationId:
      'Sambungkan kata benda dan kata kerja secara mulus ("invest-ing in", "absorb heavy"). Akhiran -s pada "parks", "corridors", "spaces" harus terdengar jelas.',
    modelAnswer:
      'Municipal planners are increasingly investing in urban parks and shaded street corridors to reduce extreme summer temperatures. Beyond cooling crowded neighbourhoods, these green spaces absorb heavy rainfall and provide accessible areas where residents can exercise and unwind.'
  },
  {
    id: 'ra-04',
    taskCode: 'RA',
    title: 'Sleep and Memory Consolidation',
    difficulty: 'menengah',
    topic: 'Neuroscience',
    prompt:
      'During deep sleep, the human brain actively sorts through newly acquired information and strengthens connections between relevant neurons. Consequently, students who maintain consistent rest schedules tend to recall complex concepts more accurately than peers who sacrifice sleep for late-night revision.',
    senseGroups: [
      'During deep sleep, / the human brain actively sorts through newly acquired information',
      'and strengthens connections between relevant neurons.',
      'Consequently, / students who maintain consistent rest schedules',
      'tend to recall complex concepts more accurately / than peers who sacrifice sleep for late-night revision.'
    ],
    explanationId:
      'Tekankan kata pembanding "more accurately" dan kata transisi "Consequently" agar ritme bicara terdengar alami.',
    modelAnswer:
      'During deep sleep, the human brain actively sorts through newly acquired information and strengthens connections between relevant neurons. Consequently, students who maintain consistent rest schedules tend to recall complex concepts more accurately than peers who sacrifice sleep for late-night revision.'
  },
  {
    id: 'ra-05',
    taskCode: 'RA',
    title: 'Seasonal Agricultural Labour',
    difficulty: 'dasar',
    topic: 'Economics',
    prompt:
      'Regional farms rely heavily on seasonal workers to harvest fruit and vegetables within tight weather windows. When labour shortages occur, growers often adjust planting schedules or adopt automated sorting equipment to ensure fresh produce reaches supermarkets without delay.',
    senseGroups: [
      'Regional farms rely heavily on seasonal workers / to harvest fruit and vegetables / within tight weather windows.',
      'When labour shortages occur,',
      'growers often adjust planting schedules / or adopt automated sorting equipment',
      'to ensure fresh produce reaches supermarkets without delay.'
    ],
    explanationId:
      'Topik relevan dengan kehidupan kerja regional. Jaga kecepatan stabil, tidak perlu terlalu cepat.',
    modelAnswer:
      'Regional farms rely heavily on seasonal workers to harvest fruit and vegetables within tight weather windows. When labour shortages occur, growers often adjust planting schedules or adopt automated sorting equipment to ensure fresh produce reaches supermarkets without delay.'
  },
  {
    id: 'ra-06',
    taskCode: 'RA',
    title: 'Ocean Currents and Climate',
    difficulty: 'menengah',
    topic: 'Geography',
    prompt:
      'Deep ocean currents act like a giant conveyor belt, transporting warm water from the equator toward polar regions and returning cold water toward the tropics. Even minor shifts in salinity or water temperature can alter these circulation patterns over several decades.',
    senseGroups: [
      'Deep ocean currents act like a giant conveyor belt,',
      'transporting warm water from the equator toward polar regions / and returning cold water toward the tropics.',
      'Even minor shifts in salinity or water temperature / can alter these circulation patterns over several decades.'
    ],
    explanationId:
      'Perhatikan perbedaan intonasi naik saat membandingkan "warm water" dan intonasi turun saat "cold water".',
    modelAnswer:
      'Deep ocean currents act like a giant conveyor belt, transporting warm water from the equator toward polar regions and returning cold water toward the tropics. Even minor shifts in salinity or water temperature can alter these circulation patterns over several decades.'
  },
  {
    id: 'ra-07',
    taskCode: 'RA',
    title: 'Digital Archiving in Museums',
    difficulty: 'lanjut',
    topic: 'History',
    prompt:
      'High-resolution three-dimensional scanning allows museums to preserve fragile archaeological artefacts without exposing them to damaging light or humidity. Once uploaded to public databases, scholars worldwide can examine subtle surface inscriptions that were previously invisible to the naked eye.',
    senseGroups: [
      'High-resolution three-dimensional scanning / allows museums to preserve fragile archaeological artefacts',
      'without exposing them to damaging light or humidity.',
      'Once uploaded to public databases,',
      'scholars worldwide can examine subtle surface inscriptions / that were previously invisible to the naked eye.'
    ],
    explanationId:
      'Kata "archaeological artefacts" dan "inscriptions" sering membuat pembaca tersendat. Latih dulu saat waktu persiapan 35 detik.',
    modelAnswer:
      'High-resolution three-dimensional scanning allows museums to preserve fragile archaeological artefacts without exposing them to damaging light or humidity. Once uploaded to public databases, scholars worldwide can examine subtle surface inscriptions that were previously invisible to the naked eye.'
  },
  {
    id: 'ra-08',
    taskCode: 'RA',
    title: 'Public Transit Accessibility',
    difficulty: 'menengah',
    topic: 'Urban Planning',
    prompt:
      'Improving bus frequency and integrating electronic ticketing across train lines significantly encourages commuters to leave private cars at home. When public transport feels predictable and affordable, cities experience lower congestion and cleaner air along major commercial avenues.',
    senseGroups: [
      'Improving bus frequency / and integrating electronic ticketing across train lines',
      'significantly encourages commuters / to leave private cars at home.',
      'When public transport feels predictable and affordable,',
      'cities experience lower congestion / and cleaner air along major commercial avenues.'
    ],
    explanationId:
      'Fokus pada linking words ("leaves at home" -> /livz at/) dan jeda di akhir setiap klausa.',
    modelAnswer:
      'Improving bus frequency and integrating electronic ticketing across train lines significantly encourages commuters to leave private cars at home. When public transport feels predictable and affordable, cities experience lower congestion and cleaner air along major commercial avenues.'
  },

  // ================= REPEAT SENTENCE (10) =================
  {
    id: 'rs-01',
    taskCode: 'RS',
    title: 'Library Card Renewal',
    difficulty: 'dasar',
    topic: 'Campus',
    audioText: 'All students must renew their library cards before Friday afternoon.',
    explanationId: 'Kalimat 10 kata dengan struktur sederhana: Subject + must + Verb + Object + Time.',
    modelAnswer: 'All students must renew their library cards before Friday afternoon.'
  },
  {
    id: 'rs-02',
    taskCode: 'RS',
    title: 'Laboratory Safety Rules',
    difficulty: 'dasar',
    topic: 'Science',
    audioText: 'Protective glasses are required inside the chemistry laboratory at all times.',
    explanationId: 'Tangkap dua blok: "Protective glasses are required" / "inside the chemistry laboratory at all times".',
    modelAnswer: 'Protective glasses are required inside the chemistry laboratory at all times.'
  },
  {
    id: 'rs-03',
    taskCode: 'RS',
    title: 'Research Deadline Extension',
    difficulty: 'menengah',
    topic: 'Academic',
    audioText: 'The professor agreed to extend the submission deadline for our research essay.',
    explanationId: 'Perhatikan preposisi "to" dan "for" yang sering diucapkan cepat.',
    modelAnswer: 'The professor agreed to extend the submission deadline for our research essay.'
  },
  {
    id: 'rs-04',
    taskCode: 'RS',
    title: 'Renewable Solar Investment',
    difficulty: 'menengah',
    topic: 'Environment',
    audioText: 'Governments should invest more heavily in solar power and clean public transport.',
    explanationId: 'Dua objek di belakang: "solar power" dan "clean public transport".',
    modelAnswer: 'Governments should invest more heavily in solar power and clean public transport.'
  },
  {
    id: 'rs-05',
    taskCode: 'RS',
    title: 'Morning Seminar Schedule',
    difficulty: 'dasar',
    topic: 'Campus',
    audioText: 'Tomorrow morning the economics seminar will move to the main auditorium.',
    explanationId: 'Keterangan waktu di depan, lalu subjek dan tempat baru.',
    modelAnswer: 'Tomorrow morning the economics seminar will move to the main auditorium.'
  },
  {
    id: 'rs-06',
    taskCode: 'RS',
    title: 'Data Analysis Software',
    difficulty: 'menengah',
    topic: 'Technology',
    audioText: 'This new software helps researchers analyse large survey results much faster.',
    explanationId: 'Kata kerja "helps researchers analyse" diucapkan berurutan tanpa jeda.',
    modelAnswer: 'This new software helps researchers analyse large survey results much faster.'
  },
  {
    id: 'rs-07',
    taskCode: 'RS',
    title: 'International Orientation',
    difficulty: 'lanjut',
    topic: 'Campus',
    audioText: 'Every international applicant should attend the orientation session before classes begin.',
    explanationId: 'Pecah menjadi dua bagian: "Every international applicant should attend" / "the orientation session before classes begin".',
    modelAnswer: 'Every international applicant should attend the orientation session before classes begin.'
  },
  {
    id: 'rs-08',
    taskCode: 'RS',
    title: 'Marine Habitat Protection',
    difficulty: 'lanjut',
    topic: 'Ecology',
    audioText: 'Reducing plastic waste along coastal towns protects fragile marine habitats from damage.',
    explanationId: 'Subjek gerund ("Reducing plastic waste...") diikuti kata kerja tunggal ("protects").',
    modelAnswer: 'Reducing plastic waste along coastal towns protects fragile marine habitats from damage.'
  },
  {
    id: 'rs-09',
    taskCode: 'RS',
    title: 'Historical Archive Access',
    difficulty: 'menengah',
    topic: 'History',
    audioText: 'Visitors need special permission to inspect the rare historical manuscripts upstairs.',
    explanationId: 'Pastikan bentuk jamak "visitors" dan "manuscripts" terdengar jelas.',
    modelAnswer: 'Visitors need special permission to inspect the rare historical manuscripts upstairs.'
  },
  {
    id: 'rs-10',
    taskCode: 'RS',
    title: 'Team Communication',
    difficulty: 'lanjut',
    topic: 'Workplace',
    audioText: 'Clear communication between departments prevents costly mistakes during busy project launches.',
    explanationId: 'Fokus pada kata kunci utama: clear communication, departments, prevents mistakes, project launches.',
    modelAnswer: 'Clear communication between departments prevents costly mistakes during busy project launches.'
  },

  // ================= DESCRIBE IMAGE (6) =================
  {
    id: 'di-01',
    taskCode: 'DI',
    title: 'Weekly Study Hours by Activity (Horizontal Bar)',
    difficulty: 'dasar',
    topic: 'Education',
    chartSpec: {
      type: 'horizontalBar',
      title: 'Average Weekly Study Hours by Activity (Hours per Week)',
      unit: 'hours',
      items: [
        { label: 'Independent reading', value: 11.4, display: '11.4 hrs' },
        { label: 'Video lectures & notes', value: 8.2, display: '8.2 hrs' },
        { label: 'Practice mock tests', value: 5.6, display: '5.6 hrs' },
        { label: 'Group speaking clubs', value: 3.1, display: '3.1 hrs' },
        { label: 'Vocabulary flashcards', value: 1.9, display: '1.9 hrs' }
      ]
    },
    keyPoints: ['weekly', 'study', 'independent reading', '11.4', 'lectures', '8.2', 'mock', 'flashcards', '1.9'],
    explanationId:
      'Sebutkan topik grafik (rata-rata jam belajar mingguan), aktivitas tertinggi (Independent reading 11.4 jam), terendah (Vocabulary flashcards 1.9 jam), dan perbandingan antar kategori.',
    modelAnswer:
      'This horizontal bar chart illustrates average weekly study hours across five learning activities. Independent reading accounts for the highest duration at 11.4 hours per week, followed by video lectures and notes at 8.2 hours. Practice mock tests occupy 5.6 hours, whereas group speaking clubs take 3.1 hours. Finally, vocabulary flashcards represent the smallest share at 1.9 hours. Overall, reading and lectures make up most weekly study time.'
  },
  {
    id: 'di-02',
    taskCode: 'DI',
    title: 'Digital Reading Habits by Age Bracket (Grouped Bar)',
    difficulty: 'menengah',
    topic: 'Media',
    chartSpec: {
      type: 'groupedBar',
      title: 'Weekly E-Book vs Print Reading by Age (%)',
      unit: '%',
      seriesAName: 'E-Books',
      seriesBName: 'Print Books',
      categories: [
        { label: '18-24', a: 76, b: 48 },
        { label: '25-34', a: 72, b: 54 },
        { label: '35-44', a: 61, b: 63 },
        { label: '45-54', a: 49, b: 70 },
        { label: '55+', a: 34, b: 78 }
      ]
    },
    keyPoints: ['e-books', 'print', 'age', '18-24', '76', '55+', '78', '34'],
    explanationId:
      'Bandingkan dua format (E-Books vs Print Books). Perhatikan pola terbalik: pembaca muda lebih tinggi di E-Books (76%), sedangkan kelompok 55+ jauh lebih tinggi di Print Books (78%).',
    modelAnswer:
      'The grouped bar chart compares weekly e-book and print book readership percentages across five adult age brackets. Among young adults aged 18 to 24, e-book reading leads at 76 percent compared with 48 percent for print. Both formats are nearly balanced in the 35 to 44 group at just over 60 percent. However, older readers aged 55 plus strongly favour print books at 78 percent versus only 34 percent for e-books. Overall, print preference rises with age while digital reading declines.'
  },
  {
    id: 'di-03',
    taskCode: 'DI',
    title: 'City Commuter Transport Trends 2015-2025 (Line Chart)',
    difficulty: 'menengah',
    topic: 'Transport',
    chartSpec: {
      type: 'lineChart',
      title: 'Daily City Commuters by Transport Mode (Thousands)',
      unit: 'k',
      xLabels: ['2015', '2017', '2019', '2021', '2023', '2025'],
      series: [
        { name: 'Train & Metro', values: [120, 145, 175, 130, 190, 230] },
        { name: 'Private Car', values: [210, 205, 195, 180, 165, 150] },
        { name: 'Cycling', values: [35, 48, 62, 78, 95, 115] }
      ]
    },
    keyPoints: ['commuters', '2015', '2025', 'train', 'metro', '230', 'car', '150', 'cycling'],
    explanationId:
      'Fokus pada arah tren dari tahun 2015 ke 2025: Train & Metro serta Cycling naik, sementara Private Car turun konsisten.',
    modelAnswer:
      'This line graph shows trends in daily city commuters across three transport modes between 2015 and 2025, measured in thousands. Train and metro usage rose substantially from 120 thousand in 2015 to a peak of 230 thousand in 2025, despite a temporary dip in 2021. Similarly, cycling tripled steadily from 35 thousand to 115 thousand over the decade. In contrast, private car commuting declined consistently from 210 thousand to 150 thousand. Overall, commuters increasingly shifted toward rail and cycling.'
  },
  {
    id: 'di-04',
    taskCode: 'DI',
    title: 'Household Renewable Energy Mix (Pie Chart)',
    difficulty: 'dasar',
    topic: 'Energy',
    chartSpec: {
      type: 'pieChart',
      title: 'Household Electricity Sources in Surveyed Region',
      items: [
        { label: 'Rooftop Solar', value: 42 },
        { label: 'Wind Grid', value: 26 },
        { label: 'Natural Gas', value: 18 },
        { label: 'Hydro Power', value: 14 }
      ]
    },
    keyPoints: ['electricity', 'solar', '42', 'wind', '26', 'gas', '18', 'hydro', '14'],
    explanationId:
      'Pada pie chart, sebutkan porsi terbesar (Rooftop Solar 42%), porsi kedua, dan porsi terkecil (Hydro Power 14%), lalu buat kesimpulan.',
    modelAnswer:
      'The pie chart presents the breakdown of household electricity sources in the surveyed region. Rooftop solar accounts for the largest share at 42 percent, followed by the wind grid at 26 percent. Natural gas makes up 18 percent of total electricity, while hydro power represents the smallest proportion at 14 percent. Overall, renewable sources combined supply more than four-fifths of household power.'
  },
  {
    id: 'di-05',
    taskCode: 'DI',
    title: 'Plastic Bottle Recycling Process (Process Flow)',
    difficulty: 'menengah',
    topic: 'Industry',
    chartSpec: {
      type: 'processFlow',
      title: 'Five-Stage Plastic Bottle Recycling Cycle',
      steps: [
        { step: '1. Collection', detail: 'Bins & depots gather used PET bottles' },
        { step: '2. Sorting', detail: 'Optical scanners separate by colour & resin' },
        { step: '3. Shredding', detail: 'Bottles crushed and washed into clean flakes' },
        { step: '4. Melting', detail: 'Flakes melted and formed into recycled pellets' },
        { step: '5. Remaking', detail: 'Pellets moulded into new bottles or fibres' }
      ]
    },
    keyPoints: ['recycling', 'collection', 'sorting', 'shredding', 'flakes', 'melting', 'pellets', 'remaking'],
    explanationId:
      'Untuk diagram proses, gunakan kata penghubung urutan: First, Next, After that, Subsequently, Finally.',
    modelAnswer:
      'This flow diagram outlines the five main stages of the plastic bottle recycling process. First, used PET bottles are gathered through collection bins and depots. Next, optical scanners sort the bottles by colour and resin type. After that, the sorted plastic is shredded and washed into clean flakes. Subsequently, these flakes are melted into uniform recycled pellets. Finally, the pellets are moulded into new bottles or textile fibres, completing the cycle.'
  },
  {
    id: 'di-06',
    taskCode: 'DI',
    title: 'Regional WHV Visa & Wage Comparison (Data Table)',
    difficulty: 'lanjut',
    topic: 'Work & Migration',
    chartSpec: {
      type: 'dataTable',
      title: 'Sample Regional Job Sectors Overview',
      headers: ['Sector', 'Avg Hourly ($)', 'Peak Season', 'Accommodation'],
      rows: [
        ['Fruit Picking', '29', 'Dec - Mar', 'On-farm hostel'],
        ['Hospitality', '31', 'Jun - Sep', 'Shared rental'],
        ['Warehousing', '34', 'Year-round', 'Suburban flat'],
        ['Tourism Guide', '32', 'May - Oct', 'Staff lodge']
      ]
    },
    keyPoints: ['sector', 'hourly', 'warehousing', '34', 'fruit picking', '29', 'hospitality', 'season'],
    explanationId:
      'Untuk tabel, JANGAN baca semua sel satu per satu. Pilih kolom penting: upah tertinggi (Warehousing $34), terendah (Fruit Picking $29), dan variasi musim.',
    modelAnswer:
      'This table summarizes four regional job sectors by hourly pay, peak season, and accommodation options. Warehousing offers the highest average pay at 34 dollars per hour with year-round demand, whereas fruit picking records the lowest at 29 dollars during December to March. Hospitality and tourism guide roles sit in the middle at 31 and 32 dollars per hour respectively. Overall, pay rates and peak seasons vary noticeably across industries.'
  },

  // ================= RETELL LECTURE (5) =================
  {
    id: 'rl-01',
    taskCode: 'RL',
    title: 'Why Cities Build Underground Metro Systems',
    difficulty: 'dasar',
    topic: 'Urban Engineering',
    topicCue: 'Listen to a short lecture on urban transport engineering.',
    audioText:
      'Modern metropolitan areas face a fundamental spatial problem: surface roads cannot expand indefinitely without demolishing homes and parks. Consequently, urban engineers turn underground by constructing metro rail networks. Although tunnelling requires massive upfront capital and years of excavation, underground trains move tens of thousands of passengers per hour without interrupting street traffic. Furthermore, electric metro systems produce far lower carbon emissions per passenger than private vehicles, encouraging dense, walkable neighbourhoods around each station.',
    keyPoints: ['surface roads', 'underground', 'metro', 'capital', 'passengers', 'carbon emissions', 'walkable'],
    explanationId:
      'Tangkap masalah (jalan di permukaan terbatas), solusi (kereta bawah tanah), kendala (biaya awal besar), dan dua manfaat (kapasitas tinggi & rendah emisi).',
    modelAnswer:
      'The lecture discusses why modern cities construct underground metro systems. Because surface roads cannot easily expand without removing buildings, engineers build rail networks below ground. Although tunnelling is expensive and time-consuming initially, metro trains carry large numbers of passengers efficiently without worsening street congestion. Additionally, electric metros lower carbon emissions per traveller and support walkable communities.'
  },
  {
    id: 'rl-02',
    taskCode: 'RL',
    title: 'Coffee Roasting and Flavour Chemistry',
    difficulty: 'menengah',
    topic: 'Food Science',
    topicCue: 'Listen to a lecture about food chemistry in coffee roasting.',
    audioText:
      'Green coffee beans look pale and smell grassy before heat transforms them inside a drum roaster. As temperatures climb past one hundred eighty degrees Celsius, two critical reactions occur: caramelisation of natural sugars and the Maillard reaction between amino acids and carbohydrates. Light roasts preserve bright, fruity acidity typical of the bean origin, while longer, darker roasts break down those acids and create deeper bitter-sweet chocolate notes. Roasters therefore stop the heat at precise seconds to balance aroma and body.',
    keyPoints: ['green coffee', 'heat', 'caramelisation', 'maillard', 'light', 'acidity', 'dark', 'chocolate'],
    explanationId:
      'Catat reaksi kimia (caramelisation & Maillard) serta kontras antara light roast (fruity acidity) vs dark roast (bitter-sweet).',
    modelAnswer:
      'The speaker explains how roasting temperature shapes the flavour of coffee beans. Raw green beans undergo caramelisation and the Maillard reaction once heated inside a roaster. Light roasts retain natural fruity acidity from the coffee origin, whereas darker roasts reduce acidity and develop stronger bitter-sweet notes. Consequently, roasters carefully time the heating process to achieve the desired flavour balance.'
  },
  {
    id: 'rl-03',
    taskCode: 'RL',
    title: 'The Economics of Attention and Notifications',
    difficulty: 'menengah',
    topic: 'Psychology',
    topicCue: 'Listen to a psychology lecture on digital distraction.',
    audioText:
      'Every time a smartphone notification chimes, the brain experiences a brief shift in attention known as switching cost. Research in cognitive psychology shows that even if a person glances at a message for only three seconds, it can take several minutes to regain deep concentration on a complex reading task. App designers intentionally use variable rewards, similar to slot machines, to keep users checking feeds frequently. Turning off non-urgent alerts during study sessions therefore dramatically improves both comprehension and completion speed.',
    keyPoints: ['notification', 'switching cost', 'concentration', 'variable rewards', 'alerts', 'comprehension'],
    explanationId:
      'Kata kunci penting: switching cost, 3 seconds vs minutes to refocus, variable rewards, turning off alerts.',
    modelAnswer:
      'This lecture examines how smartphone notifications disrupt human concentration. Psychologists refer to this interruption as a switching cost, where even a three-second glance forces the brain to spend minutes regaining deep focus. Furthermore, apps rely on variable rewards to encourage frequent checking. Therefore, disabling non-essential alerts during study time significantly improves reading comprehension and efficiency.'
  },
  {
    id: 'rl-04',
    taskCode: 'RL',
    title: 'Coral Bleaching and Marine Recovery',
    difficulty: 'lanjut',
    topic: 'Marine Biology',
    topicCue: 'Listen to a marine biology lecture on coral reefs.',
    audioText:
      'Coral reefs support roughly a quarter of all marine species despite covering less than one percent of the ocean floor. Healthy corals rely on microscopic algae living inside their tissues, which supply food through photosynthesis and give reefs their vivid colours. When ocean temperatures rise abnormally for weeks, stressed corals expel these algae and turn stark white, a process called coral bleaching. Fortunately, if water cools quickly and local pollution stays low, surviving reefs can gradually recover their symbiotic algae.',
    keyPoints: ['marine species', 'algae', 'photosynthesis', 'temperature', 'bleaching', 'recover'],
    explanationId:
      'Fokus pada hubungan simbiosis karang dan alga, penyebab bleaching (suhu laut naik), dan syarat pemulihan.',
    modelAnswer:
      'The speaker explains the causes and potential recovery of coral bleaching. Coral reefs host about a quarter of marine life and depend on internal algae for food and colour. However, prolonged high ocean temperatures cause corals to expel these algae, turning them white. Even so, the lecture notes that reefs can recover if water cools rapidly and local pollution is controlled.'
  },
  {
    id: 'rl-05',
    taskCode: 'RL',
    title: 'Micro-habits in Language Learning',
    difficulty: 'dasar',
    topic: 'Education',
    topicCue: 'Listen to an education talk on consistent study habits.',
    audioText:
      'Many adult learners abandon new languages because they schedule exhausting two-hour weekend cramming sessions that quickly feel unsustainable. Cognitive memory studies consistently demonstrate that distributed practice, such as twenty minutes every single morning, builds stronger long-term recall. By pairing short listening clips with immediate speaking repetition, learners keep neural pathways active throughout the week without triggering mental fatigue. Consistency, rather than occasional intensity, turns passive vocabulary into confident spoken fluency.',
    keyPoints: ['cramming', 'distributed practice', 'twenty minutes', 'long-term recall', 'consistency', 'fluency'],
    explanationId:
      'Kontras jelas antara belajar maraton akhir pekan vs latihan rutin 20 menit setiap hari.',
    modelAnswer:
      'The talk highlights why daily micro-habits outperform long weekend study marathons in language learning. Research shows that distributed practice, like twenty minutes each day, creates stronger long-term memory than intense cramming. Combining brief listening with speaking practice keeps skills active without causing burnout. Ultimately, steady daily consistency leads to confident fluency.'
  },

  // ================= ANSWER SHORT QUESTION (12) =================
  {
    id: 'asq-01',
    taskCode: 'ASQ',
    title: 'Measurement of Temperature',
    difficulty: 'dasar',
    topic: 'Science',
    audioText: 'What instrument is commonly used to measure body or room temperature?',
    acceptedAnswers: ['thermometer', 'a thermometer'],
    explanationId: 'Alat pengukur suhu adalah thermometer.'
  },
  {
    id: 'asq-02',
    taskCode: 'ASQ',
    title: 'Hundred Years Period',
    difficulty: 'dasar',
    topic: 'Vocabulary',
    audioText: 'What word describes a period of one hundred years?',
    acceptedAnswers: ['century', 'a century'],
    explanationId: 'Periode 100 tahun = century (10 tahun = decade).'
  },
  {
    id: 'asq-03',
    taskCode: 'ASQ',
    title: 'Plant-Eating Animals',
    difficulty: 'dasar',
    topic: 'Biology',
    audioText: 'What do we call animals that eat only plants rather than meat?',
    acceptedAnswers: ['herbivores', 'herbivore'],
    explanationId: 'Pemakan tumbuhan = herbivores.'
  },
  {
    id: 'asq-04',
    taskCode: 'ASQ',
    title: 'Author of a Novel',
    difficulty: 'dasar',
    topic: 'Literature',
    audioText: 'What is the profession of a person who writes novels and fiction books?',
    acceptedAnswers: ['author', 'writer', 'novelist', 'an author', 'a writer'],
    explanationId: 'Penulis novel/buku disebut author, writer, atau novelist.'
  },
  {
    id: 'asq-05',
    taskCode: 'ASQ',
    title: 'Liquid to Gas',
    difficulty: 'menengah',
    topic: 'Physics',
    audioText: 'What process occurs when liquid water turns into water vapour through heating?',
    acceptedAnswers: ['evaporation', 'boiling'],
    explanationId: 'Perubahan cair menjadi uap/gas adalah evaporation.'
  },
  {
    id: 'asq-06',
    taskCode: 'ASQ',
    title: 'Opposite of Temporary',
    difficulty: 'dasar',
    topic: 'Vocabulary',
    audioText: 'What is the opposite of the word temporary?',
    acceptedAnswers: ['permanent'],
    explanationId: 'Lawan kata temporary (sementara) adalah permanent.'
  },
  {
    id: 'asq-07',
    taskCode: 'ASQ',
    title: 'Book of Word Definitions',
    difficulty: 'dasar',
    topic: 'Education',
    audioText: 'Which reference book lists words in alphabetical order along with their meanings?',
    acceptedAnswers: ['dictionary', 'a dictionary'],
    explanationId: 'Buku daftar kata dan artinya adalah dictionary.'
  },
  {
    id: 'asq-08',
    taskCode: 'ASQ',
    title: 'Annual Frequency',
    difficulty: 'menengah',
    topic: 'Vocabulary',
    audioText: 'If an event happens once every year, which adjective describes its frequency?',
    acceptedAnswers: ['annual', 'annually', 'yearly'],
    explanationId: 'Terjadi setahun sekali = annual / yearly.'
  },
  {
    id: 'asq-09',
    taskCode: 'ASQ',
    title: 'Medical Heart Specialist',
    difficulty: 'lanjut',
    topic: 'Medicine',
    audioText: 'What do we call a medical doctor who specializes in treating heart conditions?',
    acceptedAnswers: ['cardiologist', 'a cardiologist'],
    explanationId: 'Dokter spesialis jantung adalah cardiologist.'
  },
  {
    id: 'asq-10',
    taskCode: 'ASQ',
    title: 'Direction Opposite East',
    difficulty: 'dasar',
    topic: 'Geography',
    audioText: 'On a standard compass, which direction lies directly opposite east?',
    acceptedAnswers: ['west'],
    explanationId: 'Lawan arah timur (east) adalah barat (west).'
  },
  {
    id: 'asq-11',
    taskCode: 'ASQ',
    title: 'Payment for Rented Home',
    difficulty: 'dasar',
    topic: 'Daily Life',
    audioText: 'What word refers to the regular money a tenant pays to live in someone else’s property?',
    acceptedAnswers: ['rent'],
    explanationId: 'Uang sewa bulanan/mingguan yang dibayar penyewa = rent.'
  },
  {
    id: 'asq-12',
    taskCode: 'ASQ',
    title: 'Water Shortage Period',
    difficulty: 'menengah',
    topic: 'Climate',
    audioText: 'What do we call a long period of abnormally dry weather with little or no rainfall?',
    acceptedAnswers: ['drought', 'a drought'],
    explanationId: 'Musim kering panjang tanpa hujan disebut drought.'
  },

  // ================= SUMMARIZE GROUP DISCUSSION (4 - NEW 2025) =================
  {
    id: 'sgd-01',
    taskCode: 'SGD',
    title: 'Extending Campus Library Hours',
    difficulty: 'dasar',
    topic: 'University Life',
    dialogue: [
      {
        speaker: 'Speaker 1',
        name: 'Maya',
        role: 'Student Representative',
        text: 'Thanks for joining today. Many students asked whether the university library should stay open twenty-four hours during exam weeks. Personally, I support keeping at least the ground floor open all night because quiet study space at home is limited.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Liam',
        role: 'Library Operations',
        text: 'I understand the demand, Maya, yet running the whole building overnight doubles electricity and security staffing costs. Last semester, fewer than twenty students stayed past midnight after three a.m. Perhaps staying open until two a.m. is more realistic.'
      },
      {
        speaker: 'Speaker 3',
        name: 'Priya',
        role: 'Health Advisor',
        text: 'From a student wellbeing angle, pulling all-nighters actually harms memory recall. However, I agree with a compromise: extend hours to two a.m. during the two final exam weeks and provide free coffee vouchers in the evening.'
      },
      {
        speaker: 'Speaker 1',
        name: 'Maya',
        role: 'Student Representative',
        text: 'That sounds fair. Two a.m. on the ground floor covers late studiers while keeping staffing manageable. Let us propose that trial for next term.'
      }
    ],
    keyPoints: ['library', '24 hours', 'cost', 'security', 'two a.m.', 'wellbeing', 'compromise'],
    explanationId:
      'Tipe baru 2025: pastikan merangkum pendapat ketiga pembicara (Maya mengusulkan buka 24 jam, Liam khawatir biaya & keamanan dan usul tutup jam 2 pagi, Priya menyoroti kesehatan tidur dan mendukung kompromi jam 2 pagi).',
    modelAnswer:
      'Three speakers discussed whether the campus library should remain open twenty-four hours during exam weeks. First, Maya supported overnight opening because many students lack quiet study spaces at home. However, Liam raised concerns about high electricity and security costs, noting low attendance after three a.m., and suggested closing at two a.m. instead. Priya added that staying awake all night harms student memory, so she endorsed extending hours only until two a.m. as a healthier compromise. Ultimately, all three agreed to propose a two a.m. trial for the ground floor next term.'
  },
  {
    id: 'sgd-02',
    taskCode: 'SGD',
    title: 'Replacing Single-Use Coffee Cups on Campus',
    difficulty: 'menengah',
    topic: 'Sustainability',
    dialogue: [
      {
        speaker: 'Speaker 1',
        name: 'Daniel',
        role: 'Sustainability Officer',
        text: 'Our campus cafes still throw away thousands of disposable coffee cups every week. I propose banning paper takeaway cups completely next month and requiring everyone to bring reusable mugs.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Chloe',
        role: 'Cafe Manager',
        text: 'An immediate ban could shock morning queues and hurt cafe sales when commuters forget their mugs. Instead of an outright ban, what if we charge a fifty-cent surcharge on disposable cups and offer a discount for reusable ones?'
      },
      {
        speaker: 'Speaker 3',
        name: 'Omar',
        role: 'Student Union',
        text: 'I like Chloe’s incentive idea, especially for busy students. We could also introduce a refundable cup-borrowing library at the counter so nobody gets turned away without coffee.'
      },
      {
        speaker: 'Speaker 1',
        name: 'Daniel',
        role: 'Sustainability Officer',
        text: 'Combining a small fee with a cup-lending scheme seems practical. It reduces waste gradually without frustrating customers.'
      }
    ],
    keyPoints: ['disposable', 'ban', 'surcharge', 'discount', 'borrowing', 'agree'],
    explanationId:
      'Sebutkan sikap masing-masing: Daniel ingin larangan langsung, Chloe menolak larangan mendadak dan mengusulkan biaya tambahan 50 sen + diskon mug sendiri, Omar menambahkan sistem pinjam gelas, dan mereka sepakat menggabungkan ide itu.',
    modelAnswer:
      'The group discussed how to cut down disposable coffee cup waste across campus cafes. Daniel initially proposed banning takeaway paper cups entirely next month. In response, Chloe worried an immediate ban would frustrate hurried customers and reduce sales, suggesting a fifty-cent fee on disposable cups alongside a discount for reusable mugs. Omar supported this incentive and recommended adding a refundable cup-borrowing system for people who forget theirs. In the end, the speakers agreed to combine the surcharge with a cup-lending trial.'
  },
  {
    id: 'sgd-03',
    taskCode: 'SGD',
    title: 'AI Tools in Undergraduate Assignments',
    difficulty: 'lanjut',
    topic: 'Education Policy',
    dialogue: [
      {
        speaker: 'Speaker 1',
        name: 'Dr. Evans',
        role: 'Lecturer',
        text: 'With writing assistants everywhere now, our department needs a clear rule for undergraduate essays. Should we prohibit automated tools completely, or teach students how to use them responsibly?'
      },
      {
        speaker: 'Speaker 2',
        name: 'Sofia',
        role: 'Postgraduate Tutor',
        text: 'Banning them completely is nearly impossible to police accurately. Instead, students should be allowed to use tools for brainstorming and grammar checking, provided they declare which prompts they used and submit early drafts.'
      },
      {
        speaker: 'Speaker 3',
        name: 'Ben',
        role: 'Curriculum Chair',
        text: 'I agree with transparency, Sofia, though first-year students still need to build core writing skills on their own. Perhaps we keep in-class handwritten exams for fifty percent of the grade while permitting declared tool use in take-home projects.'
      }
    ],
    keyPoints: ['essays', 'ban', 'brainstorming', 'declare', 'drafts', 'in-class', 'balance'],
    explanationId:
      'Gunakan reporting verbs bervariasi: asked/opened, argued, recommended, pointed out.',
    modelAnswer:
      'Three faculty members debated department guidelines for using automated writing tools in undergraduate assignments. Dr. Evans opened by asking whether the department should ban these tools or encourage responsible use. Sofia argued that a total ban cannot be enforced reliably and suggested permitting brainstorming and grammar checks as long as students submit drafts and disclose their usage. Ben agreed with transparency but stressed protecting foundational writing skills, proposing in-class exams alongside guided take-home projects.'
  },
  {
    id: 'sgd-04',
    taskCode: 'SGD',
    title: 'Four-Day Workweek Trial for Small Teams',
    difficulty: 'menengah',
    topic: 'Workplace',
    dialogue: [
      {
        speaker: 'Speaker 1',
        name: 'Nina',
        role: 'HR Lead',
        text: 'Several employees asked if our agency can pilot a four-day workweek without reducing salaries. Early surveys show strong enthusiasm and higher focus on core tasks.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Marcus',
        role: 'Client Director',
        text: 'My concern is client coverage on Fridays. If our whole team takes Friday off at once, urgent client requests will sit unanswered until Monday.'
      },
      {
        speaker: 'Speaker 3',
        name: 'Tariq',
        role: 'Operations Manager',
        text: 'We can solve that by staggering days off: half the staff takes Monday off and the other half takes Friday off. Let us run a three-month trial and measure client response times closely.'
      }
    ],
    keyPoints: ['four-day', 'salaries', 'client', 'fridays', 'staggering', 'three-month trial'],
    explanationId:
      'Soroti antusiasme (Nina), kekhawatiran layanan klien (Marcus), dan solusi jadwal bergilir + uji coba 3 bulan (Tariq).',
    modelAnswer:
      'The speakers evaluated a proposed four-day workweek trial at their agency. Nina noted that staff strongly favoured the idea because it could boost focus without cutting pay. However, Marcus worried that closing every Friday would leave urgent client requests unanswered. To resolve this, Tariq suggested staggering days off across Monday and Friday teams and running a three-month trial to monitor client response times.'
  },

  // ================= RESPOND TO A SITUATION (6 - NEW 2025) =================
  {
    id: 'rts-01',
    taskCode: 'RTS',
    title: 'Reserved Desk Occupied in Co-Working Lab',
    difficulty: 'dasar',
    topic: 'Campus',
    register: 'informal',
    situationText:
      'You reserved a shared multimedia desk at your university media centre from 3 p.m. to 4 p.m. to edit a video assignment with your partner. When you arrive at 3:05 p.m., two unfamiliar students are still using the computer at that desk. What would you say to them?',
    keyPoints: ['reserved', '3 p.m.', 'video assignment', 'desk', 'available', 'polite'],
    explanationId:
      'Register informal sopan ke sesama mahasiswa: sapa ramah, sebut jam reservasi, jelaskan keperluan proyek, dan tanyakan dengan sopan apakah mereka bisa bergeser.',
    modelAnswer:
      'Hi there, sorry to bother you both. My partner and I actually reserved this multimedia desk from three to four o’clock to finish editing a video assignment. I noticed there are two open workstations right near the entrance window if you still need a screen. Would you mind switching over there so we can get started? Thanks a lot for understanding.'
  },
  {
    id: 'rts-02',
    taskCode: 'RTS',
    title: 'Confirming Regional Internship Start Date',
    difficulty: 'menengah',
    topic: 'Workplace',
    register: 'formal',
    situationText:
      'Two weeks ago you interviewed for a paid regional field assistant role starting next month, and you need a clear decision soon so you can book intercity bus tickets and arrange local housing. You leave a polite voicemail for the hiring coordinator. What would you say?',
    keyPoints: ['coordinator', 'field assistant', 'interview', 'tickets', 'housing', 'update'],
    explanationId:
      'Register formal (voicemail profesional): sebutkan nama, posisi yang dilamar, alasan mendesak (pemesanan tiket dan akomodasi), serta info kontak balasan.',
    modelAnswer:
      'Good morning Ms. Alvarez, this is Andi Pratama calling regarding the regional field assistant role I interviewed for two weeks ago. Because I need to book intercity travel and confirm temporary housing before next Monday, I would greatly appreciate an update on whether the team has reached a hiring decision. Could you please email me or call me back on my mobile number when convenient? Thank you very much.'
  },
  {
    id: 'rts-03',
    taskCode: 'RTS',
    title: 'Requesting Shift Swap for Exam Day',
    difficulty: 'dasar',
    topic: 'Workplace',
    register: 'formal',
    situationText:
      'You work part-time at a local cafe and your manager just posted next week’s roster. You were scheduled for a Saturday morning shift, which clashes with your PTE Academic test booking at 9 a.m. One of your coworkers already agreed to swap shifts with you. What would you say to your manager?',
    keyPoints: ['shift', 'saturday', 'exam', 'swap', 'coworker', 'approval'],
    explanationId:
      'Register sopan ke manajer kerja: jelaskan bentrok jadwal dengan tes PTE, beri solusi siap (rekan kerja sudah bersedia tukar shift), lalu minta persetujuan.',
    modelAnswer:
      'Hi Sarah, do you have a quick moment to talk about next week’s roster? I noticed I am scheduled for Saturday morning, which unfortunately clashes with my English exam at nine a.m. that day. I already spoke with Sam, and he is happy to cover my Saturday shift if I take his Sunday afternoon slot instead. Would it be alright with you if we make that swap on the schedule?'
  },
  {
    id: 'rts-04',
    taskCode: 'RTS',
    title: 'Apologizing for Delayed Shared File',
    difficulty: 'menengah',
    topic: 'Teamwork',
    register: 'informal',
    situationText:
      'You promised to send the final slides for a team presentation to your group partner by 5 p.m. today. However, your laptop crashed and you lost two charts, so you need an extra two hours to rebuild them. You call your teammate to explain. What would you say?',
    keyPoints: ['sorry', 'laptop crashed', 'charts', 'two hours', 'send'],
    explanationId:
      'Register informal bertanggung jawab: langsung minta maaf, jelaskan penyebab teknis singkat, beri waktu pasti kapan file dikirim.',
    modelAnswer:
      'Hey Alex, I am really sorry for the delay with our presentation slides. My laptop unexpectedly crashed an hour ago and I lost two of the data charts I was formatting. I have already recovered the text and am rebuilding the graphs right now, so I will definitely send you the complete file by seven p.m. tonight. Thanks for bearing with me, and let me know if there is anything else you want me to tweak.'
  },
  {
    id: 'rts-05',
    taskCode: 'RTS',
    title: 'Asking Landlord About Broken Heater',
    difficulty: 'menengah',
    topic: 'Daily Life',
    register: 'formal',
    situationText:
      'You recently moved into a shared rental apartment. Over the past two nights, the living room heater stopped working and the weather forecast predicts very cold temperatures this weekend. You leave a voice message for your property manager asking for repairs. What would you say?',
    keyPoints: ['apartment', 'heater', 'stopped working', 'cold', 'repair', 'contact'],
    explanationId:
      'Register formal sopan: sebutkan alamat/unit fiktif singkat, jelaskan kerusakan dan urgensinya (cuaca dingin akhir pekan), serta waktu kamu bisa dihubungi.',
    modelAnswer:
      'Hello, this is Rina calling from apartment 4B on Oak Street. I am leaving a message because the heater in our living room has not turned on for the past two nights. With freezing temperatures expected this weekend, could you please arrange for a technician to inspect it as soon as possible? I am home after four p.m. on weekdays, so please give me a call back to confirm a visit time. Thank you.'
  },
  {
    id: 'rts-06',
    taskCode: 'RTS',
    title: 'Declining Extra Weekend Task Politely',
    difficulty: 'lanjut',
    topic: 'Workplace',
    register: 'formal',
    situationText:
      'Your supervisor asks if you can organize an inventory spreadsheet over the weekend. However, you already have a family commitment out of town and will not have reliable internet access. You want to decline politely while offering an alternative way to help on Monday morning. What would you say?',
    keyPoints: ['weekend', 'family', 'no internet', 'decline', 'monday morning', 'help'],
    explanationId:
      'Register profesional: apresiasi kepercayaannya, tolak dengan alasan jelas (tidak ada internet), dan tawarkan solusi konkret Senin pagi lebih awal.',
    modelAnswer:
      'Thank you for asking me to handle the inventory spreadsheet, David. Unfortunately, I am travelling out of town for a family event this weekend and will not have reliable internet access to complete it properly. However, I can come in an hour early on Monday morning to finalize the sheet before our nine a.m. meeting. Would that timeline work for the team?'
  }
];
