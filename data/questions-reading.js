// 52 Reading questions: FIB-DD (12), MCMA-R (8), RO (10), FIB-DND (12), MCSA-R (10).

export const READING_QUESTIONS = [
  // ================= FILL IN THE BLANKS DROPDOWN (12) =================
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
  {
    id: 'fibdd-07',
    taskCode: 'FIB-DD',
    title: 'Community Tool Libraries in Cities',
    difficulty: 'dasar',
    topic: 'Urban Sustainability',
    template:
      'Most household power drills are used for less than fifteen minutes during their entire lifespan before sitting idle in garages. To curb unnecessary consumer manufacturing, dozens of cities now run tool libraries where residents {{0}} heavy saws, ladders, and pressure washers for a modest annual fee. Sharing infrequently needed equipment {{1}} households significant storage space and money, while volunteer mechanics inspect every returned tool so blades stay sharp and {{2}} for the next neighbour. These lending workshops also host weekend repair clinics that build {{3}} confidence among first-time renters.',
    blanks: [
      {
        options: ['borrow', 'manufacture', 'abandon', 'discard'],
        answer: 'borrow',
        explanationId: 'Di perpustakaan alat warga dapat meminjam ("borrow") perkakas.'
      },
      {
        options: ['saves', 'wastes', 'charges', 'loses'],
        answer: 'saves',
        explanationId: 'Collocation: "saves households money and space" (menghemat ruang dan biaya).'
      },
      {
        options: ['safe', 'broken', 'rusty', 'expensive'],
        answer: 'safe',
        explanationId: 'Pisau tetap tajam dan aman ("sharp and safe") bagi peminjam berikutnya.'
      },
      {
        options: ['practical', 'theoretical', 'invisible', 'temporary'],
        answer: 'practical',
        explanationId: 'Klinik perbaikan membangun kepercayaan diri praktis ("practical confidence").'
      }
    ]
  },
  {
    id: 'fibdd-08',
    taskCode: 'FIB-DD',
    title: 'Seaweed Farming Along Temperate Coasts',
    difficulty: 'menengah',
    topic: 'Aquaculture',
    template:
      'Unlike terrestrial wheat or corn fields, ocean kelp forests require zero freshwater irrigation, synthetic fertilizer, or arable land to grow rapidly. Commercial coastal farms suspend long seeded ropes just beneath sunlit waves, where cold currents continuously supply natural minerals. As kelp blades expand, they {{0}} excess dissolved nitrogen runoff from nearby rivers, {{1}} the risk of harmful algal blooms along beaches. Harvested seaweed is subsequently processed into nutritious soup stocks, natural soil conditioners, and biodegradable food {{2}}, offering fishing towns a steady off-season {{3}}.',
    blanks: [
      {
        options: ['absorb', 'release', 'ignore', 'evaporate'],
        answer: 'absorb',
        explanationId: 'Rumput laut menyerap ("absorb") kelebihan nitrogen dari aliran sungai.'
      },
      {
        options: ['reducing', 'doubling', 'inviting', 'triggering'],
        answer: 'reducing',
        explanationId: 'Dengan menyerap polutan, risiko ledakan alga berbahaya berkurang ("reducing").'
      },
      {
        options: ['wrappers', 'vehicles', 'turbines', 'cables'],
        answer: 'wrappers',
        explanationId: 'Konteks menyebutkan pembungkus makanan ramah lingkungan ("biodegradable food wrappers").'
      },
      {
        options: ['income', 'penalty', 'deficit', 'shortage'],
        answer: 'income',
        explanationId: 'Memberi kota nelayan sumber pendapatan ("steady off-season income").'
      }
    ]
  },
  {
    id: 'fibdd-09',
    taskCode: 'FIB-DD',
    title: 'Adaptive Reuse of Old Railway Viaducts',
    difficulty: 'menengah',
    topic: 'Architecture',
    template:
      'Following industrial shifts in mid-twentieth-century logistics, elevated stone viaducts that once carried coal freight trains across dense neighbourhoods frequently fell into disrepair. Rather than spending millions demolishing sturdy masonry arches, several municipal councils {{0}} these forgotten corridors into elevated pedestrian parks. Removing rusted steel tracks made {{1}} for wildflower beds, timber benches, and continuous cycling paths suspended safely above noisy intersections. Urban economists note that these linear parks consistently {{2}} surrounding foot traffic and encourage independent bookshops and bakeries to open beneath the {{3}} arches.',
    blanks: [
      {
        options: ['converted', 'demolished', 'flooded', 'divided'],
        answer: 'converted',
        explanationId: 'Pola: "converted [A] into [B]" (mengubah koridor rel tua menjadi taman jalan kaki).'
      },
      {
        options: ['room', 'traffic', 'noise', 'delays'],
        answer: 'room',
        explanationId: 'Idiom baku: "made room for" (memberi ruang bagi tanaman bunga liar & jalur sepeda).'
      },
      {
        options: ['stimulate', 'discourage', 'prevent', 'postpone'],
        answer: 'stimulate',
        explanationId: 'Taman linier mendorong/meningkatkan ("stimulate") arus pejalan kaki.'
      },
      {
        options: ['restored', 'collapsed', 'buried', 'abandoned'],
        answer: 'restored',
        explanationId: 'Toko buku dan roti buka di bawah lengkungan batu yang telah dipugar ("restored arches").'
      }
    ]
  },
  {
    id: 'fibdd-10',
    taskCode: 'FIB-DD',
    title: 'Memory Effects of Handwritten To-Do Lists',
    difficulty: 'menengah',
    topic: 'Cognitive Psychology',
    template:
      'Unfinished deadlines keep circling inside working memory until the brain receives a clear signal that the obligation will not be forgotten. Behavioral psychologists studying evening sleep delays asked one group of volunteers to spend five minutes writing out next-day tasks on paper before switching off bedroom lights, while another group typed summaries of completed errands. Participants who composed specific future plans fell asleep measurably faster than those {{0}} past chores. Putting clear action steps onto paper {{1}} intrusive bedtime worry by assuring the mind that pending responsibilities are safely {{2}}. The clearer and more specific the written list was, the more rapidly volunteers drifted {{3}} rest.',
    blanks: [
      {
        options: ['reviewing', 'forgetting', 'inventing', 'ignoring'],
        answer: 'reviewing',
        explanationId: 'Kontras antara menulis rencana masa depan vs meninjau ulang ("reviewing") tugas yang sudah selesai.'
      },
      {
        options: ['relieves', 'triggers', 'multiplies', 'prolongs'],
        answer: 'relieves',
        explanationId: 'Menuliskan langkah aksi meredakan ("relieves") kecemasan menjelang tidur.'
      },
      {
        options: ['captured', 'deleted', 'delayed', 'questioned'],
        answer: 'captured',
        explanationId: 'Tanggung jawab sudah tercatat/tertangkap aman ("safely captured") di kertas.'
      },
      {
        options: ['into', 'from', 'against', 'without'],
        answer: 'into',
        explanationId: 'Phrasal verb baku: "drifted into rest/sleep" (terlelap menuju istirahat).'
      }
    ]
  },
  {
    id: 'fibdd-11',
    taskCode: 'FIB-DD',
    title: 'Cold-Chain Vaccines in Tropical Clinics',
    difficulty: 'lanjut',
    topic: 'Public Health',
    template:
      'Delivering sensitive immunizations to remote island health posts remains one of logistics engineering’s hardest tests. Most liquid vaccines lose potency within hours if exposed above eight degrees Celsius or accidentally frozen solid inside poorly calibrated iceboxes. To {{0}} spoilage along bumpy rural highways, medical supply agencies deploy solar direct-drive refrigerators equipped with phase-change thermal banks that hold steady interior temperatures even during week-long monsoon cloud cover. Real-time digital loggers continuously {{1}} nurse supervisors via mobile alerts whenever door seals loosen, ensuring health workers administer {{2}} doses rather than unknowingly injecting degraded {{3}}.',
    blanks: [
      {
        options: ['minimize', 'accelerate', 'tolerate', 'expand'],
        answer: 'minimize',
        explanationId: 'Tujuan kulkas surya presisi adalah meminimalkan ("minimize") kerusakan vaksin.'
      },
      {
        options: ['notify', 'confuse', 'penalize', 'isolate'],
        answer: 'notify',
        explanationId: 'Logger suhu memberi tahu ("notify") pengawas perawat lewat peringatan ponsel.'
      },
      {
        options: ['potent', 'expired', 'frozen', 'diluted'],
        answer: 'potent',
        explanationId: 'Berlawanan dengan "degraded": perawat menyuntikkan dosis yang masih efektif ("potent doses").'
      },
      {
        options: ['vials', 'vehicles', 'policies', 'buildings'],
        answer: 'vials',
        explanationId: 'Vaksin cair dikemas di dalam botol kecil ("vials").'
      }
    ]
  },
  {
    id: 'fibdd-12',
    taskCode: 'FIB-DD',
    title: 'Citizen Weather Stations and Urban Microclimates',
    difficulty: 'lanjut',
    topic: 'Climatology',
    template:
      'Official airport weather stations often sit kilometres outside dense downtown districts, leaving local officials blind to sharp temperature differences across city blocks. High-density networks of affordable backyard digital sensors operated by amateur hobbyists now {{0}} atmospheric scientists to map heat islands at street resolution. Raw readings, {{1}}, must pass rigorous quality filtering because sensors mounted beside warm kitchen exhausts or unshaded concrete walls regularly overestimate air temperature. Once statisticians {{2}} distorted outliers against nearby reference gauges, crowdsourced observations meaningfully {{3}} local flood warnings and afternoon heat advisories.',
    blanks: [
      {
        options: ['empower', 'forbid', 'prevent', 'distract'],
        answer: 'empower',
        explanationId: 'Pola kalimat: "empower [scientists] to map..." (memungkinkan/memberdayakan ilmuwan).'
      },
      {
        options: ['however', 'therefore', 'likewise', 'meanwhile'],
        answer: 'however',
        explanationId: 'Menunjukkan kontras sebelum syarat penyaringan data mentah ("Raw readings, however, must pass...").'
      },
      {
        options: ['calibrate', 'abandon', 'conceal', 'invent'],
        answer: 'calibrate',
        explanationId: 'Ahli statistik mengkalibrasi/menyesuaikan ("calibrate") data menyimpang terhadap alat acuan resmi.'
      },
      {
        options: ['sharpen', 'weaken', 'replace', 'delay'],
        answer: 'sharpen',
        explanationId: 'Data warga yang sudah tersaring mempertajam ("sharpen") ketepatan peringatan banjir & panas.'
      }
    ]
  },

  // ================= MULTIPLE CHOICE MULTIPLE ANSWERS READING (8) =================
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
  {
    id: 'mcmar-06',
    taskCode: 'MCMA-R',
    title: 'Precision Irrigation with Soil Moisture Sensors',
    difficulty: 'dasar',
    topic: 'Agriculture',
    passage:
      'Traditional orchard farmers frequently switch on overhead sprinklers on a fixed calendar schedule regardless of recent rainfall or deep soil humidity. That habit wastes enormous pumping electricity while washing nitrogen fertilizers below crop roots into groundwater.\n\nBy burying wireless capacitance probes thirty centimetres beside tree trunks, growers monitor real-time root moisture directly on smartphones. Drip lines then deliver water slowly only when root zones approach mild dryness, cutting water bills by nearly a third while producing firmer, less waterlogged fruit.',
    question: 'Which statements about sensor-guided drip irrigation are supported by the text?',
    options: [
      'Calendar-based sprinklers can accidentally leach nutrients below plant roots.',
      'Wireless sensors are installed thirty centimetres below the soil near roots.',
      'Smart irrigation forces farmers to replace smartphone apps with paper calendars.',
      'Tailored drip watering significantly lowers water bills.',
      'Applying moisture only when needed helps yield firmer fruit.'
    ],
    correctIndices: [0, 1, 3, 4],
    explanationId:
      'Opsi 2 salah (petani justru memantau via smartphone, bukan kembali ke kalender kertas). Opsi 0, 1, 3, dan 4 disebut langsung.'
  },
  {
    id: 'mcmar-07',
    taskCode: 'MCMA-R',
    title: 'Public Libraries Beyond Book Lending',
    difficulty: 'menengah',
    topic: 'Social Infrastructure',
    passage:
      'While e-books and search engines led some commentators to predict the decline of neighbourhood libraries, urban sociologists document a striking shift in how residents use public reading halls. Modern branches operate as rare non-commercial civic living rooms where visitors do not need to buy a coffee simply to sit indoors, recharge a phone, or stay warm.\n\nBeyond print borrowing, regional libraries now run resume-writing clinics, free English conversation tables for new migrants, and quiet after-school study desks for teenagers lacking quiet rooms at home.',
    question: 'According to the passage, what functions do modern public libraries fulfil?',
    options: [
      'They provide warm indoor spaces without requiring visitors to spend money.',
      'They offer conversation tables and job-resume workshops for residents.',
      'They have completely stopped lending physical printed books.',
      'They give students from crowded households a quiet place to study.',
      'They charge an entry fee to anyone wanting to charge a phone.'
    ],
    correctIndices: [0, 1, 3],
    explanationId:
      'Teks menegaskan perpustakaan gratis dikunjungi tanpa beli kopi, menyediakan kelas CV/percakapan Inggris, dan meja belajar tenang. Opsi 2 & 4 bertolak belakang.'
  },
  {
    id: 'mcmar-08',
    taskCode: 'MCMA-R',
    title: 'Heat-Tolerant Street Trees in Warming Cities',
    difficulty: 'lanjut',
    topic: 'Urban Forestry',
    passage:
      'Selecting city street trees purely for rapid spring shade can backfire twenty years later if planners plant a single ornamental species across every avenue. When an unfamiliar beetle pest or prolonged summer drought arrives, monoculture boulevards risk losing their entire canopy simultaneously.\n\nArborists therefore recommend aiming for the "ten-twenty-thirty" diversity guideline: no single species should exceed ten percent of municipal trees, no single genus twenty percent, and no single family thirty percent. Mixing drought-hardy native oaks with deep-rooted elms ensures streets retain continuous shade even if one pest targets a particular tree variety.',
    question: 'What conclusions can be drawn from the passage about urban tree planning?',
    options: [
      'Planting identical tree species along every road increases vulnerability to pests.',
      'A single beetle outbreak can threaten an entire avenue if species lack variety.',
      'The diversity rule caps any individual species at ten percent of city trees.',
      'Drought-hardy species are banned under the ten-twenty-thirty guideline.',
      'Blending native and deep-rooted tree families protects street shade continuity.'
    ],
    correctIndices: [0, 1, 2, 4],
    explanationId:
      'Opsi 3 keliru karena teks justru menganjurkan menanam spesies tahan kekeringan. Opsi 0, 1, 2, dan 4 sesuai teks.'
  },

  // ================= REORDER PARAGRAPH (10) =================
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
  {
    id: 'ro-07',
    taskCode: 'RO',
    title: 'How Coffee Beans Travel from Roast to Brew',
    difficulty: 'dasar',
    topic: 'Food Science',
    sentences: [
      { id: 'A', text: 'Once roasted, whole beans release trapped carbon dioxide gases over several days, allowing rich chocolate and caramel flavours to settle.' },
      { id: 'B', text: 'Green coffee beans carry a grassy aroma and virtually none of the familiar richness found in a morning cup.' },
      { id: 'C', text: 'Finally, grinding those rested beans moments before pouring hot water unlocks aromatic oils before air exposure can turn them stale.' },
      { id: 'D', text: 'Heat inside a rotating drum transforms those raw green seeds by triggering chemical reactions that turn sugars brown.' }
    ],
    correctOrder: ['B', 'D', 'A', 'C'],
    pairExplanations: [
      'B membuka paragraf dengan kondisi biji kopi hijau mentah.',
      'B -> D: "those raw green seeds" di D merujuk langsung ke "Green coffee beans" di B.',
      'D -> A: Setelah dipanggang di D, "Once roasted" di A menjelaskan tahap istirahat pelepasan gas.',
      'A -> C: "those rested beans" di C merujuk pada biji yang sudah didiamkan di A.'
    ]
  },
  {
    id: 'ro-08',
    taskCode: 'RO',
    title: 'Transitioning Offices to Paperless Invoicing',
    difficulty: 'menengah',
    topic: 'Business',
    sentences: [
      { id: 'A', text: 'Within six months of launch, accounting teams reported fewer billing disputes and cut postage expenses by more than half.' },
      { id: 'B', text: 'For years, regional suppliers mailed thick paper invoices that frequently sat lost inside mailrooms for weeks.' },
      { id: 'C', text: 'To resolve those costly payment delays, the finance director introduced a secure online portal for direct PDF uploads.' },
      { id: 'D', text: 'Each invoice uploaded onto the system was automatically checked against purchase orders before queuing for weekly transfer.' }
    ],
    correctOrder: ['B', 'C', 'D', 'A'],
    pairExplanations: [
      'B memaparkan masalah faktur kertas di masa lalu.',
      'B -> C: "those costly payment delays" merujuk ke masalah faktur kertas yang tertunda di B.',
      'C -> D: "uploaded onto the system" di D merujuk langsung ke "online portal" yang diperkenalkan di C.',
      'D -> A: Dampak hasil positif setelah portal beroperasi ("Within six months of launch").'
    ]
  },
  {
    id: 'ro-09',
    taskCode: 'RO',
    title: 'Why Honeybees Perform the Waggle Dance',
    difficulty: 'menengah',
    topic: 'Biology',
    sentences: [
      { id: 'A', text: 'Other worker bees crowd closely behind the dancer, feeling air vibrations and smelling faint flower nectar clinging to her body.' },
      { id: 'B', text: 'By tilting the central straight run relative to vertical gravity, she signals the exact angle toward the sun where blossoms lie.' },
      { id: 'C', text: 'When a scout honeybee discovers a rich patch of wildflowers, she returns to the dark hive to share directions with her sisters.' },
      { id: 'D', text: 'Armed with both direction and distance clues, dozens of recruits fly straight to the nectar source within minutes.' }
    ],
    correctOrder: ['C', 'B', 'A', 'D'],
    pairExplanations: [
      'C memperkenalkan lebah pencari ("a scout honeybee") yang kembali ke sarang.',
      'C -> B: Kata ganti "she" di B menjelaskan bagaimana lebah pencari memberi sudut arah lewat tarian.',
      'B -> A: "behind the dancer" di A merujuk pada aktivitas tarian yang dijelaskan di B.',
      'A -> D: "Armed with both direction and distance clues" merangkum B-A sehingga lebah lain terbang ke bunga.'
    ]
  },
  {
    id: 'ro-10',
    taskCode: 'RO',
    title: 'Standardizing Metric Units Across Aviation',
    difficulty: 'lanjut',
    topic: 'Aviation History',
    sentences: [
      { id: 'A', text: 'Such confusion reached public headlines in 1983 when a passenger jet ran completely out of fuel mid-flight due to a kilogram-versus-pound calculation error.' },
      { id: 'B', text: 'Even today, international aviation still retains a careful hybrid convention where altitude stays in feet while cargo and fuel weights use strict digital cross-checks.' },
      { id: 'C', text: 'During the early decades of commercial aviation, ground crews across neighbouring countries calculated aircraft fuel weights in conflicting measurement scales.' },
      { id: 'D', text: 'Following emergency investigations into that near-disaster, airlines tightened refuelling checklists and introduced mandatory electronic unit conversion tools.' }
    ],
    correctOrder: ['C', 'A', 'D', 'B'],
    pairExplanations: [
      'C membuka konteks sejarah perbedaan satuan berat bahan bakar pesawat.',
      'C -> A: "Such confusion" di A merujuk langsung pada "conflicting measurement scales" di C.',
      'A -> D: "that near-disaster" di D merujuk pada insiden kehabisan bahan bakar tahun 1983 di A.',
      'D -> B: "Even today" di B menutup kronologi dari masa lalu menuju praktik standar modern.'
    ]
  },

  // ================= FILL IN THE BLANKS DRAG AND DROP (12) =================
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
  {
    id: 'fibdnd-07',
    taskCode: 'FIB-DND',
    title: 'Freshwater Mussel Restoration in Rivers',
    difficulty: 'dasar',
    topic: 'Ecology',
    template:
      'Unlike noisy coastal waves, slow-moving inland rivers depend on quiet bottom-dwelling freshwater mussels to keep silt levels balanced. Each adult mussel filters litres of water daily, trapping microscopic particles so aquatic plants receive enough sunlight to {{0}}. Because clean gravel beds also harbour insects, fish populations soon {{1}} after healthy mussel colonies return. Conservation teams carefully tag transplanted shells to {{2}} survival rates over five consecutive springs without {{3}} the riverbed.',
    answers: ['grow', 'rebound', 'monitor', 'disturbing'],
    wordBank: ['grow', 'rebound', 'monitor', 'disturbing', 'collapse', 'hiding', 'freezing'],
    explanationId:
      '(0) receive sunlight to grow, (1) fish populations rebound (pulih kembali), (2) monitor survival rates, (3) without disturbing (tanpa mengganggu dasar sungai).'
  },
  {
    id: 'fibdnd-08',
    taskCode: 'FIB-DND',
    title: 'Seasonal Fruit Picking Logistics',
    difficulty: 'dasar',
    topic: 'Workplace & WHV',
    template:
      'Orchard managers across regional Australia must recruit hundreds of seasonal pickers within tight two-week harvest windows. Ripe stone fruit spoils rapidly on branches once hot summer winds arrive, leaving growers little {{0}} for scheduling delays. Reliable transport buses and shaded water stations along orchard rows help crews maintain steady {{1}} throughout early shifts. Accurate sorting directly in the paddock also {{2}} bruising so packed cartons reach city markets in {{3}} condition.',
    answers: ['margin', 'pace', 'reduces', 'prime'],
    wordBank: ['margin', 'pace', 'reduces', 'prime', 'surplus', 'spoilage', 'broken'],
    explanationId:
      '(0) little margin for delays (sedikit ruang keterlambatan), (1) steady pace (ritme kerja stabil), (2) reduces bruising (mengurangi memar buah), (3) prime condition (kondisi prima).'
  },
  {
    id: 'fibdnd-09',
    taskCode: 'FIB-DND',
    title: 'Clear Signage Inside Public Hospitals',
    difficulty: 'menengah',
    topic: 'Design',
    template:
      'First-time visitors entering large metropolitan hospitals often feel anxious while searching for diagnostic clinics along winding corridors. Wayfinding designers discover that colour-coded floor lines and concise plain-English icons outperform dense medical {{0}} mounted overhead. When radiology and pathology rooms use unmistakable symbols alongside clear arrows, stressed patients reach appointments {{1}} without repeatedly stopping busy nurses. Thoughtful hospital layout therefore lowers missed booking rates while preserving clinical {{2}} for urgent {{3}}.',
    answers: ['terms', 'independently', 'focus', 'care'],
    wordBank: ['terms', 'independently', 'focus', 'care', 'bills', 'noisily', 'accidents'],
    explanationId:
      '(0) dense medical terms (istilah medis rumit), (1) reach appointments independently, (2) clinical focus, (3) urgent care (penanganan darurat).'
  },
  {
    id: 'fibdnd-10',
    taskCode: 'FIB-DND',
    title: 'Geothermal Heating Beneath University Campuses',
    difficulty: 'menengah',
    topic: 'Clean Energy',
    template:
      'Two metres below winter frost, underground soil maintains a remarkably steady temperature throughout the entire year. Universities replacing aging gas boilers increasingly drill vertical loops that {{0}} circulating water into cooler earth during summer and draw stored warmth upward in January. Although upfront borehole drilling requires significant {{1}}, closed-loop ground-source systems operate quietly for decades with minimal {{2}}, trimming campus heating fuel bills by nearly two-thirds once {{3}} is complete.',
    answers: ['pump', 'capital', 'maintenance', 'installation'],
    wordBank: ['pump', 'capital', 'maintenance', 'installation', 'freeze', 'debt', 'demolition'],
    explanationId:
      '(0) pump circulating water, (1) significant capital (modal awal besar), (2) minimal maintenance, (3) once installation is complete.'
  },
  {
    id: 'fibdnd-11',
    taskCode: 'FIB-DND',
    title: 'Cognitive Offloading onto Digital Calendars',
    difficulty: 'lanjut',
    topic: 'Cognitive Science',
    template:
      'Modern smartphone reminders allow professionals to offload birthdays, bills, and flight times effortlessly into searchable cloud calendars. Neuroscientists point out that freeing biological working memory from routine dates leaves more mental {{0}} for creative synthesis and complex problem solving. Still, over-reliance on automated turn-by-turn navigation can gradually {{1}} spatial awareness if commuters never construct mental maps of local streets. Finding the right balance means delegating trivial schedules while actively {{2}} core analytical and spatial {{3}}.',
    answers: ['capacity', 'dull', 'exercising', 'skills'],
    wordBank: ['capacity', 'dull', 'exercising', 'skills', 'damage', 'erasing', 'habits'],
    explanationId:
      '(0) mental capacity (kapasitas berpikir), (1) dull spatial awareness (menumpulkan kesadaran ruang), (2) actively exercising, (3) spatial skills.'
  },
  {
    id: 'fibdnd-12',
    taskCode: 'FIB-DND',
    title: 'Salt-Tolerant Crops in Coastal Deltas',
    difficulty: 'lanjut',
    topic: 'Agronomy',
    template:
      'As rising ocean tides push brackish seawater farther upstream into low-lying river deltas, conventional rice paddies struggle with stunted root growth. Agronomists screening heirloom wetland varieties identified natural wild genes that {{0}} excess sodium inside older outer leaves rather than young grain shoots. Cross-breeding these hardy traits into modern cultivars lets coastal farmers harvest viable yields even when monsoon storms temporarily {{1}} fields with salty water. Combined with raised mud embankments, salt-tolerant seeds {{2}} rural families to sustain livelihoods without abandoning ancestral {{3}}.',
    answers: ['sequester', 'flood', 'enable', 'farmland'],
    wordBank: ['sequester', 'flood', 'enable', 'farmland', 'dissolve', 'evaporate', 'factories'],
    explanationId:
      '(0) sequester excess sodium (mengisolasi garam berlebih), (1) flood fields, (2) enable families to sustain, (3) ancestral farmland.'
  },

  // ================= MULTIPLE CHOICE SINGLE ANSWER READING (10) =================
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
  },
  {
    id: 'mcsar-07',
    taskCode: 'MCSA-R',
    title: 'Night-Shift Lighting and Circadian Health',
    difficulty: 'dasar',
    topic: 'Occupational Health',
    passage:
      'Hospital nurses and logistics warehouse staff working overnight shifts frequently struggle with chronic daytime insomnia. Installing bright blue-enriched ceiling lamps in overnight break rooms helps workers stay alert at three a.m., yet health researchers emphasize employees should wear amber-tinted glasses on the morning commute home. Blocking blue morning sunlight protects melatonin release so tired workers fall asleep smoothly once inside dark bedrooms.',
    question: 'Why do researchers recommend amber-tinted glasses for night-shift workers heading home?',
    options: [
      'To improve visibility when walking through dark hospital hallways.',
      'To block morning blue light so melatonin can trigger daytime sleep.',
      'To replace the need for dark curtains in bedrooms.',
      'To increase alertness inside overnight break rooms.'
    ],
    correctIndex: 1,
    explanationId:
      'Kalimat penutup menjelaskan bahwa kacamata amber memblokir cahaya biru pagi agar pelepasan melatonin terjaga untuk tidur siang hari.'
  },
  {
    id: 'mcsar-08',
    taskCode: 'MCSA-R',
    title: 'Why Electric Buses Cut Urban Maintenance Costs',
    difficulty: 'menengah',
    topic: 'Transit Engineering',
    passage:
      'Although municipal transit authorities still pay higher purchase prices for battery-electric buses than conventional diesel coaches, ten-year fleet budgets reveal an unexpected advantage. Electric motors use a fraction of the moving mechanical parts found inside diesel engines and transmissions, while regenerative braking slows vehicles smoothly without grinding metal brake pads every few months. Consequently, depot mechanics report substantially fewer unscheduled breakdown repairs per hundred thousand kilometres travelled.',
    question: 'What is the main reason electric bus fleets require less mechanical maintenance over time?',
    options: [
      'Batteries are cheaper to purchase than diesel engines upfront.',
      'Municipal drivers travel shorter daily routes on electric buses.',
      'Electric motors have far fewer moving parts and regenerative braking preserves brake pads.',
      'Diesel coaches never use mechanical transmissions.'
    ],
    correctIndex: 2,
    explanationId:
      'Teks menyoroti dua faktor teknis: komponen bergerak lebih sedikit dan pengereman regeneratif mengurangi keausan kampas rem.'
  },
  {
    id: 'mcsar-09',
    taskCode: 'MCSA-R',
    title: 'Limitations of Calorie Labels on Restaurant Menus',
    difficulty: 'menengah',
    topic: 'Public Health',
    passage:
      'Several national health policies require fast-food chains to print exact calorie counts beside every sandwich and beverage on menu boards. Field audits tracking tens of thousands of receipts suggest calorie labels nudge a modest share of diners toward lower-calorie drinks, yet total meal intake barely shifts for hungry evening commuters. Nutritionists caution that transparency alone rarely fixes diets when healthier whole-grain options cost twice as much as fried combo meals.',
    question: 'What does the author imply about menu calorie labelling laws?',
    options: [
      'Calorie numbers confuse every commuter who buys beverages.',
      'Menu labels alone have limited impact when healthier meals remain expensive.',
      'Fast-food chains stopped selling fried combo meals after audits.',
      'Whole-grain sandwiches always contain more calories than fried meals.'
    ],
    correctIndex: 1,
    explanationId:
      'Penulis menyimpulkan transparansi angka kalori saja belum cukup mengubah pola makan selama menu sehat jauh lebih mahal.'
  },
  {
    id: 'mcsar-10',
    taskCode: 'MCSA-R',
    title: 'Pigeon Navigation and Urban Landmarks',
    difficulty: 'lanjut',
    topic: 'Animal Behaviour',
    passage:
      'For decades, zoologists debated whether homing pigeons navigate purely by sensing Earth’s magnetic field or reading subtle odours carried on winds. GPS backpacks mounted on urban flocks across southern England revealed an intriguing compromise: while birds rely on magnetic compass cues over unfamiliar open countryside, experienced pigeons approaching home cities sharply drop altitude and follow highways, railway junctions, and river bends below, mirroring human drivers following familiar roads.',
    question: 'What did the GPS tracking study reveal about how experienced pigeons navigate?',
    options: [
      'Pigeons rely exclusively on human road signs from start to finish.',
      'Magnetic compass cues fail completely inside southern England.',
      'Pigeons switch from magnetic cues in open areas to visual road and river landmarks near home.',
      'Young pigeons refuse to wear lightweight GPS backpacks.'
    ],
    correctIndex: 2,
    explanationId:
      'Teks menunjukkan burung dara memakai kompas magnetik di area asing lalu beralih mengikuti jalan tol, rel kereta, dan sungai saat mendekati kota asal.'
  },
  {
    id: 'fibdd-13',
    taskCode: 'FIB-DD',
    title: 'Urban Heat Islands',
    difficulty: 'dasar',
    topic: 'Environment',
    template:
      'Cities are often several degrees warmer than the surrounding countryside, a pattern known as the urban heat island effect. Dark roofs and roads {{0}} sunlight during the day and release the stored heat slowly at night. The effect is {{1}} in dense districts with few trees, where there is little shade or moisture to cool the air. To reduce the problem, some councils now {{2}} building owners to install pale, reflective roofing. Others are planting trees along major streets, {{3}} can lower surface temperatures by several degrees. Together, these measures make summer heatwaves less dangerous, {{4}} for elderly residents.',
    blanks: [
      { options: ['absorb', 'reflect', 'avoid', 'reduce'], answer: 'absorb', explanationId: 'Permukaan gelap menyerap (absorb) sinar matahari lalu melepas panasnya di malam hari.' },
      { options: ['weakest', 'strongest', 'rarest', 'smallest'], answer: 'strongest', explanationId: 'Distrik padat dengan sedikit pohon membuat efeknya paling kuat (strongest).' },
      { options: ['prevent', 'encourage', 'forbid', 'doubt'], answer: 'encourage', explanationId: 'Collocation "encourage someone to do something" cocok dengan "building owners to install".' },
      { options: ['who', 'which', 'what', 'where'], answer: 'which', explanationId: 'Relative pronoun untuk benda (planting trees) yang diikuti kata kerja "can lower" adalah "which".' },
      { options: ['particularly', 'hardly', 'rarely', 'barely'], answer: 'particularly', explanationId: '"particularly for elderly residents" berarti terutama bagi lansia, sesuai makna kalimat.' }
    ]
  },
  {
    id: 'fibdd-14',
    taskCode: 'FIB-DD',
    title: 'The History of Paper Money',
    difficulty: 'menengah',
    topic: 'History',
    template:
      'Paper money first appeared in China more than a thousand years ago, when merchants grew tired of carrying heavy strings of metal coins. Instead, they left their coins with trusted dealers and received written receipts {{0}} return. Over time these receipts were traded as if they were money {{1}}. The government later took control of the system and began issuing official notes, {{2}} made long-distance trade much easier. However, printing money without enough reserves eventually {{3}} to rising prices and a loss of public confidence. The lesson that paper money depends {{4}} trust remains relevant for central banks today.',
    blanks: [
      { options: ['on', 'in', 'for', 'at'], answer: 'in', explanationId: 'Frasa tetap "in return" berarti sebagai gantinya.' },
      { options: ['themselves', 'itself', 'yourself', 'herself'], answer: 'itself', explanationId: '"as if they were money itself" memakai refleksif tunggal yang merujuk pada "money".' },
      { options: ['what', 'which', 'who', 'whom'], answer: 'which', explanationId: '"which" merujuk pada seluruh klausa sebelumnya (pemerintah menerbitkan uang resmi).' },
      { options: ['resulted', 'caused', 'led', 'brought'], answer: 'led', explanationId: 'Collocation "lead to" (led to) diikuti akibat. "caused" dan "brought" tidak memakai "to" di sini.' },
      { options: ['with', 'from', 'on', 'by'], answer: 'on', explanationId: 'Kata kerja "depend" berpasangan dengan preposisi "on".' }
    ]
  },
  {
    id: 'fibdd-15',
    taskCode: 'FIB-DD',
    title: 'Citizen Juries in Local Government',
    difficulty: 'lanjut',
    topic: 'Politics',
    template:
      'Some local governments have begun inviting randomly selected residents to form citizen juries that advise on difficult policy questions. Members hear evidence from experts, {{0}} questions, and discuss the options in small groups before making recommendations. Supporters argue that this process produces decisions that are more {{1}} than those made by elected officials alone, because jurors are free from party pressure. Critics, {{2}}, point out that recommendations are rarely binding and can simply be ignored. Research suggests juries are most effective when councils commit {{3}} advance to publishing a formal response, {{4}} the effort is not wasted.',
    blanks: [
      { options: ['ask', 'asking', 'asked', 'to ask'], answer: 'ask', explanationId: 'Rangkaian kata kerja sejajar: "hear evidence, ask questions, and discuss".' },
      { options: ['balanced', 'balance', 'balancing', 'balances'], answer: 'balanced', explanationId: 'Setelah "more ... than" dibutuhkan kata sifat: "more balanced".' },
      { options: ['therefore', 'however', 'moreover', 'similarly'], answer: 'however', explanationId: 'Kalimat menyajikan pandangan berlawanan, jadi penanda kontras "however".' },
      { options: ['on', 'at', 'in', 'by'], answer: 'in', explanationId: 'Frasa tetap "in advance" berarti sebelumnya.' },
      { options: ['so that', 'even though', 'unless', 'as if'], answer: 'so that', explanationId: '"so that" menyatakan tujuan: agar upaya tersebut tidak sia-sia.' }
    ]
  },
  {
    id: 'fibdd-16',
    taskCode: 'FIB-DD',
    title: 'Microplastics in Drinking Water',
    difficulty: 'menengah',
    topic: 'Health',
    template:
      'Tiny plastic particles, known as microplastics, have been {{0}} in tap water, bottled water, and even sea salt around the world. Most come from the gradual breakdown of larger plastic items, {{1}} others are released from synthetic clothing during washing. Scientists still know relatively little about the health effects, {{2}} most particles appear to pass through the body without being absorbed. Nevertheless, researchers argue that the lack of evidence should not be {{3}} as proof of safety. Improving filtration and reducing plastic waste at the source are considered sensible precautions {{4}} more data becomes available.',
    blanks: [
      { options: ['detected', 'detecting', 'detect', 'detection'], answer: 'detected', explanationId: 'Bentuk pasif present perfect: "have been detected".' },
      { options: ['while', 'because', 'unless', 'so'], answer: 'while', explanationId: '"while" menghubungkan dua sumber berbeda secara berimbang.' },
      { options: ['although', 'despite', 'because of', 'in spite'], answer: 'although', explanationId: 'Diikuti klausa lengkap (subjek + kata kerja), jadi pakai "although", bukan "despite".' },
      { options: ['treated', 'treating', 'treat', 'treatment'], answer: 'treated', explanationId: 'Pasif setelah "should not be": "should not be treated as".' },
      { options: ['until', 'unless', 'whereas', 'despite'], answer: 'until', explanationId: '"until more data becomes available" berarti sampai data tersedia.' }
    ]
  },
  {
    id: 'fibdd-17',
    taskCode: 'FIB-DD',
    title: 'The Psychology of Queues',
    difficulty: 'dasar',
    topic: 'Psychology',
    template:
      'Waiting in a queue often feels longer than it really is. Researchers have found that people {{0}} the time spent waiting when they have nothing to do. This is why airports place baggage carousels far from the arrival gate: passengers spend more time walking and less time standing {{1}}. Uncertainty also makes waiting feel worse, so screens that show the expected waiting time tend to {{2}} frustration. Interestingly, customers are more {{3}} with a long queue that moves steadily than with a short one that stops frequently. Businesses that understand these effects can improve satisfaction {{4}} actually serving people any faster.',
    blanks: [
      { options: ['overestimate', 'underestimate', 'ignore', 'forget'], answer: 'overestimate', explanationId: 'Kalimat pertama menyatakan antrean terasa lebih lama, jadi orang melebih-lebihkan (overestimate) waktunya.' },
      { options: ['still', 'quickly', 'loudly', 'alone'], answer: 'still', explanationId: '"standing still" berarti berdiri diam, kontras dengan berjalan.' },
      { options: ['increase', 'reduce', 'create', 'measure'], answer: 'reduce', explanationId: 'Informasi waktu tunggu mengurangi ketidakpastian, jadi mengurangi (reduce) frustrasi.' },
      { options: ['patient', 'patience', 'patiently', 'impatient'], answer: 'patient', explanationId: 'Setelah "more" dan "are", dibutuhkan kata sifat "patient". "impatient" berlawanan makna.' },
      { options: ['without', 'despite', 'by', 'through'], answer: 'without', explanationId: '"without actually serving people any faster" berarti tanpa benar-benar melayani lebih cepat.' }
    ]
  },
  {
    id: 'fibdd-18',
    taskCode: 'FIB-DD',
    title: 'Restoring Wetlands for Flood Control',
    difficulty: 'lanjut',
    topic: 'Environmental Engineering',
    template:
      'For centuries, wetlands were drained to create farmland and space for towns. Engineers now recognise that this practice has {{0}} the risk of flooding downstream. Healthy wetlands act like sponges, storing rainwater and releasing it gradually, {{1}} reduces the peak flow of rivers after storms. Restoration projects therefore aim to reconnect rivers {{2}} their natural floodplains. Although such projects require farmland to be {{3}} aside, the cost is often lower than building concrete flood walls. {{4}}, restored wetlands provide habitat for birds and filter pollutants from agricultural runoff.',
    blanks: [
      { options: ['lowered', 'increased', 'removed', 'balanced'], answer: 'increased', explanationId: 'Mengeringkan rawa membuat risiko banjir meningkat (increased).' },
      { options: ['what', 'that', 'which', 'it'], answer: 'which', explanationId: '"which" merujuk pada keseluruhan proses penyimpanan air pada klausa sebelumnya.' },
      { options: ['with', 'to', 'from', 'by'], answer: 'with', explanationId: 'Kata kerja "reconnect" berpasangan dengan "with".' },
      { options: ['set', 'put', 'left', 'kept'], answer: 'set', explanationId: 'Phrasal verb "set aside" berarti menyisihkan lahan.' },
      { options: ['In addition', 'Instead', 'Otherwise', 'Nevertheless'], answer: 'In addition', explanationId: 'Kalimat terakhir menambahkan manfaat lain, jadi penanda tambahan "In addition".' }
    ]
  }
];
