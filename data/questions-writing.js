// 12 Writing questions: 6 Summarize Written Text (SWT) + 6 Write Essay (WE).

export const WRITING_QUESTIONS = [
  // ================= SUMMARIZE WRITTEN TEXT (6) =================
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
      'Although relocating abroad often shifts from initial excitement to frustration over unfamiliar customs and language barriers, newcomers overcome this adjustment cycle faster when they learn local communication norms, establish daily routines, and join supportive community clubs.'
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

  // ================= WRITE ESSAY (6) =================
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
  }
];
