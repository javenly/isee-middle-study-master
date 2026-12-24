import { VocabSet, VocabWord } from './types';
import { ISEE_MIDDLE_CSV_WORDS } from './isee-middle-csv-words';

function mergeUniqueWords(base: VocabWord[], extra: VocabWord[]): VocabWord[] {
  const byWord = new Map<string, VocabWord>();
  const result: VocabWord[] = [];

  for (const w of base) {
    const key = w.word.trim().toLowerCase();
    if (!byWord.has(key)) {
      const copy: VocabWord = { ...w, synonyms: [...w.synonyms] };
      byWord.set(key, copy);
      result.push(copy);
    }
  }

  for (const w of extra) {
    const key = w.word.trim().toLowerCase();
    const existing = byWord.get(key);
    if (existing) {
      const existingSyns = new Set(existing.synonyms.map((s) => s.toLowerCase()));
      for (const s of w.synonyms) {
        if (!existingSyns.has(s.toLowerCase()) && s.toLowerCase() !== key) {
          existing.synonyms.push(s);
          existingSyns.add(s.toLowerCase());
        }
      }
      if (!existing.definition && w.definition) {
        existing.definition = w.definition;
      }
    } else {
      const copy: VocabWord = { ...w, synonyms: [...w.synonyms] };
      byWord.set(key, copy);
      result.push(copy);
    }
  }

  return result;
}

