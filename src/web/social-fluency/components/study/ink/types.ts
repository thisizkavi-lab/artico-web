// Reusable exposure-sheet director for the TED-Ed hand-inked 2D vignette stage.
// Every sample is deterministic from (staging, turn, timeSec, reducedMotion):
// jumping straight to line 4, pausing, or replaying a line never depends on prior state.

export type Room =
  | 'lift' | 'cafe' | 'seated' | 'lunch' | 'grocery' | 'iced'
  | 'dinner' | 'office' | 'coffee' | 'seminar' | 'ramen' | 'desk' | 'desk_right' | 'street'
  | 'street_evening' | 'cafe_mixed' | 'market'
  | 'park' | 'lobby' | 'lobby_rain' | 'breakroom' | 'hallway' | 'party'
  | 'apartment' | 'apartment_table' | 'kitchen' | 'diner' | 'gym' | 'venue'
  | 'store' | 'clinic' | 'clinic_mixed' | 'transit' | 'salon' | 'salon_mixed_l' | 'salon_mixed_r'
  | 'desk_lobby' | 'campus' | 'campus_seat' | 'office_stand'
  | 'bistro_server_l' | 'bistro_server_r'
  | 'phone_split' | 'video_split'
  | 'bookstore' | 'patio' | 'patio_table';

export type DrawnOverride = 'drawn' | 'drawn-seated' | null;

export interface WordTiming {
  word: string;
  startSec: number;
  endSec: number;
}

export interface Track {
  durationSec: number;
  voiceStartSec: number;
  voiceEndSec: number;
  words?: WordTiming[];
  track24fps: { t: number; viseme: string; jaw: number }[];
}

