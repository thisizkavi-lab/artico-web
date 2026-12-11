import React from 'react';

export type VocabSceneKind =
  // 15 Bespoke Pilot Word Scenes (Lessons 68 & 124)
  | 'word-laid-back'
  | 'word-overthinker'
  | 'word-spontaneous'
  | 'word-type-a'
  | 'word-creature-of-habit'
  | 'word-quirk'
  | 'word-social-battery'
  | 'word-recharge'
  | 'word-solo-time'
  | 'word-otc'
  | 'word-non-drowsy'
  | 'word-behind-counter'
  | 'word-prescription-rx'
  | 'word-generic'
  | 'word-refill'
  // 22 Core Semantic Domain Scenes
  | 'sem-weather-cold'
  | 'sem-weather-sunny'
  | 'sem-weather-rain'
  | 'sem-weather-humid'
  | 'sem-time-schedule'
  | 'sem-coffee-cafe'
  | 'sem-dining-table'
  | 'sem-cooking-kitchen'
  | 'sem-grocery-errand'
  | 'sem-friends-social'
  | 'sem-home-cozy'
  | 'sem-home-repair'
  | 'sem-health-clinic'
  | 'sem-pharmacy-meds'
  | 'sem-money-budget'
  | 'sem-transit-commute'
  | 'sem-travel-luggage'
  | 'sem-outdoors-trail'
  | 'sem-party-gift'
  | 'sem-work-campus'
  | 'sem-media-phone'
  | 'sem-feeling-mood'
  // Cafe, Dining, Kitchen & Bars (19)
  | 'cafe-milk-carton'
  | 'cafe-pour-splash'
  | 'cafe-espresso-shot'
  | 'cafe-pastry-case'
  | 'cafe-sold-out'
  | 'food-grain-bowl'
  | 'food-gluten-free'
  | 'cafe-takeout-kit'
  | 'cafe-pickup-shelf'
  | 'dining-booth'
  | 'dining-patio'
  | 'bar-draft-tap'
  | 'bar-rocks-glass'
  | 'bar-mocktail'
  | 'food-potluck-dish'
  | 'cook-cutting-board'
  | 'cook-skillet'
  | 'cook-colander'
  | 'cook-measuring-spoon'
  // Home, Pets, Repairs & Salon (21)
  | 'home-kitchen-counter'
  | 'home-dishwasher'
  | 'home-detergent'
  | 'home-thermostat'
  | 'home-recycling-bin'
  | 'home-key-door'
  | 'home-wall-frame'
  | 'home-washer'
  | 'home-power-strip'
  | 'pet-dog-leash'
  | 'pet-bone-treat'
  | 'pet-cat-litter'
  | 'pet-lint-roller'
  | 'salon-scissors-comb'
  | 'salon-hair-mirror'
  | 'salon-clippers'
  | 'salon-thinning-shears'
  | 'salon-split-ends'
  | 'repair-plumbing-pipe'
  | 'repair-toilet'
  | 'repair-breaker-box'
  // Weather, Time, Shopping & Retail (14)
  | 'wellness-cold-plunge'
  | 'eco-aqi-cloud'
  | 'time-sun-clock'
  | 'time-night-scroll'
  | 'time-clock-window'
  | 'time-clock-deadline'
  | 'shop-aisle-sign'
  | 'shop-produce-scale'
  | 'shop-self-checkout'
  | 'shop-fitting-room'
  | 'shop-size-tag'
  | 'shop-swap-arrows'
  | 'shop-receipt'
  | 'shop-clothes-rack'
  // Fitness, Sports, Events & Money (15)
  | 'gym-dumbbells'
  | 'gym-bench'
  | 'gym-locker'
  | 'sport-basketball'
  | 'sport-scoreboard'
  | 'game-playing-cards'
  | 'event-stage-mic'
  | 'seat-row-map'
  | 'money-tap-card'
  | 'money-phone-transfer'
  | 'money-tip-jar'
  | 'money-bank-check'
  | 'money-credit-gauge'
  | 'money-duplicate-alert'
  | 'lease-signed-doc'
  // Transit, Cars, Flights & Medical/Safety (23)
  | 'city-walkable-street'
  | 'transit-intersection'
  | 'transit-turnstile'
  | 'car-gas-pump'
  | 'car-ev-plug'
  | 'car-jumper-cables'
  | 'car-fender-bender'
  | 'work-roadblock-cone'
  | 'travel-backpack'
  | 'travel-baggage-tag'
  | 'travel-passport-customs'
  | 'med-network-shield'
  | 'med-vitals-pulse'
  | 'med-dental-tooth'
  | 'health-bandage'
  | 'health-ice-pack'
  | 'health-tissue-sick'
  | 'id-real-star'
  | 'id-state-card'
  | 'security-2fa-code'
  | 'security-phishing-hook'
  | 'safety-lost-found'
  | 'tech-landline-phone'
  // Campus, Jobs, Workplace, Media & Idioms (19)
  | 'campus-grad-cap'
  | 'campus-building'
  | 'campus-scantron'
  | 'work-resume-page'
  | 'work-salary-chart'
  | 'work-hybrid-split'
  | 'work-slide-deck'
  | 'work-slack-chat'
  | 'media-tv-cliffhanger'
  | 'media-headphones-loop'
  | 'media-retro-cassette'
  | 'media-open-book'
  | 'social-viral-flame'
  | 'tech-ai-sparkle'
  | 'mood-bittersweet'
  | 'mood-cringe-face'
  | 'idiom-crossroads'
  | 'idiom-balance-scale'
  | 'social-handshake'
  // Chapter 98 Language, Email, Home, City & Idiom Scenes (20)
  | 'speech-pronounce-wave'
  | 'speech-accent-globe'
  | 'speech-repeat-loop'
  | 'street-address-sign'
  | 'lang-vocab-cards'
  | 'lang-barrier-bridge'
  | 'name-badge-tag'
  | 'email-attachment-clip'
  | 'email-inbox-tray'
  | 'email-draft-pencil'
  | 'hobby-camera-photo'
  | 'hobby-pottery-clay'
  | 'home-fridge-open'
  | 'home-couch-sofa'
  | 'home-alarm-clock'
  | 'idiom-bullseye-target'
  | 'idiom-fence-choice'
  | 'car-rideshare-pin'
  | 'car-flat-tire'
  | 'city-skyline-downtown'
  | 'phone-voicemail-tape'
  | 'mail-zipcode-envelope'
  | 'media-subtitles-screen'
  | 'speech-native-chat'
  | 'speech-rusty-gear'
  | 'speech-translate-bridge'
  | 'phone-cut-out-signal'
  | 'cafe-decaf-leaf'
  | 'cafe-half-sweet-drop'
  | 'cafe-drive-thru-window';

export interface VocabIllustrationProps {
  word: string;
  meaningEn?: string;
  topicSlug?: string;
  itemId?: string;
  sceneOverride?: VocabSceneKind;
  className?: string;
}

const INK = '#2c3a47';

const TOPIC_FALLBACK_POOLS: Record<string, readonly VocabSceneKind[]> = {
  'weather-seasons': ['sem-weather-sunny', 'eco-aqi-cloud', 'sem-outdoors-trail', 'sem-weather-cold', 'sem-weather-rain', 'sem-weather-humid'],
  'time-schedules': ['sem-time-schedule', 'time-sun-clock', 'time-clock-window', 'time-clock-deadline', 'word-creature-of-habit', 'word-type-a'],
  'friends-family': ['sem-friends-social', 'social-handshake', 'sem-feeling-mood', 'word-solo-time', 'sem-home-cozy', 'social-viral-flame'],
  'home-chores': ['sem-home-cozy', 'home-kitchen-counter', 'home-dishwasher', 'home-thermostat', 'home-recycling-bin', 'pet-dog-leash'],
  'cooking-diets': ['sem-cooking-kitchen', 'cook-cutting-board', 'cook-skillet', 'food-grain-bowl', 'food-potluck-dish', 'food-gluten-free'],
  'body-health': ['sem-health-clinic', 'med-vitals-pulse', 'health-bandage', 'health-ice-pack', 'health-tissue-sick', 'sem-pharmacy-meds'],
  'hobbies-events': ['sport-basketball', 'gym-dumbbells', 'event-stage-mic', 'game-playing-cards', 'seat-row-map', 'sport-scoreboard'],
  'parties-holidays': ['sem-party-gift', 'bar-mocktail', 'food-potluck-dish', 'lease-signed-doc', 'sem-friends-social', 'sem-home-cozy'],
  'cafe-dining': ['sem-coffee-cafe', 'sem-dining-table', 'cafe-pastry-case', 'food-grain-bowl', 'dining-booth', 'dining-patio'],
  'shopping-errands': ['sem-grocery-errand', 'shop-aisle-sign', 'shop-receipt', 'shop-size-tag', 'shop-swap-arrows', 'shop-clothes-rack'],
  'money-leases': ['sem-money-budget', 'money-tap-card', 'money-bank-check', 'money-credit-gauge', 'lease-signed-doc', 'home-key-door'],
  'transit-travel': ['sem-transit-commute', 'sem-travel-luggage', 'transit-intersection', 'transit-turnstile', 'travel-backpack', 'travel-passport-customs'],
  'pharmacy-safety': ['sem-pharmacy-meds', 'sem-health-clinic', 'med-network-shield', 'id-state-card', 'security-2fa-code', 'safety-lost-found'],
  'campus-work': ['sem-work-campus', 'campus-grad-cap', 'work-resume-page', 'work-salary-chart', 'work-slide-deck', 'work-slack-chat'],
  'media-world': ['sem-media-phone', 'media-open-book', 'media-headphones-loop', 'media-tv-cliffhanger', 'city-walkable-street', 'tech-ai-sparkle'],
  'feelings-idioms': ['sem-feeling-mood', 'mood-bittersweet', 'idiom-crossroads', 'idiom-balance-scale', 'social-handshake', 'word-laid-back'],
};

const GLOBAL_FALLBACK_POOL: readonly VocabSceneKind[] = [
  'sem-friends-social',
  'sem-coffee-cafe',
  'sem-time-schedule',
  'sem-home-cozy',
  'sem-work-campus',
  'sem-media-phone',
  'sem-outdoors-trail',
  'sem-party-gift',
  'social-handshake',
  'idiom-crossroads',
];

