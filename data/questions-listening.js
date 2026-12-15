// 49 Listening questions: SST (5), MCMA-L (5), FIB-L (6), HCS (5), MCSA-L (5), SMW (5), HIW (6), WFD (12).

export const LISTENING_QUESTIONS = [
  // ================= SUMMARIZE SPOKEN TEXT (5) =================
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

  // ================= MULTIPLE CHOICE MULTIPLE ANSWERS LISTENING (5) =================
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

  // ================= FILL IN THE BLANKS LISTENING TYPE IN (6) =================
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

  // ================= HIGHLIGHT CORRECT SUMMARY (5) =================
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

  // ================= MULTIPLE CHOICE SINGLE ANSWER LISTENING (5) =================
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

  // ================= SELECT MISSING WORD (5) =================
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

  // ================= HIGHLIGHT INCORRECT WORDS (6) =================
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

  // ================= WRITE FROM DICTATION (12) =================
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
  }
];
