// 29 Reading questions: FIB-DD (6), MCMA-R (5), RO (6), FIB-DND (6), MCSA-R (6).

export const READING_QUESTIONS = [
  // ================= FILL IN THE BLANKS DROPDOWN (6) =================
  {
    id: 'fibdd-01',
    taskCode: 'FIB-DD',
    title: 'Early Musical Training and Listening Focus',
    difficulty: 'menengah',
    topic: 'Psychology',
    template:
      'Learning to play an acoustic instrument during childhood appears to sharpen how the brain filters speech in noisy rooms. New auditory research has provided valuable {{0}} into the neural habits behind this skill. During ensemble rehearsals, young musicians track subtle pitch shifts, and recent findings indicate that the degree to {{1}} listening accuracy improves depends on consistent practice. Regular rhythm training may result {{2}} stronger attention control, {{3}} helps students separate a teacher’s voice from classroom chatter. In short, early music practice trains neural pathways cleanly, {{4}} supporting language comprehension later in school.',
    blanks: [
      {
        options: ['perception', 'judgement', 'insight', 'observation'],
        answer: 'insight',
        explanationId: 'Collocation baku: "provide insight into..." (memberi pemahaman mendalam tentang).'
      },
      {
        options: ['what', 'that', 'why', 'which'],
        answer: 'which',
        explanationId: 'Setelah preposisi "to", kata penghubung relatif untuk benda/hal adalah "which" ("the degree to which...").'
      },
      {
        options: ['to', 'at', 'in', 'with'],
        answer: 'in',
        explanationId: 'Frasa baku: "result in + akibat/hasil" (berujung pada).'
      },
      {
        options: ['thus', 'besides', 'which', 'when'],
        answer: 'which',
        explanationId: 'Menunjuk pada klausa sebelumnya ("stronger attention control"), membutuhkan relative pronoun "which" diikuti kata kerja "helps".'
      },
      {
        options: ['to identify', 'being identified', 'thereby', 'identified'],
        answer: 'thereby',
        explanationId: '"thereby + V-ing" berarti "dengan demikian turut mendukung...".'
      }
    ]
  },
  {
    id: 'fibdd-02',
    taskCode: 'FIB-DD',
    title: 'Seagrass Meadows and Coastal Carbon',
    difficulty: 'menengah',
    topic: 'Marine Ecology',
    template:
      'Reducing industrial emissions remains the top priority for slowing global warming, yet climate scientists warn that cutting smoke alone will not suffice and that {{0}} capture of existing carbon is also necessary. Ideally, nations should pair clean energy with natural habitats so that net stability {{1}} be achieved. One familiar route operates {{2}} terrestrial forests, where mature trees lock carbon inside trunks and roots. Coastal seagrass beds, {{3}}, bury organic matter deep beneath oxygen-poor seabed mud. Even though seagrass meadows occupy a tiny fraction of ocean floors, healthy coastal beds {{4}} substantial carbon safely underground for centuries.',
    blanks: [
      {
        options: ['active', 'passive', 'reluctant', 'silent'],
        answer: 'active',
        explanationId: 'Konteks menyatakan memotong emisi saja tidak cukup, jadi diperlukan penangkapan aktif ("active capture").'
      },
      {
        options: ['can', 'must', 'should', 'ought'],
        answer: 'can',
        explanationId: 'Dalam klausa tujuan "so that ... be achieved", "can" menyatakan kemungkinan tercapainya stabilitas.'
      },
      {
        options: ['within', 'into', 'through', 'about'],
        answer: 'through',
        explanationId: 'Mekanisme berlangsung "through terrestrial forests" (melalui hutan daratan).'
      },
      {
        options: ['for instance', 'by contrast', 'in addition', 'as a result'],
        answer: 'by contrast',
        explanationId: 'Mengontraskan hutan darat dengan padang lamun pesisir yang mengubur karbon di dasar laut.'
      },
      {
        options: ['store', 'drop', 'break', 'divide'],
        answer: 'store',
        explanationId: 'Padang lamun yang sehat menyimpan ("store") karbon dalam jumlah besar di bawah dasar laut.'
      }
    ]
  },
  {
    id: 'fibdd-03',
    taskCode: 'FIB-DD',
    title: 'History of Timekeeping at Sea',
    difficulty: 'dasar',
    topic: 'History',
    template:
      'Before the eighteenth century, determining a ship’s exact east-west position, known as longitude, remained one of the greatest navigational {{0}} in the world. Sailors could calculate latitude easily by observing the height of the sun or the North Star, {{1}} measuring longitude required knowing the exact time at a fixed home port. Traditional pendulum clocks were useless aboard rolling vessels because ocean waves {{2}} their steady swing. Eventually, English clockmaker John Harrison invented a compact marine chronometer that {{3}} accurate time despite temperature changes and rough seas, drastically {{4}} maritime accidents.',
    blanks: [
      {
        options: ['challenges', 'solutions', 'awards', 'customs'],
        answer: 'challenges',
        explanationId: 'Salah satu tantangan navigasi terbesar ("greatest navigational challenges").'
      },
      {
        options: ['because', 'whereas', 'therefore', 'unless'],
        answer: 'whereas',
        explanationId: 'Mengontraskan latitude yang mudah dihitung dengan longitude yang sulit.'
      },
      {
        options: ['disrupted', 'repaired', 'welcomed', 'ignored'],
        answer: 'disrupted',
        explanationId: 'Ombak laut mengganggu ("disrupted") ayunan bandul jam tradisional.'
      },
      {
        options: ['kept', 'made', 'took', 'sent'],
        answer: 'kept',
        explanationId: 'Collocation baku: "keep accurate time" (menjaga ketepatan waktu).'
      },
      {
        options: ['reducing', 'reduce', 'reduced', 'reduces'],
        answer: 'reducing',
        explanationId: 'Klausa partisipel setelah koma ("drastically reducing...") menunjukkan dampak langsung penemuan itu.'
      }
    ]
  },
  {
    id: 'fibdd-04',
    taskCode: 'FIB-DD',
    title: 'Microplastics in Freshwater Rivers',
    difficulty: 'menengah',
    topic: 'Environmental Science',
    template:
      'Although public attention frequently centres on plastic debris floating in oceans, recent sampling studies {{0}} that freshwater rivers carry surprisingly high concentrations of microscopic plastic fibres. Much of this pollution originates from synthetic clothing washed in household machines, {{1}} sheds thousands of tiny threads into wastewater systems. Standard treatment plants capture most solid particles, yet the smallest fibres still {{2}} through filters and enter streams. Once inside riverbeds, these fragments can be {{3}} for food by aquatic insects, introducing synthetic materials into the wider food chain.',
    blanks: [
      {
        options: ['reveal', 'deny', 'prevent', 'hide'],
        answer: 'reveal',
        explanationId: 'Studi penelitian mengungkapkan ("studies reveal that...").'
      },
      {
        options: ['which', 'who', 'where', 'whose'],
        answer: 'which',
        explanationId: 'Merujuk pada aktivitas/mesin cuci pakaian sintetis ("which sheds...").'
      },
      {
        options: ['slip', 'climb', 'freeze', 'land'],
        answer: 'slip',
        explanationId: 'Frasa alami: "slip through filters" (lolos menembus saringan).'
      },
      {
        options: ['mistaken', 'confused', 'invented', 'prepared'],
        answer: 'mistaken',
        explanationId: 'Collocation pasif baku: "be mistaken for food" (keliru dikira sebagai makanan).'
      }
    ]
  },
  {
    id: 'fibdd-05',
    taskCode: 'FIB-DD',
    title: 'Bilingualism and Executive Control',
    difficulty: 'lanjut',
    topic: 'Linguistics',
    template:
      'Speaking two or more languages daily appears to shape how the brain manages competing priorities. Because both linguistic systems remain active simultaneously in a bilingual speaker’s mind, the brain must constantly {{0}} the vocabulary of one language while selecting words from the other. Neuroscientists suggest this lifelong mental exercise strengthens executive control networks responsible for {{1}} attention and ignoring distractions. While early twentieth-century studies wrongly {{2}} that childhood bilingualism caused confusion, modern controlled experiments show bilingual children often {{3}} better flexibility when switching between changing problem-solving rules.',
    blanks: [
      {
        options: ['suppress', 'celebrate', 'invent', 'borrow'],
        answer: 'suppress',
        explanationId: 'Otak menekan/menahan ("suppress") kosakata bahasa lain saat memilih satu bahasa.'
      },
      {
        options: ['focusing', 'losing', 'avoiding', 'delaying'],
        answer: 'focusing',
        explanationId: 'Jaringan kontrol eksekutif bertugas memusatkan ("focusing") perhatian dan mengabaikan gangguan.'
      },
      {
        options: ['claimed', 'refused', 'proved', 'doubted'],
        answer: 'claimed',
        explanationId: 'Studi lama secara keliru mengklaim ("wrongly claimed") bahwa dwibahasa membingungkan anak.'
      },
      {
        options: ['demonstrate', 'demonstrating', 'demonstrated', 'demonstration'],
        answer: 'demonstrate',
        explanationId: 'Subjek jamak "bilingual children" dalam fakta masa kini membutuhkan kata kerja dasar "demonstrate".'
      }
    ]
  },
  {
    id: 'fibdd-06',
    taskCode: 'FIB-DD',
    title: 'Solar Microgrids in Remote Villages',
    difficulty: 'dasar',
    topic: 'Energy',
    template:
      'Extending national power lines across mountainous terrain to reach small rural communities is often prohibitively expensive. As a practical alternative, local engineers are installing independent solar microgrids that {{0}} electricity directly to clusters of homes and clinics. During sunny afternoons, excess power is {{1}} in lithium batteries so lights and medical refrigerators remain operational throughout the night. Reliable evening electricity allows students to study safely after dusk and {{2}} small shops to stay open longer, gradually {{3}} local household incomes.',
    blanks: [
      {
        options: ['deliver', 'consume', 'remove', 'waste'],
        answer: 'deliver',
        explanationId: 'Microgrid menyalurkan/mengirimkan ("deliver") listrik langsung ke rumah.'
      },
      {
        options: ['stored', 'spent', 'thrown', 'burned'],
        answer: 'stored',
        explanationId: 'Daya berlebih disimpan ("stored") di dalam baterai.'
      },
      {
        options: ['enables', 'prevents', 'forces', 'warns'],
        answer: 'enables',
        explanationId: 'Pola tata bahasa: "enables [someone] to [verb]" (memungkinkan toko buka lebih lama).'
      },
      {
        options: ['boosting', 'lowering', 'blocking', 'hiding'],
        answer: 'boosting',
        explanationId: 'Secara bertahap mendongkrak ("gradually boosting") pendapatan rumah tangga.'
      }
    ]
  },

  // ================= MULTIPLE CHOICE MULTIPLE ANSWERS READING (5) =================
  {
    id: 'mcmar-01',
    taskCode: 'MCMA-R',
    title: 'How Reference Prices Shape Consumer Choices',
    difficulty: 'menengah',
    topic: 'Behavioural Economics',
    passage:
      'Consumers rarely judge a price tag in total isolation; instead, the brain relies heavily on an opening reference number encountered seconds earlier. Behavioural economists call this tendency anchoring. When an electronics shop displays a flagship television at three thousand dollars beside a mid-range screen priced at fifteen hundred dollars, shoppers perceive the second model as a bargain even if its original retail price was twelve hundred dollars.\n\nLaboratory experiments show that unrelated starting figures can also nudge estimates. Volunteers asked to write down the last two digits of their phone number before bidding on everyday items consistently offered higher amounts when their phone digits were large.\n\nIn salary negotiations, candidates who state a well-researched opening figure often pull subsequent offers upward. Likewise, emergency doctors warn trainees not to fixate on an ambulance crew’s preliminary label without re-examining fresh test results.',
    question: 'Which of the following points does the writer make about anchoring? (Select more than one response)',
    options: [
      'Anchoring always forces consumers to exceed their monthly budget.',
      'Fixating on an initial impression can distort professional judgements.',
      'In salary negotiations, stating the first figure can work to a person’s advantage.',
      'Online retailers are banned from placing expensive items next to cheaper ones.',
      'Even arbitrary numbers unrelated to a product can influence people’s bids.'
    ],
    correctIndices: [1, 2, 4],
    explanationId:
      'Opsi 0 salah karena terlalu ekstrem ("always forces"). Opsi 3 tidak disebut di teks. Opsi 1 (peringatan dokter agar tidak terpaku label awal), 2 (keuntungan penawar pertama dalam gaji), dan 4 (eksperimen angka nomor telepon) sesuai langsung dengan teks.'
  },
  {
    id: 'mcmar-02',
    taskCode: 'MCMA-R',
    title: 'Why Humans Stretch and Yawn After Waking',
    difficulty: 'dasar',
    topic: 'Physiology',
    passage:
      'Stretching and yawning upon waking, known scientifically as pandiculation, occurs across nearly all mammals and birds. Physiologists observe that a deep yawn gently expands lung air sacs, boosts heart rate briefly, and wakes up sluggish muscles after hours of stillness. Earlier hypotheses proposed that yawning removes excess carbon dioxide from blood, yet controlled experiments exposing volunteers to elevated carbon dioxide showed no increase in yawning.\n\nPsychologists also notice a social dimension: watching another person yawn frequently triggers a mirrored yawn among adult friends and family, whereas toddlers rarely copy yawns until empathy networks mature.',
    question: 'Which statements about yawning are supported by the passage?',
    options: [
      'Controlled experiments confirmed that high carbon dioxide triggers yawning.',
      'Heart rate rises briefly and muscles awaken during a morning yawn.',
      'Only human adults exhibit pandiculation after sleeping.',
      'Mirrored yawning among adults appears linked to developing empathy.',
      'Toddlers immediately copy yawns just as often as adults.'
    ],
    correctIndices: [1, 3],
    explanationId:
      'Opsi 0 salah ("showed no increase"). Opsi 2 salah ("across nearly all mammals and birds"). Opsi 4 salah ("toddlers rarely copy yawns"). Opsi 1 dan 3 sesuai penuh dengan teks.'
  },
  {
    id: 'mcmar-03',
    taskCode: 'MCMA-R',
    title: 'Vertical Indoor Farming',
    difficulty: 'menengah',
    topic: 'Agriculture',
    passage:
      'Vertical indoor farms grow leafy greens and herbs on stacked trays inside climate-controlled warehouses. By recirculating nutrient-rich water directly to plant roots, hydroponic vertical facilities use up to ninety percent less water than conventional open-field farming and eliminate agricultural runoff. Placing farms near city supermarkets also cuts transport distances significantly.\n\nNevertheless, high electricity bills for artificial LED lighting and continuous air conditioning make vertical farming financially viable mainly for fast-growing, high-margin crops like lettuce and basil rather than staple grains such as wheat or rice, which require immense energy per calorie.',
    question: 'What limitations or benefits of vertical indoor farming are mentioned in the text?',
    options: [
      'It dramatically reduces water consumption compared with traditional fields.',
      'It is currently the cheapest method for producing wheat and rice.',
      'Artificial lighting and climate control create substantial electricity costs.',
      'Locating facilities close to cities helps shorten food transport routes.',
      'Vertical farms eliminate the need for any electrical power.'
    ],
    correctIndices: [0, 2, 3],
    explanationId:
      'Teks menyebut hemat air hingga 90% (0), biaya listrik LED/AC tinggi (2), dan dekat dengan kota sehingga memangkas jarak angkut (3). Gandum dan beras justru tidak ekonomis.'
  },
  {
    id: 'mcmar-04',
    taskCode: 'MCMA-R',
    title: 'Early Polynesians and Wayfinding',
    difficulty: 'lanjut',
    topic: 'History',
    passage:
      'Long before magnetic compasses reached the Pacific, Polynesian navigators crossed thousands of kilometres of open ocean in double-hulled canoes without electronic instruments. Trained from youth through oral tradition, master wayfinders memorized star paths rising along the horizon, read subtle shifts in ocean swell patterns bouncing off distant unseen islands, and watched seabirds returning to roost at dusk.\n\nFor decades, some twentieth-century sceptics argued these voyages must have been accidental drifts driven by storms. However, computer wind simulations and modern replica canoe voyages proved that intentional two-way navigation against prevailing winds was fully achievable.',
    question: 'According to the text, how did Polynesian navigators cross the Pacific, and what did later studies show?',
    options: [
      'They relied on early magnetic compasses brought from Europe.',
      'They combined star positions, wave patterns, and bird flight clues.',
      'Replica canoe journeys confirmed deliberate two-way navigation was possible.',
      'All modern historians still agree the settlements happened purely by storm drift.',
      'Navigational skills were passed down through spoken instruction.'
    ],
    correctIndices: [1, 2, 4],
    explanationId:
      'Navigasi memakai bintang, gelombang laut, dan burung (1), diturunkan secara lisan ("oral tradition") (4), serta dibuktikan oleh kapal replika bahwa pelayaran itu disengaja (2).'
  },
  {
    id: 'mcmar-05',
    taskCode: 'MCMA-R',
    title: 'Acoustic Design in Open Offices',
    difficulty: 'dasar',
    topic: 'Workplace',
    passage:
      'Open-plan offices were originally promoted to save floor space and encourage spontaneous teamwork. Yet employee surveys across multiple industries consistently reveal that background chatter is the single biggest complaint in shared workspaces. Unlike steady mechanical hums, human speech grabs auditory attention because the brain automatically tries to decode meaningful words.\n\nTo address this, workplace architects now recommend acoustic zoning: placing quiet focus booths and sound-absorbing ceiling panels away from collaborative meeting tables, rather than forcing every task into one large room.',
    question: 'Which points are stated in the passage about open-plan offices?',
    options: [
      'They were initially adopted partly to reduce floor space usage.',
      'Steady machine noise distracts workers more than human conversation.',
      'Background talking is a primary source of dissatisfaction among staff.',
      'Architects suggest separating quiet booths from group discussion zones.',
      'Employees prefer working without any ceiling panels.'
    ],
    correctIndices: [0, 2, 3],
    explanationId:
      'Opsi 2 terbalik (suara manusia lebih mengganggu daripada mesin). Opsi 0, 2, dan 3 persis sesuai isi bacaan.'
  },

  // ================= REORDER PARAGRAPH (6) =================
  {
    id: 'ro-01',
    taskCode: 'RO',
    title: 'Daily Water Intake for Active Workers',
    difficulty: 'dasar',
    topic: 'Health',
    sentences: [
      { id: 'A', text: 'A natural follow-up question for outdoor workers, however, is exactly how many litres they need daily.' },
      { id: 'B', text: 'Unfortunately, busy shift schedules often make hitting that intake consistently hard without carrying a bottle.' },
      { id: 'C', text: 'Needs depend on climate and body size, yet roughly two to three litres of plain water per day keeps most adults hydrated.' },
      { id: 'D', text: 'Medical studies consistently confirm that proper hydration supports steady energy and mental alertness.' }
    ],
    correctOrder: ['D', 'A', 'C', 'B'],
    pairExplanations: [
      'D membuka paragraf dengan fakta umum mengenai manfaat hidrasi bagi energi dan fokus.',
      'D -> A: Setelah membahas manfaat hidrasi, A mengajukan pertanyaan lanjutannya ("how many litres they need daily").',
      'A -> C: C menjawab pertanyaan A dengan kisaran angka ("two to three litres").',
      'C -> B: B merujuk kembali pada ukuran tersebut lewat frasa "that intake".'
    ]
  },
  {
    id: 'ro-02',
    taskCode: 'RO',
    title: 'Podcasts Replacing Traditional Radio Ads',
    difficulty: 'menengah',
    topic: 'Media',
    sentences: [
      { id: 'A', text: 'Indeed, shifting listener habits recently became the focus of a national media report.' },
      { id: 'B', text: 'The report noted that younger audiences increasingly skip scripted radio commercials during morning commutes.' },
      { id: 'C', text: 'On-demand audio podcasts have captured massive attention among urban commuters.' },
      { id: 'D', text: 'Consequently, many brands now sponsor host-read podcast segments that feel conversational.' },
      { id: 'E', text: 'This trend is now widely acknowledged across modern advertising agencies.' }
    ],
    correctOrder: ['C', 'E', 'A', 'B', 'D'],
    pairExplanations: [
      'C menjadi kalimat topik umum (popularitas podcast di kalangan komuter).',
      'C -> E: "This trend" di E merujuk pada pernyataan pembuka di C.',
      'E -> A: A melengkapi bukti lewat laporan media nasional ("Indeed, shifting listener habits...").',
      'A -> B: "The report" di B merujuk langsung pada "a national media report" di A.',
      'B -> D: "Consequently" di D menunjukkan respons brand terhadap kebiasaan di B.'
    ]
  },
  {
    id: 'ro-03',
    taskCode: 'RO',
    title: 'Origin of Paper Currency in China',
    difficulty: 'menengah',
    topic: 'History',
    sentences: [
      { id: 'A', text: 'Carrying thousands of heavy bronze coins across long trade routes soon became impractical for wealthy merchants.' },
      { id: 'B', text: 'During the Tang Dynasty, regional traders initially solved this burden by depositing metal coins with trusted agents in exchange for written receipts.' },
      { id: 'C', text: 'Before paper banknotes existed, everyday commerce in ancient China depended largely on strings of metal coins.' },
      { id: 'D', text: 'By the Song Dynasty, the central government formalized these private receipts into the world’s first state-issued paper money.' }
    ],
    correctOrder: ['C', 'A', 'B', 'D'],
    pairExplanations: [
      'C membuka konteks sebelum uang kertas ada (memakai koin logam).',
      'C -> A: Masalah koin logam di C dijelaskan di A (berat dan tidak praktis).',
      'A -> B: "this burden" di B merujuk pada beban membawa koin berat di A, lalu masuk kronologi Dinasti Tang.',
      'B -> D: Kronologi berlanjut ke Dinasti Song dan "these private receipts" merujuk ke "written receipts" di B.'
    ]
  },
  {
    id: 'ro-04',
    taskCode: 'RO',
    title: 'Why Electric Vehicles Need Quiet Alerts',
    difficulty: 'dasar',
    topic: 'Technology',
    sentences: [
      { id: 'A', text: 'While quieter streets benefit city residents, this near-silent operation creates an unexpected hazard for pedestrians.' },
      { id: 'B', text: 'To prevent collisions, several countries now require electric cars to emit an artificial hum whenever travelling below twenty kilometres per hour.' },
      { id: 'C', text: 'Unlike petrol engines that produce constant mechanical noise, electric motors run almost silently at low speeds.' },
      { id: 'D', text: 'Without engine sound cues, visually impaired walkers or distracted cyclists may step into a road unaware of an approaching vehicle.' }
    ],
    correctOrder: ['C', 'A', 'D', 'B'],
    pairExplanations: [
      'C memperkenalkan topik perbedaan suara mesin bensin dan motor listrik.',
      'C -> A: "this near-silent operation" di A merujuk langsung pada akhir kalimat C.',
      'A -> D: D menjelaskan secara rinci apa "unexpected hazard" yang disebut di A.',
      'D -> B: B memberi solusi regulasi untuk mencegah bahaya di D.'
    ]
  },
  {
    id: 'ro-05',
    taskCode: 'RO',
    title: 'Discovery of Penicillin',
    difficulty: 'menengah',
    topic: 'Medicine',
    sentences: [
      { id: 'A', text: 'Upon inspecting the forgotten dishes, Fleming noticed a strange patch of blue mould surrounded by a clear ring where bacteria had died.' },
      { id: 'B', text: 'In 1928, Scottish bacteriologist Alexander Fleming returned from holiday to find several untidy petri dishes left in his laboratory.' },
      { id: 'C', text: 'Years later, researchers in Oxford purified this mould compound into penicillin, saving millions of lives from bacterial infections.' },
      { id: 'D', text: 'Instead of discarding the contaminated plate, he isolated the fungus to investigate what substance was stopping bacterial growth.' }
    ],
    correctOrder: ['B', 'A', 'D', 'C'],
    pairExplanations: [
      'B memperkenalkan tahun, nama lengkap Alexander Fleming, dan situasi awal ("petri dishes").',
      'B -> A: "the forgotten dishes" dan nama singkat "Fleming" di A merujuk ke B.',
      'A -> D: "the contaminated plate" dan "the fungus" di D merujuk ke "blue mould" di A.',
      'D -> C: "this mould compound" di C merujuk pada jamur yang diisolasi di D hingga menjadi penisilin.'
    ]
  },
  {
    id: 'ro-06',
    taskCode: 'RO',
    title: 'Mangrove Forests Against Storm Surges',
    difficulty: 'lanjut',
    topic: 'Ecology',
    sentences: [
      { id: 'A', text: 'Unfortunately, rapid coastal clearing for shrimp ponds and resorts removed vast strips of these protective trees during the late twentieth century.' },
      { id: 'B', text: 'Their dense networks of underwater roots break incoming wave energy and trap sediment before floodwaters reach nearby villages.' },
      { id: 'C', text: 'Recognizing this mistake, many coastal communities are now replanting mangrove belts as an affordable natural seawall.' },
      { id: 'D', text: 'Tropical mangrove forests serve as one of nature’s strongest defences against severe coastal storms and rising tides.' }
    ],
    correctOrder: ['D', 'B', 'A', 'C'],
    pairExplanations: [
      'D membuka paragraf dengan definisi fungsi hutan bakau (mangrove).',
      'D -> B: "Their dense networks" di B merujuk ke subjek jamak "mangrove forests" di D.',
      'B -> A: "these protective trees" di A merujuk pada bakau di D-B sebelum masuk ke masalah penebangan.',
      'A -> C: "Recognizing this mistake" di C merujuk pada kesalahan pembabatan bakau di A.'
    ]
  },

  // ================= FILL IN THE BLANKS DRAG AND DROP (6) =================
  {
    id: 'fibdnd-01',
    taskCode: 'FIB-DND',
    title: 'Opportunity Cost in Daily Time Management',
    difficulty: 'dasar',
    topic: 'Economics',
    template:
      'Time management operates much like managing a strict household budget. Whenever students spend an extra hour watching clips online, they give up other {{0}} such as resting, exercising, or revising vocabulary. Economists refer to this hidden trade-off as {{1}} cost, because every single choice carries an unseen {{2}} even when zero cash changes hands. Recognizing these trade-offs helps learners focus on high-impact {{3}} every evening.',
    answers: ['activities', 'opportunity', 'price', 'habits'],
    wordBank: ['activities', 'opportunity', 'price', 'habits', 'salaries', 'receipts', 'delays'],
    explanationId:
      '(0) activities (noun jamak setelah "other" diikuti contoh), (1) opportunity ("opportunity cost"), (2) price (kata benda tunggal setelah "an unseen"), (3) habits (kebiasaan belajar berdampak tinggi).'
  },
  {
    id: 'fibdnd-02',
    taskCode: 'FIB-DND',
    title: 'Architectural Shift Toward Daylight',
    difficulty: 'menengah',
    topic: 'Architecture',
    template:
      'Early twentieth-century factories relied heavily on harsh electric bulbs inside windowless brick halls. Gradually, architects initiated a major {{0}} in industrial design by replacing solid walls with tall glass panels and roof skylights. Bringing natural {{1}} indoors improved worker alertness and cut daytime lighting bills. Today, sustainable offices adopt even more {{2}} building codes that use automated blinds to balance warmth and {{3}}.',
    answers: ['shift', 'daylight', 'ambitious', 'comfort'],
    wordBank: ['shift', 'daylight', 'ambitious', 'comfort', 'shadows', 'furniture', 'noise'],
    explanationId:
      '(0) shift (kata benda setelah "a major"), (1) daylight (cahaya alami), (2) ambitious (kata sifat sebelum "building codes"), (3) comfort (sejajar dengan "warmth").'
  },
  {
    id: 'fibdnd-03',
    taskCode: 'FIB-DND',
    title: 'Why Bees Dance',
    difficulty: 'dasar',
    topic: 'Biology',
    template:
      'Honeybees communicate the location of rich flower patches to hive mates through a precise series of movements known as the waggle dance. By adjusting the angle of her body relative to the sun, a returning forager {{0}} the exact flight direction, while the {{1}} of the dance reveals how far away the nectar lies. Other bees {{2}} the vibration closely inside the dark hive before flying straight to the {{3}} source.',
    answers: ['signals', 'duration', 'follow', 'food'],
    wordBank: ['signals', 'duration', 'follow', 'food', 'hides', 'colour', 'ignores'],
    explanationId:
      '(0) signals (kata kerja tunggal setelah "a returning forager"), (1) duration (lama tarian menunjukkan jarak), (2) follow (lebah lain mengikuti getaran), (3) food ("food source").'
  },
  {
    id: 'fibdnd-04',
    taskCode: 'FIB-DND',
    title: 'Public Trust and Clear Journalism',
    difficulty: 'menengah',
    topic: 'Media',
    template:
      'In an era where headlines spread across social feeds within seconds, readers rely more than ever on reporters who {{0}} facts carefully before publishing. Transparent journalism clearly distinguishes verified {{1}} from unconfirmed rumours and corrects mistakes promptly when new details emerge. Over time, this disciplined {{2}} builds lasting {{3}} between newsrooms and the public.',
    answers: ['verify', 'evidence', 'approach', 'trust'],
    wordBank: ['verify', 'evidence', 'approach', 'trust', 'guess', 'decoration', 'rumour'],
    explanationId:
      '(0) verify facts (collocation), (1) verified evidence vs rumours, (2) disciplined approach, (3) lasting trust.'
  },
  {
    id: 'fibdnd-05',
    taskCode: 'FIB-DND',
    title: 'Soil Health in Crop Rotation',
    difficulty: 'menengah',
    topic: 'Agriculture',
    template:
      'Growing the exact same crop in a field season after season gradually {{0}} essential soil nutrients and encourages specialized pests to multiply. To break this cycle naturally, farmers practise crop rotation by {{1}} different plant families each year. Legumes such as beans enrich the ground with nitrogen, which {{2}} the following harvest and cuts down the {{3}} for synthetic fertilizers.',
    answers: ['depletes', 'planting', 'supports', 'need'],
    wordBank: ['depletes', 'planting', 'supports', 'need', 'creates', 'forgetting', 'supply'],
    explanationId:
      '(0) depletes nutrients (menguras nutrisi), (1) by + V-ing ("planting"), (2) supports harvest, (3) "cuts down the need for..." (mengurangi kebutuhan).'
  },
  {
    id: 'fibdnd-06',
    taskCode: 'FIB-DND',
    title: 'Ergonomic Habits for Desk Workers',
    difficulty: 'dasar',
    topic: 'Health',
    template:
      'Spending eight hours hunched over a laptop screen often causes stiffness across the neck and lower back. Raising the monitor to eye level keeps the spine in a {{0}} alignment, while placing a chair at the right height ensures feet rest flat on the floor. Taking brief two-minute {{1}} every hour to stretch shoulders helps maintain blood {{2}} and prevents fatigue from {{3}} throughout the afternoon.',
    answers: ['neutral', 'breaks', 'circulation', 'building'],
    wordBank: ['neutral', 'breaks', 'circulation', 'building', 'crooked', 'delays', 'stopping'],
    explanationId:
      '(0) neutral alignment (posisi tulang netral), (1) brief breaks (jeda singkat), (2) blood circulation, (3) "prevents fatigue from building" (mencegah kelelahan menumpuk).'
  },

  // ================= MULTIPLE CHOICE SINGLE ANSWER READING (6) =================
  {
    id: 'mcsar-01',
    taskCode: 'MCSA-R',
    title: 'Remote Banking Apps in Rural Towns',
    difficulty: 'menengah',
    topic: 'Economics',
    passage:
      'A regional household survey recently examined how mobile banking apps affect small business owners in rural agricultural districts. Results indicated that merchants using digital wallets generally maintained broader supplier networks and kept steadier cash reserves than traders relying solely on paper ledgers. However, economists caution that mobile software itself may not be the direct cause of higher stability. Owners who already have reliable smartphone coverage and formal bookkeeping habits may simply be better positioned to adopt digital tools and manage wider supply partnerships.',
    question: 'What can be inferred from the passage about mobile banking adoption in rural districts?',
    options: [
      'Digital wallets are used exclusively by large urban supermarkets.',
      'The survey found a positive link without proving mobile apps caused business stability.',
      'Distributing free tablets would immediately double farm profits across every village.',
      'Paper ledgers remain illegal for agricultural suppliers.'
    ],
    correctIndex: 1,
    explanationId:
      'Kalimat "mobile software itself may not be the direct cause..." menegaskan adanya korelasi, tetapi belum terbukti sebagai penyebab langsung.'
  },
  {
    id: 'mcsar-02',
    taskCode: 'MCSA-R',
    title: 'Sleep Deprivation and Memory Consolidation',
    difficulty: 'dasar',
    topic: 'Cognitive Science',
    passage:
      'University students frequently pull late-night study sessions before major examinations, believing extra reading hours guarantee higher marks. Yet sleep researchers observe that memories formed during waking hours remain fragile until deep sleep stages stabilize them in neural circuits. Controlled trials show learners who sleep seven to eight hours recall complex concepts far more accurately than sleep-deprived peers who spent longer reviewing notes.',
    question: 'What is the main point the writer makes about exam preparation?',
    options: [
      'Pulling all-night study sessions is the best way to memorize difficult notes.',
      'Deep sleep strengthens fragile memories, helping rested learners outperform sleep-deprived peers.',
      'University examinations rarely test concepts learned earlier in the week.',
      'Reading notes for seven hours without resting replaces the need for deep sleep.'
    ],
    correctIndex: 1,
    explanationId:
      'Penulis menegaskan bahwa tidur nyenyak menstabilkan memori yang masih rapuh sehingga pelajar yang cukup tidur mengingat lebih akurat daripada yang begadang.'
  },
  {
    id: 'mcsar-03',
    taskCode: 'MCSA-R',
    title: 'Why Ancient Roman Concrete Lasts',
    difficulty: 'menengah',
    topic: 'Engineering',
    passage:
      'While modern reinforced concrete structures often begin cracking within decades when exposed to salty ocean waves, ancient Roman harbours built two millennia ago remain remarkably intact. Chemists recently analysed core samples from surviving piers and found that seawater reacting with volcanic ash inside Roman mortar triggered new mineral crystals to grow inside microscopic cracks, effectively sealing fractures before water could corrode the structure.',
    question: 'According to the passage, why have Roman marine structures survived for two thousand years?',
    options: [
      'Roman engineers avoided using any coastal building sites.',
      'Chemical reactions between seawater and volcanic mortar naturally sealed tiny cracks.',
      'Modern concrete contains more volcanic ash than Roman mortar.',
      'Roman builders coated every harbour pier in thick metal plates.'
    ],
    correctIndex: 1,
    explanationId:
      'Dijelaskan secara jelas bahwa reaksi air laut dan abu vulkanik menumbuhkan kristal mineral yang menutup retakan kecil.'
  },
  {
    id: 'mcsar-04',
    taskCode: 'MCSA-R',
    title: 'Urban Light Pollution and Migratory Birds',
    difficulty: 'dasar',
    topic: 'Ecology',
    passage:
      'Every spring and autumn, millions of songbirds migrate at night using star patterns and Earth’s magnetic field to stay on course. Unfortunately, brightly lit skyscraper windows and billboards along major coastlines confuse young birds, drawing them down into city canyons where they circle until exhausted or collide with glass walls. Encouragingly, simple municipal programs asking building managers to dim upper-floor lights during peak migration weeks have cut fatal collisions dramatically.',
    question: 'What does the writer imply about reducing bird collisions in cities?',
    options: [
      'Migratory birds no longer rely on starlight during autumn flights.',
      'Only demolishing tall skyscrapers can save migrating songbirds.',
      'Turning down unnecessary nighttime lights during migration peaks is an effective and practical fix.',
      'Collisions happen mostly during sunny afternoon hours.'
    ],
    correctIndex: 2,
    explanationId:
      'Kalimat terakhir menyatakan program sederhana meredupkan lampu lantai atas saat pekan migrasi berhasil menekan tabrakan secara drastis.'
  },
  {
    id: 'mcsar-05',
    taskCode: 'MCSA-R',
    title: 'Why Some Innovations Spread Slowly',
    difficulty: 'lanjut',
    topic: 'Innovation',
    passage:
      'History shows that technical superiority alone rarely guarantees rapid adoption of an invention. Even when a new medical instrument or agricultural tool clearly outperforms older methods in controlled trials, practitioners hesitate to switch if retraining staff disrupts daily routines or if existing spare parts become incompatible. Successful adoption therefore depends as much on fitting smoothly into familiar workflows as on raw engineering performance.',
    question: 'Why does the writer mention retraining staff and spare parts?',
    options: [
      'To prove that older tools always perform better in real clinics.',
      'To illustrate practical barriers that slow down the adoption of superior inventions.',
      'To criticize engineers who ignore laboratory testing.',
      'To argue that spare parts should never be standardized.'
    ],
    correctIndex: 1,
    explanationId:
      'Keduanya disebut sebagai contoh hambatan praktis di dunia nyata yang membuat inovasi unggul sekalipun lambat dipakai.'
  },
  {
    id: 'mcsar-06',
    taskCode: 'MCSA-R',
    title: 'Seed Banks and Crop Diversity',
    difficulty: 'menengah',
    topic: 'Agriculture',
    passage:
      'Modern commercial farming focuses heavily on a handful of high-yield crop varieties, leaving global food supplies vulnerable if an unfamiliar pest or extreme drought strikes. To safeguard agricultural resilience, international seed banks preserve millions of traditional seed samples in sub-zero vaults. Plant breeders routinely draw from these frozen collections to reintroduce forgotten drought-tolerant genes into contemporary harvests.',
    question: 'What is the primary purpose of international seed banks according to the passage?',
    options: [
      'To replace all commercial farming with frozen storage.',
      'To sell rare ornamental flowers to private collectors.',
      'To preserve genetic crop diversity so breeders can develop resilient future varieties.',
      'To eliminate every agricultural pest worldwide.'
    ],
    correctIndex: 2,
    explanationId:
      'Tujuan bank benih adalah menjaga keragaman genetik agar pemulia tanaman bisa mengambil sifat tahan kekeringan/hama untuk masa depan.'
  }
];
