/**
 * Hand-Directed 3D Scene Blueprints for Social Fluency Chapters 1 through 46 (92 scenes).
 *
 * Every conversation (`l1-conv-1` .. `l46-conv-2`) has been read line-by-line and
 * engineered individually for:
 * - Authentic physical environment (`envTheme`) & lighting mood
 * - Realistic spatial blocking (`blocking` + `primarySide` for asymmetric roles)
 * - Scene-specific storytelling props (`props`) that ground the exact dialogue
 * - Clean camera framing & zero-clipping clearances
 */
import type {
  BlockingMode,
  ExtendedEnvTheme,
  StoryProps3D,
} from './environments3d';
import type { SceneSetKind } from './sceneSpecificSets';

export type SplitHalfPreset =
  | 'office-desk'
  | 'home-desk'
  | 'home-sofa'
  | 'home-morning'
  | 'ramen-table'
  | 'transit-street'
  | 'cafe-window'
  | 'home-evening';

export interface SceneDirectorBlueprint {
  envTheme: ExtendedEnvTheme;
  setKind?: SceneSetKind;
  blocking: BlockingMode;
  /**
   * Side of the anchored / seated / staff actor for asymmetric modes:
   * - `desk-dropby`: seated desk owner
   * - `table-dropby`: seated table/bench/sofa/theater occupant
   * - `table-service`: standing server side
   * - `service-counter`: staff behind counter/podium
   */
  primarySide?: 'left' | 'right';
  /** For `split-call`, defines left & right remote room environments + seated posture */
  splitHalves?: {
    leftEnv: SplitHalfPreset;
    rightEnv: SplitHalfPreset;
    leftSeated?: boolean;
    rightSeated?: boolean;
  };
  props?: Partial<StoryProps3D>;
}

