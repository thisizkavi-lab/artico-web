/**
 * Modular 3D Environment Sets, Lighting, Personalized Props & Situation-Adaptive Blocking Director.
 *
 * Uses 100% pooled unit geometries & cached materials (`geoMatPool.ts`) for ultra-fast
 * browser rendering, and prioritizes hand-directed per-scene blueprints
 * (`chapterScenes01To46.ts`) for Chapters 1 through 46 (all 92 scenes) with
 * smart heuristic fallback for Chapters 47 through 145.
 */
import * as THREE from 'three';
import type { BackdropTheme } from '../StageCharacters';
import {
  CHAPTER_SCENES_01_TO_46,
  type SplitHalfPreset,
} from './chapterScenes01To46';
import { CHAPTER_SCENES_47_TO_56 } from './chapterScenes47To56';
import { CHAPTER_SCENES_57_TO_70 } from './chapterScenes57To70';
import { CHAPTER_SCENES_71_TO_85 } from './chapterScenes71To85';
import { CHAPTER_SCENES_86_TO_100 } from './chapterScenes86To100';
import { CHAPTER_SCENES_101_TO_115 } from './chapterScenes101To115';
import { CHAPTER_SCENES_116_TO_145 } from './chapterScenes116To145';
import { remoteSceneMedium } from './sceneMedium';
import { buildSpecificSet, buildRemoteCommunication, type SceneSetKind } from './sceneSpecificSets';
import {
  buildCardGameProp,
  buildCinemaTheaterEnv,
  buildConcertVenueEnv,
  buildDriveThruLaneEnv,
  buildFastCasualCounterEnv,
  buildGiftBagProp,
  buildGroceryAisleEnv,
  buildGymWeightRoomEnv,
  buildLaundryBasketProp,
  buildPartyCoolerProp,
  buildPetCatProp,
  buildPotluckSpreadProp,
  buildRecCourtEnv,
  buildRescueDogProp,
  buildRestaurantDiningEnv,
  buildServiceCounterFurniture,
  buildSplitCallEnv,
  buildTablesideDinnerSet,
  buildTakeoutBoxesProp,
  buildTissueBoxProp,
  buildTravelBagProp,
  buildWatchPartyTvProp,
} from './environments3dExtras';
import {
  addPooledBox,
  addPooledCone,
  addPooledCyl,
  addPooledHemi,
  addPooledPlane,
  addPooledSphere,
  getPooledStdMat,
} from './geoMatPool';

export type ExtendedEnvTheme =
  | BackdropTheme
  | 'party-gathering'
  | 'halloween-evening'
  | 'grocery-aisle'
  | 'gym-weight-room'
  | 'rec-court'
  | 'concert-venue'
  | 'cinema-theater'
  | 'restaurant-dining'
  | 'fast-casual-counter'
  | 'drive-thru-lane'
  | 'split-call';

export type BlockingMode =
  | 'standing-close'
  | 'standing-tight'
  | 'standing-walk-talk'
  | 'counter-chat'
  | 'service-counter'
  | 'desk-dropby'
  | 'table-dropby'
  | 'table-service'
  | 'seated-table'
  | 'seated-lounge'
  | 'seated-bench'
  | 'split-call';

export type ActorPoseKind3D =
  | 'standing'
  | 'standing-open'
  | 'seated-table'
  | 'seated-desk'
  | 'seated-lounge';

export interface ActorSlot3D {
  x: number;
  z: number;
  rotY: number;
  poseKind: ActorPoseKind3D;
  mirrorPose: boolean;
}

export interface StoryProps3D {
  insideElevator: boolean;
  apartmentHallway: boolean;
  apartmentSteps: boolean;
  deliveryBoxes: boolean;
  rainyOutside: boolean;
  kitchenCounter: boolean;
  cookingStove: boolean;
  apartmentDoorway: boolean;
  espressoBar: boolean;
  bakeryCounter: boolean;
  icedLatte: boolean;
  activeLeak: boolean;
  dmvWindowFour: boolean;
  examSubmission: boolean;
  waterStation: boolean;
  runTrack: boolean;
  shoppingCart: boolean;
  cinemaMarquee: boolean;
  tissueBox: boolean;
  rescueDog: boolean;
  petCat: boolean;
  watchPartyTv: boolean;
  cardGameDeck: boolean;
  giftBag: boolean;
  partyCooler: boolean;
  snackTable: boolean;
  travelBag: boolean;
  dinnerTableSet: boolean;
  toGoBox: boolean;
  hostPodium: boolean;
  grainBowlLine: boolean;
  pickupShelf: boolean;
  takeoutBoxes: boolean;
  laundryBasket: boolean;
  thermostat: boolean;
  laptopOnTable: boolean;
  potluckSpread: boolean;
  campusBoard: boolean;
  walkHomeLamps: boolean;
}

export interface StageDirectorPlan {
  envTheme: ExtendedEnvTheme;
  setKind?: SceneSetKind;
  sceneId?: string;
  remoteMedium?: 'phone'|'video';
  blocking: BlockingMode;
  deskOwnerSide: 'left' | 'right';
  splitHalves?: {
    leftEnv: SplitHalfPreset;
    rightEnv: SplitHalfPreset;
    leftSeated?: boolean;
    rightSeated?: boolean;
  };
  storyProps: StoryProps3D;
  storySignature: string;
  leftSlots: ActorSlot3D[];
  rightSlots: ActorSlot3D[];
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  fov: number;
  skyColor: string;
}

function makeEmptyStoryProps(): StoryProps3D {
  return {
    insideElevator: false,
    apartmentHallway: false,
    apartmentSteps: false,
    deliveryBoxes: false,
    rainyOutside: false,
    kitchenCounter: false,
    cookingStove: false,
    apartmentDoorway: false,
    espressoBar: false,
    bakeryCounter: false,
    icedLatte: false,
    activeLeak: false,
    dmvWindowFour: false,
    examSubmission: false,
    waterStation: false,
    runTrack: false,
    shoppingCart: false,
    cinemaMarquee: false,
    tissueBox: false,
    rescueDog: false,
    petCat: false,
    watchPartyTv: false,
    cardGameDeck: false,
    giftBag: false,
    partyCooler: false,
    snackTable: false,
    travelBag: false,
    dinnerTableSet: false,
    toGoBox: false,
    hostPodium: false,
    grainBowlLine: false,
    pickupShelf: false,
    takeoutBoxes: false,
    laundryBasket: false,
    thermostat: false,
    laptopOnTable: false,
    potluckSpread: false,
    campusBoard: false,
    walkHomeLamps: false,
  };
}

