/**
 * Intermediate Stage: Reading the World
 * 14 authentic, format-native contemporary American English documents organized
 * across 4 cognitive progression tiers:
 *   Tier 1: Explicit practical lookup
 *   Tier 2: Multi-field communication, travel & digital life
 *   Tier 3: Decisions, careers, civic systems & online communities
 *   Tier 4: Internet humor, memes, digital news framing & visual data
 */

export const INTERMEDIATE_TIERS = [
  { id: 'all', label: 'All real-world formats', ja: 'すべて' },
  { id: 1, label: '1 · Everyday Lookup', ja: '1・日常の読み取り' },
  { id: 2, label: '2 · Messages, Travel & Apps', ja: '2・連絡・移動・デジタル' },
  { id: 3, label: '3 · Work, Health & Forums', ja: '3・仕事・医療・SNS' },
  { id: 4, label: '4 · Memes, News & Data', ja: '4・ミーム・ニュース・グラフ' },
]

export const INTERMEDIATE_ITEMS = [
  /* ========================================================================
     TIER 1: EVERYDAY PRACTICAL LOOKUP
     ======================================================================== */
  {
    id: 'diner-menu',
    stage: 'intermediate',
    tier: 1,
    tierLabel: 'Tier 1 · Everyday Lookup',
    domain: 'Everyday Life',
    jaDomain: '日常',
    format: 'menu',
    title: 'Cedar & Salt Diner Menu',
    jaTitle: 'アメリカンダイナーのメニュー',
    subtitle: 'Decode dietary labels, combo upgrades, substitutions, and tipping notes at an American diner.',
    jaSubtitle: '食事制限の記号、サイド変更、追加料金、チップの注意書きを読み取る。',
    readingMinutes: 3,
    glossary: {
      'all-day': { en: 'Served from opening until closing, not only in the morning.', ja: '終日注文可能', pos: 'adjective' },
      'sourdough': { en: 'Slightly tangy, crusty artisan bread made with natural fermentation.', ja: 'サワードウブレッド', pos: 'noun', ipa: '/ˈsaʊ.ər.doʊ/' },
      'hash browns': { en: 'Shredded potatoes pan-fried until crisp and golden.', ja: 'ハッシュブラウン（細切り揚げポテト）', pos: 'noun' },
      'sub': { en: 'Menu shorthand for "substitute" (swap one side dish for another).', ja: '〜に変更（substituteの略）', pos: 'verb' },
      'gratuity': { en: 'Formal word for a tip added automatically for large dining groups.', ja: 'サービス料・チップ', pos: 'noun', ipa: '/ɡrəˈtuː.ə.t̬i/' },
      'GF': { en: 'Gluten-free (contains no wheat, barley, or rye).', ja: 'グルテンフリー', pos: 'abbr.' },
      'V': { en: 'Vegetarian (contains no meat or fish).', ja: 'ベジタリアン対応', pos: 'abbr.' },
      'on the side': { en: 'Served in a separate small dish rather than poured over the food.', ja: '別添えで', pos: 'phrase' },
    },
    content: {
      name: 'CEDAR & SALT DINER',
      tagline: 'PORTLAND, OR · ALL-DAY BREAKFAST & LUNCH · EST. 2014',
      sections: [
        {
          heading: 'ALL-DAY BREAKFAST',
          items: [
            {
              name: 'Two-Egg Classic Plate',
              tags: ['GF option'],
              price: '$13.50',
              desc: 'Two cage-free eggs any style, crispy hash browns, and sourdough toast. Add thick-cut bacon or chicken sausage +$3.50.',
            },
            {
              name: 'Buttermilk Griddle Stack (V)',
              tags: ['V'],
              price: '$12.00',
              desc: 'Three fluffy pancakes with whipped butter and pure Vermont maple syrup. Sub gluten-free oat batter +$2.00.',
            },
            {
              name: 'Avocado & Roasted Tomato Toast (V)',
              tags: ['V'],
              price: '$14.00',
              desc: 'Smashed avocado, chili flakes, lemon zest, and poached egg on country sourdough. Ask for no egg to make it vegan.',
            },
          ],
        },
        {
          heading: 'SANDWICHES & BOWLS (Served 11 AM to 3 PM)',
          items: [
            {
              name: 'Crispy Chicken Club',
              tags: [],
              price: '$16.50',
              desc: 'Buttermilk fried chicken, smoked bacon, lettuce, tomato, and herb mayo on brioche. Comes with fries; sub side salad or cup of soup +$2.00.',
            },
            {
              name: 'Harvest Grain Bowl (V, GF)',
              tags: ['V', 'GF'],
              price: '$15.00',
              desc: 'Warm farro-free quinoa, roasted sweet potato, kale, toasted pumpkin seeds, and tahini dressing served on the side.',
            },
          ],
        },
      ],
      finePrint: 'Please inform your server of any food allergies before ordering. Split-plate fee $2.00. An automatic 18% gratuity is added to parties of 6 or more. Prices do not include local tax.',
    },
    questions: [
      {
        q: 'You arrive at 10:15 AM with a vegetarian friend who cannot eat gluten. Which menu item can they order right now without waiting?',
        options: [
          'Harvest Grain Bowl',
          'Buttermilk Griddle Stack with gluten-free oat batter ($14.00 total)',
          'Crispy Chicken Club with a side salad',
        ],
        answer: 1,
        why: 'The Harvest Grain Bowl is only served from 11 AM to 3 PM, whereas All-Day Breakfast is available at 10:15 AM and the pancakes offer a +$2.00 gluten-free oat batter substitution.',
      },
      {
        q: 'Seven friends eat dinner together here. What should they notice about the bill?',
        options: [
          'They get a free dessert for large tables.',
          'An 18% tip (gratuity) is already included automatically, so they do not need to tip a second full 20% by mistake.',
          'Split-plate fees are waived for big tables.',
        ],
        answer: 1,
        why: 'American restaurants frequently add automatic gratuity (18-20%) for parties of 6 or more. Checking the fine print prevents accidentally double-tipping.',
      },
    ],
  },

  {
    id: 'city-signs',
    stage: 'intermediate',
    tier: 1,
    tierLabel: 'Tier 1 · Everyday Lookup',
    domain: 'Everyday Life',
    jaDomain: '日常・標識',
    format: 'signs',
    title: 'Parking, Transit & Trail Notices',
    jaTitle: '駐車標識・地下鉄・公園の案内表示',
    subtitle: 'Read American street parking rules, tow-away warnings, and express subway boards under time pressure.',
    jaSubtitle: 'アメリカで罰金やレッカー移動を避けるための駐車ルールと電車案内。',
    readingMinutes: 3,
    glossary: {
      'tow-away zone': { en: 'An area where illegally parked cars will be towed away at the owner’s expense.', ja: 'レッカー移動区域', pos: 'noun' },
      'street sweeping': { en: 'Scheduled city cleaning trucks that require cars to clear the curb.', ja: '道路清掃（駐車禁止時間）', pos: 'noun' },
      'except': { en: 'Not including; the rule does not apply during this time.', ja: '〜を除く', pos: 'preposition' },
      'express': { en: 'A faster train that skips smaller local stations.', ja: '急行（一部駅を通過）', pos: 'adjective' },
      'outbound': { en: 'Traveling away from the downtown city center.', ja: '郊外行き・下り', pos: 'adjective' },
      'violators': { en: 'People who break the posted rule.', ja: '違反者', pos: 'noun', ipa: '/ˈvaɪ.ə.leɪ.t̬ərz/' },
    },
    content: {
      signs: [
        {
          tone: 'red',
          banner: 'NO PARKING · TOW-AWAY ZONE',
          headline: 'STREET SWEEPING',
          lines: [
            '1st & 3rd TUESDAY of every month',
            '8:00 AM to 11:00 AM',
            '2-Hour Parking all other days, 8 AM to 6 PM (except Sundays & city holidays).',
          ],
          foot: 'Violators cited and towed at owner’s expense.',
        },
        {
          tone: 'transit',
          banner: 'BLUE LINE · PLATFORM 2 (OUTBOUND)',
          headline: 'WEEKEND SERVICE CHANGE',
          lines: [
            'Express trains skip Oak Street, Cedar Ave, and River Park until Sunday 10:00 PM.',
            'For local stops, transfer at Central Station to Shuttle Bus B4 (free with rail pass).',
          ],
          foot: 'Allow 15 extra minutes for airport transfers.',
        },
        {
          tone: 'amber',
          banner: 'CAUTION · TRAIL ADVISORY',
          headline: 'NORTH RIDGE LOOP CLOSED PAST MILE 2',
          lines: [
            'Heavy rain caused mudslides near the creek bridge. Lower Meadow Trail remains open.',
            'Pack out all trash. Dogs must stay on a 6-foot leash at all times.',
          ],
          foot: 'Parks Dept. · Reopening estimated Friday morning.',
        },
        {
          tone: 'dark',
          banner: 'BUILDING ENTRY NOTICE',
          headline: 'ELEVATOR B UNDER MAINTENANCE',
          lines: [
            'Wednesday 9:00 AM to 2:00 PM. Please use Elevator A or the East Stairwell.',
            'Packages arriving during this window will be held at the front desk.',
          ],
          foot: 'Management Office · Ext. 204',
        },
      ],
    },
    questions: [
      {
        q: 'It is the 2nd Tuesday of the month at 9:30 AM. Can you park by the street-sweeping sign for 90 minutes?',
        options: [
          'No, street sweeping is every Tuesday.',
          'Yes! Street sweeping is only on the 1st & 3rd Tuesdays, and 90 minutes is under the 2-hour limit.',
          'No, parking is banned until 6 PM on Tuesdays.',
        ],
        answer: 1,
        why: 'Checking the ordinal numbers ("1st & 3rd Tuesday") carefully shows the 2nd Tuesday only has the standard 2-hour parking limit.',
      },
      {
        q: 'You need to reach Cedar Ave Station on Saturday afternoon. What should you do?',
        options: [
          'Stay on the Express Blue Line directly to Cedar Ave.',
          'Get off at Central Station and take free Shuttle Bus B4.',
          'Walk from the airport.',
        ],
        answer: 1,
        why: 'Express trains skip Cedar Ave all weekend until Sunday 10 PM; riders must transfer at Central Station to Shuttle Bus B4.',
      },
    ],
  },

  {
    id: 'store-receipt',
    stage: 'intermediate',
    tier: 1,
    tierLabel: 'Tier 1 · Everyday Lookup',
    domain: 'Everyday Life',
    jaDomain: '日常・レシート',
    format: 'receipt',
    title: 'Itemized Receipt & Return Policy',
    jaTitle: 'レシートと返品ポリシーの細則',
    subtitle: 'Check sales tax, member discounts, restocking fees, and final-sale exceptions on a US receipt.',
    jaSubtitle: '消費税（外税）、会員割引、開封後返品手数料、返品不可（Final Sale）の見分け方。',
    readingMinutes: 3,
    glossary: {
      'subtotal': { en: 'The total price before sales tax is added.', ja: '小計（税抜き）', pos: 'noun' },
      'sales tax': { en: 'State and city tax added at the register in most US states (not included on the shelf tag).', ja: '売上税（アメリカの店頭価格は通常税抜き）', pos: 'noun' },
      'restocking fee': { en: 'A percentage deducted from your refund when returning opened electronics.', ja: '返品手数料（開封済み家電など）', pos: 'noun' },
      'final sale': { en: 'Clearance items that cannot be returned or exchanged for any reason.', ja: '返品・交換不可（最終処分品）', pos: 'noun' },
      'store credit': { en: 'Money you can only spend inside that same store, not refunded to your card.', ja: 'ストアクレジット（店舗専用返金）', pos: 'noun' },
    },
    content: {
      store: 'NORTHSIDE GOODS & TECH',
      address: '418 Pine Ave, Seattle, WA 98101',
      date: '10/14/2026  04:18 PM  REG #04',
      items: [
        ['USB-C Travel Adapter', '$29.99'],
        ['Noise-Canceling Earbuds', '$89.00'],
        ['  MEMBER SAVINGS (-10%)', '-$8.90'],
        ['Canvas Tote (CLEARANCE*)', '$9.50'],
      ],
      subtotal: '$119.59',
      taxLabel: 'WA SALES TAX (10.25%)',
      tax: '$12.26',
      total: '$131.85',
      payment: 'VISA **** 4821  APPROVED',
      policy: 'RETURNS: Unopened items may be returned within 30 days with original receipt for a full refund. Opened electronics returned within 14 days incur a 15% restocking fee unless defective. Returns without a receipt receive store credit only. *Items marked CLEARANCE are FINAL SALE and non-refundable.',
    },
    questions: [
      {
        q: 'Ten days later, you decide you do not love the earbuds even though they work fine, and you already opened the box. What happens if you bring them back with the receipt?',
        options: [
          'You receive a 100% full refund.',
          'You can return them within 14 days, but a 15% restocking fee will be deducted.',
          'They cannot be returned at all.',
        ],
        answer: 1,
        why: 'Opened non-defective electronics have a shorter 14-day window AND a 15% restocking fee.',
      },
      {
        q: 'Can you return the $9.50 Canvas Tote the next morning if you change your mind?',
        options: [
          'Yes, within 30 days with the receipt.',
          'Only for store credit.',
          'No, items marked CLEARANCE are Final Sale and non-refundable.',
        ],
        answer: 2,
        why: 'The asterisk (*) links CLEARANCE to the bottom fine print stating those items are Final Sale.',
      },
    ],
  },

  {
    id: 'fda-label',
    stage: 'intermediate',
    tier: 1,
    tierLabel: 'Tier 1 · Everyday Lookup',
    domain: 'Health & Everyday',
    jaDomain: '健康・食品表示',
    format: 'label',
    title: 'Nutrition Facts & OTC Medicine Label',
    jaTitle: '食品成分表示と市販薬の注意書き',
    subtitle: 'Spot serving-size math and active-ingredient safety warnings on US packaging.',
    jaSubtitle: '1回分（Serving Size）の罠と、市販風邪薬の有効成分・重複服用警告を読む。',
    readingMinutes: 4,
    glossary: {
      'serving size': { en: 'The single portion used to calculate the calories and nutrients listed below.', ja: '1食分の基準量（1本丸ごとではないことが多い）', pos: 'noun' },
      'added sugars': { en: 'Sweeteners added during processing, separate from natural fruit or milk sugars.', ja: '添加糖分', pos: 'noun' },
      'acetaminophen': { en: 'Common American pain/fever reliever (known as paracetamol in the UK/Japan).', ja: 'アセトアミノフェン（解熱鎮痛成分）', pos: 'noun', ipa: '/əˌsiː.t̬əˈmɪn.ə.fən/' },
      'drowsiness': { en: 'Strong sleepiness that makes driving unsafe.', ja: '眠気', pos: 'noun', ipa: '/ˈdraʊ.zi.nəs/' },
      'exceed': { en: 'Go above a safe limit or maximum number.', ja: '超える', pos: 'verb', ipa: '/ɪkˈsiːd/' },
    },
    content: {
      nutrition: {
        product: 'Iced Honey Oat Latte (16 fl oz bottle)',
        servingsPerContainer: '2 servings per container',
        servingSize: '1 cup (8 fl oz / 240 mL)',
        calories: '170',
        rows: [
          ['Total Fat', '4.5g', '6%'],
          ['Sodium', '140mg', '6%'],
          ['Total Carbohydrate', '29g', '11%'],
          ['  Includes Added Sugars', '18g', '36%'],
          ['Protein', '3g', '6%'],
        ],
      },
      drug: {
        product: 'ClearNight Multi-Symptom Cold & Flu Relief (Liquid Caps)',
        active: 'Acetaminophen 325 mg (Pain reliever/fever reducer) · Dextromethorphan HBr 10 mg (Cough suppressant) · Doxylamine succinate 6.25 mg (Antihistamine)',
        warnings: [
          'LIVER WARNING: This product contains acetaminophen. Severe liver damage may occur if you take more than 4,000 mg of acetaminophen in 24 hours, or take it with other drugs containing acetaminophen.',
          'Marked drowsiness may occur. Avoid alcoholic drinks and be careful when driving a motor vehicle or operating machinery.',
        ],
        directions: 'Adults & children 12 years and over: take 2 capsules with water every 6 hours. Do not exceed 8 capsules in 24 hours.',
      },
    },
    questions: [
      {
        q: 'You drink the entire 16 fl oz bottle of Iced Honey Oat Latte. How many calories and grams of added sugar did you actually consume?',
        options: [
          '170 calories and 18g added sugar.',
          '340 calories and 36g added sugar (because the bottle holds 2 servings).',
          '85 calories and 9g added sugar.',
        ],
        answer: 1,
        why: 'One of the biggest real-world traps on US nutrition labels is checking "servings per container" before reading the bold calorie number!',
      },
      {
        q: 'Why should someone taking ClearNight avoid taking extra Tylenol (acetaminophen) at the same time?',
        options: [
          'Because both contain acetaminophen, and stacking doses risks severe liver damage.',
          'Because it cancels out the cough suppressant.',
          'Because it causes insomnia.',
        ],
        answer: 0,
        why: 'Multi-symptom US cold medicines already include acetaminophen; combining them with another acetaminophen painkiller can silently cross safe liver limits.',
      },
    ],
  },

  /* ========================================================================
     TIER 2: COMMUNICATION, TRAVEL & DIGITAL LIFE
     ======================================================================== */
  {
    id: 'cabin-chat',
    stage: 'intermediate',
    tier: 2,
    tierLabel: 'Tier 2 · Messages & Context',
    domain: 'Personal Messages',
    jaDomain: 'テキストメッセージ',
    format: 'chat',
    title: 'Weekend Cabin Trip Group Chat',
    jaTitle: '週末旅行のグループチャット',
    subtitle: 'Read American texting shorthand, polite hesitation, and shared cost planning in real time.',
    jaSubtitle: 'omw / lmk / tbh などの略語と、さりげない遠慮や割り勘のやり取りを読む。',
    readingMinutes: 4,
    glossary: {
      'lmk': { en: 'Texting shorthand for "let me know".', ja: '教えてね（let me know）', pos: 'abbr.' },
      'tbh': { en: 'Texting shorthand for "to be honest" (softens an honest hesitation).', ja: '正直なところ（to be honest）', pos: 'abbr.' },
      'carpool': { en: 'Share one car together to save gas and parking.', ja: '相乗りする', pos: 'verb' },
      'Venmo': { en: 'Popular American mobile app used by friends to split bills and send money.', ja: 'Venmo（アメリカで定番の割り勘送金アプリ）', pos: 'noun / verb' },
      'omw': { en: 'Texting shorthand for "on my way".', ja: '今向かってる（on my way）', pos: 'abbr.' },
      'works for me': { en: 'Natural American phrase meaning "that plan/time is fine with me".', ja: 'それで大丈夫、都合がいいよ', pos: 'phrase' },
    },
    content: {
      threadName: 'Lake Tahoe Cabin (4)',
      timestamp: 'Thursday · 6:14 PM',
      messages: [
        { sender: 'Maya', me: false, text: 'Hey everyone! Cabin host just sent the door code. Check-in is 4 PM tomorrow. Are we still leaving around 1?' },
        { sender: 'Devon', me: false, text: '1 PM works for me. I can drive if 2 people want to carpool and split gas.' },
        { sender: 'Sora', me: false, text: 'Count me in! Tbh my tires are pretty worn for mountain roads, so riding with you would be amazing.' },
        { sender: 'You', me: true, text: 'Same here, thanks Devon! Should I grab snacks and coffee at Trader Joe’s tonight?' },
        { sender: 'Maya', me: false, text: 'Yes please! Just keep the receipt and we’ll Venmo you tomorrow. Also lmk if anyone has a cooler we can borrow.' },
        { sender: 'Devon', me: false, text: 'Got a medium cooler in my trunk. Picking up Sora at 12:45, then swinging by your place around 1:00. Will text omw when we head out!' },
      ],
    },
    questions: [
      {
        q: 'Why does Sora want to ride in Devon’s car?',
        options: [
          'Sora does not have a driver’s license.',
          'Sora’s tires are worn and not ideal for mountain driving.',
          'Sora wants to leave at 4 PM instead of 1 PM.',
        ],
        answer: 1,
        why: 'Sora uses "Tbh" ("to be honest") to share a practical safety reason cleanly without sounding awkward.',
      },
      {
        q: 'How are the friends handling grocery costs for the snacks and coffee?',
        options: [
          'You pay for everything as a gift.',
          'You save the receipt so everyone can pay their share via Venmo the next day.',
          'Maya already bought all the groceries.',
        ],
        answer: 1,
        why: 'Saving the receipt and splitting afterward via Venmo is standard everyday American friend-group etiquette.',
      },
    ],
  },

  {
    id: 'work-email',
    stage: 'intermediate',
    tier: 2,
    tierLabel: 'Tier 2 · Messages & Context',
    domain: 'Email & Housing',
    jaDomain: 'メール・住まい',
    format: 'email',
    title: 'Rescheduling a Meeting & Landlord Notice',
    jaTitle: '仕事の予定変更と管理会社からの通知メール',
    subtitle: 'Recognize polite workplace indirectness alongside formal US tenant maintenance notices.',
    jaSubtitle: '職場の柔らかい言い回しと、アメリカのアパート管理通知の重要ポイントを同時に読む。',
    readingMinutes: 4,
    glossary: {
      'looping in': { en: 'Adding a coworker into an email thread so they stay informed.', ja: '（メールに）関係者をCCで加える', pos: 'phrasal verb' },
      'push back': { en: 'Move a scheduled meeting or deadline to a later time.', ja: '（予定を）後ろ倒しにする', pos: 'phrasal verb' },
      'heads-up': { en: 'Friendly advance warning so someone is not caught off guard.', ja: '事前の知らせ・共有', pos: 'noun' },
      '24-hour notice': { en: 'Legal advance notice landlords in many US states must give before entering a rented apartment.', ja: '24時間前までの立ち入り事前通知', pos: 'noun' },
      'entry authorization': { en: 'Permission for maintenance staff to open the unit if the tenant is away.', ja: '不在時立ち入り許可', pos: 'noun' },
    },
    content: {
      emails: [
        {
          subject: 'Quick check-in: Pushing Thursday’s Q3 demo by 30 min?',
          from: 'Hannah Morales <h.morales@northstarlabs.com>',
          to: 'Kavi Patel; CC: Marcus Chen',
          date: 'Wed, Oct 15 · 11:08 AM',
          paragraphs: [
            'Hi Kavi,',
            'Looping in Marcus since he is joining the analytics walkthrough. Would it work on your end to push tomorrow’s 2:00 PM demo back to 2:30 PM? Our Austin client call just ran into a conflict, and I want to make sure we have a clean buffer beforehand.',
            'No worries at all if 2:30 is tight: I can also move my end around or send a quick Loom video ahead of time. Just let me know what works best for you!',
            'Best, Hannah',
          ],
        },
        {
          subject: 'Notice of Scheduled Entry: Annual Smoke Detector Inspection (Unit 4B)',
          from: 'Oakridge Property Management <notices@oakridgeliving.com>',
          to: 'Residents of Building 4',
          date: 'Wed, Oct 15 · 2:40 PM',
          paragraphs: [
            'Dear Resident,',
            'This email serves as your official 24-hour notice that city-certified technicians will inspect smoke and carbon monoxide detectors on Friday, Oct 17, between 10:00 AM and 1:00 PM.',
            'You do not need to be home; our maintenance team will enter briefly using the master key and lock up behind them. Please ensure any pets are secured in a separate room or crate during this window. Reply by Thursday at 5:00 PM if you need to request a specific 30-minute window.',
          ],
        },
      ],
    },
    questions: [
      {
        q: 'In Hannah’s workplace email, what is she actually asking Kavi to do?',
        options: [
          'Cancel the Thursday demo permanently.',
          'Confirm whether moving the meeting from 2:00 PM to 2:30 PM works for his schedule.',
          'Join her Austin client call instead.',
        ],
        answer: 1,
        why: '"Push back" means delay to a later time, and her soft phrasing ("Would it work on your end...") is classic polite American workplace calibration.',
      },
      {
        q: 'In the apartment maintenance email, what MUST a tenant with a dog do if they have work on Friday morning?',
        options: [
          'Stay home from work all morning.',
          'Keep their dog safely secured in a separate room or crate (or request a specific 30-minute window by Thursday 5 PM).',
          'Leave their front door unlocked all day.',
        ],
        answer: 1,
        why: 'The technician has a master key, so attendance is optional, but pets must be secured or a specific window arranged before Thursday 5 PM.',
      },
    ],
  },

  {
    id: 'flight-alert',
    stage: 'intermediate',
    tier: 2,
    tierLabel: 'Tier 2 · Messages & Context',
    domain: 'Travel & Transit',
    jaDomain: '旅行・フライト',
    format: 'travel',
    title: 'Flight Confirmation & Gate Change Alert',
    jaTitle: '航空券の予約確認とゲート変更通知',
    subtitle: 'Distinguish boarding time from departure time, Basic Economy bag limits, and flight-credit rules.',
    jaSubtitle: '搭乗時刻と出発時刻の違い、機内持ち込み制限、キャンセル時のクレジット規定を読む。',
    readingMinutes: 4,
    glossary: {
      'Basic Economy': { en: 'Lowest-cost US airline fare that often restricts seat selection and overhead bin bags.', ja: 'ベーシックエコノミー（最安・制限付き運賃）', pos: 'noun' },
      'personal item': { en: 'One small bag (backpack or purse) that fits completely under the seat in front of you.', ja: '身の回り品（前の座席下に入るサイズ）', pos: 'noun' },
      'gate-checked': { en: 'Taken at the boarding gate and placed in the cargo hold, often with an extra fee on Basic fares.', ja: '搭乗口での受託手荷物扱い', pos: 'verb' },
      'doors close': { en: 'The strict cutoff (usually 15 minutes before departure) when boarding permanently ends.', ja: '搭乗口締切（出発15分前など）', pos: 'phrase' },
      'layover': { en: 'Waiting period between two connecting flights at an intermediate airport.', ja: '乗り継ぎ待ち時間', pos: 'noun', ipa: '/ˈleɪ.oʊ.vər/' },
    },
    content: {
      alertBanner: 'GATE UPDATE · Flight PA 418 now departs from Concourse C, Gate C19 (previously B07).',
      recordLocator: 'CONFIRMATION: K8M4QX',
      route: 'SEA (Seattle) → DEN (Denver) → ORD (Chicago O’Hare)',
      legs: [
        {
          flight: 'Pacific Air 418 · Nonstop to Denver',
          boarding: 'Boarding 6:35 AM · Doors Close 7:00 AM',
          depart: 'Departs 7:15 AM (Gate C19)',
          arrive: 'Arrives 10:55 AM (Gate C04)',
          fare: 'Basic Economy · Group 6',
        },
        {
          flight: 'Pacific Air 902 · Connecting to Chicago',
          boarding: '50-minute layover in Denver · Boarding 11:15 AM',
          depart: 'Departs 11:45 AM (Gate C28)',
          arrive: 'Arrives 3:10 PM (Terminal 1)',
          fare: 'Basic Economy · Group 6',
        },
      ],
      baggageNote: 'BAGGAGE RULE: Basic Economy includes ONE personal item (max 17 x 10 x 9 in) that fits under the seat. Full-size carry-on roller bags are NOT included and will be gate-checked for $65 ($35 if paid online before check-in).',
      cancelNote: 'CHANGES & CANCELLATION: Non-refundable after 24 hours from booking. Cancel prior to departure to receive a flight credit valid for 12 months minus a $99 Basic Economy cancellation fee.',
    },
    questions: [
      {
        q: 'You reach Gate C19 at 7:06 AM for the 7:15 AM flight. Will you be allowed to board?',
        options: [
          'Yes, you still have 9 minutes left.',
          'No! Boarding doors strictly close at 7:00 AM (15 minutes before departure).',
          'Only if you upgrade your bag.',
        ],
        answer: 1,
        why: 'US airlines close the aircraft door 15 minutes prior to scheduled departure. Always watch the "Doors Close" time, not just departure time.',
      },
      {
        q: 'You realize you need to bring a full-size rolling carry-on suitcase. What is the smartest move?',
        options: [
          'Bring it straight to Gate C19 and hope nobody notices.',
          'Pay $35 online before check-in rather than paying $65 at the gate.',
          'Buy a second ticket.',
        ],
        answer: 1,
        why: 'Basic Economy does not include overhead carry-on bags, and paying at the gate almost doubles the fee ($65 vs. $35 online).',
      },
    ],
  },

  {
    id: 'app-trial',
    stage: 'intermediate',
    tier: 2,
    tierLabel: 'Tier 2 · Messages & Context',
    domain: 'Digital Life',
    jaDomain: 'デジタル・アプリ',
    format: 'digital',
    title: 'Free Trial Fine Print & Security Alert',
    jaTitle: '無料トライアル自動更新と不審なログイン通知',
    subtitle: 'Spot hidden annual auto-renewals, time-zone cutoffs, and phishing red flags in everyday apps.',
    jaSubtitle: '年額一括課金の罠、解約締切、フィッシング詐欺の見分け方を実例で学ぶ。',
    readingMinutes: 4,
    glossary: {
      'auto-renews': { en: 'Automatically charges your card again unless you actively cancel first.', ja: '自動更新される', pos: 'verb' },
      'billed annually': { en: 'Charged for all 12 months upfront in one lump sum rather than month by month.', ja: '年額一括請求', pos: 'phrase' },
      'prorated': { en: 'Partial refund calculated for only the unused portion of a billing period.', ja: '日割り・月割り計算の', pos: 'adjective', ipa: '/ˌproʊˈreɪ.t̬ɪd/' },
      'phishing': { en: 'A fake email or alert pretending to be a real company to steal your password or card.', ja: 'フィッシング詐欺', pos: 'noun', ipa: '/ˈfɪʃ.ɪŋ/' },
      'domain': { en: 'The main website address before the first slash (where fake lookalike URLs give themselves away).', ja: 'ドメイン名（本物か偽物かを見抜くURL部分）', pos: 'noun' },
    },
    content: {
      cards: [
        {
          kind: 'subscription',
          badge: 'SUBSCRIPTION CHECKOUT',
          title: 'CloudNotes Pro: 7-Day Free Trial',
          highlight: '$0.00 due today · Then $8.99/mo (billed annually at $107.88/year)',
          body: 'Your free trial starts October 15 and ends October 22 at 11:59 PM UTC. Unless you cancel at least 24 hours before the trial ends in Account > Billing, your card on file automatically renews for a full 12-month plan ($107.88). Partial or prorated refunds are not offered after renewal.',
          cta: 'Start 7-Day Free Trial',
        },
        {
          kind: 'security',
          badge: 'INCOMING MESSAGE · CHECK CAREFULLY',
          title: 'URGENT: Your Bank Account Will Be Suspended in 2 Hours!!',
          from: 'security-alert@firstnational-verify-login.info',
          body: 'Dear Valued Customer, we detected an unusual wire transfer. Verify your Social Security Number and PIN immediately at http://firstnational-verify-login.info/restore to prevent permanent account lock.',
          redFlags: [
            'Generic greeting ("Dear Valued Customer") + artificial 2-hour panic deadline',
            'Lookalike sender domain (.info) instead of the bank’s real domain',
            'Asks directly for your PIN and Social Security Number (real US banks never request this via link)',
          ],
        },
      ],
    },
    questions: [
      {
        q: 'If you forget to cancel the CloudNotes free trial by October 21, how much will be charged to your card on October 22?',
        options: [
          '$8.99 for one month.',
          '$107.88 all at once for an entire year, with no partial refund.',
          'Nothing until you click Confirm a second time.',
        ],
        answer: 1,
        why: 'Showing "$8.99/mo" beside tiny text "(billed annually at $107.88/year)" is one of the most common pricing patterns in modern apps.',
      },
      {
        q: 'Which clue most decisively proves the bank security email is phishing?',
        options: [
          'It mentions a wire transfer.',
          'It uses an unrelated `.info` domain and demands your PIN and Social Security Number under a 2-hour threat.',
          'It was sent in the afternoon.',
        ],
        answer: 1,
        why: 'Real banks never demand PINs or SSNs through urgent external links on lookalike domains.',
      },
    ],
  },

  /* ========================================================================
     TIER 3: CAREERS, CIVIC LIFE & SOCIAL COMMUNITIES
     ======================================================================== */
  {
    id: 'job-listing',
    stage: 'intermediate',
    tier: 3,
    tierLabel: 'Tier 3 · Work & Decisions',
    domain: 'Employment',
    jaDomain: '求人・キャリア',
    format: 'job',
    title: 'Online Job Listing: Product Operations Associate',
    jaTitle: 'オンライン求人票を読む（ハイブリッド勤務・待遇・必須要件）',
    subtitle: 'Separate mandatory requirements from preferred experience and evaluate compensation & eligibility.',
    jaSubtitle: '「必須条件」と「歓迎条件」、給与レンジ、401(k)やPTOなどの福利厚生を読み解く。',
    readingMinutes: 5,
    glossary: {
      'Hybrid': { en: 'Work split between in-office days and remote days from home.', ja: 'ハイブリッド勤務（出社とリモート併用）', pos: 'adjective' },
      'Entry-level': { en: 'Suitable for early-career candidates with 0 to 2 years of experience.', ja: '未経験・若手向け', pos: 'adjective' },
      '401(k) match': { en: 'US employer retirement contribution matching part of what you save from your paycheck.', ja: '企業型確定拠出年金のマッチング拠出', pos: 'noun' },
      'PTO': { en: 'Paid Time Off (vacation and personal days you are paid for while away from work).', ja: '有給休暇（Paid Time Off）', pos: 'abbr.' },
      'Preferred': { en: 'Nice-to-have skills that help you stand out, NOT strict barriers to applying.', ja: '歓迎要件（必須ではない）', pos: 'adjective' },
      'work authorization': { en: 'Legal permission to work in the United States without or with visa sponsorship.', ja: '米国での就労資格', pos: 'noun' },
    },
    content: {
      company: 'Veridian Mobility',
      role: 'Product Operations Associate (Entry-Level)',
      location: 'Austin, TX · Hybrid (3 days in office / 2 days remote)',
      chips: ['Full-Time', '$68,000 - $78,000 / year', '401(k) 4% Match', '20 Days PTO', 'Apply by Nov 12'],
      summary: 'Join our 12-person Operations team helping launch electric commuter bike stations across Texas. You will connect field technicians, customer support data, and product managers so every new launch runs smoothly.',
      responsibilities: [
        'Track weekly launch checklists, vendor deliveries, and city permit timelines.',
        'Analyze rider feedback tickets in spreadsheets and highlight recurring hardware issues.',
        'Draft clear internal release notes and quick-reference guides for support staff.',
      ],
      required: [
        'Bachelor’s degree OR 2+ years of equivalent operations, retail lead, or project coordination experience.',
        'Strong comfort with spreadsheets (pivot tables, filtering, basic formulas).',
        'Clear written English and comfort coordinating across teams.',
        'Eligible to work in the United States (sponsorship is not available for this role at this time).',
      ],
      preferred: [
        'Familiarity with SQL, Notion, or Jira.',
        'Prior internship or experience in transit, logistics, or consumer hardware.',
        'Bilingual in English and Spanish or an Asian language.',
      ],
    },
    questions: [
      {
        q: 'You have 2 years of project coordination experience and strong spreadsheet skills, work legally in the US, and have NEVER used SQL or Jira. Should you apply?',
        options: [
          'No, SQL is mandatory.',
          'Yes! SQL and Jira are listed under Preferred (nice-to-have), and you meet every Required qualification.',
          'No, you must have a Master’s degree.',
        ],
        answer: 1,
        why: 'Many job seekers disqualify themselves unnecessarily over "Preferred" skills. Required vs. Preferred is the single most important distinction on American career pages.',
      },
      {
        q: 'What does "Hybrid (3 days in office / 2 days remote)" mean for your weekly schedule?',
        options: [
          'You can live in another country and work 100% remotely.',
          'You commute to the Austin office three days a week and work from home two days a week.',
          'You only work three days a week total.',
        ],
        answer: 1,
        why: 'Hybrid combines a full-time 5-day workweek split between local office attendance and remote days.',
      },
    ],
  },

  {
    id: 'medical-eob',
    stage: 'intermediate',
    tier: 3,
    tierLabel: 'Tier 3 · Health & Civic',
    domain: 'Healthcare & Finance',
    jaDomain: '医療・保険通知',
    format: 'email',
    title: 'Clinic Prep & Insurance Explanation of Benefits',
    jaTitle: '病院の検査前案内と保険給付明細（EOB）',
    subtitle: 'Understand the baffling American healthcare notice that says "THIS IS NOT A BILL" plus copay vs. deductible.',
    jaSubtitle: '「これは請求書ではありません（EOB）」の意味、自己負担額（Deductible / Copay）、絶食指示を読む。',
    readingMinutes: 5,
    glossary: {
      'fasting': { en: 'Not eating food or drinking caloric beverages for a set number of hours before blood tests.', ja: '絶食（検査前の食事制限）', pos: 'noun' },
      'EOB': { en: 'Explanation of Benefits, a summary from your insurer showing how a medical claim was processed (not a bill).', ja: '保険給付明細書（請求書ではない）', pos: 'abbr.' },
      'in-network': { en: 'A doctor or clinic that has a discounted contract rate with your health insurance plan.', ja: '保険提携内（自己負担が大幅に安くなる）', pos: 'adjective' },
      'deductible': { en: 'The amount you pay out of pocket each year before your insurance begins splitting costs.', ja: '年間免責額（デダクティブル）', pos: 'noun', ipa: '/dɪˈdʌk.tə.bəl/' },
      'copay': { en: 'A fixed flat fee (e.g. $25) you pay at the clinic desk for a covered visit.', ja: '定額自己負担（コーペイ）', pos: 'noun', ipa: '/ˈkoʊ.peɪ/' },
    },
    content: {
      emails: [
        {
          subject: 'Appointment Reminder: Annual Wellness Lab Panel (Tomorrow 8:30 AM)',
          from: 'Cascade Family Clinic <portal@cascadeclinic.org>',
          to: 'Patient Portal Message',
          date: 'Tue, Oct 21 · 9:00 AM',
          paragraphs: [
            'Hello! This is a reminder for your annual physical and fasting blood panel tomorrow at 8:30 AM with Dr. Lin (Suite 302).',
            'IMPORTANT PREP: Please do not eat or drink anything except plain water for at least 8 hours before your appointment (no coffee with milk, juice, or gum). Continue taking your regular morning prescriptions unless Dr. Lin advised otherwise. Bring your photo ID and insurance card; your $25 office copay will be collected at check-in.',
          ],
        },
        {
          subject: 'EXPLANATION OF BENEFITS (EOB): THIS IS NOT A BILL',
          from: 'Pacific Shield Health Plan',
          to: 'Member Summary · Claim #88412-A',
          date: 'Processed Nov 02',
          paragraphs: [
            'Provider: Cascade Family Clinic (IN-NETWORK) · Service: Routine Office Visit & Diagnostic Lab',
            'Amount Billed by Clinic: $340.00 | Plan Negotiated Discount: -$195.00 | Plan Paid: $120.00 | Your Estimated Responsibility: $25.00 (already paid as copay at check-in).',
            'Do not send money to Pacific Shield. If any remaining balance applies toward your annual deductible, your clinic will send you a separate statement.',
          ],
        },
      ],
    },
    questions: [
      {
        q: 'The morning of your 8:30 AM blood panel, can you drink an iced oat latte at 7:00 AM?',
        options: [
          'Yes, drinks are fine during fasting.',
          'No! Only plain water is allowed for 8 hours before a fasting blood panel.',
          'Yes, as long as there is no food.',
        ],
        answer: 1,
        why: 'Fasting labs require plain water only; milk, sugar, or juice can skew blood glucose and cholesterol measurements.',
      },
      {
        q: 'You receive the EOB showing "Amount Billed: $340.00" and "Your Estimated Responsibility: $25.00". How much should you mail to Pacific Shield right now?',
        options: [
          '$340.00 immediately.',
          '$0! An EOB is not a bill: the insurer negotiated $195 off, and you already paid your $25 copay at check-in.',
          '$145.00 to cover the clinic.',
        ],
        answer: 1,
        why: 'Seeing "$340 billed" panics many newcomers to the US. Always look for "THIS IS NOT A BILL" and compare "Your Responsibility" against what you already paid.',
      },
    ],
  },

  {
    id: 'reddit-thread',
    stage: 'intermediate',
    tier: 3,
    tierLabel: 'Tier 3 · Social Communities',
    domain: 'Social Media & Forums',
    jaDomain: 'オンライン掲示板（Reddit）',
    format: 'thread',
    title: 'r/AskAnAmerican: Tipping, Ice Water & Grocery Stores',
    jaTitle: 'アメリカの掲示板スレッドを読む（本音・皮肉・編集追記）',
    subtitle: 'Navigate nested replies, Reddit conventions (OP, TL;DR, /s, Edit), and distinguish jokes from earnest advice.',
    jaSubtitle: 'Reddit特有の略語（OP / Edit / /s）や、冗談と本気のアドバイスが混ざる会話構造をつかむ。',
    readingMinutes: 5,
    glossary: {
      'OP': { en: 'Original Poster, the person who started the discussion thread.', ja: 'スレ主・元の投稿者', pos: 'abbr.' },
      '/s': { en: 'Internet tone tag placed after a sentence to signal sarcasm ("I am joking").', ja: '皮肉・冗談の目印（sarcasmの略）', pos: 'tag' },
      'sticker shock': { en: 'Sudden surprise at seeing a higher final price than expected.', ja: '予想以上の値段への驚き', pos: 'noun' },
      'free refills': { en: 'Refilling fountain soda, iced tea, or drip coffee at no extra cost in US diners.', ja: 'おかわり無料', pos: 'noun' },
      'Edit:': { en: 'A later addition by the author clarifying something after reading replies.', ja: '追記（投稿後の編集）', pos: 'label' },
    },
    content: {
      subreddit: 'r/AskAnAmerican',
      title: 'Moving to Chicago next month. What everyday store or restaurant habits still surprise newcomers?',
      author: 'u/kyoto_to_midwest · 4h ago · 412 upvotes',
      opBody: 'First time living in the US! I already know about driving distances, but I keep hearing about tipping screens everywhere and huge grocery aisles. What genuinely caught you off guard?',
      comments: [
        {
          user: 'u/lakefront_coffee',
          votes: '684 pts · 3h ago',
          text: 'The biggest culture shock for my visiting cousin was the tablet flipping around at a self-serve bakery asking for a 20% tip when nobody even poured a drink. General rule: sit-down servers with table service = 18-20%. Counter pickup where you just grab a muffin = tapping "No Tip" or $1 is totally normal; don’t feel guilted by the screen!',
          replies: [
            {
              user: 'u/midwest_dad_jokes',
              votes: '219 pts · 2h ago',
              text: 'Wait, you mean you DON’T tip the self-checkout machine 25% for scanning your own bananas? /s',
            },
            {
              user: 'u/kyoto_to_midwest (OP)',
              votes: '95 pts · 2h ago',
              text: 'Haha okay that actually makes me feel way better! I was worried I’d offend someone at a coffee counter.',
            },
          ],
        },
        {
          user: 'u/grocery_nerd_tx',
          votes: '318 pts · 3h ago',
          text: 'Two grocery things: (1) Shelf tags do NOT include sales tax, so expect minor sticker shock at the register. (2) Every restaurant brings you a massive glass of ice water for free, and fountain sodas usually have free refills. Edit: Also, "How are you?" from a cashier is a friendly hello, not a medical question; just smile and say "Good, how about you?"',
          replies: [],
        },
      ],
    },
    questions: [
      {
        q: 'Why does `u/midwest_dad_jokes` add `/s` at the end of their reply about tipping the self-checkout machine?',
        options: [
          'It stands for "serious": you really should tip machines.',
          'It marks sarcasm so readers know they are teasing about modern tipping screens, not giving literal advice.',
          'It means "sorry".',
        ],
        answer: 1,
        why: 'Without tone of voice or facial expression online, Reddit users use `/s` to signal playful sarcasm.',
      },
      {
        q: 'According to the top comment, when is 18-20% tipping genuinely expected in the US vs. optional?',
        options: [
          'Expected at sit-down restaurants with table service; optional ($0-$1) at quick counter pickup.',
          'Mandatory at grocery stores and bakeries.',
          'Only expected in Chicago.',
        ],
        answer: 0,
        why: 'Distinguishing sit-down service from default tablet prompts saves newcomers huge confusion and stress.',
      },
    ],
  },

  /* ========================================================================
     TIER 4: INTERNET HUMOR, MEMES, NEWS & VISUAL DATA
     ======================================================================== */
  {
    id: 'meme-formats',
    stage: 'intermediate',
    tier: 4,
    tierLabel: 'Tier 4 · Internet Culture & Humor',
    domain: 'Internet Humor & Memes',
    jaDomain: 'ネット文化・ミーム',
    format: 'meme',
    title: 'How Internet Memes Work: 4 Classic Visual Grammars',
    jaTitle: '英語圏のミームを読む：4つの定番フォーマットと裏の意味',
    subtitle: 'Understand why one image carries dozens of jokes by switching live captions and unpacking cultural subtext.',
    jaSubtitle: '同じ1枚の絵に違う言葉を載せて笑いを生む仕組みを、複数バリエーションで体感する。',
    readingMinutes: 6,
    glossary: {
      'relatable': { en: 'So painfully true to everyday human experience that viewers laugh and think "that is literally me."', ja: '「わかりすぎる」「あるある」と共感できる', pos: 'adjective', ipa: '/rɪˈleɪ.t̬ə.bəl/' },
      'understatement': { en: 'Describing an extreme disaster in absurdly calm, tiny words for comic contrast.', ja: '控えめな表現（あえて大げさにせず笑いを誘う）', pos: 'noun' },
      'deadpan': { en: 'Delivering something ridiculous with a completely calm, straight face.', ja: '真顔でボケること', pos: 'adjective' },
      'procrastinating': { en: 'Delaying an important task by doing trivial distractions instead.', ja: '先延ばしにすること', pos: 'verb' },
      'hyper-specific': { en: 'Funny because it describes a tiny odd habit almost everyone secretly shares.', ja: 'やけに細かい（ピンポイントなあるある）', pos: 'adjective' },
    },
    content: {
      intro: 'Knowing every word in a meme rarely explains why people laugh. A meme is a visual grammar: the image supplies the emotional tension (panic, denial, temptation, disappointment), while the caption drops in a fresh everyday situation. Switch between formats and caption variations below to see how one visual template generates completely different jokes.',
      formats: [
        {
          id: 'two-buttons',
          name: 'The Impossible Two-Button Dilemma',
          jaName: '究極の二択ジレンマ',
          image: 'assets/reading/memes/two-buttons.png',
          alt: 'Editorial comic of a sweating person hovering nervously between two shiny red arcade buttons.',
          variations: [
            {
              label: 'Everyday Life',
              caption: 'Button 1: "Go to bed early and feel refreshed"  |  Button 2: "Scroll on my phone until 2 AM for no reason"',
              subtext: 'Mocks the gap between what we genuinely want for ourselves and the silly impulse we actually obey.',
              jaSubtext: '「早く寝たい理想」と「なぜか夜更かしする現実」の板挟みを笑う定番の自虐。',
            },
            {
              label: 'Social Anxiety',
              caption: 'Button 1: "Reply to a text right away"  |  Button 2: "Overthink for 4 days until it is awkward to reply at all"',
              subtext: 'Turns an ordinary small delay into a high-stakes movie bomb-defusal scene through exaggeration.',
              jaSubtext: '返信を少し迷っただけなのに大事件のように深刻化してしまう「あるある」。',
            },
            {
              label: 'Language Learning',
              caption: 'Button 1: "Finally speak up in English"  |  Button 2: "Rehearse the exact sentence silently until the topic changes"',
              subtext: 'Relatable humor works because it turns a private embarrassment into shared warmth.',
              jaSubtext: '頭の中で完璧な英文を練っているうちに話題が変わってしまう、学習者あるある。',
            },
          ],
        },
        {
          id: 'this-is-fine',
          name: 'Calm Amid Chaos ("This Is Fine")',
          jaName: '大惨事の中での平常心',
          image: 'assets/reading/memes/this-is-fine.png',
          alt: 'Editorial cartoon of a polite little dog in a hat sipping coffee calmly while toast burns and papers fly around a chaotic kitchen.',
          variations: [
            {
              label: 'Work & Deadlines',
              caption: '47 unread emails, 2 meetings overlapping, and Wi-Fi just dropped: "This is fine."',
              subtext: 'Classic comic understatement: saying the calmest possible phrase while the picture screams total meltdown.',
              jaSubtext: '絵は完全にカオスなのに「大丈夫」と言い張る、究極の控えめ表現（understatement）。',
            },
            {
              label: 'Finals Week',
              caption: 'Me drinking iced coffee the night before an exam I haven’t opened the syllabus for yet: "Everything is totally under control."',
              subtext: 'The humor lives in the ironic clash between polite denial and obvious visual chaos.',
              jaSubtext: '現実逃避と強がりのコントラストが生むドライなユーモア。',
            },
          ],
        },
        {
          id: 'expectation-reality',
          name: 'Expectation vs. Reality',
          jaName: '理想 vs 現実',
          image: 'assets/reading/memes/expectation-reality.png',
          alt: 'Two-panel comic contrasting a serene sunlit desk on the left with a midnight tangle of cords, snacks, and exhaustion on the right.',
          variations: [
            {
              label: 'Sunday Planning',
              caption: 'Left: Me planning my super productive Sunday at 9 PM Saturday.  |  Right: Me on Sunday at 4 PM.',
              subtext: 'Relies on visual timing: our eyes read Left (noble plan) and immediately collide with Right (human reality).',
              jaSubtext: '左パネルの「意識高い計画」と右パネルの「実際の姿」を一瞬の対比で落とす構造。',
            },
            {
              label: 'Cooking at Home',
              caption: 'Left: The 15-minute recipe photo online.  |  Right: My kitchen 75 minutes later with zero clean bowls.',
              subtext: 'Pokes fun at polished internet perfection versus messy real life.',
              jaSubtext: 'ネット上の「15分で簡単レシピ」と実際の台所のギャップを風刺。',
            },
          ],
        },
        {
          id: 'distracted-glance',
          name: 'Shifting Priorities (The Glance)',
          jaName: '誘惑へのよそ見',
          image: 'assets/reading/memes/distracted-glance.png',
          alt: 'Editorial cartoon of someone walking with a sensible companion carrying a planner while glancing backward wide-eyed toward a glowing neon arcade.',
          variations: [
            {
              label: 'Self-Control',
              caption: 'Companion: "Saving money this month"  |  Me, looking back at "A $7 specialty iced matcha"',
              subtext: 'Turns abstract concepts (budgeting vs. impulse treats) into dramatic human characters on a street corner.',
              jaSubtext: '「節約」や「ご褒美ドリンク」といった抽象概念を人間関係に擬人化する手法。',
            },
            {
              label: 'Hobbies',
              caption: 'Companion: "The 6 books I already bought"  |  Me, looking back at "Walking into a bookstore just to browse"',
              subtext: 'The joke requires zero explanation once you map who represents duty and who represents temptation.',
              jaSubtext: '積読本を横にしながら本屋に吸い込まれる心理を一瞬で視覚化。',
            },
          ],
        },
      ],
      explorationTask: 'Real-world mission: Open any English social feed (Reddit, Instagram, or X) today, spot ONE meme, and ask yourself two questions: (1) What emotional tension does the image alone carry? (2) What unspoken cultural assumption makes the caption click?',
    },
    questions: [
      {
        q: 'In the "This Is Fine" meme format, what creates the humor?',
        options: [
          'The words are difficult academic vocabulary.',
          'The ironic gap between the speaker’s calm, polite words and the unmistakable chaos shown in the image.',
          'The dog is teaching people how to brew coffee.',
        ],
        answer: 1,
        why: 'Understatement plus visual contradiction is the core engine of deadpan internet humor.',
      },
      {
        q: 'How does the "Shifting Priorities" street-glance meme work across totally different topics?',
        options: [
          'It replaces real people with abstract ideas (like "saving money" vs. "an impulse treat") while keeping the same visual story of temptation.',
          'It only makes sense if you know the exact names of the characters.',
          'It relies purely on rhyming puns.',
        ],
        answer: 0,
        why: 'Object-labeling memes map abstract concepts onto human roles so any reader immediately grasps the metaphor.',
      },
    ],
  },

  {
    id: 'digital-news',
    stage: 'intermediate',
    tier: 4,
    tierLabel: 'Tier 4 · News & Critical Framing',
    domain: 'Online News & Analysis',
    jaDomain: 'オンラインニュース・記事分析',
    format: 'article',
    title: 'Why Four-Day Workweek Pilots Keep Surprising Economists',
    jaTitle: '週4日勤務の実証実験はなぜ経済学者を驚かせ続けるのか',
    subtitle: 'Separate empirical evidence, attributed opinions, and important real-world limits in modern online reporting.',
    jaSubtitle: 'オンライン記事の中で「実証データ」「引用された意見」「見落とされやすい制約条件」を切り分けて読む。',
    readingMinutes: 5,
    glossary: {
      'pilot': { en: 'A temporary small-scale trial run to test an idea before adopting it permanently.', ja: '試験導入・実証実験', pos: 'noun', ipa: '/ˈpaɪ.lət/' },
      'burnout': { en: 'Deep physical and mental exhaustion caused by prolonged work stress.', ja: '燃え尽き症候群・極度の疲弊', pos: 'noun' },
      'retention': { en: 'A company’s ability to keep employees from quitting.', ja: '社員の定着率', pos: 'noun', ipa: '/rɪˈtɛn.ʃən/' },
      'caveat': { en: 'An important warning or exception that limits a bold claim.', ja: 'ただし書き・注意点', pos: 'noun', ipa: '/ˈkæv.i.æt/' },
      'shift-based': { en: 'Jobs requiring fixed physical presence by the hour (hospitals, restaurants, retail).', ja: 'シフト制・現場常駐型の仕事', pos: 'adjective' },
      'self-selection': { en: 'Bias that occurs when volunteers in a study already wanted the idea to succeed.', ja: '自己選択バイアス', pos: 'noun' },
    },
    content: {
      kicker: 'WORK & ECONOMY · EXPLAINER',
      headline: 'Why Four-Day Workweek Pilots Keep Surprising Economists: And Where the Math Breaks Down',
      deck: 'Dozens of white-collar companies tried cutting Friday without cutting pay. Productivity barely budged, yet hospital nurses and small restaurants face a very different reality.',
      byline: 'By Elena Park · Updated Oct 18, 2026 · 4 min read',
      callout: 'KEY STUDY NUMBER: Across multi-month trials covering over 60 participating companies in the US, UK, and Australia, roughly 85% kept some version of the shorter week a year later, reporting a 39% drop in employee burnout and stable revenue.',
      paragraphs: [
        'For nearly a century, the five-day, forty-hour workweek has felt almost as fixed as the calendar itself. Yet over the past three years, coordinated six-month trials across North America and Europe have tested a simple proposition: what happens if teams work four days for 100% of their pay while committing to deliver 100% of their output?',
        'To the surprise of skeptical managers, most participating software, marketing, and nonprofit offices did not fall behind. Instead, teams stripped away low-value status meetings, created quiet "focus blocks," and shortened rambling email threads. Employee retention climbed sharply, and sick days fell.',
        'Still, labor economists urge readers to look closely at two major caveats before declaring the five-day week dead. First is self-selection: the companies that volunteered for these pilots were generally well-managed knowledge firms that already believed they had meeting bloat to trim.',
        'Second, and far harder to solve, is the divide between salaried desk work and shift-based services. An emergency room nurse, a bus driver, or a neighborhood bakery cannot compress ten hours of patient care or oven coverage into eight hours simply by canceling Zoom meetings. Giving shift workers a four-day week without cutting pay usually requires hiring 20% more staff, directly raising costs.',
        'In other words, the real story is neither hype nor failure: shorter workweeks work remarkably well where output depends on focus rather than clock hours, while hourly service industries require entirely different economic math.',
      ],
    },
    questions: [
      {
        q: 'Why do labor economists mention "self-selection" as a caveat to the high success rate in the trials?',
        options: [
          'Because participating companies were volunteers that already believed they could cut unnecessary meetings, so they may not represent every workplace.',
          'Because employees were not paid their full salaries.',
          'Because the trials lasted only two weeks.',
        ],
        answer: 0,
        why: 'Critical readers always ask: "Who volunteered for this study, and who was left out?"',
      },
      {
        q: 'Why is a four-day workweek much harder for a hospital or bakery than for a software office?',
        options: [
          'Hospital staff dislike shorter weeks.',
          'Shift-based roles require continuous physical coverage, so cutting hours requires hiring extra staff rather than trimming meetings.',
          'Software offices do not use calendars.',
        ],
        answer: 1,
        why: 'The article contrasts focus-based knowledge work with physical coverage roles where hours cannot simply be compressed.',
      },
    ],
  },

  {
    id: 'time-use-chart',
    stage: 'intermediate',
    tier: 4,
    tierLabel: 'Tier 4 · Visual Data & Prose',
    domain: 'Visual Information',
    jaDomain: 'データ・グラフ読解',
    format: 'chart',
    title: 'How Americans Actually Spend an Average Weekday',
    jaTitle: 'グラフと文章で読む：アメリカの平均的な平日の時間の使い方',
    subtitle: 'Connect bar-chart numbers, averages vs. subgroups, and written caveats without getting misled by headlines.',
    jaSubtitle: '棒グラフの数値と本文の補足（平均値の落とし穴・通勤の有無など）を組み合わせて読み解く。',
    readingMinutes: 4,
    glossary: {
      'average': { en: 'A single middle summary across millions of people that can hide huge differences between groups.', ja: '平均値（個人差を隠すことがある）', pos: 'noun' },
      'leisure': { en: 'Free time spent relaxing, watching TV, socializing, or enjoying hobbies.', ja: '余暇・自由時間', pos: 'noun', ipa: '/ˈliː.ʒər/' },
      'household chores': { en: 'Everyday unpaid home tasks like cooking, dishes, laundry, and grocery shopping.', ja: '家事全般', pos: 'noun' },
      'commute': { en: 'Regular daily travel back and forth between home and work.', ja: '通勤', pos: 'noun / verb', ipa: '/kəˈmjuːt/' },
      'distorts': { en: 'Pulls or twists a number so it looks misleading without context.', ja: '（数値を）ゆがめる', pos: 'verb' },
    },
    content: {
      chartTitle: 'Illustrative Weekday Time Use (Employed US Adults, Ages 25 to 54)',
      chartUnit: 'Hours per weekday (24.0 hr total)',
      bars: [
        { label: 'Sleep & personal care', hours: 8.4, color: '#285bcc' },
        { label: 'Paid work & commute', hours: 8.6, color: '#3b6fd9' },
        { label: 'Leisure & screens', hours: 3.4, color: '#5c88e3' },
        { label: 'Household chores & cooking', hours: 1.8, color: '#64748b' },
        { label: 'Childcare & helping others', hours: 1.0, color: '#8494a8' },
        { label: 'Eating & other activities', hours: 0.8, color: '#a3b1c2' },
      ],
      paragraphs: [
        'At first glance, a national time-use chart looks reassuringly balanced: employed American adults aged 25 to 54 average 8.4 hours of sleep and personal care alongside 3.4 hours of weekday leisure. Yet data analysts caution that pooling everyone into one average hides sharp day-to-day realities.',
        'First, look at "Childcare & helping others" (1.0 hour). That average combines parents of toddlers, who frequently log 3 to 4 hours of direct caregiving on top of paid work, with adults who have no children at home (0 hours). Counting zeros drags the headline bar down sharply.',
        'Second, "Paid work & commute" averages 8.6 hours, yet remote workers save nearly 54 minutes per day on round-trip commuting compared with in-office workers. Surveys show remote workers split those reclaimed minutes almost evenly between extra sleep, cooking dinner, and earlier evening leisure.',
      ],
    },
    questions: [
      {
        q: 'Why does the "Childcare & helping others" bar look so small (1.0 hour) on the overall chart?',
        options: [
          'American parents spend only one hour with their kids.',
          'Because the chart averages parents AND non-parents together, so millions of zeros pull the overall average down.',
          'Because childcare happens only on weekends.',
        ],
        answer: 1,
        why: 'Always check WHICH population a chart averages! Mixing people who do an activity with people who score 0 distorts the bar.',
      },
      {
        q: 'Which two categories together account for more than two-thirds (over 16 hours) of the 24-hour weekday?',
        options: [
          'Leisure and household chores.',
          'Sleep & personal care (8.4 hr) plus Paid work & commute (8.6 hr) = 17.0 hours.',
          'Eating and childcare.',
        ],
        answer: 1,
        why: 'Reading directly from the top two bars shows 8.4 + 8.6 = 17.0 out of 24 hours.',
      },
    ],
  },
]

export const INTERMEDIATE_BY_ID = Object.fromEntries(
  INTERMEDIATE_ITEMS.map((item) => [item.id, item]),
)