export const CHAPTER_SCENES_01_TO_46: Record<string, SceneDirectorBlueprint> = {
  // =========================================================================
  // CHAPTER 01: Saying Hello & Quick Check-Ins
  // =========================================================================
  // Neighbor (left) & Sakura (right) trade quick morning hello inside apartment elevator cab
  'l1-conv-1': {
    envTheme: 'elevator-lobby',
    blocking: 'standing-tight',
    props: { insideElevator: true },
  },
  // Emma (left) walks into corner cafe where Sakura (right) is waiting in the espresso line
  'l1-conv-2': {
    envTheme: 'cafe-interior',
    blocking: 'counter-chat',
    props: { espressoBar: true },
  },

  // =========================================================================
  // CHAPTER 02: Introducing Yourself & Others
  // =========================================================================
  // Maya (left) & Raju (right) meet Saturday morning at park track near check-in table before run club
  'l2-conv-1': {
    envTheme: 'park-outdoors',
    blocking: 'standing-close',
    props: { runTrack: true, waterStation: true },
  },
  // Raju (left) + Sam (left) & Maya (right) cooling down after run near park water table (3-actor huddle)
  'l2-conv-2': {
    envTheme: 'park-outdoors',
    blocking: 'standing-close',
    props: { runTrack: true, waterStation: true },
  },

  // =========================================================================
  // CHAPTER 03: Active Listening Signals & Buying Time to Think
  // =========================================================================
  // Hannah (left) sits across from Kenji (right) over morning coffee on a rainy morning
  'l3-conv-1': {
    envTheme: 'cafe-interior',
    blocking: 'seated-table',
    props: { rainyOutside: true },
  },
  // Hannah (left) & Kenji (right) step outside office on sunny sidewalk picking a lunch taco spot
  'l3-conv-2': {
    envTheme: 'bakery-street-day',
    blocking: 'standing-walk-talk',
  },

  // =========================================================================
  // CHAPTER 04: Catching Missed Words & Clarifying Meaning
  // =========================================================================
  // Jake (left) & Sabina (right) talking over noisy espresso machine at lunchtime cafe
  'l4-conv-1': {
    envTheme: 'cafe-interior',
    blocking: 'counter-chat',
    props: { espressoBar: true },
  },
  // Jake (left) & Sabina (right) outside the Norris St restaurant that evening before heading home
  'l4-conv-2': {
    envTheme: 'evening-bistro-street',
    blocking: 'standing-close',
  },

  // =========================================================================
  // CHAPTER 05: Casual Requests, Permission & Offering Help
  // =========================================================================
  // Maya (left) is SEATED at packed cafe table with laptop; Wei (right) STANDS asking for an open seat/outlet
  'l5-conv-1': {
    envTheme: 'cafe-interior',
    blocking: 'table-dropby',
    primarySide: 'left',
    props: { laptopOnTable: true },
  },
  // Emma (left) spots Wei (right) arriving in apartment lobby carrying stacked delivery boxes
  'l5-conv-2': {
    envTheme: 'elevator-lobby',
    blocking: 'standing-close',
    props: { deliveryBoxes: true },
  },

  // =========================================================================
  // CHAPTER 06: Likes, Gentle Dislikes & Choosing Options
  // =========================================================================
  // Sam (left) & Minho (right) chatting by the office kitchen counter about tonight's movie
  'l6-conv-1': {
    envTheme: 'office-meeting',
    blocking: 'counter-chat',
    props: { kitchenCounter: true },
  },
  // Sam (left) & Minho (right) walking out for lunch choosing Thai patio vs. sandwiches
  'l6-conv-2': {
    envTheme: 'bakery-street-day',
    blocking: 'standing-walk-talk',
  },

  // =========================================================================
  // CHAPTER 07: Agreeing, Sharing Takes & Soft Disagreement
  // =========================================================================
  // Momo (left) & Ben (right) standing outside glass office conference room before 9 AM meeting
  'l7-conv-1': {
    envTheme: 'office-meeting',
    blocking: 'standing-close',
  },
  // Momo (left) & Ben (right) stepping out of evening movie theater trading takes on the ending
  'l7-conv-2': {
    envTheme: 'evening-bistro-street',
    blocking: 'standing-walk-talk',
    props: { cinemaMarquee: true },
  },

  // =========================================================================
  // CHAPTER 08: Thanking Specifically & Everyday Compliments
  // =========================================================================
  // Jake (left) STANDS dropping off iced latte at Rohan's (right, SEATED) office laptop desk
  'l8-conv-1': {
    envTheme: 'office-meeting',
    blocking: 'desk-dropby',
    primarySide: 'right',
    props: { icedLatte: true },
  },
  // Jake (left) & Rohan (right) standing in a warm neighborhood bakery line trading compliments
  'l8-conv-2': {
    envTheme: 'cafe-interior',
    blocking: 'counter-chat',
    props: { espressoBar: true, bakeryCounter: true },
  },

  // =========================================================================
  // CHAPTER 09: Excuse Me, My Bad & No Worries
  // =========================================================================
  // Jisoo (left) squeezes past Shopper (right) and shopping cart in a narrow grocery aisle
  'l9-conv-1': {
    envTheme: 'grocery-aisle',
    blocking: 'standing-tight',
    props: { shoppingCart: true },
  },
  // Jisoo (left) & Emma (right) seated at sunny corner cafe table for lunch
  'l9-conv-2': {
    envTheme: 'cafe-interior',
    blocking: 'seated-table',
  },

  // =========================================================================
  // CHAPTER 10: Wrapping Up & Saying Goodbye Smoothly
  // =========================================================================
  // Mei (left) & Sam (right) wrapping up an afternoon sidewalk chat outside neighborhood bakery
  'l10-conv-1': {
    envTheme: 'bakery-street-day',
    blocking: 'standing-walk-talk',
  },
  // Mei (left) & Sam (right) saying goodnight outside evening bistro doorway after Friday dinner
  'l10-conv-2': {
    envTheme: 'evening-bistro-street',
    blocking: 'standing-close',
  },

  // =========================================================================
  // CHAPTER 11: Weather & Shared-Moment Icebreakers
  // =========================================================================
  // Hannah (left) about to head out meets Asha (right) stepping into rainy apartment lobby with wet umbrella
  'l11-conv-1': {
    envTheme: 'elevator-lobby',
    blocking: 'standing-close',
    props: { rainyOutside: true },
  },
  // Hannah (left) & Asha (right) next sunny morning in the corner cafe coffee pickup line
  'l11-conv-2': {
    envTheme: 'cafe-interior',
    blocking: 'counter-chat',
    props: { espressoBar: true, bakeryCounter: true },
  },

  // =========================================================================
  // CHAPTER 12: Where You're From & Your Neighborhood
  // =========================================================================
  // Emma (left) & Sakura (right) mingling by the snack table at a Thursday evening campus welcome mixer
  'l12-conv-1': {
    envTheme: 'party-gathering',
    blocking: 'standing-close',
    props: { snackTable: true },
  },
  // Emma (left) & Sakura (right) chatting in the bright campus hallway outside classroom before lecture
  'l12-conv-2': {
    envTheme: 'office-meeting',
    blocking: 'standing-close',
    props: { campusBoard: true },
  },

  // =========================================================================
  // CHAPTER 13: Talking About What You Do
  // =========================================================================
  // Asha (left) & Raju (right) mingling near snack table at Saturday night housewarming party
  'l13-conv-1': {
    envTheme: 'party-gathering',
    blocking: 'standing-close',
    props: { snackTable: true },
  },
  // Sam (left) & Raju (right) bumping into each other in Sunday afternoon cafe line
  'l13-conv-2': {
    envTheme: 'cafe-interior',
    blocking: 'counter-chat',
    props: { espressoBar: true },
  },

  // =========================================================================
  // CHAPTER 14: Weekend Chats & Keeping Small Talk Flowing
  // =========================================================================
  // Hannah (left) & Kenji (right) Friday afternoon in office break room by the coffee machine
  'l14-conv-1': {
    envTheme: 'office-meeting',
    blocking: 'counter-chat',
    props: { kitchenCounter: true },
  },
  // Hannah (left, SEATED) at laptop desk on Monday deadline; Kenji (right) STANDS stopping by
  'l14-conv-2': {
    envTheme: 'office-meeting',
    blocking: 'desk-dropby',
    primarySide: 'left',
  },

  // =========================================================================
  // CHAPTER 15: Spoken Numbers, Clock Time & Time Windows
  // =========================================================================
  // Jake (left) & Sabina (right) standing by apartment front door grabbing jacket before Bus 15
  'l15-conv-1': {
    envTheme: 'home-cozy',
    blocking: 'standing-close',
    props: { apartmentDoorway: true },
  },
  // Jake (left) & Sabina (right) seated at casual cafe table Monday at lunch planning dinner around classes
  'l15-conv-2': {
    envTheme: 'cafe-interior',
    blocking: 'seated-table',
  },

  // =========================================================================
  // CHAPTER 16: Days, Dates & Clarifying Schedules
  // =========================================================================
  // Emma (left) & Wei (right) on Tuesday morning quick hybrid work call (WFH desk <-> Office desk)
  'l16-conv-1': {
    envTheme: 'split-call',
    blocking: 'split-call',
    splitHalves: {
      leftEnv: 'office-desk',
      rightEnv: 'home-desk',
      leftSeated: true,
      rightSeated: true,
    },
  },
  // Emma (left) & Wei (right) chatting in sunlit office morning after group outing, clarifying Friday date
  'l16-conv-2': {
    envTheme: 'office-meeting',
    blocking: 'standing-close',
  },

  // =========================================================================
  // CHAPTER 17: Inviting Someone Out & Swapping Contacts
  // =========================================================================
  // Minho (left) & Sam (right) cooling down Saturday morning in sunny park after run club
  'l17-conv-1': {
    envTheme: 'park-outdoors',
    blocking: 'standing-close',
    props: { runTrack: true, waterStation: true },
  },
  // Minho (left) & Sam (right) seated across corner cafe table during Thursday morning coffee meetup
  'l17-conv-2': {
    envTheme: 'cafe-interior',
    blocking: 'seated-table',
  },

  // =========================================================================
  // CHAPTER 18: Saying Yes, Declining Warmly & Running Late
  // =========================================================================
  // Sam (left) & Momo (right) wrapping up Friday evening outside office/street; Momo takes a rain check
  'l18-conv-1': {
    envTheme: 'evening-bistro-street',
    blocking: 'standing-close',
  },
  // Sunday 6 PM text check-in: Sam (left) seated at ramen table while Momo (right) hurries from train
  'l18-conv-2': {
    envTheme: 'split-call',
    blocking: 'split-call',
    splitHalves: {
      leftEnv: 'ramen-table',
      rightEnv: 'transit-street',
      leftSeated: true,
      rightSeated: false,
    },
  },

  // =========================================================================
  // CHAPTER 19: Talking About Your Family & Close Circle
  // =========================================================================
  // Jake (left) & Rohan (right) relaxing seated over iced coffees Saturday morning at neighborhood cafe
  'l19-conv-1': {
    envTheme: 'cafe-interior',
    blocking: 'seated-table',
  },
  // Jake (left) & Rohan (right) minutes later at the same cafe table talking about roommates & family
  'l19-conv-2': {
    envTheme: 'cafe-interior',
    blocking: 'seated-table',
  },

  // =========================================================================
  // CHAPTER 20: Under One Roof: Check-Ins, Favors & Shared Space
  // =========================================================================
  // Jisoo (left) asks roommate Emma (right) for phone charger near apartment entryway as Emma heads out
  'l20-conv-1': {
    envTheme: 'home-cozy',
    blocking: 'standing-close',
    props: { apartmentDoorway: true },
  },
  // Jisoo (left) returns charger to Emma (right) back at apartment entryway at 8 PM before driving out
  'l20-conv-2': {
    envTheme: 'home-cozy',
    blocking: 'standing-close',
    props: { apartmentDoorway: true },
  },

  // =========================================================================
  // CHAPTER 21: Warmth, Hype & Playful Teasing
  // =========================================================================
  // Mei (left) & Sam (right) Tuesday evening outside neighborhood cafe for pre-interview pep talk
  'l21-conv-1': {
    envTheme: 'evening-bistro-street',
    blocking: 'standing-close',
  },
  // Mei (left) & Sam (right) next evening seated at warm casual diner celebrating after interview
  'l21-conv-2': {
    envTheme: 'restaurant-dining',
    blocking: 'seated-table',
    props: { dinnerTableSet: true },
  },

  // =========================================================================
  // CHAPTER 22: Reading Moods, Needing Space & Making Up
  // =========================================================================
  // Hannah (left) gently checks in on exhausted roommate Asha (right) in their apartment kitchen
  'l22-conv-1': {
    envTheme: 'home-cozy',
    blocking: 'counter-chat',
    props: { kitchenCounter: true },
  },
  // An hour later in the same apartment kitchen, Asha (right) & Hannah (left) make up over chores
  'l22-conv-2': {
    envTheme: 'home-cozy',
    blocking: 'counter-chat',
    props: { kitchenCounter: true },
  },

  // =========================================================================
  // CHAPTER 23: Neighbors, Roommate Boundaries & Deepening Friendships
  // =========================================================================
  // Sakura (left) in 4A meets neighbor Ben (right) in apartment hallway over a misdelivered package
  'l23-conv-1': {
    envTheme: 'elevator-lobby',
    blocking: 'standing-tight',
    props: { apartmentHallway: true, deliveryBoxes: true },
  },
  // Sakura (left) & roommate Emma (right) inside apartment 4A after unpacking boxes
  'l23-conv-2': {
    envTheme: 'home-cozy',
    blocking: 'standing-close',
    props: { deliveryBoxes: true },
  },

  // =========================================================================
  // CHAPTER 24: Dating, Defining Vibes & Relationship Updates
  // =========================================================================
  // Raju (left) & Sara (right) Thursday evening outside cozy neighborhood cafe after book club
  'l24-conv-1': {
    envTheme: 'evening-bistro-street',
    blocking: 'standing-close',
  },
  // Raju (left) & Sam (right) walking home Thursday evening under warm neighborhood streetlamps
  'l24-conv-2': {
    envTheme: 'evening-bistro-street',
    blocking: 'standing-walk-talk',
    props: { walkHomeLamps: true },
  },

  // =========================================================================
  // CHAPTER 25: Daily Routines, Sleep-Ins & Winding Down
  // =========================================================================
  // Sam (left) & sleepy Kenji (right) Friday morning by the office coffee maker
  'l25-conv-1': {
    envTheme: 'office-meeting',
    blocking: 'counter-chat',
    props: { kitchenCounter: true },
  },
  // Hannah (left) checks on Kenji (right) making tea in their apartment kitchen Friday evening
  'l25-conv-2': {
    envTheme: 'home-cozy',
    blocking: 'counter-chat',
    props: { kitchenCounter: true },
  },

  // =========================================================================
  // CHAPTER 26: Chores, Shared Laundry & Home Comfort
  // =========================================================================
  // Sabina (left) & Jake (right) splitting post-dinner kitchen cleanup & shared laundry basket
  'l26-conv-1': {
    envTheme: 'home-cozy',
    blocking: 'counter-chat',
    props: { kitchenCounter: true, laundryBasket: true },
  },
  // Jake (left) & Sabina (right) tidying up cozy living room & checking AC thermostat before bed
  'l26-conv-2': {
    envTheme: 'home-cozy',
    blocking: 'standing-close',
    props: { thermostat: true },
  },

  // =========================================================================
  // CHAPTER 27: Pets & Sidewalk Dog Small Talk
  // =========================================================================
  // Wei (left) stops on sunny cafe sidewalk to meet Sara's (right) cute rescue dog Penny!
  'l27-conv-1': {
    envTheme: 'bakery-street-day',
    blocking: 'standing-close',
    props: { rescueDog: true },
  },
  // Emma (left) walks Wei (right) through cat Milo's pantry food & litter care before her trip
  'l27-conv-2': {
    envTheme: 'home-cozy',
    blocking: 'counter-chat',
    props: { kitchenCounter: true, petCat: true, travelBag: true },
  },

  // =========================================================================
  // CHAPTER 28: Having Friends Over & Cozy Nights In
  // =========================================================================
  // Minho (left) welcomes Sam (right) at the apartment front doorway (shoes off, coat rack, Wi-Fi)
  'l28-conv-1': {
    envTheme: 'home-cozy',
    blocking: 'standing-close',
    props: { apartmentDoorway: true },
  },
  // Minho (left) & Sam (right) relaxing in living room armchairs after Thai takeout & streaming comedy
  'l28-conv-2': {
    envTheme: 'home-cozy',
    blocking: 'seated-lounge',
    props: { watchPartyTv: true, takeoutBoxes: true },
  },

  // =========================================================================
  // CHAPTER 29: Fridge Check, Cooking Together & Simple Recipes
  // =========================================================================
  // Ben (left) steps up to Momo's (right) kitchen island with cutting board & veggies to chop
  'l29-conv-1': {
    envTheme: 'home-cozy',
    blocking: 'counter-chat',
    props: { kitchenCounter: true, cookingStove: true },
  },
  // Leo (left) visits Momo (right) at the stove smelling sizzling garlic skillet pasta
  'l29-conv-2': {
    envTheme: 'home-cozy',
    blocking: 'counter-chat',
    props: { kitchenCounter: true, cookingStove: true },
  },

  // =========================================================================
  // CHAPTER 30: Flavors, Explaining Dishes & Food Restrictions
  // =========================================================================
  // Jake (left) tastes crispy savory pancakes fresh off Rohan's (right) kitchen skillet
  'l30-conv-1': {
    envTheme: 'home-cozy',
    blocking: 'counter-chat',
    props: { kitchenCounter: true, cookingStove: true },
  },
  // Rohan (left) checks in with Alex (right) on allergies/dietary rules before grocery shopping
  'l30-conv-2': {
    envTheme: 'split-call',
    blocking: 'split-call',
    splitHalves: {
      leftEnv: 'home-morning',
      rightEnv: 'office-desk',
      leftSeated: false,
      rightSeated: true,
    },
  },

  // =========================================================================
  // CHAPTER 31: Around the Table, Potlucks & Leftovers
  // =========================================================================
  // Jisoo (left) arrives with roasted veggies dish while host Emma (right) welcomes her at potluck table
  'l31-conv-1': {
    envTheme: 'home-cozy',
    blocking: 'standing-close',
    props: { potluckSpread: true },
  },
  // Emma (left) & Jisoo (right) seated around dinner table after meal packing leftover containers
  'l31-conv-2': {
    envTheme: 'home-cozy',
    blocking: 'seated-table',
    props: { dinnerTableSet: true, toGoBox: true },
  },

  // =========================================================================
  // CHAPTER 32: Hunger, Sleep, Energy & Bathroom Breaks
  // =========================================================================
  // Mei (left) & sleepy Sam (right) in the office at 3 PM deciding to rescue their slump with coffee
  'l32-conv-1': {
    envTheme: 'office-meeting',
    blocking: 'standing-close',
  },
  // Sam (left) & Mei (right) grabbing a cozy neighborhood restaurant table for early dinner
  'l32-conv-2': {
    envTheme: 'restaurant-dining',
    blocking: 'seated-table',
    props: { dinnerTableSet: true },
  },

  // =========================================================================
  // CHAPTER 33: Everyday Aches, Workout Soreness & Minor Bumps
  // =========================================================================
  // Hannah (left) & sore Asha (right) outside their apartment building front stoop/steps Saturday morning
  'l33-conv-1': {
    envTheme: 'bakery-street-day',
    blocking: 'standing-walk-talk',
    props: { apartmentSteps: true },
  },
  // Hannah (left) & Asha (right) sitting on a shaded park bench after Asha's curb stumble & boot blister
  'l33-conv-2': {
    envTheme: 'park-outdoors',
    blocking: 'seated-bench',
  },

  // =========================================================================
  // CHAPTER 34: Colds, Allergies & Taking a Rest Day
  // =========================================================================
  // Sakura (left, SEATED) sneezing at her office laptop desk (with tissue box); Emma (right) STANDS checking in
  'l34-conv-1': {
    envTheme: 'office-meeting',
    blocking: 'desk-dropby',
    primarySide: 'left',
    props: { tissueBox: true },
  },
  // Friday morning text: Sakura (left) resting sick at home sofa with mug/tissues texting Emma (right)
  'l34-conv-2': {
    envTheme: 'split-call',
    blocking: 'split-call',
    splitHalves: {
      leftEnv: 'home-sofa',
      rightEnv: 'cafe-window',
      leftSeated: true,
      rightSeated: false,
    },
    props: { tissueBox: true },
  },

  // =========================================================================
  // CHAPTER 35: Talking About Hobbies & Free Time
  // =========================================================================
  // Sam (left) & Raju (right) seated at sunny window cafe table chatting about hiking, baking & film cameras
  'l35-conv-1': {
    envTheme: 'cafe-interior',
    blocking: 'seated-table',
  },
  // Sam (left) & Raju (right) stepping outside the cafe together on sunny street bonding over running shoes
  'l35-conv-2': {
    envTheme: 'bakery-street-day',
    blocking: 'standing-walk-talk',
  },

  // =========================================================================
  // CHAPTER 36: At the Gym, Fitness Classes & Pickup Sports
  // =========================================================================
  // Gymgoer (left, SEATED) resting on weight bench with dumbbells; Kenji (right) STANDS asking to work in
  'l36-conv-1': {
    envTheme: 'gym-weight-room',
    blocking: 'table-dropby',
    primarySide: 'left',
  },
  // Hannah (left) & Kenji (right) standing courtside at the indoor rec center pickleball court
  'l36-conv-2': {
    envTheme: 'rec-court',
    blocking: 'standing-close',
  },

  // =========================================================================
  // CHAPTER 37: Game Nights & Watching Sports Together
  // =========================================================================
  // Jake (left, SEATED) watching basketball game on TV at apartment; Sabina (right) arrives STANDING with snacks
  'l37-conv-1': {
    envTheme: 'home-cozy',
    blocking: 'table-dropby',
    primarySide: 'left',
    props: { watchPartyTv: true },
  },
  // Jake (left) & Sabina (right) seated around coffee table playing a fast practice round of cards
  'l37-conv-2': {
    envTheme: 'home-cozy',
    blocking: 'seated-lounge',
    props: { cardGameDeck: true },
  },

  // =========================================================================
  // CHAPTER 38: Movies, Concerts & Local Weekend Events
  // =========================================================================
  // Emma (left) & Wei (right) inside crowded downtown music venue before opener starts (stage glow & merch booth)
  'l38-conv-1': {
    envTheme: 'concert-venue',
    blocking: 'standing-tight',
  },
  // Moviegoer (left, SEATED) in Row G velvet cinema seat; Wei (right) STANDS in aisle resolving seat mix-up
  'l38-conv-2': {
    envTheme: 'cinema-theater',
    blocking: 'table-dropby',
    primarySide: 'left',
  },

  // =========================================================================
  // CHAPTER 39: Birthdays, Big Milestones & Giving Gifts
  // =========================================================================
  // Sam (left) & Minho (right) seated at candlelit neighborhood restaurant celebrating engagement & promotion
  'l39-conv-1': {
    envTheme: 'restaurant-dining',
    blocking: 'seated-table',
    props: { dinnerTableSet: true },
  },
  // Sam (left) in new apartment welcomes Minho (right) arriving with a housewarming gift bag
  'l39-conv-2': {
    envTheme: 'home-cozy',
    blocking: 'standing-close',
    props: { giftBag: true, deliveryBoxes: true },
  },

  // =========================================================================
  // CHAPTER 40: House Parties, Mingling & Holiday Gatherings
  // =========================================================================
  // Sam (left) & Momo (right) mingling by the drink cooler at Maya's crowded evening birthday potluck
  'l40-conv-1': {
    envTheme: 'party-gathering',
    blocking: 'standing-close',
    props: { partyCooler: true, snackTable: true },
  },
  // Sam (left) & Momo (right) seated cozily in November living room planning Friendsgiving dessert & leftovers
  'l40-conv-2': {
    envTheme: 'home-cozy',
    blocking: 'seated-lounge',
  },

  // =========================================================================
  // CHAPTER 41: Sympathy, Loss & Showing Up for Friends
  // =========================================================================
  // Jake (left) packing weekender bag in quiet evening apartment; Rohan (right) stops by to support him
  'l41-conv-1': {
    envTheme: 'home-cozy',
    blocking: 'standing-close',
    props: { travelBag: true },
  },
  // A week later check-in text: Jake (left) resting at home evening; Rohan (right) heading over with dinner
  'l41-conv-2': {
    envTheme: 'split-call',
    blocking: 'split-call',
    splitHalves: {
      leftEnv: 'home-evening',
      rightEnv: 'home-morning',
      leftSeated: true,
      rightSeated: false,
    },
  },

  // =========================================================================
  // CHAPTER 42: Coffee Shops, Bakeries & Drive-Thrus
  // =========================================================================
  // Barista (left, BEHIND espresso counter) serves Jisoo (right, IN FRONT) ordering iced oat latte & banana bread
  'l42-conv-1': {
    envTheme: 'cafe-interior',
    blocking: 'service-counter',
    primarySide: 'left',
    props: { espressoBar: true, bakeryCounter: true },
  },
  // Crew Member (left, AT drive-thru pickup window) takes Jisoo's (right) cold brew order at drive-thru lane
  'l42-conv-2': {
    envTheme: 'drive-thru-lane',
    blocking: 'service-counter',
    primarySide: 'left',
  },

  // =========================================================================
  // CHAPTER 43: Fast-Casual Counters, Takeout & Delivery Apps
  // =========================================================================
  // Counter Staff (left, BEHIND grain-bowl prep line) builds Mei's (right) custom lunch bowl
  'l43-conv-1': {
    envTheme: 'fast-casual-counter',
    blocking: 'service-counter',
    primarySide: 'left',
    props: { grainBowlLine: true },
  },
  // Cashier (left, BEHIND register/pickup counter) hands Mei (right) mobile order & adds missing chips
  'l43-conv-2': {
    envTheme: 'fast-casual-counter',
    blocking: 'service-counter',
    primarySide: 'left',
    props: { pickupShelf: true },
  },

  // =========================================================================
  // CHAPTER 44: Host Stands, Waitlists & Getting Seated
  // =========================================================================
  // Host (left, BEHIND wooden bistro host stand) puts walk-in Asha (right) on 15-min patio text waitlist
  'l44-conv-1': {
    envTheme: 'restaurant-dining',
    blocking: 'service-counter',
    primarySide: 'left',
    props: { hostPodium: true },
  },
  // Host (left, BEHIND host stand) checks in Asha's (right) 7:00 reservation and offers a corner booth
  'l44-conv-2': {
    envTheme: 'restaurant-dining',
    blocking: 'service-counter',
    primarySide: 'left',
    props: { hostPodium: true },
  },

  // =========================================================================
  // CHAPTER 45: Ordering at a Sit-Down Restaurant
  // =========================================================================
  // Server (left, STANDING tableside) takes appetizer & entree order from Raju (right, SEATED at bistro table)
  'l45-conv-1': {
    envTheme: 'restaurant-dining',
    blocking: 'table-service',
    primarySide: 'left',
    props: { dinnerTableSet: true },
  },
  // Server (left, STANDING tableside) confirms zero peanuts/sesame & swaps sweet potato fries for Raju (right, SEATED)
  'l45-conv-2': {
    envTheme: 'restaurant-dining',
    blocking: 'table-service',
    primarySide: 'left',
    props: { dinnerTableSet: true },
  },

  // =========================================================================
  // CHAPTER 46: Mid-Meal Check-Ins, Order Fixes, Splitting & Tipping
  // =========================================================================
  // Server (left, STANDING tableside) checks in at neighborhood grill; Raju (right, SEATED) kindly fixes wrong dish
  'l46-conv-1': {
    envTheme: 'restaurant-dining',
    blocking: 'table-service',
    primarySide: 'left',
    props: { dinnerTableSet: true },
  },
  // Server (left, STANDING tableside) brings to-go box & splits check evenly for Raju (right, SEATED)
  'l46-conv-2': {
    envTheme: 'restaurant-dining',
    blocking: 'table-service',
    primarySide: 'left',
    props: { dinnerTableSet: true, toGoBox: true },
  },
};