export function resolveStageDirectorPlan(
  backdropTheme: BackdropTheme,
  titleText: string,
  settingText: string,
  leftCount: number,
  rightCount: number,
  leftActorName = '',
  rightActorName = '',
  blockId?: string
): StageDirectorPlan {
  const blueprint = blockId ? (CHAPTER_SCENES_01_TO_46[blockId] ?? CHAPTER_SCENES_47_TO_56[blockId] ?? CHAPTER_SCENES_57_TO_70[blockId] ?? CHAPTER_SCENES_71_TO_85[blockId] ?? CHAPTER_SCENES_86_TO_100[blockId] ?? CHAPTER_SCENES_101_TO_115[blockId] ?? CHAPTER_SCENES_116_TO_145[blockId]) : undefined;
  const combined = `${titleText} ${settingText}`.toLowerCase();
  const totalActors = leftCount + rightCount;

  let envTheme: ExtendedEnvTheme;
  let blocking: BlockingMode;
  let deskOwnerSide: 'left' | 'right' = 'left';
  let splitHalves: StageDirectorPlan['splitHalves'];
  const storyProps = makeEmptyStoryProps();

  if (blueprint) {
    envTheme = blueprint.envTheme;
    blocking = totalActors >= 3 ? 'standing-close' : blueprint.blocking;
    deskOwnerSide = blueprint.primarySide ?? 'left';
    splitHalves = blueprint.splitHalves;
    if (blueprint.props) {
      Object.assign(storyProps, blueprint.props);
    }
  } else {
    // Fallback situation-adaptive heuristic for lessons 47..145 & unit test fixtures
    envTheme = backdropTheme;
    if (
      /\b(halloween|costume|pumpkin|jack-o|spooky|trick-or-treat)\b/.test(combined)
    ) {
      envTheme = 'halloween-evening';
    } else if (
      /\b(housewarming|potluck|birthday party|apartment party|friendsgiving|holiday party|mixer)\b/.test(
        combined
      )
    ) {
      envTheme = 'party-gathering';
    } else if (/\b(office kitchen|break room|office coffee)\b/.test(combined)) {
      envTheme = 'office-meeting';
    }

    storyProps.insideElevator = /\b(elevator)\b/.test(combined);
    storyProps.deliveryBoxes =
      /\b(carrying boxes|moving boxes|cardboard boxes|stack of boxes|boxes|packages?|delivery)\b/.test(
        combined
      );
    storyProps.rainyOutside =
      /\b(rain|rainy|raining|downpour|storm|stormy|umbrella|soaked|wet commute)\b/.test(
        combined
      );
    storyProps.cookingStove =
      /\b(stove|skillet|chop|chopping|veggies|vegetables|pasta|pancakes|frying|simmer|pot of|cooking|prepping dinner)\b/.test(
        combined
      );
    storyProps.kitchenCounter =
      storyProps.cookingStove ||
      /\b(kitchen|makes tea|making tea|kettle|coffee maker|coffee machine|break room|cleanup|dishes|fridge)\b/.test(
        combined
      );
    storyProps.apartmentDoorway =
      !storyProps.insideElevator &&
      /\b(apartment door|front door|doorway|dropping (?:her|his|my|their) coat|welcome mat|arriving at a friend's apartment)\b/.test(
        combined
      );
    storyProps.espressoBar =
      envTheme === 'cafe-interior' &&
      /\b(in line|waiting in line|espresso|barista|pickup|order at the counter|coffee counter)\b/.test(
        combined
      );
    storyProps.waterStation =
      /\b(water table|hydration|after the run|run club|cool down near)\b/.test(
        combined
      );

    const isDeskDropBy =
      totalActors === 2 &&
      /\b(stops by [a-z']+\s+desk|by [a-z']+\s+desk|at (?:her|his|my|their) desk|beside [a-z']+\s+desk)\b/.test(
        combined
      );
    const isParkBench =
      totalActors === 2 &&
      /\b(on a (?:park )?bench|sit(?:s|ting)? on (?:a |the )?bench|park bench)\b/.test(
        combined
      );
    const hasStandingActionCue =
      storyProps.insideElevator ||
      storyProps.apartmentDoorway ||
      /\b(in line|waiting in line|lobby|hallway|outside|sidewalk|strolling|walking|walks up|walking through|runs into|bumps into|aisle|water table|track|court|cooler|snack table|carrying boxes|boarding|gate |baggage|stepping out|head out|standing)\b/.test(
        combined
      );
    const isCounterChat =
      totalActors === 2 &&
      !isDeskDropBy &&
      (storyProps.kitchenCounter ||
        storyProps.espressoBar ||
        /\b(front desk|check-in desk|reception|pharmacy|checkout|at the counter|over the counter|espresso machine)\b/.test(
          combined
        ));
    const hasExplicitLoungeSit =
      totalActors === 2 &&
      !hasStandingActionCue &&
      !isCounterChat &&
      /\b(couch|sofa|armchair|watch party|halftime|streaming a comedy|on the living room)\b/.test(
        combined
      );
    const hasExplicitTableSit =
      totalActors === 2 &&
      !hasStandingActionCue &&
      !isCounterChat &&
      !isDeskDropBy &&
      /\b(sits down|sitting|sat down|grab a table|sunny cafe table|cafe table|at (?:a |the |her |his |their )?table|sharing a table|same table|across from|birthday dinner|for dinner|at dinner|during dinner|over dinner|for lunch|over lunch|over coffee|morning coffee|1-on-1|conference table|in a booth)\b/.test(
        combined
      );

    blocking = 'standing-close';
    if (totalActors >= 3) {
      blocking = 'standing-close';
    } else if (isDeskDropBy) {
      blocking = 'desk-dropby';
    } else if (isParkBench) {
      blocking = 'seated-bench';
    } else if (isCounterChat) {
      blocking = 'counter-chat';
    } else if (hasExplicitLoungeSit) {
      blocking = 'seated-lounge';
    } else if (hasExplicitTableSit) {
      blocking = 'seated-table';
    }

    const rNameClean = rightActorName.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
    deskOwnerSide =
      blocking === 'desk-dropby' &&
      rNameClean.length >= 2 &&
      new RegExp(`\\b${rNameClean}'?s\\s+desk\\b`).test(combined)
        ? 'right'
        : 'left';
  }

  const propKeys = Object.entries(storyProps)
    .filter(([, v]) => v)
    .map(([k]) => k)
    .join(',');
  const splitSig = splitHalves
    ? `|split:${splitHalves.leftEnv}:${splitHalves.rightEnv}:${splitHalves.leftSeated ? 1 : 0}:${splitHalves.rightSeated ? 1 : 0}`
    : '';
  const storySignature = `${propKeys}|side:${deskOwnerSide}${splitSig}|set:${blueprint?.setKind ?? ''}`;

  // Build calibrated 3D actor slots with guaranteed clearances & natural eye lines
  const leftSlots: ActorSlot3D[] = [];
  const rightSlots: ActorSlot3D[] = [];

  if (blocking === 'desk-dropby') {
    if (deskOwnerSide === 'right') {
      leftSlots.push({
        x: -0.5,
        z: 0.04,
        rotY: 0.96,
        poseKind: 'standing-open',
        mirrorPose: false,
      });
      rightSlots.push({
        x: 0.53,
        z: -0.04,
        rotY: -0.9,
        poseKind: 'seated-desk',
        mirrorPose: true,
      });
    } else {
      leftSlots.push({
        x: -0.53,
        z: -0.04,
        rotY: 0.9,
        poseKind: 'seated-desk',
        mirrorPose: false,
      });
      rightSlots.push({
        x: 0.5,
        z: 0.04,
        rotY: -0.96,
        poseKind: 'standing-open',
        mirrorPose: true,
      });
    }
  } else if (blocking === 'table-dropby') {
    const seatedPose: ActorPoseKind3D =
      envTheme === 'cafe-interior' ? 'seated-table' : 'seated-lounge';
    if (deskOwnerSide === 'right') {
      leftSlots.push({
        x: -0.5,
        z: 0.06,
        rotY: 0.96,
        poseKind: 'standing-open',
        mirrorPose: false,
      });
      rightSlots.push({
        x: 0.52,
        z: -0.04,
        rotY: -0.9,
        poseKind: seatedPose,
        mirrorPose: true,
      });
    } else {
      leftSlots.push({
        x: -0.52,
        z: -0.04,
        rotY: 0.9,
        poseKind: seatedPose,
        mirrorPose: false,
      });
      rightSlots.push({
        x: 0.5,
        z: 0.06,
        rotY: -0.96,
        poseKind: 'standing-open',
        mirrorPose: true,
      });
    }
  } else if (blocking === 'table-service') {
    // Server stands beside table while diner sits comfortably at dinner table
    if (deskOwnerSide === 'right') {
      leftSlots.push({
        x: -0.56,
        z: -0.04,
        rotY: 0.98,
        poseKind: 'seated-table',
        mirrorPose: false,
      });
      rightSlots.push({
        x: 0.56,
        z: 0.08,
        rotY: -0.94,
        poseKind: 'standing-open',
        mirrorPose: true,
      });
    } else {
      leftSlots.push({
        x: -0.56,
        z: 0.08,
        rotY: 0.94,
        poseKind: 'standing-open',
        mirrorPose: false,
      });
      rightSlots.push({
        x: 0.56,
        z: -0.04,
        rotY: -0.98,
        poseKind: 'seated-table',
        mirrorPose: true,
      });
    }
  } else if (blocking === 'service-counter') {
    // Staff behind angled counter/podium, Customer standing in front on guest side
    if (deskOwnerSide === 'right') {
      leftSlots.push({
        x: -0.5,
        z: 0.24,
        rotY: 0.96,
        poseKind: 'standing',
        mirrorPose: false,
      });
      rightSlots.push({
        x: 0.5,
        z: -0.42,
        rotY: -0.72,
        poseKind: 'standing-open',
        mirrorPose: true,
      });
    } else {
      leftSlots.push({
        x: -0.5,
        z: -0.42,
        rotY: 0.72,
        poseKind: 'standing-open',
        mirrorPose: false,
      });
      rightSlots.push({
        x: 0.5,
        z: 0.24,
        rotY: -0.96,
        poseKind: 'standing',
        mirrorPose: true,
      });
    }
  } else if (blocking === 'split-call') {
    const lSeated = Boolean(splitHalves?.leftSeated);
    const rSeated = Boolean(splitHalves?.rightSeated);
    leftSlots.push({
      x: -0.64,
      z: 0.02,
      rotY: 0.36,
      poseKind: lSeated ? 'seated-desk' : 'standing-open',
      mirrorPose: false,
    });
    rightSlots.push({
      x: 0.64,
      z: 0.02,
      rotY: -0.36,
      poseKind: rSeated ? 'seated-desk' : 'standing',
      mirrorPose: true,
    });
  } else if (blocking === 'seated-bench') {
    leftSlots.push({
      x: -0.43,
      z: -0.02,
      rotY: 0.74,
      poseKind: 'seated-lounge',
      mirrorPose: false,
    });
    rightSlots.push({
      x: 0.43,
      z: -0.02,
      rotY: -0.74,
      poseKind: 'seated-lounge',
      mirrorPose: true,
    });
  } else if (blocking === 'seated-table') {
    leftSlots.push({
      x: -0.62,
      z: -0.03,
      rotY: 1.02,
      poseKind: 'seated-table',
      mirrorPose: false,
    });
    rightSlots.push({
      x: 0.62,
      z: -0.03,
      rotY: -1.02,
      poseKind: 'seated-table',
      mirrorPose: true,
    });
  } else if (blocking === 'seated-lounge') {
    leftSlots.push({
      x: -0.63,
      z: -0.02,
      rotY: 0.94,
      poseKind: 'seated-lounge',
      mirrorPose: false,
    });
    rightSlots.push({
      x: 0.63,
      z: -0.02,
      rotY: -0.94,
      poseKind: 'seated-lounge',
      mirrorPose: true,
    });
  } else if (blocking === 'counter-chat') {
    leftSlots.push({
      x: -0.49,
      z: 0.05,
      rotY: 0.92,
      poseKind: 'standing-open',
      mirrorPose: false,
    });
    rightSlots.push({
      x: 0.49,
      z: 0.05,
      rotY: -0.92,
      poseKind: 'standing',
      mirrorPose: true,
    });
  } else if (blocking === 'standing-tight') {
    leftSlots.push({
      x: -0.41,
      z: 0.04,
      rotY: 0.88,
      poseKind: 'standing',
      mirrorPose: false,
    });
    rightSlots.push({
      x: 0.41,
      z: 0.04,
      rotY: -0.88,
      poseKind: 'standing-open',
      mirrorPose: true,
    });
  } else if (blocking === 'standing-walk-talk') {
    leftSlots.push({
      x: -0.47,
      z: 0.08,
      rotY: 0.72,
      poseKind: 'standing',
      mirrorPose: false,
    });
    rightSlots.push({
      x: 0.47,
      z: -0.06,
      rotY: -0.82,
      poseKind: 'standing-open',
      mirrorPose: true,
    });
  } else {
    // standing-close (~0.98m conversational proximity or 3-actor huddle)
    if (leftCount >= 2) {
      leftSlots.push(
        {
          x: -0.75,
          z: 0.12,
          rotY: 0.96,
          poseKind: 'standing',
          mirrorPose: false,
        },
        {
          x: -0.28,
          z: -0.18,
          rotY: 0.64,
          poseKind: 'standing-open',
          mirrorPose: true,
        }
      );
    } else {
      leftSlots.push({
        x: -0.49,
        z: 0.0,
        rotY: 0.95,
        poseKind: 'standing',
        mirrorPose: false,
      });
    }

    if (rightCount >= 2) {
      rightSlots.push(
        {
          x: 0.28,
          z: -0.18,
          rotY: -0.64,
          poseKind: 'standing',
          mirrorPose: false,
        },
        {
          x: 0.75,
          z: 0.12,
          rotY: -0.96,
          poseKind: 'standing-open',
          mirrorPose: true,
        }
      );
    } else {
      rightSlots.push({
        x: 0.49,
        z: 0.0,
        rotY: -0.95,
        poseKind: 'standing-open',
        mirrorPose: true,
      });
    }
  }

  if (blueprint?.setKind === 'car-ride') {
    leftSlots[0].rotY = -1.20; rightSlots[0].rotY = -1.20;
    leftSlots[0].x = -.66; rightSlots[0].x = .64;
  } else if (blueprint?.setKind === 'plane-row') {
    leftSlots[0].rotY = 0; rightSlots[0].rotY = 0;
    leftSlots[0].x = -.59; rightSlots[0].x = .59;
  }
  // Portrait-telephoto two-shot camera framing calibrated per blocking formation
  let cameraPos: [number, number, number];
  let cameraTarget: [number, number, number];
  let fov: number;

  if (
    blocking === 'seated-table' ||
    blocking === 'seated-lounge' ||
    blocking === 'seated-bench'
  ) {
    cameraPos = [0, 0.92, 3.34];
    cameraTarget = [0, 0.88, 0];
    fov = 33.5;
  } else if (blocking === 'desk-dropby' || blocking === 'table-dropby' || blocking === 'table-service') {
    cameraPos = [0.0, 1.1, 3.82];
    cameraTarget = [0, 1.05, 0];
    fov = 34.2;
  } else if (blocking === 'service-counter') {
    cameraPos = [0.0, 1.15, 3.92];
    cameraTarget = [0, 1.08, -0.08];
    fov = 34.5;
  } else if (blocking === 'split-call') {
    const bothSeated = Boolean(splitHalves?.leftSeated && splitHalves?.rightSeated);
    cameraPos = [0, bothSeated ? 0.96 : 1.12, bothSeated ? 3.55 : 3.94];
    cameraTarget = [0, bothSeated ? 0.91 : 1.07, 0];
    fov = 34.2;
  } else {
    cameraPos = [0, 1.15, totalActors >= 3 ? 4.08 : 3.86];
    cameraTarget = [0, 1.11, 0];
    fov = 34.5;
  }

  if (blueprint?.setKind === 'car-ride' || blueprint?.setKind === 'plane-row') {
    cameraPos=[0,1.10,4.12];cameraTarget=[0,1.01,0];fov=35;
  }
  const skyPalette: Record<ExtendedEnvTheme, string> = {
    'elevator-lobby': '#ebe4da',
    'cafe-interior': storyProps.rainyOutside ? '#e3e4e6' : '#efe7dc',
    'bakery-street-day': storyProps.rainyOutside ? '#cfdbe6' : '#dceaf5',
    'evening-bistro-street': '#232e42',
    'office-meeting': '#e9eef3',
    'home-cozy': '#f1e9de',
    'park-outdoors': '#d8edf8',
    'clinic-store': '#ebf1f5',
    'party-gathering': '#2c2738',
    'halloween-evening': '#221c30',
    'grocery-aisle': '#eff0ec',
    'gym-weight-room': '#dfe5eb',
    'rec-court': '#ecefe8',
    'concert-venue': '#1d1829',
    'cinema-theater': '#1c1826',
    'restaurant-dining': '#352b26',
    'fast-casual-counter': '#f2efe8',
    'drive-thru-lane': '#d7eaf7',
    'split-call': '#e7ebef',
  };

  return {
    envTheme,
    setKind: blueprint?.setKind,
    sceneId: blockId,
    remoteMedium: remoteSceneMedium(blockId),
    blocking,
    deskOwnerSide,
    splitHalves,
    storyProps,
    storySignature,
    leftSlots,
    rightSlots,
    cameraPos,
    cameraTarget,
    fov,
    skyColor: skyPalette[envTheme],
  };
}

/* ==========================================================================
   Pooled Core Furniture & Set-Piece Builders
   ========================================================================== */

function buildPottedPlant(x: number, z: number, scale = 1): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);

  const potMat = getPooledStdMat('#c89874', 0.74, 0.03);
  const rimMat = getPooledStdMat('#d4a682', 0.72, 0.03);
  const soilMat = getPooledStdMat('#4a392c', 0.95, 0);
  const stemMat = getPooledStdMat('#4a6b4b', 0.8, 0);
  const leafMatA = getPooledStdMat('#558158', 0.62, 0.02);
  const leafMatB = getPooledStdMat('#69966a', 0.64, 0.02);

  addPooledCyl(g, 0.16, 0.122, 0.28, 14, potMat, 0, 0.14, 0);
  addPooledCyl(g, 0.17, 0.165, 0.032, 14, rimMat, 0, 0.275, 0);
  addPooledCyl(g, 0.148, 0.148, 0.02, 14, soilMat, 0, 0.285, 0, false);

  const leafAngles = [0, 0.9, 1.85, 2.75, 3.65, 4.55, 5.45];
  leafAngles.forEach((ang, idx) => {
    const h = 0.4 + (idx % 3) * 0.13;
    const stem = addPooledCyl(
      g,
      0.009,
      0.013,
      h,
      8,
      stemMat,
      Math.cos(ang) * 0.03,
      0.27 + h * 0.45,
      Math.sin(ang) * 0.03
    );
    stem.rotation.z = -Math.cos(ang) * 0.25;
    stem.rotation.x = Math.sin(ang) * 0.25;

    const leaf = addPooledSphere(
      g,
      0.115,
      10,
      8,
      idx % 2 === 0 ? leafMatA : leafMatB,
      Math.cos(ang) * 0.135,
      0.29 + h * 0.86,
      Math.sin(ang) * 0.135
    );
    leaf.scale.set(0.115 * 1.28, 0.115 * 0.3, 0.115 * 0.84);
    leaf.rotation.y = -ang;
    leaf.rotation.z = -0.34;
  });

  return g;
}

function buildCafeChair(
  x: number,
  z: number,
  rotY: number,
  woodHex = '#7c583c',
  cushionHex = '#d8cec0'
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;

  const frameMat = getPooledStdMat(woodHex, 0.6, 0.08);
  const seatMat = getPooledStdMat(cushionHex, 0.84, 0.02);

  const seat = addPooledCyl(g, 0.22, 0.22, 0.05, 14, seatMat, 0, 0.45, -0.03);
  seat.scale.set(0.228, 0.05, 0.228);

  const legOffsets: Array<[number, number, number, number]> = [
    [-0.15, 0.11, -0.07, 0.06],
    [0.15, 0.11, 0.07, 0.06],
    [-0.15, -0.17, -0.07, -0.07],
    [0.15, -0.17, 0.07, -0.07],
  ];
  for (const [lx, lz, rx, rz] of legOffsets) {
    const leg = addPooledCyl(g, 0.017, 0.013, 0.45, 8, frameMat, lx, 0.22, lz);
    leg.rotation.z = rx;
    leg.rotation.x = rz;
  }

  for (const px of [-0.15, 0.15]) {
    const post = addPooledCyl(g, 0.016, 0.016, 0.36, 8, frameMat, px, 0.63, -0.19);
    post.rotation.x = -0.1;
  }

  const backRest = addPooledBox(g, 0.36, 0.16, 0.035, frameMat, 0, 0.75, -0.215);
  backRest.rotation.x = -0.08;
  return g;
}

function buildLoungeChair(
  x: number,
  z: number,
  rotY: number,
  fabricHex = '#cfc3b2'
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;

  const fabricMat = getPooledStdMat(fabricHex, 0.9, 0.01);
  const accentPillowMat = getPooledStdMat('#c47d5e', 0.88, 0.01);
  const legMat = getPooledStdMat('#6b4c35', 0.65, 0.05);

  addPooledBox(g, 0.56, 0.16, 0.52, fabricMat, 0, 0.38, -0.03);
  const back = addPooledBox(g, 0.56, 0.42, 0.12, fabricMat, 0, 0.63, -0.24);
  back.rotation.x = -0.12;

  for (const ax of [-0.265, 0.265]) {
    addPooledBox(g, 0.065, 0.17, 0.46, accentPillowMat, ax, 0.5, -0.04);
  }
  for (const [lx, lz] of [
    [-0.22, 0.15],
    [0.22, 0.15],
    [-0.22, -0.21],
    [0.22, -0.21],
  ] as const) {
    addPooledCyl(g, 0.022, 0.016, 0.3, 8, legMat, lx, 0.15, lz);
  }
  return g;
}

function buildParkBench(x: number, z: number, rotY = 0, width = 1.38): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;

  const woodMat = getPooledStdMat('#9b6d47', 0.68, 0.04);
  const ironMat = getPooledStdMat('#2f3842', 0.5, 0.55);

  for (const sz of [-0.14, -0.04, 0.06, 0.16]) {
    addPooledBox(g, width, 0.028, 0.075, woodMat, 0, 0.44, sz);
  }
  for (const [by, bz] of [
    [0.6, -0.2],
    [0.72, -0.22],
    [0.83, -0.24],
  ] as const) {
    const slat = addPooledBox(g, width, 0.07, 0.026, woodMat, 0, by, bz);
    slat.rotation.x = -0.14;
  }

  const legX = width * 0.42;
  for (const lx of [-legX, legX]) {
    addPooledBox(g, 0.045, 0.44, 0.045, ironMat, lx, 0.22, 0.13);
    addPooledBox(g, 0.045, 0.84, 0.045, ironMat, lx, 0.42, -0.19);
    addPooledBox(g, 0.045, 0.04, 0.38, ironMat, lx, 0.42, -0.02);
    addPooledBox(g, 0.042, 0.032, 0.34, ironMat, lx, 0.6, -0.03);
    addPooledBox(g, 0.036, 0.16, 0.036, ironMat, lx, 0.52, 0.12);
  }
  return g;
}

