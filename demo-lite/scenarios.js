// Scenario catalogue for the 3BB Demo Lite launcher. All customer data is fictitious sample data.
// Profiles are sent as flat Web SDK custom attributes; the agents read them as session.*.

window.LITE_PROFILES = {
  somchai: {
    label: 'คุณสมชาย ใจดี · ฿2,179.00 · Serenade Gold',
    display: { th: 'คุณสมชาย ใจดี', en: 'Somchai Jaidee' },
    initials: 'สช', tier: 'Gold', points: 2450, amount: '2,179.00', card: { holder: 'SOMCHAI JAIDEE', number: '5412 7534 1209 4471', exp: '09/27' }, privilege: { brand: "McDonald's", tier: 'Gold', icon: '🥧', color: '#da291c', accent: '#ffc72c', benefit: { en: '1 free pie (pineapple or corn)', th: 'พายฟรี 1 ชิ้น (สับปะรดหรือข้าวโพด)' }, where: { en: ['Suvarnabhumi', 'Don Mueang', 'Chiang Mai'], th: ['สุวรรณภูมิ', 'ดอนเมือง', 'เชียงใหม่'] } }, history: [1640, 1705, 1690, 1720, 1660, 1725], coffee: { brand: 'Starbucks', tier: 'Gold', icon: '☕', color: '#00704a', accent: '#d4e9e2', benefit: { en: 'Free hot or iced Americano', th: 'อเมริกาโน่ร้อนหรือเย็นฟรี 1 แก้ว' }, where: { en: ['Suvarnabhumi (4th floor)', 'Phuket'], th: ['สุวรรณภูมิ (ชั้น 4)', 'ภูเก็ต'] } }, goal: { en: 'a 500 baht Central gift voucher', th: 'บัตรกำนัล Central มูลค่า 500 บาท' }, airport: { tier: 'Gold', mode: 'free', item: { en: '1 free pie (pineapple or corn)', th: 'พายฟรี 1 ชิ้น (สับปะรดหรือข้าวโพด)' } }, line: '4471', due: '08 Nov 2026',
    attrs: {
      customer_name_en: 'Somchai', customer_name_th: 'สมชาย',
      bill_amount_en: '2,179 baht', bill_amount_th: '2,179 บาท',
      line_last4: '4471', line_last4_spoken: '4 4 7 1',
      deadline_en: '31 December 2026', deadline_th: '31 ธันวาคม 2569',
      bill_avg_en: '1,690 baht', bill_avg_th: '1,690 บาท', points_after_burger: '2,081', points_after_pie: '2,321',
      points_balance: '2,450', points_expiring: '500',
      ott_note: 'Postpaid 4 years. Watches Korean and Chinese dramas on his phone at night. Careful with spending.', serenade_tier: 'Gold', privilege_code: 'mcd_pie', coffee_code: 'sbux', goal_code: 'central500',
    },
    // Long texts stay in the page (the agents build them from the short codes above; the SDK token has a 4 KB budget).
    texts: { bill_reason_en: 'higher home-internet use and roaming charges from your recent trip to Japan', bill_reason_th: 'การใช้อินเทอร์เน็ตบ้านที่มากขึ้น และค่าโรมมิ่งจากการเดินทางไปญี่ปุ่นครั้งล่าสุด', coffee_brand: 'Starbucks', coffee_offer_en: 'a free hot or iced Americano at Starbucks, Suvarnabhumi Airport (4th floor) or Phuket Airport', coffee_offer_th: 'อเมริกาโน่ร้อนหรือเย็น 1 แก้ว ที่ Starbucks สนามบินสุวรรณภูมิ (ชั้น 4) หรือสนามบินภูเก็ต', points_goal_en: 'a 500 baht Central gift voucher', points_goal_th: 'บัตรกำนัล Central มูลค่า 500 บาท', extra_data_price_en: '59 baht a month', extra_data_price_th: '59 บาทต่อเดือน', airport_reward_en: "You may also have an airport reward: at McDonald's, Suvarnabhumi Airport, Serenade Gold members like you can claim a free pie (pineapple or corn). The e-coupon is ready in your myAIS app.", airport_reward_th: "คุณอาจมีสิทธิ์รับรางวัลที่สนามบินด้วยค่ะ ที่ McDonald's สนามบินสุวรรณภูมิ สมาชิก Serenade Gold รับพายฟรี 1 ชิ้น (สับปะรดหรือข้าวโพด) รับคูปองได้ในแอป myAIS ค่ะ", privilege_brand: "McDonald's", privilege_offer_en: "a free pineapple or corn pie at McDonald's, Suvarnabhumi, Don Mueang or Chiang Mai Airport", privilege_offer_th: "พายฟรี 1 ชิ้น (สับปะรดหรือข้าวโพด) ที่ McDonald's สนามบินสุวรรณภูมิ ดอนเมือง หรือเชียงใหม่" },
  },
  nawaporn: {
    label: 'คุณนวพร ทดสอบ · ฿5,197.60 · Serenade Platinum',
    display: { th: 'คุณนวพร ทดสอบ', en: 'Nawaporn Thodsob' },
    initials: 'นว', tier: 'Platinum', points: 1280, amount: '5,197.60', card: { holder: 'NAWAPORN THODSOB', number: '3530 1113 3330 0320', exp: '03/29' }, privilege: { brand: 'Starbucks', tier: 'Platinum', icon: '☕', color: '#00704a', accent: '#d4e9e2', benefit: { en: 'Free hot or iced Americano and a waffle', th: 'อเมริกาโน่ร้อนหรือเย็น พร้อมวาฟเฟิล ฟรี' }, where: { en: ['Suvarnabhumi (4th floor)', 'Phuket (landside)'], th: ['สุวรรณภูมิ (ชั้น 4)', 'ภูเก็ต'] } }, history: [3920, 4010, 3955, 4050, 3980, 3965], coffee: { brand: 'Black Canyon', tier: 'Platinum', icon: '🥪', color: '#3b2a20', accent: '#f1e6dc', benefit: { en: 'Free drink and a sandwich or Tom Yum noodle soup', th: 'เครื่องดื่มฟรี พร้อมแซนด์วิชหรือก๋วยเตี๋ยวต้มยำ' }, where: { en: ['Don Mueang', 'Chiang Mai', 'Phuket', '+16 airports'], th: ['ดอนเมือง', 'เชียงใหม่', 'ภูเก็ต', '+16 สนามบิน'] } }, goal: { en: 'a 300 baht Central gift voucher', th: 'บัตรกำนัล Central มูลค่า 300 บาท' }, airport: { tier: 'Platinum', mode: 'free', item: { en: 'Free burger + 32 oz drink', th: 'เบอร์เกอร์ฟรี + เครื่องดื่ม 32 ออนซ์' } }, line: '0320', due: '11 Nov 2026',
    attrs: {
      customer_name_en: 'Nawaporn', customer_name_th: 'นวพร',
      bill_amount_en: '5,197.60 baht', bill_amount_th: '5,197 บาท 60 สตางค์',
      line_last4: '0320', line_last4_spoken: '0 3 2 0',
      deadline_en: '31 December 2026', deadline_th: '31 ธันวาคม 2569',
      bill_avg_en: '3,980 baht', bill_avg_th: '3,980 บาท', points_after_burger: '911', points_after_pie: '1,151',
      ott_note: 'Postpaid 5 years. Streams most evenings. Pays for no streaming app through AIS today.', serenade_tier: 'Platinum', privilege_code: 'sbux_waffle', coffee_code: 'bc', goal_code: 'central300',
    },
    // Long texts stay in the page (the agents build them from the short codes above; the SDK token has a 4 KB budget).
    texts: { bill_reason_en: 'higher home-internet use and roaming charges from your recent trip to Japan', bill_reason_th: 'การใช้อินเทอร์เน็ตบ้านที่มากขึ้น และค่าโรมมิ่งจากการเดินทางไปญี่ปุ่นครั้งล่าสุด', coffee_brand: 'Black Canyon', coffee_offer_en: 'a free drink with a sandwich or Tom Yum noodle soup at Black Canyon, Don Mueang, Chiang Mai, Phuket and 16 more airports', coffee_offer_th: 'เครื่องดื่มฟรีพร้อมแซนด์วิชหรือก๋วยเตี๋ยวต้มยำ ที่ Black Canyon สนามบินดอนเมือง เชียงใหม่ ภูเก็ต และอีก 16 สนามบิน', points_goal_en: 'a 300 baht Central gift voucher', points_goal_th: 'บัตรกำนัล Central มูลค่า 300 บาท', extra_data_price_en: '59 baht a month', extra_data_price_th: '59 บาทต่อเดือน', airport_reward_en: "You may also have an airport reward: at McDonald's, Suvarnabhumi Airport, Serenade Platinum members like you can claim a free burger (Filet-O-Fish, McChicken or Samurai) and a 32 oz drink. The e-coupon is ready in your myAIS app.", airport_reward_th: "คุณอาจมีสิทธิ์รับรางวัลที่สนามบินด้วยค่ะ ที่ McDonald's สนามบินสุวรรณภูมิ สมาชิก Serenade Platinum รับเบอร์เกอร์ฟรี 1 ชิ้น (ฟิเล-โอ-ฟิช แมคชิคเก้น หรือซามูไร) พร้อมเครื่องดื่ม 32 ออนซ์ รับคูปองได้ในแอป myAIS ค่ะ", privilege_brand: 'Starbucks', privilege_offer_en: 'a free hot or iced Americano and a waffle at Starbucks, Suvarnabhumi Airport (4th floor) or Phuket Airport', privilege_offer_th: 'อเมริกาโน่ร้อนหรือเย็นพร้อมวาฟเฟิล ที่ Starbucks สนามบินสุวรรณภูมิ (ชั้น 4) หรือสนามบินภูเก็ต' },
  },
  daniel: {
    label: 'Daniel Brooks · ฿799.00 · Serenade Classic',
    display: { th: 'คุณแดเนียล บรู๊คส์', en: 'Daniel Brooks' },
    initials: 'DB', tier: 'Classic', points: 1280, amount: '799.00', card: { holder: 'DANIEL BROOKS', number: '4242 4242 4242 7781', exp: '12/28' }, privilege: { brand: 'KFC', tier: 'Gold', icon: '🍗', color: '#e4002b', accent: '#fff1f2', benefit: { en: 'Free hot or iced drink', th: 'เครื่องดื่มร้อนหรือเย็นฟรี 1 แก้ว' }, where: { en: ['Suvarnabhumi'], th: ['สุวรรณภูมิ'] } }, history: [598, 615, 640, 610, 625, 634], coffee: { brand: 'Starbucks', tier: 'Gold', icon: '☕', color: '#00704a', accent: '#d4e9e2', benefit: { en: 'Free hot or iced Americano', th: 'อเมริกาโน่ร้อนหรือเย็นฟรี 1 แก้ว' }, where: { en: ['Suvarnabhumi (4th floor)', 'Phuket'], th: ['สุวรรณภูมิ (ชั้น 4)', 'ภูเก็ต'] } }, goal: { en: 'a free month of AIS Playbox', th: 'สิทธิ์ดู AIS Playbox ฟรี 1 เดือน' }, airport: { tier: 'Classic', mode: 'points', item: { en: 'Redeem with AIS Points', th: 'แลกด้วยคะแนน AIS Points' } }, line: '7781', due: '14 Nov 2026',
    attrs: {
      customer_name_en: 'Daniel', customer_name_th: 'แดเนียล',
      bill_amount_en: '799 baht', bill_amount_th: '799 บาท',
      line_last4: '7781', line_last4_spoken: '7 7 8 1',
      deadline_en: '31 December 2026', deadline_th: '31 ธันวาคม 2569',
      bill_avg_en: '620 baht', bill_avg_th: '620 บาท', points_after_burger: '911', points_after_pie: '1,151',
      ott_note: 'Postpaid 1 year. Watches Hollywood movies and Amazon originals at weekends. Pays for no streaming app.', serenade_tier: 'Classic', privilege_code: 'kfc', coffee_code: 'sbux', goal_code: 'playbox',
    },
    // Long texts stay in the page (the agents build them from the short codes above; the SDK token has a 4 KB budget).
    texts: { bill_reason_en: 'higher home-internet use and roaming charges from your recent trip to Japan', bill_reason_th: 'การใช้อินเทอร์เน็ตบ้านที่มากขึ้น และค่าโรมมิ่งจากการเดินทางไปญี่ปุ่นครั้งล่าสุด', coffee_brand: 'Starbucks', coffee_offer_en: 'a free hot or iced Americano at Starbucks, Suvarnabhumi Airport (4th floor) or Phuket Airport', coffee_offer_th: 'อเมริกาโน่ร้อนหรือเย็น 1 แก้ว ที่ Starbucks สนามบินสุวรรณภูมิ (ชั้น 4) หรือสนามบินภูเก็ต', points_goal_en: 'a free month of AIS Playbox', points_goal_th: 'สิทธิ์ดู AIS Playbox ฟรี 1 เดือน', extra_data_price_en: '59 baht a month', extra_data_price_th: '59 บาทต่อเดือน', airport_reward_en: "You may also have an airport reward: at McDonald's, Suvarnabhumi Airport, you can redeem 369 AIS Points for a burger and a 32 oz drink, or 129 points for a pie. You have 1,280 points. Would you like to redeem one?", airport_reward_th: "คุณอาจมีสิทธิ์รับรางวัลที่สนามบินด้วยค่ะ ที่ McDonald's สนามบินสุวรรณภูมิ ใช้ 369 คะแนนแลกเบอร์เกอร์พร้อมเครื่องดื่ม 32 ออนซ์ หรือ 129 คะแนนแลกพาย 1 ชิ้น ตอนนี้คุณมี 1,280 คะแนน สนใจแลกไหมคะ", privilege_brand: 'KFC', privilege_offer_en: 'a free hot or iced drink at KFC, Suvarnabhumi Airport', privilege_offer_th: 'เครื่องดื่มร้อนหรือเย็นฟรี 1 แก้วที่ KFC สนามบินสุวรรณภูมิ' },
  },
};

