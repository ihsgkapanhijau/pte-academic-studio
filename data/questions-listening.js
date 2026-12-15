// 88 Listening questions: SST (10), MCMA-L (8), FIB-L (12), HCS (8), MCSA-L (8), SMW (8), HIW (10), WFD (24).

export const LISTENING_QUESTIONS = [
  // ================= SUMMARIZE SPOKEN TEXT (10) =================
  {
    id: 'sst-01',
    taskCode: 'SST',
    title: 'How Urban Trees Cool Neighbourhoods',
    difficulty: 'dasar',
    topic: 'Environmental Science',
    audioText:
      'City planners often describe street trees as natural air conditioners, and field measurements confirm how strongly they affect summer comfort. Trees cool streets through two distinct mechanisms. First, broad leaves block incoming sunlight before it heats dark asphalt pavements and brick walls. Second, trees release moisture into dry air through transpiration, a process that absorbs surrounding heat energy. Studies across Australian suburbs found that tree-lined streets felt up to four degrees cooler during afternoon heatwaves than bare concrete streets nearby. Beyond temperature relief, shaded walkways encourage residents to walk to local shops and lower household cooling bills.',
    keyPoints: ['trees', 'cool', 'sunlight', 'asphalt', 'transpiration', 'heatwaves', 'walk', 'bills'],
    explanationId:
      'Catat 2 mekanisme utama (menghalangi sinar matahari + transpirasi), temuan suhu (4 derajat lebih sejuk), dan manfaat tambahan (jalan kaki & hemat listrik). Tulis 50-70 kata.',
    modelAnswer:
      'The speaker explains how urban street trees significantly lower summer city temperatures through two mechanisms. First, leafy canopies block sunlight from heating asphalt and walls, while transpiration releases cooling moisture into the air. Consequently, tree-lined suburbs feel noticeably cooler during heatwaves than bare streets, which also encourages walking and reduces household cooling expenses.'
  },
  {
    id: 'sst-02',
    taskCode: 'SST',
    title: 'Why People Procrastinate Difficult Tasks',
    difficulty: 'menengah',
    topic: 'Psychology',
    audioText:
      'Procrastination is frequently misunderstood as simple laziness or poor calendar planning. However, behavioural psychologists now describe chronic delay primarily as an emotional regulation problem rather than a time management issue. When people face an unfamiliar, boring, or intimidating assignment, the brain triggers mild anxiety or self-doubt. To escape that uncomfortable feeling quickly, individuals switch to pleasant low-effort distractions such as tidying a desk or scrolling social feeds. Breaking a daunting project into a tiny ten-minute starter step reduces emotional friction and helps people start steadily.',
    keyPoints: ['procrastination', 'emotional regulation', 'time management', 'anxiety', 'distractions', 'ten-minute', 'step'],
    explanationId:
      'Soroti definisi inti: bukan sekadar malas atau salah atur waktu, melainkan masalah regulasi emosi, dan solusinya (pecah jadi langkah awal 10 menit).',
    modelAnswer:
      'The lecture argues that procrastination stems primarily from emotional regulation difficulties rather than poor time management or laziness. When a task triggers anxiety or boredom, people turn to easy distractions to feel better immediately. Psychologists therefore recommend dividing overwhelming projects into tiny ten-minute starter steps to lower emotional resistance and build steady momentum.'
  },
  {
    id: 'sst-03',
    taskCode: 'SST',
    title: 'Rise of Citizen Science in Bird Counting',
    difficulty: 'menengah',
    topic: 'Ecology',
    audioText:
      'Tracking how bird populations respond to shifting rainfall patterns across an entire continent would be impossible for university researchers working alone. In recent decades, conservation projects have partnered with thousands of everyday volunteers through citizen science smartphone apps. Backyard birdwatchers record species sightings, photos, and seasonal arrival dates during morning walks. Although volunteer observations sometimes contain identification errors, automated filters and expert reviewers clean the data before analysis. Combined with satellite maps, these massive community datasets reveal subtle migration shifts years earlier than traditional field surveys.',
    keyPoints: ['bird', 'volunteers', 'citizen science', 'apps', 'errors', 'reviewers', 'migration'],
    explanationId:
      'Fokus pada peran relawan lewat aplikasi citizen science, cara mengatasi kesalahan data (filter & peninjau ahli), dan hasil temuan migrasi lebih cepat.',
    modelAnswer:
      'The talk highlights how citizen science apps allow everyday volunteers to help researchers track continental bird populations. Although community entries can contain identification mistakes, automated checks and expert reviewers verify the records before analysis. Combined with satellite data, these volunteer observations help scientists detect seasonal migration shifts years sooner than traditional surveys.'
  },
  {
    id: 'sst-04',
    taskCode: 'SST',
    title: 'Economics of Food Waste in Supermarkets',
    difficulty: 'lanjut',
    topic: 'Economics',
    audioText:
      'Roughly one-third of all food produced globally is never eaten, creating unnecessary financial losses and greenhouse gas emissions in landfills. Surprisingly, substantial waste occurs before produce even reaches household kitchens. Supermarkets enforce strict cosmetic standards, rejecting slightly curved carrots or lightly scarred apples because surveys suggest shoppers favour uniform appearance. Meanwhile, confusing date labels lead consumers to throw away safe yoghurt and bread early. Teaching buyers to accept imperfect produce and standardizing clear storage labels could recover millions of tonnes of edible food annually.',
    keyPoints: ['food waste', 'one-third', 'cosmetic standards', 'uniform', 'date labels', 'imperfect', 'labels'],
    explanationId:
      'Catat dua penyebab utama (standar tampilan buah/sayur yang sempurna dan label tanggal yang membingungkan) serta dua langkah perbaikan.',
    modelAnswer:
      'The speaker discusses major causes and practical solutions for global food waste. Nearly one-third of food goes uneaten partly because supermarkets reject imperfect produce under strict cosmetic standards, while confusing date labels cause households to discard safe items prematurely. Encouraging shoppers to accept irregular shapes and clarifying date labels could save huge quantities of edible food.'
  },
  {
    id: 'sst-05',
    taskCode: 'SST',
    title: 'Bananas and the Risk of Monoculture',
    difficulty: 'dasar',
    topic: 'Agriculture',
    audioText:
      'Almost every sweet banana sold in international grocery stores today belongs to a single genetic variety called the Cavendish. Because commercial Cavendish plants are grown from identical cuttings rather than seeds, every plantation tree shares the exact same vulnerability to fungal diseases. In the 1950s, a soil fungus wiped out the previous global export banana, the Gros Michel, forcing farmers to switch varieties entirely. Today, a new strain of Panama disease threatens Cavendish crops again, prompting agricultural scientists to breed diverse disease-resistant hybrids before another global shortage hits.',
    keyPoints: ['cavendish', 'single variety', 'genetic', 'fungal', 'gros michel', 'panama disease', 'hybrids'],
    explanationId:
      'Kisah sejarah Gros Michel -> Cavendish -> ancaman penyakit Panama baru karena monokultur genetik, dan upaya ilmuwan membiakkan hibrida.',
    modelAnswer:
      'The lecture warns about the risks of monoculture in commercial banana farming. Because exported Cavendish bananas are genetically identical, plantations share the same susceptibility to fungal outbreaks, much like the Gros Michel variety wiped out in the 1950s. With Panama disease threatening crops again, scientists are developing diverse disease-resistant banana hybrids to prevent future shortages.'
  },
  {
    id: 'sst-06',
    taskCode: 'SST',
    title: 'Why Old Roman Concrete Survived Centuries in Seawater',
    difficulty: 'dasar',
    topic: 'Materials History',
    audioText:
      'Modern reinforced concrete bridges exposed to salty ocean spray often begin cracking within fifty years as seawater rusts internal steel bars. Yet ancient Roman harbour piers poured two millennia ago still stand remarkably solid beneath Mediterranean waves. Archaeologists and materials chemists discovered Roman builders mixed quicklime with volcanic ash and hot water, creating tiny trapped lime crystals inside mortar. Whenever small cracks let seawater seep in, those reactive crystals dissolved and crystallized anew, effectively sealing fractures automatically without steel reinforcement.',
    keyPoints: ['roman concrete', 'seawater', 'volcanic ash', 'lime crystals', 'cracks', 'sealing'],
    explanationId:
      'Tangkap perbedaan beton modern berkarat vs beton Romawi dengan abu vulkanik dan kristal kapur aktif yang otomatis menyumbat retakan saat terkena air laut.',
    modelAnswer:
      'The talk explains why ancient Roman seawalls endure centuries in salty oceans while modern steel-reinforced concrete cracks quickly. Roman engineers mixed volcanic ash with quicklime, trapping reactive lime crystals inside mortar. Whenever seawater enters minor fractures, these minerals dissolve and form new crystals that self-seal cracks automatically, protecting ancient harbours for two thousand years.'
  },
  {
    id: 'sst-07',
    taskCode: 'SST',
    title: 'Soundscape Design Inside Quiet Electric Vehicles',
    difficulty: 'menengah',
    topic: 'Acoustic Engineering',
    audioText:
      'Because electric motors run virtually silently below thirty kilometres per hour, urban safety regulators grew concerned that blind pedestrians and cyclists might not hear approaching electric cars at neighbourhood crossings. Automotive acoustic engineers therefore designed synthetic low-speed warning chimes projected smoothly toward the pavement. Rather than annoying loud engine rumbles, modern regulations test balanced harmonic tones that raise pedestrian reaction speed safely while keeping suburban residential streets remarkably peaceful during early morning commutes.',
    keyPoints: ['electric motors', 'silent', 'pedestrians', 'warning chimes', 'harmonic', 'streets'],
    explanationId:
      'Ringkas bahaya mobil listrik terlalu senyap di kecepatan rendah (<30 km/j), solusi suara sintetis harmonis mengarah ke jalan, serta terjaganya ketenangan lingkungan.',
    modelAnswer:
      'The speaker discusses how acoustic engineers balance street safety with quiet electric driving. Since electric motors are nearly silent at low speeds, pedestrians struggle to hear approaching cars at crossings. Engineers therefore added balanced synthetic warning chimes directed toward the pavement, helping people detect nearby vehicles quickly without disturbing quiet residential streets.'
  },
  {
    id: 'sst-08',
    taskCode: 'SST',
    title: 'How Urban Night Lighting Confuses Migrating Songbirds',
    difficulty: 'menengah',
    topic: 'Wildlife Ecology',
    audioText:
      'Hundreds of species of small songbirds migrate thousands of kilometres every autumn under cover of darkness to avoid daytime hawks and cooler night air helps prevent dehydration. Unfortunately, brightly lit glass office skyscrapers confuse celestial navigation instincts, drawing exhausted flocks to circle towers until dawn or collide with reflective windows. Wildlife coalitions partnering with city landlords demonstrated that simply turning off decorative exterior floodlights after eleven p.m. during peak migration months slashes deadly building collisions by eighty percent without hurting workplace productivity.',
    keyPoints: ['songbirds', 'night', 'skyscrapers', 'navigation', 'lights out', 'collisions'],
    explanationId:
      'Soroti alasan burung bermigrasi malam, gangguan lampu gedung tinggi, dan solusi mematikan lampu hias setelah jam 11 malam yang memangkas tabrakan 80%.',
    modelAnswer:
      'This lecture highlights how bright skyscraper lights threaten nocturnal migrating songbirds. Birds navigate safely at night using stars, yet glowing office towers confuse their instincts and cause fatal window collisions. Fortunately, simple seasonal "lights out" programs switching off decorative exterior lights after eleven p.m. cut bird deaths by eighty percent without disrupting business operations.'
  },
  {
    id: 'sst-09',
    taskCode: 'SST',
    title: 'Decentralized Composting in High-Rise Apartments',
    difficulty: 'lanjut',
    topic: 'Waste Systems',
    audioText:
      'Kitchen food scraps make up nearly a third of residential garbage bags, generating potent methane gas when sealed inside airless landfills. Collecting smelly wet organic waste from forty-storey apartment buildings poses hygiene headaches for councils if bins wait unemptied all week. Urban sustainability pilots now place compact heated in-vessel composters inside basement loading bays. Within forty-eight hours, odour-filtered microbes turn vegetable peelings and coffee grounds into dry, stable garden mulch used directly on rooftop planters, halving weekly waste truck pickups.',
    keyPoints: ['food scraps', 'methane', 'apartments', 'composters', 'microbes', 'mulch', 'truck'],
    explanationId:
      'Jelaskan masalah sampah makanan menimbulkan metana dan bau di apartemen bertingkat, lalu solusi komposter basement 48 jam menjadi pupuk atap.',
    modelAnswer:
      'The speaker outlines how apartment buildings cut methane emissions using basement composting systems. Food scraps cause odours and landfill methane when hauled weekly from dense high-rises. Heated basement composters with odour filters transform vegetable waste and coffee grounds into dry garden mulch within forty-eight hours, feeding rooftop planters while halving rubbish truck collections.'
  },
  {
    id: 'sst-10',
    taskCode: 'SST',
    title: 'Why Deep-Water Shipping Swaps Diesel for Wind Sails',
    difficulty: 'lanjut',
    topic: 'Maritime Engineering',
    audioText:
      'Maritime freight carries roughly ninety percent of international goods, yet giant cargo vessels rely on heavy bunker oil that emits huge volumes of sulfur and carbon dioxide. Because zero-emission batteries remain far too heavy for twenty-day Pacific crossings, naval architects have revived wind propulsion using modern vertical metal rotor sails and rigid wing masts mounted along vessel decks. Controlled automatically by rooftop wind sensors, auxiliary wind sails trim daily bunker fuel consumption by fifteen to thirty percent on open trade corridors without slowing scheduled port arrivals.',
    keyPoints: ['cargo vessels', 'bunker oil', 'batteries', 'rotor sails', 'wind sensors', 'fuel consumption'],
    explanationId:
      'Tangkap keterbatasan baterai untuk kapal kargo lintas samudra, inovasi layar rotor modern berbasis sensor angin, dan penghematan bahan bakar 15-30%.',
    modelAnswer:
      'The lecture examines wind-assisted propulsion on modern cargo ships. Heavy shipping produces high emissions, and batteries remain too heavy for long ocean crossings. Naval engineers therefore mount computer-controlled rotor sails and wing masts onto ship decks, cutting fossil fuel consumption by fifteen to thirty percent along windy ocean corridors without delaying port schedules.'
  },

  // ================= MULTIPLE CHOICE MULTIPLE ANSWERS LISTENING (8) =================
  {
    id: 'mcmal-01',
    taskCode: 'MCMA-L',
    title: 'Urban Micro-Forests in Dense Neighbourhoods',
    difficulty: 'menengah',
    topic: 'Urban Ecology',
    audioText:
      'City planners in crowded districts often assume meaningful tree planting requires huge parks that cost too much land. However, planting dense mini-forests on unused corners and schoolyards takes far less space than traditional lawns. Within three years, these multi-layered groves lower street temperatures during summer heatwaves and provide shelter for native birds and pollinators. Still, municipal crews must prepare compacted soil carefully beforehand or young saplings struggle to establish deep roots.',
    question: 'Which statements about urban micro-forests are supported by the speaker?',
    options: [
      'Meaningful urban tree planting always requires large, expensive city parks.',
      'Dense mini-forests can grow on small plots such as schoolyards and unused corners.',
      'Micro-forests eliminate the need to inspect or improve compacted urban soil.',
      'Multi-layered groves help cool nearby streets during hot summer weather.',
      'They create habitats that support local birds and pollinating insects.',
      'Saplings reach full maturity overnight without early root growth.'
    ],
    correctIndices: [1, 3, 4],
    explanationId:
      'Pembicara menyebut micro-forest dapat tumbuh di lahan kecil, mendinginkan jalanan saat panas, dan memberi habitat burung serta penyerbuk. Tanah yang padat tetap harus disiapkan (opsi 2 salah).'
  },
  {
    id: 'mcmal-02',
    taskCode: 'MCMA-L',
    title: 'Why Honey Rarely Spoils',
    difficulty: 'dasar',
    topic: 'Food Science',
    audioText:
      'Archaeologists opening sealed clay jars inside ancient tombs have occasionally discovered honey that remained edible after thousands of years. Natural honey resists spoilage for three main reasons. First, its exceptionally low moisture content draws water out of bacteria, preventing microbes from multiplying. Second, honey is naturally acidic enough to discourage most common fungi. Third, bees introduce an enzyme that generates tiny amounts of natural hydrogen peroxide. However, honey will still ferment if left unsealed in a humid kitchen where it absorbs moisture from damp air.',
    question: 'Which factors help explain honey’s long shelf life or potential spoilage?',
    options: [
      'Honey contains high levels of water that wash bacteria away.',
      'Low moisture inside sealed honey prevents bacterial growth.',
      'Natural acidity makes it hostile to many microorganisms.',
      'Artificially added preservatives are always required for storage.',
      'Exposure to humid air in an open jar can eventually cause fermentation.'
    ],
    correctIndices: [1, 2, 4],
    explanationId:
      'Tiga alasan tahan lama: rendah air (1), bersifat asam (2), dan enzim. Namun jika terbuka di udara lembap bisa terfermentasi (4).'
  },
  {
    id: 'mcmal-03',
    taskCode: 'MCMA-L',
    title: 'Managing Jet Lag on Long Flights',
    difficulty: 'menengah',
    topic: 'Health & Travel',
    audioText:
      'Flying across six or more time zones disrupts our internal circadian clock, leaving travellers sleepy at noon and wide awake at midnight. Sleep researchers advise shifting meal and bedtime schedules gradually toward the destination clock two days prior to departure. Once aboard the plane, drinking plenty of water helps reduce dehydration fatigue, whereas relying on heavy alcohol or strong coffee often worsens deep sleep quality upon arrival. Seeking bright morning sunlight at the destination resets the body clock faster than staying indoors.',
    question: 'Which strategies does the speaker recommend for reducing jet lag?',
    options: [
      'Begin shifting sleep and meal times slightly before departure.',
      'Drink generous amounts of coffee during the flight to stay sharp.',
      'Stay hydrated with water while flying.',
      'Spend all morning indoors with curtains closed after landing.',
      'Get exposure to natural morning daylight at the destination.'
    ],
    correctIndices: [0, 2, 4],
    explanationId:
      'Opsi 0 (geser jadwal sebelum terbang), 2 (minum air), dan 4 (cahaya matahari pagi di tujuan) direkomendasikan; alkohol/kopi berlebih dan diam di dalam ruangan justru merugikan.'
  },
  {
    id: 'mcmal-04',
    taskCode: 'MCMA-L',
    title: 'Public Libraries Lending Tools and Equipment',
    difficulty: 'dasar',
    topic: 'Community',
    audioText:
      'Modern neighbourhood libraries no longer lend only printed novels and reference books. Across several cities, community branches now operate tool libraries where members can borrow electric drills, sewing machines, camping tents, and even thermal leak cameras for free. Organizers explain that borrowing rarely used equipment saves families money and keeps broken cheap appliances out of landfills. To keep tools safe, volunteers inspect every returned item and attach simple laminated safety instructions.',
    question: 'What is mentioned about modern tool libraries?',
    options: [
      'Residents can borrow practical equipment such as drills and sewing machines.',
      'Members must purchase expensive annual insurance before borrowing.',
      'Sharing seldom-used items reduces household expenses and waste.',
      'Volunteers check returned tools and include safety instructions.',
      'Libraries have completely stopped lending printed books.'
    ],
    correctIndices: [0, 2, 3],
    explanationId:
      'Opsi 0, 2, dan 3 disebutkan langsung. Perpustakaan tetap meminjamkan buku selain alat, dan tidak disebut asuransi mahal.'
  },
  {
    id: 'mcmal-05',
    taskCode: 'MCMA-L',
    title: 'Acoustic Monitoring of Tropical Forests',
    difficulty: 'lanjut',
    topic: 'Conservation',
    audioText:
      'Monitoring wildlife inside dense tropical rainforests has always challenged field biologists because thick foliage hides animals from cameras. Increasingly, conservation teams mount weatherproof audio recorders high in tree canopies to capture continuous soundscapes of frogs, birds, and insects, as well as illegal chainsaws. Machine learning software then scans thousands of hours of recordings to flag sudden drops in biodiversity or alert rangers to logging vehicles. Still, researchers emphasize that audio sensors work best alongside local community patrols rather than replacing human rangers completely.',
    question: 'What points does the speaker make about acoustic forest monitoring?',
    options: [
      'Dense tree cover often limits traditional camera visibility in rainforests.',
      'Audio sensors can detect both wildlife calls and illegal logging noises.',
      'Automated software has completely replaced all human forest rangers.',
      'Weatherproof recorders are placed on the forest floor only.',
      'Combining sound sensors with local patrols yields the strongest protection.'
    ],
    correctIndices: [0, 1, 4],
    explanationId:
      'Opsi 0, 1, dan 4 sesuai audio. Opsi 2 salah ("rather than replacing human rangers"), opsi 3 salah ("high in tree canopies").'
  },
  {
    id: 'mcmal-06',
    taskCode: 'MCMA-L',
    title: 'Reclaiming Rainwater Through Bioswale Gardens',
    difficulty: 'dasar',
    topic: 'Urban Hydrology',
    audioText:
      'In older paved suburbs, heavy afternoon downpours rush straight off concrete driveways into stormwater drains, carrying oil residue and litter straight into local rivers. Civil engineers increasingly install recessed roadside gardens called bioswales between footpaths and car lanes. Native sedges and layered gravel inside each trench slow rushing runoff, filter out heavy road pollutants naturally, and replenish groundwater reserves beneath neighbourhood trees instead of letting rainwater wash away unused.',
    question: 'Which benefits of roadside bioswale gardens are described by the speaker?',
    options: [
      'They slow down rapid stormwater rushing from paved streets.',
      'They rely on concrete pipes to flush litter directly into rivers.',
      'Layered gravel and native plants help filter oil and road pollutants.',
      'They help restore underground water reserves below nearby trees.',
      'They eliminate all rainfall across suburban neighbourhoods.'
    ],
    correctIndices: [0, 2, 3],
    explanationId:
      'Opsi 0, 2, dan 3 persis disebut sebagai manfaat bioswale. Opsi 1 adalah masalah saluran beton lama, opsi 4 tidak masuk akal.'
  },
  {
    id: 'mcmal-07',
    taskCode: 'MCMA-L',
    title: 'Modular Prefabricated Classrooms for Growing Suburbs',
    difficulty: 'menengah',
    topic: 'Education Infrastructure',
    audioText:
      'Fast-growing outer suburbs often see primary school enrolments spike unexpectedly before traditional brick-and-mortar extensions can win building permits. Rather than crowding thirty-five pupils into temporary hallways, school boards increasingly order factory-built modular classrooms. Inside climate-controlled factories, carpenters complete insulation, acoustic ceilings, and wiring up to three times faster than muddy outdoor construction sites. Craned onto concrete piers during summer holidays, these bright timber rooms open ready for day one without disrupting ongoing school classes.',
    question: 'What advantages of factory-built modular classrooms does the speaker mention?',
    options: [
      'They can be constructed roughly three times faster than traditional outdoor builds.',
      'They always crowd thirty-five students into noisy temporary hallways.',
      'Factory assembly covers insulation, ceilings, and electrical wiring before delivery.',
      'They can be lifted into place during school breaks without interrupting lessons.',
      'They forbid timber materials in school environments.'
    ],
    correctIndices: [0, 2, 3],
    explanationId:
      'Tiga poin utama: 3x lebih cepat, selesai isolasi/plafon/kabel di pabrik, dan dipasang saat libur agar belajar tidak terganggu.'
  },
  {
    id: 'mcmal-08',
    taskCode: 'MCMA-L',
    title: 'Preventing Athlete Burnout in Youth Sports',
    difficulty: 'lanjut',
    topic: 'Sports Psychology',
    audioText:
      'Well-meaning parents often sign talented ten-year-olds up for year-round single-sport academies hoping early specialization creates future professionals. Sports medicine studies, however, warn that repeating identical throwing or kicking motions twelve months a year triggers overuse joint injuries and early psychological burnout by age fifteen. Paediatric coaches therefore encourage young athletes to rotate across two or three seasonal sports, take at least one full rest month annually, and keep weekly playful pickup games central rather than tracking rankings at age eleven.',
    question: 'Which points are supported by sports medicine evidence in the recording?',
    options: [
      'Focusing exclusively on one sport year-round raises overuse injury risk.',
      'Early single-sport pressure can cause teenagers to quit sports from burnout.',
      'All children aged ten should track national rankings every weekend.',
      'Rotating between different seasonal sports protects growing joints.',
      'Taking an annual rest month helps prevent physical and mental exhaustion.'
    ],
    correctIndices: [0, 1, 3, 4],
    explanationId:
      'Opsi 2 ditolak pembicara ("rather than tracking rankings at age eleven"). Opsi 0, 1, 3, dan 4 sesuai audio.'
  },

  // ================= FILL IN THE BLANKS LISTENING TYPE IN (12) =================
  {
    id: 'fibl-01',
    taskCode: 'FIB-L',
    title: 'How Bilingual Drivers Read Road Signs',
    difficulty: 'menengah',
    topic: 'Neuroscience',
    audioText:
      'Researchers studying road safety noticed that experienced drivers who navigate busy city intersections regularly demonstrate sharper visual scanning than occasional weekend motorists. Recent experiments investigated differences between urban couriers and office commuters and measured how fast their eyes tracked sudden hazards. In simulations recorded inside driving labs, scientists were able to observe that trained couriers noticed pedestrian movements earlier and stayed calm under heavy traffic pressure.',
    displayTemplate:
      'Researchers studying road safety noticed that experienced drivers who navigate busy city intersections regularly {{0}} sharper visual scanning than occasional weekend motorists. Recent experiments investigated {{1}} between urban couriers and office commuters and measured how fast their eyes tracked sudden hazards. In {{2}} recorded inside driving labs, scientists were able to {{3}} that trained couriers noticed pedestrian movements earlier and stayed calm under heavy traffic {{4}}.',
    answers: ['demonstrate', 'differences', 'simulations', 'observe', 'pressure'],
    explanationId:
      'Perhatikan akhiran jamak -s pada "differences" dan "simulations", serta huruf ganda "ss" pada "pressure".'
  },
  {
    id: 'fibl-02',
    taskCode: 'FIB-L',
    title: 'How Tendons Adapt to Strength Training',
    difficulty: 'dasar',
    topic: 'Biology',
    audioText:
      'Strong tendons connect muscle fibres to bone and transmit force smoothly whenever we climb stairs or lift heavy boxes. Without regular movement, tendons gradually stiffen and lose elasticity, so to prevent strain you should warm up thoroughly before exercising. By increasing resistance at a steady pace that feels manageable, you encourage tissue cells to repair microscopic wear and grow noticeably stronger over several months.',
    displayTemplate:
      'Strong tendons connect muscle fibres to bone and transmit force smoothly whenever we climb stairs or lift heavy boxes. Without regular movement, tendons gradually stiffen and lose elasticity, so to {{0}} strain you should warm up thoroughly before exercising. By increasing resistance at a steady pace that feels {{1}}, you encourage tissue cells to {{2}} microscopic wear and grow noticeably {{3}} over several months.',
    answers: ['prevent', 'manageable', 'repair', 'stronger'],
    explanationId:
      'Cek ejaan "manageable" (tetap ada huruf e setelah g) serta "prevent", "repair", dan bentuk komparatif "stronger".'
  },
  {
    id: 'fibl-03',
    taskCode: 'FIB-L',
    title: 'Geothermal Energy in Iceland',
    difficulty: 'menengah',
    topic: 'Energy',
    audioText:
      'Situated along an active volcanic zone in the North Atlantic, Iceland taps natural underground heat to warm nearly ninety percent of its homes. Deep wells pump superheated water and steam to the surface, where turbines generate clean electricity throughout the darkest winter months. Beyond heating buildings, surplus geothermal warmth even melts snow off downtown pavements and heats commercial greenhouses year-round.',
    displayTemplate:
      'Situated along an active volcanic zone in the North Atlantic, Iceland taps natural {{0}} heat to warm nearly ninety percent of its homes. Deep wells pump superheated water and steam to the {{1}}, where turbines generate clean electricity throughout the darkest winter months. Beyond heating buildings, {{2}} geothermal warmth even melts snow off downtown {{3}} and heats commercial greenhouses year-round.',
    answers: ['underground', 'surface', 'surplus', 'pavements'],
    explanationId:
      'Perhatikan ejaan "underground", "surface", "surplus", dan bentuk jamak "pavements".'
  },
  {
    id: 'fibl-04',
    taskCode: 'FIB-L',
    title: 'Memory Techniques for Studying',
    difficulty: 'dasar',
    topic: 'Education',
    audioText:
      'Simply reading a textbook chapter three times creates an illusion of mastery because familiar words feel easy to recognize. However, active recall forces the brain to retrieve answers without peeking at notes, building much stronger neural connections. Testing yourself with brief flashcards or summarizing key principles from memory significantly boosts exam performance weeks later.',
    displayTemplate:
      'Simply reading a textbook chapter three times creates an {{0}} of mastery because familiar words feel easy to recognize. However, active recall forces the brain to {{1}} answers without peeking at notes, building much stronger neural {{2}}. Testing yourself with brief flashcards or summarizing key principles from memory significantly {{3}} exam performance weeks later.',
    answers: ['illusion', 'retrieve', 'connections', 'boosts'],
    explanationId:
      'Cek ejaan ganda pada "illusion", "ie" pada "retrieve", serta -s jamak/kata kerja tunggal pada "connections" dan "boosts".'
  },
  {
    id: 'fibl-05',
    taskCode: 'FIB-L',
    title: 'The Economics of Regional Tourism',
    difficulty: 'menengah',
    topic: 'Economics',
    audioText:
      'Small coastal towns often experience dramatic seasonal swings in employment and retail revenue. During peak summer holiday weeks, hotels, cafes, and tour operators struggle to recruit enough temporary staff to meet visitor demand. Once autumn arrives, businesses rely heavily on domestic weekend travellers and local agricultural markets to maintain steady income until the next holiday season.',
    displayTemplate:
      'Small coastal towns often experience dramatic {{0}} swings in employment and retail revenue. During peak summer holiday weeks, hotels, cafes, and tour operators struggle to {{1}} enough temporary staff to meet visitor {{2}}. Once autumn arrives, businesses rely heavily on domestic weekend travellers and local agricultural markets to {{3}} steady income until the next holiday season.',
    answers: ['seasonal', 'recruit', 'demand', 'maintain'],
    explanationId:
      'Semua kata merupakan kosakata kerja & bisnis umum: seasonal, recruit, demand, maintain.'
  },
  {
    id: 'fibl-06',
    taskCode: 'FIB-L',
    title: 'Early Weather Forecasting Satellites',
    difficulty: 'lanjut',
    topic: 'Meteorology',
    audioText:
      'Before weather satellites orbited the Earth in the 1960s, severe ocean storms frequently struck coastlines with minimal warning. Modern meteorological instruments continuously measure cloud temperature, wind speed, and atmospheric pressure across remote oceans. By feeding real-time observations into supercomputers, forecasters can now predict hurricane paths days in advance, giving emergency agencies critical time to evacuate vulnerable residents.',
    displayTemplate:
      'Before weather satellites orbited the Earth in the 1960s, severe ocean storms frequently struck coastlines with {{0}} warning. Modern meteorological instruments continuously measure cloud temperature, wind speed, and atmospheric {{1}} across remote oceans. By feeding real-time {{2}} into supercomputers, forecasters can now predict hurricane paths days in advance, giving emergency agencies critical time to {{3}} vulnerable residents.',
    answers: ['minimal', 'pressure', 'observations', 'evacuate'],
    explanationId:
      'Perhatikan huruf ganda pada "pressure" dan akhiran jamak "observations".'
  },
  {
    id: 'fibl-07',
    taskCode: 'FIB-L',
    title: 'Coral Bleaching Recovery Surveys',
    difficulty: 'dasar',
    topic: 'Marine Science',
    audioText:
      'Marine divers swimming along shallow reef ridges regularly photograph coral colonies to track ecosystem recovery after summer marine heatwaves. Although severe warmth turns bleached corals stark white, cool winter currents allow resilient colonies to regain microscopic algae and rebuild colourful calcium skeletons over several seasons.',
    displayTemplate:
      'Marine divers swimming along shallow reef ridges regularly photograph coral {{0}} to track ecosystem recovery after summer marine heatwaves. Although {{1}} warmth turns bleached corals stark white, cool winter currents allow {{2}} colonies to regain microscopic algae and rebuild colourful calcium {{3}} over several seasons.',
    answers: ['colonies', 'severe', 'resilient', 'skeletons'],
    explanationId:
      'Cek ejaan jamak "-ies" pada "colonies" dan "-s" pada "skeletons", serta "resilient".'
  },
  {
    id: 'fibl-08',
    taskCode: 'FIB-L',
    title: 'Public Transit Accessibility Upgrades',
    difficulty: 'dasar',
    topic: 'Civic Design',
    audioText:
      'Installing tactile paving strips and clear audio announcements across railway platforms ensures travellers with visual impairments navigate transfers safely. Low-floor buses equipped with automated boarding ramps also assist parents pushing strollers and elderly passengers carrying heavy shopping bags.',
    displayTemplate:
      'Installing tactile paving strips and clear audio {{0}} across railway platforms ensures travellers with visual {{1}} navigate transfers safely. Low-floor buses equipped with automated boarding ramps also {{2}} parents pushing strollers and elderly passengers carrying heavy {{3}} bags.',
    answers: ['announcements', 'impairments', 'assist', 'shopping'],
    explanationId:
      'Perhatikan akhiran jamak "-s" pada "announcements" dan "impairments", serta huruf ganda pada "assist" dan "shopping".'
  },
  {
    id: 'fibl-09',
    taskCode: 'FIB-L',
    title: 'Remote Telemetry in River Gauges',
    difficulty: 'menengah',
    topic: 'Hydrology',
    audioText:
      'Automated river gauges mounted beneath highway bridges transmit hourly water depth measurements directly to regional emergency operations centres. Whenever intense mountain rainfall triggers sudden upstream surges, hydrologists issue targeted flood alerts to downstream towns hours before riverbanks overflow.',
    displayTemplate:
      'Automated river gauges mounted beneath highway bridges transmit hourly water depth {{0}} directly to regional emergency operations centres. Whenever {{1}} mountain rainfall triggers sudden upstream surges, hydrologists issue {{2}} flood alerts to downstream towns hours before riverbanks {{3}}.',
    answers: ['measurements', 'intense', 'targeted', 'overflow'],
    explanationId:
      'Perhatikan "measurements" (jamak) dan ejaan kata kerja "targeted" & "overflow".'
  },
  {
    id: 'fibl-10',
    taskCode: 'FIB-L',
    title: 'Museum Humidity and Painting Conservation',
    difficulty: 'menengah',
    topic: 'Art Restoration',
    audioText:
      'Oil paintings stretched over wooden frames expand and contract subtly whenever indoor gallery humidity shifts across seasons. Conservators monitor sealed display cases tightly to prevent delicate pigment layers from flaking off aging canvas surfaces during dry winter heating months.',
    displayTemplate:
      'Oil paintings stretched over wooden frames expand and {{0}} subtly whenever indoor gallery humidity shifts across seasons. Conservators monitor sealed display cases tightly to {{1}} delicate pigment layers from {{2}} off aging canvas surfaces during dry winter {{3}} months.',
    answers: ['contract', 'prevent', 'flaking', 'heating'],
    explanationId:
      'Pasangan antonim: "expand and contract", lalu "prevent ... from flaking" + "heating".'
  },
  {
    id: 'fibl-11',
    taskCode: 'FIB-L',
    title: 'Grid-Scale Lithium Battery Stations',
    difficulty: 'lanjut',
    topic: 'Electrical Engineering',
    audioText:
      'Utility-scale battery parks store surplus wind electricity generated overnight and inject instant power within milliseconds whenever transmission lines fluctuate. Rapid frequency stabilization prevents cascading blackouts across industrial grids while gradually displacing older fossil-fuel peaking generators.',
    displayTemplate:
      'Utility-scale battery parks store surplus wind electricity {{0}} overnight and inject instant power within milliseconds whenever transmission lines {{1}}. Rapid frequency stabilization prevents cascading blackouts across industrial grids while gradually {{2}} older fossil-fuel peaking {{3}}.',
    answers: ['generated', 'fluctuate', 'displacing', 'generators'],
    explanationId:
      'Cek participle "-ed" pada "generated", ejaan "fluctuate", serta jamak "generators".'
  },
  {
    id: 'fibl-12',
    taskCode: 'FIB-L',
    title: 'Acoustic Cameras in Urban Wildlife Research',
    difficulty: 'lanjut',
    topic: 'Bioacoustics',
    audioText:
      'Ecologists studying nocturnal urban bats deploy ultrasonic microphones paired with automated frequency spectrograms along city parklands. Analyzing high-pitched echolocation pulses reveals which tree species offer productive insect foraging corridors without disturbing sleeping animals.',
    displayTemplate:
      'Ecologists studying {{0}} urban bats deploy ultrasonic microphones paired with automated frequency spectrograms along city parklands. Analyzing high-pitched echolocation {{1}} reveals which tree species offer {{2}} insect foraging corridors without {{3}} sleeping animals.',
    answers: ['nocturnal', 'pulses', 'productive', 'disturbing'],
    explanationId:
      'Perhatikan ejaan "nocturnal", jamak "pulses", serta bentuk "-ing" setelah preposisi "without disturbing".'
  },

  // ================= HIGHLIGHT CORRECT SUMMARY (8) =================
  {
    id: 'hcs-01',
    taskCode: 'HCS',
    title: 'Fermented Foods and Gut Microbiome Diversity',
    difficulty: 'dasar',
    topic: 'Nutrition',
    audioText:
      'Dietary scientists examining traditional cuisines across East Asia and Europe have paid close attention to fermented foods such as yogurt, kimchi, and sourdough bread. During natural fermentation, helpful bacteria break down complex sugars and produce organic acids that help preserve food safely. Clinical feeding studies suggest eating modest daily portions of fermented dishes alongside fibre-rich vegetables encourages greater microbial diversity in the digestive tract and may reduce low-grade inflammation.',
    options: [
      'Fermented foods contain harmful bacteria that prevent humans from digesting vegetables safely.',
      'Evidence suggests combining moderate portions of fermented foods with fibre-rich vegetables increases gut microbe diversity and may lower mild inflammation.',
      'Nutritionists warn people outside Europe to avoid yogurt and sourdough bread because they lack natural sugars.',
      'Short-term fasting without vegetables or dairy is the fastest way to preserve fresh ingredients at home.'
    ],
    correctIndex: 1,
    explanationId:
      'Opsi 0 & 3 bertolak belakang dengan audio, Opsi 2 mengarang larangan yang tidak disebutkan. Opsi 1 merangkum isi audio secara tepat.'
  },
  {
    id: 'hcs-02',
    taskCode: 'HCS',
    title: 'Bilingualism and Cognitive Flexibility',
    difficulty: 'menengah',
    topic: 'Neuroscience',
    audioText:
      'Early educational psychologists worried that raising children with two languages would confuse vocabulary development and slow academic progress. Modern cognitive research tells a different story: regularly switching between two language systems trains attention networks in the prefrontal cortex. While bilingual children may initially split vocabulary across both tongues, adults who actively maintain two or more languages often show stronger task-switching control later in life.',
    options: [
      'Modern cognitive testing confirms early fears that speaking two languages slows brain development permanently.',
      'Research indicates that managing two languages exercises attention circuits and supports stronger task-switching control over a lifetime.',
      'Adults should stop using their second language before age thirty to protect memory speed.',
      'Memorizing dictionary pages silently is more effective than speaking two languages with family members.'
    ],
    correctIndex: 1,
    explanationId:
      'Opsi 0 membalik kesimpulan penelitian modern, Opsi 2 & 3 menambahkan klaim fiktif. Opsi 1 menangkap poin utama audio dengan akurat.'
  },
  {
    id: 'hcs-03',
    taskCode: 'HCS',
    title: 'Why Wind Turbines Have Three Blades',
    difficulty: 'menengah',
    topic: 'Engineering',
    audioText:
      'Have you ever wondered why nearly every modern electricity-generating wind turbine has exactly three blades rather than two or five? Engineers explain that adding more blades increases torque at low speeds but also adds heavy weight, extra manufacturing cost, and air drag that slows rotation. Conversely, a two-bladed turbine is lighter yet suffers jarring vibration forces whenever it turns to face shifting winds. Three blades strike the ideal engineering balance between smooth stability, aerodynamic efficiency, and cost.',
    options: [
      'Modern wind turbines use five blades whenever coastal winds blow slowly because weight has no effect on rotation speed.',
      'Engineers choose three-bladed wind turbines because two blades cause unstable vibrations while four or more add unnecessary weight, drag, and cost, making three the best balance.',
      'Two-bladed turbines are widely preferred by power companies because they rotate smoothly without any vibration.',
      'Wind turbine manufacturers originally picked three blades purely for visual symmetry rather than aerodynamic reasons.'
    ],
    correctIndex: 1,
    explanationId:
      'Opsi 1 menangkap seluruh perbandingan antara 2 bilah, >3 bilah, dan mengapa 3 bilah menjadi keseimbangan terbaik.'
  },
  {
    id: 'hcs-04',
    taskCode: 'HCS',
    title: 'Public Transit Punctuality vs Speed',
    difficulty: 'dasar',
    topic: 'Transport',
    audioText:
      'Transport surveys often surprise city mayors: commuters care more about predictable arrival times than top train speeds. A bus that reliably arrives every ten minutes allows workers to plan transfers calmly, whereas a slightly faster route that unpredictably runs twenty minutes late forces people to leave home absurdly early or return to private cars. Investing in dedicated bus lanes and traffic-signal priority delivers better ridership gains than buying faster engines.',
    options: [
      'Commuters prefer trains with high top speeds even if delays happen unpredictably every morning.',
      'Mayors should replace all urban buses with faster private cars to reduce morning transfer stress.',
      'Surveys show commuters value schedule reliability over sheer speed, suggesting dedicated bus lanes and signal priority attract more riders than faster vehicles alone.',
      'Dedicated bus lanes cost ten times more than building underground train lines in every surveyed city.'
    ],
    correctIndex: 2,
    explanationId:
      'Opsi 2 merangkum inti riset (reliabilitas > kecepatan puncak) dan implikasi kebijakannya (jalur khusus bus & prioritas lampu lalu lintas).'
  },
  {
    id: 'hcs-05',
    taskCode: 'HCS',
    title: 'How Libraries Preserve Acidic Paper Books',
    difficulty: 'lanjut',
    topic: 'Archival Science',
    audioText:
      'Ironically, books printed in the 1850s often survive in better condition today than paperbacks published in the 1970s. When paper mills switched from cotton rags to cheap wood pulp during the late nineteenth century, residual acid inside the wood slowly yellowed pages and made them brittle within decades. Modern conservationists now de-acidify valuable twentieth-century volumes with gentle alkaline sprays and digitize fragile texts before pages crumble.',
    options: [
      'Cotton-rag books from the 1850s decay much faster than modern wood-pulp paperbacks from the 1970s.',
      'Switching to wood-pulp paper made twentieth-century books brittle from internal acid, prompting archivists to preserve them via alkaline de-acidification and digitization.',
      'Libraries throw away all paperbacks printed after 1970 because alkaline sprays turn paper completely black.',
      'Modern publishers have returned to making every novel strictly from expensive cotton rags.'
    ],
    correctIndex: 1,
    explanationId:
      'Opsi 1 merangkum penyebab kerusakan buku abad ke-20 (asam pada bubur kayu) serta dua metode pelestariannya.'
  },
  {
    id: 'hcs-06',
    taskCode: 'HCS',
    title: 'Why Some Plants Bloom Only After Bushfires',
    difficulty: 'dasar',
    topic: 'Botany',
    audioText:
      'Walk across an Australian eucalyptus woodland months after a mild bushfire and fresh green shoots cover the blackened ground. Several native wildflowers hold tough dormant seeds underground for years until intense heat or chemical compounds in wood smoke signal that overhead shade canopies have opened. Once sunlit ash enriches the soil with minerals and competing weeds are cleared, smoke-activated seedlings race upward before taller shrubs reclaim the light.',
    options: [
      'Bushfires destroy every underground Australian seed permanently so woodlands never grow back.',
      'Many native woodland plants keep dormant seeds underground until bushfire heat or smoke compounds trigger germination in sunny, nutrient-rich ash soil.',
      'Wildflowers only bloom indoors when watered with dark wood smoke every morning.',
      'Eucalyptus trees prevent wildflowers from absorbing winter rain after fires pass.'
    ],
    correctIndex: 1,
    explanationId:
      'Opsi 1 merangkum mekanisme biji dorman terpicu panas/asap kebakaran serta tumbuhnya saat kanopi terbuka dan tanah kaya abu mineral.'
  },
  {
    id: 'hcs-07',
    taskCode: 'HCS',
    title: 'Time Perception and Novel Experiences',
    difficulty: 'menengah',
    topic: 'Psychology',
    audioText:
      'Adults frequently remark that summer holidays seemed endless during childhood yet whole working months fly past almost unnoticed at age forty. Psychologists studying retrospective time perception explain that memory density shapes how long past periods feel. When every weekday repeats identical commutes, desks, and screens, the brain compresses similar days into thin summaries. Travelling somewhere unfamiliar or mastering a tricky recipe forces the mind to encode rich fresh details, stretching our memory of time afterward.',
    options: [
      'Time passes faster at age forty strictly because clocks run slightly ahead after summer.',
      'Our retrospective sense of time depends on memory density: routine workdays blur into short summaries, whereas novel experiences store rich details that make periods feel longer.',
      'Psychologists advise office workers to repeat identical daily commutes so their years feel much longer.',
      'Children remember less during school holidays because their attention spans cannot record novel sights.'
    ],
    correctIndex: 1,
    explanationId:
      'Opsi 1 menangkap kontras rutinitas berulang vs pengalaman baru yang menyimpan lebih banyak detail memori.'
  },
  {
    id: 'hcs-08',
    taskCode: 'HCS',
    title: 'Lightweight Packaging and Freight Emissions',
    difficulty: 'lanjut',
    topic: 'Supply Chain',
    audioText:
      'Glass beverage bottles are celebrated because glass melts down infinitely without losing purity, yet sustainability analysts note glass weighs up to ten times more than thin aluminium cans or recycled PET cartons. Hauling heavy glass crates across interstate highways forces diesel delivery trucks to burn substantially extra fuel per litre of juice transported. Switching regional beverages into lighter recyclable cans combined with high-rate deposit return schemes often lowers total lifecycle carbon emissions overall.',
    options: [
      'Heavy glass bottles burn far less highway diesel fuel per beverage litre than lightweight cans.',
      'Because heavy glass packaging raises transport fuel consumption, lighter recyclable containers paired with high return rates can cut total freight lifecycle emissions.',
      'Aluminium cans cannot be recycled once empty juice cartons reach interstate depots.',
      'Supply chain analysts recommend delivering every drink inside thick unrecyclable wooden crates.'
    ],
    correctIndex: 1,
    explanationId:
      'Opsi 1 meringkas trade-off bobot kaca pada emisi angkut vs wadah ringan yang didaur ulang lewat skema deposit.'
  },

  // ================= MULTIPLE CHOICE SINGLE ANSWER LISTENING (8) =================
  {
    id: 'mcsal-01',
    taskCode: 'MCSA-L',
    title: 'Everyday Staff Habits and Data Security',
    difficulty: 'dasar',
    topic: 'Cybersecurity',
    audioText:
      'Online security incidents now affect small clinics, farms, and retail shops just as often as multinational banks. Many owners assume buying expensive firewall hardware guarantees safety while neglecting basic daily habits. Yet security investigators consistently report that most breaches start when a rushed employee opens a fake invoice attachment or reuses an obvious password. Training staff to follow simple verification steps and use unique passphrases blocks most common threats.',
    question: 'Which sentence best summarises the recording?',
    options: [
      'Small rural businesses never face online security risks.',
      'Companies must buy the most expensive firewall hardware available.',
      'Only software engineers should be allowed to open office emails.',
      'Teaching staff to follow simple security habits prevents most common cyber incidents.'
    ],
    correctIndex: 3,
    explanationId:
      'Fokus pembicara ada di kalimat akhir bahwa melatih staf mengikuti kebiasaan sederhana mencegah sebagian besar serangan.'
  },
  {
    id: 'mcsal-02',
    taskCode: 'MCSA-L',
    title: 'How Deep-Sea Organisms Produce Bioluminescence',
    difficulty: 'menengah',
    topic: 'Marine Biology',
    audioText:
      'Below two hundred metres in the open ocean, sunlight fades quickly into near-total darkness. Many deep-sea fish, squid, and jellyfish survive there by generating their own blue-green light through a chemical reaction called bioluminescence. Rather than wasting energy on bright white illumination, marine organisms release controlled flashes to attract prey, startle predators away, or blend with faint overhead light when viewed from beneath.',
    question: 'Why do many deep-sea organisms rely on blue-green bioluminescence?',
    options: [
      'To warm freezing ocean currents around coral reefs.',
      'To aid survival by luring prey, deterring predators, or camouflaging from below.',
      'To absorb extra sunlight at two hundred metres depth.',
      'To dry out their outer scales before swimming upward.'
    ],
    correctIndex: 1,
    explanationId:
      'Pembicara menjelaskan cahaya biru-hijau digunakan untuk menarik mangsa, mengejutkan predator, atau berkamuflase dari bawah.'
  },
  {
    id: 'mcsal-03',
    taskCode: 'MCSA-L',
    title: 'Choosing a Neighbourhood Cafe Location',
    difficulty: 'dasar',
    topic: 'Small Business',
    audioText:
      'When opening a small specialty coffee shop, first-time owners often assume the busiest downtown intersection guarantees success. However, astronomical street-corner rents can swallow daily profits before a cafe builds loyal regulars. Experienced hospitality founders point out that a quieter side street near an office cluster or train stop, paired with lower rent and consistent morning service, frequently stays profitable far longer.',
    question: 'What is the speaker’s main advice to new cafe owners?',
    options: [
      'Always rent the most expensive corner on a busy main street.',
      'Consider a lower-rent side street near commuter foot traffic rather than chasing costly prime corners.',
      'Avoid serving morning commuters because they buy fewer drinks.',
      'Keep cafe menus complex with over fifty food items.'
    ],
    correctIndex: 1,
    explanationId:
      'Pembicara menasihati agar tidak terjebak sewa mahal di persimpangan utama, melainkan memilih jalan samping yang terjangkau namun dekat pekerja/stasiun.'
  },
  {
    id: 'mcsal-04',
    taskCode: 'MCSA-L',
    title: 'Acoustic Shadows in Concert Halls',
    difficulty: 'lanjut',
    topic: 'Architecture',
    audioText:
      'Designing a world-class symphony hall requires balancing warm reverberation with crisp clarity so quiet flute notes reach the back balcony cleanly. Architects used to copy famous nineteenth-century rectangular shoebox halls without fully understanding why they sounded rich. Today, acoustic engineers build scaled wooden models and test sound reflections digitally so balconies do not create dead zones where music sounds flat.',
    question: 'Why do modern acoustic engineers test scaled models and digital simulations?',
    options: [
      'To make concert halls larger than outdoor sports stadiums.',
      'To ensure sound reaches every seat cleanly without creating dull dead zones under balconies.',
      'To eliminate all reverberation inside classical music venues.',
      'To prove nineteenth-century halls had poor sound quality.'
    ],
    correctIndex: 1,
    explanationId:
      'Tujuannya menghindari "dead zones" agar suara jernih sampai ke seluruh kursi termasuk balkon belakang.'
  },
  {
    id: 'mcsal-05',
    taskCode: 'MCSA-L',
    title: 'Short Breaks During Study Sessions',
    difficulty: 'dasar',
    topic: 'Learning',
    audioText:
      'Many learners believe pushing through four straight hours of textbook reading demonstrates strong discipline. Yet cognitive focus typically drops sharply after forty-five minutes of continuous concentration. Taking a genuine five-minute break away from screens, such as stretching or looking out a window, restores mental alertness far better than checking news feeds during a pause.',
    question: 'What does the speaker imply about checking news feeds during study breaks?',
    options: [
      'It refreshes attention just as effectively as stretching.',
      'It prevents the brain from resting as well as stepping away from screens does.',
      'It is essential after every four hours of reading.',
      'It helps students memorize textbook dates faster.'
    ],
    correctIndex: 1,
    explanationId:
      'Istirahat jauh dari layar memulihkan fokus jauh lebih baik daripada mengecek feed berita.'
  },
  {
    id: 'mcsal-06',
    taskCode: 'MCSA-L',
    title: 'Why Bees Avoid Rainy Afternoon Flights',
    difficulty: 'dasar',
    topic: 'Entomology',
    audioText:
      'Honeybee colonies regulate nectar foraging carefully around shifting barometric pressure and air moisture. Research hives tracked near stormy meadows showed worker bees rush back to shelters early before heavy raindrops fall. Even light drizzle cools delicate flight muscles rapidly and weighs down thin wings, costing far more sugar energy than a damp flower trip provides.',
    question: 'Why do worker bees hurry back to the hive before rain begins?',
    options: [
      'Rainwater washes all pollen off every shelter.',
      'Wet wings and cold flight muscles waste excessive energy compared with the nectar gained.',
      'Bees sleep throughout the entire sunny afternoon.',
      'Barometric sensors break inside meadows during light drizzle.'
    ],
    correctIndex: 1,
    explanationId:
      'Kalimat penutup menyatakan gerimis mendinginkan otot terbang dan memberatkan sayap sehingga terlalu boros energi.'
  },
  {
    id: 'mcsal-07',
    taskCode: 'MCSA-L',
    title: 'Acoustic Testing Inside Ancient Stone Theatres',
    difficulty: 'menengah',
    topic: 'Acoustics',
    audioText:
      'Tourists visiting the ancient open-air amphitheatre at Epidaurus in Greece are routinely amazed that a soft coin drop onstage remains audible sixty rows away in the upper bleachers. Modern acoustic measurements revealed that stepped limestone seats act as natural frequency filters: their spaced ridges scatter noisy low-frequency crowd murmurs while bouncing high-clarity human voice frequencies cleanly upward toward every listener.',
    question: 'What explains why voices carry clearly to the back rows of the ancient theatre?',
    options: [
      'Hidden bronze loudspeakers sit beneath the upper bleachers.',
      'Stepped limestone rows filter out low-frequency background rumble while reflecting clear voice tones upward.',
      'Tourists are forbidden from sitting near the front sixty rows.',
      'Strong ocean winds push whispers straight into every listener’s microphone.'
    ],
    correctIndex: 1,
    explanationId:
      'Pengukuran akustik menunjukkan susunan batu kapur bertingkat menyaring dengung frekuensi rendah dan memantulkan suara vokal dengan jernih.'
  },
  {
    id: 'mcsal-08',
    taskCode: 'MCSA-L',
    title: 'Limits of Pure Wind Power Without Grid Storage',
    difficulty: 'lanjut',
    topic: 'Energy Systems',
    audioText:
      'Coastal wind farms generate remarkably cheap electricity whenever steady sea breezes spin turbine blades across open ridges. However, grid operators sometimes instruct operators to curtail wind output temporarily during mild sunny weekends when supply exceeds regional factory demand. Expanding interstate transmission interconnectors and pumped hydro storage enables surplus windy hours to charge inland reservoirs instead of wasting clean power.',
    question: 'What problem occurs when coastal wind output exceeds weekend demand without storage?',
    options: [
      'Operators must temporarily cut back turbine generation, wasting potential clean energy.',
      'Grid operators convert all transmission towers into diesel generators.',
      'Pumped hydro dams overflow onto coastal wind ridges.',
      'Regional factories refuse to use electricity on windy Mondays.'
    ],
    correctIndex: 0,
    explanationId:
      'Istilah "curtail wind output" berarti memangkas produksi turbin sementara sehingga energi bersih terbuang.'
  },

  // ================= SELECT MISSING WORD (8) =================
  {
    id: 'smw-01',
    taskCode: 'SMW',
    title: 'Preventive Maintenance in Factory Operations',
    difficulty: 'dasar',
    topic: 'Operations Management',
    audioTextBeforeBeep:
      'Factories under tight delivery deadlines are often tempted to skip routine equipment servicing so assembly lines never stop turning. At first, avoiding downtime looks like an easy way to save hours and meet weekly quotas. However, industrial engineers warn that worn bearings and unlubricated motors eventually fail during peak orders, triggering much longer emergency shutdowns. Experienced plant managers protect both reliability and budgets through regular',
    missingPhrase: 'scheduled inspections',
    options: [
      'cancelling weekly orders',
      'hiring overnight security',
      'scheduled inspections',
      'doubling machine speeds'
    ],
    correctIndex: 2,
    explanationId:
      'Paragraf menekankan pentingnya perawatan rutin agar mesin tidak rusak mendadak saat jam sibuk, sehingga frasa penutupnya adalah "scheduled inspections".'
  },
  {
    id: 'smw-02',
    taskCode: 'SMW',
    title: 'Structured Agendas in Remote Team Meetings',
    difficulty: 'dasar',
    topic: 'Workplace Communication',
    audioTextBeforeBeep:
      'Video calls allow distributed teams across different time zones to coordinate daily projects without costly travel. Still, employees frequently complain that back-to-back online meetings drift off topic and drag well past their closing time. Productivity coaches note that participants arrive far more focused when organisers clarify key decisions and time limits in advance by',
    missingPhrase: 'sharing a brief agenda',
    options: [
      'muting every participant',
      'sharing a brief agenda',
      'recording longer lectures',
      'removing shared documents'
    ],
    correctIndex: 1,
    explanationId:
      'Kalimat sebelum beep menjelaskan pentingnya menentukan keputusan inti dan batas waktu sebelum rapat dimulai -> "sharing a brief agenda".'
  },
  {
    id: 'smw-03',
    taskCode: 'SMW',
    title: 'Rainforest Canopy Biodiversity',
    difficulty: 'menengah',
    topic: 'Ecology',
    audioTextBeforeBeep:
      'Visitors walking along a shaded rainforest trail see giant tree trunks and damp ferns, yet surprisingly few colourful birds or monkeys at eye level. Most tropical wildlife lives thirty metres overhead in the sunlit upper canopy, where abundant fruit, flowers, and warm breezes create an aerial ecosystem. Because climbing tall slippery trees is hazardous, biologists used to know far less about canopy insects until engineers built elevated walkways and',
    missingPhrase: 'research towers',
    options: [
      'underground tunnels',
      'research towers',
      'desert fences',
      'deep submarines'
    ],
    correctIndex: 1,
    explanationId:
      'Untuk meneliti tajuk pohon setinggi 30 meter di atas tanah, ilmuwan membutuhkan jalan layang dan "research towers" (menara riset).'
  },
  {
    id: 'smw-04',
    taskCode: 'SMW',
    title: 'Bicycle Helmets and Speed',
    difficulty: 'menengah',
    topic: 'Safety',
    audioTextBeforeBeep:
      'When city councils introduce bike-share stations, debate quickly follows over whether adult riders should be legally required to wear helmets. Supporters stress that helmets sharply reduce severe head injuries during falls or collisions. On the other hand, some transport planners worry that strict helmet fines deter casual tourists from hopping onto shared bikes for short five-minute errands, which could unintentionally lower',
    missingPhrase: 'cycling participation',
    options: [
      'cycling participation',
      'helmet prices',
      'hospital budgets',
      'traffic jams'
    ],
    correctIndex: 0,
    explanationId:
      'Denda wajib helm dikhawatirkan membuat turis enggan meminjam sepeda berbagi, sehingga menurunkan jumlah pesepeda ("cycling participation").'
  },
  {
    id: 'smw-05',
    taskCode: 'SMW',
    title: 'Saving Energy in Older Homes',
    difficulty: 'dasar',
    topic: 'Housing',
    audioTextBeforeBeep:
      'Homeowners wanting to slash winter heating bills often think first about installing expensive solar panels on the roof. Yet energy auditors frequently find that half a house’s warmth escapes silently through uninsulated attic ceilings and tiny gaps around wooden window frames. Before purchasing costly new appliances, sealing drafts and adding thick roof insulation usually offers a much faster',
    missingPhrase: 'financial return',
    options: [
      'weather forecast',
      'financial return',
      'electricity blackout',
      'noise complaint'
    ],
    correctIndex: 1,
    explanationId:
      'Menutup celah angin dan insulasi atap biayanya lebih murah daripada panel surya sehingga memberi pengembalian biaya ("financial return") lebih cepat.'
  },
  {
    id: 'smw-06',
    taskCode: 'SMW',
    title: 'Emergency Kits Inside Remote Hiking Packs',
    difficulty: 'dasar',
    topic: 'Outdoor Safety',
    audioTextBeforeBeep:
      'Clear blue skies at trailheads often tempt day hikers into packing only a light jacket and a single water bottle. However, mountain weather shifts dramatically within twenty minutes once high ridge clouds roll across sunlit passes. Park rangers remind every visitor heading onto alpine loops to pack an insulated foil blanket, waterproof map, and extra snacks to handle unexpected',
    missingPhrase: 'weather changes',
    options: [
      'traffic lights',
      'weather changes',
      'shopping discounts',
      'hotel bookings'
    ],
    correctIndex: 1,
    explanationId:
      'Paragraf membahas cuaca pegunungan yang berubah drastis dalam 20 menit, sehingga perlengkapan darurat disiapkan untuk "weather changes".'
  },
  {
    id: 'smw-07',
    taskCode: 'SMW',
    title: 'Label Clarity on Curbside Recycling Bins',
    difficulty: 'menengah',
    topic: 'Waste Management',
    audioTextBeforeBeep:
      'Many enthusiastic residents drop greasy pizza boxes or tangled garden hoses into household recycling bins hoping facilities will sort them out later. Unfortunately, contaminated items spoil entire truckloads of clean cardboard and force recycling plants to dump valuable bales into landfill. Clear picture stickers printed right on bin lids showing strictly accepted containers help councils improve',
    missingPhrase: 'sorting accuracy',
    options: [
      'parking fines',
      'plastic production',
      'sorting accuracy',
      'highway congestion'
    ],
    correctIndex: 2,
    explanationId:
      'Stiker gambar item yang diterima di tutup tempat sampah bertujuan meningkatkan ketepatan pemilahan -> "sorting accuracy".'
  },
  {
    id: 'smw-08',
    taskCode: 'SMW',
    title: 'Checking Sources Before Sharing Breaking News',
    difficulty: 'lanjut',
    topic: 'Media Literacy',
    audioTextBeforeBeep:
      'During breaking natural disasters or crowded public protests, dramatic video clips spread across social feeds within seconds of filming. Yet hurried commenters frequently repost old footage recorded years earlier in entirely different countries without noticing mismatched street signs. Journalists recommend pausing thirty seconds to verify original timestamps and location landmarks before passing along unconfirmed',
    missingPhrase: 'social posts',
    options: [
      'weather forecasts',
      'library fines',
      'social posts',
      'flight tickets'
    ],
    correctIndex: 2,
    explanationId:
      'Konteks membahas klip video di media sosial yang sering salah konteks, jadi wartawan menyarankan verifikasi sebelum membagikan "social posts".'
  },

  // ================= HIGHLIGHT INCORRECT WORDS (10) =================
  // Word counts between spokenText and displayText MUST match 1-to-1!
  {
    id: 'hiw-01',
    taskCode: 'HIW',
    title: 'Lighting Brightness and Office Alertness',
    difficulty: 'dasar',
    topic: 'Psychology',
    spokenText:
      'Workplace lighting shapes employee alertness and afternoon comfort in two distinct ways. First, bright daylight near windows regulates our internal sleep clock so staff feel awake during morning briefings. Second, warm softer lamps in quiet lounges encourage relaxed conversation after demanding meetings. One office experiment found that teams seated under balanced natural light completed spreadsheet audits noticeably faster and made fewer errors than colleagues working under dim flickering tubes.',
    displayText:
      'Workplace lighting shapes employee focus and afternoon comfort in two distinct ways. First, dim daylight near windows regulates our internal sleep clock so staff feel awake during morning briefings. Second, warm softer lamps in busy lounges encourage relaxed conversation after demanding meetings. One office experiment found that teams seated under balanced natural light completed spreadsheet audits noticeably slower and made more errors than colleagues working under dim bright tubes.',
    incorrectWordIndices: [4, 13, 34, 57, 60, 67],
    corrections: {
      4: 'alertness',
      13: 'bright',
      34: 'quiet',
      57: 'faster',
      60: 'fewer',
      67: 'flickering'
    },
    explanationId:
      '6 kata berbeda: focus->alertness, dim->bright, busy->quiet, slower->faster, more->fewer, bright->flickering.'
  },
  {
    id: 'hiw-02',
    taskCode: 'HIW',
    title: 'Memory Recall After Short Naps',
    difficulty: 'menengah',
    topic: 'Neuroscience',
    spokenText:
      'Cognitive researchers have run dozens of memory trials on volunteers learning unfamiliar foreign vocabulary lists, and found they can forecast accurately who retains words overnight. Retention depends heavily on brief restorative rest between study blocks. Participants who took a twenty-minute afternoon nap scored higher on evening recall quizzes than peers who kept scrolling news apps. Brain recordings also confirmed faster neural replay during light sleep.',
    displayText:
      'Cognitive researchers have run dozens of memory trials on volunteers learning familiar foreign vocabulary lists, and found they can forecast accurately who forgets words overnight. Retention depends heavily on long restorative rest between study blocks. Participants who took a twenty-minute afternoon nap scored lower on evening recall quizzes than peers who kept scrolling news apps. Brain recordings also confirmed slower neural replay during deep sleep.',
    incorrectWordIndices: [11, 22, 29, 43, 59, 63],
    corrections: {
      11: 'unfamiliar',
      22: 'retains',
      29: 'brief',
      43: 'higher',
      59: 'faster',
      63: 'light'
    },
    explanationId:
      '6 kata berbeda: familiar->unfamiliar, forgets->retains, long->brief, lower->higher, slower->faster, deep->light.'
  },
  {
    id: 'hiw-03',
    taskCode: 'HIW',
    title: 'Public Gardens and Mental Recovery',
    difficulty: 'dasar',
    topic: 'Health',
    spokenText:
      'Spending twenty minutes walking inside a quiet botanical garden lowers stress hormones significantly more than walking beside busy traffic. Natural greenery gives fatigued attention networks time to rest without demanding constant alerts from traffic lights or shop signs. Urban clinics now encourage patients recovering from burnout to schedule brief outdoor walks every weekday morning.',
    displayText:
      'Spending twenty minutes sitting inside a quiet botanical garden lowers stress hormones significantly less than walking beside busy traffic. Natural greenery gives fatigued attention networks time to work without demanding constant alerts from traffic lights or street signs. Rural clinics now encourage patients recovering from burnout to cancel brief outdoor walks every weekday morning.',
    incorrectWordIndices: [3, 13, 27, 36, 38, 47],
    corrections: {
      3: 'walking',
      13: 'more',
      27: 'rest',
      36: 'shop',
      38: 'Urban',
      47: 'schedule'
    },
    explanationId:
      '6 kata berbeda: sitting->walking, less->more, work->rest, street->shop, Rural->Urban, cancel->schedule.'
  },
  {
    id: 'hiw-04',
    taskCode: 'HIW',
    title: 'How Penguins Stay Warm',
    difficulty: 'dasar',
    topic: 'Zoology',
    spokenText:
      'Emperor penguins survive harsh Antarctic blizzards where temperatures plunge well below minus forty degrees Celsius. Beneath their sleek outer plumage lies a dense layer of insulating fat that prevents vital body heat from escaping into icy winds. During fierce storms, thousands of birds huddle tightly together and steadily rotate positions so every individual shares warmth.',
    displayText:
      'Emperor penguins survive mild Antarctic blizzards where temperatures plunge well below minus forty degrees Celsius. Beneath their thick outer plumage lies a thin layer of insulating fat that prevents vital body heat from entering into icy winds. During calm storms, thousands of birds huddle loosely together and steadily rotate positions so every individual shares warmth.',
    incorrectWordIndices: [3, 17, 22, 33, 38, 44],
    corrections: {
      3: 'harsh',
      17: 'sleek',
      22: 'dense',
      33: 'escaping',
      38: 'fierce',
      44: 'tightly'
    },
    explanationId:
      '6 kata berbeda: mild->harsh, thick->sleek, thin->dense, entering->escaping, calm->fierce, loosely->tightly.'
  },
  {
    id: 'hiw-05',
    taskCode: 'HIW',
    title: 'Early Printing Presses in Europe',
    difficulty: 'menengah',
    topic: 'History',
    spokenText:
      'Before movable metal type spread across fifteenth-century Europe, scribes copied individual books painstakingly by hand over many months. Once mechanical printing presses lowered production costs dramatically, pamphlets and scientific manuals reached ordinary townspeople in unprecedented numbers. Wider access to affordable printed pages accelerated literacy rates and sparked lively debate across universities.',
    displayText:
      'Before movable wooden type spread across fifteenth-century Europe, scribes copied individual books carelessly by hand over many months. Once mechanical printing presses raised production costs dramatically, pamphlets and scientific journals reached ordinary townspeople in unprecedented numbers. Wider access to affordable printed books accelerated literacy rates and halted lively debate across universities.',
    incorrectWordIndices: [2, 12, 22, 29, 41, 46],
    corrections: {
      2: 'metal',
      12: 'painstakingly',
      22: 'lowered',
      29: 'manuals',
      41: 'pages',
      46: 'sparked'
    },
    explanationId:
      '6 kata berbeda: wooden->metal, carelessly->painstakingly, raised->lowered, journals->manuals, books->pages, halted->sparked.'
  },
  {
    id: 'hiw-06',
    taskCode: 'HIW',
    title: 'Cold Water Swimming Safety',
    difficulty: 'lanjut',
    topic: 'Sports & Safety',
    spokenText:
      'Open-water swimming in coastal bays has grown remarkably popular among morning fitness groups seeking invigorating outdoor exercise. However, entering cold ocean water suddenly triggers an involuntary gasp reflex that can overwhelm unprepared swimmers within seconds. Safety instructors therefore advise newcomers to enter gradually, wear bright silicone caps for visibility, and always swim beside an experienced partner.',
    displayText:
      'Open-water swimming in coastal bays has grown remarkably rare among morning fitness groups seeking invigorating indoor exercise. However, entering warm ocean water suddenly triggers an involuntary gasp reflex that can overwhelm experienced swimmers within seconds. Safety instructors therefore advise newcomers to exit gradually, wear dark silicone caps for visibility, and always swim beside an experienced partner.',
    incorrectWordIndices: [8, 15, 19, 31, 41, 44],
    corrections: {
      8: 'popular',
      15: 'outdoor',
      19: 'cold',
      31: 'unprepared',
      41: 'enter',
      44: 'bright'
    },
    explanationId:
      '6 kata berbeda: rare->popular, indoor->outdoor, warm->cold, experienced->unprepared, exit->enter, dark->bright.'
  },
  {
    id: 'hiw-07',
    taskCode: 'HIW',
    title: 'Rainforest Canopy Rope Bridges',
    difficulty: 'dasar',
    topic: 'Ecology',
    spokenText:
      'Suspension walkways built high among tall rainforest trees let field researchers observe rare birds and climbing plants up close without harming delicate forest floors below.',
    displayText:
      'Suspension walkways built low among tall rainforest trees let field researchers ignore common birds and climbing plants up close without harming delicate forest trails below.',
    incorrectWordIndices: [3, 11, 12, 23],
    corrections: {
      3: 'high',
      11: 'observe',
      12: 'rare',
      23: 'floors'
    },
    explanationId:
      '4 kata berbeda: low->high, ignore->observe, common->rare, trails->floors.'
  },
  {
    id: 'hiw-08',
    taskCode: 'HIW',
    title: 'Early Public Libraries in Industrial Towns',
    difficulty: 'menengah',
    topic: 'History',
    spokenText:
      'During the late nineteenth century, growing industrial cities opened free evening reading rooms so factory mechanics and young apprentices could borrow technical manuals and world literature without paying private club fees.',
    displayText:
      'During the early nineteenth century, growing industrial towns closed free morning reading rooms so factory mechanics and young apprentices could buy technical manuals and world literature without paying private club fees.',
    incorrectWordIndices: [2, 7, 8, 10, 20],
    corrections: {
      2: 'late',
      7: 'cities',
      8: 'opened',
      10: 'evening',
      20: 'borrow'
    },
    explanationId:
      '5 kata berbeda: early->late, towns->cities, closed->opened, morning->evening, buy->borrow.'
  },
  {
    id: 'hiw-09',
    taskCode: 'HIW',
    title: 'Solar-Powered Cold Storage for Farmers',
    difficulty: 'menengah',
    topic: 'Agriculture',
    spokenText:
      'Smallholder vegetable growers living far from national power grids lose substantial harvests before trucks reach wholesale markets. Installing insulated solar cooling rooms beside rural packing sheds keeps fresh tomatoes crisp for extra days and raises household profits.',
    displayText:
      'Smallholder vegetable growers living near from national power grids gain substantial harvests before trucks leave wholesale markets. Installing insulated solar cooling rooms beside rural packing sheds keeps stale tomatoes crisp for fewer days and lowers household profits.',
    incorrectWordIndices: [4, 9, 14, 27, 31, 34],
    corrections: {
      4: 'far',
      9: 'lose',
      14: 'reach',
      27: 'fresh',
      31: 'extra',
      34: 'raises'
    },
    explanationId:
      '6 kata berbeda: near->far, gain->lose, leave->reach, stale->fresh, fewer->extra, lowers->raises.'
  },
  {
    id: 'hiw-10',
    taskCode: 'HIW',
    title: 'Reducing Aircraft Cabin Noise',
    difficulty: 'lanjut',
    topic: 'Aviation',
    spokenText:
      'Acoustic engineers designing modern passenger jets line thin fuselage walls with lightweight porous mats that absorb high-pitched turbine whine before sound reaches seated travellers. Quieter cabin environments measurably lower fatigue on long international flights across time zones.',
    displayText:
      'Acoustic engineers designing ancient passenger jets line thick fuselage walls with heavy porous mats that amplify low-pitched turbine whine before sound reaches standing travellers. Louder cabin environments measurably raise fatigue on long international flights across time zones.',
    incorrectWordIndices: [3, 7, 11, 15, 16, 22, 24, 28],
    corrections: {
      3: 'modern',
      7: 'thin',
      11: 'lightweight',
      15: 'absorb',
      16: 'high-pitched',
      22: 'seated',
      24: 'Quieter',
      28: 'lower'
    },
    explanationId:
      '8 kata berbeda: ancient->modern, thick->thin, heavy->lightweight, amplify->absorb, low-pitched->high-pitched, standing->seated, Louder->Quieter, raise->lower.'
  },

  // ================= WRITE FROM DICTATION (24) =================
  {
    id: 'wfd-01',
    taskCode: 'WFD',
    title: 'Library Reading Room Silence',
    difficulty: 'dasar',
    topic: 'Campus',
    audioText: 'Please turn off mobile phones before entering the quiet reading room.',
    explanationId: 'Perhatikan kata jamak "phones" dan ejaan "entering", "quiet" (jangan tertukar dengan "quite").'
  },
  {
    id: 'wfd-02',
    taskCode: 'WFD',
    title: 'Science Museum Exhibition',
    difficulty: 'dasar',
    topic: 'Education',
    audioText: 'The science museum will open a new exhibition next Wednesday morning.',
    explanationId: 'Cek ejaan "exhibition" dan huruf kapital pada hari "Wednesday".'
  },
  {
    id: 'wfd-03',
    taskCode: 'WFD',
    title: 'Student Feedback Survey',
    difficulty: 'dasar',
    topic: 'University',
    audioText: 'Students are encouraged to complete the course feedback survey online.',
    explanationId: 'Bentuk pasif "are encouraged to complete" dan kata benda majemuk "feedback survey".'
  },
  {
    id: 'wfd-04',
    taskCode: 'WFD',
    title: 'Public Transport Delay',
    difficulty: 'dasar',
    topic: 'Daily Life',
    audioText: 'Heavy rain delayed several regional trains during the morning rush hour.',
    explanationId: 'Perhatikan akhiran lampau "delayed" dan jamak "trains".'
  },
  {
    id: 'wfd-05',
    taskCode: 'WFD',
    title: 'Academic Research Funding',
    difficulty: 'menengah',
    topic: 'Research',
    audioText: 'Government grants support independent research across environmental and medical fields.',
    explanationId: 'Cek jamak "grants" -> "support", serta ejaan "independent" dan "environmental".'
  },
  {
    id: 'wfd-06',
    taskCode: 'WFD',
    title: 'Climate Data Analysis',
    difficulty: 'menengah',
    topic: 'Science',
    audioText: 'Accurate weather records help scientists monitor subtle shifts in global climate.',
    explanationId: 'Perhatikan "Accurate", jamak "records" & "scientists", serta huruf b bisu pada "subtle".'
  },
  {
    id: 'wfd-07',
    taskCode: 'WFD',
    title: 'Assignment Citation Rules',
    difficulty: 'menengah',
    topic: 'Academic',
    audioText: 'Every academic essay must include clear references for all quoted sources.',
    explanationId: 'Jamak "references" dan "sources", serta bentuk pasif "quoted".'
  },
  {
    id: 'wfd-08',
    taskCode: 'WFD',
    title: 'Workshop Registration',
    difficulty: 'dasar',
    topic: 'Campus',
    audioText: 'Early registration guarantees a reserved seat at Friday’s career workshop.',
    explanationId: 'Perhatikan apostrof kepemilikan "Friday\'s" dan kata kerja tunggal "guarantees".'
  },
  {
    id: 'wfd-09',
    taskCode: 'WFD',
    title: 'Healthy Workplace Habits',
    difficulty: 'menengah',
    topic: 'Health',
    audioText: 'Taking regular breaks during computer work reduces eye strain and fatigue.',
    explanationId: 'Subjek gerund "Taking regular breaks" diikuti kata kerja tunggal "reduces".'
  },
  {
    id: 'wfd-10',
    taskCode: 'WFD',
    title: 'Renewable Battery Storage',
    difficulty: 'lanjut',
    topic: 'Technology',
    audioText: 'Modern battery storage allows solar stations to supply electricity after sunset.',
    explanationId: 'Cek ejaan "Modern", "storage", "supply", "electricity", dan "sunset".'
  },
  {
    id: 'wfd-11',
    taskCode: 'WFD',
    title: 'Historical Document Preservation',
    difficulty: 'lanjut',
    topic: 'History',
    audioText: 'Digital archives protect fragile historical documents from permanent physical damage.',
    explanationId: 'Perhatikan jamak "archives" dan "documents", serta ejaan "permanent".'
  },
  {
    id: 'wfd-12',
    taskCode: 'WFD',
    title: 'Effective Team Planning',
    difficulty: 'lanjut',
    topic: 'Workplace',
    audioText: 'Careful preparation before meetings helps colleagues reach practical decisions quickly.',
    explanationId: 'Cek ejaan "preparation", "colleagues", "decisions", dan "quickly".'
  },
  {
    id: 'wfd-13',
    taskCode: 'WFD',
    title: 'Student ID Card Replacement',
    difficulty: 'dasar',
    topic: 'Campus',
    audioText: 'Lost student identification cards can be replaced at reception.',
    explanationId: 'Perhatikan bentuk pasif "can be replaced" dan ejaan "identification".'
  },
  {
    id: 'wfd-14',
    taskCode: 'WFD',
    title: 'Weekend Workshop Schedule',
    difficulty: 'dasar',
    topic: 'Education',
    audioText: 'The photography workshop starts promptly at nine on Saturday morning.',
    explanationId: 'Jangan lupa akhiran "-s" pada kata kerja "starts" dan ejaan "promptly".'
  },
  {
    id: 'wfd-15',
    taskCode: 'WFD',
    title: 'Shared Kitchen Cleanliness',
    difficulty: 'dasar',
    topic: 'Daily Life',
    audioText: 'Please wash and dry all shared kitchen utensils after cooking.',
    explanationId: 'Perhatikan jamak "utensils" serta akhiran "-ing" pada "cooking".'
  },
  {
    id: 'wfd-16',
    taskCode: 'WFD',
    title: 'Public Library Wi-Fi Access',
    difficulty: 'dasar',
    topic: 'Services',
    audioText: 'Visitors may connect to free wireless internet throughout the building.',
    explanationId: 'Perhatikan ejaan "wireless" dan preposisi "throughout".'
  },
  {
    id: 'wfd-17',
    taskCode: 'WFD',
    title: 'Farm Safety Induction',
    difficulty: 'menengah',
    topic: 'Workplace',
    audioText: 'New seasonal workers complete safety training before operating heavy machinery.',
    explanationId: 'Perhatikan jamak "workers" dan ejaan "machinery".'
  },
  {
    id: 'wfd-18',
    taskCode: 'WFD',
    title: 'Climate Graph Interpretation',
    difficulty: 'menengah',
    topic: 'Science',
    audioText: 'Long-term rainfall charts reveal gradual drying trends across inland regions.',
    explanationId: 'Jangan hilangkan "-s" pada "charts", "trends", dan "regions".'
  },
  {
    id: 'wfd-19',
    taskCode: 'WFD',
    title: 'Submitting Late Assignments',
    difficulty: 'menengah',
    topic: 'Administration',
    audioText: 'Written medical certificates are required when requesting short assignment extensions.',
    explanationId: 'Cek jamak "certificates", "extensions", dan huruf ganda "written".'
  },
  {
    id: 'wfd-20',
    taskCode: 'WFD',
    title: 'Public Transport Ticketing',
    difficulty: 'menengah',
    topic: 'Transport',
    audioText: 'Passengers must tap smart travel cards before boarding regional buses.',
    explanationId: 'Perhatikan jamak "passengers", "cards", dan "buses".'
  },
  {
    id: 'wfd-21',
    taskCode: 'WFD',
    title: 'Empirical Research Reliability',
    difficulty: 'lanjut',
    topic: 'Research',
    audioText: 'Independent experiments must be repeatable before scientists accept broad conclusions.',
    explanationId: 'Perhatikan kata "independent", "repeatable", "experiments", dan "conclusions".'
  },
  {
    id: 'wfd-22',
    taskCode: 'WFD',
    title: 'Renewable Storage Capacity',
    difficulty: 'lanjut',
    topic: 'Energy',
    audioText: 'Battery storage capacity determines how reliably wind turbines supply evening grids.',
    explanationId: 'Cek "-s" pada "determines", "turbines", dan "grids", serta adverbia "reliably".'
  },
  {
    id: 'wfd-23',
    taskCode: 'WFD',
    title: 'Urban Biodiversity Corridors',
    difficulty: 'lanjut',
    topic: 'Ecology',
    audioText: 'Continuous green corridors enable small woodland birds to travel safely between parks.',
    explanationId: 'Cek ejaan "continuous", "corridors", dan jamak "birds" & "parks".'
  },
  {
    id: 'wfd-24',
    taskCode: 'WFD',
    title: 'Historical Currency Inflation',
    difficulty: 'lanjut',
    topic: 'Economics',
    audioText: 'Rapid currency inflation significantly reduces everyday purchasing power for fixed salaries.',
    explanationId: 'Perhatikan "significantly", akhiran "-s" pada "reduces", dan "salaries".'
  }
];