function buildModernOfficeDesk(
  seatX: number,
  seatZ: number,
  side: 'left' | 'right' = 'left',
  showTissues = false,
  showIcedLatte = false
): THREE.Group {
  const dir = side === 'left' ? 1 : -1;
  const g = new THREE.Group();
  g.position.set(seatX + 0.26 * dir, 0, seatZ + 0.12);
  g.rotation.y = 0.28 * dir;

  const oakTopMat = getPooledStdMat('#d8be9e', 0.58, 0.04);
  const frameMat = getPooledStdMat('#3c4654', 0.45, 0.48);
  const laptopMat = getPooledStdMat('#cfd6df', 0.32, 0.68);
  const screenMat = getPooledStdMat('#253347', 0.22, 0.15, '#5b8bd4', 0.42);
  const cupMat = getPooledStdMat('#eef4f8', 0.3, 0.05);
  const coffeeMat = getPooledStdMat('#7a4e2d', 0.35, 0.02);

  addPooledBox(g, 0.74, 0.032, 0.48, oakTopMat, 0, 0.71, 0);
  addPooledBox(g, 0.035, 0.7, 0.035, frameMat, 0.32 * dir, 0.35, 0.18);
  addPooledBox(g, 0.035, 0.7, 0.035, frameMat, 0.32 * dir, 0.35, -0.18);
  addPooledBox(g, 0.035, 0.7, 0.035, frameMat, -0.32 * dir, 0.35, -0.19);
  addPooledBox(g, 0.68, 0.028, 0.03, frameMat, 0, 0.02, -0.19);

  const laptopGroup = new THREE.Group();
  laptopGroup.position.set(-0.08 * dir, 0.728, -0.02);
  laptopGroup.rotation.y = -0.45 * dir;
  addPooledBox(laptopGroup, 0.24, 0.008, 0.17, laptopMat, 0, 0.004, 0);
  const lid = addPooledBox(laptopGroup, 0.24, 0.155, 0.007, laptopMat, 0, 0.08, -0.088);
  lid.rotation.x = -0.22;
  const scr = addPooledBox(laptopGroup, 0.215, 0.132, 0.008, screenMat, 0, 0.08, -0.085, false, false);
  scr.rotation.x = -0.22;
  g.add(laptopGroup);

  if (showTissues) {
    g.add(buildTissueBoxProp(0.2 * dir, 0.726, 0.07));
  } else if (showIcedLatte) {
    const x = 0.24 * dir, z = 0.13;
    const latte = getPooledStdMat('#d4ae86', 0.5, 0.02);
    const lid = getPooledStdMat('#eef5fa', 0.16, 0.12, '#eef5fa', 0.05, 0.42);
    addPooledCyl(g, 0.052, 0.039, 0.135, 14, latte, x, 0.798, z);
    addPooledCyl(g, 0.056, 0.056, 0.012, 14, lid, x, 0.872, z);
    for (const [dx, dz] of [[-.014, .012], [.014, -.012]] as const) {
      const ice = addPooledBox(g, .023, .024, .023, lid, x + dx, .866, z + dz);
      ice.rotation.y = dx * 18;
    }
    addPooledCyl(g, 0.006, 0.006, 0.075, 8, getPooledStdMat('#558158', 0.62, 0.02), x + .012, .913, z);
  } else {
    addPooledCyl(g, 0.038, 0.029, 0.105, 14, cupMat, 0.2 * dir, 0.778, 0.08);
    addPooledCyl(g, 0.034, 0.027, 0.075, 14, coffeeMat, 0.2 * dir, 0.768, 0.08, false);
  }
  return g;
}

function buildKitchenIslandCounter(cookingStove: boolean, isOfficeBreakRoom: boolean): THREE.Group {
  const g = new THREE.Group();
  g.position.set(0, 0, -0.82);

  const cabinetMat = getPooledStdMat(isOfficeBreakRoom ? '#5b6d7d' : '#7b6b58', 0.74, 0.05);
  const stoneTopMat = getPooledStdMat('#f4efe7', 0.42, 0.04);
  const woodMat = getPooledStdMat('#b58558', 0.65, 0.04);
  const ironMat = getPooledStdMat('#272b30', 0.45, 0.55);
  const mugSage = getPooledStdMat('#6f927a', 0.35, 0.04);
  const mugCream = getPooledStdMat('#f6efe2', 0.35, 0.04);

  addPooledBox(g, 2.05, 0.86, 0.48, cabinetMat, 0, 0.43, 0);
  addPooledBox(g, 2.14, 0.042, 0.54, stoneTopMat, 0, 0.88, 0);

  if (cookingStove) {
    addPooledBox(g, 0.46, 0.012, 0.34, ironMat, -0.16, 0.906, 0.02);
    addPooledCyl(g, 0.13, 0.11, 0.045, 14, ironMat, -0.16, 0.934, 0.02);
    addPooledBox(g, 0.15, 0.016, 0.024, ironMat, -0.34, 0.945, 0.04);
    addPooledBox(g, 0.32, 0.022, 0.22, woodMat, 0.22, 0.912, 0.04);
    const tomatoMat = getPooledStdMat('#d64f3e', 0.4, 0.02);
    const herbMat = getPooledStdMat('#558b52', 0.65, 0.02);
    addPooledSphere(g, 0.028, 10, 8, tomatoMat, 0.16, 0.94, 0.05);
    addPooledSphere(g, 0.025, 10, 8, tomatoMat, 0.22, 0.938, 0.02);
    const greens = addPooledSphere(g, 0.042, 10, 8, herbMat, 0.29, 0.936, 0.05);
    greens.scale.set(0.05, 0.021, 0.038);
  } else {
    addPooledBox(g, 0.2, 0.26, 0.18, ironMat, -0.14, 1.03, -0.04);
    addPooledCyl(g, 0.068, 0.075, 0.13, 14, getPooledStdMat('#d8e6f0', 0.2, 0.15), -0.14, 0.97, 0.03);
    addPooledCyl(g, 0.038, 0.034, 0.082, 14, mugSage, 0.12, 0.942, 0.06);
    addPooledCyl(g, 0.038, 0.034, 0.082, 14, mugCream, 0.24, 0.942, 0.02);
  }
  return g;
}

function buildDeliveryBoxesCluster(x: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const kraftA = getPooledStdMat('#c89d6c', 0.84, 0.01);
  const kraftB = getPooledStdMat('#be9160', 0.86, 0.01);
  const tapeMat = getPooledStdMat('#dfd3be', 0.65, 0.02);
  const labelMat = getPooledStdMat('#f9f7f2', 0.7, 0);

  const b1 = addPooledBox(g, 0.42, 0.32, 0.34, kraftA, 0, 0.16, 0);
  b1.rotation.y = 0.18;
  addPooledBox(g, 0.425, 0.01, 0.055, tapeMat, 0, 0.321, 0);

  const b2 = addPooledBox(g, 0.31, 0.23, 0.26, kraftB, 0.02, 0.435, -0.01);
  b2.rotation.y = -0.14;
  addPooledBox(g, 0.314, 0.008, 0.048, tapeMat, 0.02, 0.551, -0.01);
  addPooledBox(g, 0.09, 0.06, 0.006, labelMat, 0.05, 0.44, 0.122, false);

  const b3 = addPooledBox(g, 0.26, 0.22, 0.24, kraftB, 0.33, 0.11, 0.08);
  b3.rotation.y = 0.38;
  return g;
}

function buildRainStreaksOverlay(winX: number, winY: number, winZ: number, w: number, h: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(winX, winY, winZ);
  const streakMat = getPooledStdMat('#eef6fc', 0.2, 0.1, '#dcebf7', 0.55);

  for (const [ox, oy, len] of [
    [-0.34, 0.28, 0.24],
    [-0.14, 0.12, 0.3],
    [0.08, 0.32, 0.26],
    [0.28, 0.05, 0.28],
    [-0.26, -0.22, 0.25],
    [0.02, -0.18, 0.32],
    [0.24, -0.28, 0.22],
  ] as const) {
    if (Math.abs(ox) < w * 0.46 && Math.abs(oy) < h * 0.44) {
      const drop = addPooledCyl(g, 0.004, 0.003, len, 8, streakMat, ox, oy, 0.045, false, false);
      drop.rotation.z = -0.24;
    }
  }
  return g;
}

function buildUmbrellaStand(x: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const brassMat = getPooledStdMat('#8d7352', 0.42, 0.52);
  const navyUmbrella = getPooledStdMat('#364d6d', 0.72, 0.04);
  const terracottaUmbrella = getPooledStdMat('#b85d48', 0.72, 0.04);
  const handleMat = getPooledStdMat('#5c3d28', 0.6, 0.05);

  addPooledCyl(g, 0.11, 0.095, 0.44, 14, brassMat, 0, 0.22, 0);
  const u1 = addPooledCyl(g, 0.022, 0.012, 0.62, 8, navyUmbrella, -0.03, 0.36, 0.01);
  u1.rotation.z = 0.12;
  addPooledCyl(g, 0.012, 0.012, 0.08, 8, handleMat, -0.068, 0.68, 0.01);
  const u2 = addPooledCyl(g, 0.022, 0.012, 0.58, 8, terracottaUmbrella, 0.035, 0.34, -0.01);
  u2.rotation.z = -0.14;
  return g;
}

function buildPedestalTable(
  topHex: string,
  baseHex: string,
  variant: 'cafe' | 'office' | 'bistro-evening' | 'dinner',
  extra?: { laptop?: boolean; toGoBox?: boolean; exam?: boolean }
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(0, 0, 0.04);

  const topMat = getPooledStdMat(topHex, variant === 'office' ? 0.55 : 0.48, 0.04);
  const baseMat = getPooledStdMat(baseHex, 0.42, 0.55);

  addPooledCyl(g, 0.23, 0.25, 0.022, 22, baseMat, 0, 0.011, 0);
  addPooledCyl(g, 0.036, 0.042, 0.67, 14, baseMat, 0, 0.345, 0);

  if (variant === 'office') {
    addPooledBox(g, 0.74, 0.032, 0.54, topMat, 0, 0.695, 0);
  } else {
    addPooledCyl(g, 0.37, 0.36, 0.03, 22, topMat, 0, 0.695, 0);
  }

  const ceramicMat = getPooledStdMat('#f8f5ef', 0.32, 0.04);
  const coffeeMat = getPooledStdMat('#4a2e1b', 0.25, 0.05);

  if (extra?.exam) {
    // An examiner's notes and recorder, plus the candidate's paper and pencil.
    const paper = getPooledStdMat('#fffdf6', .86, .01);
    const ink = getPooledStdMat('#303d42', .67, .05);
    addPooledBox(g, .15, .010, .20, paper, -.24, .718, -.10).name = 'ielts-examiner-notes';
    addPooledBox(g, .07, .022, .12, ink, -.07, .725, -.13).name = 'ielts-recorder';
    addPooledBox(g, .17, .006, .22, paper, .23, .717, -.08).name = 'ielts-candidate-paper';
    addPooledBox(g, .009, .009, .15, getPooledStdMat('#d49b43', .6, .03), .32, .726, -.08).name = 'ielts-pencil';
    const card = new THREE.Group(); card.name = 'ielts-cue-card'; card.position.set(-.23,.72,.14);
    addPooledBox(card, .15, .005, .10, paper, 0, 0, 0);
    for (let i = 0; i < 4; i++) addPooledBox(card, .10 - i * .008, .001, .002, ink, 0, .003, -.028 + i * .017);
    g.add(card);
  } else if (variant === 'dinner' || variant === 'bistro-evening') {
    // Two dinner plates + water glasses + warm amber candle
    addPooledCyl(g, 0.11, 0.095, 0.014, 14, ceramicMat, -0.17, 0.718, 0.03);
    addPooledCyl(g, 0.11, 0.095, 0.014, 14, ceramicMat, 0.17, 0.718, -0.02);
    const glassMat = getPooledStdMat('#e2eef7', 0.18, 0.12, '#e2eef7', 0.08, 0.8);
    addPooledCyl(g, 0.026, 0.022, 0.09, 14, glassMat, -0.07, 0.755, 0.15);
    addPooledCyl(g, 0.026, 0.022, 0.09, 14, glassMat, 0.08, 0.755, -0.14);
    addPooledCyl(g, 0.028, 0.025, 0.065, 14, getPooledStdMat('#f6d799', 0.25, 0.1, '#ffb85c', 1.25), 0, 0.742, 0);
    if (extra?.toGoBox) {
      addPooledBox(g, 0.16, 0.064, 0.13, getPooledStdMat('#d4b084', 0.82, 0.01), 0.01, 0.742, 0.18);
    }
  } else {
    addPooledCyl(g, 0.052, 0.04, 0.01, 14, ceramicMat, -0.14, 0.715, 0.06);
    addPooledCyl(g, 0.034, 0.028, 0.058, 14, ceramicMat, -0.14, 0.746, 0.06);
    addPooledCyl(g, 0.03, 0.03, 0.005, 14, coffeeMat, -0.14, 0.773, 0.06, false);

    if (extra?.laptop) {
      const laptopMat = getPooledStdMat('#cfd6df', 0.32, 0.68);
      const screenMat = getPooledStdMat('#253347', 0.22, 0.15, '#5b8bd4', 0.42);
      const lap = new THREE.Group();
      lap.position.set(-0.08, 0.715, -0.08);
      lap.rotation.y = 0.45;
      addPooledBox(lap, 0.22, 0.008, 0.15, laptopMat, 0, 0.004, 0);
      const lid = addPooledBox(lap, 0.22, 0.14, 0.007, laptopMat, 0, 0.072, -0.075);
      lid.rotation.x = -0.22;
      const scr = addPooledBox(lap, 0.195, 0.12, 0.008, screenMat, 0, 0.072, -0.072, false, false);
      scr.rotation.x = -0.22;
      g.add(lap);
    } else {
      addPooledCyl(g, 0.052, 0.04, 0.01, 14, ceramicMat, 0.15, 0.715, -0.05);
      addPooledCyl(g, 0.034, 0.028, 0.058, 14, ceramicMat, 0.15, 0.746, -0.05);
      addPooledCyl(g, 0.03, 0.03, 0.005, 14, coffeeMat, 0.15, 0.773, -0.05, false);
    }

    if (variant === 'office') {
      const nb = addPooledBox(g, 0.16, 0.014, 0.21, getPooledStdMat('#3c526b', 0.75, 0.05), 0.01, 0.718, 0.02);
      nb.rotation.y = 0.18;
    }
  }
  return g;
}

