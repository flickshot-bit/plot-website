/**
 * Photo credits for the location photography shown on each Rung.
 * All images are licensed Creative Commons (CC BY-SA, one CC BY) and sourced from Wikimedia Commons.
 * They show nearby regional landmarks for context only — they are not the project sites.
 */
export interface PhotoCredit {
  /** Matches the project id, e.g. 'rung-1' */
  id: string
  subject: string
  area: string
  creator: string
  licence: 'CC BY 3.0' | 'CC BY-SA 3.0' | 'CC BY-SA 4.0'
  licenceUrl: string
  source: string
}

const by3 = 'https://creativecommons.org/licenses/by/3.0/'
const sa3 = 'https://creativecommons.org/licenses/by-sa/3.0/'
const sa4 = 'https://creativecommons.org/licenses/by-sa/4.0/'

export const photoCredits: PhotoCredit[] = [
  { id: 'rung-1', subject: 'Golghar', area: 'Patna', creator: 'Shivamsetu', licence: 'CC BY-SA 4.0', licenceUrl: sa4, source: 'https://commons.wikimedia.org/wiki/File:Golghar_01.jpg' },
  { id: 'rung-2', subject: 'The Ganga at sunset, Mishri Ghat', area: 'Patna', creator: 'Summit Kumar Shaurya', licence: 'CC BY-SA 4.0', licenceUrl: sa4, source: 'https://commons.wikimedia.org/wiki/File:Sunset_view_of_Ganga_Ghat.jpg' },
  { id: 'rung-3', subject: 'Patna Museum', area: 'Patna', creator: 'Bishwajeet Kumar', licence: 'CC BY-SA 3.0', licenceUrl: sa3, source: 'https://commons.wikimedia.org/wiki/File:Patna_Museum.jpg' },
  { id: 'rung-4', subject: 'Nepali Temple, Kaunhara Ghat', area: 'Hajipur', creator: 'prabhat Kumar', licence: 'CC BY-SA 3.0', licenceUrl: sa3, source: 'https://commons.wikimedia.org/wiki/File:Nepali_Chhawani_Mandir_Hajipur.JPG' },
  { id: 'rung-5', subject: 'Prem Mandir', area: 'Vrindavan', creator: 'Biswarup Ganguly', licence: 'CC BY 3.0', licenceUrl: by3, source: 'https://commons.wikimedia.org/wiki/File:Prem_Mandir_-_Vrindaban_2013-02-22_4834.JPG' },
]

export const creditFor = (id: string) => photoCredits.find((c) => c.id === id)
