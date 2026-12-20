// 24 Writing questions: 12 Summarize Written Text (SWT) + 12 Write Essay (WE).

export const WRITING_QUESTIONS = [
  // ================= SUMMARIZE WRITTEN TEXT (12) =================
  {
    id: 'swt-01',
    taskCode: 'SWT',
    title: 'Adapting to Cross-Cultural Workplaces',
    difficulty: 'dasar',
    topic: 'Psychology',
    prompt:
      'Relocating to another country for study or seasonal work often triggers an emotional adjustment curve that surprises first-time travellers. During the opening weeks, newcomers frequently feel energized by unfamiliar neighbourhoods, new cuisines, and meeting colleagues from different backgrounds. Yet as daily errands and language barriers pile up, subtle misunderstandings over workplace etiquette can replace initial excitement with frustration or homesickness.\n\nCross-cultural psychologists describe this transition as a natural learning cycle rather than personal failure. Once newcomers recognize that indirect communication styles, tipping customs, or punctuality expectations simply follow different rules, anxiety gradually fades. Within a few months, most people develop practical routines that blend habits from home with local expectations.\n\nResearchers emphasize three habits that accelerate comfortable adjustment: staying physically active, maintaining regular video calls with supportive friends, and joining local hobby or sports clubs outside working hours to build genuine social confidence.',
    keyPoints: ['adjustment', 'relocating', 'excitement', 'frustration', 'communication', 'routines', 'clubs'],
    explanationId:
      'Gabungkan 3 ide utama dari 3 paragraf menjadi 1 kalimat: fase awal bersemangat lalu muncul kendala budaya, pemahaman aturan lokal yang meredakan cemas, serta 3 kebiasaan untuk mempercepat adaptasi.',
    modelAnswer:
      'Although relocating abroad often shifts from initial excitement to frustration over unfamiliar customs and language barriers, newcomers adapt by learning local expectations and building routines, while regular exercise, staying in touch with friends, and joining local clubs can help them settle sooner.'
  },
  {
    id: 'swt-02',
    taskCode: 'SWT',
    title: 'Chemical Memory in Deciduous Trees',
    difficulty: 'menengah',
    topic: 'Botany',
    prompt:
      'Forest ecologists used to assume that woody plants react purely to immediate weather conditions such as afternoon heat or morning rain. However, long-term field trials across temperate oak and birch forests demonstrate that many trees retain biochemical signals of past droughts and insect attacks well into the following growing season.\n\nWhen caterpillars strip leaves from a branch during early summer, damaged cells release defensive compounds into neighbouring twigs and roots. Even after winter frost strips every remaining leaf, surviving buds store subtle chemical markers that alter gene expression the next spring, causing emerging foliage to grow thicker and taste more bitter to hungry pests.\n\nThis physiological lag offers clear survival advantages in unpredictable climates: trees prepare stronger defences quickly without wasting energy maintaining toxic compounds during peaceful years when insects are scarce.',
    keyPoints: ['trees', 'droughts', 'insect', 'chemical', 'buds', 'foliage', 'defences', 'energy'],
    explanationId:
      'Fokus pada temuan bahwa pohon menyimpan penanda kimia dari serangan hama/kekeringan musim sebelumnya untuk menyiapkan pertahanan daun tahun berikutnya secara hemat energi.',
    modelAnswer:
      'Contrary to earlier assumptions that trees respond only to immediate weather, research shows damaged trees store chemical signals in winter buds to produce tougher, pest-resistant leaves the following spring without wasting energy during calm years.'
  },
  {
    id: 'swt-03',
    taskCode: 'SWT',
    title: 'Urban Heat Islands and Reflective Pavements',
    difficulty: 'menengah',
    topic: 'Urban Climate',
    prompt:
      'Dense metropolitan centres often record daytime temperatures three to five degrees higher than surrounding rural landscapes, a phenomenon known as the urban heat island effect. Dark asphalt roads, concrete pavements, and closely packed rooftops absorb solar radiation throughout the afternoon and release trapped warmth slowly after sunset, raising electricity demand for air conditioning.\n\nTo counter rising summer heat, several municipalities have piloted light-coloured reflective coatings on residential streets and parking lots. Early field measurements demonstrate that coated surfaces reflect a substantially larger share of sunlight back into the atmosphere, lowering pavement temperatures by up to ten degrees during peak midday hours.\n\nHowever, urban planners caution that reflective pavements are not a universal solution on their own. In narrow streets lined with glass towers, bounced sunlight can warm pedestrians or nearby building walls, meaning cool pavements work best when paired with street trees that provide direct shade.',
    keyPoints: ['urban heat island', 'asphalt', 'reflective', 'temperatures', 'pedestrians', 'trees', 'shade'],
    explanationId:
      'Rangkum masalah (urban heat island), solusi (lapisan reflektif), dan batasannya (harus dipasangkan dengan pohon peneduh).',
    modelAnswer:
      'Because dark urban surfaces trap solar heat and elevate city temperatures, municipalities are testing reflective street coatings that lower pavement heat, though planners emphasize that these surfaces work best alongside shade trees to protect pedestrians from reflected glare.'
  },
  {
    id: 'swt-04',
    taskCode: 'SWT',
    title: 'Remote Work and Informal Collaboration',
    difficulty: 'dasar',
    topic: 'Workplace',
    prompt:
      'Over the past several years, flexible remote work arrangements have shifted from rare exceptions to permanent policies across many knowledge industries. Employees frequently report higher individual productivity and less stress when they eliminate long daily commutes and gain control over quiet working hours at home.\n\nAt the same time, organizational researchers studying large software and design teams noticed an unexpected trade-off. When staff work predominantly from home, spontaneous five-minute hallway conversations disappear, and communication tends to stay tightly clustered within immediate team members rather than flowing across different departments.\n\nConsequently, many companies are experimenting with structured hybrid schedules, designating two or three shared office days per week specifically for cross-team brainstorming and mentoring new hires while preserving remote days for focused independent work.',
    keyPoints: ['remote work', 'productivity', 'commutes', 'spontaneous', 'departments', 'hybrid', 'brainstorming'],
    explanationId:
      'Fokus pada dua sisi kerja jarak jauh (efisiensi individu vs hilangnya kolaborasi lintas divisi) dan solusi jadwal hybrid.',
    modelAnswer:
      'While remote work boosts individual focus and eliminates commuting stress, it also reduces spontaneous cross-department collaboration, prompting many organizations to adopt structured hybrid schedules that balance quiet home days with shared office brainstorming.'
  },
  {
    id: 'swt-05',
    taskCode: 'SWT',
    title: 'Pollinator Corridors Along Motorways',
    difficulty: 'menengah',
    topic: 'Ecology',
    prompt:
      'Declines in wild bee and butterfly populations pose serious risks to both natural ecosystems and commercial fruit farming, largely due to habitat fragmentation and intensive pesticide use. While conservationists traditionally focus on large nature reserves, roadside grass verges along highways represent thousands of hectares of overlooked land.\n\nRecent ecological trials across Europe replaced frequently mown turf along major roads with native wildflowers. Within just two growing seasons, researchers counted more than twice as many pollinating insects compared with standard manicured grass strips, while local councils saved money by cutting mowing operations from six times a year to once in autumn.\n\nNevertheless, biologists warn that roadside meadows must be designed carefully so tall vegetation never blocks driver visibility at junctions, and planting should stay well back from high-speed lanes where vehicle turbulence can harm delicate insects.',
    keyPoints: ['pollinators', 'roadside', 'wildflowers', 'mowing', 'costs', 'visibility', 'safety'],
    explanationId:
      'Ambil inti dari tiap paragraf: penurunan serangga penyerbuk, manfaat bunga liar di pinggir jalan (ekologi + hemat biaya), dan syarat keselamatan lalu lintas.',
    modelAnswer:
      'Replacing regularly mown roadside grass with native wildflowers supports declining pollinator populations and reduces municipal maintenance costs, provided planners design vegetation carefully to maintain driver visibility and protect insects near fast traffic.'
  },
  {
    id: 'swt-06',
    taskCode: 'SWT',
    title: 'Paper Note-Taking vs Laptop Typing',
    difficulty: 'lanjut',
    topic: 'Education',
    prompt:
      'University lecture halls today are filled with the sound of laptop keyboards as students transcribe spoken explanations almost word for word. Because typing is significantly faster than handwriting, many learners assume digital notes provide a more complete and reliable study archive before exams.\n\nHowever, controlled classroom experiments indicate that speed can undermine deeper learning. Typists often transcribe sentences mechanically without processing the underlying relationships, whereas students writing by hand are forced to listen, filter key ideas, and rephrase concepts in their own abbreviated words.\n\nWhen tested on conceptual application questions a week later, handwritten note-takers consistently outperformed verbatim typists, suggesting that modest cognitive effort during note-taking strengthens comprehension far more effectively than passive transcription.',
    keyPoints: ['laptop', 'verbatim', 'handwriting', 'rephrase', 'conceptual', 'comprehension'],
    explanationId:
      'Soroti perbedaan ketikan verbatim vs tulisan tangan yang memaksa otak memfilter dan memparafrasekan konsep.',
    modelAnswer:
      'Although typing on laptops allows students to record lectures verbatim, handwriting notes forces learners to process and summarize concepts in their own words, resulting in stronger long-term conceptual understanding than passive digital transcription.'
  },
  {
    id: 'swt-07',
    taskCode: 'SWT',
    title: 'Urban Night Markets and Local Micro-Businesses',
    difficulty: 'dasar',
    topic: 'Local Economy',
    prompt:
      'Across many rapidly growing Asian and Australian cities, weekend night markets have evolved from temporary street stalls into vital launchpads for independent food vendors and craft designers. Unlike traditional shopping centre leases that lock tenants into multi-year contracts and steep renovation costs, open-air market pitches allow aspiring entrepreneurs to rent a modest space for a single evening at minimal financial risk.\n\nBecause foot traffic is naturally concentrated along lit pedestrian lanes, new business owners gain instant customer reactions to recipes, pricing, and packaging without buying expensive digital ads. Several popular neighbourhood restaurants actually began as modest two-burner carts testing weekly variations before securing permanent storefronts.\n\nUrban planners emphasize that modest infrastructure support, such as shared wash stations and clean public seating, multiplies these economic gains while transforming empty evening car parks into lively community gathering spaces.',
    keyPoints: ['night markets', 'entrepreneurs', 'minimal risk', 'feedback', 'storefronts', 'community'],
    explanationId:
      'Gabungkan biaya awal rendah di pasar malam, uji pasar langsung dengan pembeli, dan efek sosial saat parkir kosong diaktifkan malam hari.',
    modelAnswer:
      'By offering low-cost stalls without long-term retail leases, urban night markets help aspiring entrepreneurs test products with live crowds and build sustainable storefronts while turning quiet city car parks into lively community spaces.'
  },
  {
    id: 'swt-08',
    taskCode: 'SWT',
    title: 'Rebuilding Oyster Reefs for Coastal Water Clarity',
    difficulty: 'dasar',
    topic: 'Marine Ecology',
    prompt:
      'Long before modern water treatment plants existed, vast natural oyster beds filtered bays and river estuaries along temperate coastlines around the world. A single mature oyster can pump up to fifty litres of cloudy water through its gills in a day, trapping excess algae and suspended silt particles so underwater seagrass beds receive enough sunlight to thrive.\n\nDecades of intensive dredging and coastal runoff wiped out over eighty percent of wild oyster reefs in several major harbours. Without living shellfish reefs, storm runoff lingered longer, leaving coastal waters murkier and deprived of oxygen for juvenile fish.\n\nMarine restoration groups are now partnering with restaurants to recycle discarded oyster shells back into coastal bays, giving young oyster larvae hard limestone surfaces to anchor upon and gradually restoring clearer water.',
    keyPoints: ['oyster reefs', 'filter', 'seagrass', 'dredging', 'recycle shells', 'water clarity'],
    explanationId:
      'Tiga inti utama: peran tiram menyaring air untuk lamun, penyusutan akibat pengerukan, dan daur ulang cangkang untuk pemulihan.',
    modelAnswer:
      'Natural oyster reefs keep bays clear and nourish seagrass by filtering algae and silt, so conservationists are recycling restaurant shells back onto depleted seabeds to rebuild wild colonies and restore marine water quality.'
  },
  {
    id: 'swt-09',
    taskCode: 'SWT',
    title: 'Quiet Coaches on Regional Commuter Trains',
    difficulty: 'menengah',
    topic: 'Public Transport',
    prompt:
      'As rail agencies modernize commuter fleets to compete with highway driving, passenger comfort has shifted beyond seat width to acoustic design. Surveys of daily thirty-minute rail riders frequently reveal that unexpected speakerphone calls and unmuted video clips cause more irritation than crowded aisles during peak hours.\n\nIn response, several metropolitan transit networks designated specific train carriages as quiet zones, marked by soft window decals and brief station announcements requesting headphones and silent device modes. Unlike punitive policing, social norms do most of the enforcement once riders notice passengers reading or resting calmly inside those designated carriages.\n\nTransit evaluations show that preserving quiet carriages costs virtually nothing to implement yet measurably boosts overall rider satisfaction, especially among shift workers catching early morning rest.',
    keyPoints: ['quiet zones', 'speakerphone', 'commuters', 'social norms', 'low cost', 'satisfaction'],
    explanationId:
      'Soroti keluhan suara gawai di kereta, solusi gerbong tenang berbasis norma sosial, dan tingginya kepuasan penumpang tanpa biaya besar.',
    modelAnswer:
      'Designating specific commuter train carriages as quiet zones offers rail operators a nearly cost-free way to reduce noise irritation from phone calls and boost daily passenger satisfaction through gentle social norms.'
  },
  {
    id: 'swt-10',
    taskCode: 'SWT',
    title: 'Right-to-Repair Standards for Consumer Electronics',
    difficulty: 'menengah',
    topic: 'Technology Policy',
    prompt:
      'Over the past two decades, smartphones and slim laptops grew lighter and faster, yet many designs simultaneously abandoned removable battery latches and standard metal screws in favour of industrial adhesives. Consequently, a minor battery wear issue after three years of normal use often costs nearly as much to repair as purchasing an entirely new device.\n\nEnvironmental agencies warn that premature electronics replacement drives one of the fastest-growing hazardous waste streams worldwide, leaching lead and rare metals when discarded carelessly. Consumer advocacy coalitions across Europe and Australia have therefore championed right-to-repair regulations requiring manufacturers to supply spare parts, diagnostic guides, and modular batteries for up to seven years.\n\nEarly industry adopters demonstrate that modular designs extend product lifespans dramatically without preventing slim hardware performance or waterproof sealing.',
    keyPoints: ['adhesives', 'electronic waste', 'right-to-repair', 'spare parts', 'modular', 'lifespans'],
    explanationId:
      'Rangkum penyebab limbah elektronik (lem permanen & baterai sulit diganti) serta solusi regulasi hak perbaikan (spare parts & desain modular).',
    modelAnswer:
      'Because glued electronics force consumers to discard otherwise functional devices over minor battery wear, right-to-repair rules requiring spare parts and modular designs significantly cut global e-waste while keeping modern hardware competitive.'
  },
  {
    id: 'swt-11',
    taskCode: 'SWT',
    title: 'Cool Roof Coatings in Low-Income Neighbourhoods',
    difficulty: 'lanjut',
    topic: 'Climate Adaptation',
    prompt:
      'During severe summer heatwaves, ambient outdoor air inside dense neighbourhoods lacking mature park trees can measure four to six degrees hotter than leafy suburbs only kilometres away. Older rental apartments built with dark gravel roofs absorb solar radiation relentlessly from morning until dusk, driving indoor bedroom temperatures to unsafe levels for elderly residents who cannot afford continuous air conditioning.\n\nPublic health departments in several warm cities launched targeted cool-roof rebates, applying bright elastomeric white coatings that reflect up to eighty percent of incoming sunlight back into the sky. Thermal monitoring inside retrofitted buildings confirmed midday ceiling temperatures falling sharply and overnight indoor cooling occurring hours earlier.\n\nPlanners stress that cool roofs work fastest as an immediate heat shield while slower street tree-planting initiatives take decades to grow tall shade canopies.',
    keyPoints: ['heatwaves', 'dark roofs', 'white coatings', 'reflect sunlight', 'indoor temperatures', 'trees'],
    explanationId:
      'Hubungkan kerentanan apartemen beratap gelap saat gelombang panas, efektivitas cat atap reflektif putih, dan perannya sembari menunggu pohon tumbuh.',
    modelAnswer:
      'Applying reflective white coatings to dark roofs provides vulnerable neighbourhoods an immediate way to lower dangerous indoor heatwave temperatures while longer-term urban tree planting initiatives mature.'
  },
  {
    id: 'swt-12',
    taskCode: 'SWT',
    title: 'Microplastics Shedding from Synthetic Sportswear',
    difficulty: 'lanjut',
    topic: 'Environmental Science',
    prompt:
      'Synthetic textiles such as polyester and nylon revolutionized athletic apparel by wicking sweat rapidly and drying within minutes. However, laboratory wash-cycle testing reveals that a single fleece jacket or pair of running leggings sheds hundreds of thousands of microscopic plastic fibres every time a household washing machine agitates warm water.\n\nBecause municipal sewage screens cannot capture particles thinner than a human hair, vast quantities of synthetic fibres flow into rivers and coastal waters, where tiny crustaceans accidentally ingest them alongside plankton. While clothing brands explore tighter yarn weaves that shed fewer strands, engineering trials show installing external microfibre catch filters on washing machines traps nearly ninety percent of loose fibres before drain water exits home laundry rooms.',
    keyPoints: ['synthetic textiles', 'washing', 'microplastic fibres', 'sewage', 'marine food chain', 'filters'],
    explanationId:
      'Rangkum sumber serat mikroplastik dari pencucian pakaian sintetis, lolosnya ke perairan laut, serta efektivitas filter mesin cuci menangkap 90% serat.',
    modelAnswer:
      'Laundry washing releases huge volumes of microscopic plastic fibres from synthetic clothing into marine ecosystems that sewage plants miss, making dedicated washing machine filters essential to trap ninety percent of shedding strands at home.'
  },

  // ================= WRITE ESSAY (12) =================
  {
    id: 'we-01',
    taskCode: 'WE',
    title: 'Community Sports and Adult Wellbeing',
    difficulty: 'dasar',
    essayType: 'Agree / Disagree',
    topic: 'Health',
    prompt:
      'Regular participation in recreational sport plays a vital role in keeping working adults both physically healthy and mentally fulfilled. To what extent do you agree or disagree? Support your view with reasons and relevant examples.',
    keyPoints: ['sport', 'adult', 'health', 'mentally', 'stress', 'social', 'balance'],
    explanationId:
      'Tentukan sikap jelas di paragraf pembuka, beri 2 paragraf isi (kesehatan fisik/mental + interaksi sosial komunitas), lalu kesimpulan.',
    modelAnswer:
      'In modern sedentary societies, many working adults struggle to stay physically active amid demanding careers. I strongly agree that participating in recreational sport during adulthood is vital for both bodily health and emotional fulfilment, although moderate everyday activities also play a supportive role.\n\nFirst, regular sporting activity directly strengthens cardiovascular health and reduces chronic lifestyle diseases. Long hours spent sitting at desks often trigger back pain, weight gain, and elevated blood pressure. When adults commit to activities such as swimming, cycling, or badminton twice a week, their stamina improves and sleep quality deepens. Furthermore, physical exertion stimulates endorphin release, which lowers work-related stress and improves daily mood.\n\nSecond, adult sport offers valuable social connection that combats isolation. Unlike school years, adulthood offers fewer natural settings to build friendships outside the workplace. Joining a local running club or weekend futsal team encourages teamwork, shared goals, and friendly encouragement. Even so, demanding schedules mean competitive sport is not realistic for everyone, and brisk daily walking can deliver comparable physical benefits for people with limited free time.\n\nIn conclusion, adult participation in sport greatly enhances both physical resilience and mental wellbeing through stress relief and community belonging. Encouraging flexible community sports facilities can therefore help more adults lead healthier, happier lives.'
  },
  {
    id: 'we-02',
    taskCode: 'WE',
    title: 'University Curriculum: Job Readiness vs Broad Education',
    difficulty: 'menengah',
    essayType: 'Discuss Both Views + Opinion',
    topic: 'Education',
    prompt:
      'Some educators argue that university degrees should concentrate primarily on practical skills needed for immediate employment, whereas others believe higher education should foster broader critical thinking and personal growth. Discuss both perspectives and state your opinion.',
    keyPoints: ['university', 'practical', 'employment', 'critical thinking', 'growth', 'balance'],
    explanationId:
      'Bahas kedua pandangan secara adil lalu nyatakan posisi seimbang (kurikulum kerja praktis + keterampilan berpikir kritis jangka panjang).',
    modelAnswer:
      'Universities and colleges face growing debate over their primary mission in a rapidly changing economy. While some argue that higher education should concentrate on direct job readiness, others view it as a foundation for broader civic and personal development. In my view, effective tertiary education must balance practical career training with wider life skills.\n\nSupporters of workplace-focused education emphasize the rising cost of tuition and employer expectations. Graduates who complete internships, industry software training, and applied case studies transition smoothly into their first jobs and achieve financial independence sooner. Without marketable technical skills, students may struggle with underemployment even after earning a degree.\n\nOn the other hand, treating university purely as job training overlooks how quickly specific industries evolve. Many technical tools learned today may become obsolete within a decade. Broader academic training in ethics, critical reasoning, and cross-cultural communication prepares graduates to adapt to unexpected career shifts, evaluate public information responsibly, and collaborate with diverse communities throughout adulthood.\n\nIn conclusion, focusing exclusively on either narrow vocational training or abstract theory leaves graduates underprepared. By embedding practical internships within a curriculum that nurtures critical thinking and communication, tertiary institutions can equip students for both immediate employment and lifelong adaptability.'
  },
  {
    id: 'we-03',
    taskCode: 'WE',
    title: 'Public Investment in Libraries vs Digital Connectivity',
    difficulty: 'menengah',
    essayType: 'Argumentative',
    topic: 'Technology & Society',
    prompt:
      'As information becomes increasingly available online, some argue that local governments should redirect funding from traditional public libraries toward expanding high-speed internet access. To what extent do you agree or disagree?',
    keyPoints: ['libraries', 'internet', 'funding', 'community', 'digital', 'access'],
    explanationId:
      'Tunjukkan bahwa internet memang penting, tetapi perpustakaan modern menyediakan ruang belajar fisik, layanan komunitas, dan akses komputer bagi warga berpenghasilan rendah.',
    modelAnswer:
      'Rapid growth in online resources has prompted some policymakers to question the value of funding physical public libraries. Although expanding affordable broadband internet is crucial in the digital era, I disagree with cutting library budgets because modern libraries remain essential community hubs.\n\nAdmittedly, fast home internet enables residents to read research articles, attend remote classes, and apply for jobs without travelling. In rural districts lacking reliable coverage, improving telecommunications infrastructure clearly deserves priority investment so students are not left behind.\n\nNevertheless, public libraries provide far more than printed books on shelves. For low-income families, migrant workers, and older residents, libraries offer free computer terminals, printing facilities, and quiet study desks that smartphones cannot replace. Moreover, librarians organize literacy workshops, children’s reading hours, and job-application clinics that build face-to-face community trust. Reducing library funding would disproportionately disadvantage citizens who cannot afford private workspaces or home equipment.\n\nIn conclusion, rather than viewing physical libraries and digital connectivity as competing opposites, governments should fund both together. Equipping public libraries with faster broadband and digital training creates inclusive access for every member of society.'
  },
  {
    id: 'we-04',
    taskCode: 'WE',
    title: 'Plastic Packaging Tax vs Consumer Education',
    difficulty: 'menengah',
    essayType: 'Problem / Solution',
    topic: 'Environment',
    prompt:
      'Single-use plastic packaging continues to pollute waterways and landfills worldwide. What are the most effective measures governments and businesses can take to reduce plastic waste?',
    keyPoints: ['plastic', 'packaging', 'governments', 'businesses', 'tax', 'reusable', 'recycling'],
    explanationId:
      'Gunakan struktur Sebab/Masalah singkat -> 2 paragraf solusi konkret (regulasi pemerintah + inovasi bisnis) -> Kesimpulan.',
    modelAnswer:
      'Single-use plastic packaging remains one of the most persistent threats to marine life and urban waste systems. Because convenience drives consumer habits, meaningful reductions require coordinated action from both national regulators and commercial manufacturers.\n\nFirst, governments should introduce financial incentives and clear bans on unnecessary disposable items. Charging a small levy on plastic shopping bags and non-recyclable food containers immediately encourages shoppers to carry reusable alternatives. In addition, strict extended producer responsibility laws force manufacturers to pay toward municipal recycling costs rather than shifting the cleanup burden onto taxpayers.\n\nSecond, businesses must redesign packaging materials and invest in refill infrastructure. Supermarkets can expand bulk-dispensing aisles for dry goods and detergents, while beverage companies can standardize glass or aluminium containers that are far easier to recycle repeatedly. Clearer recycling labels on products also prevent household contamination, which currently causes large batches of collected plastic to end up in landfills.\n\nIn conclusion, public awareness campaigns alone rarely overcome cheap convenience. By combining targeted government levies with practical refill systems and standardized packaging from businesses, societies can steadily shrink plastic pollution.'
  },
  {
    id: 'we-05',
    taskCode: 'WE',
    title: 'Gap Year Work Experience Before University',
    difficulty: 'dasar',
    essayType: 'Advantages / Disadvantages',
    topic: 'Youth & Career',
    prompt:
      'In many countries, young adults choose to work or travel for a year between finishing high school and starting university. Do the advantages of taking a gap year outweigh the disadvantages?',
    keyPoints: ['gap year', 'work', 'travel', 'university', 'maturity', 'momentum'],
    explanationId:
      'Topik yang dekat dengan pengalaman WHV/kerja sebelum kuliah. Bandingkan manfaat (kemandirian, tabungan, kejelasan jurusan) dengan risiko (kehilangan ritme belajar) lalu simpulkan.',
    modelAnswer:
      'Taking a year off to work or travel before entering university has become a popular pathway in many countries. Although pausing formal study carries minor academic risks, I believe the practical and personal advantages clearly outweigh the drawbacks.\n\nOne major concern raised by parents is that students might lose academic momentum after leaving school. Returning to essays, exams, and strict reading deadlines after twelve months of full-time work can feel challenging at first. Furthermore, an unstructured gap year spent without clear savings or learning goals may simply delay career entry without adding real value.\n\nHowever, a well-planned gap year provides maturity and clarity that classroom study rarely builds. Working in hospitality, retail, or regional industries teaches young adults financial budgeting, teamwork under pressure, and time management. Exposure to different workplaces also helps undecided teenagers discover which university degree genuinely aligns with their strengths, reducing costly major changes later. Additionally, saving earnings beforehand eases student debt during undergraduate life.\n\nIn conclusion, despite the temporary adjustment required when returning to lectures, a purposeful gap year equips young people with resilience, savings, and clearer motivation, making its benefits far greater than its disadvantages.'
  },
  {
    id: 'we-06',
    taskCode: 'WE',
    title: 'Mandatory Bicycle Lanes in Crowded Cities',
    difficulty: 'lanjut',
    essayType: 'Opinion',
    topic: 'Urban Transport',
    prompt:
      'To reduce traffic congestion and carbon emissions, city councils should convert at least one lane of every major urban road into a protected bicycle lane. To what extent do you agree or disagree?',
    keyPoints: ['bicycle', 'lanes', 'congestion', 'emissions', 'safety', 'climate', 'buses'],
    explanationId:
      'Pertahankan posisi yang terukur (partially agree): bagus di jalan pusat kota yang padat, tetapi perlu disesuaikan dengan iklim, lebar jalan, dan jalur bus.',
    modelAnswer:
      'Urban traffic congestion and vehicle emissions remain pressing issues for growing cities worldwide. While expanding protected cycling infrastructure is a proven way to encourage cleaner travel, I partially disagree with applying a rigid rule to convert a lane on every major road regardless of local conditions.\n\nOn busy inner-city corridors, protected bike lanes clearly deliver strong benefits. Many commuters avoid cycling solely due to safety fears alongside fast-moving cars. When physical barriers separate cyclists from motor traffic, short trips of three to five kilometres shift rapidly from cars to bicycles, freeing road space and lowering air pollution.\n\nNevertheless, a blanket rule for every major road overlooks practical urban constraints. On narrow arterial streets that already carry essential express buses and delivery trucks, removing a vehicle lane without offering reliable public transit alternatives can worsen gridlock and delay freight. Moreover, extreme tropical rain or steep hills in certain cities limit year-round cycling adoption among older residents.\n\nIn conclusion, protected bicycle lanes should be prioritized along flat, high-density corridors connected to train and bus hubs rather than imposed uniformly on every road. Combining targeted cycling networks with reliable public transport offers a fairer, more realistic solution to urban congestion.'
  },
  {
    id: 'we-07',
    taskCode: 'WE',
    title: 'Cashless Payments vs Cash Accessibility',
    difficulty: 'dasar',
    essayType: 'Agree or Disagree',
    topic: 'Society & Finance',
    prompt:
      'Many shops and cafes now refuse physical cash in favour of card or smartphone payments. Do you agree or disagree that cashless-only retail brings more benefits than drawbacks?',
    keyPoints: ['cashless', 'speed', 'security', 'elderly', 'outages', 'choice'],
    explanationId:
      'Posisi seimbang atau tidak setuju penuh: pembayaran digital cepat & aman, tapi melarang uang tunai sama sekali merugikan lansia dan berisiko saat jaringan mati.',
    modelAnswer:
      'Digital tap-and-go payments have transformed retail checkout counters around the world. While cashless transactions clearly offer convenience and bookkeeping advantages for modern shops, I disagree with banning physical cash entirely because strict cashless-only policies exclude vulnerable groups and create needless operational risk.\n\nAdmittedly, accepting cards and mobile wallets benefits both busy cafés and everyday customers. Staff spend far less time counting coins or making trips to bank vaults, which reduces human error and lowers the risk of workplace theft. For travellers and commuters, paying cleanly with a phone speeds up queues during morning rush hours.\n\nHowever, eliminating cash altogether causes unfair hardship for several sections of society. Older citizens, recent migrants without local bank cards, and low-income workers often rely on cash to budget weekly groceries carefully without triggering bank fees. Furthermore, whenever power failures or telecommunication outages interrupt payment terminals, cashless-only stores cannot process essential food purchases at all.\n\nIn conclusion, digital payments should be encouraged as a fast default option, not enforced as the sole legal method at checkout counters. Allowing customers to choose between cards and physical cash preserves both efficiency and fair community access.'
  },
  {
    id: 'we-08',
    taskCode: 'WE',
    title: 'Financial Literacy Courses in Secondary Schools',
    difficulty: 'dasar',
    essayType: 'Opinion',
    topic: 'Education',
    prompt:
      'High schools spend extensive time teaching advanced algebra and geometry while students graduate without understanding taxes, interest rates, or personal budgets. Should financial literacy be a mandatory school subject? Give reasons for your view.',
    keyPoints: ['financial literacy', 'budgeting', 'interest', 'schools', 'decisions', 'curriculum'],
    explanationId:
      'Dukung mata pelajaran literasi keuangan wajib tanpa mengorbankan matematika dasar: fokus ke bunga pinjaman, pajak, dan anggaran harian.',
    modelAnswer:
      'Every year, millions of teenagers leave secondary school and immediately face credit cards, rental contracts, and part-time tax forms with minimal practical preparation. I strongly agree that personal financial literacy should become a mandatory part of the high school curriculum alongside core mathematics.\n\nFirst, teaching everyday money management prevents costly mistakes early in adulthood. Young adults frequently misunderstand how compound interest works on car loans or credit balances, trapping themselves in debt before their careers stabilize. Classroom lessons covering household budgeting, bank fees, and payslip deductions equip graduates to compare contracts critically rather than guessing.\n\nSecond, financial education fits naturally alongside existing subjects without replacing academic maths. Mathematics teachers can frame percentage lessons around tax brackets, inflation, and savings growth rather than purely abstract exercises. Practical workshops led by community accountants also keep teenagers engaged because every student recognizes the direct link to their first paycheque.\n\nIn conclusion, making financial literacy compulsory in high schools yields clear lifelong benefits. When young citizens understand interest rates, taxes, and disciplined saving before leaving school, both households and wider local economies become significantly more resilient.'
  },
  {
    id: 'we-09',
    taskCode: 'WE',
    title: 'Working While Studying at University',
    difficulty: 'menengah',
    essayType: 'Advantages & Disadvantages',
    topic: 'Education & Work',
    prompt:
      'Increasingly, university students work part-time jobs alongside full-time study commitments. Discuss the advantages and disadvantages of balancing paid work and academic coursework.',
    keyPoints: ['part-time', 'income', 'skills', 'fatigue', 'grades', 'balance'],
    explanationId:
      'Esai balance: bahas manfaat (uang saku, soft skills, CV) di paragraf 2 dan risiko (kurang tidur, tugas keteteran jika >20 jam) di paragraf 3.',
    modelAnswer:
      'Rising living costs have made part-time employment a routine part of modern university life. While working alongside a degree offers genuine financial and career rewards, excessive weekly hours can strain academic performance unless students set strict boundaries.\n\nOn the positive side, modest part-time work builds independence and workplace maturity that classrooms rarely teach. Earning steady wages helps students cover rent and groceries without relying heavily on high-interest loans. Moreover, managing customer inquiries in hospitality or retail develops time management, teamwork, and clear communication skills that graduate employers value highly on a resume.\n\nNevertheless, significant disadvantages appear when paid shifts exceed roughly twenty hours per week. Exhausted students arriving at morning lectures straight after late evening shifts struggle to retain complex concepts or attend group meetings. Missing study deadlines because of inflexible employer rosters can trigger unnecessary stress and lower overall grades.\n\nIn conclusion, working part-time during university brings valuable life experience and financial relief when kept to a manageable schedule. Limiting shifts around exam weeks allows students to enjoy income and workplace skills without sacrificing their academic goals.'
  },
  {
    id: 'we-10',
    taskCode: 'WE',
    title: 'Single-Use Plastic Packaging Bans in Supermarkets',
    difficulty: 'menengah',
    essayType: 'Problem & Solution',
    topic: 'Environment',
    prompt:
      'Supermarket aisles generate enormous quantities of disposable plastic trays and produce wrappers every week. What problems does excess retail plastic create, and what practical steps can both stores and shoppers take to reduce it?',
    keyPoints: ['plastic', 'landfill', 'microplastics', 'refill', 'loose produce', 'policy'],
    explanationId:
      'Paragraf 2 jelaskan masalah lingkungan (TPA, laut, mikroplastik); Paragraf 3 jelaskan solusi konkret toko (produk curah, isi ulang) & pembeli.',
    modelAnswer:
      'Walk into any modern supermarket and nearly every fruit, vegetable, and bakery item sits sealed inside disposable plastic film. This heavy reliance on single-use packaging creates persistent waste problems that require coordinated solutions from both retail chains and consumers.\n\nThe primary problem is long-term environmental persistence. Lightweight food wrappers are rarely profitable to sort and recycle, so vast quantities end up buried in overflowing landfills or swept into coastal rivers. Over decades, sunlight breaks discarded packaging into tiny microplastic fragments that enter fish populations and farmland soils.\n\nFortunately, practical steps can cut packaging waste dramatically without spoiling fresh food. Supermarkets should stop wrapping thick-skinned produce like bananas or oranges in foam trays, expand bulk grain refill dispensers, and offer small discounts when shoppers bring clean reusable containers for deli items. Simultaneously, national governments can standardize simple compostable labels so consumers are never confused at sorting bins.\n\nIn conclusion, excess supermarket packaging burdens waste systems and marine habitats needlessly. By adopting loose produce displays, refill stations, and reusable bags as everyday habits, retailers and customers can eliminate substantial plastic waste together.'
  },
  {
    id: 'we-11',
    taskCode: 'WE',
    title: 'Automated Hiring Filters vs Human Resume Review',
    difficulty: 'lanjut',
    essayType: 'Discuss Both Views',
    topic: 'Technology & Work',
    prompt:
      'Large employers increasingly use automated software to screen hundreds of job applications before a human recruiter sees a resume. Discuss the arguments for and against automated hiring filters and give your opinion.',
    keyPoints: ['screening', 'speed', 'keywords', 'fairness', 'bias', 'human review'],
    explanationId:
      'Bahas efisiensi penyaringan ratusan CV (pro), risiko menyaring kandidat unik hanya karena kata kunci (kontra), lalu simpulkan hybrid review.',
    modelAnswer:
      'Global job boards now allow applicants to submit resumes with one click, leaving busy human resources teams flooded with thousands of files per vacancy. While some praise automated screening software for speeding up hiring, critics warn these tools filter out talented candidates unfairly. In my view, algorithms should organize applications gently rather than reject candidates automatically.\n\nSupporters argue automated tools solve a severe administrative bottleneck. No human manager can read five hundred detailed cover letters carefully within two days while managing daily operations. Software checks basic eligibility criteria like valid work permits or engineering licences within seconds, allowing recruiters to respond to qualified applicants much faster.\n\nConversely, relying strictly on automated keyword matching introduces serious drawbacks. Capable career changers or applicants using unconventional job titles may be rejected instantly simply because their wording differs from rigid template terms. Worse still, historical hiring patterns encoded into algorithms can unintentionally preserve past demographic biases.\n\nIn conclusion, automated software plays a useful clerical role for confirming mandatory licences and scheduling interviews. However, trained human recruiters must conduct the genuine review of candidate experience so fair judgment is never replaced by rigid keyword rules.'
  },
  {
    id: 'we-12',
    taskCode: 'WE',
    title: 'Preserving Historic Neighbourhoods vs High-Rise Housing',
    difficulty: 'lanjut',
    essayType: 'Discuss Both Views',
    topic: 'Urban Planning',
    prompt:
      'Growing cities often face tension between preserving low-rise historic neighbourhoods and building dense apartment towers near train stations. Discuss both perspectives and suggest a balanced approach.',
    keyPoints: ['heritage', 'housing', 'density', 'train stations', 'culture', 'zoning'],
    explanationId:
      'Seimbangkan pelestarian karakter sejarah & ruang budaya vs kebutuhan hunian terjangkau dekat stasiun lewat medium-density zoning.',
    modelAnswer:
      'As metropolitan populations swell, city councils repeatedly clash over whether to protect historic low-rise cottages or permit tall apartment blocks near inner-city train lines. Both conservationists and housing advocates present compelling points, suggesting a selective medium-density approach works far better than either extreme.\n\nAdvocates of heritage preservation emphasize cultural continuity and walkable street character. Century-old brick facades, quiet tree-lined lanes, and local corner shops foster deep civic identity and support neighbourhood tourism. Once unique historic precincts are demolished for uniform glass towers, that architectural craft cannot easily be rebuilt.\n\nOn the other hand, strict height freezes near major rail stations worsen housing affordability and urban sprawl. Blocking new apartments beside reliable trains forces nurses, teachers, and young families into distant outer suburbs, lengthening highway commutes and pushing rents higher across every remaining home.\n\nIn conclusion, growing cities do not have to choose between erasing heritage or starving families of homes. Councils should protect landmark heritage streets strictly while permitting tasteful four-to-six-storey apartments directly around transport hubs, balancing cultural identity with accessible modern housing.'
  },
  {
    id: 'swt-13',
    taskCode: 'SWT',
    title: 'The Rise of Urban Cycling',
    difficulty: 'lanjut',
    topic: 'Transport',
    prompt:
      'Over the past fifteen years, cycling has grown rapidly in cities that were once dominated by cars. In several European capitals, the share of commuters who cycle to work has doubled, and similar trends are emerging in parts of Asia and Latin America. Much of this growth followed investment in protected bike lanes, which separate cyclists from motor traffic with kerbs or planters rather than painted lines. Surveys consistently show that fear of traffic, not distance or weather, is the main reason people avoid cycling, so physical separation changes behaviour more than any advertising campaign.\n\nThe benefits extend beyond transport. Regular cyclists take fewer sick days, and cities that expand cycling networks report lower air pollution along major corridors. Local shops were initially worried that removing parking spaces would reduce sales, yet studies in several cities found that people arriving by bike visit more often and spend similar amounts each month.\n\nNevertheless, the transition is not always smooth. New lanes can provoke strong opposition from drivers and some businesses, especially during construction. Planners have learned that temporary trials, using inexpensive barriers that can be removed, allow residents to experience the change before it becomes permanent. Cities that combine these trials with clear data on safety and trade tend to build lasting public support.',
    keyPoints: ['cycling', 'protected', 'fear', 'pollution', 'shops', 'opposition', 'trials'],
    explanationId:
      'Bacaan panjang seperti ujian asli (sekitar 230 kata). Gabungkan 3 ide: lajur sepeda terlindung mendorong pertumbuhan karena mengatasi rasa takut, manfaat kesehatan dan ekonomi, serta penolakan yang diatasi lewat uji coba sementara.',
    modelAnswer:
      'Urban cycling has grown mainly because protected lanes reduce the fear of traffic, bringing health benefits, lower pollution and steady spending at local shops, although new lanes often face opposition, which cities can overcome through temporary trials supported by clear safety and trade data.'
  },
  {
    id: 'swt-14',
    taskCode: 'SWT',
    title: 'Artificial Light at Night',
    difficulty: 'lanjut',
    topic: 'Ecology',
    prompt:
      'Artificial light has transformed human life, allowing work, study, and social activity to continue long after sunset. Yet satellite images show that the area of the planet affected by night-time lighting is expanding by around two percent every year. Astronomers were the first to raise concerns, because the glow above cities hides all but the brightest stars, but the problem now attracts the attention of biologists and doctors as well.\n\nMany animals depend on darkness. Newly hatched sea turtles find the ocean by moving towards the brighter horizon over the water, so coastal streetlights can lead them inland. Migrating birds collide with illuminated buildings, and insects circling lamps become easy prey or die from exhaustion, which reduces pollination in surrounding areas. In humans, exposure to bright light late in the evening suppresses melatonin, a hormone that regulates sleep.\n\nThe encouraging news is that light pollution is among the easiest environmental problems to reverse. Unlike chemical pollution, it disappears the moment lights are switched off. Simple measures such as shielding fixtures so they point downwards, using warmer colours, and dimming streetlights after midnight can reduce the impact without making streets less safe. Several towns have adopted such rules and now advertise their dark skies to attract tourists.',
    keyPoints: ['light', 'expanding', 'animals', 'turtles', 'melatonin', 'reverse', 'shielding'],
    explanationId:
      'Tiga ide utama: polusi cahaya meluas tiap tahun, dampaknya pada hewan dan tidur manusia, dan masalah ini mudah dibalik dengan pelindung lampu, warna hangat, dan peredupan.',
    modelAnswer:
      'Night-time artificial light is expanding every year and harms animals such as turtles, birds and insects while suppressing human melatonin, but unlike chemical pollution it is easy to reverse through shielding fixtures, warmer colours and dimming streetlights, measures that some towns now promote to attract tourists.'
  },
  {
    id: 'swt-15',
    taskCode: 'SWT',
    title: 'Learning Through Failure in Science Classes',
    difficulty: 'menengah',
    topic: 'Education',
    prompt:
      'In many science classrooms, experiments are designed so that students follow a fixed set of instructions and arrive at a known answer. While this approach is efficient, education researchers argue that it gives a misleading picture of how science actually works. Real research involves uncertain questions, failed attempts, and repeated adjustments, and students rarely experience any of these in a traditional practical lesson.\n\nTo address this, some schools have introduced what is called productive failure. Students are given a challenging problem before receiving any formal instruction and are encouraged to try their own methods, even if those methods do not work. Only afterwards does the teacher explain the standard solution. Studies comparing the two approaches found that students in the productive failure groups performed similarly on routine questions but noticeably better on unfamiliar problems that required deeper understanding.\n\nThe method has limitations. It takes more lesson time, and students with low confidence can become discouraged if the early struggle is not carefully managed. Teachers therefore need to present mistakes as a normal and valuable part of learning, and to give clear feedback once the explanation phase begins. When these conditions are met, researchers suggest that occasional failure can build both scientific thinking and resilience.',
    keyPoints: ['instructions', 'misleading', 'productive', 'unfamiliar', 'time', 'confidence', 'feedback'],
    explanationId:
      'Paragraf 1: praktikum biasa memberi gambaran sains yang menyesatkan. Paragraf 2: productive failure meningkatkan pemahaman pada soal baru. Paragraf 3: butuh waktu dan dukungan agar siswa tidak putus asa.',
    modelAnswer:
      'Because experiments that follow fixed instructions give a misleading view of science, some schools use productive failure, which improves performance on unfamiliar problems, although it requires more time and careful support with clear feedback so that students with low confidence are not discouraged.'
  },
  {
    id: 'swt-16',
    taskCode: 'SWT',
    title: 'The Economics of Food Waste',
    difficulty: 'menengah',
    topic: 'Economics',
    prompt:
      'Roughly one third of all food produced for people is lost or wasted somewhere between the farm and the plate. In lower-income countries, most losses occur early in the supply chain, because of poor storage, limited refrigeration, and difficult transport. In wealthier countries, by contrast, the largest share is thrown away by households and retailers, often because food looks imperfect or has passed a cautious date label.\n\nThis waste carries a heavy economic and environmental cost. The land, water, and energy used to grow uneaten food are effectively lost, and food that rots in landfill produces methane, a powerful greenhouse gas. Economists estimate that reducing waste would lower food prices for poorer consumers and ease pressure to clear forests for new farmland.\n\nSolutions differ according to where the losses happen. Cheap storage bags and solar-powered cold rooms have sharply cut losses for small farmers in several African and Asian countries. In richer nations, clearer date labels, apps that sell surplus meals at a discount, and laws requiring supermarkets to donate unsold food have produced measurable results. Experts emphasise, however, that the biggest gains still depend on households planning meals and buying only what they need.',
    keyPoints: ['third', 'storage', 'households', 'methane', 'prices', 'labels', 'donate'],
    explanationId:
      'Ide utama: sepertiga pangan terbuang dengan penyebab berbeda di negara miskin (penyimpanan) dan kaya (rumah tangga), dampak ekonomi dan metana, serta solusi yang disesuaikan.',
    modelAnswer:
      'About a third of food is wasted, mainly through poor storage in lower-income countries and by households in wealthier ones, which raises prices and methane emissions, so solutions such as cold rooms, clearer labels, laws requiring supermarkets to donate surplus and careful household planning must match where losses occur.'
  }
];