function buildFestoonStringLights(yHeight: number, zDepth: number, bulbColor = '#ffd58a'): THREE.Group {
  const g = new THREE.Group();
  const wireMat = getPooledStdMat('#1c222e', 0.85, 0.2);
  const bulbMat = getPooledStdMat('#fff5dc', 0.18, 0, bulbColor, 2.1);

  const spanHalf = 4.6;
  const steps = 16;
  for (let i = 0; i < steps; i++) {
    const x0 = -spanHalf + (i / steps) * (spanHalf * 2);
    const x1 = -spanHalf + ((i + 1) / steps) * (spanHalf * 2);
    const sag0 = -0.16 * (1 - (x0 / spanHalf) * (x0 / spanHalf));
    const sag1 = -0.16 * (1 - (x1 / spanHalf) * (x1 / spanHalf));
    const dx = x1 - x0;
    const dy = sag1 - sag0;
    const seg = addPooledCyl(
      g,
      0.006,
      0.006,
      Math.hypot(dx, dy),
      8,
      wireMat,
      (x0 + x1) * 0.5,
      yHeight + (sag0 + sag1) * 0.5,
      zDepth,
      false,
      false
    );
    seg.rotation.z = Math.PI / 2 - Math.atan2(dy, dx);
  }

  for (let x = -2.75; x <= 2.76; x += 0.55) {
    const sag = -0.16 * (1 - (x / spanHalf) * (x / spanHalf));
    addPooledSphere(g, 0.036, 10, 8, bulbMat, x, yHeight - 0.042 + sag, zDepth, false, false);
  }
  return g;
}

function buildPumpkinProp(x: number, y: number, z: number, scale = 1): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  const bodyMat = getPooledStdMat('#d96b27', 0.68, 0.02, '#ff7b1c', 0.22);
  const stemMat = getPooledStdMat('#4d5d32', 0.85, 0);
  const glowMat = getPooledStdMat('#ffe38f', 0.2, 0, '#ffae38', 1.8);

  const sphere = addPooledSphere(g, 0.15, 14, 10, bodyMat, 0, 0.12, 0);
  sphere.scale.set(0.15 * 1.15, 0.15 * 0.82, 0.15 * 1.1);
  addPooledCyl(g, 0.016, 0.024, 0.06, 8, stemMat, 0, 0.24, 0);
  addPooledCone(g, 0.024, 0.036, 8, glowMat, -0.045, 0.14, 0.145, false, false);
  addPooledCone(g, 0.024, 0.036, 8, glowMat, 0.045, 0.14, 0.145, false, false);
  return g;
}

function buildFramedArtPrint(
  x: number,
  y: number,
  z: number,
  w = 0.66,
  h = 0.5,
  frameHex = '#7d5a3c',
  accentA = '#dfa972',
  accentB = '#7fa387'
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  addPooledBox(g, w, h, 0.028, getPooledStdMat(frameHex, 0.62, 0.08), 0, 0, 0, false, false);
  addPooledBox(g, w - 0.07, h - 0.07, 0.032, getPooledStdMat('#fbf8f1', 0.88, 0), 0, 0, 0.003, false, false);
  addPooledBox(g, w - 0.15, h - 0.15, 0.035, getPooledStdMat('#f3eadc', 0.9, 0), 0, 0, 0.005, false, false);
  const r = Math.min(w, h) * 0.13;
  const sun = addPooledCyl(g, r, r, 0.038, 14, getPooledStdMat(accentA, 0.78, 0), -w * 0.1, h * 0.06, 0.006, false, false);
  sun.rotation.x = Math.PI / 2;
  addPooledBox(g, w - 0.16, (h - 0.15) * 0.34, 0.038, getPooledStdMat(accentB, 0.82, 0), 0, -(h - 0.15) * 0.32, 0.007, false, false);
  return g;
}

function buildScenicWindow(opts: {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  frameHex: string;
  skyHex: string;
  skyEmissive?: string;
  skyEmissiveIntensity?: number;
  showFoliage?: boolean;
  awningHex?: string;
  awningStripeHex?: string;
  rainy?: boolean;
  curtainsHex?: string;
}): THREE.Group {
  const g = new THREE.Group();
  g.position.set(opts.x, opts.y, opts.z);

  const frameMat = getPooledStdMat(opts.frameHex, 0.6, 0.08);
  const skyMat = getPooledStdMat(
    opts.skyHex,
    0.32,
    0.04,
    opts.skyEmissive ?? opts.skyHex,
    opts.skyEmissiveIntensity ?? 0.34
  );

  addPooledBox(g, opts.w + 0.12, opts.h + 0.12, 0.055, frameMat, 0, 0, 0, false, false);
  addPooledBox(g, opts.w + 0.2, 0.045, 0.12, frameMat, 0, -opts.h * 0.5 - 0.05, 0.035, false, true);
  addPooledBox(g, opts.w, opts.h, 0.06, skyMat, 0, 0, 0.004, false, false);

  if (opts.showFoliage) {
    const leafA = getPooledStdMat(opts.rainy ? '#6c9178' : '#7cb077', 0.8, 0.01, opts.rainy ? '#597a64' : '#6ea368', 0.16);
    const leafB = getPooledStdMat(opts.rainy ? '#5a7d67' : '#659a61', 0.82, 0.01, opts.rainy ? '#4d6c58' : '#588c54', 0.14);
    const r1 = Math.min(opts.w, opts.h) * 0.26;
    const f1 = addPooledSphere(g, r1, 10, 8, leafA, -opts.w * 0.22, -opts.h * 0.26, 0.012, false, false);
    f1.scale.set(r1 * 1.25, r1 * 0.92, r1 * 0.22);
    const f2 = addPooledSphere(g, r1 * 1.08, 10, 8, leafB, opts.w * 0.2, -opts.h * 0.24, 0.012, false, false);
    f2.scale.set(r1 * 1.4, r1 * 1.04, r1 * 0.24);
  }

  addPooledBox(g, 0.032, opts.h, 0.078, frameMat, 0, 0, 0.01, false, false);
  addPooledBox(g, opts.w, 0.032, 0.078, frameMat, 0, opts.h * 0.06, 0.01, false, false);

  if (opts.awningHex) {
    const awnMat = getPooledStdMat(opts.awningHex, 0.78, 0.02);
    const awn = addPooledBox(g, opts.w + 0.16, 0.055, 0.34, awnMat, 0, opts.h * 0.5 + 0.02, 0.14);
    awn.rotation.x = 0.24;
    if (opts.awningStripeHex) {
      const stMat = getPooledStdMat(opts.awningStripeHex, 0.8, 0.01);
      for (let i = 0; i < 3; i++) {
        const st = addPooledBox(g, opts.w * 0.16, 0.058, 0.345, stMat, (-0.32 + i * 0.32) * opts.w, opts.h * 0.5 + 0.02, 0.14, false, false);
        st.rotation.x = 0.24;
      }
    }
  }

  if (opts.curtainsHex) {
    const curtainMat = getPooledStdMat(opts.curtainsHex, 0.92, 0.01);
    const rod = addPooledCyl(g, 0.012, 0.012, opts.w + 0.38, 8, getPooledStdMat('#6f523b', 0.55, 0.25), 0, opts.h * 0.5 + 0.11, 0.06, false, false);
    rod.rotation.z = Math.PI / 2;
    for (const side of [-1, 1]) {
      addPooledBox(g, 0.16, opts.h + 0.24, 0.045, curtainMat, side * (opts.w * 0.5 + 0.07), -0.02, 0.055, false, true);
    }
  }
  return g;
}

/* ==========================================================================
   Master Scene Populator (All 19 Environments + Dynamic Furniture & Props)
   ========================================================================== */

