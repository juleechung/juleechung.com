// Site text, links and images.
const IMG = 'img/';
const SITE = {
  name: 'Julee Chung',
  fullName: 'Julee (Woo Jin) Chung',
  tagline: 'Researcher working between art, language, and machine learning.',
  about: [
    'I build and study AI agents that read the room: robots and models that understand the people around them and coordinate with us in ways we can trust.',
    'Before computer science, I spent nearly a decade working in culture and the arts as an editor and UX writer at M+ and ArtAsiaPacific in Hong Kong. I trained as a painter at RISD and an art historian at the Courtauld.',
    'I am now a researcher in the CESAR Lab and PARCS Lab at Northeastern University, where I am completing an MS in Computer Science.'
  ],
  links: {
    email: 'imjuleechung@gmail.com',
    cesar: 'https://www.cesarlab.org/',
    parcs: 'https://parcslab.fyi/',
    muckrack: 'https://muckrack.com/julee-wj-chung',
    aap: 'https://www.artasiapacific.com/',
    dream: 'https://juleechung.github.io/',          // DREAM research website
    github: 'https://github.com/juleechung'          // CS projects
  },
  research: [
    {
      id: 'attention', current: true, title: 'Attention and Signal', kind: 'Human-robot interaction',
      meta: 'CESAR Lab + PARCS Lab · 2026–',
      people: ['Julee Chung', 'Sofia Hirschmann', 'Zhi Tan', 'Stacy Marsella'],
      what: 'A human-robot collaboration study on how a robot should communicate its physical limits, framed by Clark’s principle of least collaborative effort.',
      role: 'I lead the study design and IRB protocol, and am building the teleoperation system and digital twin for a Stretch robot sharing a grocery put-away task.',
      impact: 'A study design and robot testbed for how robots signal their limits.',
      link: '#'
    },
    {
      id: 'gesture', current: true, title: 'Gesture-Based HRI', kind: 'NSF DREAM Research Grant',
      meta: 'PARCS Lab + CESAR Lab · 2026–',
      people: ['Julee Chung', 'Zhi Tan', 'Stacy Marsella'],
      what: 'A real-time pipeline that lets the quadruped robot Spot recognize deictic (pointing/sweeping) gestures and ground ambiguous spoken instructions.',
      role: 'I am building the pipeline, combining classical computer vision, YOLOv8 pose estimation, and vision-language models, and am moving inference onto the robot with a Jetson AGX Orin.',
      impact: 'A real-time gesture and speech pipeline running on Spot.',
      link: 'https://juleechung.github.io/', code: 'https://github.com/juleechung/multimodal_hri'
    },
    {
      id: 'art', current: true, title: 'Art in Context', kind: 'AI + creativity',
      meta: 'CESAR Lab · 2026–',
      people: ['Julee Chung', 'Parisa Ghanad Torshizi', 'Stacy Marsella'],
      what: 'An AI system that clusters an artist’s body of work by style and theme and writes interpretations using Panofsky’s levels of meaning.',
      role: 'I co-develop the VLM pipeline and study, comparing image-only and image-and-metadata clustering, then asking artist experts to critique the results. Currently recruiting artists for expert evaluation sessions.',
      impact: ['Helps artists, estates, and curators see patterns and connections across a body of work, especially when the creator is no longer accessible.', 'Brings studio-manager support to independent and unrepresented artists.'],
      link: '#'
    }
  ],
  editorial: [
    {
      id: 'book', title: 'M+ Collections: Highlights', kind: 'Book · Thames & Hudson',
      meta: 'M+ Museum · 432 pages · 2022',
      what: 'An illustrated companion to the M+ collection, published by Thames & Hudson in 2022. Its 432 pages and about 725 illustrations cover more than 300 artists, designers, and filmmakers from the 1950s to today.',
      role: 'I edited every artist entry and thematic essay, fact-checked biographies and artwork details, and helped build the index. I worked with curators, writers, and the publisher to keep the editing on schedule for translation and print.',
      impact: '432 pages and 300+ artists in the first book on the M+ collection.',
      img: IMG + 'M-collections-hardcover.webp',
      link: 'https://www.thamesandhudsonusa.com/books/m-collections-highlights-hardcover'
    },
    {
      id: 'cabinet', title: 'The Cabinet', kind: 'Interactive exhibition',
      meta: 'M+ Museum · 2021',
      what: 'A gallery of forty movable panels showing more than 200 works, which rotate every two hours. Visitors play an interpretation game on iPads in the gallery or on their own phones.',
      role: 'I crafted the game’s interface copy and edited the exhibition texts with the M+ Learning team, so that every prompt felt clear and welcoming to visitors with any level of art knowledge.',
      impact: '200+ artworks made approachable through play.',
      img: IMG + 'the-cabinet-museum.png',
      link: 'https://www.mplus.org.hk/en/exhibitions/the-cabinet/'
    },
    {
      id: 'beta', title: 'M+ Collections Beta', kind: 'Digital product',
      meta: 'M+ Museum · Researcher & Writer · 2019',
      what: 'M+’s first open-access online collection, launched in 2019 with about 5,000 works. It is now part of the main M+ website, with over 12,500 searchable works.',
      role: 'I researched the works and wrote the artwork descriptions published on the site.',
      impact: 'Opened about 5,000 artworks and design objects from the museum collection to the public online.',
      img: IMG + 'M-collections-beta.jpg',
      link: 'https://www.mplus.org.hk/en/collection/'
    },
    {
      id: 'website', title: 'M+ Website', kind: 'Website',
      meta: 'M+ Museum · Digital Team · 2021',
      what: 'The museum’s main online presence and often a visitor’s first contact with M+. It launched in three phases around the museum’s opening at the end of 2021.',
      role: 'As the museum’s sole UX writer, I led the content strategy and shaped the brand voice. I wrote and edited more than 110 pages, from membership checkout to collection pages, and worked with designers, developers, and translators on the trilingual site.',
      impact: '110+ pages in 3 languages for a museum launch that drew 2 million+ visitors in its first year.',
      award: { name: 'Red Dot Design Award 2022', url: 'https://www.red-dot.org/project/m-museum-60780' },
      img: IMG + 'mplus-website.jpg',
      link: 'https://www.mplus.org.hk/en/'
    },
    {
      id: 'labels', title: 'Exhibition Labels', kind: 'Gallery texts',
      meta: 'M+ Museum · Six inaugural exhibitions · 2021',
      what: 'The labels and curatorial texts for the six exhibitions that opened M+ in November 2021, covering 1,539 works by 777 artists from over 35 countries.',
      role: 'I edited and proofread more than 350 labels and texts with the curators, turning complex research into clear writing for a general audience. I coordinated with the Chinese-language editors to align the English, Traditional Chinese, and Simplified Chinese versions.',
      impact: '350+ labels across 6 opening exhibitions, seen by 2 million+ visitors in the first year.',
      img: IMG + 'exhibition-labels-gallery.jpg',
      link: 'https://www.mplus.org.hk/en/exhibitions/'
    }
  ],
  aap: {
    title: 'ArtAsiaPacific', kind: 'Magazine',
    meta: 'Assistant Editor · Issues 105–113 · 2017–2019',
    what: 'An award-winning magazine on contemporary art and culture across Asia, the Pacific, and the Middle East.',
    role: 'I pitched, wrote, and published articles, exhibition reviews, and artist interviews under the byline Julee WJ Chung. I also edited and proofread contributors’ work for print and online, managed the editorial timeline, mentored interns, and gave lectures on modern and contemporary art from Asia.',
    impact: '9 print issues read across Asia, North America, and Europe.',
    issues: [
      [105,'Sep/Oct 2017','AAP105-20FULL.jpg'],[106,'Nov/Dec 2017','AAP106-20FULL.jpg'],[107,'Mar/Apr 2018','AAP107_FULL.jpg'],
      [108,'May/Jun 2018','AAP108_FULL.jpg'],[109,'Jul/Aug 2018','AAP109_FULL.jpg'],[110,'Sep/Oct 2018','AAP110_FULL.jpg'],
      [111,'Nov/Dec 2018','AAP111_FULL.jpg'],[112,'Mar/Apr 2019','AAP112_FULL.jpg'],[113,'May/Jun 2019','AAP113_FULL.jpg']
    ].map(([n, date, f]) => ({ n, date,
      cover: 'covers/' + n + '.jpg',
      url: 'https://www.artasiapacific.com/magazine/issue-' + n + '/' })),
    bylines: [
      { title: 'Mari Katayama', issue: 109, page: 'pages/mari-katayama.jpg' },
      { title: 'Pannaphan Yodmanee', issue: 110, page: 'pages/pannaphan-yodmanee.jpg' },
      { title: 'Miao Ying', issue: 111, page: 'pages/miao-ying.jpg' },
      { title: 'Lin Tianmiao', issue: 110, page: 'pages/lin-tianmiao.jpg' },
      { title: 'Shirley Tse: The Polymer Multiverse', issue: 113, url: 'https://www.artasiapacific.com/issue/shirley-tse-the-polymer-multiverse' }
    ]
  }
};
