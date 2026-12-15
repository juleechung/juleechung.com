// Site text, links and images.
const IMG = 'img/';
const SITE = {
  name: 'Julee Chung',
  fullName: 'Julee (Woo Jin) Chung',
  tagline: 'Researcher working between art, language, and AI.',
  about: [
    'I build and study AI agents that read the room: robots and models that understand the people around them and coordinate with us in ways we can trust.',
    'Before computer science, I spent nearly a decade working in culture and the arts as an editor and UX writer at M+ and ArtAsiaPacific in Hong Kong. I trained as a painter at RISD and an art historian at the Courtauld.',
    'I am now a researcher in the CESAR Lab and PARCS Lab at Northeastern University, where I am completing an MS in Computer Science.'
  ],
  links: {
    muckrack: 'https://muckrack.com/julee-wj-chung',
    aap: 'https://www.artasiapacific.com/magazine/',
    dream: 'https://juleechung.github.io/',          // DREAM research website
    github: 'https://github.com/juleechung'          // CS projects
  },
  research: [
    {
      id: 'attention', title: 'Attention and Signal', kind: 'Human-robot interaction',
      meta: 'CESAR Lab + PARCS Lab · 2026–',
      people: ['Julee Chung', 'Sofia Hirschmann', 'Stacy Marsella', 'Zhi Tan'],
      what: 'A human-robot collaboration study on how a robot should communicate its physical limits, framed by Clark’s principle of least collaborative effort.',
      role: 'I led the study design and IRB protocol, and built the teleoperation system and digital twin for a Stretch robot sharing a grocery put-away task.',
      link: '#'
    },
    {
      id: 'gesture', title: 'Gesture-Based HRI', kind: 'NSF DREAM research',
      meta: 'PARCS Lab + CESAR Lab · 2026',
      people: ['Julee Chung', 'Stacy Marsella', 'Zhi Tan'],
      what: 'A real-time pipeline that lets the quadruped robot Spot recognize human gestures and ground ambiguous spoken instructions.',
      role: 'I built the pipeline, combining classical computer vision, YOLOv8 pose estimation, and vision-language models, and am moving inference onto the robot with a Jetson AGX Orin.',
      link: 'https://juleechung.github.io/', code: 'https://github.com/juleechung/multimodal_hri'
    },
    {
      id: 'art', title: 'Art in Context', kind: 'AI + creativity',
      meta: 'CESAR Lab · 2026–',
      people: ['Julee Chung', 'Parisa Ghanad Torshizi', 'Stacy Marsella'],
      what: 'An AI system that clusters an artist’s body of work by style and theme and writes interpretations using Panofsky’s levels of meaning.',
      role: 'I co-develop the system and study, comparing image-only and image-plus-metadata clustering, then asking artists to critique the results.',
      link: '#'
    }
  ],
  editorial: [
    {
      id: 'book', title: 'M+ Collections: Highlights', kind: 'Book · Thames & Hudson',
      meta: 'M+ Museum · 432 pages · 2022',
      what: 'A 432-page survey of M+’s collection of visual culture, co-published with Thames & Hudson for the museum’s opening.',
      role: 'As the English editor, I edited artist entries and thematic essays, fact-checked hundreds of entries, and managed the editing timeline with curators and the publisher.',
      img: IMG + 'M-collections-hardcover.webp',
      link: 'https://www.thamesandhudsonusa.com/books/m-collections-highlights-hardcover'
    },
    {
      id: 'cabinet', title: 'The Cabinet', kind: 'Interactive exhibition',
      meta: 'M+ Museum · 2021',
      what: 'A moving gallery of 40 panels and 200+ works, shuffled through the day by a robotic arm, where visitors play an interpretation game on iPads or their phones.',
      role: 'I wrote and edited the bilingual UX copy for the companion app, shaping its tone, clarity, and usability for a wide public audience.',
      img: IMG + 'the-cabinet-museum.png',
      link: 'https://www.mplus.org.hk/en/exhibitions/the-cabinet/'
    },
    {
      id: 'beta', title: 'M+ Collections Beta', kind: 'Digital product',
      meta: 'M+ Museum · Digital Team',
      what: 'M+’s first open-access online collection, launched in 2018 so visitors could explore thousands of objects of visual culture before the building opened.',
      role: 'As the Digital Team’s UX writer, I shaped the interface copy and content voice, working with designers and engineers across a multilingual platform.',
      img: IMG + 'M-collections-beta.jpg',
      link: 'https://www.mplus.org.hk/en/collection/'
    },
    {
      id: 'website', title: 'M+ Website', kind: 'Website',
      meta: 'M+ Museum · Digital Team · 2021',
      what: 'The museum’s bilingual website, relaunched for the opening of the M+ building in November 2021.',
      role: 'As the Digital Team’s UX writer, I wrote and edited the interface copy in English and worked with translators, designers, and developers on a consistent bilingual voice.',
      img: IMG + 'mplus-website.jpg',
      link: 'https://www.mplus.org.hk/en/'
    },
    {
      id: 'labels', title: 'Exhibition Labels', kind: 'Gallery texts',
      meta: 'M+ Museum · Opening displays · 2021',
      what: 'The wall texts and object labels for the museum’s opening displays: hundreds of bilingual texts across the galleries.',
      role: 'I edited the English labels and wall texts with curators, keeping hundreds of entries accurate, consistent, and readable for a general audience.',
      img: IMG + 'exhibition-labels-gallery.jpg',
      link: 'https://www.mplus.org.hk/en/exhibitions/'
    }
  ],
  aap: {
    title: 'ArtAsiaPacific', kind: 'Magazine',
    meta: 'Assistant Editor · Issues 105–113 · 2017–2019',
    what: 'An award-winning magazine on contemporary art and culture across Asia, the Pacific, and the Middle East.',
    role: 'I copyedited and proofread features, coordinated writers and interns, and managed the editorial timeline across print, online, and social.',
    issues: [
      [105,'Sep/Oct 2017','AAP105-20FULL.jpg'],[106,'Nov/Dec 2017','AAP106-20FULL.jpg'],[107,'Mar/Apr 2018','AAP107_FULL.jpg'],
      [108,'May/Jun 2018','AAP108_FULL.jpg'],[109,'Jul/Aug 2018','AAP109_FULL.jpg'],[110,'Sep/Oct 2018','AAP110_FULL.jpg'],
      [111,'Nov/Dec 2018','AAP111_FULL.jpg'],[112,'Mar/Apr 2019','AAP112_FULL.jpg'],[113,'May/Jun 2019','AAP113_FULL.jpg']
    ].map(([n, date, f]) => ({ n, date,
      cover: 'covers/' + n + '.jpg',
      url: 'https://www.artasiapacific.com/magazine/issue-' + n + '/' })),
    bylines: [
      { title: 'Shirley Tse: The Polymer Multiverse', issue: 113, url: 'https://www.artasiapacific.com/issue/shirley-tse-the-polymer-multiverse' },
      { title: 'Shanghai: Lin Tianmiao', issue: 110, url: 'https://www.artasiapacific.com/issue/shanghai-lin-tianmiao' },
      { title: 'Lin Tianmiao review', issue: 110, note: 'print page', page: 'pages/lin-tianmiao.jpg' },
      { title: 'Mari Katayama', issue: 109, page: 'pages/mari-katayama.jpg' },
      { title: 'Pannaphan Yodmanee', issue: 110, page: 'pages/pannaphan-yodmanee.jpg' },
      { title: 'Miao Ying', issue: 111, page: 'pages/miao-ying.jpg' }
    ]
  }
};
