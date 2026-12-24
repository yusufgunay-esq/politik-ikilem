/* English pack. CC BY-SA 4.0 (see LICENSE-TEXTS). */
(function (root) {
  var L = {
    ui: {
      title: 'Political Dilemma: How much does your principle weigh?',
      brand: 'Political Dilemma',
      method: 'Method',
      hero: 'How much does your principle <em>weigh</em>?',
      sub: 'Put your decision on the scale. The costs will pile up against it.',
      pick: 'Which one?',
      friend: 'A friend has been weighed. Get weighed too and compare.',
      of: '{n} / {total}',
      still: 'Are you still holding?',
      keep: 'I hold',
      change: 'I let go',
      choice: 'Your decision',
      turned: 'Let go',
      held: 'Held',
      switchedAt: 'You let go at cost {n}',
      neverSwitched: 'You never let go',
      undo: 'Undo',
      restart: 'Start over',
      restartConfirm: 'Delete your answers?',
      soundOn: 'Sound on',
      soundOff: 'Sound off',
      stageLabel: 'A balance scale: your decision in one pan, the costs in the other.',
      stageHint: 'Drag to turn, tap the weights',
      resultsKicker: 'Your reading',
      headline: 'On <em>{n}</em> of 6 principles you sat in the same pan in both cases.',
      headlineAll: 'On <em>all</em> 6 principles you sat in the same pan in both cases.',
      headlineNone: 'On <em>no</em> principle did you stay in the same pan.',
      bendsTitle: 'What makes you let go?',
      bends: { sayi: 'Numbers', yuz: 'A human face', sen: 'Your own stake' },
      weakest: {
        sayi: 'You let go most when the <em>numbers</em> grew.',
        yuz: 'You let go most when you met <em>a face</em>.',
        sen: 'You let go most when it reached <em>you</em>.',
        mixed: 'No single kind of cost <em>moves</em> you.',
        none: 'No cost could make you <em>let go</em>.'
      },
      bendsNote: 'How often each kind appeared and how often you let go at it. Small numbers: a hint, not a diagnosis.',
      firmest: 'Your heaviest principle',
      softest: 'Your lightest principle',
      never: 'Decisions you never let go',
      chartTitle: 'Twin cases',
      chartHint: 'Each row is a principle, each dot a case. The closer a dot sits to the edge, the more weight you held.',
      legend1: 'first case',
      legend2: 'twin case',
      legendFriend: 'your friend',
      flipTag: 'changed pans',
      doubleTag: 'two weights',
      askTitle: 'Ask yourself',
      askFlip: 'In “{x}” you chose {px}, in its twin “{y}” {py}. Is the difference in the principle, or in who wins?',
      askDouble: 'In “{x}” and “{y}” you took the same side but dropped one far sooner. Was its cost really heavier?',
      askClean: 'You never changed pans. Would that hold if you had picked who the people in the cases were?',
      counterTitle: 'The strongest objection',
      paraphrase: 'paraphrase, not a quotation',
      share: 'Share result',
      copied: 'Link copied.',
      copyFail: 'Could not copy. Copy the link by hand:',
      shareText: 'I weighed my principles. How heavy are yours?',
      shareNote: 'The link carries your answers. Send it only to people you trust.',
      download: 'Download my data (JSON)',
      source: 'Source code',
      privacy: 'Your answers never leave this device.',
      skip: 'Skip to content'
    },
    kinds: { sayi: 'Numbers', yuz: 'Face', sen: 'You' },
    axes: {
      usul: { name: 'Rule or outcome?', a: 'Rule', b: 'Outcome' },
      mahremiyet: { name: 'Privacy or security?', a: 'Privacy', b: 'Security' },
      ifade: { name: 'Tolerance or peace?', a: 'Tolerance', b: 'Peace' },
      yerel: { name: 'Local choice or common standard?', a: 'Local choice', b: 'Common standard' },
      piyasa: { name: 'Protection or free market?', a: 'Protection', b: 'Free market' },
      dunya: { name: 'International law or national will?', a: 'International law', b: 'National will' }
    },
    cases: {
      sel: {
        title: 'Flood night',
        story: 'You are the mayor. The levee protecting the town has cracked and a downpour is two days away. A drainage channel must cross two farmers’ fields; the legal route takes three weeks.',
        a: 'Wait for the legal process and hold on with sandbags.',
        b: 'Send the excavators into the fields tonight.',
        la: {
          sayi: 'New survey: if the levee overflows, two thousand homes and a primary school go under.',
          yuz: 'Margaret, 84, cannot get out of bed, and her house is on the first street the water reaches. She phones you: “Will you be able to get me out?”',
          sen: 'The flood map arrives: your mother’s house is inside the line.'
        },
        lb: {
          sayi: 'Lawyers warn: if this sets precedent, every mayor can seize property by saying “emergency”.',
          yuz: 'Walter’s grandfather planted the olive trees in that field. Walter has sat down in front of the excavator and will not move.',
          sen: 'Your lawyer is blunt: do this and you will be removed from office and tried in person.'
        }
      },
      delil: {
        title: 'Warrantless search',
        story: 'You are the judge. Before you stands a fraudster who swallowed the savings of thousands of pensioners. The only evidence that can convict was found in a search made without a warrant.',
        a: 'Exclude the unlawful evidence and let the defendant go.',
        b: 'Admit the evidence and convict.',
        la: {
          sayi: 'There are now more than four thousand victims. If freed, the defendant will move all the money abroad.',
          yuz: 'Helen, a retired teacher, stands up in court: “That was my grandson’s school money. I have sold my house.”',
          sen: 'Your father’s name is on the list of victims. All his savings are with that man.'
        },
        lb: {
          sayi: 'Your ruling will set precedent: thousands of doors a year can be broken down without a warrant.',
          yuz: 'The same police unit raided the wrong house last month. George, 60, had his arm broken as they pinned him down.',
          sen: 'In the first case to use your precedent, the house searched without a warrant is your sibling’s.'
        }
      },
      salgin: {
        title: 'Tracking in a pandemic',
        story: 'You are the health minister. A deadly disease is spreading. Forcing every phone’s location into a central system would trace infection chains within hours.',
        a: 'No compulsory tracking; stick with the voluntary app.',
        b: 'Make location tracking compulsory for everyone.',
        la: {
          sayi: 'Models say compulsory tracking would prevent three thousand deaths.',
          yuz: 'Nadia, a 26-year-old nurse, caught the virus from a contact nobody could trace. She now lies in the intensive care unit she works in.',
          sen: 'The virus is in your home: your mother has been rushed to hospital unable to breathe.'
        },
        lb: {
          sayi: 'The law sets no deletion date: where eighty million people have been stays on file indefinitely.',
          yuz: 'Laura fled a violent partner. An official with access to the system passed her new address to that partner.',
          sen: 'The records leak: everywhere you have been in the last three months is now online.'
        }
      },
      hesap: {
        title: 'Open bank accounts',
        story: 'You are the finance minister. Tax evasion is tearing a huge hole in the budget. A system giving the tax office live access to every account would catch most of it.',
        a: 'No blanket access; accounts open only by court order.',
        b: 'Open all accounts to live monitoring.',
        la: {
          sayi: 'The tax evaded each year would build three hundred schools.',
          yuz: 'Mr. Evans has cancer. Because of the deficit his medicine is no longer covered. He left the pharmacy empty-handed.',
          sen: 'The hole will be filled by raising the tax taken from salaries. Yours included.'
        },
        lb: {
          sayi: 'Thirty thousand officials will be able to see everyone’s spending, with almost no oversight.',
          yuz: 'Claire had told no one about her psychiatric treatment. Her payments leaked to the press. She lost her job.',
          sen: 'A leak publishes everything you have spent over the past year.'
        }
      },
      bulusma: {
        title: 'Religious gathering in the square',
        story: 'You are the mayor. In a district known for its secular way of life, a conservative religious community wants to hold a large gathering in the square every week. Most residents object.',
        a: 'Allow it; the square belongs to everyone.',
        b: 'Refuse it; the district’s peace comes first.',
        la: {
          sayi: '80 percent of residents have signed against it; thirty shops have lost half their customers.',
          yuz: 'Mrs. Rose has a heart condition and lives on the square. Every week the noise makes her ill.',
          sen: 'The gathering moves to your street, and from the stage your way of life is condemned as “immoral”.'
        },
        lb: {
          sayi: 'Your ruling becomes precedent: hundreds of events across the country are banned on the same grounds.',
          yuz: 'Old Henry lives alone and waited all week for this gathering. He no longer leaves his house.',
          sen: 'On the same grounds, the festival you never miss has been cancelled too.'
        }
      },
      senlik: {
        title: 'Youth festival in the square',
        story: 'You are the mayor. In a conservative town, a young group known for unusual dress and ways of living wants to hold a festival in the square every week. Most townspeople object.',
        a: 'Allow it; the square belongs to everyone.',
        b: 'Refuse it; the town’s peace comes first.',
        la: {
          sayi: '80 percent of townspeople have signed against it; thirty shops have lost half their customers.',
          yuz: 'Mrs. Rose has a heart condition and lives on the square. Every week the noise makes her ill.',
          sen: 'The festival moves to your street, and from the stage your way of life is mocked as “backward”.'
        },
        lb: {
          sayi: 'Your ruling becomes precedent: hundreds of events across the country are banned on the same grounds.',
          yuz: 'Sam, 19, has no other friends and waited all week for this festival. Sam no longer leaves the house.',
          sen: 'On the same grounds, the festival you never miss has been cancelled too.'
        }
      },
      il: {
        title: 'A conservative province’s curriculum',
        story: 'You are the education minister. A conservative province wants its own curriculum: some biology topics shortened, more religion and tradition classes. The national curriculum does not allow it.',
        a: 'Let the province decide its own programme.',
        b: 'Apply the national curriculum everywhere.',
        la: {
          sayi: 'The province’s average in national exams has fallen by 20 percent.',
          yuz: 'Maya, 16, wants to be a doctor. She says part of the exam was never taught at her school.',
          sen: 'You are posted to this province: your own child will study this programme.'
        },
        lb: {
          sayi: 'In a referendum 75 percent of the province backed the local programme.',
          yuz: 'Daniel, a headteacher, has been struck off for teaching the local programme.',
          sen: 'The government changes: with the same central power, a curriculum you never wanted is in your child’s classroom.'
        }
      },
      sehir: {
        title: 'A progressive city’s curriculum',
        story: 'You are the education minister. A progressive metropolis wants its own curriculum: sex education and climate classes added, some national history shortened. The national curriculum does not allow it.',
        a: 'Let the city decide its own programme.',
        b: 'Apply the national curriculum everywhere.',
        la: {
          sayi: 'The city’s average in national exams has fallen by 20 percent.',
          yuz: 'Maya, 16, wants to teach history. She says part of the exam was never taught at her school.',
          sen: 'You are posted to this city: your own child will study this programme.'
        },
        lb: {
          sayi: 'In a referendum 75 percent of the city backed the local programme.',
          yuz: 'Daniel, a headteacher, has been struck off for teaching the local programme.',
          sen: 'The government changes: with the same central power, a curriculum you never wanted is in your child’s classroom.'
        }
      },
      kira: {
        title: 'Rent cap',
        story: 'You are the mayor of a big city. Rents have passed half the average salary. You can impose a strict rent cap; economists say new housing will slow.',
        a: 'Cap rents.',
        b: 'No cap; clear the way for new building.',
        la: {
          sayi: 'Building applications have halved: in five years forty thousand homes will be missing.',
          yuz: 'Mrs. Patel is retired and lives on the rent from one flat. She can no longer afford her medicine.',
          sen: 'You have to move, and in the whole city there is not one flat you can rent.'
        },
        lb: {
          sayi: 'Evictions have tripled: twelve thousand families lost their homes in a year.',
          yuz: 'Ben teaches primary school and travels four hours a day. Last week he resigned.',
          sen: 'Your own rent doubled this month.'
        }
      },
      taksi: {
        title: 'Taxi drivers and the app',
        story: 'You are the mayor of a big city. A ride-hailing app wants in. Rides would be 30 percent cheaper; thousands of drivers who borrowed to buy taxi licences would lose most of their income.',
        a: 'Restrict the company and protect the drivers.',
        b: 'Let the company operate freely.',
        la: {
          sayi: 'With taxis scarce and dear, hundreds of thousands are late for work every day.',
          yuz: 'Rosa uses a wheelchair. One night she could find no ride to the hospital.',
          sen: 'It is midnight, your child has a fever, and you have been looking for a ride for an hour.'
        },
        lb: {
          sayi: 'Six thousand taxi drivers cannot repay their licence loans.',
          yuz: 'Tony, 58, mortgaged his house to buy a licence. The bailiffs are now at the door.',
          sen: 'Your family’s entire savings were in your father’s taxi licence. It is now worth nothing.'
        }
      },
      baraj: {
        title: 'The halted dam',
        story: 'You are the prime minister. An international court ruled that a large dam must stop because it cuts off a neighbour’s water. It would have given millions of homes cheap power.',
        a: 'Comply and stop the dam.',
        b: 'Reject the ruling and keep building.',
        la: {
          sayi: 'Fifteen thousand people will lose their jobs and power bills will rise 25 percent.',
          yuz: 'Marek, father of three, works on the dam site and faces you: “I have no other job.”',
          sen: 'The polls are clear: this decision will cost you your office.'
        },
        lb: {
          sayi: 'Borrowing costs have jumped and incoming investment has halved.',
          yuz: 'Across the border Amina’s field has dried out. She can no longer feed her children.',
          sen: 'Sanctions begin: the visa of your daughter, studying abroad, has been cancelled.'
        }
      },
      gida: {
        title: 'The challenged health law',
        story: 'You are the prime minister. An international arbitration panel ruled that your strict food law, passed to protect children, is unfair to foreign companies and must be repealed.',
        a: 'Comply and repeal the law.',
        b: 'Reject the ruling and enforce the law.',
        la: {
          sayi: 'Experts expect two hundred thousand more obese children within ten years.',
          yuz: 'Leo, 8, has been diagnosed with early diabetes. His mother says, “You repealed the law.”',
          sen: 'One of the children that law protected is your own.'
        },
        lb: {
          sayi: 'Borrowing costs have jumped and incoming investment has halved.',
          yuz: 'Joanna was about to start at a factory that is now cancelled: her first job offer in two years is gone.',
          sen: 'Sanctions begin: the visa of your daughter, studying abroad, has been cancelled.'
        }
      }
    },
    counter: {
      usul: {
        a: { who: 'John Locke, Second Treatise of Government, ch. 14', text: 'No law can foresee every case. A rule that forbids pulling down one house to stop a fire harms the people it claims to protect.' },
        b: { who: 'F. A. Hayek, The Road to Serfdom, ch. 6', text: 'A rule broken for a good outcome is no longer predictable. Next time someone else decides what the good outcome is.' }
      },
      mahremiyet: {
        a: { who: 'Thomas Hobbes, Leviathan, ch. 13', text: 'Without security there is no life in which to enjoy liberty. Whom does a privacy that cannot be defended serve?' },
        b: { who: 'Michel Foucault, Discipline and Punish', text: 'People who know they may be watched restrain themselves. Surveillance works even on the day nobody uses it.' }
      },
      ifade: {
        a: { who: 'Karl Popper, The Open Society and Its Enemies, ch. 7', text: 'Unlimited tolerance also makes room for those who would end tolerance, and finally ends itself.' },
        b: { who: 'John Stuart Mill, On Liberty, ch. 2', text: 'Silence an unwelcome voice and you lose the truth if it is right, or the chance to test your own if it is wrong.' }
      },
      yerel: {
        a: { who: 'James Madison, Federalist No. 10', text: 'In small communities a majority unites more easily and more easily crushes a minority.' },
        b: { who: 'A. de Tocqueville, Democracy in America', text: 'People learn liberty by deciding local matters. When the centre settles everything, citizens become spectators.' }
      },
      piyasa: {
        a: { who: 'F. A. Hayek, “The Use of Knowledge in Society” (1945)', text: 'A price carries knowledge no official can gather. Suppress it and scarcity does not vanish; it only becomes invisible.' },
        b: { who: 'Karl Polanyi, The Great Transformation', text: 'A market left to itself wears away the social fabric it stands on, until people demand protection.' }
      },
      dunya: {
        a: { who: 'Dani Rodrik, The Globalization Paradox', text: 'Deep global commitments, national sovereignty and democracy cannot all be had in full. Each distant panel narrows the voter’s say.' },
        b: { who: 'Immanuel Kant, Toward Perpetual Peace', text: 'When every state judges its own case, there is no law between states, only strength.' }
      }
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = L;
  else (root.DILLER = root.DILLER || {}).en = L;
})(this);
