import type { SceneDirectorBlueprint } from './chapterScenes01To46';
// Reviewed staging approximations. Exact retail, salon, pub and messaging assets
// remain explicit in the per-scene pending checklist.
export const CHAPTER_SCENES_47_TO_56:Record<string,SceneDirectorBlueprint> = {
  'l47-conv-1': {"envTheme":"evening-bistro-street","blocking":"service-counter","primarySide":"left"},
  'l47-conv-2': {"envTheme":"evening-bistro-street","blocking":"service-counter","primarySide":"left"},
  'l48-conv-1': {"envTheme":"clinic-store","blocking":"standing-close"},
  'l48-conv-2': {"envTheme":"split-call","blocking":"split-call","splitHalves":{"leftEnv":"home-sofa","rightEnv":"transit-street","leftSeated":true,"rightSeated":false}},
  'l49-conv-1': {"envTheme":"grocery-aisle","blocking":"service-counter","primarySide":"left"},
  'l49-conv-2': {"envTheme":"grocery-aisle","blocking":"service-counter","primarySide":"left"},
  'l50-conv-1': {"envTheme":"clinic-store","blocking":"standing-close"},
  'l50-conv-2': {"envTheme":"clinic-store","blocking":"standing-close"},
  'l51-conv-1': {"envTheme":"clinic-store","blocking":"service-counter","primarySide":"left"},
  'l51-conv-2': {"envTheme":"clinic-store","blocking":"service-counter","primarySide":"left","props":{"deliveryBoxes":true}},
  'l52-conv-1': {"envTheme":"clinic-store","blocking":"table-dropby","primarySide":"right"},
  'l52-conv-2': {"envTheme":"clinic-store","blocking":"table-dropby","primarySide":"right"},
  'l53-conv-1': {"envTheme":"bakery-street-day","blocking":"service-counter","primarySide":"left"},
  'l53-conv-2': {"envTheme":"restaurant-dining","blocking":"seated-table","props":{"dinnerTableSet":true}},
  'l54-conv-1': {"envTheme":"office-meeting","blocking":"seated-table"},
  'l54-conv-2': {"envTheme":"split-call","blocking":"split-call","splitHalves":{"leftEnv":"office-desk","rightEnv":"home-sofa","leftSeated":true,"rightSeated":true}},
  'l55-conv-1': {"envTheme":"cafe-interior","blocking":"service-counter","primarySide":"left","props":{"espressoBar":true}},
  'l55-conv-2': {"envTheme":"split-call","blocking":"split-call","splitHalves":{"leftEnv":"office-desk","rightEnv":"transit-street","leftSeated":true,"rightSeated":false}},
  'l56-conv-1': {"envTheme":"home-cozy","blocking":"standing-close","props":{"laundryBasket":true}},
  'l56-conv-2': {"envTheme":"office-meeting","blocking":"seated-table"},
};