export type Pose =
  | 'wait' | 'explain' | 'stride' | 'land' | 'listen' | 'warm'
  | 'wave' | 'wave_mid' | 'pass' | 'lean' | 'pocket' | 'ask' | 'busy' | 'queue' | 'turn'
  | 'think' | 'notice' | 'offer' | 'rest' | 'cup'
  | 'settle' | 'hesitate' | 'soften' | 'sheepish' | 'sakura_reach'
  | 'emma_seat_listen' | 'emma_seat_ask' | 'emma_seat_cup'
  | 'emma_seat_left_reassure' | 'emma_seat_left_listen'
  | 'jisoo_bag_bump' | 'jisoo_apologize' | 'jisoo_listen' | 'jisoo_yield'
  | 'wei_listen' | 'wei_wraps' | 'wei_good_news' | 'wei_appreciate'
  | 'sam_seat_listen' | 'sam_seat_ask' | 'sam_seat_realize' | 'sam_seat_reassure'
  | 'sam_seat_left_listen' | 'sam_seat_left_ask'
  | 'raju_seat_listen' | 'raju_seat_search' | 'raju_seat_snap' | 'raju_seat_explain'
  | 'hannah_seat_listen' | 'hannah_seat_story' | 'hannah_seat_ask' | 'hannah_seat_reassure'
  | 'hannah_seat_left_listen' | 'hannah_seat_left_story' | 'hannah_seat_left_ask' | 'hannah_seat_left_reassure'
  | 'kenji_seat_listen' | 'kenji_seat_think' | 'kenji_seat_explain' | 'kenji_seat_reassure'
  | 'kenji_seat_right_listen' | 'kenji_seat_right_think' | 'kenji_seat_right_explain' | 'kenji_seat_right_reassure'
  | 'hannah_stand_listen' | 'hannah_stand_ask' | 'hannah_stand_hip' | 'hannah_stand_warm'
  | 'hannah_stand_left_listen' | 'hannah_stand_left_ask' | 'hannah_stand_left_hip' | 'hannah_stand_left_warm'
  | 'kenji_stand_listen' | 'kenji_stand_think' | 'kenji_stand_explain' | 'kenji_stand_mug'
  | 'kenji_stand_right_listen' | 'kenji_stand_right_think' | 'kenji_stand_right_explain' | 'kenji_stand_right_mug'
  | 'raju_stand_listen' | 'raju_stand_wave' | 'raju_stand_explain' | 'raju_stand_warm'
  | 'raju_stand_r_listen' | 'raju_stand_r_wave' | 'raju_stand_r_explain' | 'raju_stand_r_warm'
  | 'sam_stand_listen' | 'sam_stand_ask' | 'sam_stand_gesture' | 'sam_stand_warm'
  | 'sam_stand_r_listen' | 'sam_stand_r_ask' | 'sam_stand_r_gesture' | 'sam_stand_r_warm'
  | 'asha_stand_listen' | 'asha_stand_ask' | 'asha_stand_warm' | 'asha_stand_umbrella'
  | 'asha_stand_r_listen' | 'asha_stand_r_ask' | 'asha_stand_r_warm' | 'asha_stand_r_umbrella'
  | 'asha_seat_listen' | 'asha_seat_point' | 'asha_seat_ask' | 'asha_seat_warm'
  | 'asha_seat_r_listen' | 'asha_seat_r_point' | 'asha_seat_r_ask' | 'asha_seat_r_warm'
  | 'wei_stand_listen' | 'wei_stand_ask' | 'wei_stand_boxes_hold' | 'wei_stand_boxes_thanks'
  | 'wei_stand_r_listen' | 'wei_stand_r_ask' | 'wei_stand_r_boxes_hold' | 'wei_stand_r_boxes_thanks'
  | 'jake_stand_listen' | 'jake_stand_explain' | 'jake_stand_iced_coffee' | 'jake_stand_watch'
  | 'jake_stand_r_listen' | 'jake_stand_r_explain' | 'jake_stand_r_iced_coffee' | 'jake_stand_r_watch'
  | 'jake_seat_listen' | 'jake_seat_ask' | 'jake_seat_explain' | 'jake_seat_warm'
  | 'jake_seat_r_listen' | 'jake_seat_r_ask' | 'jake_seat_r_explain' | 'jake_seat_r_warm'
  | 'sabina_stand_listen' | 'sabina_stand_clarify' | 'sabina_stand_ask' | 'sabina_stand_warm'
  | 'sabina_stand_r_listen' | 'sabina_stand_r_clarify' | 'sabina_stand_r_ask' | 'sabina_stand_r_warm'
  | 'sabina_seat_listen' | 'sabina_seat_ask' | 'sabina_seat_suggest' | 'sabina_seat_warm'
  | 'sabina_seat_r_listen' | 'sabina_seat_r_ask' | 'sabina_seat_r_suggest' | 'sabina_seat_r_warm'
  | 'minho_stand_listen' | 'minho_stand_not_huge' | 'minho_stand_enthuse' | 'minho_stand_easy'
  | 'minho_stand_r_listen' | 'minho_stand_r_not_huge' | 'minho_stand_r_enthuse' | 'minho_stand_r_easy'
  | 'momo_stand_listen' | 'momo_stand_tired' | 'momo_stand_ask' | 'momo_stand_warm'
  | 'momo_stand_r_listen' | 'momo_stand_r_tired' | 'momo_stand_r_ask' | 'momo_stand_r_warm'
  | 'rohan_stand_listen' | 'rohan_stand_modest' | 'rohan_stand_explain' | 'rohan_stand_warm'
  | 'rohan_stand_r_listen' | 'rohan_stand_r_modest' | 'rohan_stand_r_explain' | 'rohan_stand_r_warm'
  | 'rohan_seat_listen' | 'rohan_seat_surprised_thanks' | 'rohan_seat_reach' | 'rohan_seat_appreciate'
  | 'rohan_seat_r_listen' | 'rohan_seat_r_surprised_thanks' | 'rohan_seat_r_reach' | 'rohan_seat_r_appreciate'
  | 'jisoo_stand_listen' | 'jisoo_stand_sneak_past' | 'jisoo_stand_point_glove' | 'jisoo_stand_warm'
  | 'jisoo_stand_r_listen' | 'jisoo_stand_r_sneak_past' | 'jisoo_stand_r_point_glove' | 'jisoo_stand_r_warm'
  | 'shopper_stand_basket' | 'shopper_stand_yield' | 'shopper_stand_surprised' | 'shopper_stand_thank'
  | 'shopper_stand_r_basket' | 'shopper_stand_r_yield' | 'shopper_stand_r_surprised' | 'shopper_stand_r_thank'
  | 'mei_stand_listen' | 'mei_stand_wrap_up' | 'mei_stand_wave' | 'mei_stand_head_out'
  | 'mei_stand_r_listen' | 'mei_stand_r_wrap_up' | 'mei_stand_r_wave' | 'mei_stand_r_head_out'
  // Bilateral flipX counterparts for legacy 1-sided sheets
  | 'senior_stand_wait' | 'senior_stand_explain'
  | 'emma_stand_l_wave' | 'emma_stand_l_pocket' | 'emma_stand_l_lean' | 'emma_stand_l_ask' | 'emma_stand_l_busy'
  | 'emma_stand_box_hold' | 'emma_stand_box_door'
  | 'sakura_stand_r_stride' | 'sakura_stand_r_land' | 'sakura_stand_r_queue' | 'sakura_stand_r_listen'
  | 'sakura_stand_r_warm' | 'sakura_stand_r_hesitate' | 'sakura_stand_r_soften' | 'sakura_stand_r_sheepish'
  | 'sakura_seat_r_think' | 'sakura_seat_r_notice' | 'sakura_seat_r_rest' | 'sakura_seat_r_cup'
  | 'emma_seat_left_ask' | 'emma_seat_left_cup'
  | 'jisoo_seat_l_bag_bump' | 'jisoo_seat_l_apologize' | 'jisoo_seat_l_listen' | 'jisoo_seat_l_yield'
  | 'wei_seat_r_listen' | 'wei_seat_r_wraps' | 'wei_seat_r_good_news' | 'wei_seat_r_appreciate'
  | 'sam_seat_left_realize' | 'sam_seat_left_reassure'
  | 'raju_seat_r_listen' | 'raju_seat_r_search' | 'raju_seat_r_snap' | 'raju_seat_r_explain'
  | 'minho_seat_listen' | 'minho_seat_ask' | 'minho_seat_enthuse' | 'minho_seat_warm'
  | 'minho_seat_r_listen' | 'minho_seat_r_ask' | 'minho_seat_r_enthuse' | 'minho_seat_r_warm'
  | 'momo_seat_listen' | 'momo_seat_tired' | 'momo_seat_ask' | 'momo_seat_warm'
  | 'momo_seat_r_listen' | 'momo_seat_r_tired' | 'momo_seat_r_ask' | 'momo_seat_r_warm'
  | 'mei_seat_listen' | 'mei_seat_clarify' | 'mei_seat_explain' | 'mei_seat_warm'
  | 'mei_seat_r_listen' | 'mei_seat_r_clarify' | 'mei_seat_r_explain' | 'mei_seat_r_warm'
  | 'sara_stand_listen' | 'sara_stand_ask' | 'sara_stand_warm' | 'sara_stand_dog'
  | 'sara_stand_r_listen' | 'sara_stand_r_ask' | 'sara_stand_r_warm' | 'sara_stand_r_dog'
  | 'luke_stand_listen' | 'luke_stand_explain' | 'luke_stand_ask' | 'luke_stand_warm'
  | 'luke_stand_r_listen' | 'luke_stand_r_explain' | 'luke_stand_r_ask' | 'luke_stand_r_warm'
  | 'staff_stand_listen' | 'staff_stand_welcome' | 'staff_stand_explain' | 'staff_stand_warm'
  | 'staff_stand_r_listen' | 'staff_stand_r_welcome' | 'staff_stand_r_explain' | 'staff_stand_r_warm'
  | 'agent_stand_listen' | 'agent_stand_check' | 'agent_stand_direct' | 'agent_stand_warm'
  | 'agent_stand_r_listen' | 'agent_stand_r_check' | 'agent_stand_r_direct' | 'agent_stand_r_warm'
  | 'clinician_stand_listen' | 'clinician_stand_ask' | 'clinician_stand_explain' | 'clinician_stand_warm'
  | 'clinician_stand_r_listen' | 'clinician_stand_r_ask' | 'clinician_stand_r_explain' | 'clinician_stand_r_warm'
  | 'senior_seat_listen' | 'senior_seat_ask' | 'senior_seat_explain' | 'senior_seat_warm'
  | 'senior_seat_r_listen' | 'senior_seat_r_ask' | 'senior_seat_r_explain' | 'senior_seat_r_warm';

