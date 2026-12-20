// The entry point and React.lazy share the same imports. A direct link can
// start its screen while the navigation shell is still on the wire.
export const loadSocialFluency = () => import('./social-fluency/SocialFluencyLesson')
export const loadFoundation = () => import('./Foundation')
export const loadLibrary = () => import('./Library')
export const loadHome = () => import('./Home')
export const loadConnect = () => import('./ArticoConnect')
export const loadProgress = () => import('./Progress')
export const loadSelfAssessment = () => import('./SelfAssessment')
export const loadApplication = () => import('./Application')
export const loadIeltsCourse = () => import('./IeltsCourse')
export const loadToeicCourse = () => import('./ToeicCourse')
export const loadOtherHalf = () => import('./OtherHalfCourse')
export const loadVocabulary = () => import('./Vocabulary')
