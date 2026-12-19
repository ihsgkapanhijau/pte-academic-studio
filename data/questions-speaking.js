// 94 Speaking questions covering all 8 Speaking task types (including 2025 SGD & RTS).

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
  {
    id: 'ra-09',
    taskCode: 'RA',
    title: 'Solar Desalination in Arid Coastlines',
    difficulty: 'dasar',
    topic: 'Clean Energy',
    prompt:
      'Coastal communities facing chronic freshwater shortages increasingly turn to solar-powered desalination plants to convert seawater safely. Using renewable electricity lowers operating expenses while producing reliable drinking water for farms and towns.',
    senseGroups: [
      'Coastal communities / facing chronic freshwater shortages',
      'increasingly turn to solar-powered desalination plants / to convert seawater safely.',
      'Using renewable electricity / lowers operating expenses',
      'while producing reliable drinking water / for farms and towns.'
    ],
    explanationId:
      'Perhatikan kejelasan pengucapan "-powered", "desalination", dan akhir jamak pada "shortages", "expenses", dan "towns".',
    modelAnswer:
      'Coastal communities facing chronic freshwater shortages increasingly turn to solar-powered desalination plants to convert seawater safely. Using renewable electricity lowers operating expenses while producing reliable drinking water for farms and towns.'
  },
  {
    id: 'ra-10',
    taskCode: 'RA',
    title: 'Digital Archives in Local Museums',
    difficulty: 'dasar',
    topic: 'History',
    prompt:
      'Regional museums are scanning fragile handwritten letters and historic photographs into searchable online catalogues. This digital preservation protects delicate paper from bright display lights and lets students worldwide examine rare collections.',
    senseGroups: [
      'Regional museums are scanning / fragile handwritten letters and historic photographs',
      'into searchable online catalogues.',
      'This digital preservation protects delicate paper / from bright display lights',
      'and lets students worldwide / examine rare collections.'
    ],
    explanationId:
      'Tekankan intonasi pada "fragile", "searchable", serta linking antara "students worldwide".',
    modelAnswer:
      'Regional museums are scanning fragile handwritten letters and historic photographs into searchable online catalogues. This digital preservation protects delicate paper from bright display lights and lets students worldwide examine rare collections.'
  },
  {
    id: 'ra-11',
    taskCode: 'RA',
    title: 'Vertical Hydroponic Farms in Warehouses',
    difficulty: 'menengah',
    topic: 'Agriculture',
    prompt:
      'Inside converted urban warehouses, vertical farms grow leafy greens without soil by circulating nutrient-rich water across stacked trays. Because climate sensors regulate humidity and lighting year-round, harvests arrive weeks faster using ninety percent less freshwater.',
    senseGroups: [
      'Inside converted urban warehouses,',
      'vertical farms grow leafy greens without soil / by circulating nutrient-rich water across stacked trays.',
      'Because climate sensors regulate humidity and lighting year-round,',
      'harvests arrive weeks faster / using ninety percent less freshwater.'
    ],
    explanationId:
      'Jaga tempo saat membaca angka "ninety percent" dan ucapkan akhiran "-s" pada "warehouses" dan "harvests".',
    modelAnswer:
      'Inside converted urban warehouses, vertical farms grow leafy greens without soil by circulating nutrient-rich water across stacked trays. Because climate sensors regulate humidity and lighting year-round, harvests arrive weeks faster using ninety percent less freshwater.'
  },
  {
    id: 'ra-12',
    taskCode: 'RA',
    title: 'Early Reading Habits and Empathy',
    difficulty: 'menengah',
    topic: 'Psychology',
    prompt:
      'Child development researchers observe that reading fiction stories aloud encourages young children to recognize unfamiliar emotions in other people. Discussing a character’s difficult choices afterward nurtures vocabulary growth alongside everyday social empathy.',
    senseGroups: [
      'Child development researchers observe / that reading fiction stories aloud',
      'encourages young children / to recognize unfamiliar emotions in other people.',
      'Discussing a character’s difficult choices afterward',
      'nurtures vocabulary growth / alongside everyday social empathy.'
    ],
    explanationId:
      'Latih penekanan suku kata pada "development", "unfamiliar", "vocabulary", dan "empathy".',
    modelAnswer:
      'Child development researchers observe that reading fiction stories aloud encourages young children to recognize unfamiliar emotions in other people. Discussing a character’s difficult choices afterward nurtures vocabulary growth alongside everyday social empathy.'
  },
  {
    id: 'ra-13',
    taskCode: 'RA',
    title: 'Soil Microbes and Carbon Storage',
    difficulty: 'menengah',
    topic: 'Ecology',
    prompt:
      'Healthy agricultural soil contains billions of microscopic fungi and bacteria that bind decaying plant roots into stable organic matter. Reducing heavy mechanical ploughing preserves this underground web, keeping more carbon safely stored beneath crops.',
    senseGroups: [
      'Healthy agricultural soil contains / billions of microscopic fungi and bacteria',
      'that bind decaying plant roots / into stable organic matter.',
      'Reducing heavy mechanical ploughing / preserves this underground web,',
      'keeping more carbon / safely stored beneath crops.'
    ],
    explanationId:
      'Ucapkan jelas gugus konsonan pada "microscopic", "bacteria", dan "mechanical ploughing".',
    modelAnswer:
      'Healthy agricultural soil contains billions of microscopic fungi and bacteria that bind decaying plant roots into stable organic matter. Reducing heavy mechanical ploughing preserves this underground web, keeping more carbon safely stored beneath crops.'
  },
  {
    id: 'ra-14',
    taskCode: 'RA',
    title: 'Acoustic Warnings for Marine Wildlife',
    difficulty: 'lanjut',
    topic: 'Marine Biology',
    prompt:
      'Commercial cargo ships generate continuous underwater noise that interferes with the sonar calls whales use to locate food and calves. Rerouting busy shipping lanes away from seasonal breeding sanctuaries measurably lowers ocean noise without halting maritime trade.',
    senseGroups: [
      'Commercial cargo ships generate / continuous underwater noise',
      'that interferes with the sonar calls / whales use to locate food and calves.',
      'Rerouting busy shipping lanes / away from seasonal breeding sanctuaries',
      'measurably lowers ocean noise / without halting maritime trade.'
    ],
    explanationId:
      'Jaga kelancaran di kata "sanctuaries" dan "measurably"; hindari ragu sebelum "maritime trade".',
    modelAnswer:
      'Commercial cargo ships generate continuous underwater noise that interferes with the sonar calls whales use to locate food and calves. Rerouting busy shipping lanes away from seasonal breeding sanctuaries measurably lowers ocean noise without halting maritime trade.'
  },
  {
    id: 'ra-15',
    taskCode: 'RA',
    title: 'Modular Timber in Multi-Storey Buildings',
    difficulty: 'lanjut',
    topic: 'Architecture',
    prompt:
      'Cross-laminated timber engineers glue kiln-dried softwood layers at perpendicular angles to fabricate structural beams matching steel’s strength-to-weight efficiency. Prefabricating wall panels indoors cuts noisy on-site construction timelines while sequestering atmospheric carbon throughout a building’s lifespan.',
    senseGroups: [
      'Cross-laminated timber engineers glue kiln-dried softwood layers / at perpendicular angles',
      'to fabricate structural beams / matching steel’s strength-to-weight efficiency.',
      'Prefabricating wall panels indoors / cuts noisy on-site construction timelines',
      'while sequestering atmospheric carbon / throughout a building’s lifespan.'
    ],
    explanationId:
      'Tandai jeda singkat setelah kata panjang seperti "perpendicular angles" dan "sequestering atmospheric carbon".',
    modelAnswer:
      'Cross-laminated timber engineers glue kiln-dried softwood layers at perpendicular angles to fabricate structural beams matching steel’s strength-to-weight efficiency. Prefabricating wall panels indoors cuts noisy on-site construction timelines while sequestering atmospheric carbon throughout a building’s lifespan.'
  },
  {
    id: 'ra-16',
    taskCode: 'RA',
    title: 'Thermodynamic Limits of Battery Recycling',
    difficulty: 'lanjut',
    topic: 'Materials Engineering',
    prompt:
      'Recovering pure lithium and cobalt from retired electric vehicle batteries requires precise hydrometallurgical leaching rather than high-temperature smelting alone. Automating battery pack disassembly upstream reduces hazardous chemical waste and makes closed-loop mineral recovery economically viable at industrial scale.',
    senseGroups: [
      'Recovering pure lithium and cobalt / from retired electric vehicle batteries',
      'requires precise hydrometallurgical leaching / rather than high-temperature smelting alone.',
      'Automating battery pack disassembly upstream / reduces hazardous chemical waste',
      'and makes closed-loop mineral recovery / economically viable at industrial scale.'
    ],
    explanationId:
      'Untuk kata teknis seperti "hydrometallurgical", bagi perlahan per suku kata tetapi tetap jaga aliran kalimat.',
    modelAnswer:
      'Recovering pure lithium and cobalt from retired electric vehicle batteries requires precise hydrometallurgical leaching rather than high-temperature smelting alone. Automating battery pack disassembly upstream reduces hazardous chemical waste and makes closed-loop mineral recovery economically viable at industrial scale.'
  },

  // ================= REPEAT SENTENCE (20) =================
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
  {
    id: 'rs-11',
    taskCode: 'RS',
    title: 'Laboratory Coat Requirement',
    difficulty: 'dasar',
    topic: 'Campus',
    audioText: 'All chemistry students must wear protective safety glasses inside the science laboratory.',
    explanationId: 'Kalimat aktif 12 kata: "All chemistry students must wear..."',
    modelAnswer: 'All chemistry students must wear protective safety glasses inside the science laboratory.'
  },
  {
    id: 'rs-12',
    taskCode: 'RS',
    title: 'Library Printer Balance',
    difficulty: 'dasar',
    topic: 'Campus',
    audioText: 'Please check your student card balance before printing large documents upstairs.',
    explanationId: 'Tangkap urutan kata: check your student card balance -> before printing -> upstairs.',
    modelAnswer: 'Please check your student card balance before printing large documents upstairs.'
  },
  {
    id: 'rs-13',
    taskCode: 'RS',
    title: 'Workshop Seat Reservation',
    difficulty: 'dasar',
    topic: 'Administration',
    audioText: 'Students wishing to attend the resume clinic must book a seat before Friday.',
    explanationId: 'Perhatikan klausa "Students wishing to attend..." dan tenggat waktu "before Friday".',
    modelAnswer: 'Students wishing to attend the resume clinic must book a seat before Friday.'
  },
  {
    id: 'rs-14',
    taskCode: 'RS',
    title: 'Morning Ferry Schedule',
    difficulty: 'menengah',
    topic: 'Transport',
    audioText: 'Harbour ferry departures are delayed twenty minutes because of dense morning fog.',
    explanationId: 'Jangan hilangkan jamak "departures" dan "minutes".',
    modelAnswer: 'Harbour ferry departures are delayed twenty minutes because of dense morning fog.'
  },
  {
    id: 'rs-15',
    taskCode: 'RS',
    title: 'Internship Progress Meeting',
    difficulty: 'menengah',
    topic: 'Workplace',
    audioText: 'Our regional supervisor scheduled brief individual reviews for every trainee tomorrow afternoon.',
    explanationId: 'Ingat dua bagian utama: "Our regional supervisor scheduled..." + "...every trainee tomorrow afternoon".',
    modelAnswer: 'Our regional supervisor scheduled brief individual reviews for every trainee tomorrow afternoon.'
  },
  {
    id: 'rs-16',
    taskCode: 'RS',
    title: 'Solar Battery Storage',
    difficulty: 'menengah',
    topic: 'Energy',
    audioText: 'Modern solar inverters balance rooftop electricity supply throughout cloudy winter afternoons.',
    explanationId: 'Fokus makna: solar inverters -> balance rooftop electricity supply -> winter afternoons.',
    modelAnswer: 'Modern solar inverters balance rooftop electricity supply throughout cloudy winter afternoons.'
  },
  {
    id: 'rs-17',
    taskCode: 'RS',
    title: 'Peer Editing Guidelines',
    difficulty: 'menengah',
    topic: 'Writing',
    audioText: 'Constructive peer comments help young researchers clarify weak arguments before journal submission.',
    explanationId: 'Chunk menjadi: "Constructive peer comments" / "help young researchers clarify" / "weak arguments before journal submission".',
    modelAnswer: 'Constructive peer comments help young researchers clarify weak arguments before journal submission.'
  },
  {
    id: 'rs-18',
    taskCode: 'RS',
    title: 'Museum Entry Policy',
    difficulty: 'lanjut',
    topic: 'Culture',
    audioText: 'Visitors carrying oversized backpacks are kindly asked to use free storage lockers downstairs.',
    explanationId: 'Perhatikan pasif "are kindly asked to use" dan kata majemuk "oversized backpacks".',
    modelAnswer: 'Visitors carrying oversized backpacks are kindly asked to use free storage lockers downstairs.'
  },
  {
    id: 'rs-19',
    taskCode: 'RS',
    title: 'Municipal Budget Review',
    difficulty: 'lanjut',
    topic: 'Economics',
    audioText: 'Council members postponed road expansion funding until updated passenger surveys are reviewed.',
    explanationId: 'Latih urutan peristiwa: postponed -> funding -> until updated passenger surveys are reviewed.',
    modelAnswer: 'Council members postponed road expansion funding until updated passenger surveys are reviewed.'
  },
  {
    id: 'rs-20',
    taskCode: 'RS',
    title: 'Medical Clinic Registration',
    difficulty: 'lanjut',
    topic: 'Health',
    audioText: 'First-time patients should bring valid photo identification and recent referral letters to reception.',
    explanationId: 'Jaga artikulasi "identification", "referral letters", dan "reception".',
    modelAnswer: 'First-time patients should bring valid photo identification and recent referral letters to reception.'
  },

  // ================= DESCRIBE IMAGE (10) =================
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
  {
    id: 'di-07',
    taskCode: 'DI',
    title: 'First-Year Commute Modes (Pie Chart)',
    difficulty: 'dasar',
    topic: 'Campus Transport',
    chartSpec: {
      type: 'pieChart',
      title: 'University Student Daily Commute Share (%)',
      items: [
        { label: 'Public Bus & Train', value: 48 },
        { label: 'Bicycle & Walking', value: 27 },
        { label: 'Shared Carpool', value: 15 },
        { label: 'Solo Car', value: 10 }
      ]
    },
    keyPoints: ['commute', 'bus', 'train', '48', 'bicycle', '27', 'carpool', '10'],
    explanationId:
      'Untuk pie chart, sebutkan bagian terbesar (Public Bus & Train 48%) dan terkecil (Solo Car 10%) serta selisihnya.',
    modelAnswer:
      'This pie chart illustrates daily commute shares among university students across four transport modes. Public bus and train represent the largest share at 48 percent, followed by bicycle and walking at 27 percent. Shared carpooling accounts for 15 percent, whereas driving solo takes the smallest portion at just 10 percent. Overall, most students rely on public or active transit.'
  },
  {
    id: 'di-08',
    taskCode: 'DI',
    title: 'Electricity Output by Source Trend (Line Chart)',
    difficulty: 'menengah',
    topic: 'Energy',
    chartSpec: {
      type: 'lineChart',
      title: 'Regional Power Generation Mix (2018-2024)',
      xLabels: ['2018', '2020', '2022', '2024'],
      unit: '%',
      series: [
        { name: 'Renewables (%)', values: [22, 34, 48, 62] },
        { name: 'Gas (%)', values: [40, 38, 32, 26] },
        { name: 'Coal (%)', values: [38, 28, 20, 12] }
      ]
    },
    keyPoints: ['power', '2018', '2024', 'renewables', '62', 'coal', '12', 'gas'],
    explanationId:
      'Laporkan tren naik/turun dari tahun awal (2018) ke tahun akhir (2024): Renewables naik 22% -> 62%, Coal turun 38% -> 12%.',
    modelAnswer:
      'This line chart compares regional electricity generation from 2018 to 2024 across three sources. Renewable energy increased steadily from 22 percent in 2018 to become the leading source at 62 percent in 2024. Over the same period, coal dropped sharply from 38 percent to 12 percent, while natural gas declined gradually from 40 to 26 percent. Overall, power supply shifted strongly toward renewables.'
  },
  {
    id: 'di-09',
    taskCode: 'DI',
    title: 'Coffee Bean Processing Workflow (Process Flow)',
    difficulty: 'menengah',
    topic: 'Food Production',
    chartSpec: {
      type: 'processFlow',
      title: 'Washed Coffee Post-Harvest Process',
      steps: [
        '1. Pick ripe red cherries & sort floating defects',
        '2. Remove outer skin in mechanical pulper',
        '3. Ferment beans in clean water tanks (18-24 hrs)',
        '4. Sun-dry parchment beans on raised beds to 11% moisture'
      ]
    },
    keyPoints: ['coffee', 'cherries', 'pulper', 'ferment', 'sun-dry', '11%', 'process'],
    explanationId:
      'Sebutkan urutan awal sampai akhir dengan penanda transisi: First, Next, After that, Finally.',
    modelAnswer:
      'This diagram illustrates the four steps of washed coffee processing after harvest. First, workers pick ripe red cherries and remove floating defects. Next, a mechanical pulper strips away the outer fruit skin. After that, the beans ferment in clean water tanks for 18 to 24 hours. Finally, parchment beans are sun-dried on raised beds until moisture falls to 11 percent.'
  },
  {
    id: 'di-10',
    taskCode: 'DI',
    title: 'Monthly Co-Working Expenses Breakdown (Horizontal Bar)',
    difficulty: 'lanjut',
    topic: 'Business Finance',
    chartSpec: {
      type: 'horizontalBar',
      title: 'Small Startup Monthly Overhead ($ AUD)',
      items: [
        { label: 'Staff Wages', value: 6400, display: '$6,400' },
        { label: 'Office Lease', value: 2800, display: '$2,800' },
        { label: 'Cloud Software', value: 1150, display: '$1,150' },
        { label: 'Utilities & Internet', value: 620, display: '$620' },
        { label: 'Stationery & Supplies', value: 230, display: '$230' }
      ]
    },
    keyPoints: ['monthly', 'overhead', 'wages', '6400', 'lease', '2800', 'supplies', '230'],
    explanationId:
      'Bandingkan pos terbesar (Staff Wages $6,400) dengan pos kedua (Office Lease $2,800) dan biaya terkecil ($230).',
    modelAnswer:
      'This horizontal bar chart compares five categories of monthly startup overhead in Australian dollars. Staff wages represent by far the largest cost at 6,400 dollars, more than double the office lease at 2,800 dollars. Cloud software and utilities cost 1,150 and 620 dollars respectively, while stationery and supplies rank lowest at 230 dollars. Overall, payroll dominates monthly operating expenses.'
  },

  // ================= RETELL LECTURE (8) =================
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
  {
    id: 'rl-06',
    taskCode: 'RL',
    title: 'Artificial Reefs from Retired Ferry Hulls',
    difficulty: 'dasar',
    topic: 'Marine Ecology',
    topicCue: 'Listen to a short marine biology talk on artificial reefs.',
    audioText:
      'Natural coral reefs protect shorelines and nurture juvenile fish, yet warming oceans have damaged vast coastal stretches. To speed ecosystem recovery, marine engineers sometimes sink cleaned, stripped steel ferry hulls along sandy ocean floors where fish lack shelter. Within months, algae and soft corals colonize the metal walls, attracting small crustaceans and reef fish. Before sinking any vessel, teams carefully remove all fuel, paint, and wiring so underwater habitats grow safely without chemical leaks.',
    keyPoints: ['coral reefs', 'artificial', 'ferry hulls', 'shelter', 'fish', 'clean', 'chemical'],
    explanationId:
      'Tangkap alur: masalah kerusakan terumbu -> solusi menenggelamkan kapal bekas bersih -> syarat keamanan membuang bahan bakar/cat.',
    modelAnswer:
      'The speaker explains how marine engineers create artificial reefs by sinking cleaned ferry hulls on sandy seabeds. First, natural coral reefs face heat damage, leaving young fish without shelter. Once algae and soft corals attach to submerged steel structures, fish populations quickly recover. However, crews must strip fuel and toxic paint beforehand to prevent ocean pollution.'
  },
  {
    id: 'rl-07',
    taskCode: 'RL',
    title: 'Dynamic Pricing in Public Electricity Grids',
    difficulty: 'menengah',
    topic: 'Energy Policy',
    topicCue: 'Listen to an energy economics lecture on peak grid demand.',
    audioText:
      'Most household electricity meters charge the exact same rate per kilowatt-hour whether you run a dishwasher at two in the afternoon or six in the evening. Yet utilities must maintain expensive backup gas turbines simply to survive the two-hour evening dinner rush when demand spikes. Smart grid pilots introduce time-of-use pricing, offering cheap midday solar rates while charging higher tariffs between five and eight p.m. Households respond quickly by scheduling electric vehicle charging overnight, flattening peak strain and lowering long-term bills.',
    keyPoints: ['meters', 'evening', 'spike', 'time-of-use', 'solar', 'vehicle charging', 'flattening'],
    explanationId:
      'Jelaskan masalah puncak listrik sore hari dan solusi tarif dinamis (time-of-use) agar warga menggeser pemakaian alat berat.',
    modelAnswer:
      'This lecture examines how dynamic electricity pricing reduces evening strain on public power grids. Flat electricity tariffs encourage heavy appliance use around dinner time, forcing utilities to keep costly backup generators running. By offering cheaper midday solar tariffs and higher evening rates, smart pricing encourages households to charge vehicles overnight and lowers system expenses.'
  },
  {
    id: 'rl-08',
    taskCode: 'RL',
    title: 'Urban Heat Mitigation via Cool Pavements',
    difficulty: 'lanjut',
    topic: 'Urban Engineering',
    topicCue: 'Listen to a civil engineering seminar on reflective road coatings.',
    audioText:
      'Dark asphalt roads cover roughly one-third of many city centres, absorbing up to ninety percent of incoming solar radiation throughout long summer afternoons. That stored heat radiates back after sunset, keeping nearby apartment blocks uncomfortably warm until midnight. Civil engineers have tested light-tinted mineral sealants that reflect substantially more sunlight while maintaining safe tyre traction. Measured street trials recorded pavement surface temperatures dropping by six degrees Celsius, though planners caution light surfaces must be balanced with shade trees to avoid uncomfortable pedestrian glare.',
    keyPoints: ['asphalt', 'solar radiation', 'heat', 'sealants', 'traction', 'six degrees', 'glare'],
    explanationId:
      'Sebutkan masalah aspal gelap menyerap panas, solusi pelapis reflektif (-6 C), dan peringatan soal silau jika tanpa pohon peneduh.',
    modelAnswer:
      'The seminar discusses cool pavement coatings designed to reduce urban summer heat. Conventional dark asphalt absorbs intense sunlight and releases warmth throughout the night. Applying reflective mineral sealants cuts road surface temperatures by around six degrees without reducing grip. Nevertheless, engineers warn cities must combine reflective roads with shade trees to prevent pedestrian glare.'
  },

  // ================= ANSWER SHORT QUESTION (20) =================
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
  {
    id: 'asq-13',
    taskCode: 'ASQ',
    title: 'Annual Document Expiry Period',
    difficulty: 'dasar',
    topic: 'General Knowledge',
    audioText: 'How many months are there in one and a half years?',
    acceptedAnswers: ['eighteen', '18', 'eighteen months', '18 months'],
    explanationId: '1,5 tahun = 12 + 6 = eighteen (18) months.'
  },
  {
    id: 'asq-14',
    taskCode: 'ASQ',
    title: 'Plant Food Production Process',
    difficulty: 'dasar',
    topic: 'Biology',
    audioText: 'What is the process by which green plants convert sunlight into chemical energy?',
    acceptedAnswers: ['photosynthesis'],
    explanationId: 'Proses tumbuhan mengubah cahaya matahari menjadi energi disebut photosynthesis.'
  },
  {
    id: 'asq-15',
    taskCode: 'ASQ',
    title: 'Person Who Designs Buildings',
    difficulty: 'dasar',
    topic: 'Professions',
    audioText: 'What do we call a qualified professional who designs buildings and supervises their construction?',
    acceptedAnswers: ['architect', 'an architect'],
    explanationId: 'Perancang bangunan disebut architect.'
  },
  {
    id: 'asq-16',
    taskCode: 'ASQ',
    title: 'Freezing Point in Celsius',
    difficulty: 'dasar',
    topic: 'Science',
    audioText: 'At what temperature in degrees Celsius does pure water freeze at standard atmospheric pressure?',
    acceptedAnswers: ['zero', '0', 'zero degrees', '0 degrees', 'zero degrees celsius'],
    explanationId: 'Titik beku air murni pada tekanan standar adalah 0 (zero) derajat Celsius.'
  },
  {
    id: 'asq-17',
    taskCode: 'ASQ',
    title: 'Opposite of Temporary',
    difficulty: 'menengah',
    topic: 'Vocabulary',
    audioText: 'What adjective means the exact opposite of temporary?',
    acceptedAnswers: ['permanent'],
    explanationId: 'Lawan kata temporary adalah permanent.'
  },
  {
    id: 'asq-18',
    taskCode: 'ASQ',
    title: 'Book of Word Meanings',
    difficulty: 'menengah',
    topic: 'Education',
    audioText: 'What reference book lists words alphabetically along with their meanings and pronunciation?',
    acceptedAnswers: ['dictionary', 'a dictionary'],
    explanationId: 'Buku daftar arti kata dan pelafalan disebut dictionary.'
  },
  {
    id: 'asq-19',
    taskCode: 'ASQ',
    title: 'Instrument Measuring Air Pressure',
    difficulty: 'lanjut',
    topic: 'Meteorology',
    audioText: 'Which scientific instrument is used by meteorologists to measure atmospheric pressure?',
    acceptedAnswers: ['barometer', 'a barometer'],
    explanationId: 'Alat pengukur tekanan udara disebut barometer.'
  },
  {
    id: 'asq-20',
    taskCode: 'ASQ',
    title: 'Medical Doctor for Eyes',
    difficulty: 'lanjut',
    topic: 'Health',
    audioText: 'If someone needs an examination specifically for eye vision and glasses, do they visit an optometrist or a cardiologist?',
    acceptedAnswers: ['optometrist', 'an optometrist'],
    explanationId: 'Pertanyaan pilihan dua opsi: dokter/ahli pemeriksaan mata adalah optometrist (cardiologist untuk jantung).'
  },

  // ================= SUMMARIZE GROUP DISCUSSION (8 - NEW 2025) =================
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
  {
    id: 'sgd-05',
    taskCode: 'SGD',
    title: 'Campus Reusable Cup Deposit Scheme',
    difficulty: 'dasar',
    topic: 'Sustainability',
    dialogue: [
      {
        speaker: 'Speaker 1',
        name: 'Claire',
        role: 'Cafe Coordinator',
        text: 'Disposable coffee cups fill nearly forty percent of our courtyard bins every day. We are considering a two-dollar deposit on reusable cups returned at campus kiosks.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Ben',
        role: 'Student Treasurer',
        text: 'Students might resist paying extra upfront unless refunds are instant at every cafe counter, not just one building.'
      },
      {
        speaker: 'Speaker 3',
        name: 'Rina',
        role: 'Sustainability Officer',
        text: 'If we integrate the deposit refund into student ID tap readers and offer a fifty-cent drink discount for bringing your own mug, adoption should rise quickly.'
      }
    ],
    keyPoints: ['disposable cups', 'deposit', 'refunds', 'cafe counter', 'student id', 'discount'],
    explanationId:
      'Gabungkan masalah sampah gelas (Claire), syarat refund mudah (Ben), dan solusi tap ID + diskon 50 sen (Rina).',
    modelAnswer:
      'Three campus organizers discussed replacing disposable coffee cups with a reusable deposit system. Claire proposed a two-dollar cup deposit because single-use cups make up forty percent of courtyard waste. Ben cautioned that students would only participate if refunds were instant at all cafes. Rina suggested linking refunds to student ID tap readers alongside a fifty-cent discount for personal mugs.'
  },
  {
    id: 'sgd-06',
    taskCode: 'SGD',
    title: 'Peer Mentorship for First-Year Students',
    difficulty: 'menengah',
    topic: 'Education',
    dialogue: [
      {
        speaker: 'Speaker 1',
        name: 'Hannah',
        role: 'Academic Advisor',
        text: 'Many first-year engineering students feel overwhelmed during week three when lab reports begin piling up, and some drop courses too early.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Omar',
        role: 'Senior Volunteer',
        text: 'Pairing each newcomer with a trained third-year mentor helps, though senior students often cancel informal sessions right before their own midterms.'
      },
      {
        speaker: 'Speaker 3',
        name: 'Mei',
        role: 'Faculty Dean',
        text: 'Let us assign small groups of five freshmen per mentor, pay mentors an hourly stipend, and schedule sessions inside set tutorial slots.'
      }
    ],
    keyPoints: ['first-year', 'overwhelmed', 'mentor', 'cancel', 'midterms', 'stipend', 'tutorial'],
    explanationId:
      'Tangkap masalah mahasiswa baru (Hannah), kendala konsistensi mentor senior (Omar), dan solusi insentif serta jadwal resmi (Mei).',
    modelAnswer:
      'The speakers addressed early drop rates among first-year engineering students. Hannah noted newcomers often feel overwhelmed by week-three lab workloads. Omar explained that peer mentoring helps, yet unpaid senior volunteers often cancel meetings before their own midterms. Consequently, Mei proposed paying mentors an hourly stipend to host structured small-group sessions within regular tutorial slots.'
  },
  {
    id: 'sgd-07',
    taskCode: 'SGD',
    title: 'Hybrid Attendance Rules for Seminar Courses',
    difficulty: 'menengah',
    topic: 'Academic Policy',
    dialogue: [
      {
        speaker: 'Speaker 1',
        name: 'Prof. Grant',
        role: 'Course Chair',
        text: 'Since we began livestreaming seminars, physical room attendance dropped by half, making live debates much quieter.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Nadia',
        role: 'Graduate Rep',
        text: 'Keep in mind many part-time students work day shifts or live far from campus, so removing recorded streams would unfairly exclude them.'
      },
      {
        speaker: 'Speaker 3',
        name: 'Sam',
        role: 'Learning Designer',
        text: 'We can require on-campus attendance during debate workshops every second week while keeping lectures recorded and graded via short online discussion threads.'
      }
    ],
    keyPoints: ['livestreaming', 'attendance dropped', 'part-time', 'exclude', 'workshops', 'recorded'],
    explanationId:
      'Soroti turunnya kehadiran kelas (Prof. Grant), kebutuhan mahasiswa pekerja (Nadia), dan format campuran tiap dua minggu (Sam).',
    modelAnswer:
      'The group debated hybrid attendance rules for university seminars. Professor Grant worried that livestreaming halved classroom turnout and weakened live debate. Nadia countered that banning recordings would disadvantage commuting and part-time working students. To balance both needs, Sam recommended compulsory in-person workshops every fortnight alongside recorded lectures and online discussion threads.'
  },
  {
    id: 'sgd-08',
    taskCode: 'SGD',
    title: 'Weekend Farmers Market Parking Congestion',
    difficulty: 'lanjut',
    topic: 'Local Community',
    dialogue: [
      {
        speaker: 'Speaker 1',
        name: 'Paula',
        role: 'Market Coordinator',
        text: 'Saturday visitors have doubled since spring, and narrow residential streets beside the square are completely blocked by eight a.m.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Greg',
        role: 'Growers Rep',
        text: 'If council bans visitor cars without an alternative drop-off plan, older shoppers carrying heavy produce crates will simply shop at suburban supermarkets instead.'
      },
      {
        speaker: 'Speaker 3',
        name: 'Aisha',
        role: 'City Planner',
        text: 'The technical college two blocks away sits empty on Saturdays. We can run a free electric shuttle loop every ten minutes and keep curb bays strictly for ten-minute produce loading.'
      }
    ],
    keyPoints: ['saturday', 'streets blocked', 'alternative', 'heavy produce', 'shuttle loop', 'loading'],
    explanationId:
      'Ringkas masalah macet pasar (Paula), kekhawatiran belanja berat lansia (Greg), dan solusi parkir kampus + shuttle gratis (Aisha).',
    modelAnswer:
      'Three organizers discussed easing Saturday parking congestion around the local farmers market. Paula reported that rising visitor numbers blocked nearby residential streets early each morning. Greg warned banning cars outright would push shoppers carrying heavy groceries toward supermarkets. Aisha resolved this by proposing a free ten-minute shuttle from the nearby empty college car park plus short curb loading zones.'
  },

  // ================= RESPOND TO A SITUATION (10 - NEW 2025) =================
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
  },
  {
    id: 'rts-07',
    taskCode: 'RTS',
    title: 'Noisy Shared Kitchen After Quiet Hours',
    difficulty: 'dasar',
    topic: 'Accommodation',
    register: 'informal',
    situationText:
      'You live in a shared hostel while working a morning shift that starts at 6 a.m. Two new housemates are playing loud music and cooking together in the kitchen at 11:30 p.m., which is past the hostel quiet hours. Ask them politely to lower the volume without creating tension.',
    keyPoints: ['morning shift', '6 a.m.', 'quiet hours', 'music', 'lower', 'polite'],
    explanationId:
      'Register informal sopan: sapa ramah, jelaskan jadwal kerja pagi jam 6, ingatkan jam tenang, dan minta pelankan suara.',
    modelAnswer:
      'Hey guys, sorry to interrupt your dinner. I actually have an early shift starting at six tomorrow morning, and sound carries right through to my bedroom door. Since quiet hours started at eleven, would you mind turning the music down a bit and keeping voices low? Thanks so much, I really appreciate it.'
  },
  {
    id: 'rts-08',
    taskCode: 'RTS',
    title: 'Requesting Extension After Laptop Failure',
    difficulty: 'menengah',
    topic: 'University',
    register: 'formal',
    situationText:
      'Two days before your final data analysis report deadline, your laptop hard drive failed unexpectedly. Fortunately, you backed up your spreadsheets on cloud storage last week, but you need 48 extra hours at a university computer lab to finish formatting charts. Speak to your lecturer after class to request a short extension.',
    keyPoints: ['laptop', 'backup', '48 hours', 'university lab', 'extension', 'charts'],
    explanationId:
      'Register formal ke dosen: sampaikan masalah hardware dengan tenang, yakinkan data aman di backup, dan minta perpanjangan spesifik 48 jam.',
    modelAnswer:
      'Excuse me, Professor Carter. May I speak with you briefly about Friday’s data analysis deadline? My laptop drive stopped working last night, although my spreadsheets are safely backed up in cloud storage. Because I need to finish formatting the charts on university lab computers, would it be possible to have a 48-hour extension until Sunday evening? I can email you my draft tables today as proof of progress.'
  },
  {
    id: 'rts-09',
    taskCode: 'RTS',
    title: 'Incorrect Pay Hours on Casual Payslip',
    difficulty: 'menengah',
    topic: 'Workplace',
    register: 'formal',
    situationText:
      'When checking your fortnightly payslip for a casual warehouse job, you notice that four overtime hours you worked on Tuesday evening were missed. You already photographed your signed timesheet from that shift. Speak politely to the payroll coordinator to ask how to get the pay corrected.',
    keyPoints: ['payslip', 'four hours', 'tuesday', 'signed timesheet', 'corrected', 'payroll'],
    explanationId:
      'Register profesional: sebutkan rincian hari & jumlah jam yang kurang (4 jam Selasa), tawarkan bukti timesheet bertanda tangan.',
    modelAnswer:
      'Hi Sarah, do you have a quick minute to check a small detail on my fortnightly payslip? It looks like four overtime hours from my Tuesday evening shift were left off this cycle. I have a photo of the supervisor-signed timesheet right here if you need it. Could you let me know whether we should process a correction now or add it to next cycle?'
  },
  {
    id: 'rts-10',
    taskCode: 'RTS',
    title: 'Warning Friend About Phishing Rental Listing',
    difficulty: 'lanjut',
    topic: 'Daily Life',
    register: 'informal',
    situationText:
      'Your friend wants to transfer a $900 bond tonight for an apartment advertised online at an unusually cheap price. The advertiser refuses in-person inspections and demands gift card codes before handing over keys. Warn your friend clearly and suggest safer housing checks.',
    keyPoints: ['scam', 'transfer', '900', 'inspection', 'gift card', 'safer'],
    explanationId:
      'Register akrab tapi tegas: soroti 3 tanda bahaya (tanpa survei lokasi, harga tidak masuk akal, minta gift card) lalu sarankan cek situs resmi.',
    modelAnswer:
      'Hold on before sending that 900-dollar transfer tonight. Refusing an in-person inspection and asking for gift card codes are classic rental scam red flags, especially when the rent is far below normal market rates. Please do not pay anything yet. Let us inspect verified listings through legitimate real estate agencies tomorrow instead.'
  },
  {
    id: 'ra-17',
    taskCode: 'RA',
    title: 'Coral Reef Restoration Nurseries',
    difficulty: 'lanjut',
    topic: 'Marine Science',
    prompt:
      'Marine biologists now grow fragments of living coral on underwater frames before transplanting them onto damaged reefs. Because each fragment is cut from a heat-tolerant parent colony, restored patches recover more quickly after bleaching events. Although the method cannot replace cutting global emissions, it buys valuable time for fragile coastal ecosystems and the communities that depend on them.',
    senseGroups: [
      'Marine biologists now grow fragments of living coral / on underwater frames',
      'before transplanting them onto damaged reefs.',
      'Because each fragment is cut from a heat-tolerant parent colony,',
      'restored patches recover more quickly / after bleaching events.',
      'Although the method cannot replace cutting global emissions,',
      'it buys valuable time for fragile coastal ecosystems / and the communities that depend on them.'
    ],
    explanationId:
      'Teks panjang (sekitar 60 kata) seperti ujian asli. Jeda di koma setelah "colony" dan "emissions", lalu jaga tempo stabil di frasa panjang terakhir.',
    modelAnswer:
      'Marine biologists now grow fragments of living coral on underwater frames before transplanting them onto damaged reefs. Because each fragment is cut from a heat-tolerant parent colony, restored patches recover more quickly after bleaching events. Although the method cannot replace cutting global emissions, it buys valuable time for fragile coastal ecosystems and the communities that depend on them.'
  },
  {
    id: 'ra-18',
    taskCode: 'RA',
    title: 'Open Textbooks in Higher Education',
    difficulty: 'menengah',
    topic: 'Education',
    prompt:
      'Many universities have started replacing expensive printed textbooks with open digital resources that students can download at no cost. Early evaluations suggest that pass rates remain stable or even improve, largely because every student can access the reading from the first week. Lecturers also appreciate being able to update chapters whenever new research appears.',
    senseGroups: [
      'Many universities have started replacing expensive printed textbooks',
      'with open digital resources / that students can download at no cost.',
      'Early evaluations suggest that pass rates remain stable or even improve,',
      'largely because every student can access the reading / from the first week.',
      'Lecturers also appreciate being able to update chapters / whenever new research appears.'
    ],
    explanationId:
      'Perhatikan kata "evaluations", "largely", dan "appreciate". Turunkan intonasi di akhir tiap kalimat, jangan berhenti di tengah frasa "at no cost".',
    modelAnswer:
      'Many universities have started replacing expensive printed textbooks with open digital resources that students can download at no cost. Early evaluations suggest that pass rates remain stable or even improve, largely because every student can access the reading from the first week. Lecturers also appreciate being able to update chapters whenever new research appears.'
  },
  {
    id: 'ra-19',
    taskCode: 'RA',
    title: 'Sleep and Memory Consolidation',
    difficulty: 'lanjut',
    topic: 'Neuroscience',
    prompt:
      'During deep sleep, the brain replays patterns of activity recorded while we were awake, gradually transferring new information from short-term storage into long-term memory. Researchers have found that students who sleep for a full night after studying recall significantly more vocabulary than classmates who stay awake revising, even when both groups spend the same total time on the material.',
    senseGroups: [
      'During deep sleep, / the brain replays patterns of activity / recorded while we were awake,',
      'gradually transferring new information / from short-term storage into long-term memory.',
      'Researchers have found that students who sleep for a full night after studying',
      'recall significantly more vocabulary / than classmates who stay awake revising,',
      'even when both groups spend the same total time / on the material.'
    ],
    explanationId:
      'Kalimat kedua panjang dengan perbandingan "more ... than". Ambil napas sebelum "even when" supaya tidak tersendat di akhir.',
    modelAnswer:
      'During deep sleep, the brain replays patterns of activity recorded while we were awake, gradually transferring new information from short-term storage into long-term memory. Researchers have found that students who sleep for a full night after studying recall significantly more vocabulary than classmates who stay awake revising, even when both groups spend the same total time on the material.'
  },
  {
    id: 'ra-20',
    taskCode: 'RA',
    title: 'Regional Airports and Local Economies',
    difficulty: 'menengah',
    topic: 'Economics',
    prompt:
      'Small regional airports often struggle to cover their operating costs, yet local governments continue to fund them. Supporters argue that reliable flights attract tourism, allow specialists to visit remote hospitals, and help farmers send fresh produce to city markets. Critics reply that the same money could improve roads and train services used by far more residents.',
    senseGroups: [
      'Small regional airports often struggle to cover their operating costs,',
      'yet local governments continue to fund them.',
      'Supporters argue that reliable flights attract tourism, / allow specialists to visit remote hospitals,',
      'and help farmers send fresh produce / to city markets.',
      'Critics reply that the same money could improve roads and train services / used by far more residents.'
    ],
    explanationId:
      'Ada daftar tiga manfaat yang dipisah koma. Beri jeda pendek di tiap koma dan beri tekanan pada kata kontras "yet" dan "Critics".',
    modelAnswer:
      'Small regional airports often struggle to cover their operating costs, yet local governments continue to fund them. Supporters argue that reliable flights attract tourism, allow specialists to visit remote hospitals, and help farmers send fresh produce to city markets. Critics reply that the same money could improve roads and train services used by far more residents.'
  },
  {
    id: 'rl-09',
    taskCode: 'RL',
    title: 'How Vaccines Train the Immune System',
    difficulty: 'lanjut',
    topic: 'Medicine',
    topicCue: 'Listen to a lecture on immunology.',
    audioText:
      'Today I want to explain why vaccines work, because the idea is simpler than many people assume. When a virus enters the body for the first time, the immune system needs several days to recognise it and produce the right antibodies. During that delay the virus multiplies, which is why we feel ill. A vaccine gives the immune system a safe preview. It contains either a weakened virus, a harmless piece of its surface, or genetic instructions that let our own cells build that piece. The body responds by creating antibodies and, more importantly, memory cells. If the real virus arrives later, those memory cells react within hours rather than days, so the infection is usually stopped early or remains mild. This is also why some vaccines need booster doses: memory fades over time, and a second exposure reminds the immune system what to look for. Finally, when most people in a community are protected, the virus struggles to spread, which shields those who cannot be vaccinated.',
    keyPoints: ['immune system', 'antibodies', 'preview', 'memory cells', 'booster', 'community'],
    explanationId:
      'Kuliah sekitar 90 detik seperti ujian asli. Tangkap alurnya: masalah (imun butuh beberapa hari), cara kerja vaksin (pratinjau aman), hasil (sel memori bereaksi dalam hitungan jam), booster, dan perlindungan komunitas.',
    modelAnswer:
      'The lecture explains how vaccines work. Normally the immune system needs several days to recognise a new virus, so the virus multiplies and we become ill. A vaccine provides a safe preview, using a weakened virus, a harmless surface piece, or genetic instructions. The body then makes antibodies and memory cells that react within hours if the real virus appears. Booster doses refresh fading memory, and high vaccination rates protect the whole community, including people who cannot be vaccinated.'
  },
  {
    id: 'rl-10',
    taskCode: 'RL',
    title: 'Why Languages Borrow Words',
    difficulty: 'menengah',
    topic: 'Linguistics',
    topicCue: 'Listen to a lecture about language contact.',
    audioText:
      'Every language in the world borrows words from its neighbours, and linguists study these loanwords to understand history. Borrowing usually happens for one of two reasons. The first is need: when a community meets a new object or idea, it often takes the name along with the thing itself. English borrowed words like tea, banana, and algebra in exactly this way. The second reason is prestige. If one group holds political or cultural power, other speakers may adopt its vocabulary even when they already have perfectly good words of their own. After the Norman conquest, for example, English speakers began using French words for food, law, and government. Over time, borrowed words are adapted to local pronunciation and grammar until most speakers no longer notice their foreign origin. That is why a careful look at a dictionary can reveal centuries of trade routes, invasions, and cultural exchange.',
    keyPoints: ['borrowing', 'loanwords', 'need', 'prestige', 'norman', 'pronunciation', 'history'],
    explanationId:
      'Dua alasan peminjaman kata (kebutuhan dan prestise), masing-masing dengan contoh, lalu proses adaptasi dan kesimpulan bahwa kamus menyimpan jejak sejarah.',
    modelAnswer:
      'The speaker explains that all languages borrow words and that these loanwords reveal history. Borrowing happens first out of need, when a new object or idea arrives with its name, as with tea or algebra in English. The second reason is prestige, such as English adopting French terms for food and law after the Norman conquest. Borrowed words are gradually adapted to local pronunciation, so dictionaries record centuries of trade and cultural contact.'
  },
  {
    id: 'rl-11',
    taskCode: 'RL',
    title: 'The Hidden Cost of Fast Fashion',
    difficulty: 'menengah',
    topic: 'Sustainability',
    topicCue: 'Listen to a lecture on the clothing industry.',
    audioText:
      'Over the past twenty years, the number of garments produced worldwide has roughly doubled, while the average time each item is worn has fallen sharply. This model, often called fast fashion, depends on low prices and constantly changing collections. The environmental cost is easy to overlook. Growing cotton requires large amounts of water, and synthetic fabrics such as polyester are made from oil and shed tiny plastic fibres every time they are washed. Most discarded clothing ends up in landfill or is burned, because blended fabrics are difficult to recycle. There is also a social cost, since the pressure to cut prices often falls on factory workers. Some brands now offer repair services or take back used garments, and a few governments are considering making producers responsible for collecting old clothes. Researchers stress, however, that the most effective change is simply buying fewer items and keeping them longer.',
    keyPoints: ['fast fashion', 'water', 'polyester', 'plastic fibres', 'landfill', 'workers', 'fewer'],
    explanationId:
      'Catat tren (produksi naik, masa pakai turun), dampak lingkungan (air, serat plastik, TPA), dampak sosial (pekerja), dan solusi (perbaikan, tanggung jawab produsen, membeli lebih sedikit).',
    modelAnswer:
      'The lecture describes fast fashion, where clothing production has doubled while garments are worn for less time. Its environmental costs include heavy water use for cotton, polyester that sheds plastic fibres, and discarded clothes that go to landfill because blends are hard to recycle. Factory workers also bear the pressure of low prices. Repair and take-back schemes help, but researchers say the best solution is buying fewer clothes and keeping them longer.'
  },
  {
    id: 'rl-12',
    taskCode: 'RL',
    title: 'How Bridges Handle Wind',
    difficulty: 'lanjut',
    topic: 'Civil Engineering',
    topicCue: 'Listen to an engineering lecture about long bridges.',
    audioText:
      'When engineers design a long suspension bridge, the weight of traffic is rarely the hardest problem. The real challenge is wind. A steady breeze flowing past the deck can create small swirling currents, called vortices, that push the structure up and down in a regular rhythm. If that rhythm matches the natural frequency of the bridge, the movement grows larger with every cycle. This effect, known as resonance, famously destroyed a bridge in the United States in the nineteen forties. Modern designers prevent it in three main ways. First, they test scale models in wind tunnels before construction begins. Second, they shape the deck like an aircraft wing so that air flows smoothly around it instead of breaking into vortices. Third, they install heavy dampers that absorb energy whenever the deck starts to sway. Thanks to these measures, today’s longest bridges can safely withstand storms that would have been unthinkable a century ago.',
    keyPoints: ['wind', 'vortices', 'resonance', 'wind tunnels', 'deck', 'dampers', 'storms'],
    explanationId:
      'Struktur kuliah: masalah utama (angin, bukan beban), mekanisme (vorteks dan resonansi), contoh sejarah, lalu tiga solusi (uji terowongan angin, bentuk dek seperti sayap, damper).',
    modelAnswer:
      'The lecture explains that wind, rather than traffic, is the main challenge for long suspension bridges. Wind creates vortices that move the deck rhythmically, and if this matches the bridge’s natural frequency, resonance makes the motion grow, as in a famous collapse in the nineteen forties. Engineers now prevent this by testing models in wind tunnels, shaping decks like aircraft wings, and fitting dampers, so modern bridges can withstand severe storms.'
  },
  {
    id: 'sgd-09',
    taskCode: 'SGD',
    title: 'Group Projects Versus Individual Assessment',
    difficulty: 'menengah',
    topic: 'Education',
    dialogue: [
      {
        speaker: 'Speaker 1',
        name: 'Daniel',
        role: 'Course Coordinator',
        text: 'I am thinking of making the group project worth half of the final grade next semester. Employers keep telling us graduates need stronger teamwork skills, and a large project is the most realistic way to practise them.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Aisha',
        role: 'Student Representative',
        text: 'Students like teamwork, but many complain that one or two people end up doing most of the work while everyone receives the same mark. If the weight goes up to fifty percent, that unfairness becomes much more serious.'
      },
      {
        speaker: 'Speaker 3',
        name: 'Tomás',
        role: 'Assessment Advisor',
        text: 'Both points are valid. One option is peer evaluation: each member privately rates the contribution of the others, and individual marks are adjusted. We could also add a short individual reflection so students explain their own role.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Aisha',
        role: 'Student Representative',
        text: 'If peer ratings and a reflection are included, I think students would accept a bigger project, perhaps forty percent rather than fifty.'
      }
    ],
    keyPoints: ['group project', 'teamwork', 'unfairness', 'same mark', 'peer evaluation', 'reflection', 'forty percent'],
    explanationId:
      'Rangkum posisi tiap orang: Daniel ingin bobot 50% demi kerja tim, Aisha khawatir soal pembagian kerja yang tidak adil, Tomás mengusulkan penilaian antar teman dan refleksi individu, lalu kompromi 40%.',
    modelAnswer:
      'The speakers discussed increasing the weight of a group project. Daniel wanted it to count for half the final grade because employers value teamwork. Aisha warned that some students do most of the work while everyone gets the same mark, so a higher weight would worsen this unfairness. Tomás suggested peer evaluation and an individual reflection to adjust marks. Aisha then agreed that students might accept a forty percent project with these safeguards.'
  },
  {
    id: 'sgd-10',
    taskCode: 'SGD',
    title: 'Four-Day Working Week Trial',
    difficulty: 'lanjut',
    topic: 'Workplace',
    dialogue: [
      {
        speaker: 'Speaker 1',
        name: 'Grace',
        role: 'Human Resources Manager',
        text: 'Several staff members have asked about a four-day week with the same pay. Other firms that tried it report lower sick leave and better retention, so I would like to propose a six-month trial for our office teams.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Omar',
        role: 'Customer Service Lead',
        text: 'My concern is our clients. They expect replies five days a week, and if my whole team is away on Fridays, response times will suffer. A trial that ignores customer service would create problems quickly.'
      },
      {
        speaker: 'Speaker 3',
        name: 'Helen',
        role: 'Finance Director',
        text: 'Financially it could work if productivity stays the same, but we need clear measures before we start, such as output per person and client satisfaction scores. Otherwise we will not know whether the trial succeeded.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Omar',
        role: 'Customer Service Lead',
        text: 'If people take different days off so someone always covers the phones, and we track response times, I could support it.'
      }
    ],
    keyPoints: ['four-day', 'sick leave', 'retention', 'clients', 'response times', 'productivity', 'measures', 'different days'],
    explanationId:
      'Grace mengusulkan uji coba karena manfaat kesehatan dan retensi, Omar khawatir layanan pelanggan, Helen menuntut ukuran keberhasilan yang jelas, dan akhirnya Omar setuju jika hari libur digilir.',
    modelAnswer:
      'The group discussed trialling a four-day working week. Grace proposed a six-month trial, noting that other companies saw lower sick leave and better staff retention. Omar worried that clients would face slower response times if his team were absent on Fridays. Helen said it could be affordable if productivity held steady, but insisted on clear measures such as output and client satisfaction. Omar finally agreed to support the trial if staff took different days off and response times were monitored.'
  },
  {
    id: 'sgd-11',
    taskCode: 'SGD',
    title: 'Banning Phones in Secondary Schools',
    difficulty: 'menengah',
    topic: 'Education',
    dialogue: [
      {
        speaker: 'Speaker 1',
        name: 'Ruth',
        role: 'School Principal',
        text: 'Teachers report that phones distract students in class and during breaks, and some bullying now happens through group chats. I am considering a full ban from the start to the end of the school day.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Kenji',
        role: 'Parent Representative',
        text: 'Many parents rely on phones to contact their children, especially those who travel long distances by public transport. A complete ban worries families who need to reach their kids quickly in an emergency.'
      },
      {
        speaker: 'Speaker 3',
        name: 'Lucia',
        role: 'Digital Learning Teacher',
        text: 'I also use phones for some lessons, for example quick quizzes and recording science experiments. Instead of a total ban, students could keep phones in lockers and teachers could allow them for specific learning activities.'
      },
      {
        speaker: 'Speaker 1',
        name: 'Ruth',
        role: 'School Principal',
        text: 'Lockers would address safety concerns, because phones stay on site. Let us try that approach for one term and ask parents for feedback.'
      }
    ],
    keyPoints: ['phones', 'distract', 'bullying', 'ban', 'parents', 'emergency', 'lessons', 'lockers'],
    explanationId:
      'Ruth ingin larangan total karena gangguan dan perundungan, Kenji khawatir soal keadaan darurat, Lucia memakai ponsel untuk belajar dan mengusulkan loker, lalu Ruth setuju mencoba loker selama satu semester.',
    modelAnswer:
      'The speakers debated banning phones in a secondary school. Ruth, the principal, wanted a full-day ban because phones distract students and enable bullying through group chats. Kenji explained that parents need to contact children in an emergency, especially those using public transport. Lucia noted that phones support some lessons and proposed storing them in lockers, with use allowed for specific activities. Ruth accepted the locker idea for a one-term trial and planned to gather parent feedback.'
  },
  {
    id: 'sgd-12',
    taskCode: 'SGD',
    title: 'Solar Panels on the Community Centre',
    difficulty: 'dasar',
    topic: 'Energy',
    dialogue: [
      {
        speaker: 'Speaker 1',
        name: 'Peter',
        role: 'Committee Chair',
        text: 'Our electricity bills have risen by almost a third this year. I suggest we install solar panels on the community centre roof, since it faces north and gets sun all day.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Nadia',
        role: 'Treasurer',
        text: 'The savings sound attractive, but the installation would use most of our reserve fund. If the roof also needs repairs, we could face a much larger bill than expected.'
      },
      {
        speaker: 'Speaker 3',
        name: 'Sam',
        role: 'Volunteer Builder',
        text: 'I inspected the roof last month and it is in good condition. There is also a council grant that covers forty percent of the cost for community buildings, which would protect most of the reserve.'
      },
      {
        speaker: 'Speaker 2',
        name: 'Nadia',
        role: 'Treasurer',
        text: 'With the grant, the payback period becomes much shorter. In that case I am happy to support the application.'
      }
    ],
    keyPoints: ['electricity bills', 'solar panels', 'roof', 'reserve fund', 'repairs', 'grant', 'forty percent'],
    explanationId:
      'Peter mengusulkan panel surya karena tagihan naik, Nadia khawatir dana cadangan habis, Sam memastikan atap baik dan ada hibah 40%, lalu Nadia setuju.',
    modelAnswer:
      'The group discussed installing solar panels on the community centre. Peter suggested the idea because electricity bills had risen by almost a third and the roof receives sun all day. Nadia worried that the installation would consume the reserve fund, especially if roof repairs were needed. Sam reported that the roof was in good condition and mentioned a council grant covering forty percent of the cost. Nadia then agreed to support applying for the grant.'
  },
  {
    id: 'rs-21',
    taskCode: 'RS',
    title: 'Tutorial Room Change',
    difficulty: 'dasar',
    topic: 'Campus',
    audioText: 'This week the statistics tutorial will be held in room twelve.',
    explanationId: 'Kalimat 11 kata. Ingat angka "twelve" di akhir dan keterangan waktu di awal.',
    modelAnswer: 'This week the statistics tutorial will be held in room twelve.'
  },
  {
    id: 'rs-22',
    taskCode: 'RS',
    title: 'Borrowing Laptops',
    difficulty: 'dasar',
    topic: 'Campus',
    audioText: 'Students can borrow laptops from the help desk for up to three days.',
    explanationId: 'Dua potongan: "Students can borrow laptops from the help desk" / "for up to three days".',
    modelAnswer: 'Students can borrow laptops from the help desk for up to three days.'
  },
  {
    id: 'rs-23',
    taskCode: 'RS',
    title: 'Survey Response Rate',
    difficulty: 'menengah',
    topic: 'Research',
    audioText: 'The survey response rate was much lower than the research team expected.',
    explanationId: 'Struktur perbandingan "much lower than ... expected". Jangan lupakan kata "much".',
    modelAnswer: 'The survey response rate was much lower than the research team expected.'
  },
  {
    id: 'rs-24',
    taskCode: 'RS',
    title: 'Reading List Update',
    difficulty: 'dasar',
    topic: 'Academic',
    audioText: 'Please check the online reading list before the first lecture next week.',
    explanationId: 'Kalimat perintah dengan dua keterangan waktu di belakang.',
    modelAnswer: 'Please check the online reading list before the first lecture next week.'
  },
  {
    id: 'rs-25',
    taskCode: 'RS',
    title: 'Climate Data Interpretation',
    difficulty: 'lanjut',
    topic: 'Environment',
    audioText: 'Long-term climate records show that average temperatures have risen in every decade.',
    explanationId: 'Kata majemuk "long-term" dan bentuk perfect "have risen". Jaga ritme di frasa terakhir.',
    modelAnswer: 'Long-term climate records show that average temperatures have risen in every decade.'
  },
  {
    id: 'rs-26',
    taskCode: 'RS',
    title: 'Group Presentation Order',
    difficulty: 'menengah',
    topic: 'Academic',
    audioText: 'Each group will present its findings in alphabetical order on Thursday morning.',
    explanationId: 'Perhatikan "its findings" dan "alphabetical order", dua frasa yang sering terlewat.',
    modelAnswer: 'Each group will present its findings in alphabetical order on Thursday morning.'
  },
  {
    id: 'rs-27',
    taskCode: 'RS',
    title: 'Scholarship Applications',
    difficulty: 'menengah',
    topic: 'Campus',
    audioText: 'Applications for the international scholarship close at the end of the month.',
    explanationId: 'Subjek panjang "Applications for the international scholarship" lalu kata kerja "close".',
    modelAnswer: 'Applications for the international scholarship close at the end of the month.'
  },
  {
    id: 'rs-28',
    taskCode: 'RS',
    title: 'Experimental Variables',
    difficulty: 'lanjut',
    topic: 'Science',
    audioText: 'Researchers must control every variable that could influence the outcome of the experiment.',
    explanationId: 'Kalimat 13 kata dengan klausa relatif "that could influence". Ingat "every" dan "outcome".',
    modelAnswer: 'Researchers must control every variable that could influence the outcome of the experiment.'
  },
  {
    id: 'rs-29',
    taskCode: 'RS',
    title: 'Library Quiet Zones',
    difficulty: 'dasar',
    topic: 'Campus',
    audioText: 'Mobile phones should be switched to silent in the quiet study areas.',
    explanationId: 'Bentuk pasif "should be switched". Tangkap "quiet study areas" di akhir.',
    modelAnswer: 'Mobile phones should be switched to silent in the quiet study areas.'
  },
  {
    id: 'rs-30',
    taskCode: 'RS',
    title: 'Economic Policy Debate',
    difficulty: 'lanjut',
    topic: 'Economics',
    audioText: 'Economists disagree about whether higher interest rates will slow inflation this year.',
    explanationId: 'Struktur "disagree about whether ..." dengan frasa "higher interest rates". Jaga urutan kata.',
    modelAnswer: 'Economists disagree about whether higher interest rates will slow inflation this year.'
  },
  {
    id: 'di-11',
    taskCode: 'DI',
    title: 'International Student Enrolments (Line Chart)',
    difficulty: 'menengah',
    topic: 'Education',
    chartSpec: {
      type: 'lineChart',
      title: 'New International Student Enrolments by Field (Thousands)',
      unit: 'k',
      xLabels: ['2018', '2019', '2020', '2021', '2022', '2023'],
      series: [
        { name: 'Engineering', values: [42, 45, 30, 34, 48, 55] },
        { name: 'Business', values: [60, 62, 41, 44, 58, 61] },
        { name: 'Health', values: [18, 20, 17, 24, 31, 38] }
      ]
    },
    keyPoints: ['enrolments', '2018', '2023', 'business', 'engineering', 'health', '2020', 'drop'],
    explanationId:
      'Sebutkan tren umum (turun tajam di 2020 lalu pulih), bidang tertinggi (Business), dan bidang dengan pertumbuhan paling konsisten (Health, dari 18 ke 38 ribu).',
    modelAnswer:
      'This line chart shows new international student enrolments in three fields between 2018 and 2023. Business recorded the highest numbers, at around 60 thousand, although it fell to 41 thousand in 2020. Engineering followed a similar pattern, with a sharp drop in 2020 before rising to 55 thousand by 2023. Health grew most steadily, more than doubling from 18 to 38 thousand. Overall, enrolments recovered strongly after the 2020 decline.'
  },
  {
    id: 'di-12',
    taskCode: 'DI',
    title: 'Household Spending Breakdown (Pie Chart)',
    difficulty: 'dasar',
    topic: 'Economics',
    chartSpec: {
      type: 'pieChart',
      title: 'Average Monthly Household Spending (%)',
      items: [
        { label: 'Housing', value: 38 },
        { label: 'Food', value: 24 },
        { label: 'Transport', value: 21 },
        { label: 'Leisure', value: 17 }
      ]
    },
    keyPoints: ['spending', 'housing', '38', 'food', '24', 'transport', 'leisure', '17'],
    explanationId:
      'Sebutkan porsi terbesar (Housing 38%), dua porsi menengah (Food dan Transport), porsi terkecil (Leisure 17%), lalu simpulkan.',
    modelAnswer:
      'The pie chart shows how an average household divides its monthly spending. Housing takes the largest share at 38 percent. Food accounts for 24 percent, while transport represents a similar 21 percent. Leisure makes up the smallest portion at 17 percent. Overall, essential costs such as housing, food and transport take more than four-fifths of household spending.'
  },
  {
    id: 'di-13',
    taskCode: 'DI',
    title: 'How Coffee Reaches the Cup (Process)',
    difficulty: 'menengah',
    topic: 'Agriculture',
    chartSpec: {
      type: 'processFlow',
      title: 'Coffee Production from Farm to Cup',
      steps: [
        { step: '1. Harvesting', detail: 'Ripe cherries picked by hand or machine' },
        { step: '2. Processing', detail: 'Fruit removed and beans dried in the sun' },
        { step: '3. Exporting', detail: 'Green beans packed and shipped abroad' },
        { step: '4. Roasting', detail: 'Beans heated to develop flavour and colour' },
        { step: '5. Brewing', detail: 'Ground coffee mixed with hot water' }
      ]
    },
    keyPoints: ['coffee', 'harvesting', 'processing', 'dried', 'exporting', 'roasting', 'brewing'],
    explanationId:
      'Gunakan kata urutan (First, Then, After that, Next, Finally) dan sebutkan detail singkat tiap tahap.',
    modelAnswer:
      'This diagram shows the five stages of coffee production from farm to cup. First, during harvesting, ripe cherries are picked by hand or machine. Then, during processing, the fruit is removed and the beans are dried in the sun. After that, exporting begins, as green beans are packed and shipped abroad. Next, roasting heats the beans to develop flavour and colour. Finally, brewing combines ground coffee with hot water.'
  },
  {
    id: 'di-14',
    taskCode: 'DI',
    title: 'Renewable Energy Share by Country (Horizontal Bar)',
    difficulty: 'dasar',
    topic: 'Energy',
    chartSpec: {
      type: 'horizontalBar',
      title: 'Share of Electricity from Renewables (%)',
      unit: '%',
      items: [
        { label: 'Country A', value: 82, display: '82%' },
        { label: 'Country B', value: 64, display: '64%' },
        { label: 'Country C', value: 47, display: '47%' },
        { label: 'Country D', value: 29, display: '29%' },
        { label: 'Country E', value: 12, display: '12%' }
      ]
    },
    keyPoints: ['renewables', 'electricity', 'country a', '82', 'country e', '12', 'country c', '47'],
    explanationId:
      'Sebutkan yang tertinggi (Country A 82%), terendah (Country E 12%), nilai tengah, dan kesenjangan antar negara.',
    modelAnswer:
      'This bar chart compares the share of electricity generated from renewables in five countries. Country A leads with 82 percent, followed by Country B at 64 percent. Country C sits in the middle at 47 percent, while Country D reaches 29 percent. Country E has the lowest share at only 12 percent. Overall, there is a large gap of seventy percentage points between the highest and lowest countries.'
  },
  {
    id: 'di-15',
    taskCode: 'DI',
    title: 'Online Versus In-Store Sales (Grouped Bar)',
    difficulty: 'lanjut',
    topic: 'Business',
    chartSpec: {
      type: 'groupedBar',
      title: 'Retail Sales Channel by Product Type (%)',
      unit: '%',
      seriesAName: 'Online',
      seriesBName: 'In-Store',
      categories: [
        { label: 'Books', a: 68, b: 32 },
        { label: 'Electronics', a: 55, b: 45 },
        { label: 'Clothing', a: 41, b: 59 },
        { label: 'Furniture', a: 26, b: 74 },
        { label: 'Groceries', a: 14, b: 86 }
      ]
    },
    keyPoints: ['online', 'in-store', 'books', '68', 'groceries', '86', 'furniture', 'clothing'],
    explanationId:
      'Bandingkan dua kanal penjualan dan sebutkan pola: produk kecil seperti buku lebih banyak dibeli online, sementara groceries dan furniture didominasi toko fisik.',
    modelAnswer:
      'The grouped bar chart compares online and in-store sales across five product types. Books are mostly bought online, at 68 percent, and electronics are also slightly more popular online. In contrast, clothing leans towards in-store purchases at 59 percent, and furniture reaches 74 percent in stores. Groceries show the strongest preference for physical shops at 86 percent. Overall, online shopping dominates for books, while in-store buying remains strong for bulky or everyday goods.'
  }
];