export function populateEnvironment3D(
  scene: THREE.Scene,
  plan: StageDirectorPlan
): THREE.Group {
  const envGroup = new THREE.Group();
  envGroup.name = 'StageEnvironment3D';

  const isNight =
    plan.envTheme === 'evening-bistro-street' ||
    plan.envTheme === 'party-gathering' ||
    plan.envTheme === 'halloween-evening' ||
    plan.envTheme === 'concert-venue' ||
    plan.envTheme === 'cinema-theater' ||
    plan.envTheme === 'restaurant-dining';

  const { storyProps } = plan;

  // Portrait-calibrated 4-light studio rig (tight 1024x1024 shadow frustum)
  const hemi = new THREE.HemisphereLight(
    isNight ? '#a6bce8' : storyProps.rainyOutside ? '#e9f0f8' : '#fffaf2',
    isNight ? '#4d3d33' : '#cfc0ad',
    isNight ? 0.86 : 0.98
  );
  hemi.position.set(0, 4, 0);
  envGroup.add(hemi);

  const keyLight = new THREE.DirectionalLight(
    isNight ? '#ffd49e' : '#fff6e8',
    isNight ? 1.48 : 1.42
  );
  keyLight.position.set(1.85, 3.15, 2.85);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 9.2;
  keyLight.shadow.camera.left = -2.2;
  keyLight.shadow.camera.right = 2.2;
  keyLight.shadow.camera.top = 2.4;
  keyLight.shadow.camera.bottom = -0.4;
  keyLight.shadow.bias = -0.0006;
  keyLight.shadow.normalBias = 0.018;
  envGroup.add(keyLight);

  const beautyFill = new THREE.DirectionalLight(
    isNight ? '#ffe6c7' : '#fff8ef',
    isNight ? 0.68 : 0.48
  );
  beautyFill.position.set(-0.55, 1.62, 3.25);
  envGroup.add(beautyFill);

  const sideFill = new THREE.DirectionalLight(
    isNight ? '#9eb6f2' : '#eaf2fb',
    isNight ? 0.52 : 0.46
  );
  sideFill.position.set(-2.35, 2.1, 1.95);
  envGroup.add(sideFill);

  const rimLight = new THREE.DirectionalLight(
    isNight ? '#ffc47d' : '#fffdf8',
    isNight ? 0.68 : 0.46
  );
  rimLight.position.set(0, 2.45, -2.15);
  envGroup.add(rimLight);

  // Dedicated scene sets replace the generic environment when authored.
  if (plan.setKind) buildSpecificSet(envGroup, plan);
  else switch (plan.envTheme) {
    case 'grocery-aisle':
      buildGroceryAisleEnv(envGroup, storyProps.shoppingCart);
      break;

    case 'gym-weight-room': {
      const seatedSlot =
        plan.deskOwnerSide === 'right' ? plan.rightSlots[0]! : plan.leftSlots[0]!;
      buildGymWeightRoomEnv(envGroup, seatedSlot.x);
      break;
    }

    case 'rec-court':
      buildRecCourtEnv(envGroup);
      break;

    case 'concert-venue':
      buildConcertVenueEnv(envGroup);
      break;

    case 'cinema-theater': {
      const seatedSlot =
        plan.deskOwnerSide === 'right' ? plan.rightSlots[0]! : plan.leftSlots[0]!;
      buildCinemaTheaterEnv(envGroup, seatedSlot.x);
      break;
    }

    case 'restaurant-dining':
      buildRestaurantDiningEnv(envGroup);
      break;

    case 'fast-casual-counter':
      buildFastCasualCounterEnv(envGroup, storyProps.pickupShelf);
      break;

    case 'drive-thru-lane':
      buildDriveThruLaneEnv(envGroup);
      break;

    case 'split-call':
      buildSplitCallEnv(
        envGroup,
        plan.splitHalves?.leftEnv ?? 'office-desk',
        plan.splitHalves?.rightEnv ?? 'home-desk',
        storyProps.tissueBox
      );
      break;

    case 'elevator-lobby': {
      const floorMat = getPooledStdMat('#dfd5c7', 0.6, 0.06);
      const inlayMat = getPooledStdMat('#c4b49e', 0.55, 0.12);
      const wallMat = getPooledStdMat('#f3ede4', 0.88, 0.01);
      const wainscotMat = getPooledStdMat('#e4dacb', 0.84, 0.02);
      const trimMat = getPooledStdMat('#c7baa6', 0.7, 0.06);
      const metalDoorMat = getPooledStdMat('#a39688', 0.32, 0.62);
      const seamMat = getPooledStdMat('#574f47', 0.5, 0.4);
      const brassMat = getPooledStdMat('#ba9865', 0.32, 0.68);
      const panelDarkMat = getPooledStdMat('#3c3630', 0.4, 0.45);
      const woodCabMat = getPooledStdMat('#b78f67', 0.66, 0.04);
      const woodGrooveMat = getPooledStdMat('#96714d', 0.72, 0.04);
      const indicatorMat = getPooledStdMat('#ffe7b5', 0.2, 0, '#ffbe55', 1.45);
      const activeBtnMat = getPooledStdMat('#fff0c8', 0.2, 0, '#ffbb48', 1.8);
      const idleBtnMat = getPooledStdMat('#d6cec2', 0.4, 0.35);

      const floor = addPooledPlane(envGroup, 26, 12, floorMat, 0, 0, 0, true);
      floor.rotation.x = -Math.PI / 2;
      addPooledBox(envGroup, 6.4, 0.004, 0.06, inlayMat, 0, 0.002, -0.95, false, true);
      addPooledPlane(envGroup, 26, 6, wallMat, 0, 3.0, -1.56, true);
      addPooledBox(envGroup, 26, 0.86, 0.035, wainscotMat, 0, 0.43, -1.54, false, true);
      addPooledBox(envGroup, 26, 0.045, 0.055, trimMat, 0, 0.87, -1.53, false, true);
      addPooledBox(envGroup, 26, 0.11, 0.06, trimMat, 0, 0.055, -1.53, false, true);

      if (storyProps.insideElevator) {
        addPooledBox(envGroup, 2.44, 2.48, 0.07, woodCabMat, 0, 1.24, -1.48, false, true);
        for (let gx = -1.0; gx <= 1.01; gx += 0.25) {
          addPooledBox(envGroup, 0.018, 2.34, 0.076, woodGrooveMat, gx, 1.22, -1.478, false, false);
        }
        addPooledBox(envGroup, 0.18, 2.5, 0.24, metalDoorMat, -1.24, 1.25, -1.38, false, true);
        addPooledBox(envGroup, 0.18, 2.5, 0.24, metalDoorMat, 1.24, 1.25, -1.38, false, true);
        const rail = addPooledCyl(envGroup, 0.018, 0.018, 1.86, 14, brassMat, -0.14, 0.92, -1.39);
        rail.rotation.z = Math.PI / 2;
        addPooledBox(envGroup, 0.18, 0.68, 0.03, panelDarkMat, 0.96, 1.22, -1.43, false, false);
        addPooledBox(envGroup, 0.11, 0.065, 0.036, indicatorMat, 0.96, 1.46, -1.43, false, false);
        for (let row = 0; row < 4; row++) {
          for (const colX of [0.925, 0.995]) {
            const btn = addPooledCyl(
              envGroup,
              0.016,
              0.016,
              0.012,
              14,
              row === 1 && colX > 0.96 ? activeBtnMat : idleBtnMat,
              colX,
              1.04 + row * 0.09,
              -1.412,
              false,
              false
            );
            btn.rotation.x = Math.PI / 2;
          }
        }
        addPooledBox(envGroup, 2.05, 0.045, 0.18, indicatorMat, 0, 2.36, -1.38, false, false);
      } else if (storyProps.apartmentHallway) {
        // Apartment hallway outside doors 4A & 4B with brass plaques and hallway sconces
        const doorWood = getPooledStdMat('#5d7465', 0.72, 0.04);
        const frameWood = getPooledStdMat('#8c6646', 0.65, 0.04);
        for (const dx of [-0.95, 0.95]) {
          addPooledBox(envGroup, 1.04, 2.14, 0.07, frameWood, dx, 1.07, -1.52, false, true);
          addPooledBox(envGroup, 0.92, 2.04, 0.08, doorWood, dx, 1.02, -1.5, false, true);
          addPooledBox(envGroup, 0.16, 0.08, 0.02, brassMat, dx, 1.62, -1.45, false, false);
          addPooledSphere(envGroup, 0.028, 10, 8, brassMat, dx + 0.32, 0.98, -1.45, false, false);
          addPooledBox(envGroup, 0.78, 0.016, 0.44, getPooledStdMat('#b89469', 0.94, 0), dx, 0.008, -1.16, false, true);
        }
        addPooledBox(envGroup, 0.08, 0.24, 0.02, brassMat, 0, 1.64, -1.52, false, false);
        addPooledCyl(envGroup, 0.044, 0.044, 0.2, 14, indicatorMat, 0, 1.66, -1.49, false, false);
      } else {
        addPooledBox(envGroup, 1.42, 2.22, 0.08, panelDarkMat, 0, 1.11, -1.51, false, true);
        addPooledBox(envGroup, 0.61, 2.1, 0.09, metalDoorMat, -0.315, 1.05, -1.49, false, true);
        addPooledBox(envGroup, 0.61, 2.1, 0.09, metalDoorMat, 0.315, 1.05, -1.49, false, true);
        addPooledBox(envGroup, 0.018, 2.1, 0.096, seamMat, 0, 1.05, -1.488, false, false);
        addPooledBox(envGroup, 0.28, 0.07, 0.1, panelDarkMat, 0, 2.29, -1.49, false, false);
        addPooledBox(envGroup, 0.18, 0.04, 0.106, indicatorMat, 0, 2.29, -1.486, false, false);

        envGroup.add(
          buildScenicWindow({
            x: -1.62,
            y: 1.46,
            z: -1.52,
            w: 0.86,
            h: 1.18,
            frameHex: '#8b7762',
            skyHex: storyProps.rainyOutside ? '#bfd0df' : '#cde6f8',
            showFoliage: true,
            rainy: storyProps.rainyOutside,
          })
        );
        envGroup.add(buildFramedArtPrint(1.48, 1.48, -1.52, 0.64, 0.48, '#8d6c4f', '#e0aa6d', '#7da288'));
        addPooledBox(envGroup, 0.08, 0.18, 0.025, brassMat, 0.84, 1.12, -1.5, false, false);
        addPooledCyl(envGroup, 0.014, 0.014, 0.01, 14, activeBtnMat, 0.84, 1.14, -1.485, false, false).rotation.x = Math.PI / 2;
        addPooledBox(envGroup, 0.08, 0.26, 0.02, brassMat, -0.92, 1.62, -1.52, false, false);
        addPooledCyl(envGroup, 0.042, 0.042, 0.2, 14, indicatorMat, -0.92, 1.64, -1.49, false, false);
        envGroup.add(buildPottedPlant(1.52, -1.16, 1.05));
      }

      if (storyProps.deliveryBoxes) {
        envGroup.add(buildDeliveryBoxesCluster(-1.04, -0.52));
      }
      if (storyProps.rainyOutside) {
        envGroup.add(buildUmbrellaStand(1.12, -1.12));
      }
      break;
    }

    case 'cafe-interior': {
      const floorMat = getPooledStdMat('#c19b76', 0.68, 0.04);
      const wallMat = getPooledStdMat('#f6efe3', 0.9, 0.01);
      const wainscotMat = getPooledStdMat('#dfd0bc', 0.84, 0.02);
      const beadGrooveMat = getPooledStdMat('#cbb9a1', 0.86, 0.02);
      const woodBarMat = getPooledStdMat('#7c5639', 0.62, 0.06);
      const slatBarMat = getPooledStdMat('#a67953', 0.66, 0.05);
      const steelMat = getPooledStdMat('#cfd6dd', 0.26, 0.74);
      const boardMat = getPooledStdMat('#2c3a35', 0.86, 0.02);
      const chalkLineMat = getPooledStdMat('#efe6d5', 0.9, 0);
      const cordMat = getPooledStdMat('#4a3d33', 0.7, 0.2);
      const shadeBrassMat = getPooledStdMat('#c8934c', 0.38, 0.55);
      const pendantMat = getPooledStdMat(
        '#fff2d6',
        0.22,
        0,
        '#ffcb7d',
        storyProps.rainyOutside ? 1.38 : 1.15
      );

      const floor = addPooledPlane(envGroup, 26, 12, floorMat, 0, 0, 0, true);
      floor.rotation.x = -Math.PI / 2;
      addPooledPlane(envGroup, 26, 6, wallMat, 0, 3.0, -1.84, true);
      addPooledBox(envGroup, 26, 0.92, 0.045, wainscotMat, 0, 0.46, -1.81, false, true);
      addPooledBox(envGroup, 26, 0.045, 0.065, woodBarMat, 0, 0.93, -1.8, false, true);
      for (let bx = -2.4; bx <= 2.41; bx += 0.24) {
        addPooledBox(envGroup, 0.014, 0.88, 0.05, beadGrooveMat, bx, 0.45, -1.808, false, false);
      }

      envGroup.add(
        buildScenicWindow({
          x: -1.38,
          y: 1.5,
          z: -1.79,
          w: 1.12,
          h: 1.14,
          frameHex: '#7c5639',
          skyHex: storyProps.rainyOutside ? '#b4c8da' : '#c6e3f7',
          skyEmissive: storyProps.rainyOutside ? '#c6d8e8' : '#dff0fc',
          skyEmissiveIntensity: 0.38,
          showFoliage: true,
          awningHex: '#567e67',
          awningStripeHex: '#faf3e6',
          rainy: storyProps.rainyOutside,
        })
      );

      if (storyProps.rainyOutside) {
        envGroup.add(buildRainStreaksOverlay(-1.38, 1.5, -1.75, 1.08, 1.12));
        envGroup.add(buildUmbrellaStand(-1.02, -1.28));
      }

      addPooledBox(envGroup, 0.98, 0.56, 0.04, woodBarMat, 1.16, 1.76, -1.8, false, false);
      addPooledBox(envGroup, 0.9, 0.48, 0.045, boardMat, 1.16, 1.76, -1.795, false, false);
      for (const [ly, lw, lx] of [
        [1.9, 0.42, 1.02],
        [1.8, 0.62, 1.12],
        [1.71, 0.54, 1.08],
        [1.62, 0.58, 1.1],
      ] as const) {
        addPooledBox(envGroup, lw, 0.022, 0.05, chalkLineMat, lx, ly, -1.79, false, false);
      }

      addPooledBox(envGroup, 0.96, 0.038, 0.2, woodBarMat, 0.05, 1.54, -1.72);
      addPooledCyl(envGroup, 0.048, 0.048, 0.12, 14, getPooledStdMat('#cf7f63', 0.5, 0.04), -0.22, 1.62, -1.7);
      addPooledCyl(envGroup, 0.045, 0.045, 0.1, 14, getPooledStdMat('#6b8e78', 0.5, 0.04), -0.06, 1.61, -1.7);
      addPooledCyl(envGroup, 0.05, 0.05, 0.13, 14, getPooledStdMat('#dfb368', 0.5, 0.04), 0.12, 1.625, -1.7);

      // Rear espresso bar counter (keep rear bar pushed back when using foreground `service-counter`!)
      const barX = storyProps.espressoBar && plan.blocking !== 'service-counter' ? 0.12 : 1.24;
      const barZ = storyProps.espressoBar && plan.blocking !== 'service-counter' ? -1.0 : -1.48;
      addPooledBox(envGroup, 1.72, 0.9, 0.46, slatBarMat, barX, 0.45, barZ);
      for (let sx = barX - 0.72; sx <= barX + 0.73; sx += 0.18) {
        addPooledBox(envGroup, 0.022, 0.84, 0.47, woodBarMat, sx, 0.44, barZ, false, true);
      }
      addPooledBox(envGroup, 1.8, 0.048, 0.52, getPooledStdMat('#efe7db', 0.4, 0.04), barX, 0.924, barZ);
      addPooledBox(envGroup, 0.46, 0.31, 0.28, steelMat, barX - 0.24, 1.1, barZ - 0.02);
      addPooledBox(envGroup, 0.36, 0.04, 0.08, getPooledStdMat('#3c444d', 0.4, 0.5), barX - 0.24, 1.08, barZ + 0.13);
      addPooledCyl(envGroup, 0.032, 0.026, 0.055, 14, getPooledStdMat('#faf7f2', 0.3, 0.02), barX - 0.34, 1.285, barZ - 0.02);
      addPooledCyl(envGroup, 0.032, 0.026, 0.055, 14, getPooledStdMat('#faf7f2', 0.3, 0.02), barX - 0.14, 1.285, barZ - 0.02);

      // Dedicated bakery display: visible loaves and scored baguettes, not a generic espresso machine.
      if (storyProps.bakeryCounter) {
        const display = new THREE.Group();
        display.name = 'bakery-bread-display';
        display.position.set(1.12, 0, -1.15);
        const breadMat = getPooledStdMat('#d69649', 0.55, 0.02);
        const scoreMat = getPooledStdMat('#efe7db', 0.4, 0.04);
        for (const y of [1.05, 1.40]) {
          addPooledBox(display, .64, .035, .28, woodBarMat, 0, y, 0);
          for (let i = 0; i < 3; i++) {
            const x = -.20 + i * .20;
            const loaf = addPooledSphere(display, .09, 10, 8, breadMat, x, y + .064, 0);
            loaf.scale.set(.088, .061, .105);
            for (const offset of [-.025, .025]) {
              const cut = addPooledBox(display, .048, .007, .012, scoreMat, x, y + .122, offset);
              cut.rotation.y = -.32;
            }
          }
        }
        for (const x of [-.31, .31]) {
          addPooledBox(display, .032, .76, .28, woodBarMat, x, 1.10, 0);
        }
        envGroup.add(display);
      }
      // Pastry plate & dome
      addPooledCyl(envGroup, 0.14, 0.13, 0.018, 14, getPooledStdMat('#faf6ef', 0.35, 0.02), barX + 0.34, 0.956, barZ + 0.04);
      const pastry = addPooledSphere(envGroup, 0.065, 10, 8, getPooledStdMat('#d69649', 0.55, 0.02), barX + 0.34, 0.99, barZ + 0.04);
      pastry.scale.set(0.085, 0.042, 0.055);
      addPooledHemi(envGroup, 0.13, getPooledStdMat('#eef5fa', 0.16, 0.12, '#eef5fa', 0.05, 0.42), barX + 0.34, 0.965, barZ + 0.04);

      for (const px of [-0.62, 0.62]) {
        addPooledCyl(envGroup, 0.006, 0.006, 0.65, 8, cordMat, px, 2.48, -1.18, false, false);
        addPooledCone(envGroup, 0.13, 0.09, 14, shadeBrassMat, px, 2.17, -1.18, false, false);
        addPooledSphere(envGroup, 0.075, 14, 10, pendantMat, px, 2.1, -1.18, false, false);
      }
      envGroup.add(buildPottedPlant(-1.62, -1.24, 1.05));
      break;
    }

    case 'office-meeting': {
      const floorMat = getPooledStdMat('#d6c6b2', 0.68, 0.03);
      const wallMat = getPooledStdMat('#f3f5f8', 0.9, 0.01);
      const baseTrimMat = getPooledStdMat('#cfd6df', 0.72, 0.04);
      const mullionMat = getPooledStdMat('#374554', 0.42, 0.38);
      const glassMat = getPooledStdMat('#cbe0f0', 0.22, 0.1, '#dfeef9', 0.28);
      const frostBandMat = getPooledStdMat('#e6eff6', 0.45, 0.05, '#f2f7fb', 0.2);
      const slatBackMat = getPooledStdMat('#dfd5c7', 0.88, 0.02);
      const slatMat = getPooledStdMat('#b78e66', 0.64, 0.04);
      const boardFrameMat = getPooledStdMat('#9aa6b5', 0.45, 0.3);
      const boardWhiteMat = getPooledStdMat(storyProps.campusBoard ? '#c49e72' : '#fbfcfe', 0.68, 0.02);

      const floor = addPooledPlane(envGroup, 26, 12, floorMat, 0, 0, 0, true);
      floor.rotation.x = -Math.PI / 2;
      addPooledPlane(envGroup, 26, 6, wallMat, 0, 3.0, -1.78, true);
      addPooledBox(envGroup, 26, 0.1, 0.05, baseTrimMat, 0, 0.05, -1.75, false, true);

      addPooledBox(envGroup, 1.96, 1.88, 0.055, mullionMat, -0.82, 1.24, -1.74, false, true);
      addPooledBox(envGroup, 0.9, 1.76, 0.06, glassMat, -1.3, 1.24, -1.73, false, false);
      addPooledBox(envGroup, 0.9, 1.76, 0.06, glassMat, -0.34, 1.24, -1.73, false, false);
      addPooledBox(envGroup, 1.86, 0.34, 0.065, frostBandMat, -0.82, 1.14, -1.726, false, false);
      addPooledBox(envGroup, 1.92, 0.026, 0.07, mullionMat, -0.82, 1.56, -1.724, false, false);

      addPooledBox(envGroup, 1.18, 2.34, 0.03, slatBackMat, 1.52, 1.17, -1.755, false, true);
      for (let sx = 0.98; sx <= 2.04; sx += 0.115) {
        addPooledBox(envGroup, 0.052, 2.34, 0.055, slatMat, sx, 1.17, -1.74, false, true);
      }

      addPooledBox(envGroup, 0.66, 0.48, 0.03, boardFrameMat, 0.54, 1.52, -1.75, false, false);
      addPooledBox(envGroup, 0.61, 0.43, 0.035, boardWhiteMat, 0.54, 1.52, -1.745, false, false);
      for (const [nx, ny, nHex] of [
        [0.39, 1.58, '#f4d388'],
        [0.52, 1.58, '#a9d0e6'],
        [0.66, 1.58, '#b5d6b2'],
        [0.45, 1.44, '#efb6a3'],
      ] as const) {
        addPooledBox(envGroup, 0.095, 0.085, 0.04, getPooledStdMat(nHex, 0.8, 0), nx, ny, -1.74, false, false);
      }

      addPooledBox(envGroup, 1.4, 0.04, 0.09, mullionMat, 0, 2.22, -1.15, false, false);
      addPooledBox(envGroup, 1.34, 0.018, 0.07, getPooledStdMat('#ffffff', 0.2, 0, '#fff7e8', 1.15), 0, 2.195, -1.15, false, false);

      if (storyProps.kitchenCounter) {
        envGroup.add(buildKitchenIslandCounter(false, true));
      }
      envGroup.add(buildPottedPlant(1.58, -1.18, 1.05));
      break;
    }

    case 'home-cozy': {
      const floorMat = getPooledStdMat('#c39d78', 0.68, 0.04);
      const rugMat = getPooledStdMat('#e4dacb', 0.94, 0);
      const rugBorderMat = getPooledStdMat('#cbbba5', 0.94, 0);
      const wallMat = getPooledStdMat('#f6efe4', 0.92, 0.01);
      const trimMat = getPooledStdMat('#e3d7c6', 0.82, 0.02);
      const woodMat = getPooledStdMat('#8d6342', 0.64, 0.05);
      const doorMat = getPooledStdMat('#6b8373', 0.72, 0.04);
      const brassMat = getPooledStdMat('#c49e5e', 0.35, 0.65);
      const shadeMat = getPooledStdMat('#fff3dc', 0.38, 0, '#ffcb7a', 1.05);

      const floor = addPooledPlane(envGroup, 26, 12, floorMat, 0, 0, 0, true);
      floor.rotation.x = -Math.PI / 2;
      addPooledPlane(envGroup, 26, 6, wallMat, 0, 3.0, -1.75, true);
      addPooledBox(envGroup, 26, 0.11, 0.045, trimMat, 0, 0.055, -1.72, false, true);

      envGroup.add(
        buildScenicWindow({
          x: -1.48,
          y: 1.48,
          z: -1.7,
          w: 0.88,
          h: 1.08,
          frameHex: '#8d6342',
          skyHex: storyProps.rainyOutside ? '#b7cada' : '#cbe6f9',
          showFoliage: true,
          rainy: storyProps.rainyOutside,
          curtainsHex: '#efe7da',
        })
      );

      if (storyProps.kitchenCounter) {
        envGroup.add(buildKitchenIslandCounter(storyProps.cookingStove, false));
        addPooledBox(envGroup, 1.36, 0.042, 0.24, woodMat, 0.12, 1.62, -1.62);
        addPooledCyl(envGroup, 0.068, 0.055, 0.09, 14, getPooledStdMat('#f7f2e9', 0.4, 0.02), -0.22, 1.69, -1.6);
        addPooledCyl(envGroup, 0.05, 0.05, 0.13, 14, getPooledStdMat('#c87a5b', 0.55, 0.02), 0.18, 1.71, -1.6);
        addPooledCyl(envGroup, 0.045, 0.045, 0.11, 14, getPooledStdMat('#72947b', 0.55, 0.02), 0.36, 1.7, -1.6);
        envGroup.add(buildFramedArtPrint(1.36, 1.5, -1.71, 0.56, 0.44, '#8d6342', '#e2a86b', '#7fa184'));
        addPooledSphere(envGroup, 0.088, 14, 10, shadeMat, 0.05, 2.18, -0.95, false, false);
        envGroup.add(buildPottedPlant(1.52, -1.24, 1.04));
      } else if (storyProps.apartmentDoorway) {
        addPooledBox(envGroup, 1.06, 2.16, 0.07, woodMat, -0.05, 1.08, -1.71, false, true);
        addPooledBox(envGroup, 0.94, 2.06, 0.08, doorMat, -0.05, 1.03, -1.69, false, true);
        addPooledBox(envGroup, 0.62, 0.72, 0.09, getPooledStdMat('#5d7465', 0.74, 0.04), -0.05, 1.48, -1.685, false, false);
        addPooledBox(envGroup, 0.62, 0.72, 0.09, getPooledStdMat('#5d7465', 0.74, 0.04), -0.05, 0.58, -1.685, false, false);
        addPooledSphere(envGroup, 0.032, 10, 8, brassMat, 0.32, 1.0, -1.63, false, false);
        addPooledBox(envGroup, 0.88, 0.016, 0.52, getPooledStdMat('#b99468', 0.95, 0), -0.05, 0.008, -1.22, false, true);
        addPooledBox(envGroup, 0.68, 0.07, 0.04, woodMat, 1.05, 1.54, -1.71, false, true);
        for (const hx of [0.82, 1.05, 1.28]) {
          addPooledCyl(envGroup, 0.012, 0.012, 0.06, 8, brassMat, hx, 1.54, -1.67);
        }
        addPooledBox(envGroup, 0.16, 0.52, 0.07, getPooledStdMat('#c4755b', 0.85, 0.02), 1.05, 1.24, -1.66);
        envGroup.add(buildPottedPlant(1.48, -1.22, 1.04));
      } else {
        const rugOuter = addPooledCyl(envGroup, 1.42, 1.42, 0.012, 22, rugBorderMat, 0, 0.006, 0.05, false, true);
        rugOuter.scale.set(1.42 * 1.25, 0.012, 1.42 * 0.85);
        const rug = addPooledCyl(envGroup, 1.3, 1.3, 0.015, 22, rugMat, 0, 0.008, 0.05, false, true);
        rug.scale.set(1.3 * 1.25, 0.015, 1.3 * 0.85);

        if (storyProps.potluckSpread) {
          envGroup.add(buildPotluckSpreadProp());
          envGroup.add(buildFramedArtPrint(0.14, 1.52, -1.71, 0.72, 0.5, '#8d6342', '#e5ad6e', '#7ca185'));
        } else {
          addPooledBox(envGroup, 1.52, 0.52, 0.38, woodMat, 0.14, 0.36, -1.48);
          for (const lx of [-0.5, 0.78]) {
            addPooledCyl(envGroup, 0.02, 0.014, 0.12, 8, woodMat, lx, 0.06, -1.36);
          }
          addPooledBox(envGroup, 0.22, 0.035, 0.16, getPooledStdMat('#5c7c8e', 0.75, 0.02), -0.22, 0.64, -1.44);
          addPooledBox(envGroup, 0.2, 0.032, 0.15, getPooledStdMat('#d49b5e', 0.75, 0.02), -0.22, 0.674, -1.44);
          addPooledCyl(envGroup, 0.055, 0.042, 0.16, 14, getPooledStdMat('#c8795b', 0.55, 0.03), 0.54, 0.7, -1.45);

          if (storyProps.watchPartyTv) {
            envGroup.add(buildWatchPartyTvProp(0.14, 1.44, -1.69, !storyProps.takeoutBoxes));
          } else {
            envGroup.add(buildFramedArtPrint(0.14, 1.44, -1.71, 0.72, 0.52, '#8d6342', '#e5ad6e', '#7ca185'));
          }
        }

        addPooledCyl(envGroup, 0.13, 0.14, 0.02, 14, woodMat, 1.18, 0.01, -1.28);
        addPooledCyl(envGroup, 0.016, 0.016, 1.42, 8, woodMat, 1.18, 0.72, -1.28);
        addPooledCyl(envGroup, 0.15, 0.21, 0.28, 14, shadeMat, 1.18, 1.5, -1.28, false, false);
        envGroup.add(buildPottedPlant(1.58, -1.2, 1.08));
      }

      if (storyProps.thermostat) {
        addPooledBox(envGroup, 0.15, 0.15, 0.03, getPooledStdMat('#ffffff', 0.4, 0.05), 1.02, 1.38, -1.72, false, false);
        addPooledCyl(envGroup, 0.046, 0.046, 0.036, 14, getPooledStdMat('#365363', 0.25, 0.1, '#68b2d8', 0.6), 1.02, 1.38, -1.715, false, false).rotation.x = Math.PI / 2;
      }
      if (storyProps.laundryBasket) envGroup.add(buildLaundryBasketProp(-1.12, -0.52));
      if (storyProps.petCat) envGroup.add(buildPetCatProp(-1.18, -0.32));
      if (storyProps.deliveryBoxes) envGroup.add(buildDeliveryBoxesCluster(-1.14, -0.56));
      if (storyProps.giftBag) envGroup.add(buildGiftBagProp(1.04, -0.26));
      if (storyProps.travelBag) envGroup.add(buildTravelBagProp(-1.12, -0.56));
      break;
    }

    case 'park-outdoors': {
      const pathMat = getPooledStdMat(storyProps.runTrack ? '#c97b63' : '#dfd3c2', 0.86, 0.01);
      const paverMat = getPooledStdMat(storyProps.runTrack ? '#f4ede4' : '#d1c3af', 0.86, 0.01);
      const curbMat = getPooledStdMat('#c2b5a2', 0.84, 0.02);
      const grassMat = getPooledStdMat('#8bb375', 0.9, 0.01);
      const skyWallMat = getPooledStdMat('#cfe8f9', 0.96, 0, '#e4f3fd', 0.32);
      const horizonBandMat = getPooledStdMat('#f6efe0', 0.96, 0, '#fff7e5', 0.26);
      const cloudMat = getPooledStdMat('#ffffff', 0.92, 0, '#ffffff', 0.35);
      const trunkMat = getPooledStdMat('#6e513b', 0.84, 0.01);
      const fenceWoodMat = getPooledStdMat('#9c7350', 0.76, 0.02);
      const canopyDark = getPooledStdMat('#56864a', 0.78, 0.01);
      const canopyMid = getPooledStdMat('#6c9e5d', 0.78, 0.01);
      const canopyLight = getPooledStdMat('#85b673', 0.78, 0.01);
      const ironLampMat = getPooledStdMat('#2d3742', 0.46, 0.54);
      const lampGlowMat = getPooledStdMat('#fff6dc', 0.2, 0, '#ffd88a', 0.95);

      const path = addPooledPlane(envGroup, 26, 2.75, pathMat, 0, 0, 0.26, true);
      path.rotation.x = -Math.PI / 2;
      if (storyProps.runTrack) {
        for (const lz of [-0.55, 0.05, 0.65]) {
          addPooledBox(envGroup, 26, 0.004, 0.032, paverMat, 0, 0.002, lz, false, true);
        }
      } else {
        for (let px = -2.2; px <= 2.21; px += 0.74) {
          addPooledBox(envGroup, 0.03, 0.003, 2.6, paverMat, px, 0.002, 0.24, false, true);
        }
      }
      addPooledBox(envGroup, 26, 0.04, 0.095, curbMat, 0, 0.02, -1.08, false, true);

      const lawn = addPooledPlane(envGroup, 26, 14, grassMat, 0, -0.003, -6.5, true);
      lawn.rotation.x = -Math.PI / 2;
      addPooledPlane(envGroup, 32, 9, skyWallMat, 0, 3.4, -5.2, false);
      addPooledPlane(envGroup, 32, 2.2, horizonBandMat, 0, 1.05, -5.15, false);

      for (const [cx, cy, cs] of [
        [-1.65, 2.38, 0.36],
        [-1.32, 2.42, 0.44],
        [1.35, 2.45, 0.42],
        [1.72, 2.38, 0.34],
      ] as const) {
        const cl = addPooledSphere(envGroup, cs, 10, 8, cloudMat, cx, cy, -4.6, false, false);
        cl.scale.set(cs * 1.55, cs * 0.62, cs * 0.25);
      }

      const hillMat = getPooledStdMat('#9dc287', 0.92, 0);
      const hillL = addPooledSphere(envGroup, 2.6, 14, 10, hillMat, -2.25, -1.68, -4.2, false, false);
      hillL.scale.set(2.6 * 1.85, 2.6 * 0.85, 2.6 * 0.6);
      const hillR = addPooledSphere(envGroup, 2.8, 14, 10, hillMat, 2.15, -1.76, -4.4, false, false);
      hillR.scale.set(2.8 * 1.95, 2.8 * 0.85, 2.8 * 0.6);

      for (let fx = -2.4; fx <= 2.41; fx += 0.8) {
        addPooledBox(envGroup, 0.055, 0.56, 0.055, fenceWoodMat, fx, 0.28, -1.58);
      }
      addPooledBox(envGroup, 5.2, 0.04, 0.035, fenceWoodMat, 0, 0.46, -1.58);
      addPooledBox(envGroup, 5.2, 0.04, 0.035, fenceWoodMat, 0, 0.26, -1.58);

      for (const [tx, tz, s] of [
        [-1.74, -1.92, 1.08],
        [1.72, -1.98, 1.14],
        [-0.74, -2.68, 0.92],
      ] as const) {
        addPooledCyl(envGroup, 0.075 * s, 0.11 * s, 1.38 * s, 10, trunkMat, tx, 0.68 * s, tz);
        addPooledSphere(envGroup, 0.52 * s, 14, 10, canopyMid, tx, 1.66 * s, tz);
        addPooledSphere(envGroup, 0.4 * s, 10, 8, canopyLight, tx + 0.26 * s, 1.52 * s, tz + 0.14 * s);
        addPooledSphere(envGroup, 0.38 * s, 10, 8, canopyDark, tx - 0.24 * s, 1.48 * s, tz - 0.1 * s);
        addPooledSphere(envGroup, 0.34 * s, 10, 8, canopyLight, tx + 0.04 * s, 1.94 * s, tz + 0.06 * s);
      }

      const flowerMat = getPooledStdMat('#f2b880', 0.75, 0.02);
      for (const [bx, bz, bs] of [
        [-1.48, -1.28, 0.22],
        [-1.22, -1.32, 0.17],
        [1.42, -1.3, 0.21],
        [1.64, -1.26, 0.16],
      ] as const) {
        const bush = addPooledSphere(envGroup, bs, 10, 8, canopyMid, bx, bs * 0.72, bz);
        bush.scale.set(bs * 1.25, bs * 0.78, bs * 1.05);
        addPooledSphere(envGroup, 0.032, 8, 8, flowerMat, bx + 0.05, bs * 1.18, bz + 0.08, false, false);
      }

      addPooledCyl(envGroup, 0.026, 0.042, 1.98, 10, ironLampMat, 1.36, 0.99, -1.44);
      addPooledCyl(envGroup, 0.075, 0.052, 0.18, 8, lampGlowMat, 1.36, 2.04, -1.44, false, false);
      addPooledCone(envGroup, 0.095, 0.07, 8, ironLampMat, 1.36, 2.16, -1.44, false, false);

      if (plan.blocking !== 'seated-bench') {
        envGroup.add(buildParkBench(-0.98, -1.34, 0.18, 1.18));
      }
      if (storyProps.waterStation) {
        const tableG = new THREE.Group();
        tableG.position.set(1.06, 0, -1.06);
        tableG.rotation.y = -0.24;
        addPooledBox(tableG, 0.76, 0.03, 0.42, getPooledStdMat('#f4f6f8', 0.55, 0.02), 0, 0.74, 0);
        for (const [lx, lz] of [
          [-0.32, -0.16],
          [0.32, -0.16],
          [-0.32, 0.16],
          [0.32, 0.16],
        ] as const) {
          addPooledCyl(tableG, 0.014, 0.014, 0.74, 8, ironLampMat, lx, 0.37, lz);
        }
        addPooledCyl(tableG, 0.11, 0.11, 0.28, 14, getPooledStdMat('#3b78b8', 0.45, 0.05), -0.16, 0.89, 0);
        addPooledCyl(tableG, 0.115, 0.115, 0.035, 14, getPooledStdMat('#ffffff', 0.4, 0.02), -0.16, 1.04, 0);
        for (const [cx, cz] of [
          [0.12, 0.04],
          [0.2, 0.04],
          [0.16, -0.04],
        ] as const) {
          addPooledCyl(tableG, 0.024, 0.018, 0.065, 10, getPooledStdMat('#e8f2fc', 0.4, 0.02), cx, 0.788, cz);
        }
        envGroup.add(tableG);
      }
      break;
    }

    case 'bakery-street-day': {
      const sidewalkMat = getPooledStdMat('#dfd6c8', 0.84, 0.02);
      const curbMat = getPooledStdMat('#c8beae', 0.84, 0.02);
      const skyMat = getPooledStdMat('#cde6f8', 0.96, 0, '#e3f2fc', 0.3);
      const facadeMat = getPooledStdMat(storyProps.apartmentSteps ? '#d9b99c' : '#f2e6d4', 0.88, 0.02);
      const wainscotBrickMat = getPooledStdMat(storyProps.apartmentSteps ? '#b58d70' : '#d8c4ac', 0.86, 0.02);
      const frameMat = getPooledStdMat('#4c6454', 0.58, 0.08);
      const warmWindowMat = getPooledStdMat('#ffefc8', 0.28, 0.06, '#ffe2a2', 0.52);
      const awningMat = getPooledStdMat('#cc6d54', 0.78, 0.02);
      const stripeMat = getPooledStdMat('#faf3e6', 0.8, 0.01);
      const woodShelfMat = getPooledStdMat('#9c6e46', 0.68, 0.04);
      const pastryMat = getPooledStdMat('#d89444', 0.58, 0.02);

      const floor = addPooledPlane(envGroup, 26, 12, sidewalkMat, 0, 0, 0, true);
      floor.rotation.x = -Math.PI / 2;
      for (let px = -2.2; px <= 2.21; px += 0.85) {
        addPooledBox(envGroup, 0.025, 0.003, 3.4, curbMat, px, 0.002, 0.2, false, true);
      }
      addPooledPlane(envGroup, 26, 7, skyMat, 0, 3.2, -2.5, false);

      addPooledBox(envGroup, 4.4, 2.45, 0.14, facadeMat, -1.1, 1.225, -1.9, false, true);
      addPooledBox(envGroup, 4.44, 0.68, 0.16, wainscotBrickMat, -1.1, 0.34, -1.89, false, true);
      addPooledBox(envGroup, 4.5, 0.09, 0.2, wainscotBrickMat, -1.1, 2.46, -1.87, false, true);

      if (storyProps.apartmentSteps) {
        // Residential apartment stoop steps + iron handrails (`l33-conv-1`)
        const stoneMat = getPooledStdMat('#c7beb2', 0.82, 0.03);
        const railMat = getPooledStdMat('#2e343c', 0.45, 0.55);
        addPooledBox(envGroup, 1.38, 0.16, 0.92, stoneMat, 0.12, 0.08, -1.36);
        addPooledBox(envGroup, 1.38, 0.32, 0.64, stoneMat, 0.12, 0.16, -1.5);
        addPooledBox(envGroup, 1.38, 0.48, 0.36, stoneMat, 0.12, 0.24, -1.64);
        for (const rx of [-0.52, 0.76]) {
          addPooledBox(envGroup, 0.04, 0.88, 0.04, railMat, rx, 0.44, -0.94);
          addPooledBox(envGroup, 0.04, 0.88, 0.04, railMat, rx, 0.66, -1.58);
          const hand = addPooledBox(envGroup, 0.04, 0.04, 0.78, railMat, rx, 0.98, -1.26);
          hand.rotation.x = -0.32;
        }
        addPooledBox(envGroup, 0.92, 1.98, 0.08, frameMat, 0.12, 1.36, -1.83, false, true);
      } else {
        addPooledBox(envGroup, 1.48, 1.18, 0.08, frameMat, -0.96, 1.32, -1.83, false, true);
        addPooledBox(envGroup, 1.34, 1.04, 0.085, warmWindowMat, -0.96, 1.32, -1.825, false, false);
        addPooledBox(envGroup, 0.032, 1.04, 0.095, frameMat, -0.96, 1.32, -1.815, false, false);
        addPooledBox(envGroup, 1.26, 0.03, 0.09, woodShelfMat, -0.96, 1.12, -1.818, false, false);
        for (const lx of [-1.34, -1.14, -0.78, -0.58]) {
          const loaf = addPooledSphere(envGroup, 0.065, 10, 8, pastryMat, lx, 1.17, -1.815, false, false);
          loaf.scale.set(0.088, 0.042, 0.032);
        }
        addPooledBox(envGroup, 1.52, 0.14, 0.16, getPooledStdMat('#b87450', 0.76, 0.02), -0.96, 0.68, -1.76);
        for (let fx = -1.56; fx <= -0.35; fx += 0.2) {
          addPooledSphere(envGroup, 0.075, 10, 8, getPooledStdMat('#6ea36f', 0.8, 0.01), fx, 0.78, -1.75);
        }
        addPooledBox(envGroup, 0.84, 1.98, 0.08, frameMat, 0.42, 0.99, -1.83, false, true);
        addPooledBox(envGroup, 0.64, 0.88, 0.09, warmWindowMat, 0.42, 1.42, -1.82, false, false);
        addPooledSphere(envGroup, 0.028, 10, 8, getPooledStdMat('#c8a05c', 0.35, 0.65), 0.12, 0.96, -1.77, false, false);

        const awning = addPooledBox(envGroup, 2.76, 0.07, 0.58, awningMat, -0.34, 2.08, -1.58);
        awning.rotation.x = 0.26;
        for (let sx = -1.52; sx <= 0.88; sx += 0.46) {
          const st = addPooledBox(envGroup, 0.23, 0.074, 0.585, stripeMat, sx, 2.08, -1.58, false, false);
          st.rotation.x = 0.26;
        }
      }

      addPooledCyl(envGroup, 0.08, 0.11, 1.45, 10, getPooledStdMat('#78583f', 0.84, 0.01), 1.66, 0.72, -2.02);
      addPooledSphere(envGroup, 0.52, 14, 10, getPooledStdMat('#6ea468', 0.78, 0.01), 1.66, 1.72, -2.02);
      addPooledSphere(envGroup, 0.4, 10, 8, getPooledStdMat('#86ba7f', 0.78, 0.01), 1.42, 1.56, -1.94);

      if (storyProps.rescueDog) {
        // Friendly golden-tan rescue dog Penny sitting obediently beside Sara (`l27-conv-1`)
        envGroup.add(buildRescueDogProp(0.95, 0.16));
      } else {
        const signG = new THREE.Group();
        signG.position.set(1.22, 0, -1.26);
        signG.rotation.y = -0.32;
        const boardA = addPooledBox(signG, 0.4, 0.62, 0.03, woodShelfMat, 0, 0.31, 0.07);
        boardA.rotation.x = -0.14;
        const chalkA = addPooledBox(signG, 0.33, 0.48, 0.034, getPooledStdMat('#2c353c', 0.88, 0), 0, 0.33, 0.072, false);
        chalkA.rotation.x = -0.14;
        const boardB = addPooledBox(signG, 0.4, 0.62, 0.03, woodShelfMat, 0, 0.31, -0.07);
        boardB.rotation.x = 0.14;
        envGroup.add(signG);
      }
      break;
    }

    case 'party-gathering': {
      const floorMat = getPooledStdMat('#8a6a50', 0.68, 0.04);
      const rugMat = getPooledStdMat('#b9a794', 0.92, 0);
      const wallMat = getPooledStdMat('#3d354b', 0.88, 0.02);
      const wainscotMat = getPooledStdMat('#4d445c', 0.86, 0.02);
      const trimMat = getPooledStdMat('#786c87', 0.76, 0.04);
      const woodMat = getPooledStdMat('#7a5539', 0.64, 0.05);
      const lampShadeMat = getPooledStdMat('#ffeac2', 0.25, 0, '#ffbf66', 1.35);

      const floor = addPooledPlane(envGroup, 26, 12, floorMat, 0, 0, 0, true);
      floor.rotation.x = -Math.PI / 2;
      const rug = addPooledCyl(envGroup, 1.38, 1.38, 0.012, 22, rugMat, 0, 0.006, 0.04, false, true);
      rug.scale.set(1.38 * 1.25, 0.012, 1.38 * 0.84);
      addPooledPlane(envGroup, 26, 6, wallMat, 0, 3.0, -1.86, true);
      addPooledBox(envGroup, 26, 0.86, 0.04, wainscotMat, 0, 0.43, -1.83, false, true);
      addPooledBox(envGroup, 26, 0.04, 0.06, trimMat, 0, 0.87, -1.82, false, true);

      envGroup.add(
        buildScenicWindow({
          x: -1.34,
          y: 1.46,
          z: -1.81,
          w: 1.04,
          h: 1.16,
          frameHex: '#cbbba8',
          skyHex: '#354970',
          skyEmissive: '#4b6391',
          skyEmissiveIntensity: 0.42,
          showFoliage: true,
          curtainsHex: '#d8cec2',
        })
      );
      envGroup.add(buildFramedArtPrint(0.18, 1.5, -1.82, 0.68, 0.5, '#c8a679', '#f0b875', '#7ea191'));

      addPooledBox(envGroup, 1.24, 0.78, 0.42, woodMat, 1.24, 0.39, -1.48);
      addPooledCyl(envGroup, 0.11, 0.08, 0.09, 14, getPooledStdMat('#f6efe4', 0.4, 0.02), 0.94, 0.83, -1.44);
      addPooledCyl(envGroup, 0.032, 0.028, 0.09, 10, getPooledStdMat('#f6d799', 0.22, 0.1, '#ffb85c', 0.8), 1.18, 0.83, -1.42);
      addPooledCyl(envGroup, 0.032, 0.028, 0.09, 10, getPooledStdMat('#e59888', 0.25, 0.1), 1.28, 0.83, -1.46);
      addPooledCyl(envGroup, 0.055, 0.07, 0.16, 14, getPooledStdMat('#c88a5b', 0.5, 0.1), 1.54, 0.86, -1.48);
      addPooledCyl(envGroup, 0.11, 0.15, 0.2, 14, lampShadeMat, 1.54, 1.04, -1.48, false, false);

      if (storyProps.partyCooler) {
        envGroup.add(buildPartyCoolerProp(-1.14, -0.66));
      }
      envGroup.add(buildFestoonStringLights(2.14, -1.32, '#ffd588'));
      envGroup.add(buildPottedPlant(-1.62, -1.24, 1.04));
      break;
    }

    case 'evening-bistro-street':
    case 'halloween-evening': {
      const isHalloween = plan.envTheme === 'halloween-evening';
      const floorMat = getPooledStdMat(isHalloween ? '#4e4552' : '#5e564f', 0.76, 0.05);
      const paverLineMat = getPooledStdMat(isHalloween ? '#3e3642' : '#4b443e', 0.82, 0.04);
      const backWallMat = getPooledStdMat(isHalloween ? '#302740' : '#314057', 0.88, 0.02);
      const wainscotMat = getPooledStdMat(isHalloween ? '#3e334f' : '#3f3834', 0.84, 0.04);
      const trimMat = getPooledStdMat(isHalloween ? '#695a7a' : '#736559', 0.72, 0.06);
      const windowFrameMat = getPooledStdMat('#4a392c', 0.58, 0.1);
      const doorWoodMat = getPooledStdMat('#5b3e2b', 0.62, 0.08);
      const brassMat = getPooledStdMat('#cfa462', 0.34, 0.68);
      const warmWindowMat = getPooledStdMat(
        '#ffe5b0',
        0.24,
        0.05,
        isHalloween ? '#ff9d3b' : '#ffc56d',
        0.92
      );
      const interiorSilhouetteMat = getPooledStdMat('#8f5d38', 0.75, 0.04, '#b87642', 0.35);
      const interiorGlobeMat = getPooledStdMat('#fff6dc', 0.18, 0, '#ffd98e', 1.65);
      const awningMat = getPooledStdMat(isHalloween ? '#7a4229' : '#853e38', 0.78, 0.02);
      const stripeMat = getPooledStdMat('#f4ead8', 0.82, 0.01);

      const floor = addPooledPlane(envGroup, 26, 12, floorMat, 0, 0, 0, true);
      floor.rotation.x = -Math.PI / 2;
      for (let px = -2.2; px <= 2.21; px += 0.76) {
        addPooledBox(envGroup, 0.024, 0.003, 3.6, paverLineMat, px, 0.002, 0.18, false, true);
      }

      if (storyProps.walkHomeLamps) {
        // Tree-lined twilight residential sidewalk with warm iron streetlamps (`l24-conv-2`)
        addPooledPlane(envGroup, 28, 7, getPooledStdMat('#243047', 0.94, 0, '#2e3e5c', 0.24), 0, 3.2, -3.6, false);
        const iron = getPooledStdMat('#262e38', 0.45, 0.55);
        for (const lx of [-1.42, 1.42]) {
          addPooledCyl(envGroup, 0.03, 0.046, 2.25, 10, iron, lx, 1.12, -1.62);
          addPooledSphere(envGroup, 0.095, 14, 10, interiorGlobeMat, lx, 2.28, -1.62, false, false);
        }
        const nightLeaf = getPooledStdMat('#2d473d', 0.85, 0.01);
        for (const tx of [-2.05, 0.05, 2.1]) {
          addPooledCyl(envGroup, 0.075, 0.1, 1.5, 10, doorWoodMat, tx, 0.75, -2.35);
          addPooledSphere(envGroup, 0.54, 14, 10, nightLeaf, tx, 1.82, -2.35);
        }
      } else {
        addPooledPlane(envGroup, 26, 6, backWallMat, 0, 3.0, -1.92, true);
        addPooledBox(envGroup, 26, 0.82, 0.05, wainscotMat, 0, 0.41, -1.89, false, true);
        addPooledBox(envGroup, 26, 0.05, 0.08, trimMat, 0, 0.84, -1.88, false, true);

        addPooledBox(envGroup, 0.92, 2.02, 0.07, windowFrameMat, 0, 1.01, -1.87, false, true);
        addPooledBox(envGroup, 0.8, 1.94, 0.075, doorWoodMat, 0, 0.97, -1.86, false, true);
        addPooledBox(envGroup, 0.58, 0.86, 0.082, warmWindowMat, 0, 1.38, -1.855, false, false);
        addPooledBox(envGroup, 0.026, 0.86, 0.09, windowFrameMat, 0, 1.38, -1.848, false, false);
        addPooledBox(envGroup, 0.58, 0.026, 0.09, windowFrameMat, 0, 1.38, -1.848, false, false);
        addPooledCyl(envGroup, 0.012, 0.012, 0.18, 8, brassMat, 0.3, 0.96, -1.81, false, false);

        for (const wx of [-1.32, 1.32]) {
          addPooledBox(envGroup, 1.14, 1.16, 0.065, windowFrameMat, wx, 1.42, -1.88, false, false);
          addPooledBox(envGroup, 1.0, 1.02, 0.07, warmWindowMat, wx, 1.42, -1.872, false, false);
          addPooledSphere(envGroup, 0.055, 10, 8, interiorGlobeMat, wx - 0.18, 1.66, -1.835, false, false);
          addPooledSphere(envGroup, 0.05, 10, 8, interiorGlobeMat, wx + 0.2, 1.62, -1.835, false, false);
          addPooledBox(envGroup, 0.88, 0.16, 0.074, interiorSilhouetteMat, wx, 1.04, -1.868, false, false);
          addPooledBox(envGroup, 0.03, 1.02, 0.082, windowFrameMat, wx, 1.42, -1.86, false, false);
          addPooledBox(envGroup, 1.0, 0.03, 0.082, windowFrameMat, wx, 1.45, -1.86, false, false);

          if (!storyProps.cinemaMarquee) {
            addPooledBox(envGroup, 1.16, 0.13, 0.14, getPooledStdMat('#6d4c38', 0.76, 0.04), wx, 0.79, -1.81);
            for (const ox of [-0.36, -0.12, 0.12, 0.36]) {
              addPooledSphere(envGroup, 0.068, 10, 8, getPooledStdMat(isHalloween ? '#b86432' : '#4f7a55', 0.82, 0.01), wx + ox, 0.88, -1.8);
            }
          }
        }

        for (const lx of [-0.6, 0.6]) {
          addPooledBox(envGroup, 0.07, 0.2, 0.03, brassMat, lx, 1.54, -1.87, false, false);
          addPooledCyl(envGroup, 0.046, 0.038, 0.14, 10, interiorGlobeMat, lx, 1.56, -1.82, false, false);
        }

        if (storyProps.cinemaMarquee) {
          // Glowing vintage cinema marquee canopy overhead (`l7-conv-2`)
          addPooledBox(envGroup, 3.8, 0.32, 0.46, getPooledStdMat('#322638', 0.45, 0.35), 0, 2.24, -1.62);
          addPooledBox(envGroup, 3.55, 0.2, 0.48, getPooledStdMat('#fff6dc', 0.2, 0, '#ffe399', 1.45), 0, 2.24, -1.615, false, false);
        } else {
          const awning = addPooledBox(envGroup, 4.2, 0.065, 0.52, awningMat, 0, 2.15, -1.64);
          awning.rotation.x = 0.24;
          for (let sx = -1.8; sx <= 1.81; sx += 0.6) {
            const st = addPooledBox(envGroup, 0.28, 0.068, 0.525, stripeMat, sx, 2.15, -1.64, false, false);
            st.rotation.x = 0.24;
          }
          envGroup.add(buildFestoonStringLights(2.14, -1.24, isHalloween ? '#ff9d3b' : '#ffd58a'));
        }

        if (isHalloween) {
          envGroup.add(buildPumpkinProp(-1.38, 0, -1.16, 1.1));
          envGroup.add(buildPumpkinProp(1.42, 0, -1.14, 0.94));
        } else {
          envGroup.add(buildPottedPlant(1.56, -1.26, 1.05));
        }
      }
      break;
    }

    case 'clinic-store':
    default: {
      const floorMat = getPooledStdMat('#dce1e6', 0.68, 0.04);
      const wallMat = getPooledStdMat('#f5f7fa', 0.9, 0.01);
      const wainscotMat = getPooledStdMat('#e6ecf2', 0.86, 0.02);
      const counterMat = getPooledStdMat('#c59e78', 0.64, 0.04);
      const slatDarkMat = getPooledStdMat('#9e7854', 0.68, 0.04);
      const topMat = getPooledStdMat('#ffffff', 0.4, 0.05);
      const accentMat = getPooledStdMat('#5c829e', 0.58, 0.08);
      const shelfWoodMat = getPooledStdMat('#b9926c', 0.64, 0.04);

      const floor = addPooledPlane(envGroup, 26, 12, floorMat, 0, 0, 0, true);
      floor.rotation.x = -Math.PI / 2;
      addPooledPlane(envGroup, 26, 6, wallMat, 0, 3.0, -1.82, true);
      addPooledBox(envGroup, 26, 0.86, 0.035, wainscotMat, 0, 0.43, -1.79, false, true);

      envGroup.add(
        buildScenicWindow({
          x: -1.46,
          y: 1.48,
          z: -1.77,
          w: 0.96,
          h: 1.1,
          frameHex: '#607385',
          skyHex: '#cde6f8',
          showFoliage: true,
        })
      );

      addPooledBox(envGroup, 1.18, 0.24, 0.04, accentMat, 0.1, 1.78, -1.78, false, false);
      addPooledBox(envGroup, 0.76, 0.035, 0.046, topMat, 0.1, 1.81, -1.775, false, false);
      addPooledBox(envGroup, 0.48, 0.022, 0.046, getPooledStdMat('#d4e4f2', 0.5, 0), 0.1, 1.74, -1.775, false, false);

      for (const sy of [1.28, 1.62]) {
        addPooledBox(envGroup, 0.86, 0.035, 0.2, shelfWoodMat, 1.34, sy, -1.7);
      }
      for (const [bx, by, bHex] of [
        [1.08, 1.35, '#83a8c2'],
        [1.24, 1.36, '#e2b987'],
        [1.44, 1.35, '#8fb399'],
        [1.16, 1.69, '#d99b84'],
        [1.38, 1.7, '#7c9ab5'],
      ] as const) {
        addPooledBox(envGroup, 0.11, 0.11, 0.1, getPooledStdMat(bHex, 0.6, 0.02), bx, by, -1.68);
      }

      const cZ = plan.blocking === 'counter-chat' ? -0.92 : -1.42;
      addPooledBox(envGroup, 1.85, 0.92, 0.42, counterMat, 0.04, 0.46, cZ);
      for (let sx = -0.76; sx <= 0.85; sx += 0.18) {
        addPooledBox(envGroup, 0.022, 0.86, 0.43, slatDarkMat, sx, 0.45, cZ, false, true);
      }
      addPooledBox(envGroup, 1.94, 0.045, 0.48, topMat, 0.04, 0.945, cZ);
      const posScreen = addPooledBox(envGroup, 0.22, 0.15, 0.02, getPooledStdMat('#344252', 0.35, 0.4), 0.38, 1.05, cZ + 0.04);
      posScreen.rotation.y = -0.25;
      posScreen.rotation.x = -0.2;
      envGroup.add(buildPottedPlant(-1.56, -1.22, 1.02));
      break;
    }
  }

  // --- Conversational Furniture Matched to Blocking Mode ---
  if (plan.setKind === 'car-ride' || plan.setKind === 'plane-row' || plan.setKind === 'exam-room' || plan.setKind === 'hair-salon' || plan.setKind === 'ramen-counter') {
    // The dedicated set already has accurate seats; do not add café furniture.
  } else if (plan.blocking === 'desk-dropby') {
    const seatedSlot =
      plan.deskOwnerSide === 'right' ? plan.rightSlots[0]! : plan.leftSlots[0]!;
    envGroup.add(buildCafeChair(seatedSlot.x, seatedSlot.z, seatedSlot.rotY, '#434d59', '#5c6c7d'));
    envGroup.add(buildModernOfficeDesk(seatedSlot.x, seatedSlot.z, plan.deskOwnerSide, storyProps.tissueBox, storyProps.icedLatte));
  } else if (plan.blocking === 'table-dropby') {
    const seatedSlot =
      plan.deskOwnerSide === 'right' ? plan.rightSlots[0]! : plan.leftSlots[0]!;
    if (plan.envTheme === 'cafe-interior') {
      envGroup.add(buildCafeChair(seatedSlot.x, seatedSlot.z, seatedSlot.rotY, '#7a563b', '#dfd5c6'));
      const tbl = buildPedestalTable('#d8c8b4', '#3a3532', 'cafe', { laptop: storyProps.laptopOnTable });
      tbl.position.set(plan.deskOwnerSide === 'left' ? -0.06 : 0.06, 0, 0.04);
      envGroup.add(tbl);
    } else if (plan.envTheme === 'home-cozy') {
      envGroup.add(buildLoungeChair(seatedSlot.x, seatedSlot.z, seatedSlot.rotY, '#cfc3b3'));
      // Coffee table with bowl of chips for watch party
      const ct = new THREE.Group();
      addPooledCyl(ct, 0.28, 0.28, 0.028, 14, getPooledStdMat('#9c7451', 0.62, 0.04), -0.04, 0.39, 0.16);
      for (const [lx, lz] of [
        [-0.2, 0.06],
        [0.12, 0.06],
        [-0.04, 0.3],
      ] as const) {
        addPooledCyl(ct, 0.018, 0.014, 0.38, 8, getPooledStdMat('#9c7451', 0.62, 0.04), lx, 0.19, lz);
      }
      addPooledCyl(ct, 0.095, 0.065, 0.068, 14, getPooledStdMat('#e2c99e', 0.5, 0.02), -0.04, 0.438, 0.16);
      envGroup.add(ct);
    }
    // Note: `gym-weight-room` and `cinema-theater` build their own bench / Row G seat directly!
  } else if (plan.blocking === 'table-service') {
    const dinerSide: 'left' | 'right' = plan.deskOwnerSide === 'left' ? 'right' : 'left';
    const dinerSlot = dinerSide === 'right' ? plan.rightSlots[0]! : plan.leftSlots[0]!;
    envGroup.add(buildCafeChair(dinerSlot.x, dinerSlot.z, dinerSlot.rotY, '#61422e', '#d6c8b8'));
    envGroup.add(buildTablesideDinnerSet(dinerSide, storyProps.toGoBox, isNight));
  } else if (plan.blocking === 'service-counter') {
    if (!plan.setKind) envGroup.add(buildServiceCounterFurniture(plan));
  } else if (plan.blocking === 'split-call') {
    const leftSlot = plan.leftSlots[0];
    const rightSlot = plan.rightSlots[0];
    if (plan.splitHalves?.leftSeated && leftSlot) {
      envGroup.add(
        plan.splitHalves.leftEnv === 'home-sofa' || plan.splitHalves.leftEnv === 'home-evening'
          ? buildLoungeChair(leftSlot.x, leftSlot.z, leftSlot.rotY, '#cfc3b3')
          : buildCafeChair(leftSlot.x, leftSlot.z, leftSlot.rotY, '#525f6d', '#c9d2db')
      );
    }
    if (plan.splitHalves?.rightSeated && rightSlot) {
      envGroup.add(
        plan.splitHalves.rightEnv === 'home-sofa' || plan.splitHalves.rightEnv === 'home-evening'
          ? buildLoungeChair(rightSlot.x, rightSlot.z, rightSlot.rotY, '#cfc3b3')
          : buildCafeChair(rightSlot.x, rightSlot.z, rightSlot.rotY, '#525f6d', '#c9d2db')
      );
    }
  } else if (plan.blocking === 'seated-bench') {
    envGroup.add(buildParkBench(0, -0.04, 0, 1.44));
  } else if (plan.blocking === 'seated-table') {
    const isOffice = plan.envTheme === 'office-meeting';
    const isIelts = Boolean(plan.sceneId?.startsWith('ielts-speaking-'));
    const chairWood = isOffice ? '#434d59' : isNight ? '#5d402c' : '#7a563b';
    const chairCushion = isOffice ? '#5c6c7d' : '#dfd5c6';
    for (const slot of [...plan.leftSlots, ...plan.rightSlots]) {
      envGroup.add(buildCafeChair(slot.x, slot.z, slot.rotY, chairWood, chairCushion));
    }
    const tableVariant = isOffice
      ? 'office'
      : storyProps.dinnerTableSet
        ? 'dinner'
        : isNight
          ? 'bistro-evening'
          : 'cafe';
    const tableTopHex = isOffice
      ? '#e5dfd5'
      : storyProps.dinnerTableSet && isNight
        ? '#f3ede2'
        : isNight
          ? '#8e6849'
          : '#d8c8b4';
    const tableBaseHex = isOffice ? '#48525e' : '#3a3532';
    envGroup.add(
      buildPedestalTable(tableTopHex, tableBaseHex, tableVariant, {
        laptop: storyProps.laptopOnTable,
        toGoBox: storyProps.toGoBox,
        exam: isIelts,
      })
    );
  } else if (plan.blocking === 'seated-lounge') {
    for (const slot of [...plan.leftSlots, ...plan.rightSlots]) {
      envGroup.add(buildLoungeChair(slot.x, slot.z, slot.rotY, '#cfc3b3'));
    }
    const coffeeTable = new THREE.Group();
    const oakMat = getPooledStdMat('#9c7451', 0.62, 0.04);
    addPooledCyl(coffeeTable, 0.28, 0.28, 0.028, 22, oakMat, 0, 0.39, 0.14);
    for (const [lx, lz] of [
      [-0.16, 0.02],
      [0.16, 0.02],
      [0, 0.28],
    ] as const) {
      addPooledCyl(coffeeTable, 0.018, 0.014, 0.38, 8, oakMat, lx, 0.19, lz);
    }
    envGroup.add(coffeeTable);
    if (storyProps.cardGameDeck) envGroup.add(buildCardGameProp(0.405, 0.14));
    if (storyProps.takeoutBoxes) envGroup.add(buildTakeoutBoxesProp(0.405, 0.14));
  }

  if (plan.blocking === 'split-call') buildRemoteCommunication(envGroup,plan);
  scene.add(envGroup);
  return envGroup;
}
