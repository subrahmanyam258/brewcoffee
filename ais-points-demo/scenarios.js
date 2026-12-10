// Demo scripts, tested on staging over the web channel and the realtime voice call.
// dir: the call direction the scene needs. lines: what the customer says, per start language.
// finder: the scene turns the campaign finder on for its session (USE_CAMPAIGN_FINDER is off by default).
// Each line has a recorded caller clip in /voice/<id>-<lang>-<n>.pcm, so autoplay works on a live call too.
window.SCENARIOS = [
  {
    id: 'story', dir: 'outbound', star: true,
    tags: ['Outbound offer', 'Objection', 'FAQ delegate', 'OTP', 'Interruption', 'Resume', 'Balance', 'Language switch', 'Multi-intent'],
    title: { en: '★ The full story: one call, every skill', th: '★ ครบทุกความสามารถในสายเดียว' },
    note: {
      en: 'Ploy calls Nawaporn with an offer. She says no, gets a better fit, checks a policy, cuts in with a lucky-draw question in the middle of the OTP, then switches to Thai and asks two things at once. Nothing is lost and every answer is short.',
      th: 'พลอยโทรเสนอแพ็กให้คุณนวพร ลูกค้าปฏิเสธ ได้ตัวเลือกที่เหมาะกว่า ถามเงื่อนไข ถามแทรกเรื่องลุ้นรางวัลระหว่างรอ OTP แล้วสลับเป็นภาษาอังกฤษและถามสองเรื่องพร้อมกัน ไม่มีอะไรตกหล่น',
    },
    beats: {
      en: ['Objection: Ploy asks why and offers a lighter pack', 'Policy question answered from the FAQ (delegated)', 'Pick and number in one breath: straight to the OTP', 'Interruption mid-OTP: answered, the OTP is kept', 'Any code: redeemed, balance worked out exactly', 'Switch to Thai + two asks: both answered in turn', 'Back to English: a one-line goodbye'],
      th: ['ปฏิเสธ: พลอยถามเหตุผลและเสนอแพ็กที่เบากว่า', 'ถามเงื่อนไข ตอบจาก FAQ', 'เลือกแพ็กพร้อมบอกเบอร์: ส่ง OTP ทันที', 'ถามแทรกระหว่างรอ OTP: ตอบแล้วยังรอรหัสต่อ', 'ใส่รหัสใดก็ได้: แลกสำเร็จ คำนวณคะแนนคงเหลือ', 'สลับเป็นอังกฤษ + ถามสองเรื่อง: ตอบครบทีละเรื่อง', 'กลับเป็นไทย: ปิดท้ายสั้นๆ'],
    },
    lines: {
      en: [
        "Hmm, I don't really watch Western films.",
        'PLAY ASIAN sounds nice. Does it renew automatically after 30 days?',
        'Great, add PLAY ASIAN to my number please.',
        'Oh wait, before I forget, what lucky draws are running right now?',
        '739 104',
        'ขอบคุณค่ะ มีส่วนลด LINE MAN ไหมคะ แล้วก็มีของคุมะมงไหมคะ',
        "That's all, thank you Ploy!",
      ],
      th: [
        'อืม ไม่ค่อยได้ดูหนังฝรั่งค่ะ',
        'PLAY ASIAN น่าสนใจค่ะ หมด 30 วันแล้วต่ออายุอัตโนมัติไหมคะ',
        'ดีค่ะ เติม PLAY ASIAN เข้าเบอร์นี้เลยค่ะ',
        'เดี๋ยวนะคะ ก่อนลืม ตอนนี้มีลุ้นรางวัลอะไรบ้างคะ',
        '739 104',
        'Thanks! Any LINE MAN discount? And do you have Kumamon items?',
        'ขอบคุณมากค่ะ แค่นี้ค่ะ',
      ],
    },
  },
  {
    id: 'offer', dir: 'outbound', tags: ['Outbound offer', 'Objection', 'OTP'],
    title: { en: 'Outbound offer: a no, then a yes', th: 'โทรเสนอแพ็ก: ปฏิเสธ แล้วตกลง' },
    note: { en: 'Ploy offers PLAY PREMIUM. The customer declines, takes a lighter pack and confirms with an OTP.', th: 'พลอยเสนอ PLAY PREMIUM ลูกค้าปฏิเสธ เลือกแพ็กที่เบากว่า แล้วยืนยันด้วย OTP' },
    lines: {
      en: ["I don't really watch Western films, I'll pass", 'Sure, PLAY ASIAN on my number please', '739 104'],
      th: ['ไม่ค่อยได้ดูหนังฝรั่งค่ะ ไม่เอาดีกว่า', 'เอา PLAY ASIAN เข้าเบอร์นี้ค่ะ', '739 104'],
    },
  },
  {
    id: 'interrupt', dir: 'inbound', tags: ['Interruption', 'Resume', 'OTP gate'],
    title: { en: 'Interruption in the middle of an OTP', th: 'ถามแทรกระหว่างรอ OTP' },
    note: { en: 'A lucky-draw question while the OTP is pending. Nothing is redeemed until the code arrives, and the code still works after the detour.', th: 'ถามเรื่องลุ้นรางวัลระหว่างรอ OTP ไม่มีการแลกจนกว่าจะได้รหัส และรหัสยังใช้ได้หลังถามแทรก' },
    lines: {
      en: ['I want to redeem PLAY PREMIUM', 'yes, on my number', 'Wait, what lucky draws are running now?', '482 913'],
      th: ['อยากแลก PLAY PREMIUM ค่ะ', 'ค่ะ เข้าเบอร์ตัวเอง', 'เดี๋ยวนะคะ ตอนนี้มีลุ้นรางวัลอะไรบ้างคะ', '482 913'],
    },
  },
  {
    id: 'multi', dir: 'inbound', tags: ['Multi-intent', 'Queue', 'OTP'],
    title: { en: 'Two requests in one sentence', th: 'สองเรื่องในประโยคเดียว' },
    note: { en: 'A data pack plus a transfer question. The second waits in the queue and is answered right after the redemption.', th: 'แลกเน็ตพร้อมถามเรื่องโอนคะแนน เรื่องที่สองรอคิวและตอบต่อทันทีหลังแลกเสร็จ' },
    lines: {
      en: ['I want 5GB data, and how do I transfer points to The 1?', 'yes, my number', '731 905'],
      th: ['อยากแลกเน็ต 5GB แล้วก็โอนคะแนนไป The 1 ยังไงคะ', 'ค่ะ เบอร์ตัวเอง', '731 905'],
    },
  },
  {
    id: 'fanout', dir: 'inbound', finder: true, tags: ['Fan-out', 'Campaign finder', 'Delegate', 'FAQ'],
    title: { en: 'Broad ask fans out across every specialist', th: 'คำถามกว้าง ค้นทุกแคมเปญพร้อมกัน' },
    note: { en: 'This scene turns the campaign finder on: "Anything for entertainment?" is checked by every specialist at once (movie discounts and PLAY packages). The follow-up comes from the FAQ.', th: 'ฉากนี้เปิดตัวค้นหาแคมเปญ: "มีอะไรเกี่ยวกับความบันเทิง" ถูกค้นจากทุกแผนกพร้อมกัน คำถามต่อมาตอบจาก FAQ' },
    lines: {
      en: ['Anything for entertainment?', 'Does PLAY ASIAN renew automatically after 30 days?'],
      th: ['มีอะไรเกี่ยวกับความบันเทิงบ้างคะ', 'PLAY ASIAN ต่ออายุอัตโนมัติหลัง 30 วันไหมคะ'],
    },
  },
  {
    id: 'switch', dir: 'inbound', mixed: true, tags: ['Language switch', 'FAQ', 'SMS'],
    title: { en: 'Thai, English, Thai again', th: 'ไทย อังกฤษ แล้วกลับเป็นไทย' },
    note: { en: 'The customer changes language every turn and Ploy follows each time, keeping the context (chat, or voice with multilingual on).', th: 'ลูกค้าเปลี่ยนภาษาทุกครั้ง พลอยตามทันและจำบริบทได้ (แชท หรือเสียงเมื่อเปิดหลายภาษา)' },
    lines: {
      en: ['มีส่วนลดร้านอาหารอะไรบ้างคะ', 'MK sounds good. Can I use it together with another privilege in the same bill?', 'โอเคค่ะ ส่งลิงก์ทาง SMS ให้หน่อยค่ะ'],
      th: ['มีส่วนลดร้านอาหารอะไรบ้างคะ', 'MK sounds good. Can I use it together with another privilege in the same bill?', 'โอเคค่ะ ส่งลิงก์ทาง SMS ให้หน่อยค่ะ'],
    },
  },
  {
    id: 'data', dir: 'inbound', tags: ['Redemption', 'OTP', 'Balance'],
    title: { en: 'A full data redemption', th: 'แลกเน็ตจนจบ' },
    note: { en: 'From "I want data" to the new balance, worked out exactly.', th: 'ตั้งแต่ "อยากแลกเน็ต" จนได้ยอดคะแนนคงเหลือที่ถูกต้อง' },
    lines: {
      en: ['I want to redeem data', '15GB, my own number', 'Go ahead', '205 781'],
      th: ['อยากแลกเน็ตค่ะ', 'เอา 15GB ค่ะ เบอร์ตัวเอง', 'แลกเลยค่ะ', '205 781'],
    },
  },
  {
    id: 'catalog', dir: 'inbound', tags: ['Catalog', 'Points check', 'Multi-intent'],
    title: { en: 'Rewards with a points check', th: 'ของรางวัล พร้อมเช็กคะแนน' },
    note: { en: 'A collectible, a "do I have enough?" check against the real balance, then a phone deal and a points question in one message.', th: 'ของสะสม เช็กว่าคะแนนพอไหมจากยอดจริง แล้วถามส่วนลดมือถือกับวิธีสะสมคะแนนในข้อความเดียว' },
    lines: {
      en: ['Do you have any Kumamon items?', 'Do I have enough points for the plush doll?', 'Any discount on a Samsung phone? And how do I earn more points?'],
      th: ['มีของคุมะมงไหมคะ', 'คะแนนพอแลกตุ๊กตาไหมคะ', 'มีส่วนลดมือถือ Samsung ไหมคะ แล้วสะสมคะแนนเพิ่มยังไงคะ'],
    },
  },
];