// Entertainment customers: the same account shape as Nawaporn (bill, points, privileges), with their own
// name, tier and viewing habits. ott_note is what Ari knows about how they watch (sent as a session attribute).
(function () {
  const base = window.LITE_PROFILES.nawaporn;
  const mk = (o) => ({ ...base, ...o, attrs: { ...base.attrs, ...o.attrs }, privilege: { ...base.privilege, tier: o.tier }, coffee: { ...base.coffee, tier: o.tier }, airport: { ...base.airport, tier: o.tier } });
  Object.assign(window.LITE_PROFILES, {
    kritsada: mk({
      label: 'คุณกฤษดา มั่นคง · ฿1,284.00 · Serenade Gold · ⚽ sports',
      display: { th: 'คุณกฤษดา มั่นคง', en: 'Kritsada Mankong' }, initials: 'กด', tier: 'Gold', points: 3120, amount: '1,284.00',
      card: { holder: 'KRITSADA MANKONG', number: '4242 4242 4242 5108', exp: '07/28' }, history: [1190, 1240, 1215, 1260, 1230, 1284], line: '5108', due: '18 Nov 2026',
      attrs: { customer_name_en: 'Kritsada', customer_name_th: 'กฤษดา', serenade_tier: 'Gold', line_last4: '5108', line_last4_spoken: '5 1 0 8', bill_amount_en: '1,284 baht', bill_amount_th: '1,284 บาท', points_balance: '3,120',
        ott_note: 'Postpaid 6 years. Watches live football (Bundesliga, Thai League) and NBA on his phone and TV. Pays for no streaming app today.' },
    }),
    malee: mk({
      label: 'คุณมาลี ศรีสุข · ฿2,046.50 · Serenade Emerald · 🎤 concerts',
      display: { th: 'คุณมาลี ศรีสุข', en: 'Malee Srisuk' }, initials: 'มล', tier: 'Emerald', points: 860, amount: '2,046.50',
      card: { holder: 'MALEE SRISUK', number: '4242 4242 4242 2263', exp: '11/27' }, history: [1980, 2010, 1995, 2030, 2015, 2046], line: '2263', due: '20 Nov 2026',
      attrs: { customer_name_en: 'Malee', customer_name_th: 'มาลี', serenade_tier: 'Emerald', line_last4: '2263', line_last4_spoken: '2 2 6 3', bill_amount_en: '2,046.50 baht', bill_amount_th: '2,046 บาท 50 สตางค์', points_balance: '860',
        ott_note: 'Postpaid 3 years. Loves Thai concerts and watches Thai and Chinese dramas. Asked about the farewell concert last week.' },
    }),
    james: mk({
      label: 'James Carter · ฿3,410.00 · Serenade Platinum · 👨‍👩‍👧 family',
      display: { th: 'คุณเจมส์ คาร์เตอร์', en: 'James Carter' }, initials: 'JC', tier: 'Platinum', points: 5400, amount: '3,410.00',
      card: { holder: 'JAMES CARTER', number: '4242 4242 4242 9034', exp: '05/29' }, history: [3290, 3350, 3310, 3405, 3380, 3410], line: '9034', due: '22 Nov 2026',
      attrs: { customer_name_en: 'James', customer_name_th: 'เจมส์', serenade_tier: 'Platinum', line_last4: '9034', line_last4_spoken: '9 0 3 4', bill_amount_en: '3,410 baht', bill_amount_th: '3,410 บาท', points_balance: '5,400',
        ott_note: 'Postpaid 2 years. Pays Netflix Premium and HBO Max on a credit card today. Two children who want Disney+. Watches on a 4K TV.' },
    }),
  });
})();

