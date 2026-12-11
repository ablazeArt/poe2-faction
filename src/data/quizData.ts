export type Language = 'th' | 'en'
export type FactionId = 'karui' | 'ezomyte' | 'maraketh'

export interface LocalizedText {
  th: string
  en: string
}

export interface QuizChoice {
  id: string
  faction: FactionId
  text: LocalizedText
}

export interface QuizQuestion {
  id: number
  tag: LocalizedText
  prompt: LocalizedText
  choices: QuizChoice[]
}

export interface RivalPropaganda {
  from: FactionId
  speaker: LocalizedText
  quote: LocalizedText
}

export interface FactionProfile {
  id: FactionId
  name: LocalizedText
  title: LocalizedText
  stronghold: LocalizedText
  homeland: LocalizedText
  motto: LocalizedText
  verdict: LocalizedText
  traits: LocalizedText[]
  accentHex: string
  badgeClass: string
  barClass: string
  borderGlowClass: string
  rivalPropaganda: RivalPropaganda[]
}

export const UI_COPY = {
  brandSub: {
    th: 'PATH OF EXILE 2 · CONQUERORS OF WRAECLAST',
    en: 'PATH OF EXILE 2 · CONQUERORS OF WRAECLAST',
  },
  landingTitle: {
    th: 'เลือดของคุณ... อยู่ฝั่งไหนใน Wraeclast?',
    en: 'Which Banner Claims Your Spirit?',
  },
  landingSubtitle: {
    th: 'มีแต่โฆษณาชวนเชื่อเต็มไปหมดจนเลือกไม่ถูก ลองตอบคำถาม 8 ข้อนี้ดู เดี๋ยวรู้เลยว่าจริงๆ คุณอยู่ฝั่งไหน',
    en: 'Seen enough faction propaganda and still can’t decide? Answer 8 questions and see which side you actually belong on.',
  },
  startCta: {
    th: 'เริ่มบททดสอบ',
    en: 'Begin the Trial',
  },
  questionCounter: {
    th: 'บททดสอบที่',
    en: 'Trial',
  },
  of: {
    th: 'จาก',
    en: 'of',
  },
  backBtn: {
    th: 'ย้อนกลับ',
    en: 'Previous',
  },
  restartBtn: {
    th: 'ทำแบบทดสอบใหม่',
    en: 'Retake Trial',
  },
  verdictEyebrow: {
    th: 'คำตัดสินแห่งจิตวิญญาณ',
    en: 'THE SPIRIT’S VERDICT',
  },
  alignmentHeading: {
    th: 'สัดส่วนจิตวิญญาณของคุณ',
    en: 'Soul Alignment Breakdown',
  },
  rivalHeading: {
    th: 'เสียงนกเสียงกาจากฝั่งตรงข้าม',
    en: 'What The Other Factions Say To Your Face',
  },
  shareImageBtn: {
    th: 'แชร์รูปภาพ',
    en: 'Share Image',
  },
  copyImageBtn: {
    th: 'คัดลอกรูปภาพ',
    en: 'Copy Image',
  },
  saveImageBtn: {
    th: 'บันทึกรูป (.png)',
    en: 'Save PNG',
  },
  generatingImageBtn: {
    th: 'กำลังสร้างการ์ด...',
    en: 'Forging Card...',
  },
  copiedImageBtn: {
    th: 'คัดลอกรูปภาพแล้ว!',
    en: 'Image Copied!',
  },
  savedImageBtn: {
    th: 'บันทึกรูปแล้ว!',
    en: 'Image Saved!',
  },
  shareError: {
    th: 'สร้างรูปไม่สำเร็จ ลองกดใหม่อีกครั้ง',
    en: 'Could not generate image. Please try again.',
  },
  footerNote: {
    th: 'Fan-made quiz สำหรับ Path of Exile 2: Conquerors of Wraeclast · ไม่เกี่ยวข้องกับ Grinding Gear Games',
    en: 'Unofficial fan-made quiz for Path of Exile 2: Conquerors of Wraeclast · Not affiliated with Grinding Gear Games',
  },
} as const