export function resolveVocabScene(
  word: string,
  meaningEn = '',
  topicSlug = ''
): VocabSceneKind {
  const w = word.trim().toLowerCase();
  const m = meaningEn.trim().toLowerCase();
  const text = `${w} ${m}`;

  // 1. Bespoke Pilot Word Scenes (Lessons 68 & 124 + exact conceptual matches)
  if (w === 'laid-back' || w === 'easygoing' || w === 'chill' || w === 'low-key') {
    return 'word-laid-back';
  }
  if (w.includes('overthink') || w === 'brain fart' || w.includes('firehose') || w === 'scope creep' || w === 'overwhelmed') {
    return 'word-overthinker';
  }
  if (w === 'spontaneous' || w.includes('on a whim') || w === 'play it by ear' || w === 'roughing it') {
    return 'word-spontaneous';
  }
  if (w === 'type-a' || w === 'detail-oriented' || w === 'rubric' || w === 'action items' || w.includes('inspection sheet') || w === 'waitlist') {
    return 'word-type-a';
  }
  if (w.includes('creature of habit') || w === 'routine' || w === 'every other') {
    return 'word-creature-of-habit';
  }
  if (w === 'quirk' || w === 'quirky') return 'word-quirk';
  if (w.includes('social battery') || w === 'drained' || w.includes('burned out') || w === 'burnout' || w === 'caffeine crash') {
    return 'word-social-battery';
  }
  if (w === 'recharge' || w.includes('unwind') || w === 'personal day' || w === 'comfort show' || w === 'glamping' || w === 'long weekend') {
    return 'word-recharge';
  }
  if (w.includes('solo time') || w.includes('me-time') || w === 'introvert' || w === 'digital detox' || w === 'memoir' || w === 'only child') {
    return 'word-solo-time';
  }
  if (w.includes('over-the-counter') || w === 'otc' || w.includes('in stock')) return 'word-otc';
  if (w.includes('non-drowsy') || w.includes('daytime formula')) return 'word-non-drowsy';
  if (w.includes('behind the counter')) return 'word-behind-counter';
  if (w.includes('prescription') || w === 'rx') return 'word-prescription-rx';
  if (w === 'generic' || w === 'placebo') return 'word-generic';
  if (w === 'refill' && !m.includes('drink') && !m.includes('coffee') && topicSlug !== 'cafe-dining') {
    return 'word-refill';
  }

  // 2. Cafe, Dining, Kitchen & Bars
  if (w.includes('oat milk') || w.includes('almond milk') || w === 'dairy-free') return 'cafe-milk-carton';
  if (w === 'decaf' || w.includes('decaf')) return 'cafe-decaf-leaf';
  if (w.includes('half-sweet') || w.includes('half sweet')) return 'cafe-half-sweet-drop';
  if (w.includes('drive-thru') || w.includes('drive through')) return 'cafe-drive-thru-window';
  if (w === 'cold brew') return 'sem-coffee-cafe';
  if (w.includes('splash of') || (w === 'refill' && (m.includes('drink') || topicSlug === 'cafe-dining')) || w === 'mishap') {
    return 'cafe-pour-splash';
  }
  if (w.includes('extra shot') || w === 'coffee chat') return 'cafe-espresso-shot';
  if (w.includes('pastry case') || w === 'rich' || w === 'deli counter') return 'cafe-pastry-case';
  if (w.includes('sold out')) return 'cafe-sold-out';
  if (w === 'base' || w === 'savory' || w.startsWith('appetizer')) return 'food-grain-bowl';
  if (w === 'protein' || w === 'entree' || w === 'seconds' || w === 'crispy') return 'sem-dining-table';
  if (w.includes('gluten-free') || w.startsWith('side dish')) return 'food-gluten-free';
  if (w === 'utensils' || w === 'leftovers' || w === 'to-go box' || w === 'to go' || w === 'to-go' || w === 'meal prep') return 'cafe-takeout-kit';
  if (w.includes('pickup shelf') || w === 'walk-in' || w === 'hole-in-the-wall') return 'cafe-pickup-shelf';
  if (w === 'booth' || w === 'for here') return 'dining-booth';
  if (w === 'patio' || w === 'third place') return 'dining-patio';
  if (
    w.includes('on tap') ||
    (w.includes('draft') &&
      !m.includes('email') &&
      !m.includes('message') &&
      !m.includes('paper') &&
      !m.includes('document') &&
      !m.includes('version')) ||
    w === 'byob'
  ) {
    return 'bar-draft-tap';
  }
  if (w === 'well drink') return 'bar-rocks-glass';
  if (w === 'mocktail' || w === 'toast') return 'bar-mocktail';
  if (w === 'scratchy throat') return 'sem-coffee-cafe';
  if (w === 'potluck' || w === 'friendsgiving' || w === 'for the table') return 'food-potluck-dish';
  if (w === 'cutting board') return 'cook-cutting-board';
  if (w === 'skillet') return 'cook-skillet';
  if (w === 'colander') return 'cook-colander';
  if (w === 'tablespoon') return 'cook-measuring-spoon';
  if (w === 'saute') return 'sem-cooking-kitchen';

  // 3. Home, Pets, Repairs & Salon
  if (w === 'counter') return 'home-kitchen-counter';
  if (w === 'dishwasher') return 'home-dishwasher';
  if (w === 'detergent') return 'home-detergent';
  if (w === 'thermostat') return 'home-thermostat';
  if (w === 'recycling bin' || w === 'compost') return 'home-recycling-bin';
  if (w === 'roommate' || w === 'key fob' || w === 'permission to enter' || w === 'locksmith' || w.includes('keypad') || w === 'suite' || w === 'office hours') {
    return 'home-key-door';
  }
  if (w === 'leash') return 'pet-dog-leash';
  if (w === 'treats') return 'pet-bone-treat';
  if (w === 'litter box') return 'pet-cat-litter';
  if (w === 'shed') return 'pet-lint-roller';
  if (w.includes('clean-up') || w.includes('trim')) return 'salon-scissors-comb';
  if (w === 'layers' || w === 'hindsight') return 'salon-hair-mirror';
  if (w.includes('taper') || w.includes('fade')) return 'salon-clippers';
  if (w === 'thinning shears') return 'salon-thinning-shears';
  if (w.includes('dead ends') || w.includes('split ends')) return 'salon-split-ends';
  if (w === 'command strips' || w === 'scuff' || w.includes('wear and tear') || w === 'artsy') return 'home-wall-frame';
  if (w === 'in-unit laundry' || w === 'housekeeping') return 'home-washer';
  if (w.includes('clogged') || w === 'shut-off valve') return 'repair-plumbing-pipe';
  if (w === 'running toilet') return 'repair-toilet';
  if (w === 'breaker box') return 'repair-breaker-box';
  if (w === 'maintenance ticket' || w === 'parts and labor' || w === 'defective' || w === 'it ticket') return 'sem-home-repair';
  if (w === 'housewarming' || w === 'the suburbs' || w === 'proof of residency' || w === 'hit close to home' || w === 'rescue') {
    return 'sem-home-cozy';
  }
  if (w === 'lost and found' || w.includes('contactless drop-off') || w.includes('porch pickup') || w === 'freight elevator' || w === 'laid off' || w === 'in the back' || w === 'forwarding address') {
    return 'safety-lost-found';
  }

  // 4. Weather, Outdoors & Time
  if (w === 'freezing' || w === 'chills') return 'sem-weather-cold';
  if (w === 'cold plunge') return 'wellness-cold-plunge';
  if (w === 'gorgeous out' || w.startsWith('ooo') || w.startsWith('pto') || w === 'wide open' || w === 'clean slate') {
    return 'sem-weather-sunny';
  }
  if (w === 'muggy' || w === 'heatwave') return 'sem-weather-humid';
  if (w === 'pouring' || w.includes('watch vs. warning')) return 'sem-weather-rain';
  if (w.includes('air quality') || w === 'chilly' || w === 'fall foliage') return 'eco-aqi-cloud';
  if (w.includes('wildfire smoke') || w === 'outdoorsy' || w === 'high-level') return 'sem-outdoors-trail';
  if (w === 'noon' || w === 'daylight saving' || w === 'matinee' || w === 'happy hour' || w.startsWith('eod')) {
    return 'time-sun-clock';
  }
  if (w === 'midnight' || w === 'doomscrolling') return 'time-night-scroll';
  if (w === 'quarter past' || w.includes('early check-in') || w === 'extension' || w === 'turnaround' || w === 'async' || w.startsWith('overtime') || w === 'autopay' || w === 'review cycle') {
    return 'time-clock-window';
  }
  if (w === 'quarter to' || w === 'halftime' || w.includes('tight connection') || w === 'hard stop') {
    return 'time-clock-deadline';
  }
  if (w.includes('first / second') || w === 'belated' || w === 'return window' || w.includes('two weeks') || w === 'syllabus' || w === 'agenda' || w.includes('pending') || w === 'in limbo') {
    return 'sem-time-schedule';
  }

  // 5. Shopping, Groceries & Retail
  if (w === 'aisle') return 'shop-aisle-sign';
  if (w === 'surge protector' || w === 'utilities') return 'home-power-strip';
  if (w.startsWith('pound')) return 'shop-produce-scale';
  if (w === 'produce' || w === 'cost of living') return 'sem-grocery-errand';
  if (w === 'self-checkout') return 'shop-self-checkout';
  if (w === 'fitting room') return 'shop-fitting-room';
  if (w === 'true to size' || w === 'card minimum' || w === 'store credit' || w.includes('voucher') || w === 'incidentals' || w === 'boarding group') {
    return 'shop-size-tag';
  }
  if (w.includes('runs small') || w.includes('swap') || w.includes('even exchange') || w === 'cover a shift' || w === 'shuffle' || w === 'auto-renew') {
    return 'shop-swap-arrows';
  }
  if (w === 'the check' || w === 'gift receipt' || w === 'drop-off receipt' || w === 'sales tax' || w === 'reimbursable' || w === 'service fee' || w === 'superbill' || w === 'statement balance') {
    return 'shop-receipt';
  }
  if (w === 'merch' || w === 'go-backs' || w === 'secondhand') return 'shop-clothes-rack';

  // 6. Fitness, Sports & Live Events
  if (w === 'dumbbells') return 'gym-dumbbells';
  if (w === 'bench') return 'gym-bench';
  if (w === 'locker') return 'gym-locker';
  if (w === 'pickup game' || w === 'run club' || w === 'restless') return 'sport-basketball';
  if (w === 'tied' || w === 'sharp' || w === 'proctor' || w === 'hustle culture' || w.includes('set / rep')) {
    return 'sport-scoreboard';
  }
  if (w === 'deck' && !m.includes('slide')) return 'game-playing-cards';
  if (w === 'opener') return 'event-stage-mic';
  if (w === 'splurge' || w === 'pleasantly surprised' || w === 'engaged') return 'sem-party-gift';
  if (w === 'headliner' || w === 'finale' || w === 'hidden gem' || w.includes('went viral') || w === 'impulse buy' || w === 'spark' || w === 'hit it off' || w === 'takeaway' || w === 'aligned' || w === 'targeted ad') {
    return 'social-viral-flame';
  }
  if (w === 'aisle seat' || w.includes('aisle / middle / window') || w === 'standby') return 'seat-row-map';

  // 7. Money, Banking & Contracts
  if (w === 'tap-to-pay' || w === 'split evenly' || w === 'checking account') return 'money-tap-card';
  if (w.includes('venmo') || w === 'exchange insurance') return 'money-phone-transfer';
  if (w === 'gratuity' || w.includes('tipping fatigue') || w === 'copay' || w === 'cash back' || w === 'signing bonus' || w === 'temporary credit' || w === 'out-of-pocket' || w === 'total comp' || w === 'frugal') {
    return 'money-tip-jar';
  }
  if (w === 'routing number' || w.startsWith('pay stub') || w === 'written estimate') return 'money-bank-check';
  if (w === 'credit score' || w === 'deductible' || w === 'bandwidth' || w === 'curve') return 'money-credit-gauge';
  if (w === 'duplicate charge' || w === 'shrinkflation' || w === 'rent hike' || w === 'priced out') {
    return 'money-duplicate-alert';
  }
  if (w === 'security deposit' || w === 'security hold' || w === 'upfront deposit' || w === 'severance' || w === 'freeze your card' || w.includes('gross vs. net')) {
    return 'sem-money-budget';
  }
  if (w === 'lease' || w === 'written notice' || w.includes('verbal offer') || w === 'sign-off' || w === 'w-9' || w === 'police report number' || w === 'rsvp' || w.includes('letter of recommendation') || w === 'reference' || w.includes('reference / case') || w === 'referral') {
    return 'lease-signed-doc';
  }

  // 8. Transit, Cars, Flights & Medical/Safety
  if (w === 'walkable' || w === 'block' || w.includes('inbound')) return 'city-walkable-street';
  if (w === 'intersection' || w === 'cross street' || w.includes('express')) return 'transit-intersection';
  if (w === 'turnstile') return 'transit-turnstile';
  if (w === 'shuttle bus' || w === 'public transit') return 'sem-transit-commute';
  if (w === 'regular unleaded' || w === 'full-to-full' || w === 'car-dependent') return 'car-gas-pump';
  if (w.startsWith('ev ')) return 'car-ev-plug';
  if (w === 'jumper cables') return 'car-jumper-cables';
  if (w === 'fender-bender') return 'car-fender-bender';
  if (w.startsWith('hazards') || w === 'street sweeping' || w === 'blocker' || w === 'fired') return 'work-roadblock-cone';
  if (w === 'carry-on' || w.includes('hard-shell') || w === 'return flight') return 'sem-travel-luggage';
  if (w === 'personal item') return 'travel-backpack';
  if (w === 'baggage claim tag' || w === 'gate-check') return 'travel-baggage-tag';
  if (w === 'declare' || w.includes('i-20')) return 'travel-passport-customs';

  // Medical, Dental & IDs
  if (w.includes('in-network') || w.includes('collision damage') || w === 'insurance claim' || w === 'contagious' || w === 'unauthorized charge') {
    return 'med-network-shield';
  }
  if (w === 'vitals' || w.includes('conscious and breathing') || w.includes('emergency room') || w === 'cramp') {
    return 'med-vitals-pulse';
  }
  if (w === 'urgent care' || w.includes('primary care') || w === 'sore' || w.includes('sharp vs. dull')) {
    return 'sem-health-clinic';
  }
  if (w.includes('cleaning') || w.includes('cavity')) return 'med-dental-tooth';
  if (w === 'numbing' || w === 'seasonal allergies') return 'sem-pharmacy-meds';
  if (w === 'blister') return 'health-bandage';
  if (w === 'bruise' || w.includes('swollen')) return 'health-ice-pack';
  if (w.includes('stuffy nose') || w === 'nauseous' || w.startsWith('call out')) return 'health-tissue-sick';
  if (w === 'stiff' || w === 'cringe') return 'mood-cringe-face';
  if (w === 'real id') return 'id-real-star';
  if (w.includes('non-driver state id') || w === 'bouncer' || w === 'onboarding' || w.includes('return-to-office') || w === 'license plate') {
    return 'id-state-card';
  }
  if (w.includes('verification code') || w === 'add code' || w.includes('last four')) return 'security-2fa-code';
  if (w.includes('phishing') || w === 'clickbait') return 'security-phishing-hook';
  if (w === 'phone tree' || w.includes('non-emergency line') || w === 'landline' || w === 'huddle' || w === 'recruiter screen') {
    return 'tech-landline-phone';
  }

  // 9. Campus, Jobs, Workplace, Cities, Media & Idioms
  if (w.includes('freshman') || w === 'promotion' || w === 'on track' || w === 'level up') return 'campus-grad-cap';
  if (w === 'right across from' || w === 'residential' || w === 'community college' || w.includes('in-house vs. agency')) {
    return 'campus-building';
  }
  if (w.includes('scantron')) return 'campus-scantron';
  if (w === 'one-page resume' || w === 'writing center' || w.startsWith('v1') || w === 'op-ed' || w === 'red tape' || w === 'poke holes in') {
    return 'work-resume-page';
  }
  if (w.startsWith('salary band') || w === 'base salary' || w === 'base pay' || w === 'ballpark') return 'work-salary-chart';
  if (w === 'weekday' || w.startsWith('hybrid')) return 'work-hybrid-split';
  if (w === 'canvas' || w === '1099 / contractor' || w.startsWith('wfh') || w === 'patient portal') return 'sem-work-campus';
  if (w === 'deck' || w.startsWith('ta ') || w === 'algorithm') return 'work-slide-deck';
  if (w === 'thread' || w === 'participation grade' || w === 'standup' || w === 'dispatcher' || w === 'rage-bait' || w.includes("devil's advocate") || w === 'slip-up' || w === 'white lie') {
    return 'work-slack-chat';
  }
  if (w === 'hiring manager' || w === 'point person' || w === 'plus-one' || w.startsWith('party of') || w === 'first date' || w === 'take it offline' || w.startsWith('1-on-1') || w.includes('half-brother') || w.includes('millennials')) {
    return 'sem-friends-social';
  }
  if (w.startsWith('binge-watch')) return 'media-tv-cliffhanger';
  if (w === 'on repeat') return 'media-headphones-loop';
  if (w === 'throwbacks' || w === 'back in the day') return 'media-retro-cassette';
  if (w === 'page-turner' || w === 'on the same page' || w.includes('open-note')) return 'media-open-book';
  if (w === 'ai-generated' || w === 'rabbit hole') return 'tech-ai-sparkle';
  if (w === 'put on my story' || w === 'seeing someone' || w === 'breaking up' || w === 'router' || w === 'tourist trap' || w === 'docuseries') {
    return 'sem-media-phone';
  }
  if (w === 'relieved' || w === 'partner' || w === 'exclusive' || w === 'mom-and-pop' || w === 'deadpan' || w === 'concede') {
    return 'sem-feeling-mood';
  }
  if (w === 'bittersweet' || w === 'gray area') return 'mood-bittersweet';
  if (w === 'detour' || w === 'pivot' || w === 'around the corner' || w === 'transfer' || w.startsWith('prereq') || w === 'cliffhanger' || w === 'draw the line' || w === 'non-negotiable' || w === 'walk through' || w === 'take point (on)') {
    return 'idiom-crossroads';
  }
  if (w === 'trade-off' || w.startsWith('dispute a charge') || w === 'counteroffer' || w === 'got backlash') {
    return 'idiom-balance-scale';
  }
  if (w === 'truce' || w === 'on good terms' || w === 'in-laws' || w === 'guarantor' || w.includes('turn in') || w === 'exit interview') {
    return 'social-handshake';
  }

  // 9b. Chapter 98 Curated Vocabulary Mappings (Zero False-Positive Fallbacks)
  if (w === 'cut out' || w === 'cutting out') return 'phone-cut-out-signal';
  if (w === 'voicemail') return 'phone-voicemail-tape';
  if (w === 'zip code') return 'mail-zipcode-envelope';
  if (w === 'subtitles' || w === 'subtitle') return 'media-subtitles-screen';
  if (w === 'native speaker') return 'speech-native-chat';
  if (w === 'rusty') return 'speech-rusty-gear';
  if (w === 'translate' || w === 'translation') return 'speech-translate-bridge';
  if (w === 'explain') return 'social-handshake';
  if (w === 'fluent') return 'speech-accent-globe';
  if (w === 'pronunciation' || w === 'make yourself understood' || w === 'conversational') {
    return w === 'conversational' ? 'social-handshake' : 'speech-pronounce-wave';
  }
  if (w === 'accent' || w === 'bilingual' || w === 'abroad') {
    return w === 'bilingual' ? 'speech-accent-globe' : w === 'abroad' ? 'travel-passport-customs' : 'speech-accent-globe';
  }
  if (w === 'repeat' || w === 'review') {
    return 'speech-repeat-loop';
  }
  if (w === 'street address' || w === 'suburb' || w === 'local') {
    return 'street-address-sign';
  }
  if (w === 'vocabulary' || w === 'pick something up quickly' || w === 'get the hang of it') {
    return w === 'pick something up quickly' ? 'tech-ai-sparkle' : 'lang-vocab-cards';
  }
  if (w === 'language barrier' || w === 'culture shock') {
    return 'lang-barrier-bridge';
  }
  if (w === 'first name' || w === 'last name' || w === 'username' || w === 'household name') {
    return w === 'last name' ? 'id-state-card' : 'name-badge-tag';
  }
  if (w === 'introduce yourself' || w === 'agree' || w === 'supportive' || w === 'grateful' || w === 'lend a hand') {
    return 'social-handshake';
  }
  if (w === 'attachment' || w === 'link') return 'email-attachment-clip';
  if (w === 'inbox' || w === 'subject' || w === 'reply all' || w === 'forward' || w === 'voicemail' || w === 'cell phone number') {
    return w === 'forward' ? 'shop-swap-arrows' : w === 'reply all' ? 'work-slack-chat' : 'email-inbox-tray';
  }
  if (w === 'draft' || w === 'first draft' || w === 'take notes' || w === 'feedback' || w === 'attention to detail') {
    return w === 'feedback' ? 'work-slack-chat' : w === 'attention to detail' ? 'word-type-a' : 'email-draft-pencil';
  }
  if (w === 'photography' || w === 'tourist attraction' || w === 'celebrity') {
    return w === 'celebrity' ? 'event-stage-mic' : 'hobby-camera-photo';
  }
  if (w === 'do pottery') return 'hobby-pottery-clay';
  if (w === 'baking') return 'cafe-pastry-case';
  if (w === 'board games') return 'game-playing-cards';
  if (w === 'go camping') return 'sem-outdoors-trail';
  if (w === 'fridge' || w === 'thirsty' || w === 'energy drink' || w === 'sip') {
    return w === 'sip' ? 'sem-coffee-cafe' : 'home-fridge-open';
  }
  if (w === 'couch' || w === 'living room' || w === 'stay home' || w === 'relaxing' || w === 'calm' || w === 'feel homesick') {
    return w === 'relaxing' || w === 'calm' ? 'word-recharge' : 'home-couch-sofa';
  }
  if (w === 'closet') return 'shop-clothes-rack';
  if (w === 'do the laundry') return 'home-washer';
  if (w === 'do the dishes') return 'home-kitchen-counter';
  if (w === 'unload the dishwasher') return 'home-dishwasher';
  if (w === 'take out the trash') return 'home-recycling-bin';
  if (w === 'alarm goes off' || w === 'on time' || w === 'meet a deadline' || w === 'deadline') {
    return w === 'on time' ? 'time-sun-clock' : w === 'deadline' || w === 'meet a deadline' ? 'time-clock-deadline' : 'home-alarm-clock';
  }
  if (w === 'get ready') return 'salon-hair-mirror';
  if (w === 'run errands' || w === 'go to the store' || w === 'good deal' || w === 'loyalty card') {
    return w === 'loyalty card' ? 'money-tap-card' : w === 'good deal' ? 'shop-size-tag' : 'sem-grocery-errand';
  }
  if (w === 'try on') return 'shop-fitting-room';
  if (w === 'make a reservation') return 'dining-booth';
  if (w === 'pay separately' || w === 'refund' || w === 'expensive') {
    return w === 'refund' ? 'shop-swap-arrows' : w === 'expensive' ? 'money-tip-jar' : 'money-tap-card';
  }
  if (w === 'bank statement') return 'money-bank-check';
  if (w === 'hit the nail on the head' || w === 'proven track record' || w === 'worth it' || w === 'favorite' || w === 'piece of cake') {
    return w === 'piece of cake' ? 'cafe-pastry-case' : 'idiom-bullseye-target';
  }
  if (w === 'delicious') return 'food-grain-bowl';
  if (w === 'disappointing' || w === 'mediocre' || w === 'upset' || w === 'frustrated') {
    return w === 'mediocre' ? 'idiom-balance-scale' : 'mood-bittersweet';
  }
  if (w === 'exhausted') return 'word-social-battery';
  if (w === 'distracted' || w === 'stressed' || w === 'snowed under' || w === 'have your hands full' || w === 'over the top') {
    return 'word-overthinker';
  }
  if (w === 'on the fence' || w === 'have serious doubts' || w === 'have a sneaking suspicion' || w === 'compare and contrast') {
    return w === 'compare and contrast' ? 'idiom-balance-scale' : 'idiom-fence-choice';
  }
  if (w === 'opinion' || w === 'curious' || w === 'touch base' || w === 'social media' || w === 'social networking') {
    return w === 'social media' || w === 'social networking' ? 'sem-media-phone' : 'work-slack-chat';
  }
  if (w === 'pulling your leg' || w === 'sitcom') return 'mood-cringe-face';
  if (w === 'downtown' || w === 'neighborhood' || w === 'green spaces') {
    return w === 'green spaces' ? 'sem-outdoors-trail' : w === 'neighborhood' ? 'city-walkable-street' : 'city-skyline-downtown';
  }
  if (w === 'coworker' || w === 'co-worker' || w === 'sibling' || w === 'close friend' || w === 'neighbor' || w === 'hang out') {
    return 'sem-friends-social';
  }
  if (w === 'take after' || w === 'run in the family') {
    return w === 'take after' ? 'salon-hair-mirror' : 'sem-home-cozy';
  }
  if (w === 'move in') return 'home-key-door';
  if (w === 'rideshare' || w === 'pick up' || w === 'drop off' || w === 'gps' || w === 'parking space' || w === 'parking meter') {
    return w === 'pick up' ? 'transit-intersection' : w === 'drop off' ? 'city-walkable-street' : 'car-rideshare-pin';
  }
  if (w === 'crosswalk') return 'transit-intersection';
  if (w === 'flat tire') return 'car-flat-tire';
  if (w === 'seatbelt') return 'seat-row-map';
  if (w === 'full-time' || w === 'part-time' || w === 'tonight' || w === 'next week' || w === 'calendar') {
    return w === 'tonight' ? 'time-night-scroll' : w === 'full-time' || w === 'part-time' ? 'time-clock-window' : 'sem-time-schedule';
  }
  if (w === 'remote work' || w === 'work from home') return 'work-hybrid-split';
  if (w === 'day off' || w === 'weekend' || w === 'break' || w === 'change of pace') {
    return w === 'break' ? 'sem-coffee-cafe' : 'sem-weather-sunny';
  }
  if (w === 'intern' || w === 'lecture') return 'campus-grad-cap';
  if (w === 'presentation') return 'work-slide-deck';
  if (w === 'action item' || w === 'task' || w === 'initiative') return 'work-resume-page';
  if (w === 'adaptable' || w === 'career path') return 'idiom-crossroads';
  if (w === 'keep an eye on') return 'safety-lost-found';
  if (w === 'customer service') return 'tech-landline-phone';
  if (w === 'checkout') return 'shop-self-checkout';
  if (w === 'pickup') return 'cafe-pickup-shelf';
  if (w === 'exchange') return 'shop-swap-arrows';

  // 10. General Semantic Keyword Fallbacks (for future extra vocab items)
  if (/\b(freez|chilly|cold|snow|frost|ice|winter)\b/.test(text)) return 'sem-weather-cold';
  if (/\b(rain|pour|drizzle|umbrella|storm|shower)\b/.test(text)) return 'sem-weather-rain';
  if (/\b(muggy|humid|sticky|heat|hot)\b/.test(text)) return 'sem-weather-humid';
  if (/\b(sunny|breeze|spring|autumn|fall)\b/.test(text)) return 'sem-weather-sunny';
  if (/\b(milk|dairy)\b/.test(text)) return 'cafe-milk-carton';
  if (/\b(coffee|latte|espresso|matcha|barista|mug|tea|cafe)\b/.test(text)) return 'sem-coffee-cafe';
  if (/\b(tap|beer|pint|bar|cocktail)\b/.test(text)) return 'bar-draft-tap';
  if (/\b(check|receipt|bill|tax|fee)\b/.test(text)) return 'shop-receipt';
  if (/\b(tip|copay|bonus|cash)\b/.test(text)) return 'money-tip-jar';
  if (/\b(bowl|appetizer|soup|salad)\b/.test(text)) return 'food-grain-bowl';
  if (/\b(chop|simmer|bake|roast|recipe|spice|stove|pan|prep)\b/.test(text)) return 'sem-cooking-kitchen';
  if (/\b(aisle|cart|grocer|produce|store)\b/.test(text)) return 'sem-grocery-errand';
  if (/\b(shirt|shoe|size|wear|jacket|dress)\b/.test(text)) return 'shop-clothes-rack';
  if (/\b(hair|barber|salon|cut)\b/.test(text)) return 'salon-scissors-comb';
  if (/\b(dog|puppy|walk)\b/.test(text)) return 'pet-dog-leash';
  if (/\b(cat|kitten)\b/.test(text)) return 'pet-cat-litter';
  if (/\b(dose|pill|tablet|capsule|allergy|ointment|pharmac)\b/.test(text)) return 'sem-pharmacy-meds';
  if (/\b(tooth|dentist|dental)\b/.test(text)) return 'med-dental-tooth';
  if (/\b(doctor|clinic|nurse|symptom|fever|ache|hospital)\b/.test(text)) return 'sem-health-clinic';
  if (/\b(leak|pipe|faucet|drain|valve)\b/.test(text)) return 'repair-plumbing-pipe';
  if (/\b(breaker|outlet|power|electric)\b/.test(text)) return 'home-power-strip';
  if (/\b(repair|maintenance|tool|fix)\b/.test(text)) return 'sem-home-repair';
  if (/\b(lease|contract|notice|form|sign)\b/.test(text)) return 'lease-signed-doc';
  if (/\b(venmo|zelle|transfer)\b/.test(text)) return 'money-phone-transfer';
  if (/\b(bank|card|budget|deposit|rent|pay)\b/.test(text)) return 'sem-money-budget';
  if (/\b(flight|airport|gate|boarding|passport|customs)\b/.test(text)) return 'travel-passport-customs';
  if (/\b(luggage|suitcase|carry-on|bag)\b/.test(text)) return 'sem-travel-luggage';
  if (/\b(gas|tire|car|drive|park)\b/.test(text)) return 'car-gas-pump';
  if (/\b(train|subway|bus|commute|transit)\b/.test(text)) return 'sem-transit-commute';
  if (/\b(gym|weight|workout|lift)\b/.test(text)) return 'gym-dumbbells';
  if (/\b(game|score|team|sport|run)\b/.test(text)) return 'sport-basketball';
  if (/\b(hike|trail|camp|park|nature)\b/.test(text)) return 'sem-outdoors-trail';
  if (/\b(birthday|holiday|gift|party|wedding)\b/.test(text)) return 'sem-party-gift';
  if (/\b(class|exam|grade|professor|campus|college)\b/.test(text)) return 'campus-grad-cap';
  if (/\b(resume|salary|offer|interview|hire)\b/.test(text)) return 'work-salary-chart';
  if (/\b(slack|chat|message|call|meeting)\b/.test(text)) return 'work-slack-chat';
  if (/\b(deadline|laptop|work|office|project)\b/.test(text)) return 'sem-work-campus';
  if (/\b(book|read|story|page)\b/.test(text)) return 'media-open-book';
  if (/\b(music|song|podcast|listen)\b/.test(text)) return 'media-headphones-loop';
  if (/\b(show|movie|watch|episode)\b/.test(text)) return 'media-tv-cliffhanger';
  if (/\b(phone|app|post|feed|online)\b/.test(text)) return 'sem-media-phone';
  if (/\b(schedule|calendar|time|clock|date)\b/.test(text)) return 'sem-time-schedule';
  if (/\b(home|house|apartment|room)\b/.test(text)) return 'sem-home-cozy';

  switch (topicSlug) {
    case 'weather-seasons': return 'sem-weather-sunny';
    case 'time-schedules': return 'sem-time-schedule';
    case 'friends-family': return 'sem-friends-social';
    case 'home-chores': return 'sem-home-cozy';
    case 'cooking-diets': return 'sem-cooking-kitchen';
    case 'body-health': return 'sem-health-clinic';
    case 'hobbies-events': return 'sem-outdoors-trail';
    case 'parties-holidays': return 'sem-party-gift';
    case 'cafe-dining': return 'sem-dining-table';
    case 'shopping-errands': return 'sem-grocery-errand';
    case 'money-leases': return 'sem-money-budget';
    case 'transit-travel': return 'sem-transit-commute';
    case 'pharmacy-safety': return 'sem-pharmacy-meds';
    case 'campus-work': return 'sem-work-campus';
    case 'media-world': return 'sem-media-phone';
    case 'feelings-idioms': return 'sem-feeling-mood';
    default: return 'sem-friends-social';
  }
}

/**
 * Resolves a list of sibling vocab cards inside a lesson so that even if a future
 * extra vocab item shares a fallback bucket with a sibling, no two cards in the
 * same grid ever display the identical SVG scene.
 */
export function resolveDistinctVocabScenes(
  items: ReadonlyArray<{ word: string; meaningEn?: string }>,
  topicSlug = ''
): VocabSceneKind[] {
  const used = new Set<VocabSceneKind>();
  const topicPool = TOPIC_FALLBACK_POOLS[topicSlug] ?? [];

  return items.map((item) => {
    const primary = resolveVocabScene(item.word, item.meaningEn, topicSlug);
    if (!used.has(primary)) {
      used.add(primary);
      return primary;
    }
    for (const candidate of topicPool) {
      if (!used.has(candidate)) {
        used.add(candidate);
        return candidate;
      }
    }
    for (const candidate of GLOBAL_FALLBACK_POOL) {
      if (!used.has(candidate)) {
        used.add(candidate);
        return candidate;
      }
    }
    return primary;
  });
}