export const PREMADE_SETS: VocabSet[] = [
  {
    id: 'isee-middle',
    title: 'ISEE Middle Level',
    subtitle: 'Grades 7 – 8 Vocabulary & Synonyms (Full Expanded Set)',
    category: 'isee-middle',
    categoryLabel: 'ISEE Middle',
    description: 'Expanded Middle Level list combining curated ISEE words with the complete 562-word spreadsheet and reading comprehension synonyms.',
    badgeColor: 'indigo',
    words: mergeUniqueWords([
      {
        id: 'm-1',
        word: 'abode',
        synonyms: ["dwelling","residence","habitation","quarters"],
        definition: 'home; residence',
        partOfSpeech: 'noun',
        example: 'Welcome to my humble abode.',
        antonyms: ["wilderness","open"]
      },
      {
        id: 'm-2',
        word: 'ajar',
        synonyms: ["partly open","unlatched","open slightly","gaping"],
        definition: 'partly open',
        partOfSpeech: 'adj',
        example: 'The door was left ajar.',
        antonyms: ["closed","shut","locked"]
      },
      {
        id: 'm-3',
        word: 'allege',
        synonyms: ["assert","claim","charge","contend"],
        definition: 'assert without proof',
        partOfSpeech: 'verb',
        example: 'He is alleged to have stolen the money.',
        antonyms: ["deny","disprove","retract"]
      },
      {
        id: 'm-4',
        word: 'annual',
        synonyms: ["yearly","perennial","once-a-year","recurrent"],
        definition: 'occurring once a year',
        partOfSpeech: 'adj',
        example: 'The company holds its annual meeting every June.',
        antonyms: ["perpetual","daily"]
      },
      {
        id: 'm-5',
        word: 'bellow',
        synonyms: ["roar","shout","holler","howl"],
        definition: 'shout in a deep voice',
        partOfSpeech: 'adj',
        example: 'He bellowed in anger.',
        antonyms: ["whisper","murmur"]
      },
      {
        id: 'm-6',
        word: 'bigot',
        synonyms: ["chauvinist","zealot","partisan","sectarian"],
        definition: 'person intolerant of different opinions',
        partOfSpeech: 'noun',
        example: 'He is a religious bigot.',
        antonyms: ["liberal","humanitarian"]
      },
      {
        id: 'm-7',
        word: 'cite',
        synonyms: ["quote","reference","mention","commend"],
        definition: 'quotex mention',
        partOfSpeech: 'verb',
        example: 'He cited several examples.',
        antonyms: ["ignore","plagiarize"]
      },
      {
        id: 'm-8',
        word: 'comply',
        synonyms: ["obey","conform","acquiesce","adhere"],
        definition: 'follow rulesx obey',
        partOfSpeech: 'verb',
        example: 'Ulease comply with the instructions.',
        antonyms: ["defy","refuse","rebel"]
      },
      {
        id: 'm-9',
        word: 'debate',
        synonyms: ["discuss","deliberate","dispute","contend"],
        definition: 'formal discussionx argue',
        partOfSpeech: 'adj',
        example: 'ghey will debate the issue tonight.',
        antonyms: ["concur","agree"]
      },
      {
        id: 'm-10',
        word: 'debut',
        synonyms: ["premiere","launch","introduction","inauguration"],
        definition: 'first appearance',
        partOfSpeech: 'noun',
        example: 'dhe made her debut at age .',
        antonyms: ["farewell","retirement"]
      },
      {
        id: 'm-11',
        word: 'devour',
        synonyms: ["consume","gobble","engulf","swallow"],
        definition: 'eat hungrily',
        partOfSpeech: 'verb',
        example: 'He devoured his lunch.',
        antonyms: ["nibble","abstain"]
      },
      {
        id: 'm-12',
        word: 'dismal',
        synonyms: ["gloomy","dreary","bleak","depressing"],
        definition: 'gloomyx depressing',
        partOfSpeech: 'adj',
        example: 'The weather was dismal.',
        antonyms: ["cheerful","bright","optimistic"]
      },
      {
        id: 'm-13',
        word: 'dub',
        synonyms: ["nickname","designate","christen","label"],
        definition: 'give a namex label',
        partOfSpeech: 'verb',
        example: 'He was dubbed VThe King.V',
        antonyms: ["misname","strip"]
      },
      {
        id: 'm-14',
        word: 'effects',
        synonyms: ["consequences","results","outcomes","possessions"],
        definition: 'resultsx belongings',
        partOfSpeech: 'noun',
        example: 'The movieTs effects are impressive.',
        antonyms: ["causes","origins"]
      },
      {
        id: 'm-15',
        word: 'elation',
        synonyms: ["euphoria","joy","jubilation","exultation"],
        definition: 'great happiness',
        partOfSpeech: 'noun',
        example: 'dhe was filled with elation at the news.',
        antonyms: ["depression","despair"]
      },
      {
        id: 'm-16',
        word: 'elite',
        synonyms: ["exclusive","premier","aristocratic","privileged"],
        definition: 'best groupx top level',
        partOfSpeech: 'noun',
        example: 'He is a member of the elite.',
        antonyms: ["common","ordinary","plebeian"]
      },
      {
        id: 'm-17',
        word: 'enhance',
        synonyms: ["improve","boost","upgrade","heighten"],
        definition: 'improvex increase',
        partOfSpeech: 'verb',
        example: 'The photo was enhanced digitally.',
        antonyms: ["worsen","diminish","degrade"]
      },
      {
        id: 'm-18',
        word: 'ensue',
        synonyms: ["follow","result","succeed","arise"],
        definition: 'happen as a result',
        partOfSpeech: 'verb',
        example: 'Uanic ensued after the explosion.',
        antonyms: ["precede","cause"]
      },
      {
        id: 'm-19',
        word: 'epidemic',
        synonyms: ["outbreak","plague","scourge","pandemic"],
        definition: 'widespread diseasex common',
        partOfSpeech: 'adj',
        example: 'The flu epidemic spread quickly.',
        antonyms: ["cure","health"]
      },
      {
        id: 'm-20',
        word: 'erratic',
        synonyms: ["unpredictable","inconsistent","irregular","capricious"],
        definition: 'unpredictablex inconsistent',
        partOfSpeech: 'adj',
        example: 'His behavior became erratic.',
        antonyms: ["consistent","steady","regular"]
      },
      {
        id: 'm-21',
        word: 'essential',
        synonyms: ["crucial","vital","indispensable","fundamental"],
        definition: 'absolutely necessary; extremely important',
        partOfSpeech: 'adj',
        example: 'Water is essential for all known forms of life.',
        antonyms: ["dispensable","unnecessary"]
      },
      {
        id: 'm-22',
        word: 'evaluate',
        synonyms: ["assess","appraise","judge","gauge"],
        definition: 'assessx judge',
        partOfSpeech: 'verb',
        example: 'The teacher will evaluate your essay.',
        antonyms: ["neglect","disregard"]
      },
      {
        id: 'm-23',
        word: 'eventful',
        synonyms: ["action-packed","memorable","busy","momentous"],
        definition: 'full of important events',
        partOfSpeech: 'adj',
        example: 't was an eventful year.',
        antonyms: ["dull","uneventful","monotonous"]
      },
      {
        id: 'm-24',
        word: 'exasperate',
        synonyms: ["infuriate","irritate","provoke","vex"],
        definition: 'annoy extremely',
        partOfSpeech: 'verb',
        example: 'The noise exasperated him.',
        antonyms: ["soothe","calm","placate"]
      },
      {
        id: 'm-25',
        word: 'exemplify',
        synonyms: ["illustrate","embody","epitomize","demonstrate"],
        definition: 'be a typical example',
        partOfSpeech: 'verb',
        example: 'He exemplifies courage.',
        antonyms: ["misrepresent","obscure"]
      },
      {
        id: 'm-26',
        word: 'exhaust',
        synonyms: ["deplete","drain","fatigue","consume"],
        definition: 'use upx tire out b ny waste gases',
        partOfSpeech: 'verb',
        example: 'The climb exhausted us.',
        antonyms: ["replenish","refresh","renew"]
      },
      {
        id: 'm-27',
        word: 'exult',
        synonyms: ["rejoice","celebrate","triumph","cheer"],
        definition: 'rejoice greatlyx celebrate',
        partOfSpeech: 'verb',
        example: 'The fans exulted in victory.',
        antonyms: ["grieve","mourn","lament"]
      },
      {
        id: 'm-28',
        word: 'foster',
        synonyms: ["nurture","encourage","promote","cultivate"],
        definition: 'encouragex bring up',
        partOfSpeech: 'verb',
        example: '1ood teachers foster creativity.',
        antonyms: ["discourage","neglect","stifle"]
      },
      {
        id: 'm-29',
        word: 'frequency',
        synonyms: ["occurrence","repetition","rate","regularity"],
        definition: 'how often something happens',
        partOfSpeech: 'noun',
        example: 'The frequency of trains has increased.',
        antonyms: ["infrequency","rarity"]
      },
      {
        id: 'm-30',
        word: 'garrulous',
        synonyms: ["talkative","chatty","loquacious","voluble"],
        definition: 'excessively talkative',
        partOfSpeech: 'adj',
        example: 'He is garrulous in meetings.',
        antonyms: ["taciturn","silent","reserved"]
      },
      {
        id: 'm-31',
        word: 'genial',
        synonyms: ["friendly","affable","warm","congenial"],
        definition: 'friendly and cheerful',
        partOfSpeech: 'adj',
        example: 'The genial host made sure every guest was comfortable during the party.',
        antonyms: ["hostile","cold","aloof"]
      },
      {
        id: 'm-32',
        word: 'gradual',
        synonyms: ["step-by-step","progressive","slow","steady"],
        definition: 'happening slowly over a period of time The transition from summer to fall is usually',
        partOfSpeech: 'adj',
        example: 'gradual.',
        antonyms: ["sudden","abrupt","rapid"]
      },
      {
        id: 'm-33',
        word: 'hearty',
        synonyms: ["warm","robust","vigorous","enthusiastic"],
        definition: 'warmx healthy Happlausex mealH',
        partOfSpeech: 'adj',
        example: 'hearty meal was served.',
        antonyms: ["frail","cold","half-hearted"]
      },
      {
        id: 'm-34',
        word: 'heroic',
        synonyms: ["valiant","courageous","noble","gallant"],
        definition: 'very brave',
        partOfSpeech: 'adj',
        example: 'His heroic act saved lives.',
        antonyms: ["cowardly","craven"]
      },
      {
        id: 'm-35',
        word: 'homage',
        synonyms: ["tribute","reverence","honor","obeisance"],
        definition: 'show of great respect',
        partOfSpeech: 'noun',
        example: 'He paid homage to the heroes.',
        antonyms: ["disrespect","scorn"]
      },
      {
        id: 'm-36',
        word: 'horizontal',
        synonyms: ["flat","level","parallel","plane"],
        definition: 'flatx level; parallel to ground',
        partOfSpeech: 'adj',
        example: '#raw a horizontal line.',
        antonyms: ["vertical","upright"]
      },
      {
        id: 'm-37',
        word: 'humble',
        synonyms: ["modest","unassuming","meek","unpretentious"],
        definition: 'having or showing a modest or low estimate of onepps own importance',
        partOfSpeech: 'adj',
        example: '#espite his success] he remained humble about his achievements.',
        antonyms: ["arrogant","proud","haughty"]
      },
      {
        id: 'm-38',
        word: 'inhabitants',
        synonyms: ["residents","dwellers","occupants","natives"],
        definition: 'peoplebanimals living in a place',
        partOfSpeech: 'noun',
        example: 'The inhabitants fled from the fire.',
        antonyms: ["visitors","transients"]
      },
      {
        id: 'm-39',
        word: 'integrate',
        synonyms: ["combine","incorporate","merge","assimilate"],
        definition: 'combinex bring together',
        partOfSpeech: 'verb',
        example: 'We must integrate new ideas.',
        antonyms: ["segregate","separate"]
      },
      {
        id: 'm-40',
        word: 'interpret',
        synonyms: ["explain","clarify","translate","elucidate"],
        definition: 'explain meaning',
        partOfSpeech: 'verb',
        example: 'Ulease interpret the poem.',
        antonyms: ["misunderstand","confuse"]
      },
      {
        id: 'm-41',
        word: 'intricate',
        synonyms: ["complex","elaborate","complicated","tangled"],
        definition: 'complexx detailed',
        partOfSpeech: 'adj',
        example: 'The design is intricate and beautiful.',
        antonyms: ["simple","straightforward"]
      },
      {
        id: 'm-42',
        word: 'lavish',
        synonyms: ["luxurious","extravagant","opulent","sumptuous"],
        definition: 'very generous or rich',
        partOfSpeech: 'adj',
        example: 'ghey had a lavish wedding.',
        antonyms: ["meager","frugal","austere"]
      },
      {
        id: 'm-43',
        word: 'legitimate',
        synonyms: ["lawful","valid","authentic","authorized"],
        definition: 'lawfulx real',
        partOfSpeech: 'adj',
        example: 'ghat is a legitimate concern.',
        antonyms: ["illegal","invalid","counterfeit"]
      },
      {
        id: 'm-44',
        word: 'lucrative',
        synonyms: ["profitable","gainful","rewarding","moneymaking"],
        definition: 'producing much profit',
        partOfSpeech: 'adj',
        example: 'tUs a highly lucrative job.',
        antonyms: ["unprofitable","loss-making"]
      },
      {
        id: 'm-45',
        word: 'migration',
        synonyms: ["relocation","movement","exodus","trek"],
        definition: 'movement from one place to another',
        partOfSpeech: 'noun',
        example: 'ird migration happens every year.',
        antonyms: ["settlement","stagnation"]
      },
      {
        id: 'm-46',
        word: 'minimize',
        synonyms: ["downplay","diminish","curtail","understate"],
        definition: 'reduce to least amount',
        partOfSpeech: 'verb',
        example: 'We must minimize costs.',
        antonyms: ["maximize","exaggerate"]
      },
      {
        id: 'm-47',
        word: 'mischief',
        synonyms: ["trouble","prankishness","misbehavior","rascality"],
        definition: 'playful troublemaking',
        partOfSpeech: 'noun',
        example: 'The children always get into mischief.',
        antonyms: ["good behavior","obedience"]
      },
      {
        id: 'm-48',
        word: 'monarch',
        synonyms: ["ruler","sovereign","king","queen"],
        definition: 'king or queen',
        partOfSpeech: 'noun',
        example: 'The monarch ruled wisely.',
        antonyms: ["subject","plebeian"]
      },
      {
        id: 'm-49',
        word: 'nonchalant',
        synonyms: ["unconcerned","carefree","casual","indifferent"],
        definition: 'relaxed and calm',
        partOfSpeech: 'adj',
        example: 'He appeared nonchalant about the test.',
        antonyms: ["anxious","concerned","nervous"]
      },
      {
        id: 'm-50',
        word: 'nurture',
        synonyms: ["care for","nourish","cultivate","tend"],
        definition: 'care forx educate',
        partOfSpeech: 'adj',
        example: 'Uarents nurture their children.',
        antonyms: ["neglect","abandon","harm"]
      },
      {
        id: 'm-51',
        word: 'oasis',
        synonyms: ["sanctuary","haven","refuge","waterhole"],
        definition: 'place of water in desert',
        partOfSpeech: 'noun',
        example: 'The traveler found an oasis.',
        antonyms: ["desert","wasteland"]
      },
      {
        id: 'm-52',
        word: 'oblivious',
        synonyms: ["unaware","unheeding","mindless","ignorant"],
        definition: 'unawarex not noticing',
        partOfSpeech: 'adj',
        example: 'dhe was oblivious to the danger.',
        antonyms: ["attentive","conscious","aware"]
      },
      {
        id: 'm-53',
        word: 'obsolete',
        synonyms: ["outdated","antiquated","archaic","extinct"],
        definition: 'out of datex no longer used',
        partOfSpeech: 'adj',
        example: '. as are now obsolete.',
        antonyms: ["current","modern","new"]
      },
      {
        id: 'm-54',
        word: 'opposed',
        synonyms: ["against","hostile","conflicting","antagonistic"],
        definition: 'againstx in conflict',
        partOfSpeech: 'adj',
        example: 'ghey are opposed to pollution.',
        antonyms: ["supportive","allied"]
      },
      {
        id: 'm-55',
        word: 'ordinary',
        synonyms: ["commonplace","routine","standard","average"],
        definition: 'normalx not special',
        partOfSpeech: 'adj',
        example: 'He lives an ordinary life.',
        antonyms: ["extraordinary","unique"]
      },
      {
        id: 'm-56',
        word: 'orthodox',
        synonyms: ["traditional","conventional","conformist","canonical"],
        definition: 'traditionalx standard',
        partOfSpeech: 'adj',
        example: 'gheir views are orthodox.',
        antonyms: ["unorthodox","heretical"]
      },
      {
        id: 'm-57',
        word: 'overt',
        synonyms: ["open","public","evident","unconcealed"],
        definition: 'openx not secret',
        partOfSpeech: 'adj',
        example: 'ghere was overt hostility at the meeting.',
        antonyms: ["covert","hidden","secret"]
      },
      {
        id: 'm-58',
        word: 'petrify',
        synonyms: ["terrify","horrify","fossilize","paralyze"],
        definition: 'turn to stone; terrify',
        partOfSpeech: 'verb',
        example: 'The scream petrified me.',
        antonyms: ["comfort","reassure"]
      },
      {
        id: 'm-59',
        word: 'pivotal',
        synonyms: ["crucial","central","vital","momentous"],
        definition: 'very importantx central',
        partOfSpeech: 'adj',
        example: 'ghis is a pivotal moment in history.',
        antonyms: ["minor","incidental"]
      },
      {
        id: 'm-60',
        word: 'plagiarize',
        synonyms: ["copy","steal","appropriate","infringe"],
        definition: 'copy without giving credit',
        partOfSpeech: 'verb',
        example: '#onUt plagiarize other peopleUs work.',
        antonyms: ["originate","create"]
      },
      {
        id: 'm-61',
        word: 'presume',
        synonyms: ["assume","surmise","deduce","venture"],
        definition: 'assumex suppose',
        partOfSpeech: 'verb',
        example: 'presume youTve finished5',
        antonyms: ["know","verify"]
      },
      {
        id: 'm-62',
        word: 'prevalent',
        synonyms: ["widespread","common","pervasive","frequent"],
        definition: 'widespreadx common',
        partOfSpeech: 'adj',
        example: 'ghis custom is prevalent in hina.',
        antonyms: ["rare","isolated"]
      },
      {
        id: 'm-63',
        word: 'principal',
        synonyms: ["main","primary","foremost","head"],
        definition: 'mainx ny head of a school',
        partOfSpeech: 'adj',
        example: 'The principal greeted students.',
        antonyms: ["subordinate","secondary"]
      },
      {
        id: 'm-64',
        word: 'prior',
        synonyms: ["earlier","previous","preceding","antecedent"],
        definition: 'previousx earlier',
        partOfSpeech: 'adj',
        example: 'He has no prior experience.',
        antonyms: ["subsequent","later"]
      },
      {
        id: 'm-65',
        word: 'profound',
        synonyms: ["deep","insightful","intense","thorough"],
        definition: 'very deepx meaningful',
        partOfSpeech: 'adj',
        example: 'The speech was profound.',
        antonyms: ["superficial","shallow"]
      },
      {
        id: 'm-66',
        word: 'prospective',
        synonyms: ["potential","future","likely","candidate"],
        definition: 'expectedx likely to happen',
        partOfSpeech: 'adj',
        example: 'Urospective students should apply early.',
        antonyms: ["past","unlikely"]
      },
      {
        id: 'm-67',
        word: 'provide',
        synonyms: ["supply","furnish","equip","bestow"],
        definition: 'givex supply',
        partOfSpeech: 'verb',
        example: 'Uarents provide for their children.',
        antonyms: ["withhold","deprive"]
      },
      {
        id: 'm-68',
        word: 'quarrel',
        synonyms: ["dispute","altercation","spat","squabble"],
        definition: 'an angry argument or disagreement',
        partOfSpeech: 'noun',
        example: 'The siblings had a quarrel over who would get to use the computer first.',
        antonyms: ["agreement","harmony"]
      },
      {
        id: 'm-69',
        word: 'rationale',
        synonyms: ["reasoning","justification","logic","basis"],
        definition: 'reason or explanation',
        partOfSpeech: 'noun',
        example: 'He explained his rationale.',
        antonyms: ["irrationality","whim"]
      },
      {
        id: 'm-70',
        word: 'rebuke',
        synonyms: ["scold","reprimand","admonish","censure"],
        definition: 'criticize sharply',
        partOfSpeech: 'adj',
        example: 'The boss rebuked him for his mistake.',
        antonyms: ["praise","applaud","commend"]
      },
      {
        id: 'm-71',
        word: 'recourse',
        synonyms: ["resort","expedient","alternative","remedy"],
        definition: 'help in a difficult situation',
        partOfSpeech: 'noun',
        example: 'He had no recourse but to call the police.',
        antonyms: ["hopelessness","dead end"]
      },
      {
        id: 'm-72',
        word: 'recur',
        synonyms: ["repeat","return","reappear","reverberate"],
        definition: 'happen again',
        partOfSpeech: 'verb',
        example: 'Headaches recurred every week.',
        antonyms: ["disappear","halt"]
      },
      {
        id: 'm-73',
        word: 'repel',
        synonyms: ["ward off","revolt","drive back","resist"],
        definition: 'to drive or force back or away',
        partOfSpeech: 'verb',
        example: 'The strong scent of the flowers could repel certain insects.',
        antonyms: ["attract","allure"]
      },
      {
        id: 'm-74',
        word: 'response',
        synonyms: ["reply","answer","reaction","retort"],
        definition: 'answerx reply',
        partOfSpeech: 'noun',
        example: 'The project got a positive response.',
        antonyms: ["query","silence"]
      },
      {
        id: 'm-75',
        word: 'resume',
        synonyms: ["restart","recommence","continue","reopen"],
        definition: 'start again after a pause',
        partOfSpeech: 'verb',
        example: 'WeUll resume the meeting after lunch.',
        antonyms: ["suspend","cease","halt"]
      },
      {
        id: 'm-76',
        word: 'retain',
        synonyms: ["keep","preserve","maintain","withhold"],
        definition: 'keepx remember',
        partOfSpeech: 'verb',
        example: 'dhe retains a youthful appearance.',
        antonyms: ["lose","release","discard"]
      },
      {
        id: 'm-77',
        word: 'review',
        synonyms: ["reexamine","inspect","critique","evaluate"],
        definition: 'look over; feedback',
        partOfSpeech: 'adj',
        example: 'Ulease review your answers.',
        antonyms: ["ignore","skip"]
      },
      {
        id: 'm-78',
        word: 'route',
        synonyms: ["path","itinerary","course","roadway"],
        definition: 'wayx path',
        partOfSpeech: 'noun',
        example: 'Which route do we take5',
        antonyms: ["obstacle","blockade"]
      },
      {
        id: 'm-79',
        word: 'sedative',
        synonyms: ["tranquilizer","calmative","depressant","anodyne"],
        definition: 'drug that calms; calming',
        partOfSpeech: 'adj',
        example: 'The doctor prescribed a sedative.',
        antonyms: ["stimulant","energizer"]
      },
      {
        id: 'm-80',
        word: 'sequel',
        synonyms: ["continuation","follow-up","aftermath","successor"],
        definition: 'book or movie that continues',
        partOfSpeech: 'noun',
        example: 'The film has a sequel.',
        antonyms: ["prequel","prologue"]
      },
      {
        id: 'm-81',
        word: 'sever',
        synonyms: ["cut off","cleave","dissolve","separate"],
        definition: 'cut off',
        partOfSpeech: 'verb',
        example: 'The cable was severed by a storm.',
        antonyms: ["join","attach","connect"]
      },
      {
        id: 'm-82',
        word: 'similar',
        synonyms: ["alike","comparable","resembling","akin"],
        definition: 'alikex nearly the same',
        partOfSpeech: 'adj',
        example: 'Her view is similar to mine.',
        antonyms: ["dissimilar","different"]
      },
      {
        id: 'm-83',
        word: 'sleek',
        synonyms: ["streamlined","glossy","smooth","polished"],
        definition: 'smoothx shinyx elegant',
        partOfSpeech: 'adj',
        example: 'The car has a sleek design.',
        antonyms: ["rough","clunky","dull"]
      },
      {
        id: 'm-84',
        word: 'slither',
        synonyms: ["glide","slide","crawl","skitter"],
        definition: 'slide like a snake',
        partOfSpeech: 'verb',
        example: 'The snake slithered away.',
        antonyms: ["stumble","march"]
      },
      {
        id: 'm-85',
        word: 'soar',
        synonyms: ["ascend","skyrocket","fly high","climb"],
        definition: 'fly highx rise quickly',
        partOfSpeech: 'verb',
        example: 'Urices soared last year.',
        antonyms: ["plummet","drop","sink"]
      },
      {
        id: 'm-86',
        word: 'sublime',
        synonyms: ["lofty","transcendent","majestic","magnificent"],
        definition: 'excellentx grandx inspiring',
        partOfSpeech: 'adj',
        example: 'The view from the peak was sublime.',
        antonyms: ["abysmal","wretched","crude"]
      },
      {
        id: 'm-87',
        word: 'subside',
        synonyms: ["abate","diminish","recede","wane"],
        definition: 'become less intense; sink',
        partOfSpeech: 'verb',
        example: 'The pain soon subsided.',
        antonyms: ["intensify","surge","increase"]
      },
      {
        id: 'm-88',
        word: 'substantial',
        synonyms: ["considerable","weighty","solid","ample"],
        definition: 'largex important; real',
        partOfSpeech: 'adj',
        example: 'ghey made a substantial profit.',
        antonyms: ["trivial","flimsy","negligible"]
      },
      {
        id: 'm-89',
        word: 'suffocate',
        synonyms: ["smother","asphyxiate","strangle","stifle"],
        definition: 'make unable to breathe',
        partOfSpeech: 'verb',
        example: 'The smoke could suffocate you.',
        antonyms: ["breathe","ventilate"]
      },
      {
        id: 'm-90',
        word: 'surmise',
        synonyms: ["conjecture","guess","hypothesize","suspect"],
        definition: 'guessx suppose',
        partOfSpeech: 'adj',
        example: 'We can only surmise what happened.',
        antonyms: ["prove","confirm"]
      },
      {
        id: 'm-91',
        word: 'suspense',
        synonyms: ["anticipation","uncertainty","tension","apprehension"],
        definition: 'feeling of uncertainty or excitement',
        partOfSpeech: 'noun',
        example: 'The movie is full of suspense.',
        antonyms: ["certainty","relief"]
      },
      {
        id: 'm-92',
        word: 'sway',
        synonyms: ["swing","oscillate","influence","dominate"],
        definition: 'to move slowly back and forth; ny influence or control',
        partOfSpeech: 'verb',
        example: 'The trees began to sway gently in the breeze.',
        antonyms: ["steady","remain firm"]
      },
      {
        id: 'm-93',
        word: 'tremble',
        synonyms: ["shiver","shake","quiver","vibrate"],
        definition: 'shakex shiver',
        partOfSpeech: 'verb',
        example: 'He trembled with fear.',
        antonyms: ["remain still","steady"]
      },
      {
        id: 'm-94',
        word: 'universal',
        synonyms: ["widespread","omnipresent","all-inclusive","global"],
        definition: 'worldwidex common to all',
        partOfSpeech: 'adj',
        example: 'Eaughter is universal.',
        antonyms: ["local","particular","specific"]
      },
      {
        id: 'm-95',
        word: 'variable',
        synonyms: ["fluctuating","shifting","changeable","erratic"],
        definition: 'changeable; ny factor that changes',
        partOfSpeech: 'adj',
        example: 'Weather here is variable.',
        antonyms: ["constant","stable","fixed"]
      },
      {
        id: 'm-96',
        word: 'viable',
        synonyms: ["workable","feasible","livable","practical"],
        definition: 'workablex able to survive',
        partOfSpeech: 'adj',
        example: 'The plan is not economically viable.',
        antonyms: ["impossible","unviable","futile"]
      },
      {
        id: 'm-97',
        word: 'vivid',
        synonyms: ["graphic","intense","striking","picturesque"],
        definition: 'brightx clear',
        partOfSpeech: 'adj',
        example: 'have vivid memories of childhood.',
        antonyms: ["drab","vague","lifeless"]
      },
      {
        id: 'm-98',
        word: 'vulnerable',
        synonyms: ["defenseless","susceptible","exposed","fragile"],
        definition: 'easily hurtx exposed to harm',
        partOfSpeech: 'adj',
        example: 'hildren are more vulnerable to disease.',
        antonyms: ["protected","invulnerable"]
      },
      {
        id: 'm-99',
        word: 'wage',
        synonyms: ["conduct","pursue","carry on","pay"],
        definition: 'payment for work; vy carry out',
        partOfSpeech: 'noun',
        example: 'The workers demand higher wages.',
        antonyms: ["cease","halt","withdraw"]
      },
      {
        id: 'm-100',
        word: 'wilderness',
        synonyms: ["wilds","wasteland","backcountry","brush"],
        definition: 'wild; uninhabited area',
        partOfSpeech: 'noun',
        example: 'The hikers got lost in the wilderness.',
        antonyms: ["civilization","metropolis"]
      }
    ], ISEE_MIDDLE_CSV_WORDS)
  }
];

