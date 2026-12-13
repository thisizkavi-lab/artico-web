import type { SceneDirectorBlueprint } from './chapterScenes01To46';
// Individually directed staging; dedicated scene sets render relevant objects.
// Phone/text interactions and detailed gestures remain in the pending checklist.
export const CHAPTER_SCENES_47_TO_56:Record<string,SceneDirectorBlueprint> = {
  'l47-conv-1': {"envTheme":"evening-bistro-street","blocking":"service-counter","primarySide":"left","setKind":"pub"},
  'l47-conv-2': {"envTheme":"evening-bistro-street","blocking":"service-counter","primarySide":"left","setKind":"pub"},
  'l48-conv-1': {"envTheme":"clinic-store","blocking":"standing-close","setKind":"home-goods"},
  'l48-conv-2': {"envTheme":"split-call","blocking":"split-call","splitHalves":{"leftEnv":"home-sofa","rightEnv":"transit-street","leftSeated":true,"rightSeated":false}},
  'l49-conv-1': {"envTheme":"grocery-aisle","blocking":"service-counter","primarySide":"left","setKind":"deli"},
  'l49-conv-2': {"envTheme":"grocery-aisle","blocking":"service-counter","primarySide":"left","setKind":"checkout"},
  'l50-conv-1': {"envTheme":"clinic-store","blocking":"standing-close","setKind":"fitting-room"},
  'l50-conv-2': {"envTheme":"clinic-store","blocking":"standing-close","setKind":"shoe-store"},
  'l51-conv-1': {"envTheme":"clinic-store","blocking":"service-counter","primarySide":"left","setKind":"clothing-return"},
  'l51-conv-2': {"envTheme":"clinic-store","blocking":"service-counter","primarySide":"left","props":{"deliveryBoxes":true},"setKind":"parcel-counter"},
  'l52-conv-1': {"envTheme":"clinic-store","blocking":"table-dropby","primarySide":"right","setKind":"hair-salon"},
  'l52-conv-2': {"envTheme":"clinic-store","blocking":"table-dropby","primarySide":"right","setKind":"hair-salon"},
  'l53-conv-1': {"envTheme":"bakery-street-day","blocking":"service-counter","primarySide":"left","setKind":"market-stall"},
  'l53-conv-2': {"envTheme":"restaurant-dining","blocking":"seated-table","props":{"dinnerTableSet":true}},
  'l54-conv-1': {"envTheme":"office-meeting","blocking":"seated-table","setKind":"bank"},
  'l54-conv-2': {"envTheme":"split-call","blocking":"split-call","splitHalves":{"leftEnv":"office-desk","rightEnv":"home-sofa","leftSeated":true,"rightSeated":true}},
  'l55-conv-1': {"envTheme":"cafe-interior","blocking":"service-counter","primarySide":"left","props":{"espressoBar":true}},
  'l55-conv-2': {"envTheme":"split-call","blocking":"split-call","splitHalves":{"leftEnv":"office-desk","rightEnv":"transit-street","leftSeated":true,"rightSeated":false}},
  'l56-conv-1': {"envTheme":"home-cozy","blocking":"standing-close","props":{"laundryBasket":true},"setKind":"apartment-tour"},
  'l56-conv-2': {"envTheme":"office-meeting","blocking":"seated-table","setKind":"leasing"},
};