export type Look = 'normal' | 'blink' | 'up' | 'down' | 'left' | 'right';
export type Shot = 'wide' | 'two' | 'near' | 'closeup';

export interface Beat {
  left: Pose;
  mid?: Pose;
  right: Pose;
  eyesL: Look;
  eyesM?: Look;
  eyesR: Look;
  shot: Shot;
  listenerViseme?: string;
  cupLeftHeld: boolean;
  cupRightHeld: boolean;
  bagPlanted: boolean;
  glassBumped: boolean;
  liftArriving: boolean;
}

export type Span<T> = readonly [startSec: number, endSec: number, value: T];

export interface TurnDirection {
  shot: Shot;
  base: readonly [left: Pose, right: Pose];
  baseMid?: Pose;
  reducedBase?: readonly [left: Pose, right: Pose];
  reducedBaseMid?: Pose;
  posesL?: readonly Span<Pose>[];
  posesM?: readonly Span<Pose>[];
  posesR?: readonly Span<Pose>[];
  eyesL?: readonly Span<Look>[];
  eyesM?: readonly Span<Look>[];
  eyesR?: readonly Span<Look>[];
  listenerMouth?: readonly Span<string>[];
  glassBumped?: readonly [number, number];
  liftArrivingAfter?: number;
}

export type CallSurface = 'office' | 'home' | 'kitchen' | 'none';