export const AVATAR_CATALOG = [
  // --- COMMON (Tier 1: 0 - 220 Gems) ---
  {
    id: 'default-student',
    name: 'Young Scholar',
    emoji: '🎓',
    price: 0,
    description: 'Starting avatar for all dedicated vocabulary learners.',
    rarity: 'common' as const,
  },
  {
    id: 'cyber-owl',
    name: 'Wisdom Owl',
    emoji: '🦉',
    price: 150,
    description: 'Ancient night-vision wisdom for discerning subtle synonyms.',
    rarity: 'common' as const,
  },
  {
    id: 'eager-pup',
    name: 'Curious Hound',
    emoji: '🐶',
    price: 100,
    description: 'Enthusiastic and relentless in sniffing out elusive vocabulary roots.',
    rarity: 'common' as const,
  },
  {
    id: 'smart-otter',
    name: 'Clever Otter',
    emoji: '🦦',
    price: 120,
    description: 'Playful problem solver who easily cracks tricky antonym puzzles.',
    rarity: 'common' as const,
  },
  {
    id: 'bookish-koala',
    name: 'Pondering Koala',
    emoji: '🐨',
    price: 140,
    description: 'Calm, meditative scholar who reads through hefty glossaries.',
    rarity: 'common' as const,
  },
  {
    id: 'gentle-panda',
    name: 'Scholarly Panda',
    emoji: '🐼',
    price: 160,
    description: 'Balanced intellect and steady patience for long study sessions.',
    rarity: 'common' as const,
  },
  {
    id: 'wise-tortoise',
    name: 'Ancient Tortoise',
    emoji: '🐢',
    price: 180,
    description: 'Slow and steady pace that conquers the most rigorous test prep.',
    rarity: 'common' as const,
  },
  {
    id: 'erudite-feline',
    name: 'Erudite Feline',
    emoji: '🐱',
    price: 200,
    description: 'Nimble mind with razor-sharp perception for multiple-choice traps.',
    rarity: 'common' as const,
  },
  {
    id: 'busy-bee',
    name: 'Lexicon Bee',
    emoji: '🐝',
    price: 220,
    description: 'Buzzing with tireless energy to cross-pollinate meanings and definitions.',
    rarity: 'common' as const,
  },

  // --- RARE (Tier 2: 250 - 540 Gems) ---
  {
    id: 'speed-falcon',
    name: 'Aero Falcon',
    emoji: '🦅',
    price: 250,
    description: 'Lightning-fast reflexes for timed blitz challenges.',
    rarity: 'rare' as const,
  },
  {
    id: 'arctic-wolf',
    name: 'Timber Wolf',
    emoji: '🐺',
    price: 300,
    description: 'Fierce loyalty to daily study streaks in any winter storm.',
    rarity: 'rare' as const,
  },
  {
    id: 'prismatic-chameleon',
    name: 'Prismatic Chameleon',
    emoji: '🦎',
    price: 340,
    description: 'Seamlessly adapts to any context clue and part of speech.',
    rarity: 'rare' as const,
  },
  {
    id: 'deep-sea-octopus',
    name: 'Cephalopod Savant',
    emoji: '🐙',
    price: 380,
    description: 'Eight tentacles multitasking through 4-syllable SAT prefixes.',
    rarity: 'rare' as const,
  },
  {
    id: 'neon-fox',
    name: 'Cunning Fox',
    emoji: '🦊',
    price: 400,
    description: 'Sharp wits and crafty memory for decoding obscure meanings.',
    rarity: 'rare' as const,
  },
  {
    id: 'swift-cheetah',
    name: 'Velocity Cheetah',
    emoji: '🐆',
    price: 420,
    description: 'Blazing velocity for dominating the 60-second synonym blitz.',
    rarity: 'rare' as const,
  },
  {
    id: 'regal-monarch',
    name: 'Regal Lion',
    emoji: '🦁',
    price: 460,
    description: 'Commanding presence and roaring confidence in every word battle.',
    rarity: 'rare' as const,
  },
  {
    id: 'nocturnal-raven',
    name: 'Nocturnal Raven',
    emoji: '🐦‍⬛',
    price: 500,
    description: 'Mysterious avian observer of classical poetry and dramatic texts.',
    rarity: 'rare' as const,
  },
  {
    id: 'noble-stallion',
    name: 'Valiant Stallion',
    emoji: '🐴',
    price: 540,
    description: 'Galloping with tireless endurance through 150-word master decks.',
    rarity: 'rare' as const,
  },

  // --- EPIC (Tier 3: 650 - 1100 Gems) ---
  {
    id: 'word-wizard',
    name: 'Lexicon Mage',
    emoji: '🧙‍♂️',
    price: 650,
    description: 'Conjurer of linguistic mastery and archaic incantations.',
    rarity: 'epic' as const,
  },
  {
    id: 'arcane-sorceress',
    name: 'Spellbound Sorceress',
    emoji: '🧙‍♀️',
    price: 680,
    description: 'Weaver of esoteric syllables and hypnotic definition charms.',
    rarity: 'epic' as const,
  },
  {
    id: 'cybernetic-android',
    name: 'Cybernetic Android',
    emoji: '🤖',
    price: 720,
    description: 'Algorithmic neural engine with infinite vocabulary storage capacity.',
    rarity: 'epic' as const,
  },
  {
    id: 'shadow-shinobi',
    name: 'Silent Shinobi',
    emoji: '🥷',
    price: 780,
    description: 'Strikes with silent accuracy on the hardest vocabulary tests.',
    rarity: 'epic' as const,
  },
  {
    id: 'celestial-unicorn',
    name: 'Starlight Unicorn',
    emoji: '🦄',
    price: 840,
    description: 'Radiant creature illuminating the darkest, most archaic etymologies.',
    rarity: 'epic' as const,
  },
  {
    id: 'cosmic-brain',
    name: 'Cosmic Synapse',
    emoji: '🧠',
    price: 900,
    description: 'Expanded consciousness for flawless vocabulary retention.',
    rarity: 'epic' as const,
  },
  {
    id: 'galactic-voyager',
    name: 'Star Explorer',
    emoji: '👨‍🚀',
    price: 960,
    description: 'Charted uncharted galaxies of literature, science, and rhetoric.',
    rarity: 'epic' as const,
  },
  {
    id: 'thunder-djinn',
    name: 'Storm Elemental',
    emoji: '⚡',
    price: 1050,
    description: 'Unleashes electric rapid-fire recall in head-to-head live showdowns.',
    rarity: 'epic' as const,
  },
  {
    id: 'alchemical-scholar',
    name: 'Master Alchemist',
    emoji: '⚗️',
    price: 1100,
    description: 'Transmutes basic root words into gold-standard standardized test scores.',
    rarity: 'epic' as const,
  },

  // --- LEGENDARY (Tier 4: 1200 - 2800 Gems) ---
  {
    id: 'golden-phoenix',
    name: 'Solar Phoenix',
    emoji: '🔥',
    price: 1200,
    description: 'Rise triumphant with blazing test scores and unstoppable streaks.',
    rarity: 'legendary' as const,
  },
  {
    id: 'valkyrie-warrior',
    name: 'Aegis Valkyrie',
    emoji: '⚔️',
    price: 1500,
    description: 'Legendary defender of lexical truth and grammatical honor.',
    rarity: 'legendary' as const,
  },
  {
    id: 'imperial-dragon',
    name: 'Grand Wyrm',
    emoji: '🐉',
    price: 1750,
    description: 'Ancient beast hoarding centuries of lost idioms and mythological sagas.',
    rarity: 'legendary' as const,
  },
  {
    id: 'deep-space-nebula',
    name: 'Cosmic Entity',
    emoji: '🪐',
    price: 1900,
    description: 'Gravitational singularity of boundless erudition and cosmic knowledge.',
    rarity: 'legendary' as const,
  },
  {
    id: 'diamond-sphinx',
    name: 'Mythic Sphinx',
    emoji: '🦁',
    price: 2000,
    description: 'Master of riddles, words, and eternal lexical knowledge.',
    rarity: 'legendary' as const,
  },
  {
    id: 'chrono-warden',
    name: 'Chrono Archon',
    emoji: '⏳',
    price: 2200,
    description: 'Commands the sands of time, never faltering under timed pressure.',
    rarity: 'legendary' as const,
  },
  {
    id: 'omniscient-oracle',
    name: 'All-Seeing Oracle',
    emoji: '👁️‍🗨️',
    price: 2400,
    description: 'Glimpses every answer before the countdown even finishes.',
    rarity: 'legendary' as const,
  },
  {
    id: 'crown-imperium',
    name: 'Diamond Sovereign',
    emoji: '👑',
    price: 2600,
    description: 'Royalty of rhetoric, ruler of all vocabulary arenas and championships.',
    rarity: 'legendary' as const,
  },
  {
    id: 'master-bard',
    name: 'Immortal Troubadour',
    emoji: '🎭',
    price: 2800,
    description: 'Legendary voice whose verses evoke supreme eloquence and timeless wisdom.',
    rarity: 'legendary' as const,
  }
];