/* Shared Mini Character Bust Helper in Artico House Style */
const MiniBust: React.FC<{
  x: number;
  y: number;
  skin?: string;
  hair?: string;
  shirt?: string;
  mood?: 'calm' | 'happy' | 'worry' | 'sleepy' | 'glasses';
  facing?: 1 | -1;
}> = ({
  x,
  y,
  skin = '#ecc29d',
  hair = '#372b26',
  shirt = '#5c7d86',
  mood = 'happy',
  facing = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${facing}, 1)`}>
    <path
      d="M -24 38 C -22 18 -12 12 0 12 C 12 12 22 18 24 38 Z"
      fill={shirt}
      stroke={INK}
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path
      d="M -6 12 Q 0 18 6 12"
      fill="#faf6ef"
      stroke={INK}
      strokeWidth="1.4"
    />
    <rect
      x="-4.5"
      y="4"
      width="9"
      height="10"
      rx="3"
      fill={skin}
      stroke={INK}
      strokeWidth="1.5"
    />
    <circle cx="-8" cy="-8" r="11" fill={hair} stroke={INK} strokeWidth="1.5" />
    <ellipse
      cx="1"
      cy="-7"
      rx="13.5"
      ry="14.5"
      fill={skin}
      stroke={INK}
      strokeWidth="1.65"
    />
    <path
      d="M -12 -11 C -12 -23 11 -24 14 -12 C 9 -16 -2 -16 -12 -11 Z"
      fill={hair}
      stroke={INK}
      strokeWidth="1.55"
      strokeLinejoin="round"
    />
    <ellipse cx="-5" cy="-4" rx="2.6" ry="1.4" fill="#df8574" opacity="0.32" />
    <ellipse cx="8" cy="-4" rx="2.6" ry="1.4" fill="#df8574" opacity="0.32" />
    {mood === 'calm' || mood === 'sleepy' ? (
      <g fill="none" stroke={INK} strokeWidth="1.55" strokeLinecap="round">
        <path d="M -5 -7 Q -2.5 -5 0 -7" />
        <path d="M 4.5 -7 Q 7 -5 9.5 -7" />
      </g>
    ) : (
      <g fill={INK}>
        <circle cx="-2.5" cy="-7.5" r="1.6" />
        <circle cx="7" cy="-7.5" r="1.6" />
      </g>
    )}
    {mood === 'worry' && (
      <g fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round">
        <path d="M -6 -12 L -1 -13.5" />
        <path d="M 10 -12 L 5 -13.5" />
      </g>
    )}
    {mood === 'glasses' && (
      <g fill="none" stroke={INK} strokeWidth="1.25">
        <circle cx="-2.5" cy="-7.5" r="3.6" />
        <circle cx="7" cy="-7.5" r="3.6" />
        <line x1="1.1" y1="-7.5" x2="3.4" y2="-7.5" />
      </g>
    )}
    {mood === 'worry' ? (
      <path
        d="M -0.5 0 Q 2.5 -2 5.5 0"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    ) : mood === 'sleepy' ? (
      <circle cx="2.5" cy="-0.5" r="1.8" fill="none" stroke={INK} strokeWidth="1.4" />
    ) : (
      <path
        d="M -1 -1 Q 2.8 3 6.5 -1"
        fill="none"
        stroke={INK}
        strokeWidth="1.55"
        strokeLinecap="round"
      />
    )}
  </g>
);

export const VocabIllustration: React.FC<VocabIllustrationProps> = ({
  word,
  meaningEn,
  topicSlug,
  sceneOverride,
  className,
}) => {
  const kind = sceneOverride ?? resolveVocabScene(word, meaningEn, topicSlug);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 144"
      width="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      className={className ? `ar-vocab-svg ${className}` : 'ar-vocab-svg'}
    >
      {renderVocabArt(kind)}
    </svg>
  );
};

function renderVocabArt(kind: VocabSceneKind): React.ReactNode {
  switch (kind) {
    /* ======================================================================
       1. BESPOKE PILOT WORD SCENES (Lessons 68 & 124)
       ====================================================================== */
    case 'word-laid-back':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f7fb" />
          <circle cx="196" cy="34" r="18" fill="#ffe29a" opacity="0.7" />
          <path d="M 0 116 Q 120 108 240 116 L 240 144 L 0 144 Z" fill="#e6eef7" />
          <path
            d="M 42 52 L 76 108 L 146 108 M 62 108 L 50 126 M 132 108 L 144 126"
            fill="none"
            stroke="#b68354"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 48 56 L 79 104 L 140 104"
            fill="none"
            stroke="#739c8e"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g transform="translate(88, 74) rotate(-14)">
            <MiniBust x={0} y={0} skin="#ecc29d" hair="#372b26" shirt="#6d8b75" mood="calm" />
          </g>
          <g transform="translate(158, 86)">
            <rect x="-9" y="0" width="18" height="20" rx="3" fill="#d97b58" stroke={INK} strokeWidth="1.6" />
            <path d="M 9 4 C 14 4 14 15 9 15" fill="none" stroke={INK} strokeWidth="1.6" />
            <path d="M -3 -5 Q -1 -11 -3 -16 M 4 -4 Q 6 -10 4 -15" fill="none" stroke="#8aa0b8" strokeWidth="1.5" strokeLinecap="round" />
          </g>
          <path d="M 152 46 Q 176 38 198 46" fill="none" stroke="#8fb3c9" strokeWidth="1.7" strokeLinecap="round" strokeDasharray="4 4" />
        </g>
      );

    case 'word-overthinker':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f5f3fb" />
          <MiniBust x={66} y={96} skin="#f4d2b8" hair="#6b3e2b" shirt="#7c6685" mood="worry" />
          <g transform="translate(106, 98) rotate(8)">
            <rect x="-9" y="-14" width="18" height="30" rx="3.5" fill="#3a4a5e" stroke={INK} strokeWidth="1.5" />
            <rect x="-6.5" y="-10" width="13" height="21" rx="1.5" fill="#dceaf9" />
            <rect x="-4.5" y="-6" width="9" height="5" rx="2" fill="#4f7cc4" />
          </g>
          <circle cx="96" cy="66" r="3" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
          <circle cx="107" cy="55" r="4.5" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
          <path
            d="M 122 66 C 112 66 108 52 118 44 C 118 28 140 20 156 27 C 168 17 194 21 200 36 C 214 38 216 58 202 65 C 198 76 176 78 164 72 C 150 78 128 75 122 66 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M 132 52 C 142 36 162 64 170 44 C 176 32 190 54 182 60"
            fill="none"
            stroke="#7c6685"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <text x="136" y="44" fontSize="13" fontWeight="700" fill="#c96452" fontFamily="sans-serif">?</text>
          <text x="163" y="39" fontSize="14" fontWeight="700" fill="#4f7cc4" fontFamily="sans-serif">?</text>
          <text x="188" y="54" fontSize="12" fontWeight="700" fill="#c58f49" fontFamily="sans-serif">?</text>
        </g>
      );

    case 'word-spontaneous':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f8f5" />
          <path d="M 118 144 Q 158 84 206 144 Z" fill="#b9dfc7" />
          <path d="M 156 144 Q 198 74 244 144 Z" fill="#8ec4a3" />
          <circle cx="204" cy="34" r="14" fill="#ffd466" stroke={INK} strokeWidth="1.4" />
          <path
            d="M 112 126 Q 148 112 162 96 T 198 76"
            fill="none"
            stroke="#e59a46"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="5 5"
          />
          <polygon points="203,73 193,71 197,81" fill="#e59a46" />
          <rect x="40" y="96" width="18" height="28" rx="6" fill="#d97b58" stroke={INK} strokeWidth="1.6" />
          <MiniBust x={72} y={94} skin="#d69c73" hair="#252e3a" shirt="#4f7c6b" mood="happy" />
          <g transform="translate(114, 44)">
            <polygon
              points="0,-13 3.5,-3.5 13,0 3.5,3.5 0,13 -3.5,3.5 -13,0 -3.5,-3.5"
              fill="#ffca4b"
              stroke={INK}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </g>
        </g>
      );

    case 'word-type-a':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f6fc" />
          <g transform="translate(112, 74) rotate(-3)">
            <rect x="-48" y="-52" width="96" height="106" rx="8" fill="#d5a36e" stroke={INK} strokeWidth="1.65" />
            <rect x="-41" y="-44" width="82" height="92" rx="4" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
            <rect x="-18" y="-57" width="36" height="11" rx="4" fill="#7d92a8" stroke={INK} strokeWidth="1.5" />
            {[
              { y: -28, bar: '#dceaf9', tag: '#4a7ac7' },
              { y: -4, bar: '#dff2e7', tag: '#3b9468' },
              { y: 20, bar: '#fdebd8', tag: '#d9823b' },
            ].map((r, idx) => (
              <g key={idx} transform={`translate(0, ${r.y})`}>
                <rect x="-32" y="-6" width="13" height="13" rx="3" fill={r.bar} stroke={INK} strokeWidth="1.3" />
                <path d="M -29 0.5 L -26 3.5 L -21 -2.5" fill="none" stroke={r.tag} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="-13" y="-5" width="46" height="11" rx="3" fill={r.bar} />
                <line x1="-8" y1="0.5" x2="24" y2="0.5" stroke={r.tag} strokeWidth="2.2" strokeLinecap="round" />
              </g>
            ))}
          </g>
          <g transform="translate(184, 78) rotate(8)">
            <rect x="-5" y="-36" width="10" height="68" rx="3" fill="#ffd966" stroke={INK} strokeWidth="1.5" />
            <rect x="-5" y="-36" width="10" height="14" rx="2" fill="#4a7ac7" stroke={INK} strokeWidth="1.5" />
            <polygon points="-3,32 3,32 0,40" fill="#f4b731" stroke={INK} strokeWidth="1.3" />
          </g>
        </g>
      );

    case 'word-creature-of-habit':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf6ee" />
          <path d="M 46 34 Q 120 12 194 34" fill="none" stroke="#e9b458" strokeWidth="1.8" strokeDasharray="4 4" strokeLinecap="round" />
          <circle cx="120" cy="22" r="9" fill="#ffd66b" stroke={INK} strokeWidth="1.4" />
          {[50, 120, 190].map((cx, i) => (
            <g key={i} transform={`translate(${cx}, 78)`}>
              <rect x="-26" y="-32" width="52" height="64" rx="8" fill="#ffffff" stroke={INK} strokeWidth="1.55" />
              <rect x="-26" y="-32" width="52" height="13" rx="8" fill="#89ad9b" />
              <rect x="-26" y="-25" width="52" height="6" fill="#89ad9b" />
              <line x1="-26" y1="-19" x2="26" y2="-19" stroke={INK} strokeWidth="1.4" />
              <path d="M -10 -1 H 8 L 6.5 18 H -8.5 Z" fill="#d97b58" stroke={INK} strokeWidth="1.45" strokeLinejoin="round" />
              <line x1="-8.5" y1="8" x2="7" y2="8" stroke="#fbf6ee" strokeWidth="2.4" />
              <path d="M 8 2 C 13 2 13 13 7.5 13" fill="none" stroke={INK} strokeWidth="1.45" />
              <path d="M -2 -6 Q 0 -11 -2 -14" fill="none" stroke="#8c9dad" strokeWidth="1.3" strokeLinecap="round" />
            </g>
          ))}
          <path d="M 66 125 Q 120 135 174 125" fill="none" stroke="#5a8270" strokeWidth="1.8" strokeLinecap="round" />
          <polyline points="169,121 175,125 170,129" fill="none" stroke="#5a8270" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'word-quirk':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf4ef" />
          <rect x="20" y="106" width="200" height="22" rx="6" fill="#e5ccb2" stroke={INK} strokeWidth="1.5" />
          <g transform="translate(64, 80) rotate(-6)">
            <rect x="-15" y="-24" width="30" height="48" rx="5" fill="#3a4c61" stroke={INK} strokeWidth="1.6" />
            <rect x="-11.5" y="-18" width="23" height="36" rx="2" fill="#e4f0fd" />
            <circle cx="0" cy="-2" r="4" fill="#4c7bd9" />
          </g>
          <g transform="translate(148, 72) rotate(3)">
            <polygon
              points="-46,-34 -15,-28 16,-34 46,-28 46,32 16,26 -15,32 -46,26"
              fill="#fffdf7"
              stroke={INK}
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            <line x1="-15" y1="-28" x2="-15" y2="32" stroke="#cbbba4" strokeWidth="1.3" />
            <line x1="16" y1="-34" x2="16" y2="26" stroke="#cbbba4" strokeWidth="1.3" />
            <polygon points="-38,-18 -20,-22 -22,4 -38,0" fill="#cde5d1" />
            <polygon points="22,-12 40,-16 38,14 20,10" fill="#cde5d1" />
            <path
              d="M -32 12 Q -10 -12 8 6 T 34 -8"
              fill="none"
              stroke="#d95f4e"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="4 4"
            />
            <circle cx="34" cy="-14" r="5.5" fill="#e05344" stroke={INK} strokeWidth="1.4" />
            <line x1="34" y1="-8.5" x2="34" y2="-3" stroke={INK} strokeWidth="1.5" />
          </g>
          <polygon points="104,30 106,36 112,38 106,40 104,46 102,40 96,38 102,36" fill="#f3b644" stroke={INK} strokeWidth="1.1" />
        </g>
      );

    case 'word-social-battery':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f7f7" />
          <g transform="translate(56, 56)">
            <rect x="-32" y="-22" width="46" height="28" rx="10" fill="#dceaf9" stroke={INK} strokeWidth="1.55" />
            <polygon points="-14,6 -20,14 -6,6" fill="#dceaf9" stroke={INK} strokeWidth="1.55" strokeLinejoin="round" />
            <circle cx="-18" cy="-8" r="2" fill={INK} />
            <circle cx="-9" cy="-8" r="2" fill={INK} />
            <circle cx="0" cy="-8" r="2" fill={INK} />
            <rect x="-6" y="-4" width="48" height="28" rx="10" fill="#fde5d8" stroke={INK} strokeWidth="1.55" />
            <line x1="6" y1="8" x2="30" y2="8" stroke="#c96b53" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="6" y1="15" x2="22" y2="15" stroke="#c96b53" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <path d="M 106 72 H 122" stroke="#7d95a6" strokeWidth="2" strokeLinecap="round" />
          <polyline points="118,68 123,72 118,76" fill="none" stroke="#7d95a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <g transform="translate(172, 72)">
            <rect x="-38" y="-24" width="72" height="48" rx="9" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
            <rect x="34" y="-10" width="7" height="20" rx="2.5" fill="#9fb0bf" stroke={INK} strokeWidth="1.6" />
            <rect x="-31" y="-17" width="13" height="34" rx="3.5" fill="#eb7a59" stroke={INK} strokeWidth="1.3" />
            <rect x="-14" y="-17" width="13" height="34" rx="3.5" fill="#eef3f7" />
            <rect x="3" y="-17" width="13" height="34" rx="3.5" fill="#eef3f7" />
            <rect x="20" y="-17" width="8" height="34" rx="3" fill="#eef3f7" />
          </g>
        </g>
      );

    case 'word-recharge':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f8f3" />
          <g transform="translate(74, 88)">
            <rect x="-34" y="-28" width="68" height="44" rx="12" fill="#c99372" stroke={INK} strokeWidth="1.65" />
            <rect x="-40" y="-8" width="16" height="30" rx="7" fill="#b37c5c" stroke={INK} strokeWidth="1.6" />
            <rect x="24" y="-8" width="16" height="30" rx="7" fill="#b37c5c" stroke={INK} strokeWidth="1.6" />
            <rect x="-26" y="4" width="52" height="18" rx="6" fill="#e5bfa4" stroke={INK} strokeWidth="1.55" />
            <path d="M -8 -26 H 18 L 14 14 H -12 Z" fill="#7eb092" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          </g>
          <g transform="translate(174, 74)">
            <rect x="-24" y="-34" width="48" height="68" rx="9" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
            <rect x="-10" y="-41" width="20" height="7" rx="2.5" fill="#89a896" stroke={INK} strokeWidth="1.6" />
            <rect x="-17" y="14" width="34" height="13" rx="3" fill="#4bb377" />
            <rect x="-17" y="-2" width="34" height="13" rx="3" fill="#4bb377" />
            <rect x="-17" y="-18" width="34" height="13" rx="3" fill="#67c78e" />
            <polygon points="2,-28 -5,-16 1,-16 -2,-6 7,-18 1,-18" fill="#f5be41" stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
          </g>
          <polygon points="134,36 136,41 141,43 136,45 134,50 132,45 127,43 132,41" fill="#f5be41" />
        </g>
      );

    case 'word-solo-time':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f4fb" />
          <g transform="translate(56, 66)">
            <path d="M -24 34 V -18 A 24 24 0 0 1 24 -18 V 34 Z" fill="#304669" stroke={INK} strokeWidth="1.65" />
            <path d="M -4 -18 A 9 9 0 1 0 8 -6 A 7 7 0 1 1 -4 -18 Z" fill="#ffe082" />
            <circle cx="-12" cy="4" r="1.5" fill="#ffffff" />
            <circle cx="12" cy="-22" r="1.4" fill="#ffffff" />
            <line x1="-28" y1="34" x2="28" y2="34" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          </g>
          <path d="M 196 124 V 48 Q 196 30 176 34" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <polygon points="166,34 182,30 186,44 162,44" fill="#e89c52" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="162,44 186,44 202,94 146,94" fill="#ffe8a3" opacity="0.32" />
          <g transform="translate(136, 94)">
            <path d="M -16 -10 A 17 17 0 0 1 18 -10" fill="none" stroke="#4668a6" strokeWidth="3.2" />
            <MiniBust x={0} y={0} skin="#bd7f58" hair="#28201f" shirt="#7c6685" mood="calm" />
            <rect x="-17" y="-13" width="6" height="11" rx="3" fill="#4668a6" stroke={INK} strokeWidth="1.3" />
            <rect x="13" y="-13" width="6" height="11" rx="3" fill="#4668a6" stroke={INK} strokeWidth="1.3" />
            <path d="M -20 34 L 0 38 L 20 34 L 20 18 L 0 22 L -20 18 Z" fill="#fffdf7" stroke={INK} strokeWidth="1.55" strokeLinejoin="round" />
            <line x1="0" y1="22" x2="0" y2="38" stroke={INK} strokeWidth="1.3" />
          </g>
        </g>
      );

    case 'word-otc':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f8fa" />
          <rect x="28" y="60" width="152" height="6" rx="3" fill="#cbd8e6" stroke={INK} strokeWidth="1.5" />
          <rect x="28" y="114" width="152" height="6" rx="3" fill="#cbd8e6" stroke={INK} strokeWidth="1.5" />
          <rect x="40" y="32" width="28" height="28" rx="3.5" fill="#6395d9" stroke={INK} strokeWidth="1.5" />
          <rect x="44" y="38" width="20" height="6" rx="1.5" fill="#ffffff" />
          <rect x="78" y="28" width="32" height="32" rx="3.5" fill="#5ab08a" stroke={INK} strokeWidth="1.5" />
          <rect x="83" y="35" width="22" height="7" rx="1.5" fill="#ffffff" />
          <rect x="44" y="84" width="30" height="30" rx="3.5" fill="#e89554" stroke={INK} strokeWidth="1.5" />
          <rect x="84" y="86" width="28" height="28" rx="3.5" fill="#8b7cc4" stroke={INK} strokeWidth="1.5" />
          <g transform="translate(148, 52)">
            <rect x="-18" y="-22" width="30" height="30" rx="4" fill="#4f86d6" stroke={INK} strokeWidth="1.65" />
            <rect x="-13" y="-15" width="20" height="7" rx="1.5" fill="#ffffff" />
            <path d="M 6 2 L 62 22 L 56 36 L 2 14 Z" fill="#577461" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="2" cy="8" r="8" fill="#d69c73" stroke={INK} strokeWidth="1.55" />
          </g>
          <circle cx="196" cy="36" r="15" fill="#dff4e8" stroke="#318a5b" strokeWidth="1.7" />
          <path d="M 189 36 L 194 41 L 204 31" fill="none" stroke="#287a4e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'word-non-drowsy':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f7fe" />
          <g transform="translate(74, 68)">
            <circle cx="0" cy="-6" r="22" fill="#ffd45c" stroke={INK} strokeWidth="1.65" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="-33"
                x2="0"
                y2="-39"
                stroke="#f0a830"
                strokeWidth="2.3"
                strokeLinecap="round"
                transform={`rotate(${deg}, 0, -6)`}
              />
            ))}
            <g transform="translate(0, 34) rotate(-12)">
              <rect x="-24" y="-9" width="48" height="18" rx="9" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
              <path d="M -15 -9 H 0 V 9 H -15 A 9 9 0 0 1 -15 -9 Z" fill="#4a80d4" stroke={INK} strokeWidth="1.5" />
            </g>
          </g>
          <g transform="translate(168, 72)">
            <circle cx="0" cy="0" r="32" fill="#ffffff" stroke="#d95f52" strokeWidth="2.4" />
            <text x="-15" y="7" fontSize="19" fontWeight="800" fill="#6b7794" fontFamily="sans-serif">Zzz</text>
            <line x1="-22" y1="22" x2="22" y2="-22" stroke="#d95f52" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      );

    case 'word-behind-counter':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f7fb" />
          <rect x="26" y="28" width="90" height="44" rx="5" fill="#e5edf6" stroke={INK} strokeWidth="1.4" />
          <rect x="36" y="38" width="20" height="24" rx="2.5" fill="#d96b52" stroke={INK} strokeWidth="1.4" />
          <rect x="62" y="38" width="20" height="24" rx="2.5" fill="#4f82c9" stroke={INK} strokeWidth="1.4" />
          <rect x="88" y="38" width="18" height="24" rx="2.5" fill="#5aa684" stroke={INK} strokeWidth="1.4" />
          <MiniBust x={144} y={68} skin="#ecc29d" hair="#372b26" shirt="#ffffff" mood="happy" facing={-1} />
          <rect x="18" y="98" width="204" height="32" rx="6" fill="#d4dfe9" stroke={INK} strokeWidth="1.65" />
          <rect x="14" y="94" width="212" height="8" rx="3.5" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          <g transform="translate(76, 108)">
            <rect x="-24" y="-11" width="48" height="28" rx="4" fill="#dceaf9" stroke={INK} strokeWidth="1.5" />
            <circle cx="-11" cy="3" r="6" fill="#89a8cc" stroke={INK} strokeWidth="1.2" />
            <line x1="0" y1="-2" x2="16" y2="-2" stroke="#4a72a8" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="0" y1="5" x2="13" y2="5" stroke="#4a72a8" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </g>
      );

    case 'word-prescription-rx':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f5f8fc" />
          <g transform="translate(78, 72) rotate(-4)">
            <rect x="-34" y="-44" width="68" height="88" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.65" />
            <rect x="-34" y="-44" width="68" height="18" rx="6" fill="#4a7cc7" />
            <rect x="-34" y="-33" width="68" height="7" fill="#4a7cc7" />
            <text x="-22" y="-10" fontSize="19" fontWeight="800" fill="#2c538f" fontFamily="serif">Rx</text>
            <line x1="-22" y1="4" x2="22" y2="4" stroke="#9bb0c7" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="-22" y1="14" x2="16" y2="14" stroke="#9bb0c7" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M -20 30 Q -10 23 -4 30 T 14 28" fill="none" stroke="#4a7cc7" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <path d="M 122 72 H 140" stroke="#5c7fbe" strokeWidth="2" strokeLinecap="round" />
          <polyline points="136,68 141,72 136,76" fill="none" stroke="#5c7fbe" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <g transform="translate(178, 78)">
            <rect x="-22" y="-26" width="44" height="62" rx="6" fill="#e5943c" stroke={INK} strokeWidth="1.7" />
            <rect x="-25" y="-38" width="50" height="13" rx="3.5" fill="#ffffff" stroke={INK} strokeWidth="1.65" />
            <rect x="-18" y="-12" width="36" height="32" rx="3" fill="#fffcf5" stroke={INK} strokeWidth="1.3" />
            <line x1="-11" y1="-2" x2="11" y2="-2" stroke="#4a7cc7" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="-11" y1="7" x2="6" y2="7" stroke="#8ea2b8" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      );

    case 'word-generic':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f8f5" />
          <g transform="translate(60, 76)">
            <rect x="-28" y="-34" width="56" height="68" rx="6" fill="#826bc2" stroke={INK} strokeWidth="1.65" />
            <rect x="-28" y="-14" width="56" height="18" fill="#ffd970" />
            <text x="-16" y="-1" fontSize="12" fontWeight="800" fill={INK} fontFamily="sans-serif">$$$</text>
          </g>
          <g transform="translate(120, 74)">
            <circle cx="0" cy="0" r="17" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
            <line x1="-7" y1="-3.5" x2="7" y2="-3.5" stroke="#2d7d59" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="-7" y1="3.5" x2="7" y2="3.5" stroke="#2d7d59" strokeWidth="2.6" strokeLinecap="round" />
          </g>
          <g transform="translate(180, 78)">
            <rect x="-22" y="-24" width="44" height="58" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.65" />
            <rect x="-24" y="-35" width="48" height="12" rx="3.5" fill="#63b589" stroke={INK} strokeWidth="1.6" />
            <rect x="-15" y="-10" width="30" height="28" rx="4" fill="#e2f5ea" />
            <text x="-5" y="9" fontSize="15" fontWeight="800" fill="#23734d" fontFamily="sans-serif">$</text>
          </g>
        </g>
      );

    case 'word-refill':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f8f7" />
          <g transform="translate(120, 74)">
            <path
              d="M -44 -8 A 45 45 0 0 1 38 -22"
              fill="none"
              stroke="#3b9484"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <polygon points="43,-16 40,-28 30,-21" fill="#3b9484" />
            <path
              d="M 44 8 A 45 45 0 0 1 -38 22"
              fill="none"
              stroke="#3b9484"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <polygon points="-43,16 -40,28 -30,21" fill="#3b9484" />
            <rect x="-19" y="-20" width="38" height="50" rx="6" fill="#e5943c" stroke={INK} strokeWidth="1.65" />
            <rect x="-22" y="-31" width="44" height="12" rx="3" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
            <rect x="-14" y="-8" width="28" height="24" rx="3" fill="#fffcf5" stroke={INK} strokeWidth="1.25" />
            <path d="M -6 4 L -1 9 L 8 -1" fill="none" stroke="#2f856e" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      );

    /* ======================================================================
       2. CORE SEMANTIC DOMAIN SCENES (22)
       ====================================================================== */
    case 'sem-weather-cold':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#eef5fc" />
          <g transform="translate(82, 72)" stroke="#4c82c9" strokeWidth="2.4" strokeLinecap="round">
            <line x1="0" y1="-28" x2="0" y2="28" />
            <line x1="-24" y1="-14" x2="24" y2="14" />
            <line x1="-24" y1="14" x2="24" y2="-14" />
            <polyline points="-6,-20 0,-14 6,-20" fill="none" strokeWidth="1.8" />
            <polyline points="-6,20 0,14 6,20" fill="none" strokeWidth="1.8" />
          </g>
          <g transform="translate(158, 72)">
            <rect x="-9" y="-38" width="18" height="58" rx="9" fill="#ffffff" stroke={INK} strokeWidth="1.65" />
            <circle cx="0" cy="24" r="15" fill="#ffffff" stroke={INK} strokeWidth="1.65" />
            <circle cx="0" cy="24" r="10" fill="#4c82c9" />
            <rect x="-3.5" y="4" width="7" height="20" rx="3" fill="#4c82c9" />
            <line x1="12" y1="-22" x2="18" y2="-22" stroke="#8aa2bc" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="12" y1="-8" x2="18" y2="-8" stroke="#8aa2bc" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        </g>
      );

    case 'sem-weather-sunny':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f9f2" />
          <path d="M 0 112 Q 80 86 160 108 T 240 102 L 240 144 L 0 144 Z" fill="#bfe0c2" />
          <circle cx="158" cy="48" r="22" fill="#ffd45c" stroke={INK} strokeWidth="1.65" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="158"
              y1="20"
              x2="158"
              y2="14"
              stroke="#eba834"
              strokeWidth="2.1"
              strokeLinecap="round"
              transform={`rotate(${deg}, 158, 48)`}
            />
          ))}
          <path
            d="M 52 76 C 44 76 42 64 50 60 C 52 48 68 46 76 54 C 86 50 98 60 92 70 C 98 76 90 84 80 82 H 54 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="1.6"
          />
        </g>
      );

    case 'sem-weather-rain':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#edf2f8" />
          <path d="M 76 50 C 66 50 64 36 74 32 C 78 18 100 16 110 26 C 122 18 144 24 144 38 C 154 40 152 54 140 54 H 76 Z" fill="#b7c8dc" stroke={INK} strokeWidth="1.6" />
          <path d="M 80 96 A 40 36 0 0 1 160 96 Z" fill="#e06d53" stroke={INK} strokeWidth="1.65" />
          <path d="M 120 60 V 54 M 120 96 V 120 Q 120 128 112 126" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
          <line x1="62" y1="64" x2="55" y2="80" stroke="#4f82c9" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="86" y1="60" x2="80" y2="74" stroke="#4f82c9" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="164" y1="62" x2="157" y2="78" stroke="#4f82c9" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="184" y1="68" x2="177" y2="84" stroke="#4f82c9" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'sem-weather-humid':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fdf5ea" />
          <circle cx="86" cy="68" r="25" fill="#ffad4b" stroke={INK} strokeWidth="1.65" />
          <path d="M 138 44 Q 148 56 138 68 T 138 92" fill="none" stroke="#e07a48" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 160 44 Q 170 56 160 68 T 160 92" fill="none" stroke="#e07a48" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 192 58 C 192 58 206 76 206 86 A 14 14 0 1 1 178 86 C 178 76 192 58 192 58 Z" fill="#6aa9e0" stroke={INK} strokeWidth="1.6" />
          <path d="M 188 84 A 6 6 0 0 0 194 92" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      );

    case 'sem-time-schedule':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f6fc" />
          <rect x="46" y="34" width="82" height="78" rx="9" fill="#ffffff" stroke={INK} strokeWidth="1.65" />
          <path d="M 46 43 A 9 9 0 0 1 55 34 H 119 A 9 9 0 0 1 128 43 V 54 H 46 Z" fill="#5c7fbe" stroke={INK} strokeWidth="1.6" />
          <line x1="66" y1="28" x2="66" y2="39" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="108" y1="28" x2="108" y2="39" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <rect x="58" y="64" width="14" height="12" rx="2.5" fill="#dceaf9" />
          <rect x="80" y="64" width="14" height="12" rx="2.5" fill="#ffd970" stroke={INK} strokeWidth="1.2" />
          <rect x="102" y="64" width="14" height="12" rx="2.5" fill="#dceaf9" />
          <rect x="58" y="84" width="14" height="12" rx="2.5" fill="#dceaf9" />
          <rect x="80" y="84" width="14" height="12" rx="2.5" fill="#dceaf9" />
          <circle cx="172" cy="78" r="29" fill="#fffcf5" stroke={INK} strokeWidth="1.7" />
          <polyline points="172,60 172,78 185,86" fill="none" stroke="#d96b52" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="172" cy="78" r="2.5" fill={INK} />
        </g>
      );

    case 'sem-coffee-cafe':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf6ef" />
          <ellipse cx="120" cy="114" rx="48" ry="9" fill="#e5d5c0" stroke={INK} strokeWidth="1.55" />
          <path d="M 88 58 H 148 L 141 108 H 95 Z" fill="#d97b58" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M 146 66 C 163 66 163 94 143 94" fill="none" stroke={INK} strokeWidth="2.1" />
          <ellipse cx="118" cy="58" rx="30" ry="6.5" fill="#6b422b" stroke={INK} strokeWidth="1.55" />
          <path d="M 106 44 Q 111 33 106 24 M 126 42 Q 131 31 126 22" fill="none" stroke="#8c9dad" strokeWidth="1.9" strokeLinecap="round" />
        </g>
      );

    case 'sem-dining-table':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf4ee" />
          <circle cx="120" cy="76" r="38" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <circle cx="120" cy="76" r="26" fill="#f7f0e6" stroke={INK} strokeWidth="1.3" />
          <ellipse cx="112" cy="72" rx="12" ry="9" fill="#d97b58" stroke={INK} strokeWidth="1.4" />
          <circle cx="131" cy="69" r="7" fill="#73ad82" stroke={INK} strokeWidth="1.3" />
          <circle cx="126" cy="84" r="6.5" fill="#f3c45a" stroke={INK} strokeWidth="1.3" />
          <path d="M 66 48 V 68 M 62 48 V 62 Q 66 68 70 62 V 48 M 66 68 V 104" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 174 48 V 104 M 174 48 C 180 52 180 72 174 74" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    case 'sem-cooking-kitchen':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f9f5ee" />
          <ellipse cx="110" cy="116" rx="44" ry="7" fill="#eadcc9" />
          <path d="M 100 112 Q 104 102 108 112 M 114 112 Q 118 100 122 112" fill="none" stroke="#eb7a44" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 64 78 H 154 L 146 104 H 72 Z" fill="#4f6478" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <line x1="154" y1="84" x2="198" y2="74" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
          <rect x="86" y="56" width="12" height="12" rx="3" fill="#f09b48" stroke={INK} strokeWidth="1.4" transform="rotate(-14 92 62)" />
          <circle cx="116" cy="52" r="8" fill="#6eb07d" stroke={INK} strokeWidth="1.4" />
          <rect x="132" y="60" width="11" height="11" rx="2.5" fill="#e06d53" stroke={INK} strokeWidth="1.4" transform="rotate(18 137 65)" />
          <path d="M 78 58 Q 108 32 138 50" fill="none" stroke="#b69d82" strokeWidth="1.6" strokeDasharray="4 4" strokeLinecap="round" />
        </g>
      );

    case 'sem-grocery-errand':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f8f2" />
          <ellipse cx="120" cy="122" rx="46" ry="7" fill="#dcead9" />
          <path d="M 88 50 L 102 24 L 114 50" fill="#e6b566" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="136" cy="42" r="14" fill="#6fb37f" stroke={INK} strokeWidth="1.55" />
          <circle cx="118" cy="46" r="10" fill="#e06452" stroke={INK} strokeWidth="1.5" />
          <path d="M 80 48 H 160 L 155 118 H 85 Z" fill="#d9ad7c" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M 102 48 V 38 A 18 14 0 0 1 138 38 V 48" fill="none" stroke="#9c7348" strokeWidth="2" />
        </g>
      );

    case 'sem-friends-social':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f7fc" />
          <MiniBust x={78} y={94} skin="#ecc29d" hair="#372b26" shirt="#5c7d86" mood="happy" />
          <MiniBust x={162} y={94} skin="#f4d2b8" hair="#6b3e2b" shirt="#c1735c" mood="happy" facing={-1} />
          <rect x="96" y="26" width="48" height="26" rx="11" fill="#ffffff" stroke={INK} strokeWidth="1.55" />
          <polygon points="114,52 108,60 122,52" fill="#ffffff" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M 113 39 L 119 44 L 129 34" fill="none" stroke="#4f82c9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'sem-home-cozy':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf6ef" />
          <path d="M 0 116 Q 120 108 240 116 L 240 144 L 0 144 Z" fill="#d5ead6" />
          <rect x="142" y="34" width="12" height="22" rx="2" fill="#b86b52" stroke={INK} strokeWidth="1.5" />
          <polygon points="120,26 64,68 176,68" fill="#d97b58" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <rect x="76" y="68" width="88" height="50" rx="3" fill="#fffdf8" stroke={INK} strokeWidth="1.65" />
          <rect x="110" y="86" width="20" height="32" rx="3" fill="#6f9c88" stroke={INK} strokeWidth="1.55" />
          <rect x="86" y="78" width="16" height="16" rx="2" fill="#ffe699" stroke={INK} strokeWidth="1.4" />
          <rect x="138" y="78" width="16" height="16" rx="2" fill="#ffe699" stroke={INK} strokeWidth="1.4" />
          <circle cx="56" cy="98" r="13" fill="#7ab586" stroke={INK} strokeWidth="1.5" />
          <line x1="56" y1="111" x2="56" y2="120" stroke={INK} strokeWidth="2" />
        </g>
      );

    case 'sem-home-repair':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f6fa" />
          <ellipse cx="120" cy="122" rx="58" ry="7" fill="#dfe5ef" />
          <path d="M 142 62 L 166 34 C 172 30 180 38 174 44 L 154 64" fill="#b8c6d6" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="66" y="62" width="108" height="56" rx="7" fill="#d96b52" stroke={INK} strokeWidth="1.7" />
          <rect x="66" y="62" width="108" height="18" rx="6" fill="#e58069" stroke={INK} strokeWidth="1.6" />
          <path d="M 98 62 V 49 H 142 V 62" fill="none" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="111" y="74" width="18" height="13" rx="2.5" fill="#ffd45c" stroke={INK} strokeWidth="1.5" />
        </g>
      );

    case 'sem-health-clinic':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f8f9" />
          <ellipse cx="120" cy="120" rx="54" ry="7" fill="#dcebef" />
          <rect x="70" y="32" width="100" height="84" rx="10" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <rect x="70" y="32" width="100" height="18" rx="8" fill="#52a89e" stroke={INK} strokeWidth="1.6" />
          <rect x="112" y="58" width="16" height="40" rx="3" fill="#e06453" stroke={INK} strokeWidth="1.3" />
          <rect x="100" y="70" width="40" height="16" rx="3" fill="#e06453" stroke={INK} strokeWidth="1.3" />
        </g>
      );

    case 'sem-pharmacy-meds':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f8fa" />
          <rect x="70" y="48" width="46" height="64" rx="6" fill="#e5943c" stroke={INK} strokeWidth="1.65" />
          <rect x="67" y="36" width="52" height="13" rx="3.5" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          <rect x="77" y="62" width="32" height="28" rx="3" fill="#fffcf5" stroke={INK} strokeWidth="1.3" />
          <g transform="translate(158, 84) rotate(-24)">
            <rect x="-25" y="-10" width="50" height="20" rx="10" fill="#ffffff" stroke={INK} strokeWidth="1.65" />
            <path d="M -15 -10 H 0 V 10 H -15 A 10 10 0 0 1 -15 -10 Z" fill="#4f82c9" stroke={INK} strokeWidth="1.55" />
          </g>
        </g>
      );

    case 'sem-money-budget':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f8f4" />
          <rect x="58" y="42" width="112" height="66" rx="9" fill="#5aa684" stroke={INK} strokeWidth="1.7" />
          <rect x="58" y="56" width="112" height="13" fill={INK} />
          <rect x="72" y="80" width="22" height="15" rx="3" fill="#ffd970" stroke={INK} strokeWidth="1.35" />
          <g transform="translate(174, 88)">
            <path d="M 0 -22 L 18 -14 V 2 C 18 14 9 22 0 26 C -9 22 -18 14 -18 2 V -14 Z" fill="#fffcf5" stroke={INK} strokeWidth="1.6" />
            <path d="M -6 2 L -1 7 L 7 -3" fill="none" stroke="#2f855a" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      );

    case 'sem-transit-commute':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f6fc" />
          <line x1="52" y1="122" x2="188" y2="122" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="74" y="26" width="92" height="86" rx="14" fill="#4f7cc4" stroke={INK} strokeWidth="1.7" />
          <rect x="98" y="33" width="44" height="7" rx="3" fill="#ffd970" />
          <rect x="86" y="45" width="68" height="32" rx="6" fill="#e4f0fd" stroke={INK} strokeWidth="1.45" />
          <circle cx="96" cy="96" r="6.5" fill="#ffd970" stroke={INK} strokeWidth="1.35" />
          <circle cx="144" cy="96" r="6.5" fill="#ffd970" stroke={INK} strokeWidth="1.35" />
          <rect x="86" y="112" width="14" height="8" rx="2" fill={INK} />
          <rect x="140" y="112" width="14" height="8" rx="2" fill={INK} />
        </g>
      );

    case 'sem-travel-luggage':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f7fc" />
          <ellipse cx="120" cy="126" rx="40" ry="6" fill="#dce5f2" />
          <path d="M 106 44 V 24 H 134 V 44" fill="none" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="84" y="44" width="72" height="72" rx="10" fill="#d97b58" stroke={INK} strokeWidth="1.7" />
          <line x1="104" y1="44" x2="104" y2="116" stroke="#fbf5ee" strokeWidth="2.2" />
          <line x1="136" y1="44" x2="136" y2="116" stroke="#fbf5ee" strokeWidth="2.2" />
          <circle cx="98" cy="121" r="5" fill={INK} />
          <circle cx="142" cy="121" r="5" fill={INK} />
        </g>
      );

    case 'sem-outdoors-trail':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f8f3" />
          <circle cx="184" cy="36" r="13" fill="#ffd45c" stroke={INK} strokeWidth="1.5" />
          <polygon points="42,118 98,42 154,118" fill="#7eb38c" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
          <polygon points="98,42 84,61 98,56 112,61" fill="#ffffff" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
          <polygon points="104,118 154,54 204,118" fill="#5b966d" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M 118 118 Q 134 98 126 86" fill="none" stroke="#e6b873" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'sem-party-gift':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fcf4f6" />
          <ellipse cx="120" cy="122" rx="46" ry="6" fill="#f0dce2" />
          <path d="M 120 44 C 102 24 94 42 120 44 C 146 42 138 24 120 44 Z" fill="#ffd970" stroke={INK} strokeWidth="1.6" />
          <rect x="80" y="56" width="80" height="62" rx="6" fill="#e58373" stroke={INK} strokeWidth="1.7" />
          <rect x="74" y="44" width="92" height="15" rx="4" fill="#ed9b8d" stroke={INK} strokeWidth="1.7" />
          <rect x="113" y="44" width="14" height="74" fill="#ffd970" stroke={INK} strokeWidth="1.45" />
          <polygon points="178,34 180,40 186,42 180,44 178,50 176,44 170,42 176,40" fill="#f2b84b" />
        </g>
      );

    case 'sem-work-campus':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f6fb" />
          <rect x="68" y="34" width="104" height="66" rx="6" fill="#475b73" stroke={INK} strokeWidth="1.7" />
          <rect x="75" y="41" width="90" height="52" rx="3" fill="#e8f1fc" />
          <rect x="83" y="49" width="34" height="18" rx="3" fill="#6395d9" />
          <rect x="123" y="49" width="34" height="8" rx="2" fill="#89b89e" />
          <rect x="123" y="61" width="26" height="6" rx="2" fill="#b4c8df" />
          <rect x="83" y="73" width="74" height="12" rx="3" fill="#ffffff" />
          <polygon points="54,100 186,100 196,113 44,113" fill="#cbd6e3" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
        </g>
      );

    case 'sem-media-phone':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f5fb" />
          <rect x="90" y="22" width="60" height="100" rx="10" fill="#3a4c61" stroke={INK} strokeWidth="1.7" />
          <rect x="96" y="32" width="48" height="78" rx="4" fill="#edf4fc" />
          <circle cx="110" cy="44" r="6" fill="#eb7a6b" stroke={INK} strokeWidth="1.2" />
          <rect x="102" y="56" width="36" height="22" rx="4" fill="#6395d9" />
          <rect x="102" y="84" width="28" height="14" rx="4" fill="#7eb092" />
          <circle cx="164" cy="42" r="11" fill="#ffd970" stroke={INK} strokeWidth="1.4" />
          <path d="M 160 42 L 163 45 L 169 39" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'sem-feeling-mood':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf5f2" />
          <MiniBust x={114} y={92} skin="#ecc29d" hair="#372b26" shirt="#6d8b75" mood="happy" />
          <path
            d="M 158 46 C 158 39 167 37 172 44 C 177 37 186 39 186 46 C 186 55 172 64 172 64 C 172 64 158 55 158 46 Z"
            fill="#e57a6b"
            stroke={INK}
            strokeWidth="1.5"
          />
          <path d="M 68 58 Q 80 52 88 58" fill="none" stroke="#8fb3a2" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );


    case 'cafe-milk-carton':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf6ee" />
          <ellipse cx="120" cy="122" rx="44" ry="6.5" fill="#eadcc8" />
          <polygon points="88,48 104,30 144,30 152,48" fill="#efe2cd" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
          <polygon points="104,30 104,22 144,22 144,30" fill="#ffffff" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="134" cy="39" r="5" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
          <rect x="88" y="48" width="64" height="70" rx="4" fill="#fffdf8" stroke={INK} strokeWidth="1.7" />
          <rect x="88" y="68" width="64" height="28" fill="#d8b589" stroke={INK} strokeWidth="1.5" />
          <path d="M 120 92 V 72 M 120 84 L 113 78 M 120 79 L 127 73" fill="none" stroke="#fffdf8" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M 168 88 C 168 88 176 98 176 104 A 8 8 0 1 1 160 104 C 160 98 168 88 168 88 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.55" />
        </g>
      );

    case 'cafe-pour-splash':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf4ec" />
          <ellipse cx="128" cy="122" rx="40" ry="6" fill="#e7d7c3" />
          <path d="M 102 74 H 154 L 147 118 H 109 Z" fill="#e6f0f8" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M 105 90 H 151 L 147 118 H 109 Z" fill="#b87b4b" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <g transform="translate(86, 38) rotate(28)">
            <path d="M -20 -12 H 16 L 22 -6 L 14 16 H -16 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
            <path d="M -20 -8 C -30 -8 -30 10 -18 10" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          </g>
          <path d="M 108 46 Q 124 58 126 84" fill="none" stroke="#fffdf8" strokeWidth="5" strokeLinecap="round" />
          <path d="M 108 46 Q 124 58 126 84" fill="none" stroke="#d49b6a" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="114" cy="68" r="3" fill="#d49b6a" stroke={INK} strokeWidth="1.2" />
          <circle cx="142" cy="64" r="3.5" fill="#fffdf8" stroke={INK} strokeWidth="1.3" />
        </g>
      );

    case 'cafe-espresso-shot':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf3eb" />
          <ellipse cx="120" cy="118" rx="42" ry="7.5" fill="#e3d1bc" stroke={INK} strokeWidth="1.5" />
          <path d="M 94 54 H 146 L 138 110 H 102 Z" fill="#edf4fa" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M 98 76 H 142 L 138 110 H 102 Z" fill="#4a2c1d" stroke={INK} strokeWidth="1.55" strokeLinejoin="round" />
          <rect x="97" y="68" width="46" height="9" rx="2" fill="#d89b56" stroke={INK} strokeWidth="1.45" />
          <path d="M 112 44 Q 117 34 112 24 M 128 42 Q 133 32 128 22" fill="none" stroke="#968473" strokeWidth="1.9" strokeLinecap="round" />
          <ellipse cx="168" cy="108" rx="7" ry="5" fill="#6b422b" stroke={INK} strokeWidth="1.4" transform="rotate(-20 168 108)" />
          <line x1="163" y1="110" x2="173" y2="106" stroke="#fbf3eb" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      );

    case 'cafe-pastry-case':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fcf5ec" />
          <rect x="54" y="96" width="132" height="22" rx="4" fill="#b88456" stroke={INK} strokeWidth="1.7" />
          <path d="M 60 96 V 52 Q 60 34 78 34 H 174 L 180 96 Z" fill="#eef6fc" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <line x1="62" y1="68" x2="177" y2="68" stroke={INK} strokeWidth="1.55" />
          <path d="M 80 62 C 84 48 108 48 112 62 C 104 64 88 64 80 62 Z" fill="#e59d48" stroke={INK} strokeWidth="1.5" />
          <path d="M 128 62 C 132 48 156 48 160 62 C 152 64 136 64 128 62 Z" fill="#e59d48" stroke={INK} strokeWidth="1.5" />
          <rect x="82" y="80" width="28" height="12" rx="5" fill="#d97b58" stroke={INK} strokeWidth="1.45" />
          <circle cx="144" cy="84" r="9" fill="#f0b865" stroke={INK} strokeWidth="1.45" />
          <circle cx="144" cy="80" r="3.5" fill="#e05a4f" />
          <line x1="72" y1="44" x2="84" y2="56" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'cafe-sold-out':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf2ef" />
          <circle cx="120" cy="26" r="4" fill="#d97b58" stroke={INK} strokeWidth="1.5" />
          <polyline points="88,54 120,28 152,54" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="64" y="54" width="112" height="64" rx="8" fill="#fffdf9" stroke={INK} strokeWidth="1.75" />
          <rect x="72" y="62" width="96" height="48" rx="5" fill="#fce8e4" stroke={INK} strokeWidth="1.35" />
          <path d="M 104 96 C 108 78 132 78 136 96 Z" fill="#e8b278" stroke={INK} strokeWidth="1.5" />
          <circle cx="120" cy="86" r="18" fill="none" stroke="#d9534f" strokeWidth="2.6" />
          <line x1="107" y1="99" x2="133" y2="73" stroke="#d9534f" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 'food-grain-bowl':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f8f1" />
          <ellipse cx="120" cy="118" rx="48" ry="7" fill="#dce8d6" />
          <ellipse cx="120" cy="70" rx="52" ry="18" fill="#fffdf8" stroke={INK} strokeWidth="1.65" />
          <circle cx="96" cy="68" r="12" fill="#7ab87a" stroke={INK} strokeWidth="1.4" />
          <circle cx="122" cy="64" r="13" fill="#f2c45a" stroke={INK} strokeWidth="1.4" />
          <ellipse cx="144" cy="70" rx="13" ry="9" fill="#e07a58" stroke={INK} strokeWidth="1.4" />
          <path d="M 68 70 C 68 106 92 116 120 116 C 148 116 172 106 172 70 Z" fill="#5e8c78" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <line x1="146" y1="32" x2="182" y2="56" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
          <line x1="152" y1="26" x2="186" y2="50" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        </g>
      );

    case 'food-gluten-free':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f5f9f2" />
          <circle cx="120" cy="72" r="40" fill="#fffdf7" stroke={INK} strokeWidth="1.7" />
          <circle cx="120" cy="72" r="33" fill="#eef6e8" stroke="#7eb384" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="104" y1="94" x2="136" y2="50" stroke="#c9933b" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="114" cy="76" rx="7" ry="4" fill="#e8b858" stroke={INK} strokeWidth="1.35" transform="rotate(-20 114 76)" />
          <ellipse cx="123" cy="64" rx="7" ry="4" fill="#e8b858" stroke={INK} strokeWidth="1.35" transform="rotate(-20 123 64)" />
          <ellipse cx="125" cy="80" rx="7" ry="4" fill="#e8b858" stroke={INK} strokeWidth="1.35" transform="rotate(50 125 80)" />
          <ellipse cx="133" cy="68" rx="7" ry="4" fill="#e8b858" stroke={INK} strokeWidth="1.35" transform="rotate(50 133 68)" />
          <line x1="94" y1="98" x2="146" y2="46" stroke="#d95b4f" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="162" cy="96" r="12" fill="#6fb07f" stroke={INK} strokeWidth="1.5" />
          <path d="M 157 96 L 161 100 L 168 92" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'cafe-takeout-kit':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf5ee" />
          <ellipse cx="120" cy="122" rx="54" ry="6.5" fill="#eadbc8" />
          <polygon points="68,68 134,68 126,114 76,114" fill="#fffdf8" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <polygon points="64,68 76,52 126,52 138,68" fill="#efe4d4" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
          <line x1="88" y1="68" x2="114" y2="68" stroke="#d97b58" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="148" y="42" width="28" height="72" rx="4" fill="#d9ad7c" stroke={INK} strokeWidth="1.65" />
          <path d="M 156 32 V 48 M 153 32 V 42 M 159 32 V 42" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M 168 32 C 172 32 172 44 168 46 V 48" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          <rect x="146" y="72" width="32" height="12" rx="2" fill="#6f9e88" stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 'cafe-pickup-shelf':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf4ee" />
          <rect x="48" y="84" width="144" height="10" rx="3" fill="#b88456" stroke={INK} strokeWidth="1.7" />
          <line x1="64" y1="94" x2="64" y2="122" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="176" y1="94" x2="176" y2="122" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="74,40 112,40 109,84 77,84" fill="#d9ad7c" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M 84 40 L 89 34 L 94 40 L 99 34 L 104 40" fill="none" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="84" y="54" width="18" height="14" rx="2" fill="#fffdf8" stroke={INK} strokeWidth="1.3" />
          <polygon points="132,50 162,50 157,84 137,84" fill="#fffdf8" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
          <rect x="129" y="44" width="36" height="7" rx="2.5" fill="#5c7d86" stroke={INK} strokeWidth="1.5" />
          <rect x="135" y="61" width="24" height="12" rx="2" fill="#e09b63" stroke={INK} strokeWidth="1.3" />
        </g>
      );

    case 'dining-booth':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fcf4ef" />
          <line x1="120" y1="14" x2="120" y2="32" stroke={INK} strokeWidth="1.7" />
          <path d="M 102 44 Q 120 26 138 44 Z" fill="#ffd970" stroke={INK} strokeWidth="1.6" />
          <rect x="48" y="54" width="24" height="62" rx="7" fill="#d46554" stroke={INK} strokeWidth="1.7" />
          <rect x="56" y="88" width="38" height="16" rx="5" fill="#e07867" stroke={INK} strokeWidth="1.65" />
          <rect x="168" y="54" width="24" height="62" rx="7" fill="#d46554" stroke={INK} strokeWidth="1.7" />
          <rect x="146" y="88" width="38" height="16" rx="5" fill="#e07867" stroke={INK} strokeWidth="1.65" />
          <rect x="88" y="76" width="64" height="8" rx="3" fill="#b88456" stroke={INK} strokeWidth="1.65" />
          <line x1="120" y1="84" x2="120" y2="116" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="104" y1="116" x2="136" y2="116" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 'dining-patio':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f8f4" />
          <circle cx="184" cy="34" r="12" fill="#ffd45c" stroke={INK} strokeWidth="1.5" />
          <line x1="120" y1="30" x2="120" y2="120" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 64 58 Q 120 20 176 58 Z" fill="#e06d53" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M 96 58 Q 120 24 144 58 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.55" strokeLinejoin="round" />
          <rect x="86" y="88" width="68" height="7" rx="3" fill="#fffdf8" stroke={INK} strokeWidth="1.65" />
          <path d="M 68 74 V 118 M 68 98 H 84 V 118" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 172 74 V 118 M 172 98 H 156 V 118" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'bar-draft-tap':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf5ec" />
          <rect x="66" y="24" width="12" height="32" rx="4" fill="#5c4033" stroke={INK} strokeWidth="1.65" />
          <rect x="62" y="56" width="34" height="10" rx="3" fill="#c99b49" stroke={INK} strokeWidth="1.6" />
          <path d="M 92 66 V 76" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="92" y1="76" x2="98" y2="96" stroke="#f2b844" strokeWidth="3.2" strokeLinecap="round" />
          <g transform="translate(114, 92) rotate(-10)">
            <polygon points="-20,-26 20,-26 15,24 -15,24" fill="#f2b844" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M -21 -22 C -24 -32 -8 -34 -4 -28 C 2 -36 22 -32 21 -22 Z" fill="#ffffff" stroke={INK} strokeWidth="1.55" />
          </g>
        </g>
      );

    case 'bar-rocks-glass':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf4ee" />
          <ellipse cx="120" cy="118" rx="44" ry="6.5" fill="#e6d6c3" />
          <circle cx="152" cy="54" r="14" fill="#f3a847" stroke={INK} strokeWidth="1.55" />
          <polygon points="86,52 154,52 148,112 92,112" fill="#eef5fb" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <polygon points="89,74 151,74 148,110 92,110" fill="#d98c46" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="98" y="76" width="18" height="18" rx="3" fill="#ffffff" fillOpacity="0.82" stroke={INK} strokeWidth="1.4" transform="rotate(-12 107 85)" />
          <rect x="120" y="80" width="18" height="18" rx="3" fill="#ffffff" fillOpacity="0.82" stroke={INK} strokeWidth="1.4" transform="rotate(14 129 89)" />
          <rect x="92" y="108" width="56" height="6" rx="2" fill="#dce8f2" stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 'bar-mocktail':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fcf3f4" />
          <ellipse cx="120" cy="120" rx="38" ry="6" fill="#eed8dc" />
          <line x1="132" y1="26" x2="116" y2="108" stroke="#e06453" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="96" cy="48" r="13" fill="#78b878" stroke={INK} strokeWidth="1.5" />
          <polygon points="96,46 144,46 138,114 102,114" fill="#fff6eb" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <polygon points="99,76 141,76 138,114 102,114" fill="#f07d65" stroke={INK} strokeWidth="1.45" strokeLinejoin="round" />
          <polygon points="98,60 142,60 141,76 99,76" fill="#ffd166" stroke={INK} strokeWidth="1.3" />
          <circle cx="114" cy="94" r="2.5" fill="#ffffff" />
          <circle cx="126" cy="86" r="2" fill="#ffffff" />
          <circle cx="122" cy="102" r="2" fill="#ffffff" />
          <path d="M 140 44 C 148 34 158 38 150 48 Z" fill="#5da66f" stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 'food-potluck-dish':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf5ee" />
          <ellipse cx="120" cy="118" rx="58" ry="7" fill="#eadbc7" />
          <path d="M 56 84 H 68 M 172 84 H 184" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M 68 76 H 172 L 164 110 H 76 Z" fill="#d96b52" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <ellipse cx="120" cy="76" rx="52" ry="10" fill="#f2b857" stroke={INK} strokeWidth="1.6" />
          <g transform="translate(122, 54) rotate(-8)">
            <path d="M -48 8 Q 0 -14 48 8 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.65" />
            <circle cx="0" cy="-6" r="5" fill="#d96b52" stroke={INK} strokeWidth="1.5" />
          </g>
          <path d="M 96 42 Q 100 32 96 24 M 144 40 Q 148 30 144 22" fill="none" stroke="#9e8b78" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    case 'cook-cutting-board':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf5ee" />
          <rect x="54" y="42" width="132" height="70" rx="9" fill="#d9a973" stroke={INK} strokeWidth="1.7" />
          <circle cx="68" cy="77" r="6.5" fill="#faf5ee" stroke={INK} strokeWidth="1.5" />
          <circle cx="96" cy="66" r="9" fill="#e86f4c" stroke={INK} strokeWidth="1.4" />
          <circle cx="112" cy="74" r="9" fill="#e86f4c" stroke={INK} strokeWidth="1.4" />
          <circle cx="104" cy="88" r="7" fill="#68a873" stroke={INK} strokeWidth="1.35" />
          <g transform="translate(138, 74) rotate(-26)">
            <path d="M -36 -6 H 12 C 12 6 -12 10 -36 6 Z" fill="#dce5ee" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
            <rect x="12" y="-5" width="26" height="9" rx="3" fill="#463730" stroke={INK} strokeWidth="1.6" />
          </g>
        </g>
      );

    case 'cook-skillet':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f9f4ed" />
          <circle cx="104" cy="74" r="38" fill="#3a4552" stroke={INK} strokeWidth="1.8" />
          <circle cx="104" cy="74" r="31" fill="#4c5968" stroke={INK} strokeWidth="1.3" />
          <path d="M 60 68 H 66 V 80 H 60 A 4 4 0 0 1 60 68 Z" fill="#3a4552" stroke={INK} strokeWidth="1.6" />
          <path d="M 142 70 L 194 62 C 199 62 199 72 194 73 L 142 80 Z" fill="#3a4552" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="190" cy="67.5" r="2.2" fill="#f9f4ed" />
          <path d="M 86 72 C 84 60 102 54 114 60 C 126 64 124 84 110 88 C 96 92 88 84 86 72 Z" fill="#fffdf9" stroke={INK} strokeWidth="1.5" />
          <circle cx="105" cy="73" r="9.5" fill="#ffb838" stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 'cook-colander':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f8f7" />
          <path d="M 56 64 C 46 64 46 78 58 78 M 184 64 C 194 64 194 78 182 78" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 94 58 Q 108 42 122 58 Q 136 44 148 58" fill="#f2c65f" stroke={INK} strokeWidth="1.5" />
          <path d="M 66 58 H 174 C 172 94 150 108 120 108 C 90 108 68 94 66 58 Z" fill="#78bfb3" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <rect x="102" y="108" width="36" height="6" rx="2" fill="#5da69a" stroke={INK} strokeWidth="1.5" />
          <circle cx="96" cy="76" r="2.2" fill={INK} />
          <circle cx="112" cy="76" r="2.2" fill={INK} />
          <circle cx="128" cy="76" r="2.2" fill={INK} />
          <circle cx="144" cy="76" r="2.2" fill={INK} />
          <circle cx="104" cy="88" r="2.2" fill={INK} />
          <circle cx="120" cy="88" r="2.2" fill={INK} />
          <circle cx="136" cy="88" r="2.2" fill={INK} />
          <line x1="106" y1="118" x2="106" y2="126" stroke="#5da0db" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="120" y1="120" x2="120" y2="129" stroke="#5da0db" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="134" y1="118" x2="134" y2="126" stroke="#5da0db" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'cook-measuring-spoon':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf5ee" />
          <g transform="translate(116, 76) rotate(-14)">
            <rect x="-4" y="-5" width="76" height="10" rx="5" fill="#d6e0ea" stroke={INK} strokeWidth="1.65" />
            <circle cx="64" cy="0" r="3" fill="#fbf5ee" stroke={INK} strokeWidth="1.3" />
            <path d="M -52 -6 C -52 -24 -12 -24 -12 -6 Z" fill="#f3d69b" stroke={INK} strokeWidth="1.55" />
            <path d="M -54 -6 H -10 C -10 16 -54 16 -54 -6 Z" fill="#e6b85c" stroke={INK} strokeWidth="1.7" />
          </g>
          <circle cx="176" cy="54" r="14" fill="none" stroke="#9aa8b8" strokeWidth="1.8" />
        </g>
      );

    case 'home-kitchen-counter':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f7f6" />
          <rect x="44" y="34" width="152" height="48" rx="4" fill="#ffffff" stroke={INK} strokeWidth="1.45" />
          <line x1="44" y1="50" x2="196" y2="50" stroke="#dce6e8" strokeWidth="1.3" />
          <line x1="44" y1="66" x2="196" y2="66" stroke="#dce6e8" strokeWidth="1.3" />
          <line x1="94" y1="34" x2="94" y2="82" stroke="#dce6e8" strokeWidth="1.3" />
          <line x1="146" y1="34" x2="146" y2="82" stroke="#dce6e8" strokeWidth="1.3" />
          <path d="M 148 82 V 58 A 10 10 0 0 1 168 58 V 64" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <rect x="38" y="82" width="164" height="10" rx="3" fill="#d9ad7c" stroke={INK} strokeWidth="1.7" />
          <rect x="44" y="92" width="152" height="28" rx="3" fill="#6f9c88" stroke={INK} strokeWidth="1.65" />
          <rect x="74" y="68" width="22" height="14" rx="3" fill="#ffd45c" stroke={INK} strokeWidth="1.5" />
          <polygon points="112,56 114,62 120,64 114,66 112,72 110,66 104,64 110,62" fill="#52a89e" />
        </g>
      );

    case 'home-dishwasher':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f7fa" />
          <rect x="68" y="24" width="104" height="84" rx="6" fill="#dce7f0" stroke={INK} strokeWidth="1.7" />
          <rect x="68" y="24" width="104" height="16" rx="5" fill="#5c7d99" stroke={INK} strokeWidth="1.6" />
          <circle cx="156" cy="32" r="3.5" fill="#ffd970" />
          <rect x="78" y="48" width="84" height="44" rx="4" fill="#b7cde0" stroke={INK} strokeWidth="1.4" />
          <circle cx="96" cy="70" r="13" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
          <circle cx="114" cy="70" r="13" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
          <circle cx="132" cy="70" r="13" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
          <polygon points="68,96 172,96 184,120 56,120" fill="#f7fafc" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
        </g>
      );

    case 'home-detergent':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f0f7fb" />
          <ellipse cx="116" cy="122" rx="40" ry="6" fill="#d8e8f2" />
          <rect x="98" y="26" width="22" height="14" rx="3" fill="#ffad4b" stroke={INK} strokeWidth="1.6" />
          <path d="M 84 48 Q 84 40 94 40 H 128 Q 146 40 148 58 V 114 A 6 6 0 0 1 142 120 H 88 A 6 6 0 0 1 82 114 Z" fill="#5b96cf" stroke={INK} strokeWidth="1.7" />
          <rect x="128" y="54" width="11" height="24" rx="5.5" fill="#f0f7fb" stroke={INK} strokeWidth="1.6" />
          <circle cx="108" cy="84" r="15" fill="#fffdf8" stroke={INK} strokeWidth="1.45" />
          <path d="M 108 75 C 108 75 115 83 115 87 A 7 7 0 1 1 101 87 C 101 83 108 75 108 75 Z" fill="#ffad4b" stroke={INK} strokeWidth="1.3" />
          <circle cx="166" cy="52" r="9" fill="#ffffff" stroke="#6aa9e0" strokeWidth="1.6" />
          <circle cx="180" cy="72" r="6" fill="#ffffff" stroke="#6aa9e0" strokeWidth="1.5" />
          <circle cx="164" cy="84" r="4.5" fill="#ffffff" stroke="#6aa9e0" strokeWidth="1.4" />
        </g>
      );

    case 'home-thermostat':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f7fa" />
          <circle cx="120" cy="72" r="42" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <circle cx="120" cy="72" r="33" fill="#2f3e4d" stroke={INK} strokeWidth="1.6" />
          <path d="M 96 84 A 26 26 0 0 1 120 46" fill="none" stroke="#63a4e6" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M 120 46 A 26 26 0 0 1 144 84" fill="none" stroke="#eb7a53" strokeWidth="4.2" strokeLinecap="round" />
          <text x="120" y="78" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fffdf8" fontFamily="system-ui, sans-serif">72°</text>
          <circle cx="136" cy="54" r="4" fill="#ffffff" stroke={INK} strokeWidth="1.3" />
        </g>
      );

    case 'home-recycling-bin':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#eff7f4" />
          <ellipse cx="120" cy="122" rx="42" ry="6" fill="#d4e6dd" />
          <circle cx="110" cy="42" r="9" fill="#7ec488" stroke={INK} strokeWidth="1.45" />
          <rect x="124" y="32" width="12" height="18" rx="3" fill="#a8d4f0" stroke={INK} strokeWidth="1.45" />
          <rect x="78" y="44" width="84" height="10" rx="4" fill="#3d7cc4" stroke={INK} strokeWidth="1.65" />
          <polygon points="84,54 156,54 148,118 92,118" fill="#4f8ed6" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <polygon points="120,70 134,94 106,94" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      );

    case 'home-key-door':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf5ee" />
          <rect x="64" y="22" width="66" height="100" rx="4" fill="#6f9c88" stroke={INK} strokeWidth="1.7" />
          <rect x="74" y="32" width="46" height="34" rx="2" fill="#82ae9a" stroke={INK} strokeWidth="1.35" />
          <rect x="74" y="76" width="46" height="34" rx="2" fill="#82ae9a" stroke={INK} strokeWidth="1.35" />
          <circle cx="118" cy="72" r="4.5" fill="#ffd45c" stroke={INK} strokeWidth="1.5" />
          <g transform="translate(164, 72) rotate(24)">
            <circle cx="-12" cy="-14" r="11" fill="#ffd45c" stroke={INK} strokeWidth="1.65" />
            <circle cx="-12" cy="-14" r="4" fill="#faf5ee" stroke={INK} strokeWidth="1.4" />
            <path d="M -4 -6 L 16 14 M 10 8 L 6 12 M 15 13 L 11 17" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <rect x="148" y="84" width="22" height="30" rx="9" fill="#3d4f60" stroke={INK} strokeWidth="1.6" />
          <circle cx="159" cy="99" r="4" fill="#68c4a4" />
        </g>
      );

    case 'home-wall-frame':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf6f0" />
          <polyline points="96,42 120,24 144,42" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="120" cy="24" r="3" fill="#d97b58" stroke={INK} strokeWidth="1.4" />
          <rect x="76" y="42" width="88" height="68" rx="4" fill="#d99b66" stroke={INK} strokeWidth="1.75" />
          <rect x="85" y="51" width="70" height="50" rx="2" fill="#fffdf9" stroke={INK} strokeWidth="1.4" />
          <circle cx="136" cy="65" r="7" fill="#ffd45c" stroke={INK} strokeWidth="1.3" />
          <polygon points="88,98 112,72 132,98" fill="#7bb08a" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="116,98 136,78 152,98" fill="#5b8e7d" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="64" y="48" width="7" height="18" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.35" />
          <rect x="169" y="48" width="7" height="18" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.35" />
        </g>
      );

    case 'home-washer':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f7fb" />
          <rect x="74" y="22" width="92" height="100" rx="8" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <line x1="74" y1="42" x2="166" y2="42" stroke={INK} strokeWidth="1.5" />
          <rect x="84" y="29" width="24" height="7" rx="2" fill="#dce8f2" stroke={INK} strokeWidth="1.3" />
          <circle cx="148" cy="32.5" r="4.5" fill="#6395d9" stroke={INK} strokeWidth="1.4" />
          <circle cx="120" cy="80" r="27" fill="#dce8f2" stroke={INK} strokeWidth="1.7" />
          <circle cx="120" cy="80" r="20" fill="#7db8e8" stroke={INK} strokeWidth="1.45" />
          <path d="M 102 80 Q 112 70 120 80 T 138 80 L 136 94 A 19 19 0 0 1 104 94 Z" fill="#e58069" stroke={INK} strokeWidth="1.3" />
        </g>
      );

    case 'home-power-strip':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f7fb" />
          <path d="M 176 76 C 198 76 202 48 182 40" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <rect x="52" y="56" width="126" height="40" rx="9" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <rect x="64" y="68" width="14" height="16" rx="3" fill="#eb6b56" stroke={INK} strokeWidth="1.45" />
          {[94, 120, 146].map((x) => (
            <g key={x} transform={`translate(${x}, 76)`}>
              <rect x="-9" y="-10" width="18" height="20" rx="4" fill="#eef3f8" stroke={INK} strokeWidth="1.35" />
              <line x1="-4" y1="-5" x2="-4" y2="1" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
              <line x1="4" y1="-5" x2="4" y2="1" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
              <circle cx="0" cy="5.5" r="1.6" fill={INK} />
            </g>
          ))}
          <polygon points="124,26 112,44 122,44 116,56 132,38 122,38" fill="#ffd45c" stroke={INK} strokeWidth="1.35" strokeLinejoin="round" />
        </g>
      );

    case 'pet-dog-leash':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f8f2" />
          <ellipse cx="132" cy="116" rx="44" ry="6" fill="#dbe9d6" />
          <ellipse cx="70" cy="40" rx="14" ry="9" fill="none" stroke="#d96452" strokeWidth="3.2" />
          <path d="M 82 44 C 92 68 106 72 118 68" fill="none" stroke="#d96452" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="114" y="74" width="42" height="22" rx="11" fill="#d99b62" stroke={INK} strokeWidth="1.65" />
          <circle cx="114" cy="64" r="13" fill="#d99b62" stroke={INK} strokeWidth="1.65" />
          <ellipse cx="104" cy="66" rx="5" ry="9" fill="#9c6438" stroke={INK} strokeWidth="1.5" />
          <circle cx="101" cy="63" r="3" fill={INK} />
          <circle cx="110" cy="61" r="1.8" fill={INK} />
          <line x1="110" y1="73" x2="124" y2="77" stroke="#d96452" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="122" y1="96" x2="122" y2="114" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="148" y1="96" x2="148" y2="114" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 156 78 Q 168 68 166 60" fill="none" stroke="#d99b62" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'pet-bone-treat':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf5ee" />
          <g transform="translate(120, 74) rotate(-14)">
            <circle cx="-34" cy="-9" r="11" fill="#e6b677" stroke={INK} strokeWidth="1.65" />
            <circle cx="-34" cy="9" r="11" fill="#e6b677" stroke={INK} strokeWidth="1.65" />
            <circle cx="34" cy="-9" r="11" fill="#e6b677" stroke={INK} strokeWidth="1.65" />
            <circle cx="34" cy="9" r="11" fill="#e6b677" stroke={INK} strokeWidth="1.65" />
            <rect x="-34" y="-9" width="68" height="18" fill="#e6b677" />
            <line x1="-26" y1="-9" x2="26" y2="-9" stroke={INK} strokeWidth="1.65" />
            <line x1="-26" y1="9" x2="26" y2="9" stroke={INK} strokeWidth="1.65" />
          </g>
          <path d="M 168 42 C 168 37 174 35 177 40 C 180 35 186 37 186 42 C 186 48 177 54 177 54 C 177 54 168 48 168 42 Z" fill="#e57a6b" stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 'pet-cat-litter':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f7fa" />
          <polygon points="62,84 158,84 150,114 70,114" fill="#6b9bc3" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <ellipse cx="110" cy="84" rx="48" ry="9" fill="#e5dccb" stroke={INK} strokeWidth="1.6" />
          <circle cx="96" cy="84" r="1.5" fill="#9c8d78" />
          <circle cx="114" cy="82" r="1.5" fill="#9c8d78" />
          <circle cx="128" cy="85" r="1.5" fill="#9c8d78" />
          <path d="M 92 58 L 96 42 L 105 52 H 115 L 124 42 L 128 58 A 18 14 0 0 1 92 58 Z" fill="#8b95a1" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="104" cy="58" r="1.6" fill={INK} />
          <circle cx="116" cy="58" r="1.6" fill={INK} />
          <g transform="translate(174, 76) rotate(16)">
            <rect x="-10" y="-14" width="20" height="18" rx="3" fill="#e08368" stroke={INK} strokeWidth="1.55" />
            <line x1="-4" y1="-10" x2="-4" y2="0" stroke={INK} strokeWidth="1.4" />
            <line x1="4" y1="-10" x2="4" y2="0" stroke={INK} strokeWidth="1.4" />
            <line x1="0" y1="4" x2="0" y2="26" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </g>
      );

    case 'pet-lint-roller':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f5f6fb" />
          <rect x="54" y="64" width="132" height="46" rx="8" fill="#5c728a" stroke={INK} strokeWidth="1.65" />
          <rect x="88" y="64" width="46" height="46" fill="#738ba6" />
          <path d="M 66 78 L 70 82 M 74 94 L 78 90 M 152 80 L 156 84 M 164 96 L 168 92" stroke="#f3d8b6" strokeWidth="1.8" strokeLinecap="round" />
          <g transform="translate(114, 56) rotate(-25)">
            <rect x="-24" y="-12" width="48" height="22" rx="8" fill="#fffdf9" stroke={INK} strokeWidth="1.7" />
            <path d="M 24 -1 H 34 V 22" fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="29" y="20" width="10" height="24" rx="4" fill="#e07a5f" stroke={INK} strokeWidth="1.6" />
          </g>
        </g>
      );

    case 'salon-scissors-comb':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf4f5" />
          <g transform="translate(136, 72) rotate(32)">
            <rect x="-42" y="-8" width="84" height="16" rx="3" fill="#6b93b8" stroke={INK} strokeWidth="1.6" />
            {[-34, -26, -18, -10, -2, 6, 14, 22, 30].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="8" stroke="#fbf4f5" strokeWidth="1.6" />
            ))}
          </g>
          <g transform="translate(106, 74) rotate(-24)">
            <line x1="-10" y1="6" x2="36" y2="-22" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="-10" y1="-6" x2="36" y2="22" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="-22" cy="12" r="10" fill="#fbf4f5" stroke={INK} strokeWidth="2.1" />
            <circle cx="-22" cy="-12" r="10" fill="#fbf4f5" stroke={INK} strokeWidth="2.1" />
            <circle cx="4" cy="0" r="2.5" fill="#d96b52" />
          </g>
        </g>
      );

    case 'salon-hair-mirror':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf4f6" />
          <rect x="114" y="96" width="12" height="26" rx="5" fill="#d98b73" stroke={INK} strokeWidth="1.65" />
          <ellipse cx="120" cy="62" rx="36" ry="38" fill="#d98b73" stroke={INK} strokeWidth="1.75" />
          <ellipse cx="120" cy="62" rx="29" ry="31" fill="#eaf3fb" stroke={INK} strokeWidth="1.45" />
          <path d="M 102 78 C 100 56 106 40 120 40 C 134 40 140 56 138 78 C 132 72 128 66 120 66 C 112 66 108 72 102 78 Z" fill="#5c3d2e" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="120" cy="60" r="10" fill="#f2cbb0" stroke={INK} strokeWidth="1.4" />
          <line x1="98" y1="46" x2="108" y2="36" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'salon-clippers':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f6fb" />
          <g transform="translate(120, 76) rotate(-22)">
            <rect x="-16" y="-34" width="32" height="12" rx="2" fill="#cfd9e3" stroke={INK} strokeWidth="1.6" />
            {[-12, -6, 0, 6, 12].map((x) => (
              <line key={x} x1={x} y1="-34" x2={x} y2="-28" stroke={INK} strokeWidth="1.5" />
            ))}
            <path d="M -18 -22 H 18 L 14 34 A 14 12 0 0 1 -14 34 Z" fill="#465b70" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
            <rect x="-5" y="-6" width="10" height="18" rx="4" fill="#e58069" stroke={INK} strokeWidth="1.4" />
          </g>
          <path d="M 86 42 Q 80 48 84 56 M 154 34 Q 162 40 158 48" fill="none" stroke="#6395d9" strokeWidth="1.9" strokeLinecap="round" />
        </g>
      );

    case 'salon-thinning-shears':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf4f6" />
          <g transform="translate(116, 76) rotate(-18)">
            <line x1="-14" y1="8" x2="46" y2="-18" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="-14" y1="-8" x2="46" y2="18" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            {[10, 17, 24, 31, 38].map((x) => (
              <line key={x} x1={x} y1={-8 + x * 0.42} x2={x + 2} y2={-14 + x * 0.42} stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
            ))}
            <circle cx="-26" cy="14" r="10" fill="#faf4f6" stroke={INK} strokeWidth="2.1" />
            <circle cx="-26" cy="-14" r="10" fill="#faf4f6" stroke={INK} strokeWidth="2.1" />
            <circle cx="4" cy="0" r="2.6" fill="#52a89e" />
          </g>
        </g>
      );

    case 'salon-split-ends':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf5f2" />
          <circle cx="120" cy="72" r="40" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <path d="M 104 34 V 78 M 104 78 L 94 98 M 104 78 L 112 98" fill="none" stroke="#6b3e2b" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 136 34 V 74 M 136 74 L 128 96 M 136 74 L 146 94" fill="none" stroke="#6b3e2b" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="86" y1="68" x2="154" y2="68" stroke="#d96452" strokeWidth="1.8" strokeDasharray="4 4" strokeLinecap="round" />
        </g>
      );

    case 'repair-plumbing-pipe':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f6fa" />
          <path d="M 88 26 V 76 A 20 20 0 0 0 128 76 V 58 A 18 18 0 0 1 164 58 H 186" fill="none" stroke="#8ea4ba" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 88 26 V 76 A 20 20 0 0 0 128 76 V 58 A 18 18 0 0 1 164 58 H 186" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="88" cy="52" r="14" fill="#e06453" stroke={INK} strokeWidth="1.7" />
          <line x1="78" y1="52" x2="98" y2="52" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <line x1="88" y1="42" x2="88" y2="62" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <path d="M 108 106 C 108 106 115 115 115 120 A 7 7 0 1 1 101 120 C 101 115 108 106 108 106 Z" fill="#5da0db" stroke={INK} strokeWidth="1.45" />
        </g>
      );

    case 'repair-toilet':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f7fb" />
          <rect x="78" y="28" width="40" height="44" rx="5" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <rect x="75" y="24" width="46" height="8" rx="3" fill="#eef5fa" stroke={INK} strokeWidth="1.6" />
          <line x1="84" y1="38" x2="94" y2="38" stroke="#e06d53" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 84 72 H 154 C 154 96 138 104 122 104 V 118 H 92 V 72 Z" fill="#ffffff" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <ellipse cx="122" cy="72" rx="32" ry="6" fill="#dcebf7" stroke={INK} strokeWidth="1.5" />
          <path d="M 156 44 A 14 14 0 1 1 144 58" fill="none" stroke="#4f8ed6" strokeWidth="2.2" strokeLinecap="round" />
          <polyline points="141,52 144,59 151,57" fill="none" stroke="#4f8ed6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'repair-breaker-box':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f5f8" />
          <rect x="74" y="24" width="92" height="96" rx="6" fill="#b8c4d0" stroke={INK} strokeWidth="1.75" />
          <rect x="84" y="34" width="72" height="76" rx="3" fill="#465666" stroke={INK} strokeWidth="1.5" />
          {[44, 60, 76, 92].map((y, idx) => (
            <g key={y}>
              <rect x="92" y={y} width="22" height="9" rx="2" fill={idx === 1 ? '#eb6b56' : '#dce5ee'} stroke={INK} strokeWidth="1.2" />
              <rect x="126" y={y} width="22" height="9" rx="2" fill="#dce5ee" stroke={INK} strokeWidth="1.2" />
            </g>
          ))}
          <polygon points="154,50 146,64 153,64 149,74 161,60 154,60" fill="#ffd45c" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        </g>
      );


    case 'wellness-cold-plunge':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#edf6fb" />
          <ellipse cx="120" cy="122" rx="52" ry="6.5" fill="#d4e7f4" />
          <MiniBust x={120} y={62} skin="#ecc29d" hair="#372b26" shirt="#7ec4cf" mood="calm" />
          <ellipse cx="120" cy="74" rx="48" ry="11" fill="#8fd0e8" stroke={INK} strokeWidth="1.65" />
          <rect x="92" y="68" width="12" height="10" rx="2.5" fill="#ffffff" stroke={INK} strokeWidth="1.3" transform="rotate(-10 98 73)" />
          <rect x="136" y="70" width="12" height="10" rx="2.5" fill="#ffffff" stroke={INK} strokeWidth="1.3" transform="rotate(12 142 75)" />
          <polygon points="72,74 168,74 162,118 78,118" fill="#c9935b" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <line x1="75" y1="90" x2="165" y2="90" stroke={INK} strokeWidth="2.2" />
          <line x1="77" y1="106" x2="163" y2="106" stroke={INK} strokeWidth="2.2" />
          <line x1="100" y1="74" x2="102" y2="118" stroke={INK} strokeWidth="1.3" />
          <line x1="140" y1="74" x2="138" y2="118" stroke={INK} strokeWidth="1.3" />
        </g>
      );

    case 'eco-aqi-cloud':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f5f4f0" />
          <path d="M 66 66 C 56 66 54 52 64 48 C 68 34 90 32 100 42 C 112 34 134 40 134 54 C 144 56 142 70 130 70 H 66 Z" fill="#d8cfc2" stroke={INK} strokeWidth="1.65" />
          <path d="M 142 48 H 184 A 6 6 0 1 0 178 36" fill="none" stroke="#8c9aa8" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 146 62 H 192 A 6 6 0 1 1 186 74" fill="none" stroke="#8c9aa8" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="64" y="92" width="112" height="14" rx="7" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          <rect x="66" y="94" width="35" height="10" rx="5" fill="#6fb37f" />
          <rect x="103" y="94" width="34" height="10" fill="#ffd166" />
          <rect x="139" y="94" width="35" height="10" rx="5" fill="#e57a54" />
          <polygon points="154,84 149,91 159,91" fill={INK} />
        </g>
      );

    case 'time-sun-clock':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fdf6eb" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="120"
              y1="20"
              x2="120"
              y2="28"
              stroke="#f29f38"
              strokeWidth="2.3"
              strokeLinecap="round"
              transform={`rotate(${deg}, 120, 72)`}
            />
          ))}
          <circle cx="120" cy="72" r="36" fill="#fffdf8" stroke={INK} strokeWidth="1.75" />
          <path d="M 120 36 A 36 36 0 0 0 120 108 Z" fill="#ffd15c" stroke={INK} strokeWidth="1.5" />
          <line x1="120" y1="72" x2="120" y2="46" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="120" y1="72" x2="138" y2="72" stroke="#d96b52" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="120" cy="72" r="3" fill={INK} />
        </g>
      );

    case 'time-night-scroll':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#eaeef7" />
          <rect x="52" y="20" width="136" height="104" rx="12" fill="#324158" stroke={INK} strokeWidth="1.6" />
          <path d="M 80 40 A 12 12 0 1 0 92 56 A 10 10 0 1 1 80 40 Z" fill="#ffd970" />
          <circle cx="158" cy="38" r="2" fill="#ffd970" />
          <circle cx="70" cy="74" r="1.8" fill="#ffffff" />
          <rect x="102" y="34" width="44" height="76" rx="7" fill="#edf4fc" stroke={INK} strokeWidth="1.65" />
          <rect x="108" y="44" width="32" height="16" rx="3" fill="#7aa6e0" />
          <rect x="108" y="65" width="32" height="16" rx="3" fill="#e58875" />
          <rect x="108" y="86" width="32" height="14" rx="3" fill="#89bfa4" />
        </g>
      );

    case 'time-clock-window':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f8f7" />
          <circle cx="120" cy="72" r="40" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <path d="M 120 72 L 120 36 A 36 36 0 0 1 156 72 Z" fill="#78c4b4" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="120" y1="38" x2="120" y2="43" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="154" y1="72" x2="149" y2="72" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="120" y1="106" x2="120" y2="101" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="86" y1="72" x2="91" y2="72" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="120" cy="72" r="3" fill={INK} />
          <circle cx="164" cy="40" r="11" fill="#ffd970" stroke={INK} strokeWidth="1.45" />
          <path d="M 159 40 L 163 44 L 169 36" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'time-clock-deadline':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fcf3f1" />
          <path d="M 84 36 A 12 12 0 0 1 102 26 Z" fill="#ffd15c" stroke={INK} strokeWidth="1.6" />
          <path d="M 156 36 A 12 12 0 0 0 138 26 Z" fill="#ffd15c" stroke={INK} strokeWidth="1.6" />
          <line x1="94" y1="110" x2="86" y2="120" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="146" y1="110" x2="154" y2="120" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="120" cy="74" r="38" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <path d="M 120 74 L 86 74 A 34 34 0 0 1 120 40 Z" fill="#eb755e" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="120" cy="74" r="3" fill={INK} />
          <path d="M 70 28 Q 64 34 68 42 M 170 28 Q 176 34 172 42" fill="none" stroke="#d95b48" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'shop-aisle-sign':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f7fc" />
          <line x1="84" y1="14" x2="84" y2="34" stroke={INK} strokeWidth="1.8" />
          <line x1="156" y1="14" x2="156" y2="34" stroke={INK} strokeWidth="1.8" />
          <rect x="62" y="34" width="116" height="32" rx="6" fill="#4d7ec4" stroke={INK} strokeWidth="1.7" />
          <circle cx="84" cy="50" r="10" fill="#ffd970" stroke={INK} strokeWidth="1.4" />
          <text x="84" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill={INK} fontFamily="system-ui, sans-serif">4</text>
          <line x1="106" y1="45" x2="146" y2="45" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="106" y1="55" x2="136" y2="55" stroke="#dce8f8" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 156 50 H 166 M 162 46 L 167 50 L 162 54" fill="none" stroke="#ffd970" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="54" y1="92" x2="186" y2="92" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <rect x="68" y="76" width="18" height="16" rx="2" fill="#e58069" stroke={INK} strokeWidth="1.4" />
          <rect x="92" y="74" width="18" height="18" rx="2" fill="#7ab586" stroke={INK} strokeWidth="1.4" />
          <rect x="132" y="76" width="22" height="16" rx="2" fill="#f2bf5e" stroke={INK} strokeWidth="1.4" />
          <line x1="54" y1="118" x2="186" y2="118" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'shop-produce-scale':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f9f2" />
          <line x1="120" y1="14" x2="120" y2="26" stroke={INK} strokeWidth="2.2" />
          <circle cx="120" cy="48" r="22" fill="#fffdf8" stroke={INK} strokeWidth="1.75" />
          <line x1="120" y1="48" x2="133" y2="40" stroke="#d95b48" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="120" cy="48" r="2.5" fill={INK} />
          <line x1="108" y1="68" x2="88" y2="98" stroke={INK} strokeWidth="1.6" />
          <line x1="132" y1="68" x2="152" y2="98" stroke={INK} strokeWidth="1.6" />
          <circle cx="108" cy="92" r="11" fill="#e05d4d" stroke={INK} strokeWidth="1.5" />
          <circle cx="130" cy="91" r="12" fill="#f2a644" stroke={INK} strokeWidth="1.5" />
          <path d="M 80 98 H 160 C 154 114 86 114 80 98 Z" fill="#cfd9e3" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
        </g>
      );

    case 'shop-self-checkout':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f6fb" />
          <rect x="64" y="28" width="66" height="52" rx="6" fill="#3f5368" stroke={INK} strokeWidth="1.7" />
          <rect x="71" y="35" width="52" height="38" rx="3" fill="#e8f2fc" />
          <rect x="77" y="42" width="28" height="6" rx="2" fill="#5c8ed6" />
          <rect x="77" y="52" width="22" height="5" rx="2" fill="#8ea4ba" />
          <rect x="77" y="61" width="40" height="7" rx="2" fill="#63b089" />
          <rect x="88" y="80" width="18" height="22" fill="#8ea4ba" stroke={INK} strokeWidth="1.6" />
          <rect x="52" y="102" width="136" height="14" rx="3" fill="#cfd9e3" stroke={INK} strokeWidth="1.7" />
          <rect x="142" y="68" width="32" height="34" rx="3" fill="#f2b857" stroke={INK} strokeWidth="1.65" />
          <line x1="148" y1="84" x2="148" y2="96" stroke={INK} strokeWidth="1.6" />
          <line x1="153" y1="84" x2="153" y2="96" stroke={INK} strokeWidth="2.2" />
          <line x1="158" y1="84" x2="158" y2="96" stroke={INK} strokeWidth="1.5" />
          <line x1="134" y1="90" x2="182" y2="90" stroke="#e5534b" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'shop-fitting-room':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf4f2" />
          <rect x="72" y="26" width="96" height="94" rx="4" fill="#eaf2f8" stroke={INK} strokeWidth="1.65" />
          <line x1="62" y1="26" x2="178" y2="26" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 72 26 H 124 L 112 120 H 72 Z" fill="#d9755d" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <line x1="88" y1="26" x2="84" y2="120" stroke={INK} strokeWidth="1.35" />
          <line x1="104" y1="26" x2="98" y2="120" stroke={INK} strokeWidth="1.35" />
          <path d="M 146 46 A 5 5 0 0 1 154 50 L 150 54 L 136 64 H 164 L 150 54" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'shop-size-tag':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf5ee" />
          <path d="M 88 46 C 72 30 92 18 104 36" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <g transform="translate(124, 76) rotate(24)">
            <polygon points="-32,-38 14,-38 32,-18 32,38 -32,38" fill="#ffd978" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
            <circle cx="-12" cy="-22" r="5" fill="#faf5ee" stroke={INK} strokeWidth="1.5" />
            <rect x="-18" y="-6" width="36" height="28" rx="5" fill="#fffdf8" stroke={INK} strokeWidth="1.45" />
            <text x="0" y="14" textAnchor="middle" fontSize="16" fontWeight="800" fill={INK} fontFamily="system-ui, sans-serif">M</text>
          </g>
        </g>
      );

    case 'shop-swap-arrows':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f7fb" />
          <rect x="56" y="54" width="38" height="38" rx="7" fill="#e58069" stroke={INK} strokeWidth="1.7" />
          <rect x="146" y="54" width="38" height="38" rx="7" fill="#63a89a" stroke={INK} strokeWidth="1.7" />
          <path d="M 96 44 Q 120 22 144 44" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
          <polyline points="136,44 145,45 143,36" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 144 100 Q 120 122 96 100" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
          <polyline points="104,100 95,99 97,108" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'shop-receipt':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f6f7fa" />
          <polygon
            points="84,24 156,24 156,118 147,112 138,118 129,112 120,118 111,112 102,118 93,112 84,118"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="120" cy="42" r="10" fill="#e6f2ec" stroke={INK} strokeWidth="1.4" />
          <text x="120" y="46" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2f7a58" fontFamily="system-ui, sans-serif">$</text>
          <line x1="96" y1="62" x2="130" y2="62" stroke="#8ea4ba" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="138" y1="62" x2="144" y2="62" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="96" y1="74" x2="124" y2="74" stroke="#8ea4ba" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="138" y1="74" x2="144" y2="74" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="94" y="86" width="52" height="12" rx="3" fill="#ffd970" stroke={INK} strokeWidth="1.35" />
        </g>
      );

    case 'shop-clothes-rack':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf4f6" />
          <line x1="56" y1="34" x2="184" y2="34" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="66" y1="34" x2="66" y2="120" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="174" y1="34" x2="174" y2="120" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 120 34 V 42 L 106 50 M 120 42 L 134 50" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
          <polygon points="98,50 142,50 154,66 144,74 138,66 138,112 102,112 102,66 96,74 86,66" fill="#5b84b8" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <polygon points="120,66 123,74 131,74 125,79 127,87 120,82 113,87 115,79 109,74 117,74" fill="#ffd970" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
        </g>
      );

    case 'gym-dumbbells':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f6fa" />
          <ellipse cx="120" cy="116" rx="58" ry="7" fill="#dce5ef" />
          <g transform="translate(114, 62) rotate(-14)">
            <rect x="-24" y="-4" width="48" height="8" rx="3" fill="#cfd9e3" stroke={INK} strokeWidth="1.6" />
            <rect x="-40" y="-16" width="16" height="32" rx="4" fill="#46586b" stroke={INK} strokeWidth="1.7" />
            <rect x="24" y="-16" width="16" height="32" rx="4" fill="#46586b" stroke={INK} strokeWidth="1.7" />
          </g>
          <g transform="translate(128, 88) rotate(8)">
            <rect x="-24" y="-4" width="48" height="8" rx="3" fill="#cfd9e3" stroke={INK} strokeWidth="1.6" />
            <rect x="-40" y="-16" width="16" height="32" rx="4" fill="#5b7a99" stroke={INK} strokeWidth="1.7" />
            <rect x="24" y="-16" width="16" height="32" rx="4" fill="#5b7a99" stroke={INK} strokeWidth="1.7" />
          </g>
        </g>
      );

    case 'gym-bench':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f6fa" />
          <line x1="78" y1="86" x2="70" y2="118" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="162" y1="86" x2="170" y2="118" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="60" y1="118" x2="84" y2="118" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="156" y1="118" x2="180" y2="118" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="96" y1="68" x2="120" y2="86" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <g transform="translate(82, 56) rotate(-28)">
            <rect x="-32" y="-8" width="64" height="16" rx="6" fill="#d96b52" stroke={INK} strokeWidth="1.7" />
          </g>
          <rect x="108" y="74" width="68" height="15" rx="6" fill="#d96b52" stroke={INK} strokeWidth="1.7" />
          <path d="M 148 74 H 166 V 98 H 148 Z" fill="#7ec4b6" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      );

    case 'gym-locker':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f6fb" />
          <rect x="74" y="20" width="92" height="104" rx="5" fill="#7c98b6" stroke={INK} strokeWidth="1.75" />
          <line x1="120" y1="20" x2="120" y2="124" stroke={INK} strokeWidth="1.6" />
          {[32, 38, 44].map((y) => (
            <g key={y}>
              <line x1="84" y1={y} x2="110" y2={y} stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
              <line x1="130" y1={y} x2="156" y2={y} stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
            </g>
          ))}
          <path d="M 136 74 V 66 A 8 8 0 0 1 152 66 V 74" fill="none" stroke={INK} strokeWidth="2.4" />
          <circle cx="144" cy="82" r="11" fill="#ffd45c" stroke={INK} strokeWidth="1.65" />
          <circle cx="144" cy="82" r="4.5" fill={INK} />
        </g>
      );

    case 'sport-basketball':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fcf5ee" />
          <rect x="72" y="22" width="96" height="54" rx="5" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <rect x="102" y="42" width="36" height="24" fill="none" stroke="#e06453" strokeWidth="1.8" />
          <line x1="94" y1="68" x2="146" y2="68" stroke="#e06453" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="98,68 142,68 134,96 106,96" fill="none" stroke="#9aa8b8" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="108" y1="68" x2="126" y2="96" stroke="#9aa8b8" strokeWidth="1.4" />
          <line x1="132" y1="68" x2="114" y2="96" stroke="#9aa8b8" strokeWidth="1.4" />
          <circle cx="120" cy="108" r="16" fill="#eb7d3c" stroke={INK} strokeWidth="1.7" />
          <path d="M 104 108 H 136 M 120 92 V 124" stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 'sport-scoreboard':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f6fb" />
          <rect x="54" y="34" width="132" height="76" rx="8" fill="#354659" stroke={INK} strokeWidth="1.75" />
          <rect x="66" y="46" width="46" height="52" rx="5" fill="#fffdf8" stroke={INK} strokeWidth="1.5" />
          <rect x="128" y="46" width="46" height="52" rx="5" fill="#fffdf8" stroke={INK} strokeWidth="1.5" />
          <line x1="66" y1="72" x2="112" y2="72" stroke="#dce5ee" strokeWidth="1.4" />
          <line x1="128" y1="72" x2="174" y2="72" stroke="#dce5ee" strokeWidth="1.4" />
          <text x="89" y="80" textAnchor="middle" fontSize="22" fontWeight="800" fill="#d95b48" fontFamily="system-ui, sans-serif">24</text>
          <text x="151" y="80" textAnchor="middle" fontSize="22" fontWeight="800" fill="#4d7ec4" fontFamily="system-ui, sans-serif">24</text>
          <circle cx="120" cy="65" r="2.5" fill="#ffd970" />
          <circle cx="120" cy="79" r="2.5" fill="#ffd970" />
        </g>
      );

    case 'game-playing-cards':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf4f2" />
          <g transform="translate(104, 74) rotate(-14)">
            <rect x="-26" y="-38" width="52" height="76" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
            <polygon points="0,-14 10,0 0,14 -10,0" fill="#4d7ec4" stroke={INK} strokeWidth="1.3" />
          </g>
          <g transform="translate(136, 76) rotate(12)">
            <rect x="-26" y="-38" width="52" height="76" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
            <path d="M 0 -6 C 0 -13 10 -13 10 -6 C 10 2 0 10 0 10 C 0 10 -10 2 -10 -6 C -10 -13 0 -13 0 -6 Z" fill="#e05d4d" stroke={INK} strokeWidth="1.3" />
          </g>
        </g>
      );

    case 'event-stage-mic':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f5f3fa" />
          <polygon points="48,18 112,126 144,126" fill="#ffd970" fillOpacity="0.35" />
          <polygon points="192,18 96,126 128,126" fill="#b9a4e8" fillOpacity="0.3" />
          <line x1="120" y1="74" x2="120" y2="122" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="98" y1="122" x2="142" y2="122" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <g transform="translate(120, 56) rotate(18)">
            <rect x="-7" y="0" width="14" height="24" rx="4" fill="#465666" stroke={INK} strokeWidth="1.65" />
            <circle cx="0" cy="-10" r="13" fill="#cfd9e3" stroke={INK} strokeWidth="1.7" />
            <line x1="-12" y1="-10" x2="12" y2="-10" stroke={INK} strokeWidth="1.4" />
          </g>
        </g>
      );

    case 'seat-row-map':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f6fb" />
          {[68, 112, 156].map((x, idx) => {
            const isSelected = idx === 2;
            return (
              <g key={x} transform={`translate(${x}, 78)`}>
                <rect x="-16" y="-26" width="32" height="36" rx="7" fill={isSelected ? '#ffd45c' : '#8aa6c4'} stroke={INK} strokeWidth="1.65" />
                <rect x="-18" y="6" width="36" height="12" rx="4" fill={isSelected ? '#f2b840' : '#6c8cad'} stroke={INK} strokeWidth="1.65" />
                <line x1="-12" y1="18" x2="-12" y2="28" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
                <line x1="12" y1="18" x2="12" y2="28" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
              </g>
            );
          })}
          <polygon points="156,38 150,28 162,28" fill="#d95b48" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        </g>
      );

    case 'money-tap-card':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f8f4" />
          <g transform="translate(102, 74) rotate(-10)">
            <rect x="-46" y="-28" width="92" height="56" rx="8" fill="#4d82b8" stroke={INK} strokeWidth="1.7" />
            <rect x="-34" y="-8" width="18" height="14" rx="3" fill="#ffd970" stroke={INK} strokeWidth="1.35" />
            <line x1="-34" y1="16" x2="22" y2="16" stroke="#dce8f8" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <path d="M 158 64 A 12 12 0 0 1 158 84" fill="none" stroke="#3c9c73" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 166 58 A 20 20 0 0 1 166 90" fill="none" stroke="#3c9c73" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 174 52 A 28 28 0 0 1 174 96" fill="none" stroke="#3c9c73" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 'money-phone-transfer':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f8f5" />
          <rect x="54" y="38" width="42" height="72" rx="7" fill="#3d5166" stroke={INK} strokeWidth="1.65" />
          <rect x="59" y="45" width="32" height="56" rx="3" fill="#eaf3fc" />
          <rect x="144" y="38" width="42" height="72" rx="7" fill="#3d5166" stroke={INK} strokeWidth="1.65" />
          <rect x="149" y="45" width="32" height="56" rx="3" fill="#eaf3fc" />
          <path d="M 88 54 Q 120 24 152 54" fill="none" stroke="#3c9c73" strokeWidth="2.5" strokeLinecap="round" />
          <polyline points="144,54 153,55 151,46" fill="none" stroke="#3c9c73" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="120" cy="68" r="14" fill="#63be8c" stroke={INK} strokeWidth="1.6" />
          <text x="120" y="73" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff" fontFamily="system-ui, sans-serif">$</text>
        </g>
      );

    case 'money-tip-jar':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f5f8f1" />
          <ellipse cx="120" cy="120" rx="38" ry="6" fill="#dce6d3" />
          <polygon points="106,24 128,18 134,48 112,52" fill="#73b886" stroke={INK} strokeWidth="1.55" strokeLinejoin="round" />
          <rect x="94" y="42" width="52" height="10" rx="3" fill="#cfd9e3" stroke={INK} strokeWidth="1.65" />
          <rect x="88" y="52" width="64" height="64" rx="10" fill="#eaf4fa" fillOpacity="0.88" stroke={INK} strokeWidth="1.75" />
          <circle cx="106" cy="102" r="9" fill="#ffd45c" stroke={INK} strokeWidth="1.45" />
          <circle cx="122" cy="104" r="9" fill="#ffd45c" stroke={INK} strokeWidth="1.45" />
          <circle cx="134" cy="98" r="9" fill="#f2b840" stroke={INK} strokeWidth="1.45" />
          <circle cx="116" cy="90" r="9" fill="#ffd45c" stroke={INK} strokeWidth="1.45" />
          <text x="116" y="94" textAnchor="middle" fontSize="11" fontWeight="800" fill={INK} fontFamily="system-ui, sans-serif">$</text>
        </g>
      );

    case 'money-bank-check':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f6fa" />
          <rect x="46" y="42" width="148" height="64" rx="6" fill="#fffdf9" stroke={INK} strokeWidth="1.7" />
          <rect x="46" y="42" width="148" height="14" rx="5" fill="#6b96c4" stroke={INK} strokeWidth="1.5" />
          <line x1="58" y1="70" x2="132" y2="70" stroke="#9aa8b8" strokeWidth="2" strokeLinecap="round" />
          <rect x="142" y="62" width="40" height="14" rx="3" fill="#e8f3ec" stroke={INK} strokeWidth="1.4" />
          <text x="150" y="73" fontSize="11" fontWeight="800" fill="#2f7a58" fontFamily="system-ui, sans-serif">$</text>
          <path d="M 136 92 Q 144 82 150 92 T 164 90 T 178 92" fill="none" stroke="#3c5a82" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="58" y1="96" x2="108" y2="96" stroke={INK} strokeWidth="1.8" strokeDasharray="3 4" strokeLinecap="round" />
        </g>
      );

    case 'money-credit-gauge':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f8f5" />
          <path d="M 68 98 A 52 52 0 0 1 172 98" fill="none" stroke="#dce6ee" strokeWidth="16" strokeLinecap="round" />
          <path d="M 68 98 A 52 52 0 0 1 96 52" fill="none" stroke="#eb755e" strokeWidth="14" strokeLinecap="round" />
          <path d="M 96 52 A 52 52 0 0 1 144 52" fill="none" stroke="#ffd15c" strokeWidth="14" />
          <path d="M 144 52 A 52 52 0 0 1 172 98" fill="none" stroke="#5db882" strokeWidth="14" strokeLinecap="round" />
          <line x1="120" y1="98" x2="152" y2="64" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="120" cy="98" r="6" fill={INK} />
        </g>
      );

    case 'money-duplicate-alert':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fcf3f2" />
          <rect x="62" y="34" width="66" height="72" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.65" />
          <line x1="74" y1="54" x2="112" y2="54" stroke="#8ea4ba" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="96" y="46" width="66" height="72" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <line x1="108" y1="66" x2="148" y2="66" stroke="#8ea4ba" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="108" y="80" width="42" height="12" rx="3" fill="#ffd970" stroke={INK} strokeWidth="1.3" />
          <circle cx="166" cy="46" r="14" fill="#e56353" stroke={INK} strokeWidth="1.6" />
          <text x="166" y="51" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff" fontFamily="system-ui, sans-serif">x2</text>
        </g>
      );

    case 'lease-signed-doc':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf6ef" />
          <rect x="74" y="24" width="84" height="96" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <line x1="88" y1="42" x2="140" y2="42" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="88" y1="54" x2="144" y2="54" stroke="#9aa8b8" strokeWidth="2" strokeLinecap="round" />
          <line x1="88" y1="66" x2="136" y2="66" stroke="#9aa8b8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="98" cy="96" r="9" fill="#ffd45c" stroke={INK} strokeWidth="1.4" />
          <path d="M 116 98 Q 124 88 130 98 T 144 96" fill="none" stroke="#3c68a8" strokeWidth="1.9" strokeLinecap="round" />
          <g transform="translate(158, 76) rotate(-32)">
            <rect x="-4" y="-24" width="8" height="38" rx="3" fill="#465c73" stroke={INK} strokeWidth="1.55" />
            <polygon points="-4,14 4,14 0,24" fill="#ffd45c" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          </g>
        </g>
      );


    case 'city-walkable-street':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f8f4" />
          <rect x="0" y="106" width="240" height="38" rx="4" fill="#dfe5ec" />
          <rect x="64" y="114" width="22" height="6" rx="1.5" fill="#ffffff" />
          <rect x="108" y="114" width="22" height="6" rx="1.5" fill="#ffffff" />
          <rect x="152" y="114" width="22" height="6" rx="1.5" fill="#ffffff" />
          <rect x="52" y="42" width="64" height="64" rx="3" fill="#e59a73" stroke={INK} strokeWidth="1.65" />
          <path d="M 48 72 H 120 L 114 82 H 54 Z" fill="#4f82b8" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="74" y="82" width="20" height="24" fill="#fffdf8" stroke={INK} strokeWidth="1.45" />
          <line x1="166" y1="84" x2="166" y2="106" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="166" cy="66" r="20" fill="#73b582" stroke={INK} strokeWidth="1.65" />
          <circle cx="154" cy="72" r="13" fill="#85c293" stroke={INK} strokeWidth="1.5" />
        </g>
      );

    case 'transit-intersection':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f6fb" />
          <line x1="120" y1="24" x2="120" y2="126" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <rect x="62" y="34" width="84" height="20" rx="4" fill="#3c9168" stroke={INK} strokeWidth="1.65" />
          <line x1="74" y1="44" x2="132" y2="44" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="96" y="58" width="84" height="20" rx="4" fill="#2f7a56" stroke={INK} strokeWidth="1.65" />
          <line x1="110" y1="68" x2="166" y2="68" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="120" cy="24" r="4" fill="#cfd9e3" stroke={INK} strokeWidth="1.5" />
        </g>
      );

    case 'transit-turnstile':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f6fa" />
          <rect x="62" y="42" width="38" height="76" rx="5" fill="#cfd9e3" stroke={INK} strokeWidth="1.7" />
          <rect x="68" y="48" width="26" height="16" rx="3" fill="#354659" stroke={INK} strokeWidth="1.4" />
          <path d="M 76 56 L 81 60 L 87 52" fill="none" stroke="#5ed496" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="100" cy="74" r="6" fill="#5c728a" stroke={INK} strokeWidth="1.5" />
          <line x1="106" y1="74" x2="152" y2="74" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <line x1="105" y1="77" x2="144" y2="98" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <rect x="154" y="42" width="28" height="76" rx="5" fill="#cfd9e3" stroke={INK} strokeWidth="1.7" />
        </g>
      );

    case 'car-gas-pump':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf4f1" />
          <rect x="78" y="28" width="64" height="90" rx="7" fill="#e06453" stroke={INK} strokeWidth="1.75" />
          <rect x="88" y="38" width="44" height="24" rx="4" fill="#eaf3fb" stroke={INK} strokeWidth="1.45" />
          <rect x="94" y="70" width="32" height="18" rx="3" fill="#ffd970" stroke={INK} strokeWidth="1.35" />
          <text x="110" y="83" textAnchor="middle" fontSize="11" fontWeight="800" fill={INK} fontFamily="system-ui, sans-serif">87</text>
          <path d="M 142 58 C 166 58 166 106 150 106 C 142 106 142 84 156 76 L 168 68" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="68" y1="118" x2="152" y2="118" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 'car-ev-plug':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#eff8f3" />
          <rect x="74" y="28" width="62" height="90" rx="8" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <rect x="84" y="38" width="42" height="32" rx="5" fill="#52b382" stroke={INK} strokeWidth="1.45" />
          <polygon points="107,43 98,55 105,55 101,66 112,53 105,53" fill="#ffffff" />
          <path d="M 136 74 C 162 74 156 108 172 92 L 178 82" fill="none" stroke="#3c9168" strokeWidth="3" strokeLinecap="round" />
          <rect x="170" y="68" width="14" height="18" rx="4" fill="#46586b" stroke={INK} strokeWidth="1.6" transform="rotate(20 177 77)" />
          <line x1="64" y1="118" x2="146" y2="118" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 'car-jumper-cables':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f6fa" />
          <rect x="78" y="42" width="14" height="10" rx="2" fill="#e05d4d" stroke={INK} strokeWidth="1.5" />
          <rect x="148" y="42" width="14" height="10" rx="2" fill="#465666" stroke={INK} strokeWidth="1.5" />
          <rect x="66" y="52" width="108" height="64" rx="6" fill="#4f6378" stroke={INK} strokeWidth="1.75" />
          <rect x="66" y="52" width="108" height="14" rx="4" fill="#637b94" stroke={INK} strokeWidth="1.5" />
          <line x1="85" y1="76" x2="85" y2="88" stroke="#ff8575" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="79" y1="82" x2="91" y2="82" stroke="#ff8575" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="149" y1="82" x2="161" y2="82" stroke="#dce5ee" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 48 26 Q 74 28 84 42" fill="none" stroke="#e05d4d" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 192 26 Q 166 28 156 42" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="122,72 114,84 121,84 117,96 128,82 121,82" fill="#ffd45c" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        </g>
      );

    case 'car-fender-bender':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf4f1" />
          <line x1="36" y1="106" x2="204" y2="106" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 42 94 V 78 L 58 64 H 92 L 114 78 V 94 Z" fill="#5b8cc4" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="64" cy="96" r="9" fill="#3a4856" stroke={INK} strokeWidth="1.6" />
          <circle cx="98" cy="96" r="9" fill="#3a4856" stroke={INK} strokeWidth="1.6" />
          <path d="M 198 94 V 78 L 182 64 H 148 L 126 78 V 94 Z" fill="#e58069" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="142" cy="96" r="9" fill="#3a4856" stroke={INK} strokeWidth="1.6" />
          <circle cx="176" cy="96" r="9" fill="#3a4856" stroke={INK} strokeWidth="1.6" />
          <polygon points="120,46 124,56 134,54 126,62 132,70 120,66 108,70 114,62 106,54 116,56" fill="#ffd45c" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      );

    case 'work-roadblock-cone':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fcf5ee" />
          <polygon points="78,112 162,112 168,120 72,120" fill="#e87338" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <polygon points="90,112 114,32 126,32 150,112" fill="#f27f3d" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <polygon points="105,62 135,62 139,76 101,76" fill="#ffffff" stroke={INK} strokeWidth="1.45" strokeLinejoin="round" />
          <polygon points="97,88 143,88 146,98 94,98" fill="#ffffff" stroke={INK} strokeWidth="1.45" strokeLinejoin="round" />
        </g>
      );

    case 'travel-backpack':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f7fb" />
          <path d="M 108 34 V 24 A 12 10 0 0 1 132 24 V 34" fill="none" stroke={INK} strokeWidth="2.4" />
          <path d="M 86 48 Q 86 34 102 34 H 138 Q 154 34 154 48 V 114 A 8 8 0 0 1 146 122 H 94 A 8 8 0 0 1 86 114 Z" fill="#528278" stroke={INK} strokeWidth="1.75" />
          <rect x="96" y="74" width="48" height="34" rx="7" fill="#6aa094" stroke={INK} strokeWidth="1.6" />
          <line x1="96" y1="84" x2="144" y2="84" stroke={INK} strokeWidth="1.5" />
          <rect x="112" y="48" width="16" height="12" rx="2.5" fill="#d99362" stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 'travel-baggage-tag':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f6fc" />
          <path d="M 88 38 C 72 24 96 16 104 34" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <g transform="translate(122, 76) rotate(18)">
            <polygon points="-28,-42 16,-42 28,-26 28,42 -28,42" fill="#ffffff" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
            <rect x="-28" y="-18" width="56" height="20" fill="#4d7ec4" stroke={INK} strokeWidth="1.4" />
            <text x="0" y="-4" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff" fontFamily="system-ui, sans-serif">LAX</text>
            {[-18, -12, -5, 2, 8, 15].map((x, idx) => (
              <line key={x} x1={x} y1="12" x2={x} y2="30" stroke={INK} strokeWidth={idx % 2 === 0 ? '2.2' : '1.4'} />
            ))}
          </g>
        </g>
      );

    case 'travel-passport-customs':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f6fb" />
          <rect x="108" y="28" width="62" height="84" rx="5" fill="#fffdf8" stroke={INK} strokeWidth="1.65" transform="rotate(8 139 70)" />
          <rect x="72" y="32" width="64" height="86" rx="6" fill="#2f4d78" stroke={INK} strokeWidth="1.75" />
          <circle cx="104" cy="68" r="16" fill="none" stroke="#ffd45c" strokeWidth="1.7" />
          <ellipse cx="104" cy="68" rx="8" ry="16" fill="none" stroke="#ffd45c" strokeWidth="1.4" />
          <line x1="88" y1="68" x2="120" y2="68" stroke="#ffd45c" strokeWidth="1.4" />
          <line x1="90" y1="96" x2="118" y2="96" stroke="#ffd45c" strokeWidth="2" strokeLinecap="round" />
          <circle cx="152" cy="84" r="11" fill="none" stroke="#d95b48" strokeWidth="1.8" strokeDasharray="3 2" />
        </g>
      );

    case 'med-network-shield':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f0f8f7" />
          <path d="M 120 24 L 164 40 V 74 C 164 100 144 114 120 122 C 96 114 76 100 76 74 V 40 Z" fill="#56a89c" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M 120 34 L 154 46 V 73 C 154 93 138 104 120 111 C 102 104 86 93 86 73 V 46 Z" fill="#ffffff" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="114" y="54" width="12" height="32" rx="2.5" fill="#e06453" />
          <rect x="104" y="64" width="32" height="12" rx="2.5" fill="#e06453" />
          <circle cx="156" cy="98" r="13" fill="#ffd970" stroke={INK} strokeWidth="1.55" />
          <path d="M 150 98 L 155 103 L 163 94" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'med-vitals-pulse':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f8fa" />
          <rect x="56" y="34" width="128" height="76" rx="10" fill="#35485c" stroke={INK} strokeWidth="1.75" />
          <rect x="65" y="43" width="110" height="58" rx="5" fill="#1e2d3d" />
          <polyline
            points="72,74 96,74 104,54 114,92 124,62 132,74 168,74"
            fill="none"
            stroke="#5ee0a0"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M 152 52 C 152 48 158 48 160 52 C 162 48 168 48 168 52 C 168 57 160 62 160 62 C 160 62 152 57 152 52 Z" fill="#eb6b5e" />
        </g>
      );

    case 'med-dental-tooth':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#eef8fa" />
          <path
            d="M 94 42 C 94 28 112 28 120 36 C 128 28 146 28 146 42 C 150 62 142 78 138 110 C 135 118 127 116 125 96 C 123 86 117 86 115 96 C 113 116 105 118 102 110 C 98 78 90 62 94 42 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <polygon points="164,34 167,42 175,45 167,48 164,56 161,48 153,45 161,42" fill="#52b8b2" />
          <line x1="68" y1="98" x2="86" y2="76" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="91" cy="70" r="8" fill="#d9eef7" stroke={INK} strokeWidth="1.55" />
        </g>
      );

    case 'health-bandage':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf5f1" />
          <g transform="translate(120, 72) rotate(-22)">
            <rect x="-56" y="-18" width="112" height="36" rx="18" fill="#e8b48a" stroke={INK} strokeWidth="1.75" />
            <rect x="-18" y="-18" width="36" height="36" fill="#f7dec8" stroke={INK} strokeWidth="1.5" />
            <circle cx="-34" cy="-6" r="1.6" fill={INK} />
            <circle cx="-34" cy="6" r="1.6" fill={INK} />
            <circle cx="34" cy="-6" r="1.6" fill={INK} />
            <circle cx="34" cy="6" r="1.6" fill={INK} />
            <path d="M -5 -2 C -5 -6 0 -6 0 -2 C 0 -6 5 -6 5 -2 C 5 3 0 6 0 6 C 0 6 -5 3 -5 -2 Z" fill="#e06453" />
          </g>
        </g>
      );

    case 'health-ice-pack':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#eef6fc" />
          <rect x="106" y="28" width="28" height="10" rx="3" fill="#ffffff" stroke={INK} strokeWidth="1.65" />
          <polygon points="110,38 130,38 126,48 114,48" fill="#5c91c9" stroke={INK} strokeWidth="1.6" />
          <path d="M 84 64 C 84 48 156 48 156 64 C 164 88 154 114 120 114 C 86 114 76 88 84 64 Z" fill="#72aee6" stroke={INK} strokeWidth="1.75" />
          <line x1="120" y1="68" x2="120" y2="96" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="106" y1="82" x2="134" y2="82" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="110" y1="72" x2="130" y2="92" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="130" y1="72" x2="110" y2="92" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    case 'health-tissue-sick':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f7fa" />
          <path d="M 94 68 C 86 42 104 24 118 36 C 130 22 148 38 136 68 Z" fill="#ffffff" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
          <rect x="68" y="68" width="92" height="46" rx="7" fill="#78b8b0" stroke={INK} strokeWidth="1.75" />
          <ellipse cx="114" cy="68" rx="28" ry="5" fill="#4f8780" stroke={INK} strokeWidth="1.4" />
          <g transform="translate(178, 76) rotate(24)">
            <rect x="-4" y="-26" width="8" height="44" rx="4" fill="#ffffff" stroke={INK} strokeWidth="1.55" />
            <circle cx="0" cy="20" r="7" fill="#e05d4d" stroke={INK} strokeWidth="1.55" />
            <line x1="0" y1="-4" x2="0" y2="18" stroke="#e05d4d" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </g>
      );

    case 'id-real-star':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f6fc" />
          <rect x="52" y="34" width="136" height="80" rx="8" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <rect x="52" y="34" width="136" height="20" rx="7" fill="#4575b8" stroke={INK} strokeWidth="1.6" />
          <circle cx="170" cy="44" r="8" fill="#ffd447" stroke={INK} strokeWidth="1.2" />
          <polygon points="170,38 172,42 176,42 173,45 174,49 170,47 166,49 167,45 164,42 168,42" fill={INK} />
          <rect x="64" y="64" width="34" height="38" rx="4" fill="#dce8f6" stroke={INK} strokeWidth="1.4" />
          <circle cx="81" cy="77" r="7" fill="#ecc29d" stroke={INK} strokeWidth="1.3" />
          <path d="M 70 100 C 72 90 90 90 92 100" fill="#5c7d86" stroke={INK} strokeWidth="1.3" />
          <line x1="110" y1="70" x2="164" y2="70" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="110" y1="82" x2="154" y2="82" stroke="#8ea4ba" strokeWidth="2" strokeLinecap="round" />
          <line x1="110" y1="94" x2="142" y2="94" stroke="#8ea4ba" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'id-state-card':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f6fb" />
          <polyline points="104,16 120,34 136,16" fill="none" stroke="#5c7d99" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="112" y="30" width="16" height="10" rx="2" fill="#cfd9e3" stroke={INK} strokeWidth="1.5" />
          <rect x="82" y="38" width="76" height="84" rx="7" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <rect x="82" y="38" width="76" height="16" rx="6" fill="#5b968a" stroke={INK} strokeWidth="1.5" />
          <circle cx="120" cy="74" r="11" fill="#ecc29d" stroke={INK} strokeWidth="1.45" />
          <path d="M 104 98 C 106 86 134 86 136 98" fill="#d97b58" stroke={INK} strokeWidth="1.45" />
          <line x1="98" y1="108" x2="142" y2="108" stroke="#8ea4ba" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'security-2fa-code':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f6fb" />
          <rect x="86" y="20" width="68" height="104" rx="10" fill="#36485c" stroke={INK} strokeWidth="1.75" />
          <rect x="93" y="30" width="54" height="82" rx="4" fill="#edf4fc" />
          <path d="M 113 54 V 47 A 7 7 0 0 1 127 47 V 54" fill="none" stroke={INK} strokeWidth="2" />
          <rect x="109" y="54" width="22" height="16" rx="3" fill="#ffd45c" stroke={INK} strokeWidth="1.5" />
          <rect x="98" y="80" width="44" height="16" rx="4" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
          {[106, 115, 125, 134].map((x) => (
            <circle key={x} cx={x} cy="88" r="2.2" fill={INK} />
          ))}
        </g>
      );

    case 'security-phishing-hook':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fcf3f1" />
          <path d="M 128 14 V 54 A 11 11 0 0 1 106 54 V 48" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <polyline points="102,53 106,46 111,52" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="74" y="66" width="84" height="52" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <polyline points="74,68 116,94 158,68" fill="none" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
          <circle cx="160" cy="64" r="12" fill="#e56353" stroke={INK} strokeWidth="1.55" />
          <text x="160" y="69" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff" fontFamily="system-ui, sans-serif">!</text>
        </g>
      );

    case 'safety-lost-found':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf5ee" />
          <path d="M 106 60 V 36 Q 106 26 116 28" fill="none" stroke="#d95b48" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="136" cy="50" r="10" fill="#6395d9" stroke={INK} strokeWidth="1.5" />
          <polygon points="74,60 166,60 160,116 80,116" fill="#d9a673" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <polygon points="74,60 58,74 96,74 106,60" fill="#e6b98a" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
          <polygon points="166,60 182,74 144,74 134,60" fill="#e6b98a" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
          <rect x="104" y="84" width="32" height="18" rx="3" fill="#fffdf8" stroke={INK} strokeWidth="1.4" />
          <text x="120" y="98" textAnchor="middle" fontSize="13" fontWeight="800" fill={INK} fontFamily="system-ui, sans-serif">?</text>
        </g>
      );

    case 'tech-landline-phone':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f6fb" />
          <path d="M 68 98 C 54 98 54 114 68 114 C 76 114 76 106 84 106" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="82,66 158,66 168,112 72,112" fill="#4f6d8a" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          {[104, 120, 136].map((x) =>
            [80, 90, 100].map((y) => (
              <rect key={`${x}-${y}`} x={x - 5} y={y - 3} width="10" height="6" rx="1.5" fill="#ffffff" />
            ))
          )}
          <path d="M 74 52 C 74 38 166 38 166 52 L 160 62 H 142 L 140 52 H 100 L 98 62 H 80 Z" fill="#e06d53" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
        </g>
      );

    case 'campus-grad-cap':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f6fc" />
          <path d="M 90 62 V 84 C 90 94 150 94 150 84 V 62" fill="#3b4f66" stroke={INK} strokeWidth="1.7" />
          <polygon points="120,34 64,58 120,82 176,58" fill="#4a627d" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <polyline points="120,58 162,68 162,96" fill="none" stroke="#ffd15c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="162" cy="98" r="4" fill="#ffd15c" stroke={INK} strokeWidth="1.3" />
          <rect x="86" y="102" width="68" height="14" rx="7" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
          <rect x="115" y="101" width="10" height="16" rx="2" fill="#e06453" stroke={INK} strokeWidth="1.35" />
        </g>
      );

    case 'campus-building':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f7fb" />
          <polygon points="120,24 66,54 174,54" fill="#d97b58" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="120" cy="43" r="6" fill="#fffdf8" stroke={INK} strokeWidth="1.4" />
          <rect x="74" y="54" width="92" height="62" fill="#f7efe4" stroke={INK} strokeWidth="1.7" />
          {[88, 108, 132, 152].map((x) => (
            <line key={x} x1={x} y1="54" x2={x} y2="116" stroke={INK} strokeWidth="2.2" />
          ))}
          <rect x="112" y="88" width="16" height="28" rx="2" fill="#5c7d99" stroke={INK} strokeWidth="1.5" />
          <rect x="64" y="116" width="112" height="7" rx="2" fill="#cfd9e3" stroke={INK} strokeWidth="1.6" />
        </g>
      );

    case 'campus-scantron':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f8f4" />
          <rect x="68" y="22" width="88" height="100" rx="5" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          {[42, 62, 82, 102].map((y, row) => (
            <g key={y}>
              {[86, 104, 122, 140].map((x, col) => (
                <circle
                  key={x}
                  cx={x}
                  cy={y}
                  r="5.5"
                  fill={(row + col) % 3 === 1 ? '#4a627d' : '#ffffff'}
                  stroke="#529e7e"
                  strokeWidth="1.45"
                />
              ))}
            </g>
          ))}
          <g transform="translate(168, 76) rotate(22)">
            <rect x="-5" y="-32" width="10" height="52" fill="#ffd15c" stroke={INK} strokeWidth="1.6" />
            <rect x="-5" y="-40" width="10" height="8" rx="2" fill="#eb8a82" stroke={INK} strokeWidth="1.5" />
            <polygon points="-5,20 5,20 0,32" fill="#f2d2a9" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          </g>
        </g>
      );

    case 'work-resume-page':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f6fb" />
          <rect x="76" y="20" width="88" height="104" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <circle cx="98" cy="42" r="11" fill="#7aa6d9" stroke={INK} strokeWidth="1.45" />
          <line x1="116" y1="38" x2="150" y2="38" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="116" y1="47" x2="140" y2="47" stroke="#8ea4ba" strokeWidth="2" strokeLinecap="round" />
          <line x1="88" y1="66" x2="152" y2="66" stroke="#5b968a" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="88" y1="78" x2="148" y2="78" stroke="#9aa8b8" strokeWidth="2" strokeLinecap="round" />
          <line x1="88" y1="90" x2="144" y2="90" stroke="#9aa8b8" strokeWidth="2" strokeLinecap="round" />
          <line x1="88" y1="102" x2="132" y2="102" stroke="#9aa8b8" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'work-salary-chart':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f8f4" />
          <line x1="58" y1="112" x2="182" y2="112" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="72" y="80" width="22" height="32" rx="3" fill="#8cc4a6" stroke={INK} strokeWidth="1.6" />
          <rect x="108" y="62" width="22" height="50" rx="3" fill="#63b089" stroke={INK} strokeWidth="1.6" />
          <rect x="144" y="42" width="22" height="70" rx="3" fill="#3c9168" stroke={INK} strokeWidth="1.65" />
          <polyline points="74,64 114,44 152,26" fill="none" stroke="#e07a48" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="143,25 153,25 151,35" fill="none" stroke="#e07a48" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="80" cy="40" r="11" fill="#ffd45c" stroke={INK} strokeWidth="1.45" />
          <text x="80" y="44" textAnchor="middle" fontSize="12" fontWeight="800" fill={INK} fontFamily="system-ui, sans-serif">$</text>
        </g>
      );

    case 'work-hybrid-split':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f6fb" />
          <line x1="120" y1="24" x2="120" y2="120" stroke="#9aa8b8" strokeWidth="1.8" strokeDasharray="4 4" />
          <polygon points="78,44 50,68 106,68" fill="#d97b58" stroke={INK} strokeWidth="1.65" strokeLinejoin="round" />
          <rect x="58" y="68" width="40" height="36" rx="3" fill="#fffdf8" stroke={INK} strokeWidth="1.65" />
          <rect x="73" y="84" width="10" height="20" fill="#6f9c88" stroke={INK} strokeWidth="1.4" />
          <rect x="138" y="38" width="48" height="66" rx="4" fill="#6b93bf" stroke={INK} strokeWidth="1.7" />
          {[50, 66, 82].map((y) => (
            <g key={y}>
              <rect x="147" y={y} width="11" height="9" rx="1.5" fill="#eaf3fc" />
              <rect x="166" y={y} width="11" height="9" rx="1.5" fill="#eaf3fc" />
            </g>
          ))}
        </g>
      );

    case 'work-slide-deck':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f6fc" />
          <line x1="120" y1="96" x2="96" y2="122" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="120" y1="96" x2="144" y2="122" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="120" y1="22" x2="120" y2="118" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <rect x="64" y="30" width="112" height="68" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <rect x="60" y="26" width="120" height="8" rx="3" fill="#4f6d8a" stroke={INK} strokeWidth="1.6" />
          <circle cx="96" cy="66" r="17" fill="#6395d9" stroke={INK} strokeWidth="1.5" />
          <path d="M 96 66 L 96 49 A 17 17 0 0 1 113 66 Z" fill="#ffd15c" stroke={INK} strokeWidth="1.4" />
          <line x1="126" y1="54" x2="160" y2="54" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="126" y1="66" x2="154" y2="66" stroke="#8ea4ba" strokeWidth="2" strokeLinecap="round" />
          <line x1="126" y1="78" x2="148" y2="78" stroke="#8ea4ba" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'work-slack-chat':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f5fb" />
          <path d="M 56 36 H 134 A 8 8 0 0 1 142 44 V 70 A 8 8 0 0 1 134 78 H 78 L 62 90 V 78 H 56 A 8 8 0 0 1 48 70 V 44 A 8 8 0 0 1 56 36 Z" fill="#ffffff" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <text x="64" y="63" fontSize="16" fontWeight="800" fill="#4d7ec4" fontFamily="system-ui, sans-serif">#</text>
          <line x1="82" y1="53" x2="126" y2="53" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="82" y1="63" x2="114" y2="63" stroke="#8ea4ba" strokeWidth="2" strokeLinecap="round" />
          <path d="M 106 68 H 184 A 8 8 0 0 1 192 76 V 98 A 8 8 0 0 1 184 106 H 178 V 118 L 162 106 H 106 A 8 8 0 0 1 98 98 V 76 A 8 8 0 0 1 106 68 Z" fill="#73b89c" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="130" cy="87" r="3" fill="#ffffff" />
          <circle cx="145" cy="87" r="3" fill="#ffffff" />
          <circle cx="160" cy="87" r="3" fill="#ffffff" />
        </g>
      );

    case 'media-tv-cliffhanger':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f4fa" />
          <line x1="92" y1="102" x2="82" y2="118" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="148" y1="102" x2="158" y2="118" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <rect x="56" y="28" width="128" height="74" rx="7" fill="#354659" stroke={INK} strokeWidth="1.75" />
          <rect x="63" y="35" width="114" height="60" rx="3" fill="#4f74a6" />
          <polygon points="112,52 134,64 112,76" fill="#ffd970" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="74" y1="86" x2="166" y2="86" stroke="#2c3a47" strokeWidth="3" strokeLinecap="round" />
          <line x1="74" y1="86" x2="138" y2="86" stroke="#eb755e" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'media-headphones-loop':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f4fb" />
          <path d="M 76 78 V 64 A 44 42 0 0 1 164 64 V 78" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <rect x="64" y="70" width="18" height="34" rx="8" fill="#5b7fb8" stroke={INK} strokeWidth="1.7" />
          <rect x="158" y="70" width="18" height="34" rx="8" fill="#5b7fb8" stroke={INK} strokeWidth="1.7" />
          <path d="M 104 76 A 16 14 0 1 1 134 86" fill="none" stroke="#e06d53" strokeWidth="2.4" strokeLinecap="round" />
          <polyline points="127,86 135,87 134,79" fill="none" stroke="#e06d53" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'media-retro-cassette':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf4ee" />
          <rect x="58" y="38" width="124" height="72" rx="7" fill="#46586b" stroke={INK} strokeWidth="1.75" />
          <rect x="68" y="48" width="104" height="38" rx="4" fill="#ffd978" stroke={INK} strokeWidth="1.45" />
          <rect x="68" y="48" width="104" height="11" rx="3" fill="#e06d53" />
          <rect x="84" y="63" width="72" height="18" rx="9" fill="#354659" stroke={INK} strokeWidth="1.4" />
          <circle cx="98" cy="72" r="6" fill="#ffffff" stroke={INK} strokeWidth="1.3" />
          <circle cx="142" cy="72" r="6" fill="#ffffff" stroke={INK} strokeWidth="1.3" />
          <polygon points="84,110 92,96 148,96 156,110" fill="#5c728a" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      );

    case 'media-open-book':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf5ef" />
          <path d="M 56 42 Q 88 34 120 44 V 108 Q 88 98 56 106 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M 184 42 Q 152 34 120 44 V 108 Q 152 98 184 106 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <line x1="68" y1="58" x2="106" y2="58" stroke="#8ea4ba" strokeWidth="2" strokeLinecap="round" />
          <line x1="68" y1="70" x2="106" y2="70" stroke="#8ea4ba" strokeWidth="2" strokeLinecap="round" />
          <line x1="68" y1="82" x2="98" y2="82" stroke="#8ea4ba" strokeWidth="2" strokeLinecap="round" />
          <line x1="134" y1="58" x2="172" y2="58" stroke="#8ea4ba" strokeWidth="2" strokeLinecap="round" />
          <line x1="134" y1="70" x2="172" y2="70" stroke="#8ea4ba" strokeWidth="2" strokeLinecap="round" />
          <polygon points="146,39 156,39 156,88 151,82 146,88" fill="#e06453" stroke={INK} strokeWidth="1.35" strokeLinejoin="round" />
        </g>
      );

    case 'social-viral-flame':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fcf3ef" />
          <path
            d="M 120 24 C 134 42 154 58 150 84 C 147 104 134 116 120 116 C 106 116 93 104 90 84 C 87 66 100 52 106 46 C 106 56 114 58 120 24 Z"
            fill="#f27a49"
            stroke={INK}
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M 120 62 C 128 74 134 82 132 96 C 130 108 125 114 120 114 C 115 114 110 108 108 96 C 106 82 112 74 120 62 Z"
            fill="#ffd45c"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon points="168,38 171,46 179,49 171,52 168,60 165,52 157,49 165,46" fill="#ffd15c" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
        </g>
      );

    case 'tech-ai-sparkle':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f4fc" />
          <rect x="68" y="28" width="104" height="88" rx="14" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <path
            d="M 114 42 Q 116 66 140 68 Q 116 70 114 94 Q 112 70 88 68 Q 112 66 114 42 Z"
            fill="#ffd15c"
            stroke={INK}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M 146 76 Q 147 88 159 89 Q 147 90 146 102 Q 145 90 133 89 Q 145 88 146 76 Z"
            fill="#63b8ad"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'mood-bittersweet':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f5f5fa" />
          <circle cx="96" cy="56" r="24" fill="#ffd15c" stroke={INK} strokeWidth="1.65" />
          <path d="M 90 88 C 80 88 78 74 88 70 C 92 54 116 52 126 62 C 138 54 160 60 160 74 C 170 76 168 92 156 92 H 90 Z" fill="#b8cce0" stroke={INK} strokeWidth="1.7" />
          <path d="M 132 98 C 132 98 139 108 139 113 A 7 7 0 1 1 125 113 C 125 108 132 98 132 98 Z" fill="#639ed9" stroke={INK} strokeWidth="1.45" />
        </g>
      );

    case 'mood-cringe-face':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf4f1" />
          <circle cx="120" cy="74" r="36" fill="#ffd984" stroke={INK} strokeWidth="1.75" />
          <polyline points="100,62 110,67 100,72" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="140,62 130,67 140,72" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 102 88 Q 108 83 114 88 T 126 88 T 138 88" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 154 44 C 154 44 161 54 161 59 A 7 7 0 1 1 147 59 C 147 54 154 44 154 44 Z" fill="#6aa9e0" stroke={INK} strokeWidth="1.45" />
        </g>
      );

    case 'idiom-crossroads':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f8f3" />
          <line x1="120" y1="24" x2="120" y2="124" stroke="#8c6239" strokeWidth="5" strokeLinecap="round" />
          <line x1="120" y1="24" x2="120" y2="124" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
          <polygon points="124,36 172,36 184,46 172,56 124,56" fill="#5da68a" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <polygon points="116,64 68,64 56,74 68,84 116,84" fill="#eb8a58" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
        </g>
      );

    case 'idiom-balance-scale':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf6ef" />
          <line x1="94" y1="118" x2="146" y2="118" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <line x1="120" y1="30" x2="120" y2="118" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="68" y1="46" x2="172" y2="46" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="120" cy="46" r="4.5" fill="#ffd45c" stroke={INK} strokeWidth="1.5" />
          <polyline points="56,84 68,46 80,84" fill="none" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M 52 84 H 84 A 16 12 0 0 1 52 84 Z" fill="#e5886b" stroke={INK} strokeWidth="1.65" />
          <polyline points="160,84 172,46 184,84" fill="none" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M 156 84 H 188 A 16 12 0 0 1 156 84 Z" fill="#63a89a" stroke={INK} strokeWidth="1.65" />
        </g>
      );

    case 'social-handshake':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f8f5" />
          <circle cx="120" cy="72" r="40" fill="#e4f2eb" stroke="#85bca2" strokeWidth="1.5" />
          <polygon points="56,58 84,52 94,76 64,84" fill="#5b7fb8" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <polygon points="184,58 156,52 146,76 176,84" fill="#d97b58" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M 88 58 L 116 54 C 126 54 134 62 134 72 C 134 84 118 92 104 86 L 90 74 Z" fill="#ecc29d" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M 152 58 L 122 54 C 112 56 108 66 116 74 L 136 86 L 148 74 Z" fill="#d9a67e" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
        </g>
      );

    case 'speech-pronounce-wave':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f7fa" />
          <MiniBust x={82} y={76} shirt="#3d7a6e" mood="happy" />
          <rect x="116" y="40" width="76" height="50" rx="14" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <polygon points="124,90 112,98 134,90" fill="#ffffff" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <line x1="134" y1="65" x2="134" y2="65" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="136" y1="58" x2="136" y2="72" stroke="#3d7a6e" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="146" y1="50" x2="146" y2="80" stroke="#e89a3c" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="156" y1="55" x2="156" y2="75" stroke="#3d7a6e" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="166" y1="48" x2="166" y2="82" stroke="#e89a3c" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="176" y1="57" x2="176" y2="73" stroke="#3d7a6e" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case 'speech-accent-globe':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f8f5" />
          <circle cx="120" cy="74" r="36" fill="#9ed2e6" stroke={INK} strokeWidth="1.75" />
          <ellipse cx="120" cy="74" rx="17" ry="36" fill="none" stroke={INK} strokeWidth="1.4" />
          <line x1="84" y1="74" x2="156" y2="74" stroke={INK} strokeWidth="1.4" />
          <path d="M 96 54 Q 120 62 144 54" fill="none" stroke={INK} strokeWidth="1.3" />
          <path d="M 96 94 Q 120 86 144 94" fill="none" stroke={INK} strokeWidth="1.3" />
          <rect x="46" y="30" width="46" height="28" rx="9" fill="#ffd97d" stroke={INK} strokeWidth="1.6" />
          <rect x="148" y="30" width="46" height="28" rx="9" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
        </g>
      );

    case 'speech-repeat-loop':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf6ee" />
          <path d="M 78 68 A 42 32 0 0 1 158 54" fill="none" stroke="#2f6f62" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="162,58 160,44 148,54" fill="#2f6f62" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M 162 76 A 42 32 0 0 1 82 90" fill="none" stroke="#e58b4e" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="78,86 80,100 92,90" fill="#e58b4e" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
          <rect x="98" y="56" width="44" height="30" rx="8" fill="#ffffff" stroke={INK} strokeWidth="1.65" />
          <line x1="108" y1="67" x2="132" y2="67" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="108" y1="75" x2="124" y2="75" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'street-address-sign':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f7f2" />
          <line x1="120" y1="24" x2="120" y2="124" stroke="#7c8791" strokeWidth="5" strokeLinecap="round" />
          <line x1="120" y1="24" x2="120" y2="124" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          <rect x="64" y="36" width="112" height="26" rx="6" fill="#2d745e" stroke={INK} strokeWidth="1.7" />
          <line x1="80" y1="49" x2="160" y2="49" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          <rect x="86" y="70" width="68" height="26" rx="6" fill="#ffd97d" stroke={INK} strokeWidth="1.65" />
          <circle cx="102" cy="83" r="4" fill={INK} />
          <line x1="114" y1="83" x2="140" y2="83" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'lang-vocab-cards':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf5ec" />
          <rect x="84" y="34" width="84" height="62" rx="9" transform="rotate(8 126 65)" fill="#9fd3c7" stroke={INK} strokeWidth="1.65" />
          <rect x="72" y="40" width="84" height="62" rx="9" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <circle cx="114" cy="62" r="10" fill="#ffd45c" stroke={INK} strokeWidth="1.5" />
          <line x1="90" y1="82" x2="138" y2="82" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="96" y1="90" x2="130" y2="90" stroke="#7a8a99" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'lang-barrier-bridge':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f6fa" />
          <rect x="44" y="36" width="46" height="30" rx="9" fill="#ffd97d" stroke={INK} strokeWidth="1.65" />
          <rect x="150" y="36" width="46" height="30" rx="9" fill="#9fd3c7" stroke={INK} strokeWidth="1.65" />
          <path d="M 52 108 Q 120 62 188 108" fill="none" stroke="#d97b58" strokeWidth="7" strokeLinecap="round" />
          <path d="M 52 108 Q 120 62 188 108" fill="none" stroke={INK} strokeWidth="1.75" strokeLinecap="round" />
          <line x1="92" y1="90" x2="92" y2="112" stroke={INK} strokeWidth="2" />
          <line x1="120" y1="85" x2="120" y2="112" stroke={INK} strokeWidth="2" />
          <line x1="148" y1="90" x2="148" y2="112" stroke={INK} strokeWidth="2" />
        </g>
      );

    case 'name-badge-tag':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf5ee" />
          <rect x="64" y="36" width="112" height="72" rx="10" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <path d="M 64 46 Q 64 36 74 36 H 166 Q 176 36 176 46 V 58 H 64 Z" fill="#e06d53" stroke={INK} strokeWidth="1.7" />
          <line x1="88" y1="78" x2="152" y2="78" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <line x1="98" y1="90" x2="142" y2="90" stroke="#8a99a8" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'email-attachment-clip':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f7fb" />
          <rect x="58" y="42" width="106" height="68" rx="8" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <polyline points="60,46 111,80 162,46" fill="none" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <path
            d="M 152 62 V 34 A 12 12 0 0 1 176 34 V 84 A 18 18 0 0 1 140 84 V 46"
            fill="none"
            stroke="#2f6f62"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      );

    case 'email-inbox-tray':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f8f6" />
          <rect x="78" y="32" width="84" height="52" rx="7" fill="#ffd97d" stroke={INK} strokeWidth="1.65" />
          <polyline points="80,36 120,62 160,36" fill="none" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M 58 72 H 96 A 24 18 0 0 0 144 72 H 182 L 172 112 H 68 Z" fill="#ffffff" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
        </g>
      );

    case 'email-draft-pencil':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf6ef" />
          <rect x="68" y="28" width="82" height="90" rx="7" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <line x1="84" y1="50" x2="132" y2="50" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="84" y1="64" x2="126" y2="64" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="84" y1="78" x2="116" y2="78" stroke="#9aa8b5" strokeWidth="2.2" strokeLinecap="round" />
          <g transform="translate(148, 72) rotate(32)">
            <rect x="-7" y="-32" width="14" height="52" rx="2" fill="#ffd15c" stroke={INK} strokeWidth="1.65" />
            <polygon points="-7,20 7,20 0,34" fill="#f2cbb0" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
            <polygon points="-3,28 3,28 0,34" fill={INK} />
          </g>
        </g>
      );

    case 'hobby-camera-photo':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f4f6fa" />
          <rect x="86" y="34" width="28" height="12" rx="4" fill="#d97b58" stroke={INK} strokeWidth="1.6" />
          <rect x="62" y="44" width="116" height="68" rx="12" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
          <circle cx="120" cy="78" r="22" fill="#5e97b8" stroke={INK} strokeWidth="1.75" />
          <circle cx="120" cy="78" r="11" fill="#dff0f7" stroke={INK} strokeWidth="1.4" />
          <circle cx="158" cy="58" r="5" fill="#ffd15c" stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 'hobby-pottery-clay':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf4ed" />
          <ellipse cx="120" cy="112" rx="48" ry="9" fill="#c7ccd1" stroke={INK} strokeWidth="1.65" />
          <path
            d="M 98 40 H 142 C 136 54 152 68 146 92 C 142 104 132 108 120 108 C 108 108 98 104 94 92 C 88 68 104 54 98 40 Z"
            fill="#d9825b"
            stroke={INK}
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M 95 76 Q 120 84 145 76" fill="none" stroke="#ffd984" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'home-fridge-open':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f7f9" />
          <rect x="82" y="22" width="76" height="100" rx="9" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
          <line x1="82" y1="56" x2="158" y2="56" stroke={INK} strokeWidth="1.7" />
          <line x1="94" y1="34" x2="94" y2="48" stroke="#6aa9c7" strokeWidth="3" strokeLinecap="round" />
          <line x1="94" y1="66" x2="94" y2="88" stroke="#6aa9c7" strokeWidth="3" strokeLinecap="round" />
          <rect x="126" y="72" width="16" height="28" rx="4" fill="#85c4a8" stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 'home-couch-sofa':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf5ed" />
          <rect x="58" y="48" width="124" height="44" rx="12" fill="#5e8c7f" stroke={INK} strokeWidth="1.75" />
          <rect x="48" y="66" width="22" height="34" rx="8" fill="#4b7569" stroke={INK} strokeWidth="1.7" />
          <rect x="170" y="66" width="22" height="34" rx="8" fill="#4b7569" stroke={INK} strokeWidth="1.7" />
          <rect x="66" y="76" width="108" height="24" rx="7" fill="#76a89a" stroke={INK} strokeWidth="1.7" />
          <rect x="136" y="56" width="24" height="22" rx="5" transform="rotate(-10 148 67)" fill="#ffd46b" stroke={INK} strokeWidth="1.55" />
          <line x1="68" y1="100" x2="64" y2="114" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="172" y1="100" x2="176" y2="114" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 'home-alarm-clock':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#fbf5ee" />
          <path d="M 76 44 A 14 14 0 0 1 98 32" fill="#ffd15c" stroke={INK} strokeWidth="1.7" />
          <path d="M 164 44 A 14 14 0 0 0 142 32" fill="#ffd15c" stroke={INK} strokeWidth="1.7" />
          <circle cx="120" cy="76" r="34" fill="#ffffff" stroke={INK} strokeWidth="1.85" />
          <polyline points="120,56 120,76 134,84" fill="none" stroke="#d96b4f" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="96" y1="106" x2="88" y2="118" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="144" y1="106" x2="152" y2="118" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 'idiom-bullseye-target':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf5f2" />
          <circle cx="116" cy="74" r="38" fill="#e06d53" stroke={INK} strokeWidth="1.75" />
          <circle cx="116" cy="74" r="25" fill="#ffffff" stroke={INK} strokeWidth="1.65" />
          <circle cx="116" cy="74" r="12" fill="#ffd15c" stroke={INK} strokeWidth="1.65" />
          <line x1="116" y1="74" x2="174" y2="34" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <polygon points="116,74 128,72 122,62" fill={INK} />
        </g>
      );

    case 'idiom-fence-choice':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f8f3" />
          <rect x="52" y="64" width="136" height="10" rx="3" fill="#e6c499" stroke={INK} strokeWidth="1.55" />
          <rect x="52" y="92" width="136" height="10" rx="3" fill="#e6c499" stroke={INK} strokeWidth="1.55" />
          {[68, 94, 120, 146, 172].map((px) => (
            <polygon
              key={px}
              points={`${px - 8},114 ${px - 8},50 ${px},38 ${px + 8},50 ${px + 8},114`}
              fill="#ffffff"
              stroke={INK}
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
          ))}
        </g>
      );

    case 'car-rideshare-pin':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f7f9" />
          <path d="M 62 92 L 74 68 H 136 L 150 92 H 164 V 108 H 52 V 92 Z" fill="#63b3a2" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <circle cx="78" cy="108" r="10" fill="#ffffff" stroke={INK} strokeWidth="2" />
          <circle cx="138" cy="108" r="10" fill="#ffffff" stroke={INK} strokeWidth="2" />
          <path d="M 168 28 C 154 28 146 38 146 50 C 146 66 168 84 168 84 C 168 84 190 66 190 50 C 190 38 182 28 168 28 Z" fill="#e06d53" stroke={INK} strokeWidth="1.7" />
          <circle cx="168" cy="49" r="7" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
        </g>
      );

    case 'car-flat-tire':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f7f5f2" />
          <line x1="48" y1="108" x2="192" y2="108" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M 84 108 C 76 92 82 44 120 44 C 158 44 164 92 156 108 Z"
            fill="#576574"
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="120" cy="80" r="18" fill="#dfe6e9" stroke={INK} strokeWidth="1.65" />
          <circle cx="120" cy="80" r="5" fill="#ffd15c" stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 'city-skyline-downtown':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f6fa" />
          <circle cx="174" cy="42" r="14" fill="#ffd15c" stroke={INK} strokeWidth="1.55" />
          <rect x="56" y="58" width="36" height="58" rx="3" fill="#89b0c9" stroke={INK} strokeWidth="1.7" />
          <rect x="96" y="34" width="44" height="82" rx="3" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <rect x="144" y="68" width="38" height="48" rx="3" fill="#6ca898" stroke={INK} strokeWidth="1.7" />
          <line x1="108" y1="50" x2="128" y2="50" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="108" y1="64" x2="128" y2="64" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="108" y1="78" x2="128" y2="78" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'phone-voicemail-tape':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f6fb" />
          <rect x="56" y="38" width="128" height="68" rx="14" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <circle cx="94" cy="70" r="15" fill="#d9eaf9" stroke={INK} strokeWidth="1.75" />
          <circle cx="146" cy="70" r="15" fill="#d9eaf9" stroke={INK} strokeWidth="1.75" />
          <circle cx="94" cy="70" r="5" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
          <circle cx="146" cy="70" r="5" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
          <line x1="94" y1="85" x2="146" y2="85" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="174" cy="44" r="7" fill="#eb6b5e" stroke={INK} strokeWidth="1.5" />
        </g>
      );

    case 'mail-zipcode-envelope':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf6ef" />
          <rect x="50" y="34" width="140" height="76" rx="7" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <rect x="158" y="42" width="22" height="24" rx="3" fill="#9bc9b6" stroke={INK} strokeWidth="1.5" />
          <line x1="64" y1="54" x2="118" y2="54" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="64" y1="66" x2="104" y2="66" stroke="#8ea4ba" strokeWidth="1.8" strokeLinecap="round" />
          {[64, 84, 104, 124, 144].map((zx) => (
            <rect key={zx} x={zx} y="80" width="15" height="20" rx="3" fill="#fff3cc" stroke={INK} strokeWidth="1.55" />
          ))}
        </g>
      );

    case 'media-subtitles-screen':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#eef4fa" />
          <rect x="48" y="28" width="144" height="88" rx="9" fill="#35485c" stroke={INK} strokeWidth="1.75" />
          <rect x="56" y="36" width="128" height="72" rx="5" fill="#dbe9f6" />
          <polygon points="113,52 113,72 130,62" fill="#ffffff" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="66" y="84" width="108" height="18" rx="4" fill="#1e2d3d" />
          <line x1="76" y1="91" x2="146" y2="91" stroke="#ffd86b" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="88" y1="97" x2="162" y2="97" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    case 'speech-native-chat':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f8f5" />
          <path d="M 52 40 H 126 A 12 12 0 0 1 138 52 V 76 A 12 12 0 0 1 126 88 H 82 L 66 102 V 88 H 52 A 12 12 0 0 1 40 76 V 52 A 12 12 0 0 1 52 40 Z" fill="#ffffff" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <line x1="60" y1="58" x2="118" y2="58" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
          <line x1="60" y1="70" x2="100" y2="70" stroke="#76b8a2" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M 118 58 H 188 A 12 12 0 0 1 200 70 V 92 A 12 12 0 0 1 188 104 H 174 V 116 L 158 104 H 118 A 12 12 0 0 1 106 92 V 70 A 12 12 0 0 1 118 58 Z" fill="#ffd875" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <line x1="124" y1="76" x2="180" y2="76" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
          <line x1="124" y1="88" x2="164" y2="88" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        </g>
      );

    case 'speech-rusty-gear':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf5ee" />
          <path d="M 64 38 H 162 A 14 14 0 0 1 176 52 V 86 A 14 14 0 0 1 162 100 H 104 L 84 116 V 100 H 64 A 14 14 0 0 1 50 86 V 52 A 14 14 0 0 1 64 38 Z" fill="#ffffff" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <circle cx="96" cy="69" r="14" fill="#e6a56c" stroke={INK} strokeWidth="1.7" />
          <circle cx="96" cy="69" r="5" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
          <polygon points="144,50 148,62 160,66 148,70 144,82 140,70 128,66 140,62" fill="#63b3a2" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      );

    case 'speech-translate-bridge':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f1f6fc" />
          <rect x="46" y="42" width="60" height="54" rx="10" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <text x="76" y="76" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK} fontFamily="system-ui, sans-serif">A</text>
          <rect x="134" y="48" width="60" height="54" rx="10" fill="#d9eaf9" stroke={INK} strokeWidth="1.75" />
          <circle cx="164" cy="75" r="12" fill="#ffffff" stroke={INK} strokeWidth="1.65" />
          <line x1="158" y1="75" x2="170" y2="75" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 108 58 Q 120 44 132 58" fill="none" stroke="#4f82c4" strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="132,58 125,56 129,51" fill="#4f82c4" />
          <path d="M 132 86 Q 120 100 108 86" fill="none" stroke="#5aa897" strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="108,86 115,88 111,93" fill="#5aa897" />
        </g>
      );

    case 'phone-cut-out-signal':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f3f6fb" />
          <rect x="64" y="28" width="54" height="88" rx="9" fill="#ffffff" stroke={INK} strokeWidth="1.75" />
          <rect x="70" y="38" width="42" height="62" rx="4" fill="#eef4fa" stroke={INK} strokeWidth="1.2" />
          <circle cx="91" cy="108" r="3" fill={INK} />
          <rect x="78" y="84" width="5" height="8" rx="1.5" fill="#4f82c4" />
          <rect x="86" y="77" width="5" height="15" rx="1.5" fill="#4f82c4" />
          <rect x="94" y="69" width="5" height="23" rx="1.5" fill="#d2dde8" />
          <rect x="102" y="61" width="5" height="31" rx="1.5" fill="#d2dde8" />
          <path d="M 130 62 Q 146 50 152 62 M 162 62 Q 174 52 184 62" fill="none" stroke="#6d89ab" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="5 5" />
          <circle cx="157" cy="62" r="9" fill="#fde9e6" stroke="#d9534f" strokeWidth="1.65" />
          <line x1="152" y1="57" x2="162" y2="67" stroke="#d9534f" strokeWidth="2" strokeLinecap="round" />
          <line x1="162" y1="57" x2="152" y2="67" stroke="#d9534f" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'cafe-decaf-leaf':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#f2f8f4" />
          <ellipse cx="114" cy="116" rx="42" ry="6.5" fill="#d7e8dc" />
          <path d="M 80 54 H 146 V 92 A 22 22 0 0 1 124 114 H 102 A 22 22 0 0 1 80 92 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M 146 64 H 158 A 10 10 0 0 1 158 88 H 146" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 84 64 H 142 V 90 A 18 18 0 0 1 124 108 H 102 A 18 18 0 0 1 84 90 Z" fill="#7c4e32" stroke={INK} strokeWidth="1.4" />
          <path d="M 152 38 C 166 28 182 36 178 54 C 166 56 156 50 152 38 Z" fill="#7ec09a" stroke={INK} strokeWidth="1.55" strokeLinejoin="round" />
          <line x1="154" y1="50" x2="174" y2="38" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
          <polygon points="104,32 97,46 104,46 101,56 111,42 104,42" fill="#ffd15c" stroke={INK} strokeWidth="1.25" strokeLinejoin="round" />
          <line x1="94" y1="50" x2="115" y2="34" stroke="#d9534f" strokeWidth="2.1" strokeLinecap="round" />
        </g>
      );

    case 'cafe-half-sweet-drop':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#faf5ed" />
          <rect x="64" y="42" width="44" height="72" rx="8" fill="#fffdf8" stroke={INK} strokeWidth="1.75" />
          <rect x="70" y="78" width="32" height="30" rx="4" fill="#d99a54" stroke={INK} strokeWidth="1.3" />
          <line x1="78" y1="28" x2="94" y2="28" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="86" y1="28" x2="86" y2="42" stroke={INK} strokeWidth="2" />
          <path d="M 86 35 H 116 V 42" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="134" y="44" width="46" height="68" rx="9" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <rect x="142" y="78" width="30" height="26" rx="4" fill="#e89f52" />
          <rect x="142" y="54" width="30" height="50" rx="4" fill="none" stroke={INK} strokeWidth="1.4" />
          <line x1="138" y1="78" x2="176" y2="78" stroke="#2c6eb5" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
        </g>
      );

    case 'cafe-drive-thru-window':
      return (
        <g>
          <rect width="240" height="144" rx="10" fill="#eff5fa" />
          <line x1="28" y1="114" x2="212" y2="114" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
          <rect x="142" y="34" width="52" height="64" rx="7" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <rect x="150" y="42" width="36" height="24" rx="3" fill="#d9eaf9" stroke={INK} strokeWidth="1.25" />
          <line x1="156" y1="50" x2="180" y2="50" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="156" y1="58" x2="174" y2="58" stroke="#4f82c4" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="168" cy="80" r="7" fill="#5ca492" stroke={INK} strokeWidth="1.4" />
          <rect x="163" y="98" width="10" height="16" fill="#9fb2c4" stroke={INK} strokeWidth="1.4" />
          <path d="M 42 92 L 54 70 H 98 L 112 90 H 122 Q 126 90 126 95 V 108 H 38 V 95 Q 38 92 42 92 Z" fill="#ffd15c" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M 58 75 H 94 L 103 88 H 52 Z" fill="#e6f2fb" stroke={INK} strokeWidth="1.3" />
          <circle cx="58" cy="110" r="9" fill="#46586b" stroke={INK} strokeWidth="1.6" />
          <circle cx="106" cy="110" r="9" fill="#46586b" stroke={INK} strokeWidth="1.6" />
          <path d="M 128 76 Q 134 70 128 64 M 134 80 Q 142 70 134 60" fill="none" stroke="#4f82c4" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    default: {
      const _exhaustive: never = kind;
      return _exhaustive;
    }
  }
}

export default VocabIllustration;