export interface SplitPanelConfig {
  bg: string;
  anchorX?: number;
  surface?: CallSurface;
  dusk?: boolean;
  weakSignal?: boolean;
  weakSignalTurns?: readonly number[];
  mutedTurn?: number;
  sinkLeak?: boolean;
  resumeUpload?: boolean;
}

export interface SplitCallConfig {
  left: SplitPanelConfig;
  right: SplitPanelConfig;
  screenShareFromTurn?: number;
}

export type SceneMood = 'evening' | 'storm' | 'cinema';

export type ScenePropTag =
  // Seating, cafe, living-room, gym, transit & architecture
  | 'cafe_chairs_outlet'
  | 'entry_chair_coat'
  | 'coffee_table_pasta_shelf'
  | 'weight_bench'
  | 'gym_bag_paddle'
  | 'park_bench_tote'
  | 'theater_seats'
  | 'drive_thru_speaker'
  | 'car_interior'
  | 'living_couch'
  | 'overhead_bin'
  // Wall displays, paint patches, counters & desks
  | 'q2_slides_screen'
  | 'q2_qa_slides_screen'
  | 'neon_lime_wall_patch'
  | 'lobby_door_ajar'
  | 'wall_thermostat'
  | 'hall_laundry_door'
  | 'desk_tissue_box'
  | 'cafe_music_notes'
  | 'campus_notes_bench'
  | 'exam_turnin_desk'
  | 'pickup_counter_pos'
  | 'cafe_refund_counter'
  | 'gas_register_counter'
  | 'hotel_checkin_counter'
  | 'bowl_counter'
  | 'takeout_counter'
  | 'kitchen_compost_counter'
  | 'kitchen_prep_board'
  | 'kitchen_skillet_stove'
  | 'kitchen_pancake_plate'
  | 'kitchen_potluck_counter'
  | 'grocery_chips_counter'
  | 'breakroom_carafe'
  | 'market_craft_booth'
  | 'retail_checkout_bags'
  | 'clothes_rack_shoes'
  | 'retail_return_sweater'
  | 'ups_return_counter'
  | 'airport_checkin_counter'
  | 'airport_border_counter'
  | 'airport_gate_counter'
  | 'baggage_claim_counter'
  | 'pharmacy_counter'
  | 'clinic_insurance_counter'
  | 'dmv_docs_counter'
  | 'movein_keys_counter'
  // Tabletop hero overrides, laptop overlays & shared table props
  | 'table_hot_tea'
  | 'table_bistro_steak'
  | 'table_bistro_check'
  | 'table_taco_check'
  | 'table_dinner_ring'
  | 'table_leftovers_clear'
  | 'table_playing_cards'
  | 'table_blue_book_rubric'
  | 'table_streaming_tablet'
  | 'table_phone_center'
  | 'diner_email_phone'
  | 'diner_refill_glasses'
  | 'desk_laptop_perms'
  | 'desk_laptop_calendar'
  | 'office_laptop_invoice'
  | 'office_laptop_slide4'
  // Grounded bags, luggage, boxes, snacks, umbrellas & held story props
  | 'moving_boxes_stack'
  | 'moving_boxes_router'
  | 'takeout_dinner_bag'
  | 'luggage_suitcase'
  | 'uber_suitcase_trunk'
  | 'weekend_duffel'
  | 'backpack_left'
  | 'backpack_right'
  | 'carry_on_right'
  | 'party_cooler'
  | 'party_snack_table'
  | 'snapped_umbrella'
  | 'delivery_box_handoff'
  | 'gift_bag_handoff'
  | 'paint_can_bag'
  | 'charger_tote'
  | 'stapler_right'
  | 'ankle_brace_clinic'
  | 'hand_mirror_right'
  | 'grab_shoes_radar'
  | 'forwarding_note'
  | 'phone_left'
  | 'phone_right'
  | 'insurance_photo_pair'
  | 'walk_pastry_coldbrew'
  | 'walk_iced_pair'
  | 'walk_hot_coffee_pair';

export interface StagingSpec {
  id: string;
  blockId: string;
  room: Room;
  cast: readonly [leftCharacter: string, rightCharacter: string] | readonly [leftCharacter: string, midCharacter: string, rightCharacter: string];
  atlases: readonly string[];
  splitCall?: SplitCallConfig;
  mood?: SceneMood;
  props?: readonly ScenePropTag[];
  turns: Record<number, TurnDirection>;
}

export const INF = Number.POSITIVE_INFINITY;
