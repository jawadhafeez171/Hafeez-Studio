// The area pages on tuition.hafeezstudio.com/<slug>.
// Each entry is written by hand so every page says something specific to its neighbourhood.
// Only facts confirmed for the business are used; local roads and landmarks are well-known public places.

export interface AreaPage {
  slug: string;
  name: string;
  /** Localities this page covers, the area itself first */
  covers: string[];
  /** Short phrase used in titles and the description */
  coversShort: string;
  intro: string;
  localNote: string;
  /** Neighbourhood-specific landmarks & school/commute context so each page is genuinely distinct */
  landmarks?: string[];
  schoolFocus?: string;
  eveningNote?: string;
  nearby: string[];
  faqs: { q: string; a: string }[];
}

export const areaPages: AreaPage[] = [
  {
    slug: 'indiranagar',
    name: 'Indiranagar',
    covers: ['Indiranagar', 'HAL 2nd Stage', 'Defence Colony', 'Domlur'],
    coversShort: 'HAL 2nd Stage, Defence Colony and Domlur',
    intro:
      'One-to-one Maths and Physics lessons at your home in Indiranagar, for students in Classes 8, 9 and 10 on the CBSE, ICSE and IGCSE syllabuses.',
    localNote:
      'Whether you live off 100 Feet Road, near CMH Road or in the quieter lanes of HAL 2nd Stage and Defence Colony, classes happen at your own home, so there is no travel through Indiranagar traffic after school.',
    nearby: ['frazer-town', 'ashok-nagar', 'richmond-town', 'vasant-nagar'],
    faqs: [
      {
        q: 'Do you also teach in HAL 2nd Stage, Defence Colony and Domlur?',
        a: 'Yes. All three are covered along with the rest of Indiranagar.',
      },
      {
        q: 'Is the free trial class also held at our home in Indiranagar?',
        a: 'Yes. The trial class is at your home, the same as regular classes, so you can see how lessons work in your own space.',
      },
    ],
  },
  {
    slug: 'jayanagar',
    name: 'Jayanagar',
    covers: ['Jayanagar'],
    coversShort: 'all Jayanagar blocks',
    intro:
      'One-to-one Maths and Physics home tuition in Jayanagar for Classes 8, 9 and 10, covering the CBSE, ICSE and IGCSE syllabuses.',
    localNote:
      'From 1st Block to 9th Block and the streets around the Jayanagar Shopping Complex, lessons come to your home, so your child studies at their own desk instead of travelling to a coaching centre.',
    nearby: ['basavanagudi', 'richmond-town'],
    faqs: [
      {
        q: 'Do you cover every Jayanagar block?',
        a: 'Yes. Home tuition is available across Jayanagar, from 1st Block to 9th Block.',
      },
      {
        q: 'How much is home tuition in Jayanagar?',
        a: '₹600 an hour, the same in every area. The first class is a free trial.',
      },
    ],
  },
  {
    slug: 'sadashivanagar',
    name: 'Sadashivanagar',
    covers: ['Sadashivanagar', 'Palace Orchards', 'Dollars Colony', 'RMV Extension'],
    coversShort: 'Palace Orchards, Dollars Colony and RMV Extension',
    intro:
      'Private Maths and Physics tuition at your home in Sadashivanagar for Classes 8, 9 and 10, on the CBSE, ICSE and IGCSE syllabuses.',
    localNote:
      'Homes around Sankey Tank, in Palace Orchards and across Dollars Colony and RMV Extension are all covered. Each lesson is one to one, so the pace follows your child rather than a batch.',
    nearby: ['malleshwaram', 'vasant-nagar', 'hebbal'],
    faqs: [
      {
        q: 'Do you teach in Dollars Colony and RMV Extension?',
        a: 'Yes. Both are covered, along with Sadashivanagar and Palace Orchards.',
      },
      {
        q: 'Are the classes one to one or in a group?',
        a: 'Always one to one, at your home. There are no batches.',
      },
    ],
  },
  {
    slug: 'malleshwaram',
    name: 'Malleshwaram',
    covers: ['Malleshwaram', 'Vyalikaval', 'Kumara Park', 'Seshadripuram'],
    coversShort: 'Vyalikaval, Kumara Park and Seshadripuram',
    intro:
      'One-to-one home tuition in Maths and Physics for Classes 8, 9 and 10 in Malleshwaram, for CBSE, ICSE and IGCSE students.',
    localNote:
      'From the cross roads off Sampige Road and Margosa Road to Vyalikaval, Kumara Park and Seshadripuram, lessons are held at your home, with board-exam practice built in.',
    nearby: ['sadashivanagar', 'vasant-nagar'],
    faqs: [
      {
        q: 'Is Vyalikaval included?',
        a: 'Yes. Vyalikaval, Kumara Park and Seshadripuram are covered along with Malleshwaram.',
      },
      {
        q: 'Do you prepare students for the Class 10 board exams?',
        a: 'Yes. Practice goes from the textbook up to past board papers, along with board-exam answer writing and time management.',
      },
    ],
  },
  {
    slug: 'vasant-nagar',
    name: 'Vasant Nagar',
    covers: ['Vasant Nagar', 'Cunningham Road', 'High Grounds', 'Jayamahal'],
    coversShort: 'Cunningham Road, High Grounds and Jayamahal',
    intro:
      'Maths and Physics home tuition in Vasant Nagar for Classes 8, 9 and 10, one to one, for CBSE, ICSE and IGCSE students.',
    localNote:
      'Families near the Bangalore Palace grounds, along Cunningham Road and in High Grounds and Jayamahal can have lessons at home, fitted around school days in the heart of the city.',
    nearby: ['sadashivanagar', 'malleshwaram', 'frazer-town', 'ashok-nagar'],
    faqs: [
      {
        q: 'Do you come to Cunningham Road, High Grounds and Jayamahal?',
        a: 'Yes. All three are covered along with Vasant Nagar.',
      },
      {
        q: 'How do I book a class in Vasant Nagar?',
        a: "Send a WhatsApp message with your child's class and board. We fix a time for a free trial class at your home.",
      },
    ],
  },
  {
    slug: 'frazer-town',
    name: 'Frazer Town',
    covers: ['Frazer Town', 'Cox Town', 'Cooke Town', 'Benson Town'],
    coversShort: 'Cox Town, Cooke Town and Benson Town',
    intro:
      'One-to-one Maths and Physics tuition at home in Frazer Town for Classes 8, 9 and 10, across the CBSE, ICSE and IGCSE syllabuses.',
    localNote:
      'Homes off Mosque Road and Coles Road, and in Cox Town, Cooke Town and Benson Town, are all covered. Lessons start with the ideas behind each formula, then move to practice and board-paper questions.',
    nearby: ['vasant-nagar', 'indiranagar', 'kalyan-nagar'],
    faqs: [
      {
        q: 'Do you teach in Cox Town, Cooke Town and Benson Town?',
        a: 'Yes. All three are covered along with Frazer Town.',
      },
      {
        q: 'Which subjects do you teach?',
        a: 'Maths and Physics for Classes 8, 9 and 10, on the CBSE, ICSE and IGCSE (Cambridge) syllabuses.',
      },
    ],
  },
  {
    slug: 'richmond-town',
    name: 'Richmond Town',
    covers: ['Richmond Town', 'Langford Town', 'Shanti Nagar', 'Lavelle Road'],
    coversShort: 'Langford Town, Shanti Nagar and Lavelle Road',
    intro:
      'Home tuition in Maths and Physics in Richmond Town for Classes 8, 9 and 10, one to one, for CBSE, ICSE and IGCSE students.',
    localNote:
      'From Richmond Road to Langford Town, Shanti Nagar and Lavelle Road, lessons come to you, close to many of central Bangalore’s schools.',
    nearby: ['ashok-nagar', 'vasant-nagar', 'jayanagar'],
    faqs: [
      {
        q: 'Do you cover Langford Town, Shanti Nagar and Lavelle Road?',
        a: 'Yes. All three are covered along with Richmond Town.',
      },
      {
        q: 'Do parents get updates on progress?',
        a: 'Yes. Short regular tests show what to work on next, and parents get updates on progress.',
      },
    ],
  },
  {
    slug: 'ashok-nagar',
    name: 'Ashok Nagar',
    covers: ['Ashok Nagar', 'MG Road'],
    coversShort: 'the MG Road area',
    intro:
      'One-to-one Maths and Physics home tuition in Ashok Nagar for Classes 8, 9 and 10, for CBSE, ICSE and IGCSE students.',
    localNote:
      'For families living off Residency Road and Brigade Road and around MG Road, lessons happen at home, so there is no commute through the city centre after school.',
    nearby: ['richmond-town', 'vasant-nagar', 'indiranagar'],
    faqs: [
      {
        q: 'Do you also cover the MG Road area?',
        a: 'Yes. Homes around MG Road are covered along with Ashok Nagar.',
      },
      {
        q: 'What happens in the free trial class?',
        a: 'A first lesson at your home, so you can see how your child is taught before deciding. The trial class is free.',
      },
    ],
  },
  {
    slug: 'kalyan-nagar',
    name: 'Kalyan Nagar',
    covers: ['Kalyan Nagar', 'HRBR Layout', 'HBR Layout'],
    coversShort: 'HRBR Layout and HBR Layout',
    intro:
      'One-to-one Maths and Physics home tuition in Kalyan Nagar for Classes 8, 9 and 10, for CBSE, ICSE and IGCSE students.',
    localNote:
      'Across Kalyan Nagar and the HRBR and HBR Layouts near the Outer Ring Road, lessons are held at your home, which saves the evening commute to a coaching centre.',
    nearby: ['hebbal', 'frazer-town'],
    faqs: [
      {
        q: 'Do you teach in HRBR Layout and HBR Layout?',
        a: 'Yes. Both layouts are covered along with Kalyan Nagar.',
      },
      {
        q: 'Is there a free trial class?',
        a: 'Yes. The first class is a free trial at your home, so you can decide before paying anything.',
      },
    ],
  },
  {
    slug: 'hebbal',
    name: 'Hebbal',
    covers: ['Hebbal', 'Sahakar Nagar', 'Sanjay Nagar', 'RT Nagar'],
    coversShort: 'Sahakar Nagar, Sanjay Nagar and RT Nagar',
    intro:
      'Maths and Physics home tuition in Hebbal for Classes 8, 9 and 10, one to one, on the CBSE, ICSE and IGCSE syllabuses.',
    localNote:
      'Homes near Hebbal and along Bellary Road, as well as Sahakar Nagar, Sanjay Nagar and RT Nagar, are covered. Every lesson is at your home and paced to your child.',
    nearby: ['sadashivanagar', 'kalyan-nagar'],
    faqs: [
      {
        q: 'Do you come to Sahakar Nagar, Sanjay Nagar and RT Nagar?',
        a: 'Yes. All three are covered along with Hebbal.',
      },
      {
        q: 'How much does home tuition cost in Hebbal?',
        a: '₹600 an hour. The first class is a free trial.',
      },
    ],
  },
  {
    slug: 'basavanagudi',
    name: 'Basavanagudi',
    covers: ['Basavanagudi'],
    coversShort: 'Gandhi Bazaar and DVG Road',
    intro:
      'One-to-one home tuition in Maths and Physics for Classes 8, 9 and 10 in Basavanagudi, for CBSE, ICSE and IGCSE students.',
    localNote:
      'Whether you are near Gandhi Bazaar, off DVG Road or close to Bull Temple Road, lessons come to your home, with concepts explained clearly before any drilling.',
    nearby: ['jayanagar', 'richmond-town'],
    faqs: [
      {
        q: 'Do you teach across Basavanagudi?',
        a: 'Yes, including the streets around Gandhi Bazaar, DVG Road and Bull Temple Road.',
      },
      {
        q: 'Which boards do you teach?',
        a: 'CBSE, ICSE and IGCSE (Cambridge), for Maths and Physics in Classes 8, 9 and 10.',
      },
    ],
  },
  {
    slug: 'koramangala',
    name: 'Koramangala',
    covers: ['Koramangala', '1st–8th Blocks', 'ST Bed Layout'],
    coversShort: '1st to 8th Blocks and ST Bed',
    intro:
      'One-to-one Maths and Physics home tuition in Koramangala for Classes 8, 9 and 10 across CBSE, ICSE and IGCSE.',
    localNote:
      'From 3rd and 4th Block to ST Bed Layout, 80 Feet Road and the lanes near Sony World Signal, classes happen right at your dining or study table.',
    landmarks: ['Sony World Signal', '80 Feet Road', '3rd & 4th Block', 'ST Bed Layout'],
    schoolFocus:
      'Popular with Koramangala ICSE, CBSE and IGCSE families who want structured Physics numericals and Maths problem-solving without coaching-batch crowding.',
    eveningNote:
      'Skip evening Inner Ring Road and Sarjapur Junction bottlenecks—the tutor comes directly to your home on your agreed days.',
    nearby: ['indiranagar', 'jayanagar', 'richmond-town'],
    faqs: [
      {
        q: 'Do you cover all Koramangala blocks including ST Bed?',
        a: 'Yes. 1st through 8th Blocks and ST Bed Layout are all covered for one-to-one home visits.',
      },
      {
        q: 'Can we book a free trial class in Koramangala?',
        a: 'Yes. The first lesson is a free trial at your home in Koramangala before you decide on regular classes.',
      },
    ],
  },
  {
    slug: 'rt-nagar',
    name: 'RT Nagar',
    covers: ['RT Nagar', 'Matadahalli', 'HMT Layout', 'Sultanpalya'],
    coversShort: 'Matadahalli, HMT Layout and Sultanpalya',
    intro:
      'Personalised Maths and Physics home tuition in RT Nagar for Classes 8, 9 and 10 (CBSE, ICSE and IGCSE).',
    localNote:
      'Across RT Nagar Main Road, Matadahalli, HMT Layout and Sultanpalya, every session is tailored one-to-one at your home.',
    landmarks: ['RT Nagar Main Road', 'HMT Layout', 'Matadahalli', 'CBI Road'],
    schoolFocus:
      'Focused on building rock-solid fundamentals in Class 8–10 Algebra, Geometry and Physics derivations ahead of school and board exams.',
    eveningNote:
      'Avoid Bellary Road and Mekhri Circle peak-hour traffic—lessons are scheduled directly at your home three days a week.',
    nearby: ['hebbal', 'sanjay-nagar', 'sadashivanagar'],
    faqs: [
      {
        q: 'Do you cover Matadahalli and HMT Layout in RT Nagar?',
        a: 'Yes. RT Nagar Main Road, Matadahalli, HMT Layout and Sultanpalya are all covered.',
      },
      {
        q: 'How do fees work in RT Nagar?',
        a: '₹600 an hour, with daily payment after each class preferred. The first trial class is free.',
      },
    ],
  },
  {
    slug: 'sanjay-nagar',
    name: 'Sanjay Nagar',
    covers: ['Sanjay Nagar', 'RMV 2nd Stage', 'New BEL Road', 'Dollars Colony'],
    coversShort: 'RMV 2nd Stage, New BEL Road and Dollars Colony',
    intro:
      'One-to-one Maths and Physics home tutor in Sanjay Nagar for Classes 8, 9 and 10 across CBSE, ICSE and IGCSE.',
    localNote:
      'Covering Sanjay Nagar Main Road, RMV 2nd Stage, New BEL Road and Dollars Colony, with unhurried explanations and regular short tests.',
    landmarks: ['New BEL Road', 'RMV 2nd Stage', 'Sanjay Nagar Main Road', 'Dollars Colony'],
    schoolFocus:
      'Ideal for students balancing demanding Class 9–10 school schedules who need clear step-by-step Physics numericals and board answer-writing practice.',
    eveningNote:
      'No rushing across New BEL Road or Outer Ring Road after school—lessons take place in the quiet of your own home.',
    nearby: ['hebbal', 'sadashivanagar', 'rt-nagar'],
    faqs: [
      {
        q: 'Do you visit homes near New BEL Road and RMV 2nd Stage?',
        a: 'Yes. New BEL Road, RMV 2nd Stage, Dollars Colony and all of Sanjay Nagar are covered.',
      },
      {
        q: 'Are both Maths and Physics taught together?',
        a: 'Yes. You can cover both Maths and Physics across three weekly sessions or focus more heavily on whichever subject needs extra help.',
      },
    ],
  },
  {
    slug: 'rajajinagar',
    name: 'Rajajinagar',
    covers: ['Rajajinagar', '1st–6th Blocks', 'Dr. Rajkumar Road'],
    coversShort: '1st to 6th Blocks and Dr. Rajkumar Road',
    intro:
      'Dedicated Maths and Physics home tuition in Rajajinagar for Classes 8, 9 and 10, covering CBSE, ICSE and IGCSE.',
    localNote:
      'From 1st Block to 6th Block and the streets off Dr. Rajkumar Road and Chord Road, your child gets undivided one-to-one attention at home.',
    landmarks: ['Dr. Rajkumar Road', 'Chord Road', 'Navrang Junction', '1st–6th Blocks'],
    schoolFocus:
      'Tailored for Class 8–10 students preparing for CBSE and ICSE board exams, combining textbook mastery with timed past-paper practice.',
    eveningNote:
      'Skip Chord Road and West of Chord Road evening congestion—classes start right on time at your home.',
    nearby: ['malleshwaram', 'basavanagudi'],
    faqs: [
      {
        q: 'Which blocks of Rajajinagar do you cover?',
        a: 'All blocks from 1st to 6th Block, including areas near Dr. Rajkumar Road and Chord Road.',
      },
      {
        q: 'How is the first trial class arranged?',
        a: 'Message on WhatsApp with your child’s class, board and block in Rajajinagar to fix a free 1-hour home trial.',
      },
    ],
  },
  {
    slug: 'benson-town',
    name: 'Benson Town',
    covers: ['Benson Town', 'Nandidurga Road', 'Jayamahal Extension'],
    coversShort: 'Nandidurga Road and Jayamahal Extension',
    intro:
      'One-to-one Maths and Physics home tuition in Benson Town for Classes 8, 9 and 10 (CBSE, ICSE and IGCSE).',
    localNote:
      'Across Benson Town, Nandidurga Road and Jayamahal Extension, lessons happen quietly at your home so students can ask questions freely.',
    landmarks: ['Nandidurga Road', 'Benson Cross Road', 'Jayamahal Extension', 'Pottery Road'],
    schoolFocus:
      'Strong focus on ICSE, CBSE and IGCSE concept clarity—helping students understand why formulas work before tackling past papers.',
    eveningNote:
      'Conveniently close to Cantonment and Jayamahal, eliminating after-school travel across Tannery Road or JC Nagar.',
    nearby: ['frazer-town', 'vasant-nagar', 'rt-nagar'],
    faqs: [
      {
        q: 'Do you cover Nandidurga Road and Jayamahal Extension?',
        a: 'Yes. Both are covered along with the rest of Benson Town and neighbouring Frazer Town.',
      },
      {
        q: 'What classes and boards do you teach in Benson Town?',
        a: 'Classes 8, 9 and 10 Maths and Physics for CBSE, ICSE and IGCSE students.',
      },
    ],
  },
  {
    slug: 'ulsoor',
    name: 'Ulsoor',
    covers: ['Ulsoor', 'Halasuru', 'Cambridge Road'],
    coversShort: 'Halasuru and Cambridge Road',
    intro:
      'One-to-one Maths and Physics home tuition in Ulsoor for Classes 8, 9 and 10 across CBSE, ICSE and IGCSE.',
    localNote:
      'From Ulsoor Lake and Cambridge Road to Murphy Town and Halasuru Metro surroundings, lessons take place at your home at your child’s pace.',
    landmarks: ['Ulsoor Lake', 'Cambridge Road', 'Murphy Town', 'Halasuru'],
    schoolFocus:
      'Structured support for students in central/east Bangalore ICSE and CBSE schools, focusing on Physics numericals and Algebra mastery.',
    eveningNote:
      'Skip Ulsoor Road and Trinity Circle evening bottlenecks—every class happens in your own study space.',
    nearby: ['indiranagar', 'richmond-town', 'frazer-town'],
    faqs: [
      {
        q: 'Do you cover Cambridge Road and Murphy Town in Ulsoor?',
        a: 'Yes. Homes around Ulsoor Lake, Cambridge Road and Murphy Town are all covered.',
      },
      {
        q: 'Is the first class a free trial in Ulsoor?',
        a: 'Yes. You can book a free 1-hour trial lesson at your home before starting regular classes.',
      },
    ],
  },
  {
    slug: 'sahakar-nagar',
    name: 'Sahakar Nagar',
    covers: ['Sahakar Nagar', 'Kodigehalli', 'Byatarayanapura'],
    coversShort: 'Kodigehalli and Bellary Road',
    intro:
      'Personalised Maths and Physics home tutor in Sahakar Nagar for Classes 8, 9 and 10 (CBSE, ICSE and IGCSE).',
    localNote:
      'Across Sahakar Nagar A–G Blocks and the lanes near Kodigehalli and Bellary Road, classes come directly to your home.',
    landmarks: ['Sahakar Nagar Main Road', 'Kodigehalli Gate', 'Bellary Road', 'Swamy Vivekananda Park'],
    schoolFocus:
      'Helps North Bangalore students build steady confidence in Class 8–10 Maths and Physics with regular short tests and parent updates.',
    eveningNote:
      'No need to cross Bellary Road or Hebbal flyover in evening traffic—your tutor visits you on three agreed days a week.',
    nearby: ['hebbal', 'sanjay-nagar', 'jakkur'],
    faqs: [
      {
        q: 'Do you teach in all blocks of Sahakar Nagar?',
        a: 'Yes. All blocks of Sahakar Nagar as well as Kodigehalli are covered for home visits.',
      },
      {
        q: 'How much are the tuition fees in Sahakar Nagar?',
        a: '₹600 an hour, with daily payment after each class preferred. The first trial class is free.',
      },
    ],
  },
  {
    slug: 'jakkur',
    name: 'Jakkur',
    covers: ['Jakkur', 'Jakkur Plantation', 'Amruthahalli'],
    coversShort: 'Jakkur Plantation and Amruthahalli',
    intro:
      'One-to-one Maths and Physics home tuition in Jakkur for Classes 8, 9 and 10 on the CBSE, ICSE and IGCSE syllabuses.',
    localNote:
      'Covering gated communities and homes around Jakkur Aerodrome, Jakkur Plantation and Amruthahalli with calm, concept-first teaching.',
    landmarks: ['Jakkur Aerodrome Road', 'Jakkur Plantation', 'Amruthahalli', 'Kogilu Cross'],
    schoolFocus:
      'Ideal for CBSE, ICSE and Cambridge IGCSE students in North Bangalore needing clear guidance on Physics concepts and past-paper technique.',
    eveningNote:
      'Save the long commute down Airport Road to city coaching centres—classes happen comfortably at your home.',
    nearby: ['sahakar-nagar', 'thanisandra', 'hebbal'],
    faqs: [
      {
        q: 'Do you visit gated communities in Jakkur and Amruthahalli?',
        a: 'Yes. Homes and apartments across Jakkur, Jakkur Plantation and Amruthahalli are covered.',
      },
      {
        q: 'Which boards do you cover in Jakkur?',
        a: 'CBSE, ICSE and IGCSE (Cambridge) for Maths and Physics in Classes 8, 9 and 10.',
      },
    ],
  },
  {
    slug: 'thanisandra',
    name: 'Thanisandra',
    covers: ['Thanisandra', 'Nagavara', 'Bhartiya City'],
    coversShort: 'Nagavara and Bhartiya City',
    intro:
      'One-to-one Maths and Physics home tuition in Thanisandra for Classes 8, 9 and 10 across CBSE, ICSE and IGCSE.',
    localNote:
      'From Thanisandra Main Road and Nagavara to Bhartiya City and nearby residential enclaves, every lesson is taught one-to-one at home.',
    landmarks: ['Thanisandra Main Road', 'Manyata Tech Park', 'Bhartiya City', 'Nagavara Junction'],
    schoolFocus:
      'Supports students in international and board-affiliated schools with clear step-by-step derivations, numericals and exam time management.',
    eveningNote:
      'Avoid Outer Ring Road and Nagavara junction congestion after school—classes are held directly at your home.',
    nearby: ['kalyan-nagar', 'jakkur', 'hebbal'],
    faqs: [
      {
        q: 'Do you cover apartments near Bhartiya City and Manyata Tech Park?',
        a: 'Yes. Thanisandra Main Road, Bhartiya City, Nagavara and nearby layouts are all covered.',
      },
      {
        q: 'Can we start with a trial class in Thanisandra?',
        a: 'Yes. The first lesson is a free trial at your home so you can see the teaching style before deciding.',
      },
    ],
  },
  {
    slug: 'shanti-nagar',
    name: 'Shanti Nagar',
    covers: ['Shanti Nagar', 'Langford Town', 'Wilson Garden'],
    coversShort: 'Langford Town and Wilson Garden',
    intro:
      'Maths and Physics home tuition in Shanti Nagar for Classes 8, 9 and 10 (CBSE, ICSE and IGCSE), taught one to one.',
    localNote:
      'Covering Shanti Nagar, Langford Town, Double Road and neighbouring Wilson Garden with patient explanations and regular practice.',
    landmarks: ['KH Double Road', 'Langford Road', 'Wilson Garden', 'Richmond Circle'],
    schoolFocus:
      'Tailored for central Bangalore ICSE and CBSE students who want clear conceptual grounding before board exams.',
    eveningNote:
      'Skip Double Road and Richmond Circle evening traffic—your tutor comes to your home at agreed timings.',
    nearby: ['richmond-town', 'ashok-nagar', 'jayanagar'],
    faqs: [
      {
        q: 'Do you also cover Langford Town and Wilson Garden?',
        a: 'Yes. Langford Town, Shanti Nagar and Wilson Garden are all covered.',
      },
      {
        q: 'How often are classes held?',
        a: 'Usually three days a week for 1–2 hours per session, with timings agreed together.',
      },
    ],
  },
  {
    slug: 'kumara-park',
    name: 'Kumara Park',
    covers: ['Kumara Park', 'Seshadripuram', 'High Grounds'],
    coversShort: 'Seshadripuram and High Grounds',
    intro:
      'One-to-one Maths and Physics home tutor in Kumara Park for Classes 8, 9 and 10 across CBSE, ICSE and IGCSE.',
    localNote:
      'Homes across Kumara Park East and West, Seshadripuram and High Grounds are covered for calm, distraction-free home lessons.',
    landmarks: ['Kumara Park West', 'Seshadripuram', 'High Grounds', 'Windsor Manor'],
    schoolFocus:
      'Strong focus on ICSE and CBSE Class 9–10 Maths and Physics, turning difficult chapters into clear, repeatable steps.',
    eveningNote:
      'No commuting through Chalukya Circle or Seshadripuram traffic—every class takes place at your home.',
    nearby: ['malleshwaram', 'vasant-nagar', 'sadashivanagar'],
    faqs: [
      {
        q: 'Do you teach in Seshadripuram and High Grounds as well?',
        a: 'Yes. Kumara Park East & West, Seshadripuram and High Grounds are all covered.',
      },
      {
        q: 'Who teaches the classes?',
        a: 'I personally teach every class—an engineer by qualification with over six years of teaching experience.',
      },
    ],
  },
  {
    slug: 'jayamahal',
    name: 'Jayamahal',
    covers: ['Jayamahal', 'Vyalikaval', 'Palace Grounds'],
    coversShort: 'Vyalikaval and Palace Grounds',
    intro:
      'One-to-one Maths and Physics home tuition in Jayamahal for Classes 8, 9 and 10 (CBSE, ICSE and IGCSE).',
    localNote:
      'Across Jayamahal Road, Vyalikaval and nearby lanes by Palace Grounds, students get focused one-to-one instruction at home.',
    landmarks: ['Jayamahal Main Road', 'Palace Grounds', 'Vyalikaval', 'Mekhri Circle'],
    schoolFocus:
      'Helps Class 8–10 students master core Maths and Physics concepts, ask questions freely, and prepare methodically for board exams.',
    eveningNote:
      'Avoid Mekhri Circle and Jayamahal Road peak traffic—lessons come straight to your home.',
    nearby: ['benson-town', 'sadashivanagar', 'vasant-nagar'],
    faqs: [
      {
        q: 'Do you cover Vyalikaval as well as Jayamahal?',
        a: 'Yes. Both Jayamahal and neighbouring Vyalikaval are covered.',
      },
      {
        q: 'Is there any monthly lock-in?',
        a: 'No. Daily payment after each class (₹600/hour) is preferred, and the first trial class is free.',
      },
    ],
  },
  {
    slug: 'dollars-colony',
    name: 'Dollars Colony',
    covers: ['Dollars Colony', 'RMV 2nd Stage', 'Lottegollahalli'],
    coversShort: 'RMV 2nd Stage and New BEL Road',
    intro:
      'Personalised Maths and Physics home tuition in Dollars Colony for Classes 8, 9 and 10 across CBSE, ICSE and IGCSE.',
    localNote:
      'Serving homes in Dollars Colony, RMV 2nd Stage and off New BEL Road with structured practice from textbooks up to past papers.',
    landmarks: ['Dollars Colony', 'RMV 2nd Stage', 'New BEL Road', 'MS Ramaiah Road'],
    schoolFocus:
      'Built for CBSE, ICSE and IGCSE students aiming for strong conceptual clarity and higher accuracy in Maths and Physics exams.',
    eveningNote:
      'Skip New BEL Road and Outer Ring Road evening rush—lessons are held in your own study room.',
    nearby: ['sanjay-nagar', 'sadashivanagar', 'hebbal'],
    faqs: [
      {
        q: 'Do you visit homes in Dollars Colony and RMV 2nd Stage?',
        a: 'Yes. Dollars Colony, RMV 2nd Stage and New BEL Road are all covered.',
      },
      {
        q: 'How are parents updated on progress?',
        a: 'Short regular tests show what to focus on next, and parents receive direct updates on progress.',
      },
    ],
  },
  {
    slug: 'domlur',
    name: 'Domlur',
    covers: ['Domlur', 'EGL', 'HAL 2nd Stage'],
    coversShort: 'Inner Ring Road and HAL 2nd Stage',
    intro:
      'One-to-one Maths and Physics home tuition in Domlur for Classes 8, 9 and 10 (CBSE, ICSE and IGCSE).',
    localNote:
      'Across Domlur Layout, 1st & 2nd Stage and near Embassy Golf Links (EGL), classes happen one-to-one at your home.',
    landmarks: ['Domlur Flyover', 'Inner Ring Road', 'HAL 2nd Stage', 'EGL'],
    schoolFocus:
      'Supports CBSE, ICSE and IGCSE learners with clear explanations, Physics problem-solving and board-exam answer writing.',
    eveningNote:
      'No crossing Domlur Flyover or Old Airport Road in evening traffic—your tutor comes to you.',
    nearby: ['indiranagar', 'koramangala', 'ulsoor'],
    faqs: [
      {
        q: 'Do you cover Domlur Layout and HAL 2nd Stage?',
        a: 'Yes. Domlur Layout, EGL surroundings and HAL 2nd Stage are all covered.',
      },
      {
        q: 'Can we book a free trial class in Domlur?',
        a: 'Yes. Message on WhatsApp with your child’s class and board to schedule a free home trial.',
      },
    ],
  },
  {
    slug: 'cox-town',
    name: 'Cox Town',
    covers: ['Cox Town', 'Cooke Town', 'Wheeler Road'],
    coversShort: 'Cooke Town and Wheeler Road',
    intro:
      'One-to-one Maths and Physics home tuition in Cox Town for Classes 8, 9 and 10 across CBSE, ICSE and IGCSE.',
    localNote:
      'Covering Cox Town, Cooke Town, Wheeler Road and nearby lanes with unhurried, one-to-one lessons at your home.',
    landmarks: ['Wheeler Road', 'Cooke Town', 'Cox Town Circle', 'ITC Infotech Park'],
    schoolFocus:
      'Tailored for ICSE, CBSE and IGCSE students around East-Central Bangalore who want stronger Physics numericals and Maths accuracy.',
    eveningNote:
      'Save the after-school commute across Wheeler Road or Lingarajapuram flyover—lessons happen at home.',
    nearby: ['frazer-town', 'benson-town', 'ulsoor'],
    faqs: [
      {
        q: 'Do you cover Cooke Town and Wheeler Road too?',
        a: 'Yes. Cox Town, Cooke Town and Wheeler Road are all covered.',
      },
      {
        q: 'What are the fees in Cox Town?',
        a: '₹600 an hour, with the first class free as a trial at your home.',
      },
    ],
  },
  {
    slug: 'lavelle-road',
    name: 'Lavelle Road',
    covers: ['Lavelle Road', 'Vittal Mallya Road', 'St. Marks Road', 'MG Road'],
    coversShort: 'Vittal Mallya Road and St. Marks Road',
    intro:
      'One-to-one Maths and Physics home tuition on Lavelle Road for Classes 8, 9 and 10 across ICSE, CBSE and IGCSE.',
    localNote:
      'Serving residences off Lavelle Road, Vittal Mallya Road, Walton Road and St. Marks Road with calm, individualised lessons right at your home.',
    landmarks: ['Lavelle Road', 'Vittal Mallya Road', 'Cubbon Park', 'St. Marks Road'],
    schoolFocus:
      'Popular with central Bangalore ICSE and Cambridge IGCSE students who need crisp conceptual clarity, Physics numericals and past-paper mastery.',
    eveningNote:
      'Skip CBD and MG Road evening traffic—your tutor comes directly to your apartment or residence on your agreed schedule.',
    nearby: ['ashok-nagar', 'richmond-town', 'cunningham-road'],
    faqs: [
      {
        q: 'Do you cover Vittal Mallya Road and St. Marks Road as well?',
        a: 'Yes. Homes along Lavelle Road, Vittal Mallya Road, St. Marks Road and neighbouring MG Road are all covered.',
      },
      {
        q: 'Is the trial class held at our home on Lavelle Road?',
        a: 'Yes. The first lesson is a free 1-hour home trial so you can evaluate the teaching style in your own space.',
      },
    ],
  },
  {
    slug: 'cunningham-road',
    name: 'Cunningham Road',
    covers: ['Cunningham Road', 'Ali Asker Road', 'Miller Road', 'Vasant Nagar'],
    coversShort: 'Ali Asker Road and Miller Road',
    intro:
      'Personalised Maths and Physics home tuition near Cunningham Road for Classes 8, 9 and 10 (CBSE, ICSE and IGCSE).',
    localNote:
      'Across Cunningham Road, Ali Asker Road, Miller Road and adjacent lanes, every session is taught one-to-one at your home.',
    landmarks: ['Cunningham Road', 'Ali Asker Road', 'Miller Road', 'Mount Carmel College Stretch'],
    schoolFocus:
      'Tailored for Class 8–10 students in central Bangalore schools, combining strong foundational Maths with structured Physics answer writing.',
    eveningNote:
      'Avoid Cunningham Road and Windsor Manor junction congestion after school—classes happen quietly at home.',
    nearby: ['vasant-nagar', 'lavelle-road', 'kumara-park'],
    faqs: [
      {
        q: 'Do you teach on Ali Asker Road and Miller Road?',
        a: 'Yes. Cunningham Road, Ali Asker Road, Miller Road and adjacent Vasant Nagar streets are all covered.',
      },
      {
        q: 'Which boards do you support near Cunningham Road?',
        a: 'CBSE, ICSE and IGCSE (Cambridge), for Maths and Physics across Classes 8, 9 and 10.',
      },
    ],
  },
];

export const areaBySlug = new Map(areaPages.map((a) => [a.slug, a]));
// Map every area name (and its covered sub-localities) to its page slug so every chip in #areas is clickable
export const slugByAreaName = new Map<string, string>();
for (const a of areaPages) {
  for (const c of a.covers) {
    if (!slugByAreaName.has(c)) slugByAreaName.set(c, a.slug);
  }
}
for (const a of areaPages) {
  slugByAreaName.set(a.name, a.slug);
}