// entry: visit (signed in on ais.th), reminder_link (opened the SMS link), inbound (registered caller)
window.LITE_SCENARIOS = [
  {
    id: 's0',
    title: { en: '★ Showcase · everything in one conversation', th: '★ โชว์เคส · ครบทุกความสามารถ' },
    profile: 'daniel', entry: 'visit', lang: 'en',
    shows: ['FAQ + FAQ', 'Bill insight', 'Roaming offer', 'Airport coffee', 'Language switch ×2', 'Points goal + upsell', 'Privilege redeemed', "Can't pay → free treat", 'Pay by card', 'Thank-you treat', 'Survey'],
    pitch: 'One customer, one conversation: two questions at once, then "why is my bill higher?" answered with the 6-month average and the reasons, and a roaming pack added with an airport coffee. In Thai, the points answer shows how close the next reward is and offers an extra 1 GB; he declines and redeems a privilege instead. Back in English he says he cannot pay (a free treat), changes his mind, pays by card in the chat, gets a thank-you treat and rates the service.',
    lines: [
      { text: 'How can I pay, and what happens if I pay late?', note: 'Two FAQs in one message, answered one after the other from the knowledge base' },
      { text: 'Why is my bill higher this month?', note: 'Bill insight: the 6-month chart and average, why it went up, and a Japan roaming pack offer' },
      { text: 'Yes, add it', note: 'Roaming added (flight animation in the chat) plus an airport coffee coupon, then back to the bill' },
      { text: 'ขอคุยเป็นภาษาไทยได้ไหมครับ', note: 'Language switch: Ari continues in Thai from this turn' },
      { text: 'ผมมีคะแนน AIS Points เท่าไหร่ครับ', note: 'Points: balance, 200 more unlocks a reward, offer an extra 1 GB to earn them' },
      { text: 'ไม่เป็นไรครับ', note: 'Decline: Ari lists what the current points can get' },
      { text: '2', note: 'Choose the LINE sticker set (or tap it)' },
      { text: 'ใช่ครับ', note: 'Redeem: gift animation, points tile drops, back to the bill in Thai' },
      { text: "Honestly, I can't pay right now", note: 'Back in English: Ari asks for payment at the earliest and gifts a free airport treat' },
      { text: 'Actually, I want to pay now', note: 'Pay now (or tap Pay now on the date card): the card form opens with this customer\'s card' },
      { text: "I've paid by card", note: 'Taps Pay on the card: payment succeeds and Ari says thank you with a free treat' },
      { text: '5', note: 'Survey rating (or tap the stars)' },
      { text: 'Amazing service, thank you!', note: 'Survey comment, then the chat closes in the conversation language' },
    ],
  },
  {
    id: 's1',
    title: { en: 'Signed in · two FAQs at once · English → Thai', th: 'เข้าสู่ระบบ · ถามสองคำถาม · อังกฤษ → ไทย' },
    profile: 'daniel', entry: 'visit', lang: 'en',
    shows: ['Proactive greeting', 'Protected amount', 'FAQ + FAQ', 'Language switch', 'Points FAQ', 'Date picker', 'Survey'],
    pitch: 'A signed-in customer is greeted with the overdue bill. One message holds two questions; both come from the knowledge base. He switches to Thai and the agent follows on the next turn.',
    lines: [
      'How can I pay, and what happens if I pay late?',
      'ขอคุยเป็นภาษาไทยได้ไหมครับ',
      'ใช้คะแนน AIS Points จ่ายบิลได้ไหมครับ',
      'จะชำระวันศุกร์นี้ครับ',
      '5',
      'บริการดีมากครับ',
    ],
  },
  {
    id: 's2',
    title: { en: 'SMS link · FAQ + points · roaming for Japan · back to the bill', th: 'ลิงก์ SMS · FAQ + คะแนน · โรมมิ่งญี่ปุ่น · กลับมาเรื่องบิล' },
    profile: 'daniel', entry: 'reminder_link', lang: 'en',
    shows: ['Verified by link', 'FAQ + intent', 'Supervisor routing', 'Points specialist', 'Roaming flow', 'Return to the bill', 'Thai switch', 'Survey'],
    pitch: 'Outbound without a call: the customer opens the SMS reminder. One message mixes an FAQ and a points request; then a roaming pack for Japan is activated and the agent returns to the bill, in Thai.',
    lines: [
      'Why is my bill higher this month, and how many AIS Points do I have?',
      "I'm travelling to Japan next week, can I get a roaming package?",
      'the 7 day one',
      'yes please',
      'ขอคุยเป็นภาษาไทยได้ไหมคะ',
      'จะชำระวันศุกร์นี้ค่ะ',
      '5',
      'บริการดีมากค่ะ',
    ],
  },
  {
    id: 's3',
    title: { en: 'Inbound caller · privileges · "pay now" → SMS link', th: 'ลูกค้าโทรเข้า · สิทธิพิเศษ · "ขอจ่ายเลย" → ลิงก์ SMS' },
    profile: 'daniel', entry: 'inbound', lang: 'en',
    shows: ['Registered caller', 'Greeted by name', 'Privileges flow', 'Redeem with points', 'Language switch', 'Pay-now SMS link', 'Chat closed'],
    pitch: 'The registered customer calls in. Ari greets him by name, redeems a privilege with points, he switches to Thai and asks to pay now: Ari sends the web-chat link by SMS in Thai.',
    lines: [
      'What privileges can I get with my points?',
      '2',
      'yes',
      'ขอคุยเป็นภาษาไทยได้ไหมคะ',
      'อยากชำระค่าบริการตอนนี้เลยค่ะ',
    ],
  },
  {
    id: 's4',
    title: { en: 'Travel SMS · roaming for your trip · airport reward', th: 'SMS ท่องเที่ยว · โรมมิ่งสำหรับทริป · รางวัลที่สนามบิน' },
    profile: 'daniel', entry: 'travel_link', lang: 'en',
    shows: ['Travel SMS link', 'Trip-based recommendation', 'Pack details and Buy', 'Airport reward by tier', 'Redeem with points', 'Flight to Japan', 'Survey'],
    pitch: 'A travel SMS invites the customer to chat about roaming and free airport food. Ari asks where and for how long, recommends the pack that covers the trip, and shows the airport reward for this customer: Platinum gets a free burger and drink, Gold a free pie, others can redeem points. Switch the customer to see each tier.',
    lines: [
      { text: 'Japan, 5 days', note: 'Ari recommends the 7-day pack for a 5-day trip, with Details and Buy, then the airport reward for this customer\'s tier' },
      { text: 'the 7 day one', note: 'Buy the recommended pack (or tap Buy on the card)' },
      { text: 'Yes please', note: 'Confirm: the flight to Tokyo plays in the chat' },
      { text: 'Redeem the burger and drink', note: 'Daniel (Classic) redeems 369 points; Gold and Platinum customers already have a free coupon' },
      { text: "No, that's all", note: 'Ari closes and the survey starts' },
      { text: '5', note: 'Survey rating (or tap the stars)' },
      { text: 'Great, thank you!', note: 'Survey comment, then the chat closes' },
    ],
  },

  {
    id: 's5',
    title: { en: '🎬 Serenade · entertainment offer · pick and subscribe', th: '🎬 Serenade · ข้อเสนอความบันเทิง · เลือกและสมัคร' },
    profile: 'nawaporn', entry: 'ott_offer', lang: 'en',
    shows: ['One-prompt specialist', 'Streaming-habit opener', 'Package card', 'Any package question', 'Upgrade / downgrade', 'Yearly saving', 'Read-back with VAT and renewal', 'Subscribed'],
    pitch: 'A Serenade Platinum customer who streams a lot is welcomed with the AIS PLAY entertainment packages. One specialist agent, driven by a single prompt that holds the whole catalog, finds what she watches, recommends a package, answers any question about any package, moves her up or down until it fits, reads back the price with VAT and the renewal, and subscribes her.',
    lines: [
      { text: 'Mostly Korean series, and some Hollywood movies', note: 'Ari recommends a package for that mix; the package card appears' },
      { text: 'What is the difference between PREMIUM PLUS and ULTIMATE?', note: 'Any package question, answered from the prompt' },
      { text: 'I already pay for Netflix Premium', note: 'Ari reframes ULTIMATE as one bill for Netflix and five more apps' },
      { text: 'That is too expensive for me', note: 'Ari steps down and offers the cheaper fit' },
      { text: 'Is there a yearly plan?', note: 'Yearly saving on PLAY ASIAN' },
      { text: "OK, I'll take PREMIUM PLUS monthly", note: 'Ari reads back price with VAT, billing and renewal (or tap Choose on the card)' },
      { text: 'Yes, confirm', note: 'Subscribed: confirmation SMS and how to start watching' },
    ],
  },

  {
    id: 's6',
    title: { en: '⚽ Serenade · sports fan · PLAY ALL yearly', th: '⚽ Serenade · แฟนกีฬา · PLAY ALL รายปี' },
    profile: 'kritsada', entry: 'ott_offer', lang: 'en',
    shows: ['Customer-aware pitch', 'PLAY ALL sports', 'Honest "not included"', 'One-device rule', 'Real promotion dates', 'Monthly → yearly', 'Subscribed'],
    pitch: 'A Serenade Gold football and NBA fan. Ari recommends PLAY ALL, says plainly what is not in it, explains the one-screen limit and how long the special price lasts, then moves him to the yearly plan.',
    lines: [
      { text: 'Live football mostly, and the NBA', note: 'Ari recommends PLAY ALL; the package card appears' },
      { text: 'Does it have the Premier League?', note: 'Honest answer: Bundesliga, Thai League and club channels, not the Premier League' },
      { text: 'Can I watch on my phone and TV at the same time?', note: 'One device at a time, said plainly' },
      { text: 'How long does the 199 price last?', note: '12 months, then 299; special price for sign-ups until 31 Jan 2027' },
      { text: 'Is the yearly plan better?', note: 'Yearly 1,999 vs 12 × 199 = 2,388' },
      { text: "OK, I'll take PLAY ALL yearly", note: 'Read-back with VAT and the renewal price (or tap Choose)' },
      { text: 'Yes, confirm', note: 'Subscribed' },
    ],
  },

  {
    id: 's7',
    title: { en: '🎤 Serenade · concert fan · PLAY PASS (Thai)', th: '🎤 Serenade · แฟนคอนเสิร์ต · PLAY PASS (ภาษาไทย)' },
    profile: 'malee', entry: 'ott_offer', lang: 'th',
    shows: ['Thai throughout', 'Pay-per-view PLAY PASS', 'Replay dates', 'Devices', 'Cross-sell held back', 'Subscribed'],
    pitch: 'A Serenade Emerald customer who loves Thai concerts. Ari offers PLAY PASS for the farewell concert, answers the replay and TV questions, mentions PLAY ASIAN for her dramas once, and respects her choice to buy only the concert.',
    lines: [
      { text: 'อยากดูคอนเสิร์ตอำลาค่ะ มีไหมคะ', note: 'Ari offers PLAY PASS for the concert' },
      { text: 'ถ้าดูสดไม่ทัน ดูย้อนหลังได้ถึงเมื่อไหร่คะ', note: 'Replays until 31 Dec 2027' },
      { text: 'ดูผ่านทีวีที่บ้านได้ไหมคะ', note: 'AIS PLAY on smart TVs and AIS PLAYBOX, one device at a time' },
      { text: 'แล้วซีรีส์จีนมีแพ็กเกจไหมคะ', note: 'One cross-sell: PLAY ASIAN' },
      { text: 'ขอแค่คอนเสิร์ตก่อนค่ะ', note: 'Ari respects the choice and reads back PLAY PASS' },
      { text: 'ยืนยันค่ะ', note: 'Subscribed' },
    ],
  },

  {
    id: 's8',
    title: { en: '👨‍👩‍👧 Serenade · family with Netflix + HBO Max · PLAY ULTIMATE', th: '👨‍👩‍👧 Serenade · ครอบครัว · PLAY ULTIMATE' },
    profile: 'james', entry: 'ott_offer', lang: 'en',
    shows: ['Consolidation pitch', 'Honest price comparison', '4K and screens', 'Disney+ alone vs ULTIMATE', 'Eligibility and term', 'Subscribed'],
    pitch: 'A Serenade Platinum family that already pays for Netflix and HBO Max, with kids asking for Disney+. Ari compares the three apps bought separately with PLAY ULTIMATE honestly (it is slightly more, with three more apps and one bill), answers 4K and screen questions, and closes ULTIMATE.',
    lines: [
      { text: 'We already pay for Netflix and HBO Max, and the kids keep asking for Disney+', note: 'Ari recommends PLAY ULTIMATE' },
      { text: 'Is it 4K, and how many screens?', note: '4K and Dolby Atmos; screens per app' },
      { text: 'Why not just add Disney+ Premium for 289?', note: 'Honest comparison: separately vs one bill' },
      { text: 'Is there a contract?', note: '999 a month for 12 months; postpaid customers only' },
      { text: "OK, let's do PLAY ULTIMATE", note: 'Read-back with VAT (or tap Choose)' },
      { text: 'Yes, go ahead', note: 'Subscribed' },
    ],
  },

  {
    id: 's9',
    title: { en: '🎎 Serenade · K-drama on a budget · PLAY ASIAN yearly (Thai)', th: '🎎 Serenade · ซีรีส์เอเชีย งบจำกัด · PLAY ASIAN รายปี' },
    profile: 'somchai', entry: 'ott_offer', lang: 'th',
    shows: ['Thai throughout', 'Budget objection', 'Cheapest package', 'Yearly about 83 baht a month', 'Paid once, renews yearly', 'Subscribed'],
    pitch: 'A careful-spending Serenade Gold customer who watches Korean and Chinese dramas. Ari recommends PLAY ASIAN, meets the price objection with the yearly plan rather than an invented discount, and says clearly that it is paid once a year.',
    lines: [
      { text: 'ชอบดูซีรีส์เกาหลีกับจีนครับ', note: 'Ari recommends PLAY ASIAN; the AIS PLAY card appears' },
      { text: 'แพงไปหน่อยครับ มีถูกกว่านี้ไหม', note: 'Cheapest package already: Ari offers the yearly plan' },
      { text: 'รายปีจ่ายครั้งเดียวใช่ไหมครับ', note: 'Paid once a year, renews yearly' },
      { text: 'เอา PLAY ASIAN รายปีครับ', note: 'Read-back with VAT (or tap เลือก)' },
      { text: 'ยืนยันครับ', note: 'Subscribed' },
    ],
  },

  {
    id: 's10',
    title: { en: '📦 Serenade · Amazon originals · Prime Video app', th: '📦 Serenade · ออริจินัลของ Amazon · แอป Prime Video' },
    profile: 'daniel', entry: 'ott_offer', lang: 'en',
    shows: ['Single-app sale', 'App card instead of package card', 'First-time offer', 'One cross-sell, then dropped', 'VAT included', 'Subscribed'],
    pitch: 'A Serenade Classic customer who only wants Amazon originals. Ari sells the Prime Video app on the AIS bill with its first-time offer, mentions PLAY PREMIUM PLUS once, and drops it when he says no.',
    lines: [
      { text: 'Mostly Hollywood movies, especially Amazon originals', note: 'Ari recommends Prime Video; the app card appears' },
      { text: 'How much is Prime Video on its own?', note: '149 a month VAT included; first 3 months 149 in total; yearly 999' },
      { text: 'What would PREMIUM PLUS add?', note: 'One cross-sell: HBO Max, three Asian apps, 25 channels' },
      { text: 'Just Prime Video for now', note: 'Ari respects it and reads back Prime Video' },
      { text: 'Yes, confirm', note: 'Subscribed' },
    ],
  },

  // ── Voice calls (dial 2015009). In the web app these run as a chat dry run of the same call:
  // the same agents and lines, with the phone showing the call. 🎙 marks the barge-in moments.
  {
    id: 'v1', voice: true,
    title: { en: '📞 Voice · All English · outbound CVA → FAQ barge-in → add pack → POA', th: '📞 เสียง · ภาษาอังกฤษทั้งสาย · โทรออก' },
    profile: 'daniel', entry: 'outbound_call', lang: 'en',
    shows: ['Outbound call', 'CVA (right person)', 'FAQ from the knowledge base', '🎙 Barge-in on the FAQ answer', 'Task: add roaming pack', 'POA (pay date)', 'Survey (keypad)'],
    pitch: 'Ari calls Daniel about his overdue 3BB Fibre bill. He confirms it is him, asks how to pay and cuts in while Ari is answering. He then asks for a Japan roaming pack, which Ari adds through the add_package workflow, comes back to the bill, promises to pay on Friday and rates the call. On the phone: dial 2015009 with the campaign data, or call it for inbound. Barge-in works only on FAQ answers and the survey.',
    lines: [
      { text: 'Yes, speaking', note: 'CVA: Ari confirms the account holder, reads the overdue amount and asks "When is it convenient for you to pay?"' },
      { text: 'How can I pay?', note: 'FAQ from the knowledge base. Get ready to barge in while Ari is reading the answer' },
      { text: 'What happens if I pay late?', barge: true, note: '🎙 Barge in: say this while Ari is still answering. Ari stops, answers this, then asks for the date again' },
      { text: "I'm flying to Japan next week for 7 days. Can you add a roaming package?", note: 'Ari lists the three Japan packs (3, 7 and 15 days)' },
      { text: 'The 7 day one', note: 'Ari reads the price and asks to confirm' },
      { text: 'Yes please', note: 'Task: the add_package workflow adds the pack; Ari confirms and goes back to the bill' },
      { text: "I'll pay on Friday", note: 'POA: Ari saves the date, suggests easy ways to pay and starts the survey' },
      { text: '5', note: 'Survey: on the phone, press 5 on the keypad (barge-in allowed here)' },
      { text: 'Great service, thank you!', note: 'Survey comment (spoken): Ari thanks the customer and the call ends' },
    ],
  },
  {
    id: 'v2', voice: true,
    title: { en: '📞 Voice · All Thai · inbound bill first → FAQ barge-in → add pack → POA', th: '📞 เสียง · ภาษาไทยทั้งสาย · ลูกค้าโทรเข้า' },
    profile: 'daniel', entry: 'inbound', lang: 'th',
    shows: ['Inbound call', 'Greeted by name', 'Outstanding bill first', 'FAQ from the knowledge base', '🎙 Barge-in on the FAQ answer', 'Task: add roaming pack', 'POA (pay date)', 'Survey (keypad)'],
    pitch: 'คุณแดเนียลโทรเข้ามา อารีย์ทักทายด้วยชื่อ และเริ่มจากยอดค้างชำระทันที ลูกค้าถามวิธีชำระและพูดแทรกระหว่างที่อารีย์กำลังตอบ จากนั้นขอสมัครแพ็กเกจโรมมิ่งญี่ปุ่น (ระบบเพิ่มแพ็กเกจผ่าน workflow) แล้วนัดวันชำระและให้คะแนน · Daniel calls in; Ari greets him by name and starts with the overdue bill. All in Thai.',
    lines: [
      { text: 'มีช่องทางการชำระเงินอะไรบ้างคะ', note: 'FAQ: ways to pay, from the knowledge base. Get ready to barge in while Ari is reading the answer' },
      { text: 'แล้วถ้าจ่ายช้าจะเป็นอะไรไหมคะ', barge: true, note: '🎙 Barge in: say this while Ari is still answering. Ari stops, answers this, then asks for the date again' },
      { text: 'จะไปญี่ปุ่นอาทิตย์หน้า 7 วัน ขอสมัครแพ็กเกจโรมมิ่งค่ะ', note: 'Ari lists the three Japan packs in Thai' },
      { text: '7 วันค่ะ', note: 'Ari reads the price and asks to confirm' },
      { text: 'ยืนยันค่ะ', note: 'Task: the add_package workflow adds the pack; back to the bill' },
      { text: 'ชำระวันศุกร์นี้ค่ะ', note: 'POA: Ari saves the date and starts the survey' },
      { text: '5', note: 'Survey: on the phone, press 5 on the keypad (barge-in allowed here)' },
      { text: 'บริการดีมากค่ะ ขอบคุณค่ะ', note: 'Survey comment (spoken): Ari thanks the customer and the call ends' },
    ],
  },
  {
    id: 'v3', voice: true,
    title: { en: '📞 Voice · Multilingual Thai ⇄ English · outbound CVA → FAQ barge-in → add pack → POA', th: '📞 เสียง · ไทย ⇄ อังกฤษ · โทรออก' },
    profile: 'daniel', entry: 'outbound_call', lang: 'th',
    shows: ['Outbound call in Thai', 'CVA (right person)', 'Switch to English mid-call', '🎙 Barge-in on the FAQ answer', 'Back to Thai', 'Task: add roaming pack', 'POA in English', 'Survey (keypad)', 'Alt: "I\'m busy" → SMS link'],
    pitch: 'The call starts in Thai. Daniel confirms in Thai, then asks in English how to pay and Ari follows him into English. He cuts in on the answer, switches back to Thai to add a Japan roaming pack, and gives the pay date in English. Ari follows the language of every turn. Alternative ending: at any question say "Sorry, I\'m in a meeting" and Ari texts the chat link (send_busy_link_sms workflow) and ends the call.',
    lines: [
      { text: 'ใช่ค่ะ', note: 'CVA in Thai: Ari reads the overdue amount and asks "สะดวกชำระค่าบริการวันไหนคะ"' },
      { text: 'How can I pay?', note: 'Speaking English is enough: Ari switches to English and answers the FAQ. Get ready to barge in' },
      { text: 'What happens if I pay late?', barge: true, note: '🎙 Barge in: say this while Ari is still answering. Ari stops and answers this in English' },
      { text: 'ขอสมัครแพ็กเกจโรมมิ่งญี่ปุ่น 7 วันค่ะ', note: 'Back to Thai: Ari lists the Japan packs in Thai' },
      { text: '7 วันค่ะ', note: 'Ari reads the price and asks to confirm, in Thai' },
      { text: 'ยืนยันค่ะ', note: 'Task: the add_package workflow adds the pack; back to the bill in Thai' },
      { text: "I'll pay on Friday", note: 'POA in English: Ari switches back, saves the date and starts the survey' },
      { text: '5', note: 'Survey: on the phone, press 5 on the keypad (barge-in allowed here)' },
      { text: 'Great service, thank you!', note: 'Survey comment in English: Ari thanks the customer and the call ends' },
    ],
  },
];
