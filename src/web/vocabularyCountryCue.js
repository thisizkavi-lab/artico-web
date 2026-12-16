import { regions } from './vocabularyLesson01.js'

// These are the visual clues, not the country names or nationality answers.
// The focus deck exposes the clue in target-language English to assistive tech.
const flagClues={
  ar:'Light-blue, white and light-blue horizontal bands; a golden sun in the center.',
  au:'Dark blue, with the Union Jack in the top left, a large white star below and five white stars on the right.',
  br:'A yellow diamond on green with a blue globe and a curved white band.',
  ca:'A red maple leaf on white between two red bands.',
  cn:'Red, with one large and four smaller yellow stars in the top left.',
  cz:'A blue triangle on the left with white above red.',
  eg:'Red, white and black horizontal bands with a gold eagle at the center.',
  fr:'Blue, white and red vertical bands, from left to right.',
  de:'Black, red and gold horizontal bands, from top to bottom.',
  gr:'Blue and white horizontal stripes with a white cross in a blue top-left square.',
  in:'Saffron, white and green horizontal bands with a navy wheel in the center.',
  id:'Two plain horizontal bands: red above white.',
  jp:'A red circle in the middle of a white field.',
  mx:'Green, white and red vertical bands with an eagle and snake on a cactus in the center.',
  mn:'Red, blue and red vertical bands with a gold symbol on the left.',
  np:'Two stacked crimson pennants edged in blue, with a white moon above a white sun.',
  nl:'Red, white and blue horizontal bands, from top to bottom.',
  nz:'Dark blue with the Union Jack in the top left and four red stars edged in white on the right.',
  pk:'Dark green with a white band on the left and a white crescent and star.',
  ph:'Blue above red, with a white triangle holding a yellow sun and three stars.',
  pl:'Two plain horizontal bands: white above red.',
  pt:'A narrow green field next to a wider red field, with a shield and golden sphere on their boundary.',
  ie:'Green, white and orange vertical bands, from left to right.',
  ru:'White, blue and red horizontal bands, from top to bottom.',
  sg:'Red above white, with a white crescent and five stars in the top left.',
  sk:'White, blue and red horizontal bands with a shield bearing a white double cross towards the left.',
  za:'A green sideways Y edged in white between red and blue, with a gold-edged black triangle at the left.',
  kr:'A red and blue circle on white, surrounded by four groups of black bars.',
  es:'Two red horizontal bands around a wider gold band, with a coat of arms left of center.',
  th:'Red, white, wide blue, white and red horizontal bands.',
  tr:'A white crescent and five-pointed star on red.',
  ae:'A vertical red band on the left and horizontal green, white and black bands on the right.',
  gb:'Overlapping straight and diagonal red and white crosses on dark blue.',
  us:'Red and white horizontal stripes with a group of white stars on blue in the top left.',
}
export const countryFlagClue = code => flagClues[code] || ''

const labels={
  ne:['सबै क्षेत्र','उत्तर र दक्षिण अमेरिका','युरोप','अफ्रिका','एसिया','ओसियानिया'],
  zh:['所有地区','美洲','欧洲','非洲','亚洲','大洋洲'],
  ko:['모든 지역','아메리카','유럽','아프리카','아시아','오세아니아'],
}
const filter={
  en:['Filter countries by region','Close regions'],
  ja:['国を地域で絞り込む','地域の一覧を閉じる'],
  ne:['क्षेत्रअनुसार देश छान्नुहोस्','क्षेत्रसूची बन्द गर्नुहोस्'],
  zh:['按地区筛选国家','关闭地区列表'],
  ko:['지역별로 나라 좁혀 보기','지역 선택 닫기'],
}
export function countryRegions(lang) {
  return {
    control:filter[lang] || filter.en,
    options:regions.map(({id,en,ja},i)=>({id,title:(lang==='ja'&&(id==='all'?'全地域':ja))||labels[lang]?.[i]||en,original:en})),
  }
}
export const inCountryRegion = (word,region) => region==='all' || word.regions?.includes(region)===true
export const countryPracticeGroup = group => group==='all' || group==='country-names' || group==='nationalities'
