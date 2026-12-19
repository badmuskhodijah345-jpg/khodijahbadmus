/* =====================================================================
   KHODIJAH'S PORTFOLIO — EDIT EVERYTHING HERE
   ---------------------------------------------------------------------
   • Change the text between the quotes. Keep the quotes and commas.
   • Text in [square brackets] shows on the site as a labelled
     placeholder. Replace the whole thing, brackets included.
   • Images: put the file in the "images" folder, then write
     "images/your-file.jpg"
   • Videos: paste a YouTube, Vimeo, Instagram, TikTok, LinkedIn or
     Drive link, or put an .mp4 in a "videos" folder and write
     "videos/your-file.mp4" (mp4 files play inside the site).
   • strategy / execution can be plain text "..." or a list [ "...", "..." ]
   • To add an item, copy a whole { ... }, block and paste it below.
   ===================================================================== */

window.SITE = {

  name: "Khodijah Badmus",
  title: "Content Strategist & Content Marketer",
  headline: "Content with a strategy behind it.",
  intro: "I research audiences, shape brand messages and turn them into stories and short-form video that support business goals, from the first plan to the final edit.",

  heroImage: "images/khodijah-cutout.webp",
  aboutImage: "images/khodijah-portrait.jpg",

  /* ---------------- ABOUT ---------------- */
  about: {
    lead: "I’m Khodijah, a content strategist and marketer who plans the thinking and then makes the work.",
    intro: "My work spans content strategy, audience research, content planning, brand messaging, storytelling and short-form video. I care about what a piece of content is for, not only how it looks.",
    experience: "My experience spans content marketing, content strategy and creative content production. I've worked with brands across different industries, contributing to content planning, audience-focused messaging, video creation, campaign development and social media communication. I've also explored event videography, capturing experiences and translating moments into engaging visual stories. My work includes educational and promotional videos, carousels, content calendars, video scripts and brand storytelling.",
    approach: [
      { heading: "Strategy", text: "Start with the business objective and the audience, then decide what to say, where and why." },
      { heading: "Storytelling", text: "Find the human angle in a product or service so the message is clear and worth remembering." },
      { heading: "Creation", text: "Script, shoot, design and publish, then learn from how people respond." }
    ],
    expertise: ["Content strategy", "Audience research", "Content planning", "Brand messaging", "Storytelling", "Short-form video", "Event coverage", "Carousels & graphics"],
    interests: "I'm particularly interested in content strategy, brand storytelling, audience research, digital marketing and the intersection of creativity and business growth. I enjoy understanding how audiences connect with brands and developing content that communicates value, builds trust and supports business objectives. I'm especially interested in working with startups, SaaS and technology-driven businesses."
  },

  /* ---------------- BRAND CASE STUDIES ----------------
     results: replace with real numbers only, e.g.
     { value: "12k", label: "Video views in March" }            */
  brands: [
    {
      id: "pendpay",
      name: "Pendpay",
      cover: "images/pendpay.webp",
      summary: "Content marketing for a fintech brand: awareness, education and trust.",
      intro: "Pendpay is a fintech brand focused on digital payment solutions, providing services that help users carry out financial transactions securely and safely.",
      objectives: [
        "Build brand awareness and communicate Pendpay's offerings to its target audience.",
        "Educate audiences through relevant and engaging content.",
        "Create content that attracts potential customers, builds trust and generates leads."
      ],
      responsibilities: [
        "Worked as a Content Marketer, contributing to the brand's content marketing activities.",
        "Developed content ideas, planned content calendars and created short-form video content.",
        "Created audience-focused content to communicate the brand's value and encourage enquiries.",
        "Worked with Pendpay's marketing and brand team."
      ],
      strategy: {
        text: "Focused on addressing audience concerns around online transactions, particularly trust and payment security between freelancers and clients. The messaging highlighted safer transactions, payment protection and the importance of secure payment processes.",
        pillars: [
          "Financial education and payment safety.",
          "Brand and product awareness.",
          "Audience pain points and solutions.",
          "Trust-building and customer education."
        ]
      },
      execution: [
        "Developed content ideas and structured content calendars.",
        "Created short-form videos and educational marketing content.",
        "Developed promotional content communicating Pendpay's value proposition.",
        "Produced audience-focused content for social media platforms.",
        "Created content aimed at increasing brand awareness, engagement and potential customer enquiries."
      ],
      deliverables: [
        { type: "Video", title: "Meet Pendpay: safer, faster payments", image: "", link: "videos/pendpay-1.mp4" },
        { type: "Video", title: "Pendpay FAQ: can you recover money sent to a seller?", image: "", link: "videos/pendpay-2.mp4" }
      ]
    },
    {
      id: "shyne",
      name: "Shyne",
      cover: "images/shyne-cover.jpg",
      summary: "Content marketing activities to strengthen brand communication and audience engagement.",
      intro: "Shyne is a creative platform that gives African creatives and artisans the opportunity to showcase their portfolios, promote their work and build visibility for their brands.",
      objectives: [
        "Increase awareness of the platform and what it offers African creatives and artisans.",
        "Educate creatives on how Shyne works and the opportunities it opens up for them.",
        "Encourage creatives to showcase their work, promote their craft and build a visible personal brand.",
        "Position Shyne as a go-to community where creative talent across Africa can be discovered."
      ],
      responsibilities: [
        "Worked as a Content Marketer, creating short-form video content for the platform's social channels.",
        "Handled day-to-day marketing activities, from campaign messaging to audience communication.",
        "Created educational content that walked creatives through the platform and its benefits.",
        "Shaped messaging that connected with creatives at different stages, from first-time visitors to active members."
      ],
      strategy: {
        text: "The content focused on education and awareness: introducing the platform clearly, highlighting the real opportunities available to African creatives, addressing common questions and needs, and communicating how Shyne helps creatives gain visibility for their brands.",
        pillars: [
          "Platform awareness and introduction.",
          "Education on opportunities for creatives and artisans.",
          "Audience needs, questions and pain points.",
          "Visibility and personal-brand storytelling."
        ]
      },
      execution: [
        "Created short-form video content introducing the platform and its features.",
        "Developed educational marketing messages explaining how creatives can benefit.",
        "Produced awareness-focused content to introduce Shyne to new audiences.",
        "Communicated the platform's value clearly to encourage sign-ups and participation."
      ],
      deliverables: [
        { type: "Video", title: "Introducing Shyne: a platform for African creatives", image: "", link: "videos/shyne-1.mp4" }
      ]
    },
    {
      id: "virtual-haven",
      name: "Virtual Haven",
      cover: "images/virtual haven.png",
      summary: "Created educational and promotional content, developed video scripts and supported marketing efforts to attract and convert prospective students.",
      intro: "Virtual Haven is an educational brand offering a Virtual Assistant training programme designed to equip aspiring and practising VAs with practical skills for the digital workplace.",
      objectives: [
        "Build brand awareness for the Virtual Haven training programme.",
        "Educate aspiring Virtual Assistants on the skills and opportunities in the field.",
        "Establish credibility as a trusted training provider for virtual assistants.",
        "Attract prospective students and convert interest into course enquiries."
      ],
      responsibilities: [
        "Worked as a Content Marketer, developing content ideas for the brand's channels.",
        "Wrote video scripts for educational and promotional content.",
        "Planned content across the calendar to support awareness and enrolment goals.",
        "Managed audience enquiries through WhatsApp, guiding prospects towards the programme."
      ],
      strategy: {
        text: "The strategy centred on educational, problem-solving and promotional content: answering the questions the audience was already asking, challenging misconceptions about Virtual Assistant work, and communicating the practical value of the training programme in a way that drives enrolment.",
        pillars: [
          "Educational content on Virtual Assistant skills and tools.",
          "Problem-solving content that addresses audience questions.",
          "Myth-busting and misconception challenges.",
          "Promotional content driving course awareness and enquiries."
        ]
      },
      execution: [
        "Developed content calendars balancing educational, problem-solving and promotional content.",
        "Created short-form video content for social media platforms.",
        "Wrote promotional scripts communicating the value of the training programme.",
        "Implemented content initiatives to drive engagement and course enquiries.",
        "Followed up on audience enquiries through WhatsApp to support conversion."
      ],
      deliverables: [
        { type: "Video", title: "What Virtual Assistant training really involves", image: "", link: "videos/virtualhaven-2.mov" },
        { type: "Video", title: "Your path to becoming a Virtual Assistant", image: "", link: "videos/virtualhaven-1.mov" },
        { type: "Carousel", title: "Stop trying to build 5 income skills", image: "", link: "https://drive.google.com/file/d/1Joj1rnktJgnVtP4DHEG_ZOtAmbMi7npK/view" }
      ]
    }
  ],

  /* ---------------- VIDEO PORTFOLIO ----------------
     category must be one of: Educational, Promotional, Talking-head,
     Product & service, Experimental & personal                       */
  videos: [
    { category: "Educational", title: "How to find the perfect spot to record your videos", description: "[What it teaches and for whom]", contribution: "[e.g. script, filming, edit]", video: "videos/reel-1.mp4", thumbnail: "images/video-1.jpg" },
    { category: "Promotional", title: "Fashion & lifestyle brand promo", description: "[What it promotes and the goal]", contribution: "[Your contribution]", video: "videos/reel-2.mp4", thumbnail: "images/video-2.jpg" },
    { category: "Talking-head", title: "In the studio: talking content strategy", description: "[Topic and hook]", contribution: "[Your contribution]", video: "videos/reel-3.mp4", thumbnail: "images/video-3.jpg" },
    { category: "Experimental & personal", title: "Creator tips: recording with what you have", description: "[The idea you were testing]", contribution: "[Your contribution]", video: "videos/reel-1.mp4", thumbnail: "images/video-4.jpg" },
    { category: "Educational", title: "Animated explainer: how the app works", description: "[Short description]", contribution: "[Your contribution]", video: "videos/reel-5.mp4", thumbnail: "images/video-5.jpg" }
  ],

  /* ---------------- EVENTS (currently hidden from the site; kept here for later) ---------------- */
  events: [
    { category: "Event highlight", title: "[Event name: highlight film]", description: "[Where it was and the story you told]", contribution: "[Your contribution]", video: "https://drive.google.com/file/d/1wivblzhIR4K5YlbCiHgzxozJT9h39EDw/view", thumbnail: "" },
    { category: "Event recap", title: "[Event recap title]", description: "[Short description]", contribution: "[Your contribution]", video: "", thumbnail: "" },
    { category: "Behind the scenes", title: "[Behind-the-scenes title]", description: "[Short description]", contribution: "[Your contribution]", video: "", thumbnail: "" },
    { category: "Event experience", title: "[Event experience title]", description: "[Short description]", contribution: "[Your contribution]", video: "", thumbnail: "" },
    { category: "Short-form", title: "[Short-form clip title]", description: "[Short description]", contribution: "[Your contribution]", video: "", thumbnail: "" }
  ],

  /* ---------------- CREATIVE LIBRARY (currently hidden from the site; kept here for later) ----------------
     images: one or more (several = swipeable carousel)
     text:   paste a script or strategy here. Use \n for a new line.
     link:   a Google Doc / Sheet / Drive / Canva link             */
  library: [
    { collection: "Carousels", title: "Stop trying to build 5 income skills", description: "Career-growth carousel for Virtual Haven. Open the full PDF to see the slides.", images: [], text: "", link: "https://drive.google.com/file/d/1Joj1rnktJgnVtP4DHEG_ZOtAmbMi7npK/view" },
    { collection: "Carousels", title: "[Second carousel]", description: "[Short description]", images: [], text: "", link: "" },
    { collection: "Graphics", title: "[Promotional design title]", description: "[What it was for]", images: [], text: "", link: "" },
    { collection: "Graphics", title: "[Second design]", description: "[Short description]", images: [], text: "", link: "" },
    { collection: "Video scripts", title: "[Script title]", description: "[Format and goal]", images: [], text: "", link: "" },
    { collection: "Content calendars", title: "[Calendar title]", description: "[Period and channels covered]", images: [], text: "", link: "" },
    { collection: "Strategy samples", title: "[Strategy sample title]", description: "[The problem it addresses]", images: [], text: "", link: "" }
  ],

  /* ---------------- PROCESS ---------------- */
  process: [
    { title: "Research & brand understanding", text: "I learn the business: what it offers, what it wants to achieve, how it sounds and what competitors are saying.", output: "Brand and goals brief" },
    { title: "Audience research", text: "I look at who we are speaking to, what they need, what they doubt and where they spend their attention.", output: "Audience insights" },
    { title: "Content strategy & planning", text: "I connect goals to messages, content pillars, formats and channels, then plan them on a calendar.", output: "Strategy and content calendar" },
    { title: "Creation & execution", text: "I script, film, design and write, keeping every piece tied to its purpose.", output: "Videos, carousels, graphics, copy" },
    { title: "Evaluation & optimisation", text: "I review performance against the goal, keep what works, change what doesn’t and feed it into the next plan.", output: "Performance review and next steps" }
  ],

  /* ---------------- CONTACT ---------------- */
  contact: {
    email: "badmuskhodijah345@gmail.com",          // e.g. "hello@yourdomain.com"
    linkedin: "https://www.linkedin.com/in/kadijah-badmus-contentstrategist-data-analyst",       // full link
    instagram: "",    // shows on the site once you add a link
    tiktok: "",
    x: "",
    /* To receive form messages directly, create a free form at
       formspree.io and paste its link here (works once hosted). */
    formEndpoint: ""
  }
};
