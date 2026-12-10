// Demo scripts, taken from the scenes tested on staging (each scene has an English and a Thai version).
// dir: the call direction the scene needs. lines: what the customer says, per start language.
// A scene marked mixed switches language on purpose, so both languages use the same lines.
window.SCENARIOS = [
  {
    id: 'offer', dir: 'outbound', tags: ['Outbound offer', 'Objection', 'Language switch', 'OTP'],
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
    note: { en: 'A lucky-draw question while the OTP is pending. Nothing is redeemed until the code arrives.', th: 'ถามเรื่องลุ้นรางวัลระหว่างรอ OTP ไม่มีการแลกจนกว่าจะได้รหัส' },
    lines: {
      en: ['I want to redeem PLAY PREMIUM', 'yes, on my number', 'Wait, what lucky draws are running now?', '482 913'],
      th: ['อยากแลก PLAY PREMIUM ค่ะ', 'ค่ะ เข้าเบอร์ตัวเอง', 'เดี๋ยวนะคะ ตอนนี้มีลุ้นรางวัลอะไรบ้างคะ', '482 913'],
    },
  },
  {
    id: 'multi', dir: 'inbound', tags: ['Multi-intent', 'Queue', 'OTP'],
    title: { en: 'Two requests in one sentence', th: 'สองเรื่องในประโยคเดียว' },
    note: { en: 'A data pack plus a transfer question. The second waits in the queue and is answered after the redemption.', th: 'แลกเน็ตพร้อมถามเรื่องโอนคะแนน เรื่องที่สองรอคิวและตอบหลังแลกเสร็จ' },
    lines: {
      en: ['I want 5GB data, and how do I transfer points to The 1?', 'yes, my number', '731 905'],
      th: ['อยากแลกเน็ต 5GB แล้วก็โอนคะแนนไป The 1 ยังไงคะ', 'ค่ะ เบอร์ตัวเอง', '731 905'],
    },
  },
  {
    id: 'fanout', dir: 'inbound', tags: ['Fan-out', 'Delegate', 'FAQ'],
    title: { en: 'Broad ask fans out, policy is delegated', th: 'คำถามกว้างกระจายหลายแคมเปญ' },
    note: { en: '"Anything for entertainment?" matches two campaigns. The follow-up comes from the FAQ.', th: 'ถามเรื่องความบันเทิงตรงกับสองแคมเปญ คำถามต่อมาตอบจาก FAQ' },
    lines: {
      en: ['Anything for entertainment?', 'Does PLAY ASIAN renew automatically after 30 days?'],
      th: ['มีอะไรเกี่ยวกับความบันเทิงบ้างคะ', 'PLAY ASIAN ต่ออายุอัตโนมัติหลัง 30 วันไหมคะ'],
    },
  },
  {
    id: 'switch', dir: 'inbound', mixed: true, tags: ['Language switch', 'FAQ'],
    title: { en: 'Thai question, English follow-up', th: 'ถามไทย ต่อด้วยอังกฤษ' },
    note: { en: 'The same conversation switches language between turns (chat, or voice with multilingual on).', th: 'สลับภาษาระหว่างการสนทนา (แชท หรือเสียงเมื่อเปิดหลายภาษา)' },
    lines: {
      en: ['มีส่วนลดร้านอาหารอะไรบ้างคะ', 'MK sounds good. Can I use it together with another privilege in the same bill?'],
      th: ['มีส่วนลดร้านอาหารอะไรบ้างคะ', 'MK sounds good. Can I use it together with another privilege in the same bill?'],
    },
  },
  {
    id: 'data', dir: 'inbound', tags: ['Redemption', 'OTP', 'Balance'],
    title: { en: 'A full data redemption', th: 'แลกเน็ตจนจบ' },
    note: { en: 'From "I want data" to the new balance.', th: 'ตั้งแต่ "อยากแลกเน็ต" จนได้ยอดคะแนนคงเหลือ' },
    lines: {
      en: ['I want to redeem data', '15GB, my own number', 'Go ahead', '205 781'],
      th: ['อยากแลกเน็ตค่ะ', 'เอา 15GB ค่ะ เบอร์ตัวเอง', 'แลกเลยค่ะ', '205 781'],
    },
  },
  {
    id: 'catalog', dir: 'inbound', tags: ['Catalog', 'Privileges', 'Points services'],
    title: { en: 'Quick catalog round', th: 'ถามแคตตาล็อกแบบเร็ว' },
    note: { en: 'Short asks across rewards, privileges and points services, some with two parts.', th: 'ถามสั้นๆ ข้ามของรางวัล สิทธิพิเศษ และบริการคะแนน' },
    lines: {
      en: ['Do you have any Kumamon items?', 'Any discount on a Samsung phone?', 'Any LINE MAN discount? And how do I earn points?'],
      th: ['มีของคุมะมงไหมคะ', 'มีส่วนลดซื้อมือถือ Samsung ไหมคะ', 'มีสติกเกอร์ไลน์ให้แลกไหมคะ แล้วก็อยากได้หม้อทอดไร้น้ำมันด้วยค่ะ'],
    },
  },
];
