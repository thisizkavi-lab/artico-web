import { countries, placePhrases, placeWords } from './vocabularyLesson01.js'

// Keep the editor's written variants together as the answer on one card.
// Every audio key is the exact key in the original Topic 01 recording index.
export function countryPracticeGroups() {
  return [
    {
      id: 'country-names',
      title: 'Country names',
      ja: '国名',
      items: countries.map(item => ({
        term: item.country,
        ja: item.ja,
        flag: item.code,
        regions: item.regions,
        countryRole: 'country',
        audioKey: item.country,
      })),
    },
    {
      id: 'nationalities',
      title: 'Nationalities',
      ja: '国籍',
      items: countries.map(item => ({
        term: item.nationality,
        ja: item.nationalityJa,
        flag: item.code,
        regions: item.regions,
        countryRole: 'nationality',
        countryPrompt: item.country.split(' / ')[0],
        note: item.country,
        audioKey: item.country + '. ' + item.nationality,
        audioPaired: true,
      })),
    },
    {
      id: 'places-and-origins',
      title: 'Places and origins',
      ja: '場所と出身地',
      items: placeWords.map(item => ({ term: item.en, ja: item.ja, audioKey: item.en })),
    },
    {
      id: 'where-you-are-from',
      title: 'Talking about where you are from',
      ja: '出身地について話す',
      items: placePhrases.map(item => ({ term: item.en, ja: item.ja, audioKey: item.en })),
    },
  ]
}
