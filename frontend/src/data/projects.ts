import type { ProjectData } from '../components/ProjectCard'

const BASE = import.meta.env.BASE_URL
const IMG = `${BASE}images/`

export const projects: Record<number, ProjectData[]> = {
  // Category 0: Leadership
  0: [
    {
      id: 'high-delta-1',
      name: 'Parafield',
      description: 'At Parafield, we are empowering people to rediscover internal memory, emotion, and imagination through an immersive sound experience. By orchestrating sound physics, our technology redefines the boundary between sound intelligence and human consciousness.\n\nImagine reliving a past memory with your loved ones. Imagine enjoying a barbershop experience during the 1920s. Imagine attending the Coachella music festival in 2015. Imagine meditating in the middle of the Amazon rainforest. Imagine flying above Times Square with your best friend. Imagine experiencing a futuristic battle scene between AI and humanity on Mars.\n\nThese situations become possible with world models that simulate spatial sound experience.\n\nWhether it’s for therapy, meditation, entertainment, or sound simulation, the creative process involves the combination of LLM, world models, agents, and human to reconnect ourselves with every possible universe.\n\nWe are preparing humanity for our next level of existence.\n\n- Accepted by Founders Inc Canopy 2026.\n- Reach out: justin@parafield.ai',
      image: `${IMG}justin-liao-banner-2-2.webp`,
      slideshow: [`${IMG}justin-liao-banner-2-2.webp`],
      links: [
        { text: 'Website', url: 'https://parafield.ai' },
        { text: 'X', url: 'https://x.com/parafieldai' },
        { text: 'LinkedIn', url: 'https://www.linkedin.com/company/parafield/' },
        { text: 'Instagram', url: 'https://www.instagram.com/parafieldai/' },
      ],
      timeline: 'September 2025 - Present',
      location: 'SF x WA',
      role: 'Co-founder & CEO',
      deltaScore: '∞',
      glowColor: 'var(--theme-color)'
    },
    {
      id: 'tech-2',
      name: 'Serene App',
      description: 'Serene is a location-based dating app for college students designed to bring romance back into real life. Instead of pushing endless swiping, perfect profiles, and texting that goes nowhere, it helps people connect through timing, proximity, authenticity, and a safer in person first experience. I designed and built the frontend experience in Figma and SwiftUI, currently working on the backend using Python and Firebase. Launching by May 2026.',
      image: `${IMG}serene1.webp`,
      slideshow: [
        `${IMG}serene1.webp`,
        `${IMG}serene2.webp`,
        `${IMG}serene3.webp`,
      ],
      links: [
        { text: 'Demo', url: 'https://youtube.com/shorts/u6hU4qahp8Q?feature=share' },
        { text: 'Official Website', url: 'https://dubmatch.com/' },
        { text: 'Instagram', url: 'https://www.instagram.com/dubmatch25/' },
        { text: 'Prototype', url: 'https://www.figma.com/design/m50V6Hlxk3bKwDOwDQOw1a/DubMatch?node-id=0-1&t=6P8TPQrrmq4w7BMR-1' }
      ],
      timeline: '10.10.25 - Present',
      location: 'Bothell, WA',
      role: 'Product Lead',
      deltaScore: 45,
      glowColor: 'var(--theme-color)'
    },
    {
      id: 'VibeChk Official',
      name: 'VibeChk Official',
      description: 'I co-founded VibeChk, a location-based social app that helps people meet in real life through creator discovery and coffee chat invites. I designed the entire UI in Figma, coded the front end in Swift, designed the brand through organic UGC, and handled all customer problems while Thomas focused on backend development. We launched on the App Store, grew to 100+ downloads globally, and secured 50+ early waitlist signups through videos and a simple web landing page I built. It was our first fully launched project, giving me real-world experience in prototyping, distribution, product launch, iteration, user interviews, and shipping under tight deadlines. Along the way, I started to grow my personal branding on X, LinkedIn, and Instagram through UGCs.',
      image: `${IMG}vibechk-main.webp`,
      slideshow: [`${IMG}vibechk-main.webp`, `${IMG}vibechk-main-2.webp`, `${IMG}vibechk-main-3.webp`, `${IMG}vibechk-main-4.webp`, `${IMG}vibechk-main-5.webp`, `${IMG}vibechk-main-6.webp`, `${IMG}vibechk-main-7.webp`, `${IMG}vibechk-main-8.webp`, `${IMG}vibechk-main-9.webp`, `${IMG}vibechk-main-10.webp`, `${IMG}vibea1.webp`, `${IMG}vibea2.webp`, `${IMG}vibea3.webp`, `${IMG}vibea4.webp`, `${IMG}vibechk-main-11.webp`],
      links: [
        { text: 'Official Website', url: 'https://vibechk.io/' },
        { text: 'App Store', url: 'https://apps.apple.com/us/app/vibechk/id6748249688' },
        { text: 'Instagram', url: 'https://www.instagram.com/vibechkofficial/' },
        { text: 'Twitter', url: 'https://x.com/VibeChkApp' },
        { text: 'Prototype', url: 'https://www.figma.com/design/Nn03qPBuzJpY1aiDcmo7K5/Other-Work?node-id=0-1&p=f&t=t0mB7ZoixFzjjVBR-0' }
      ],
      timeline: '5.30.25 - 9.17.25',
      location: 'Bothell, WA',
      role: 'Product Lead & Growth',
      deltaScore: 48
    },
    {
      id: 'high-delta-2',
      name: 'Launchpad S25',
      description: 'Launchpad S25 was UWB’s first student-run startup incubator, a five-week program where students turned their crazy ideas into realities. I was responsible of finding program mentors and guest speakers, team coordination (eg. recording team interviews, room decoration, marketing), and structuring the weekly agenda and demo day logistics. We brought together 50 students or 20 teams throughout the program, eventually pitching on Demo Day with 120 attendees, including VC / investors and Ehud Halberstam (Chordio, YC S22).',
      image: `${IMG}lp.webp`,
      slideshow: [`${IMG}lp.webp`, `${IMG}lp-1.webp`, `${IMG}lp-2.webp`, `${IMG}lp-3.webp`, `${IMG}lp-4.webp`, `${IMG}lp-5.webp`, `${IMG}lp-6.webp`, `${IMG}lp-7.webp`, `${IMG}lp-8.webp`, `${IMG}lp-9.webp`, `${IMG}lp-10.webp`, `${IMG}lp-12.webp`, `${IMG}lp-13.webp`, `${IMG}lp-14.webp`, `${IMG}lp-15.webp`, `${IMG}lp-16.webp`, `${IMG}lp-17.webp`, `${IMG}lp-18.webp`, `${IMG}lp-19.webp`, `${IMG}lp-20.webp`, `${IMG}lp-21.webp`],
      links: [
        { text: 'Website', url: 'https://www.uwinnovators.com/demo-day.html' },
        { text: 'Trailer', url: 'https://youtu.be/BGR0M8OaaL8?si=Pck6Nq-ltvE_3T-r' },
        { text: 'Pre-Interview', url: 'https://www.instagram.com/reel/DKIMjxuB5lj/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
        { text: 'Post', url: 'https://www.instagram.com/p/DJHrbYMvqFl/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
      ],
      timeline: '4.14.25 - 6.3.25',
      location: 'Bothell, WA',
      role: 'Founder & Organizer',
      deltaScore: 40
    },
    {
      id: 'high-delta-3',
      name: 'UWB Innovators Hub',
      description: 'I co-founded UWB Innovators Hub as an extension of my Bellevue College chapter and grew it to 200+ members in four months at a commuter campus (UW Bothell). I shaped the club’s vision, coordinated with my team on plans, scaled our social media, and organized company tours at T-Mobile Innovation, Expedia, Valve, Google, and Microsoft. We also launched the first UWB startup incubator and co-hosted UWB Hacks 25 with ACM. I treated the club as building a great product, which I mentored and provided critical feedback to my team on event planning, brand design, and improvement across all domains.',
      image: `${IMG}inno.webp`,
      slideshow: [`${IMG}inno.webp`, `${IMG}inno2.webp`, `${IMG}inno3.webp`, `${IMG}inno4.webp`, `${IMG}inno5.webp`, `${IMG}inno6.webp`, `${IMG}inno7.webp`, `${IMG}inno8.webp`, `${IMG}inno9.webp`, `${IMG}inno10.webp`, `${IMG}inno11.webp`, `${IMG}inno-14.webp`, `${IMG}inno-15.webp`, `${IMG}inno-16.webp`, `${IMG}inno-17.webp`, `${IMG}inno12.webp`, `${IMG}inno13.webp`],
      links: [
        { text: 'Official Website', url: 'https://uwinnovators.com' },
        { text: 'LinkedIn', url: 'https://linkedin.com/company/innovators-hub-incubator/' },
        { text: 'Instagram', url: 'https://www.instagram.com/uwb_innovatorshub/' },
        { text: 'Discord', url: 'https://discord.gg/4nx2TmENhQ' }
      ],
      timeline: 'October 2024 - June 2026',
      location: 'Bothell, WA',
      role: 'Founder & Co-President',
      deltaScore: 42,
      glowColor: 'var(--theme-color)'
    },
    {
      id: 'high-delta-4',
      name: 'UWB ACM',
      description: 'I was recruited as a core officer to support general events and an annual Hackathon. For UWB Hacks 25, I co-led the sponsorship team to recruit industry professional judges, meeting with companies and reaching out to hundreds of engineers, designers, and founders to bring in 100+ judges. The event had 500+ participants, which was one of the largest hackathons ever held at UWB.',
      image: `${IMG}uwbacm.webp`,
      slideshow: [`${IMG}uwbacm.webp`, `${IMG}acm-2.webp`, `${IMG}acm-3.webp`, `${IMG}acm-4.webp`, `${IMG}acm-5.webp`, `${IMG}acm-6.webp`, `${IMG}acm-7.webp`, `${IMG}acm-8.webp`, `${IMG}acm-9.webp`],
      links: [
        { text: 'Official Website', url: 'https://uwbacm.org/' },
        { text: 'LinkedIn', url: 'https://www.linkedin.com/company/uwb-acm-club/' },
        { text: 'Instagram', url: 'https://www.instagram.com/uwb_acm/' }, 
        { text: 'DevPost', url: 'https://uwb-hacks-save-the-world.devpost.com/' },
        { text: 'Discord', url: 'https://discord.com/invite/DzWEhESsZw' }
      ],
      timeline: 'September 2024 - June 2025',
      location: 'Bothell, WA',
      role: 'Core Officer',
      deltaScore: 20
    }, 
    {
      id: 'high-delta-5',
      name: 'BC Hacks 24',
      description: 'I worked alongside leaders from four tech clubs to run BC Hacks 2024, a six-month effort that combined planning, funding (over $20k), logistics, and design. I drafted the full event schedule, designed the website and Devpost, and helped shape the judging system while coordinating with sponsors and mentors. During the hackathon, I mentored 50+ students on their pitch decks and presentations, contributing to one of BC’s most successful hackathons.',
      image: `${IMG}bch.webp`,
      slideshow: [`${IMG}bch.webp`, `${IMG}bch-2.webp`, `${IMG}bch-3.webp`, `${IMG}bch-4.webp`, `${IMG}bch-5.webp`, `${IMG}bch-6.webp`, `${IMG}bch-7.webp`, `${IMG}bch-8.webp`, `${IMG}bch-9.webp`],
      links: [
        { text: 'DevPost', url: 'https://bc-hacks-2024.devpost.com/' },
        { text: 'Website', url: 'https://bchacks.dev/' },
        { text: 'Post', url: 'https://www.linkedin.com/posts/justin-liao23_hackathon-mentorship-bchacks2024-activity-7206344308491264001-jgRh?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZqj-gBKLiytH8UF5DEfADF8Pv13_WJNX8' }
      ],
      timeline: '6.8.24 - 6.9.24',
      location: 'Bellevue, WA',
      role: 'Co-Organizer',
      deltaScore: 35
    },
    {
      id: 'high-delta-6',
      name: 'AI Entrepreneurial & Networking Event',
      description: 'I designed and hosted a two-hour AI entrepreneurship event featuring YC founders Ehud Halberstam and Prem Kumar, along with 5 special guests from Microsoft. I produced a cinematic trailer, created the full event flow, wrote an intro speech and questions during the panel, and managed marketing & team logistics, which helped attract 142 attendees with high engagement from start to end. It became the highest retention tech event at Bellevue College.',
      image: `${IMG}aie.webp`,
      slideshow: [`${IMG}aie.webp`, `${IMG}aie2.webp`, `${IMG}aie3.webp`, `${IMG}aie4.webp`, `${IMG}aie5.webp`, `${IMG}aie6.webp`, `${IMG}aie7.webp`, `${IMG}aie8.webp`],
      links: [
        { text: 'Recording', url: 'https://youtu.be/LVSiIHz8T_s' },
        { text: 'Trailer', url: 'https://youtu.be/Ftus4xyXoPw' },
        { text: 'Timelapse', url: 'https://youtu.be/NbJrGhYjnOI' },
        { text: 'Post', url: 'https://www.linkedin.com/posts/justin-liao23_ai-entrepreneurs-innovation-activity-7203806463272574976-ZlWI?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEZqj-gBKLiytH8UF5DEfADF8Pv13_WJNX8' }
      ],
      timeline: '5.31.24',
      location: 'Bellevue, WA',
      role: 'Lead Organizer',
      deltaScore: 38
    },
    {
      id: 'high-delta-7',
      name: 'Bellevue College ASC',
      description: 'This was the first-ever job that I had in my life. I worked as a college math tutor specializing in calculus, linear algebra, and differential equations. On average, I helped 10+ students weekly to solve homework problems with clear, simple explanations. I learned to engage with students of all levels and backgrounds, which enhances my communication on team leadership.',
      image: `${IMG}math.webp`,
      slideshow: [`${IMG}math.webp`, `${IMG}math-2.webp`, `${IMG}math-3.webp`],
      links: [
        { text: 'Website', url: 'https://www.bellevuecollege.edu/asc/math-lab/' },
        { text: 'Post', url: 'https://www.linkedin.com/posts/justin-liao23_mathtutor-newjob-computerscience-activity-7150271172020981761-FXrO?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZqj-gBKLiytH8UF5DEfADF8Pv13_WJNX8' }
      ],
      timeline: '1.1.24 - 6.20.24',
      location: 'Bellevue, WA',
      role: 'Math Tutor',
      deltaScore: 25
    }, 
    {
      id: 'high-delta-8',
      name: 'BC Tech Startup Club (aka. Innovators Hub)',
      description: 'I founded Tech Startup Club to build a community of innovators myself, focusing on tech entrepreneurship for students in STEM. I led weekly meetings, designed our brand, recruited new leadership, managed the Discord community, and organized events like a Python ML workshop, private tours with ACM, and the AI Entrepreneurial & Networking Event. The club reached 200 members in a year, and we collaborated with BC Hacks 24 while developing our own “Party App - BAM!” concept through UI design, database planning, and market research.',
      image: `${IMG}tsc.webp`,
      slideshow: [`${IMG}tsc.webp`, `${IMG}tsc2.webp`, `${IMG}tsc3.webp`, `${IMG}tsc4.webp`, `${IMG}tsc5.webp`, `${IMG}tsc6.webp`, `${IMG}tsc7.webp`, `${IMG}tsc8.webp`, `${IMG}tsc17.webp`, `${IMG}tsc9.webp`, `${IMG}tsc10.webp`, `${IMG}tsc11.webp`, `${IMG}tsc12.webp`, `${IMG}tsc13.webp`, `${IMG}tsc14.webp`, `${IMG}tsc15.webp`, `${IMG}tsc16.webp`, `${IMG}tsc18.webp`, `${IMG}tsc19.webp`],
      links: [
        { text: 'Official Website', url: 'https://www.innovatorshub.us/' },
        { text: 'Instagram', url: 'https://www.instagram.com/bc_innovatorshub/' },
        { text: 'Project BAM!', url: 'https://imjustinliao.github.io/portfolio/subpages/bc_innovatorshub.html' }
      ],
      timeline: 'July 2023 - August 2024',
      location: 'Bellevue, WA',
      role: 'Founder & President',
      deltaScore: 33
    },
    {
      id: 'high-delta-9',
      name: 'BC ACM',
      description: 'I joined the Bellevue College ACM leadership team to support a growing community of builders. I mentored a small group of students in front-end development, helped run industry panels / workshops, and worked with the team to organize private company visits (eg. Expedia, Amazon, Microsoft). Our club reached 400+ active members within a year, becoming the largest tech club on campus.',
      image: `${IMG}acm.webp`,
      slideshow: [`${IMG}acm.webp`, `${IMG}cpc2.webp`, `${IMG}cpc3.webp`, `${IMG}cpc4.webp`, `${IMG}cpc5.webp`, `${IMG}cpc6.webp`, `${IMG}cpc7.webp`, `${IMG}cpc8.webp`, `${IMG}cpc9.webp`, `${IMG}cpc10.webp`, `${IMG}cpc11.webp`, `${IMG}cpc12.webp`, `${IMG}cpc13.webp`, `${IMG}cpc14.webp`, `${IMG}cpc15.webp`],
      links: [
        { text: 'Official Website', url: 'https://www.bellevuecollegeacm.org/' },
        { text: 'LinkedIn', url: 'https://www.linkedin.com/company/acm-bellevue-college/' },
        { text: 'Instagram', url: 'https://www.instagram.com/acm_bellevuecollege/' },
        { text: 'Discord', url: 'https://discord.gg/7Bs68SEEhp' },
        { text: 'Post', url: 'https://www.instagram.com/p/C02juIfPD8w/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' }
      ],
      timeline: 'July 2023 - June 2024',
      location: 'Bellevue, WA',
      role: 'Co-Vice President',
      deltaScore: 28
    }
  ],

  // Category 1: Intuitive Arts
  1: [
    {
      id: 'art-1',
      name: 'Digital Canvas',
      description: 'An exploration of generative art using p5.js and WebGL.',
      image: `${BASE}UI/i2.JPG`,
      slideshow: [`${BASE}UI/i2.JPG`],
      links: [
        { text: 'View Gallery', url: '#' }
      ],
      timeline: 'Ongoing',
      location: 'Studio',
      role: 'Artist',
      deltaScore: 90
    }
  ],

  // Category 2: Technical Projects
  2: [
    {
      id: 'tech-polaroid',
      name: 'Polaroid Camera',
      description: 'I made this Polaroid web app to bring back the feeling of using an instant camera on your browser across all devices. You give it camera access, choose a frame theme, and take up to 10 photos that you can view, delete, or download in a Polaroid style. I designed and vibecoded it with Gen Z in mind, and added old-school camera sound effects plus photo caching, so your pictures still stay there even if you refresh.',
      image: `${IMG}polaroid1.webp`,
      slideshow: [
        `${IMG}polaroid1.webp`,
        `${IMG}polaroid2.webp`,
        `${IMG}polaroid3.webp`,
        `${IMG}polaroid4.webp`,
        `${IMG}polaroid5.webp`,
        `${IMG}polaroid6.webp`,
        `${IMG}polaroid7.webp`,
        `${IMG}polaroid8.webp`,
        `${IMG}polaroid9.webp`,
      ],
      links: [
        { text: 'Live Site', url: 'https://imjustinliao.github.io/polaroid-camera/' },
        { text: 'GitHub', url: 'https://github.com/imjustinliao/polaroid-camera' }
      ],
      timeline: '3.28.26 - 3.30.26',
      location: 'Localhost: justinliao',
      role: 'Design Engineer',
      deltaScore: 30
    },
    {
      id: 'tech-fpai',
      name: 'First Principle AI',
      description: 'Imagine Notion and ChatGPT had a baby. It started from a problem I had while cramming for a midterm with ChatGPT: I would paste in my notes, ask it to teach me something from scratch, then get confused halfway through, ask a follow-up, then another one, and soon the chat became long, messy, and I lost context of where I left off. Modern LLM interfaces suck for in-depth learning, so we (Thomas, Manish, and I) decided to change that. Instead of a linear chat, we built a block interface where questions branch out to the right like a tree, so you can always track your progress and never lose context. We also added multimodality with 20+ block types like charts, diagrams, and animations, plus adaptive learning so each session builds on what you\'ve already learned and adjusts to your current level. First Principle is built to help you think like a scientist, because we believe the future belongs to people who can connect ideas across domains and create new things.',
      image: `${IMG}fpai-home.webp`,
      slideshow: [
        `${IMG}fpai-home.webp`,
        `${IMG}fpai-home2.webp`,
        `${IMG}fpai-about.webp`,
        `${IMG}fpai-about2.webp`,
        `${IMG}fpai-app.webp`,
        `${IMG}fpai-multimodality.webp`,
        `${IMG}fpai-done.webp`,
        `${IMG}fpai-media.webp`,
        `${IMG}fpai-blocks.webp`,
        `${IMG}fpai-settings.webp`,
      ],
      links: [
        { text: 'Live Site', url: 'https://fpai.reunifylabs.com/' },
        { text: 'X Post Launch', url: 'https://x.com/imjustinliao/status/2029628694701174787' },
        { text: 'LinkedIn Post Launch', url: 'https://www.linkedin.com/posts/justin-liao23_challengeaccepted-startups-founderslife-activity-7435394239708082176-Fk26?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZqj-gBKLiytH8UF5DEfADF8Pv13_WJNX8' },
        { text: 'Product Hunt', url: 'https://www.producthunt.com/p/first-principle-ai' },
      ],
      timeline: '12.12.25 - 3.12.26',
      location: 'Reunify Labs',
      role: 'Product Lead',
      deltaScore: 65
    },
    {
      id: 'tech-1',
      name: 'Portofolio Website - v0.5',
      description: 'This is the site you\'re on right now. I designed everything - from the menu and mute / unmute icon, logos, and layout to the glowing flow animations, music player, and custom square cursor effect. I used liquid-glass UI elements throughout the footer and nav bar, along with interactive motion and subtle lighting to create a modern, expressive vibe. I also designed a settings overlay with a neumorphic clock and timer, paired with subtle sound effects and a Steve Jobs quote about living fully in the present, which adds a more personal, reflective layer to the site. The overlay includes a theme selector that lets visitors switch between different expressions depending on the mood or setting — something I intentionally designed into the UI. It\'s still an evolving project, but v0.5 represents my first step toward building a truly AI-native personal site (for v1).',
      image: `${IMG}web1.webp`,
      slideshow: [`${IMG}web1.webp`, `${IMG}web0.webp`, `${IMG}web2.webp`, `${IMG}web3.webp`],
      links: [
        { text: 'Live Site', url: 'https://imjustinliao.github.io/Portfolio-v0.5/' },
        { text: 'GitHub', url: 'https://github.com/imjustinliao/Portfolio-v0.5' },
        { text: 'Prototype', url: 'https://www.figma.com/proto/7HZt1aXQl4FfILlwF6qQ8V/Side-Projects?page-id=0%3A1&node-id=2070-1559&viewport=22129%2C21298%2C0.17&t=KjUgh41cMKPMT62U-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1834%3A1551&show-proto-sidebar=1' }
      ],
      timeline: '11.16.25 - 11.28.25',
      location: 'Localhost: justinliao',
      role: 'Design Engineer',
      deltaScore: 55
    },
    {
      id: 'tech-2',
      name: 'VolunTier App',
      description: 'I designed VolunTier, a mobile app that helps students find volunteer opportunities aligned with their skills and goals. I led the Figma UI design across three iterations and co-developed the web app with Thomas while also launching the website to promote beta signups. The app introduces badges, impact tracking, and certificate issuance to make volunteering more fun and accessible for both students and organizers. It was my first time designing a multi-state social project with two user groups (volunteers and organizers), and it taught me how to structure complex flows into a simple, intuitive experience.',
      image: `${IMG}vol.webp`,
      slideshow: [`${IMG}vol.webp`, `${IMG}vol2.webp`, `${IMG}vol3.webp`, `${IMG}vol4.webp`, `${IMG}vol5.webp`, `${IMG}vol6.webp`, `${IMG}vol7.webp`, `${IMG}vol8.webp`],
      links: [
        { text: 'Official Website', url: 'https://volun-tier.com/' },
        { text: 'Prototype', url: 'https://www.figma.com/proto/A6DiJGu5UNDpXKFgrT6oBM/VolunTier?page-id=0%3A1&node-id=4601-1349&p=f&viewport=103155%2C90978%2C0.83&t=8xjwLgCmoBLleuP2-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=4601%3A1349&show-proto-sidebar=1' },
      ],
      timeline: 'March 2025 - May 2025',
      location: 'Figma: justinliao',
      role: 'UI Designer',
      deltaScore: 28
    },
    {
      id: 'tech-3',
      name: 'UWB Innovators Hub Website - v0',
      description: 'A website I designed and co-developed for the UWB Innovators Hub. The site serves as a platform for students to connect, collaborate, and innovate. It features sections for events, resources, and member profiles. It is responsive on all devices; this project helped me enhance my web development skills and understand the importance of user experience in design.',
      image: `${IMG}innoweb.webp`,
      slideshow: [`${IMG}innoweb.webp`, `${IMG}innoweb2.webp`, `${IMG}innoweb3.webp`],
      links: [
        { text: 'Prototype', url: 'https://www.canva.com/design/DAGZ-3c3KJs/WC4BioaIsnv9Ls016kXRoA/edit?utm_content=DAGZ-3c3KJs&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton' }
      ],
      timeline: '1.1.25 - 4.5.25',
      location: 'Canva x Figma: justinliao',
      role: 'UI Designer',
      deltaScore: 18
    },
    {
      id: 'tech-4',
      name: 'Desktop Organizing Script',
      description: 'I built this Python script to keep my desktop clean by automatically organizing files from the Downloads folder into categorized folders on my Desktop. Using the watchdog library, the script monitors Downloads for new files and instantly sorts them into folders based on type, such as Images, Videos, Documents...etc. It’s a continuous process that runs in the background, making file management hands-free and time-efficient. This project taught me about file handling, automation, and real-time monitoring with the Watchdog API, creating a streamlined workspace.',
      image: `${IMG}desk.webp`,
      slideshow: [`${IMG}desk.webp`, `${IMG}desk2.webp`, `${IMG}desk3.webp`],
      links: [
        { text: 'GitHub', url: 'https://github.com/imjustinliao/Desktop-Organizer' }
      ],
      timeline: '10.24.24 - 11.7.24',
      location: 'Localhost: justinliao',
      role: 'Developer',
      deltaScore: 23
    },
    {
      id: 'tech-5',
      name: 'Stock Market Browser Extension',
      description: 'I developed this browser extension to track real-time stock prices and display key data from daily to yearly changes. Using JavaScript, HTML, and CSS, the extension pulls data from the Alpha Vantage API and ensures that the stock list is saved using the Chrome Storage API, even after closing the browser. It features automatic updates every 30 minutes during market hours and a manual refresh button for instant updates. Through this project, I gained experience with API integration, persistent data storage, and UI/UX improvements. Feel free to try it out on my GitHub repo.',
      image: 'https://github.com/imjustinliao/Stock-Market-Browser-Extension/blob/main/bull.png?raw=true',
      slideshow: ['https://github.com/imjustinliao/Stock-Market-Browser-Extension/blob/main/bull.png?raw=true', `${IMG}stock.webp`, `${IMG}stock2.webp`, `${IMG}stock3.webp`],
      links: [
        { text: 'GitHub', url: 'https://github.com/imjustinliao/Stock-Market-Browser-Extension' }
      ],
      timeline: '10.18.24 - 10.24.24',
      location: 'Localhost: justinliao',
      role: 'Developer',
      deltaScore: 22
    },
    {
      id: 'tech-6',
      name: 'Calingual AI',
      description: 'At Leaner Startup AI Hacks 6.0, my team placed in the top 5 for Callingual AI, an AI-powered customer support agent with emotional intelligence and multilingual voice interaction. I helped design the system architecture, ran competitor analysis, and identified a key gap: most AI agents can’t adapt emotionally. We addressed this by integrating Hume AI for emotion detection and Twilio for real-time voice, allowing dynamic tone shifts, dialect support, and more human-like conversations. I also worked on our business model, mapping subscription pricing and projected operating costs. The project gave me hands-on experience in product strategy, market validation, and designing scalable AI experiences under tight deadlines.',
      image: `${IMG}call1.webp`,
      slideshow: [`${IMG}call1.webp`, `${IMG}call12.webp`, `${IMG}call3.webp`, `${IMG}call7.webp`, `${IMG}call4.webp`, `${IMG}call5.webp`],
      links: [
        { text: 'Pitch Presentation', url: 'https://youtu.be/HFucELcB4kM' },
        { text: 'Leaner Startup AI Hacks', url: 'https://leanerstartups.com/event-registration/ai-hackathon-may-2024/' }
      ],
      timeline: '5.19.24',
      location: 'Seattle, WA',
      role: 'Co-founder & Developer',
      deltaScore: 25
    },
    {
      id: 'tech-7',
      name: 'C$ Stalker',
      description: 'This is a web app that simulates real-time stock trading using mainly Python and Flask. I co-developed with Ethan Leonard, I focused on front-end enhancements to create an engaging and user-friendly experience. Using IEX API, the app lets users simulate stock trading in a dynamic environment with auto-updating charts, while integrated AI chatbots from OpenAI offer instant insights and guidance for the user.',
      image: `${IMG}cs.webp`,
      slideshow: [`${IMG}cs.webp`, `${IMG}cs3.webp`, `${IMG}cs4.webp`, `${IMG}cs5.webp`, `${IMG}cs6.webp`, `${IMG}cs2.webp`],
      links: [
        { text: 'GitHub', url: 'https://github.com/ethan-leonard/CS_Stockers' }
      ],
      timeline: '11.8.23 - 11.25.23',
      location: 'Localhost: justinliao',
      role: 'Co-developer',
      deltaScore: 12
    },
    {
      id: 'tech-8',
      name: 'BC ACM Website - v1',
      description: 'I co-developed the club website for BC Computer Programming Club (now BC ACM), starting as a member in April 2023 and later being promoted to VP in July 2023. Collaborating with four leaders, I built our first ACM club website from scratch using HTML, CSS, JavaScript, Node.js, and Express.js, which increased club membership to over 250 students. I handled the front-end development and implemented Formspree for the contact page, while also guiding students in setting up collaborative Git environments and creating their portfolio websites.',
      image: `${IMG}cpc-website2.webp`,
      slideshow: [`${IMG}cpc-website2.webp`, `${IMG}cpc-website3.webp`, `${IMG}cpc-website.webp`],
      links: [
        { text: 'GitHub', url: 'https://github.com/bellevue-college-acm/WebDevTeam' }
      ],
      timeline: 'March 2023 - October 2023',
      location: 'Localhost: justinliao',
      role: 'Co-developer',
      deltaScore: 8
    },
    {
      id: 'tech-9',
      name: 'Binary, Octal, Hexadecimal Converters',
      description: 'My coding journey began with this Binary Decimal Converter, a Python tool I created to convert between binary and decimal with flexible precision settings. Developed during my first Python bootcamp back in Taiwan, I expanded to binary-to-octal and binary-to-hexadecimal conversions as I dove deeper into the logic of base conversions. This project sharpened my mathematical thinking, problem-solving, and sparked my passion for programming.',
      image: `${IMG}converter1.webp`,
      slideshow: [`${IMG}converter1.webp`, `${IMG}converter2.webp`, `${IMG}converter3.webp`, `${IMG}converter4.webp`, `${IMG}converter5.webp`, `${IMG}converter6.webp`],
      links: [
        { text: 'GitHub', url: 'https://github.com/imjustinliao/Binary-to-Decimal-Converter' }
      ],
      timeline: 'March 2021',
      location: 'Localhost: justinliao',
      role: 'Developer',
      deltaScore: 25
    }
  ],

  // Category 3: Content Creation
  3: [
    /* {
      id: 'content-1',
      name: 'Founders x Customer',
      description: 'This is a weekly interview series where I bring tech startup founders face-to-face with their actual customers and challenge them to sell their product on the spot. I’ll pick the founder, pick the customer, set up the meeting, and film the interaction as a way to showcase real persuasion, product thinking, and founder storytelling. It’s meant to be fun, raw, and honest. Coming soon.',
      image: `${IMG}tba.webp`,
      slideshow: [`${IMG}tba.webp`],
      links: [
        { text: 'YouTube', url: 'https://www.youtube.com/@imjustinliao' },
        { text: 'Instagram', url: 'https://www.instagram.com/imjustinliao/' },
        { text: 'LinkedIn', url: 'https://www.linkedin.com/in/justin-liao23/' }
      ],
      timeline: 'TBA',
      location: 'YouTube | Instagram | LinkedIn',
      role: 'Creator',
      deltaScore: 60,
      glowColor: 'var(--theme-color)'
    }, */
    {
      id: 'content-parafield-launch',
      name: 'Parafield Launch!',
      description: 'Steve: what did you build?\n\nme: a time machine.\n\nSteve: how?\n\nme: through sound.\n\nit’s time to bring your memory back IRL.',
      image: `${IMG}parafield-launch-a.webp`,
      slideshow: [
        `${IMG}parafield-launch-a.webp`,
        `${IMG}parafield-launch-b.webp`,
        `${IMG}parafield-launch-c.webp`,
        `${IMG}parafield-launch-d.webp`,
        `${IMG}parafield-launch-e.webp`,
        `${IMG}parafield-launch-f.webp`,
        `${IMG}parafield-launch-g.webp`,
        `${IMG}parafield-launch-h.webp`,
      ],
      links: [
        { text: 'Post', url: 'https://x.com/imjustinliao/status/2054980386703446455?s=20' },
        { text: 'Post', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7462188835469185024/' },
        { text: 'Post', url: 'https://www.instagram.com/p/DYfSFXci6Nb/' },
      ],
      timeline: '5.12.26 - 5.14.26',
      location: 'X | LinkedIn | Instagram',
      role: 'Creator',
      deltaScore: 70,
      glowColor: 'var(--theme-color)'
    },
    /* {
      id: 'content-2',
      name: 'I\'m Justin Liao',
      description: 'This is an upcoming content series across Instagram and YouTube where I\'ll document my life through creation. It brings together the things I care about most: daily moments, sketching and visual art, UI and UX design, music covers, and experiments with sound experience design. It\'s a personal record of how I think and see the world as I move into a new phase of life.',
      image: `${IMG}tba.webp`,
      slideshow: [`${IMG}tba.webp`],
      links: [
        { text: 'YouTube', url: 'https://www.youtube.com/@imjustinliao' },
        { text: 'Instagram', url: 'https://www.instagram.com/imjustinliao/' }
      ],
      timeline: 'TBA',
      location: 'YouTube | Instagram',
      role: 'Creator',
      deltaScore: 75,
      glowColor: 'var(--theme-color)'
    }, */
    {
      id: 'content-3',
      name: 'Meta OS Parody',
      description: 'I made this parody after Meta’s OS demo failed during the Ray-Ban AI Glasses launch, mixing memes with my own personality to introduce myself to the tech/startup crowd. I filmed a one-shot scene (redid it 6+ times) pretending to be “Mark,” flipping through Forbes, saying “nonono,” then switching into Enjoy the Ride as I walked into my room singing. I edited everything in CapCut and redesigned the glasses UI in Figma—notifications, WhatsApp calls, overlays, filters, animations, and the final “Shot on iPhone” intro. I also included cameos of tech Twitter creators and friends. It took around three days to film and produce, and it ended up reaching 4.1k on X, 2.5k on LinkedIn, and 2.4k on Instagram, becoming one of my highest-quality edits so far.',
      image: `${IMG}mark.webp`,
      slideshow: [`${IMG}mark.webp`, `${IMG}mark2.webp`, `${IMG}mark3.webp`, `${IMG}mark4.webp`, `${IMG}mark5.webp`, `${IMG}mark-6.webp`, `${IMG}mark7.webp`, `${IMG}mark9.webp`, `${IMG}mark10.webp`, `${IMG}mark11.webp`, `${IMG}mark12.webp`, `${IMG}mark13.webp`, `${IMG}mark14.webp`, `${IMG}mark15.webp`, `${IMG}mark16.webp`, `${IMG}mark17.webp`, `${IMG}mark18.webp`],
      links: [
        { text: 'Watch', url: 'https://youtu.be/OqOVUH60g3E' },
        { text: 'Post', url: 'https://x.com/imjustinliao/status/1970549505209835826?s=20' },
        { text: 'Post', url: 'https://www.instagram.com/reel/DO9EZI4jxUf/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
        { text: 'Post', url: 'https://www.linkedin.com/posts/justin-liao23_foundersjourney-activity-7376317068725448704-RQ-C?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZqj-gBKLiytH8UF5DEfADF8Pv13_WJNX8' }
      ],
      timeline: '9.19.25 - 9.21.25',
      location: 'YouTube | X | Instagram | LinkedIn',
      role: 'Creator',
      deltaScore: 65
    },
    {
      id: 'content-4',
      name: 'VibeChk Official Launch',
      description: 'This was the first cinematic launch film I made for VibeChk, where I acted as the main character and co-directed the entire project. I wrote the outline, recruited 15+ friends for the scenes, and directed the story flow, audio cues, and transitions while Claire Teske and Michael Talluto handled filming and editing. The short follows a narrative I created about a burnt-out Gen Z founder waking up in a 2030 world where people meet in real life again—founders talking on the streets, creators building together, and spontaneous meetups happening everywhere. It became my most ambitious visual project so far and also my highest-engagement post, reaching 4.1k on X, 8.3k on LinkedIn, and 2.3k on Instagram, which brought in new VibeChk users and helped me network with a lot more builders.',
      image: `${IMG}vibechk-1.webp`,
      slideshow: [`${IMG}vibechk-1.webp`, `${IMG}vibechk-2.webp`, `${IMG}vibechk-3.webp`, `${IMG}vibechk-4.webp`, `${IMG}vibechk-5.webp`, `${IMG}vibechk-6.webp`, `${IMG}vibechk-7.webp`, `${IMG}vibechk-8.webp`, `${IMG}vibechk-9.webp`, `${IMG}vibechk-10.webp`, `${IMG}vibechk-11.webp`, `${IMG}vibechk-12.webp`, `${IMG}vibechk-13.webp`, `${IMG}vibechk-14.webp`],
      links: [
        { text: 'Watch', url: 'https://youtu.be/2xVtcuz__n4' }, 
        { text: 'Post', url: 'https://www.linkedin.com/posts/justin-liao23_challengeaccepted-startups-activity-7353471282228670465-mQcV?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZqj-gBKLiytH8UF5DEfADF8Pv13_WJNX8' },
        { text: 'Post', url: 'https://x.com/imjustinliao/status/1947704406964899987?s=20' },
        { text: 'Post', url: 'https://www.instagram.com/reel/DMawV_7PzMp/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' }
      ],
      timeline: '7.20.25 - 7.22.25',
      location: 'YouTube | LinkedIn | X | Instagram',
      role: 'Creator',
      deltaScore: 55
    },
    {
      id: 'content-5',
      name: 'VibeChk Pre-Launch',
      description: 'This was the pre-launch edit for VibeChk, but with more of a documentary vibe, using behind-the-scenes shots of the actors I invited while filming the main launch video. I edited it with a NEMZZZ-type beat, which is a popular track in Gen Z startup UGC, and focused on smooth, simple transitions that matched the energy. It reached about 3k views on Instagram, which was the highest on my account at the time (with only ~320 followers), and it helped other young builders discover my work and reach out.',
      image: `${IMG}vcl1.webp`,
      slideshow: [`${IMG}vcl1.webp`, `${IMG}vcl2.webp`, `${IMG}vcl3.webp`, `${IMG}vcl4.webp`, `${IMG}vcl5.webp`, `${IMG}vcl6.webp`, `${IMG}vcl7.webp`, `${IMG}vcl8.webp`, `${IMG}vcl9.webp`, `${IMG}vcl10.webp`, `${IMG}vcl11.webp`],
      links: [
        { text: 'Post', url: 'https://www.instagram.com/reel/DMW65F8u9td/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
        { text: 'Post', url: 'https://www.linkedin.com/posts/justin-liao23_startups-technology-genzfounders-activity-7353089336680067072-8qu8?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZqj-gBKLiytH8UF5DEfADF8Pv13_WJNX8' },
        { text: 'Post', url: 'https://x.com/imjustinliao/status/1947180062757036050?s=20' },
      ],
      timeline: '7.20.25',
      location: 'Instagram | LinkedIn | X',
      role: 'Creator',
      deltaScore: 45
    },
    {
      id: 'content-6',
      name: 'VibeChk Pre-trailer',
      description: 'I made this pre-trailer to hype the VibeChk launch and introduce the idea of “meet builders IRL,” which fits our Gen Z audience who don’t really vibe with professional LinkedIn culture. It was a full-day edit featuring the rap track Indicisive by Kidwild, a mix of smooth transitions, and a grind-mode aesthetic to show what we were building. It ended with “Launching on Tuesday” and “Comment ‘vibe’ for priority access,” which a lot of people actually did. It became my most engaging piece at the time, hitting 6.5k views on LinkedIn, 2.1k on Instagram, and 1.1k on X.',
      image: `${IMG}vcp1.webp`,
      slideshow: [`${IMG}vcp1.webp`, `${IMG}vcp2.webp`, `${IMG}vcp3.webp`, `${IMG}vcp4.webp`, `${IMG}vcp5.webp`, `${IMG}vcp6.webp`, `${IMG}vcp7.webp`, `${IMG}vcp8.webp`],
      links: [
        { text: 'Post', url: 'https://www.instagram.com/reel/DMNvlFWx3tx/?utm_source=ig_web_copy_link' },
        { text: 'Post', url: 'https://www.linkedin.com/posts/justin-liao23_cold-dms-and-emails-are-dead-gen-zs-are-activity-7351640380171280384-dStE?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZqj-gBKLiytH8UF5DEfADF8Pv13_WJNX8' },
        { text: 'Post', url: 'https://x.com/imjustinliao/status/1945872141670625576?s=20' },
      ],
      timeline: '7.17.25',
      location: 'Instagram | LinkedIn | X',
      role: 'Creator',
      deltaScore: 47
    },
    {
      id: 'content-7',
      name: 'Side Hustle Timelapse',
      description: 'This was a quick 13-second timelapse I made to capture the day-and-night grind of me and Thomas building our projects. I used continuous transitions and added short lines of text like “your time is limited,” “we are creating,” and “60 days, three viral apps” to give it that Gen Z hustle-energy vibe. It was meant to be simple but motivational, and it ended up hitting around 2k views across platforms. It’s one of those edits that shows how much can be said in just a few seconds when the pacing and message line up well with the music.',
      image: `${IMG}tl1.webp`,
      slideshow: [`${IMG}tl1.webp`, `${IMG}tl2.webp`, `${IMG}tl3.webp`, `${IMG}tl4.webp`, `${IMG}tl5.webp`, `${IMG}tl6.webp`],
      links: [
        { text: 'Shorts', url: 'https://youtube.com/shorts/N-KKPQ0Mra4?feature=share' },
        { text: 'Post', url: 'https://www.instagram.com/p/DLvg-nfBIS2/' },
        { text: 'Post', url: 'https://www.linkedin.com/posts/justin-liao23_watch-us-build-3-consumer-apps-in-60-days-activity-7348035787336142850-jGGY?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZqj-gBKLiytH8UF5DEfADF8Pv13_WJNX8' }
      ],
      timeline: '7.5.25',
      location: 'YouTube | Instagram | LinkedIn ',
      role: 'Creator',
      deltaScore: 30
    },
    {
      id: 'content-8',
      name: '3 Viral Apps in 60 Days',
      description: 'This was my first UGC-style video to promote my personal brand and build early hype for the VibeChk launch. I spent three days filming and editing with Thomas, shooting over 100 clips because I kept refilming until it felt right. The final cut is a one-minute cinematic edit with filters, transitions, manual voiceover, custom captions, layered sound effects, and a bunch of small details to keep it tight. It reached 2.6k views on X, 2.3k on LinkedIn, and 1.8k on Instagram, which led to random people reaching out, asking what I was building, and signing up for the waitlist.',
      image: `${IMG}goat1.webp`,
      slideshow: [`${IMG}goat1.webp`, `${IMG}goat2.webp`, `${IMG}goat3.webp`, `${IMG}goat4.webp`, `${IMG}goat5.webp`, `${IMG}goat6.webp`, `${IMG}goat7.webp`, `${IMG}goat8.webp`, `${IMG}goat9.webp`, `${IMG}goat10.webp`, `${IMG}goat11.webp`, `${IMG}goat12.webp`, `${IMG}goat13.webp`, `${IMG}goat14.webp`, `${IMG}goat15.webp`, `${IMG}goat16.webp`, `${IMG}goat17.webp`, `${IMG}goat18.webp`],
      links: [
        { text: 'Post', url: 'https://x.com/imjustinliao/status/1940804339771064778?s=20' },
        { text: 'Post', url: 'https://www.linkedin.com/posts/justin-liao23_startup-founders-buildinpublic-activity-7346574112409993219-GC2z?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEZqj-gBKLiytH8UF5DEfADF8Pv13_WJNX8' },
        { text: 'Post', url: 'https://www.instagram.com/p/DL_cZiTxbY_/' }
      ],
      timeline: '6.30.25 - 7.2.25',
      location: 'X | LinkedIn | Instagram',
      role: 'Creator',
      deltaScore: 51
    },
    {
      id: 'content-9',
      name: 'Demo Day Trailer',
      description: 'I produced a cinematic trailer for Innovators Hub’s Demo Day, blending storytelling, suspense, and humor while introducing the event theme. Everything was filmed on an iPhone 15 Pro and manually edited with CapCut, the trailer introduced the Launchpad program and elevated the overall production quality for over 120+ attendees.',
      image: `${IMG}demo1.webp`,
      slideshow: [`${IMG}demo1.webp`, `${IMG}demo2.webp`,`${IMG}demo3.webp`, `${IMG}demo4.webp`, `${IMG}demo5.webp`, `${IMG}demo6.webp`, `${IMG}demo7.webp`,`${IMG}demo8.webp`, `${IMG}demo9.webp`, `${IMG}demo10.webp`, `${IMG}demo11.webp`, `${IMG}demo12.webp`, `${IMG}demo13.webp`, `${IMG}demo14.webp`, `${IMG}demo15.webp`, `${IMG}demo16.webp`, `${IMG}demo17.webp`, `${IMG}demo18.webp`,`${IMG}demo19.webp`,`${IMG}demo20.webp`,`${IMG}demo21.webp`,`${IMG}demo22.webp`],
      links: [
        { text: 'Watch', url: 'https://youtu.be/vs2VFVVnW2I' },
        { text: 'Post', url: 'https://www.instagram.com/reel/DKiJI0uhTIo/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
        { text: 'Post', url: 'https://x.com/imjustinliao/status/1930396054408900970?s=20' }
      ],
      timeline: '5.30.25',
      location: 'YouTube | Instagram | X',
      role: 'Creator',
      deltaScore: 42
    },
    {
      id: 'content-10',
      name: 'Porsche GT3RS Edits',
      description: 'I made this Porsche GT3RS edit purely out of passion — literally two hours before a final. I grabbed different GT3RS and GT3R clips from YouTube, mixed them together, and synced everything to the phonk track Sleepwalker. The fun part was matching the music with the engine sound and timing each cut so the video feels fast, smooth, and alive. It was all done in CapCut, and even though it was a quick project, it’s still one of my favorite edits I’ve made.',
      image: `${IMG}p1.webp`,
      slideshow: [`${IMG}p1.webp`, `${IMG}p2.webp`, `${IMG}p3.webp`, `${IMG}p4.webp`, `${IMG}p5.webp`, `${IMG}p6.webp`, `${IMG}p7.webp`, `${IMG}p8.webp`, `${IMG}p9.webp`, `${IMG}p10.webp`, `${IMG}p11.webp`, `${IMG}p12.webp`, `${IMG}p13.webp`, `${IMG}p14.webp`, `${IMG}p15.webp`, `${IMG}p16.webp`, `${IMG}p17.webp`, `${IMG}p18.webp`],
      links: [
        { text: 'Watch', url: 'https://youtu.be/1P-xY6MPEeQ' },
        { text: 'Post', url: 'https://x.com/imjustinliao/status/1930396054408900970?s=20' }
      ],
      timeline: '3.7.25',
      location: 'YouTube | X',
      role: 'Creator',
      deltaScore: 17
    },
    {
      id: 'content-11',
      name: 'Steve Jobs Motivation Edits',
      description: 'This edit was inspired by a clip I saw on Instagram. I started by filming my laptop with my phone as Steve Jobs began speaking, then used a glitch transition to jump into full-screen for the main part of the interview. At the end, it transitions back into real life the same way it started. It was a simple idea, but it ended up being my first post on X to pass 1k views, eventually reaching 5k+, which felt big at the time since I was just starting to grow on the platform.',
      image: `${IMG}steve1.webp`,
      slideshow: [`${IMG}steve1.webp`, `${IMG}steve2.webp`, `${IMG}steve3.webp`, `${IMG}steve4.webp`, `${IMG}steve5.webp`, `${IMG}steve6.webp`, `${IMG}steve7.webp`],
      links: [
        { text: 'Watch', url: 'https://youtu.be/DfOIJtyJ9jE' },
        { text: 'Post', url: 'https://x.com/imjustinliao/status/1917674643936473480?s=20' }
      ],
      timeline: '2.8.25',
      location: 'YouTube | X',
      role: 'Creator',
      deltaScore: 19
    },
    {
      id: 'content-12',
      name: 'OPTT Stock Analysis',
      description: 'I made this as a troll video in Fall 2024, pretending to be one of those fake YouTube stock “gurus.” It was during the time I first started investing and was bag-holding about $1k of OPTT after buying the top, so I turned the whole situation into a joke. I used the Yahoo Finance intro as a transition, added stock-market background crowd noise, and gave an overly confident breakdown of OPTT and RCAT. I shared it in the stock group I founded and somehow convinced a few friends to buy in too—some made money and some ended up bag-holding with me. It was a fun project and one of my early comedy edits around finance.',
      image: `${IMG}optt1.webp`,
      slideshow: [`${IMG}optt1.webp`, `${IMG}optt2.webp`, `${IMG}optt3.webp`, `${IMG}optt4.webp`, `${IMG}optt5.webp`, `${IMG}optt6.webp`, `${IMG}optt7.webp`, `${IMG}optt8.webp`, `${IMG}optt9.webp`, `${IMG}optt10.webp`, `${IMG}optt11.webp`],
      links: [
        { text: 'Watch', url: 'https://youtu.be/WB9_A2mhC8U' }
      ],
      timeline: '12.6.24',
      location: 'YouTube',
      role: 'Creator',
      deltaScore: 15
    },
    {
      id: 'content-13',
      name: 'Motiversity Remix',
      description: 'This was a quick comedy edit I made right after the Stanford rejection. I took motivational clips from YouTube and suddenly cut them into me giving random “life advice,” switching back and forth for comedic timing. It was all done in CapCut, and it was my first time mixing viral-style transitions with clips of myself. It ended up being one of those spontaneous edits that turned out funnier than expected.',
      image: `${IMG}motiversity1.webp`,
      slideshow: [`${IMG}motiversity1.webp`, `${IMG}motiversity2.webp`, `${IMG}motiversity3.webp`, `${IMG}motiversity4.webp`, `${IMG}motiversity5.webp`, `${IMG}motiversity6.webp`],
      links: [
        { text: 'Watch', url: 'https://youtu.be/1ncohrdTtA4' }
      ],
      timeline: '3.27.24',
      location: 'YouTube',
      role: 'Creator',
      deltaScore: 9
    },
    {
      id: 'content-14',
      name: 'Stanford Rejection Reaction',
      description: 'I made this video in 2024 when I applied to transfer from BC and genuinely thought I had a shot at Stanford. It was meant to be a sarcastic joke, filmed right before decisions came out — I talked about random “signs” like how I dreamed I got in, wore a red shirt, and pointed at a tree outside calling it the Stanford tree. When the rejection came, I turned the whole thing into a playful parody with You and Whose Army in the background, plus a few dramatic gym shots and push-ups in the middle of the road for humor. I ended it with a simple “Go Husky,” basically saying UW, I’m coming.',
      image: `${IMG}stanford1.webp`,
      slideshow: [`${IMG}stanford1.webp`, `${IMG}stanford2.webp`, `${IMG}stanford3.webp`, `${IMG}stanford4.webp`, `${IMG}stanford5.webp`, `${IMG}stanford6.webp`, `${IMG}stanford7.webp`, `${IMG}stanford8.webp`, `${IMG}stanford9.webp`, `${IMG}stanford.webp`,`${IMG}stanford10.webp`, `${IMG}stanford11.webp`, `${IMG}stanford12.webp`, `${IMG}stanford13.webp`, `${IMG}stanford14.webp`, `${IMG}stanford15.webp`, `${IMG}stanford16.webp`, `${IMG}stanford17.webp`, `${IMG}stanford18.webp`, `${IMG}stanford19.webp`],
      links: [
        { text: 'Watch', url: 'https://youtu.be/QNH_VSecoRQ' }
      ],
      timeline: '3.27.24',
      location: 'YouTube',
      role: 'Creator',
      deltaScore: 25
    }
  ]
}