export const FACTION_PROFILES: Record<FactionId, FactionProfile> = {
  karui: {
    id: 'karui',
    name: { th: 'Karui', en: 'Karui' },
    title: {
      th: 'นักรบคลั่งเกียรติแห่งเกาะ Ngamakanui',
      en: 'Blood-Bound Warriors of Ngamakanui',
    },
    stronghold: { th: 'Island Stronghold', en: 'Island Stronghold' },
    homeland: { th: 'หมู่เกาะ Ngamakanui', en: 'Ngamakanui Isles' },
    motto: {
      th: '“หลบทำไม? บรรพบุรุษกำลังมองอยู่”',
      en: '“Why dodge when the ancestors are watching?”',
    },
    verdict: {
      th: 'คุณมันสายบวกตัวจริง ไม่เสียเวลาถอย ไม่เสียเวลาคำนวณ ยึดถือแค่เกียรติและแรงแขนของตัวเอง ต่อให้ดาบจะพังคามือเพราะ Vaal Orb หรือเจอตัวประหลาดใหญ่แค่ไหน คุณก็พร้อมถือขวานพุ่งสวนเข้าไปแลกก่อนใครเสมอ',
      en: 'You solve problems with momentum, steel, and zero hesitation. Honor beats caution every single time, whether you are slamming a Vaal Orb without blinking or charging straight into a boss cleave. If you fall, you intend to leave a mountain of corpses for the ancestors to brag about.',
    },
    traits: [
      { th: 'บวกไม่หลบสกิล', en: 'Zero-Dodge Mentality' },
      { th: 'เกลียดโซ่ตรวนและคนขี้ขลาด', en: 'Honor Above Chains' },
      { th: 'ขุดหยก & ลุยแนวหน้า', en: 'Jade & Frontline Fury' },
    ],
    accentHex: '#c94736',
    badgeClass: 'border-[#c94736]/75 bg-[#261210] text-[#f3b0a6]',
    barClass: 'from-[#9e2c1f] via-[#c94736] to-[#489770]',
    borderGlowClass: 'border-[#c94736]/60 shadow-[0_0_46px_-18px_rgba(201,71,54,0.45)]',
    rivalPropaganda: [
      {
        from: 'ezomyte',
        speaker: { th: 'Ezomyte พูดใส่หน้าคุณ', en: 'Ezomyte, straight to your face' },
        quote: {
          th: '“บวกไม่คิดหน้าคิดหลังแบบพวกเจ้า สุดท้ายก็ตายฟรีกลางสนามรบ พวกข้ารอดมาได้เพราะกำแพงหนา ไม่ใช่เพราะหัวแข็ง”',
          en: '“Reckless fools like you just die for nothing. Our stone walls will still be standing long after your bloodline runs out.”',
        },
      },
      {
        from: 'maraketh',
        speaker: { th: 'Maraketh แสยะยิ้มใส่คุณ', en: 'Maraketh, sneering at you' },
        quote: {
          th: '“เกียรตินักรบช่วยอะไรไม่ได้ตอนโดนล่ามโซ่หรอก บรรพบุรุษพวกเจ้าก็โดนจับส่งไปเป็นทาสมาแล้วทั้งนั้น อยากรีบตายก็เชิญ เดี๋ยวพวกข้าผนึกวิญญาณพวกเจ้าไว้รับใช้ในทะเลทรายต่อเอง”',
          en: '“All that loud Karui honor didn’t stop your ancestors from ending up in chains. Rush to your grave if you want; we’ll bind your spirit as a servant in the dunes anyway.”',
        },
      },
    ],
  },
  ezomyte: {
    id: 'ezomyte',
    name: { th: 'Ezomyte', en: 'Ezomyte' },
    title: {
      th: 'ผู้พิทักษ์แห่ง Ogham และสายเลือด The First Ones',
      en: 'Fierce Wardens of Ogham & The First Ones',
    },
    stronghold: { th: 'River Keep', en: 'River Keep' },
    homeland: { th: 'ปราสาทริมน้ำ Ogham', en: 'Ogham Riverlands' },
    motto: {
      th: '“ในใจทุกคนมีสัตว์ร้าย... และบ้านเกิดข้าไม่มีวันก้มหัวให้ใคร”',
      en: '“Every soul holds a beast, and our walls bow to no one.”',
    },
    verdict: {
      th: 'คุณเป็นคนหัวแข็ง รักพวกพ้อง รักแผ่นดินเกิด และไม่ยอมก้มหัวให้ผู้รุกรานหน้าไหนทั้งนั้น ยึดถือวิถีธรรมชาติกับคำสอนของ The First Ones ชอบนั่งผิงไฟกับคนในเผ่า แต่ถ้าใครกล้าบุกมาล้ำเส้น คุณก็พร้อมจะปล่อยให้สัตว์ร้ายในตัวออกมาขย้ำมันไม่เหลือชิ้นดี',
      en: 'Stubborn, proud, and fiercely loyal to your kin, you refuse to bow to invaders or touch cursed Corruption. You honor the old ways (the hunt, the hearth, and the First Ones), but cross your clan and you will unleash the primal beast within without hesitation.',
    },
    traits: [
      { th: 'ไม่ก้มหัวให้ผู้รุกราน', en: 'Unbowed Kinship' },
      { th: 'โอบรับสัญชาตญาณสัตว์ร้าย', en: 'Primal Fury' },
      { th: 'รังเกียจ Corruption', en: 'Defiers of Corruption' },
    ],
    accentHex: '#7ea0b3',
    badgeClass: 'border-[#7ea0b3]/75 bg-[#131c21] text-[#cce2ee]',
    barClass: 'from-[#3e5663] via-[#6d8fa3] to-[#a7c4d4]',
    borderGlowClass: 'border-[#7ea0b3]/60 shadow-[0_0_46px_-18px_rgba(126,160,179,0.4)]',
    rivalPropaganda: [
      {
        from: 'karui',
        speaker: { th: 'Karui ตะโกนใส่หน้าคุณ', en: 'Karui, shouting in your face' },
        quote: {
          th: '“มุดหัวหลบฝนอยู่หลังกำแพงหินต่อไปเถอะพวกขี้กลัว ไม่กล้าแม้แต่จะเดินออกมาแลกหมัดกับข้าตรงๆ”',
          en: '“Keep hiding behind your damp stone walls, cowards. You don’t even have the guts to step out and trade blows.”',
        },
      },
      {
        from: 'maraketh',
        speaker: { th: 'Maraketh เยาะเย้ยใส่คุณ', en: 'Maraketh, mocking you' },
        quote: {
          th: '“เจ้าเมืองพวกเจ้ายังคุมความคลั่งตัวเองไม่ได้จนทั้ง Ogham กลายเป็นรังหมาป่า คนอ่อนแออย่างพวกเจ้าถ้าเกิดในทะเลทราย Vastiri คงโดนโยนทิ้งกลางทรายตั้งแต่เกิด หรือไม่ก็โดนล่ามโซ่ลากคาราวานไปแล้ว”',
          en: '“Your own Count lost his mind to Corruption and turned Ogham into a kennel of beasts. In the Vastiri, weaklings like you would have been left in the sand at birth, or chained to pull the Ardura.”',
        },
      },
    ],
  },
  maraketh: {
    id: 'maraketh',
    name: { th: 'Maraketh', en: 'Maraketh' },
    title: {
      th: 'ผู้ยึดมั่นในหน้าที่และกฎเหล็กแห่งทะเลทราย Vastiri',
      en: 'Unforgiving Guardians of Duty in the Vastiri',
    },
    stronghold: { th: 'Desert Rampart', en: 'Desert Rampart' },
    homeland: { th: 'ทะเลทราย Vastiri', en: 'Vastiri Desert' },
    motto: {
      th: '“คนอ่อนแอทิ้งไว้กลางทราย คนทรยศจับล่ามโซ่ลากคาราวาน”',
      en: '“Leave the weak to the sand. Chain the traitors to the caravan.”',
    },
    verdict: {
      th: 'สำหรับคุณ ไม่มีคำว่าสงสารหรือปรานี มีแต่คำว่า "คู่ควร" กับ "ไร้ค่า" ใครอ่อนแอก็ปล่อยให้ทะเลทรายกลืนกินไป ใครทรยศก็จับผนึกวิญญาณเป็นข้ารับใช้หรือไม่ก็ล่ามโซ่ลากคาราวานไปชั่วชีวิต คุณทำได้ทุกอย่างเพื่อความอยู่รอดของคนตัวเอง แม้แต่การวางยาพิษศัตรูบนโต๊ะเจรจา',
      en: 'In your eyes, there is no room for pity, only duty and worthiness. The weak are left to the desert, traitors are bound as djinn or chained to pull the Ardura forever, and poison in a rival’s cup is just another weapon to keep your people alive.',
    },
    traits: [
      { th: 'หน้าที่เหนือความสงสาร', en: 'Duty Over Mercy' },
      { th: 'คนอ่อนแอถูกทิ้งกลางทราย', en: 'Only the Worthy Survive' },
      { th: 'คาราวาน & ช้างศึก Vastiri', en: 'Caravan & War Elephants' },
    ],
    accentHex: '#d49635',
    badgeClass: 'border-[#d49635]/75 bg-[#24190c] text-[#f5d698]',
    barClass: 'from-[#8c5a18] via-[#d49635] to-[#f0cc80]',
    borderGlowClass: 'border-[#d49635]/60 shadow-[0_0_46px_-18px_rgba(212,150,53,0.42)]',
    rivalPropaganda: [
      {
        from: 'karui',
        speaker: { th: 'Karui ถ่มน้ำลายใส่หน้าคุณ', en: 'Karui, spitting at your feet' },
        quote: {
          th: '“พวกขี้ขลาดเอาแต่หลบอยู่หลังช้างศึกกับกำแพงคาราวาน แน่จริงก็ลงมาบวกกับข้าตัวๆ สิ”',
          en: '“Cowards hiding behind war elephants and caravan shields. Step down into the sand and fight me like you have a spine.”',
        },
      },
      {
        from: 'ezomyte',
        speaker: { th: 'Ezomyte พูดใส่หน้าคุณ', en: 'Ezomyte, straight to your face' },
        quote: {
          th: '“ขนาดเด็กเกิดใหม่ในเผ่าตัวเอง พวกเจ้ายังโยนทิ้งกลางทะเลทรายได้ลงคอ สักวันพอทรายกลบป้อม จะไม่มีใครยอมยืนตายแทนพวกเจ้าหรอก”',
          en: '“You even leave your own newborns to die in the sand. When the dunes swallow your ramparts, no one will bleed for you.”',
        },
      },
    ],
  },
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    tag: { th: 'โต๊ะเจรจาสันติภาพ', en: 'THE PEACE PARLEY' },
    prompt: {
      th: 'ผู้นำฝั่งตรงข้ามส่งสารขอ "เจรจาสันติภาพ" เพื่อยุติสงคราม คุณจะทำยังไง?',
      en: 'The enemy leader sends an envoy asking for “peace talks” to end the war. How do you answer?',
    },
    choices: [
      {
        id: 'q1-karui',
        faction: 'karui',
        text: {
          th: 'ไปเจอหน้ามันตรงๆ แต่พกขวานไปด้วย ถ้ามันพูดไม่เข้าหูก็สับตรงนั้นแหละ',
          en: 'Meet them face-to-face with an axe in hand. If I don’t like what they say, I split them right at the table.',
        },
      },
      {
        id: 'q1-maraketh',
        faction: 'maraketh',
        text: {
          th: 'รับปากว่าจะเจรจา... แล้วแอบวางยาพิษในถ้วยน้ำชามันซะ เพื่อความสงบสุขของคนของเรา',
          en: 'Agree to the parley, then slip poison into their tea. Peace is much simpler once their leader stops breathing.',
        },
      },
      {
        id: 'q1-ezomyte',
        faction: 'ezomyte',
        text: {
          th: 'ไม่คุยทั้งนั้น ใครเคยรุกรานบ้านเรา ไม่มีวันได้อยู่ร่วมโลกกัน',
          en: 'No talks. Anyone who marched on our homeland doesn’t get to share this earth with us.',
        },
      },
    ],
  },
  {
    id: 2,
    tag: { th: 'ชะตากรรมของผู้อ่อนแอ', en: 'THE WEAK NEWBORN' },
    prompt: {
      th: 'ในเผ่ามีเด็กเกิดใหม่ที่ร่างกายอ่อนแอ ดูแล้วโตไปคงจับดาบสู้ใครไม่ได้',
      en: 'A child is born into the clan frail and sickly, clearly never strong enough to swing a sword.',
    },
    choices: [
      {
        id: 'q2-maraketh',
        faction: 'maraketh',
        text: {
          th: 'เอาไปทิ้งไว้กลางป่าหรือที่รกร้าง ถ้ามันรอดกลับมาได้ค่อยว่ากัน คนอ่อนแอมีแต่จะถ่วงคนอื่น',
          en: 'Leave them out in the wastes. If they survive and crawl back, we’ll talk. The weak only drag everyone else down.',
        },
      },
      {
        id: 'q2-ezomyte',
        faction: 'ezomyte',
        text: {
          th: 'ปล่อยให้โตตามธรรมชาติ เดี๋ยวมันก็หาทางเอาตัวรอดได้เอง ไม่ใช่ทุกคนที่เกิดมาต้องจับดาบ',
          en: 'Let them grow as nature intends. Not every soul needs to carry a sword; clans need smiths and bards too.',
        },
      },
      {
        id: 'q2-karui',
        faction: 'karui',
        text: {
          th: 'ฝึกมันให้หนักกว่าคนอื่นเป็นสองเท่า ถ้ามันไม่แกร่งขึ้นก็ให้มันตายไประหว่างฝึกนั่นแหละ',
          en: 'Train them twice as hard as everyone else. Either they forge themselves into iron, or they die trying.',
        },
      },
    ],
  },
  {
    id: 3,
    tag: { th: 'กลางสมรภูมิเดือด', en: 'IN THE THICK OF BATTLE' },
    prompt: {
      th: 'กลางสมรภูมิ เพื่อนข้างๆ หลบไม่ทันจนโดนอสุรกายฟาดดับคาที่',
      en: 'Mid-battle, the comrade beside you fails to dodge in time and gets crushed by a towering monstrosity.',
    },
    choices: [
      {
        id: 'q3-karui',
        faction: 'karui',
        text: {
          th: 'ตะโกน "ตายอย่างสมศักดิ์ศรีแล้วเพื่อน!" แล้วพุ่งเข้าไปบวกสวนแบบไม่คิดจะหลบ',
          en: 'Roar “What a glorious death!” and charge straight back into the beast without even trying to dodge.',
        },
      },
      {
        id: 'q3-ezomyte',
        faction: 'ezomyte',
        text: {
          th: 'ปล่อยให้สัตว์ร้ายในตัวคุมร่าง คำรามลั่นแล้วกระโจนเข้าไปขย้ำคอมันคืนแทนเพื่อน',
          en: 'Let the beast inside take over: howl in fury and leap straight at its throat to avenge your kin.',
        },
      },
      {
        id: 'q3-maraketh',
        faction: 'maraketh',
        text: {
          th: 'ไม่เสียเวลาหันไปมอง เพื่อนพลาดเอง อาศัยจังหวะมันเผลออ้อมไปเสียบข้างหลังทันที',
          en: 'Don’t waste a second looking back. Their mistake. Use the opening and drive a blade into the beast’s flank.',
        },
      },
    ],
  },
  {
    id: 4,
    tag: { th: 'เชลยศึกหลังตีป้อมแตก', en: 'THE CAPTURED GENERAL' },
    prompt: {
      th: 'ตีป้อมแตกแล้วจับเป็น "นายพลข้าศึก" ได้ คุณจะจัดการมันยังไง?',
      en: 'The fortress falls and you capture the enemy general alive. What is their fate?',
    },
    choices: [
      {
        id: 'q4-karui',
        faction: 'karui',
        text: {
          th: 'ยื่นอาวุธให้มันดวลเดี่ยว ถ้าสู้สมศักดิ์ศรีก็ให้ตายอย่างนักรบ แต่ถ้าป๊อดก็เชือดทิ้งตรงนั้นแหละ',
          en: 'Hand them a weapon for a fair duel. Fight with honor and die a warrior; cower and get butchered on the spot.',
        },
      },
      {
        id: 'q4-maraketh',
        faction: 'maraketh',
        text: {
          th: 'ไม่ฆ่าหรอก จับไปทำพิธีผนึกวิญญาณเป็นข้ารับใช้ไปตลอดกาล ใช้ประโยชน์ให้คุ้มกว่าฆ่าทิ้ง',
          en: 'Why kill them? Bind their soul as a servant forever. Better to squeeze some real use out of them.',
        },
      },
      {
        id: 'q4-ezomyte',
        faction: 'ezomyte',
        text: {
          th: 'แขวนมันไว้บนต้นไม้ใหญ่หน้าป้อม ให้ฝูงอีกากับหมาป่าจัดการ เป็นคำเตือนให้พวกที่คิดจะมารุกราน',
          en: 'Hang them from the great tree outside the keep for the crows and wolves, as a warning to the next invader.',
        },
      },
    ],
  },
  {
    id: 5,
    tag: { th: 'บททดสอบแห่ง VAAL ORB', en: 'TEMPTATION OF THE VAAL' },
    prompt: {
      th: 'เพิ่งได้ดาบอย่างเทพมา แต่ในมือมี Vaal Orb ที่กดแล้วอาจจะเทพกว่าเดิม... หรือพังเป็นเศษเหล็ก',
      en: 'You just got a god-tier blade, and there’s a Vaal Orb in your hand: legendary upgrade or total brick.',
    },
    choices: [
      {
        id: 'q5-karui',
        faction: 'karui',
        text: {
          th: 'กดเลย! พังก็แปลว่าบรรพบุรุษไม่ประทานพร ถ้าติดคือโคตรตำนาน',
          en: 'Slam it! If it bricks, the ancestors didn’t bless it. If it hits, it becomes legend.',
        },
      },
      {
        id: 'q5-maraketh',
        faction: 'maraketh',
        text: {
          th: 'ไม่กด เก็บไปขายเอาเงินมาซื้อเสบียงกับเกราะให้กองทัพดีกว่า เอาของดีๆ มาเสี่ยงดวงพังฟรีๆ ทำไม',
          en: 'Never. Sell it for gold to buy supplies and armor. Why gamble away good steel on a coin flip?',
        },
      },
      {
        id: 'q5-ezomyte',
        faction: 'ezomyte',
        text: {
          th: 'ไม่แตะของต้องสาปเด็ดขาด ของอัปมงคลพวกนี้มีแต่จะพาความชิบหายมาสู่แผ่นดินเรา',
          en: 'Never touch that cursed filth. Corruption has only ever brought ruin to our land.',
        },
      },
    ],
  },
  {
    id: 6,
    tag: { th: 'บทลงโทษคนผิดกฎ', en: 'JUDGMENT IN THE STRONGHOLD' },
    prompt: {
      th: 'คนในฐานทำผิดกฎร้ายแรงจนเกือบทำให้ทุกคนตายกันหมด จะลงโทษยังไง?',
      en: 'Someone in your stronghold breaks a sacred rule and nearly gets everyone killed. How do you punish them?',
    },
    choices: [
      {
        id: 'q6-maraketh',
        faction: 'maraketh',
        text: {
          th: 'ให้มันไปพิสูจน์ตัวเองในสนามทดสอบสุดโหด ถ้าผ่านได้ถือว่าล้างบาป ถ้าตายก็ถือว่าสมควร',
          en: 'Throw them into a brutal proving trial. Survive and earn absolution; die and the debt is paid.',
        },
      },
      {
        id: 'q6-ezomyte',
        faction: 'ezomyte',
        text: {
          th: 'ไล่มันออกจากเผ่า ห้ามเหยียบแผ่นดินนี้อีก และห้ามใครเอ่ยชื่อมันอีกต่อไป',
          en: 'Banish them from the clan forever, barred from our soil, and forbid anyone from speaking their name again.',
        },
      },
      {
        id: 'q6-karui',
        faction: 'karui',
        text: {
          th: 'ให้มันออกไปสู้กับศัตรูตัวคนเดียวแบบไม่ใส่เกราะ ตายในสนามรบยังดีกว่าอยู่อย่างอัปยศ',
          en: 'Send them alone against the enemy with no armor. Dying in battle beats living in shame.',
        },
      },
    ],
  },
  {
    id: 7,
    tag: { th: 'วันว่างในป้อม', en: 'BETWEEN SIEGES' },
    prompt: {
      th: 'วันว่างๆ ไม่มีศึกตีปราสาท คุณมักจะทำอะไร?',
      en: 'A rare quiet day with no castle sieges on the horizon. How do you spend it?',
    },
    choices: [
      {
        id: 'q7-karui',
        faction: 'karui',
        text: {
          th: 'ซ้อมประลองกำลังกับลูกน้อง ไม่ก็ลงไปขุดแร่กับสักลายเพิ่ม',
          en: 'Sparring with the warriors, mining jade in the pits, or getting fresh war tattoos.',
        },
      },
      {
        id: 'q7-ezomyte',
        faction: 'ezomyte',
        text: {
          th: 'เข้าป่าล่าสัตว์ กลับมานั่งดื่มเหล้ารอบกองไฟ ฟังคนเฒ่าเล่าตำนานบรรพบุรุษ',
          en: 'Hunting in the wilds, then drinking around the bonfire listening to elders tell tales of the ancestors.',
        },
      },
      {
        id: 'q7-maraketh',
        faction: 'maraketh',
        text: {
          th: 'ตรวจคลังเสบียง ซ่อมบำรุงอาวุธกับเกราะให้กองกำลัง แล้วซ้อมรับมือศึกหน้า',
          en: 'Checking the rations, inspecting armor and weapons, and drilling the troops for the next siege.',
        },
      },
    ],
  },
  {
    id: 8,
    tag: { th: 'พิธีศพแห่งนักรบ', en: 'FINAL RITES' },
    prompt: {
      th: 'ถ้าวันหนึ่งคุณตายคาสนามรบ อยากให้คนจัดการศพคุณยังไง?',
      en: 'If you finally fall on the battlefield, how do you want your body laid to rest?',
    },
    choices: [
      {
        id: 'q8-karui',
        faction: 'karui',
        text: {
          th: 'ทิ้งร่างไว้ให้นกนางนวลกับผืนดินรับไป ส่งวิญญาณกลับไปหาบรรพบุรุษ',
          en: 'Leave my body to the earth and the gulls, so my spirit is carried home to the ancestors.',
        },
      },
      {
        id: 'q8-maraketh',
        faction: 'maraketh',
        text: {
          th: 'ทำพิธีฝังศพบนฟากฟ้า (Sky Burial) อย่างสมเกียรติในฐานะผู้คู่ควร',
          en: 'Grant me a Sky Burial upon the high peaks, the honor reserved only for the worthy.',
        },
      },
      {
        id: 'q8-ezomyte',
        faction: 'ezomyte',
        text: {
          th: 'เผาพร้อมอาวุธคู่ใจ แล้วร้องเพลงเล่าเรื่องราวของข้าในวงเหล้าทุกคืนวันเพ็ญ',
          en: 'Burn me on a pyre with my weapon, and sing my story over ale every full moon.',
        },
      },
    ],
  },
]
