import { britishSpelling } from '../britishSpelling.ts'

// The everyday words that change in British English, for the sentences around the word being
// learned. A word that is itself a card is a card of its own (senses.ts): lift, flat, queue.

const VOCABULARY: [RegExp, string][] = [
  [/\bmovies\b/g, 'films'], [/\bmovie\b/g, 'film'], [/\bsoccer\b/g, 'football'],
  [/\b([Aa])n apartment\b/g, '$1 flat'], [/\bapartment(s?)\b/g, 'flat$1'], [/\b([Aa])n elevator\b/g, '$1 lift'], [/\belevator(s?)\b/g, 'lift$1'],
  [/\bgas (station|tank)/g, 'petrol $1'], [/\ba lot of gas\b/g, 'a lot of petrol'], [/\bsomething like gas or oil\b/g, 'something like petrol or oil'],
  [/\bon weekends\b/g, 'at weekends'], [/\bto get downtown\b/g, 'to get to the city centre'], [/\boffice downtown\b/g, 'office in the city centre'],
  [/\bmall\b/g, 'shopping centre'], [/\b([Tt])he store\b/g, '$1he shop'], [/\bvacation(s?)\b/g, 'holiday$1'], [/\bcookie(s?)\b/g, 'biscuit$1'],
  [/\bin the trash\b/g, 'in the bin'], [/\btrash\b/g, 'rubbish'], [/\btruck\b/g, 'lorry'], [/\btrucks\b/g, 'lorries'], [/\bflashlight(s?)\b/g, 'torch$1'],
  [/\btorchs\b/g, 'torches'], [/\bThe last subway\b/g, 'The last train'], [/\bin the subway\b/g, 'in the station'], [/\bsubway\b/g, 'underground'], [/\bhighway\b/g, 'motorway'], [/\bin the yard\b/g, 'in the garden'], [/\bThese chips\b/g, 'These crisps'],
  [/\bparking lot(s?)\b/g, 'car park$1'], [/\bsidewalk(s?)\b/g, 'pavement$1'], [/\bgarbage\b/g, 'rubbish'], [/\bOn weekends\b/g, 'At weekends'], [/\bin the mail\b/g, 'in the post'],
  [/\bfries\b/g, 'chips'], [/(\btraffic|\bcoffee ____|\ba ____) downtown\b/g, '$1 in the city centre'],
  [/\b([Tt])he stores\b/g, '$1he shops'], [/\brecord store\b/g, 'record shop'], [/\bin this store\b/g, 'in this shop'],
  [/\bsick\b/g, 'ill'], [/\bfor college\b/g, 'for university'], [/\bthe check this\b/g, 'the cheque this'], [/\bfor rent at\b/g, 'for hire at'],
  [/\brent (?=a (sleeping|surf|wet)|a ____)/g, 'hire '], [/\b([Tt])he bathroom (?=is over|is the first)/g, '$1he toilet '],
  [/\bbathroom in the bus station\b/g, 'toilet in the bus station'], [/\bafter the hike\b/g, 'after the walk'],
  [/\bthe line at (the border|customs|____)/g, 'the queue at $1'], [/\bThe line at ____/g, 'The queue at ____'],
]

/** A text of the British trip: vocabulary first, then spelling. */
export const inBritishEnglish = (text: string): string => britishSpelling(VOCABULARY.reduce((t, [from, to]) => t.replace(from, to), text))