export const TITLE_CATALOG = [
  // Foundations & Early Learner
  { id: 't-1', title: 'Vocab Novice', price: 0, description: 'Default title for beginning learners.' },
  { id: 't-2', title: 'Word Apprentice', price: 60, description: 'Taking first steps on the journey of lexical enrichment.' },
  { id: 't-3', title: 'Synonym Scout', price: 100, description: 'Can spot twin meanings and near-synonyms in seconds.' },
  { id: 't-4', title: 'Definition Detective', price: 150, description: 'Solves complex contextual clues with deductive reasoning.' },
  { id: 't-5', title: 'Root Whisperer', price: 200, description: 'Dissects Latin and Greek affixes with effortless precision.' },

  // Standardized Test Prep & Academic Honors
  { id: 't-6', title: 'ISEE Ace', price: 250, description: 'Has dominated Lower & Middle level standardized entrance exams.' },
  { id: 't-7', title: 'SSAT Strategist', price: 300, description: 'Deciphers challenging analogical and verbal reasoning questions.' },
  { id: 't-8', title: 'Context Clue Connoisseur', price: 400, description: 'Never fooled by subtle connotation differences in reading passages.' },
  { id: 't-9', title: 'Streak Sentinel', price: 450, description: 'Guardian of daily habits and unstoppable weekly study streaks.' },
  { id: 't-10', title: 'SAT Wordsmith', price: 500, description: 'Unfazed by 4-syllable digital SAT reading & writing traps.' },
  { id: 't-11', title: 'ACT Verbal Vanguard', price: 550, description: 'Dominates rapid-fire ACT English and Reading test sections.' },
  { id: 't-12', title: 'GRE Vocabulary Sovereign', price: 750, description: 'Tackles post-graduate verbal reasoning with scholarly swagger.' },
  { id: 't-13', title: 'Lexicographer Laureate', price: 950, description: 'Distinguished authority on linguistic nuances and rare definitions.' },
  { id: 't-14', title: 'Dean of Linguistics', price: 1100, description: 'Academic luminary inspiring peers across the Study Master community.' },

  // Speed, Arcades & Live Arena Competitors
  { id: 't-15', title: 'Blitz Sprinter', price: 350, description: 'Relentless speed demon in timed 60-second synonym challenges.' },
  { id: 't-16', title: 'Tile Match Maestro', price: 600, description: 'Clears memory tile grids in record-shattering split seconds.' },
  { id: 't-17', title: 'Arcade Champion', price: 650, description: 'Master of balloon-popping agility and reflex vocabulary.' },
  { id: 't-18', title: 'Verbal Titan', price: 800, description: 'Master of all word games, multiplayer showdowns, and timed sets.' },
  { id: 't-19', title: 'Live Arena Gladiator', price: 850, description: 'Unbeatable synchronized live arena competitor with lightning speed.' },
  { id: 't-20', title: 'Grand Arena Victor', price: 1200, description: 'Stands undefeated on the live arena podium against all contenders.' },

  // Prestige, Mythic & Supreme Titles
  { id: 't-21', title: 'Rhetoric Virtuoso', price: 1300, description: 'Commands language with persuasive eloquence and poetic flair.' },
  { id: 't-22', title: 'Word Wizard Supreme', price: 1400, description: 'Conjures accurate synonyms out of thin air under extreme pressure.' },
  { id: 't-23', title: 'Lexicon Grandmaster', price: 1500, description: 'Supreme authority on definitions, antonyms, and etymologies.' },
  { id: 't-24', title: 'Polymath Prodigy', price: 1750, description: 'Cross-disciplinary genius traversing science, literature, and history.' },
  { id: 't-25', title: 'Cosmic Philosopher', price: 2000, description: 'Contemplates the deepest metaphysical concepts with crystal clarity.' },
  { id: 't-26', title: 'Omni-Linguistic Deity', price: 2400, description: 'Transcends all languages and tests with effortless omniscience.' },
  { id: 't-27', title: 'Eternal Sphinx of Knowledge', price: 2700, description: 'Ancient guardian of the world’s most enigmatic words and riddles.' },
  { id: 't-28', title: 'The Living Dictionary', price: 3000, description: 'Every definition, nuance, and synonym is etched into your mind.' },
];
