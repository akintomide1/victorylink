export const company = {
  name: "VICTORYLINK HOMECARE SERVICES LLC",
  shortName: "VictoryLink",
  tagline: "Compassionate care. Meaningful connections. Greater independence.",
  phone: "(000) 000-0000",
  email: "info@victorylinkhomecare.com",
  address: "Your business address, City, State",
  hours: "Monday – Friday, 8:00 AM – 5:00 PM",
  social: { facebook: "#", instagram: "#", linkedin: "#" },
};

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "#" }, // /about
  { label: "Services", to: "#" }, // /services
  { label: "Careers", to: "#" }, // /careers
  { label: "News", to: "#" }, // /news
  { label: "Contact Us", to: "#" }, // /contact
];

export const mission = `At VICTORYLINK HOMECARE SERVICES LLC, our mission is to provide compassionate, person-centered, and high-quality homecare services that empower individuals to live with dignity, independence, confidence, and purpose. We are committed to supporting individuals with disabilities, developmental needs, and other daily living challenges through personalized care, respect, and meaningful support.

We strive to create a safe, supportive, and inclusive environment where every individual is valued, every family feels heard, and every person's unique needs and abilities are recognized. Through dedicated caregivers, reliable services, and strong partnerships with families and communities, we aim to make a lasting positive difference in the lives of those we serve.

At VictoryLink, we don't just provide care; we build relationships, create opportunities, promote independence, and make a difference—one life at a time.`;

export const vision = `At VICTORYLINK HOMECARE SERVICES LLC, our vision is to become a trusted leader in home and community-based care, recognized for excellence, compassion, integrity, and commitment to improving lives. We envision a world where every individual, regardless of their abilities or challenges, has equal opportunities to live a meaningful, fulfilling, and independent life.

We aspire to build a future where individuals with disabilities and special needs are empowered to reach their full potential, families have peace of mind knowing their loved ones receive quality care, and communities embrace inclusion, dignity, and respect for all.

Through continuous growth, dedicated professionals, innovative care solutions, and strong community partnerships, we strive to set a standard of excellence in personalized care.

Our vision is to transform lives, strengthen families, empower individuals, and build a community where everyone has the opportunity to thrive.`;

export const differentiators = [
  {
    title: "Person-centered support",
    text: "Care shaped around each person's needs, abilities, preferences and goals.",
  },
  {
    title: "Reliable staffing",
    text: "Dedicated professionals committed to consistency, respect and dependable support.",
  },
  {
    title: "Family partnership",
    text: "Open, family-centered communication that keeps the people who matter involved.",
  },
  {
    title: "Dignity and inclusion",
    text: "A belief that every individual deserves respect, opportunity and belonging.",
  },
];

export const programs = [
  {
    id: "cih",
    name: "Community Integration and Habilitation (CIH)",
    intro:
      "Individualized support that helps people build skills, participate in their communities and work toward greater independence.",
    services: [
      {
        title: "Family Caregiving and Training",
        slug: "family-caregiving-and-training",
        description:
          "Guidance and support that helps family caregivers develop confidence and practical skills.",
        icon: "Users",
      },
      {
        title: "Residential Habilitation",
        slug: "residential-habilitation",
        description:
          "Personalized habilitation support in residential settings, across applicable levels.",
        icon: "House",
      },
      {
        title: "Respite Care Services",
        slug: "respite-care",
        description:
          "Short-term support that gives family caregivers time to rest while their loved one continues to receive attentive care.",
        icon: "HeartHandshake",
      },
      {
        title: "Remote Supports",
        slug: "remote-supports-cih",
        description:
          "Technology-enabled support designed around an individual's assessed needs and support plan.",
        icon: "Monitor",
      },
      {
        title: "Workplace Assistance",
        slug: "workplace-assistance",
        description:
          "Support that helps individuals participate in workplace activities and build greater independence.",
        icon: "BriefcaseBusiness",
      },
    ],
  },
  {
    id: "fsw",
    name: "Family Supports Waiver (FSW)",
    intro:
      "Flexible services that support individuals and families while encouraging participation, confidence and everyday independence.",
    services: [
      {
        title: "Family and Caregiver Training",
        slug: "family-and-caregiver-training",
        description:
          "Practical information and training to strengthen family and caregiver support.",
        icon: "GraduationCap",
      },
      {
        title: "Participant Assistance Care (PAC)",
        slug: "participant-assistance-care",
        description:
          "Personalized assistance with everyday activities, based on individual needs and plans.",
        icon: "HandHeart",
      },
      {
        title: "Remote Supports (FSW)",
        slug: "remote-supports-fsw",
        description:
          "Remote support options aligned with the Family Supports Waiver.",
        icon: "Monitor",
      },
      {
        title: "Respite Care Services",
        slug: "respite-care-fsw",
        description:
          "Planned relief for family caregivers, with continued support for the participant.",
        icon: "HeartHandshake",
      },
      {
        title: "Workplace Assistance",
        slug: "workplace-assistance-fsw",
        description:
          "Individualized support for workplace participation and skill development.",
        icon: "BriefcaseBusiness",
      },
    ],
  },
];

export const allServices = programs.flatMap((program) =>
  program.services.map((service) => ({
    ...service,
    program: program.name,
    programId: program.id,
  })),
);

export const articles = [
  {
    slug: "building-independence-through-everyday-support",
    title: "Building Independence Through Everyday Support",
    date: "March 12, 2026",
    category: "Community & Care",
    image:
      "https://images.unsplash.com/photo-1576765608866-5b51046452a1?auto=format&fit=crop&w=1200&q=85",
    excerpt:
      "Small, consistent steps can help people build confidence, develop skills and participate more fully in daily life.",
    paragraphs: [
      "Independence can look different for every person. For some, it may mean learning a new daily-living skill. For others, it may mean taking part in a community activity, building a routine or making more choices throughout the day.",
      "Person-centered support starts by listening. Understanding an individual's strengths, preferences and goals helps families and support professionals work together on practical steps that are meaningful to that person.",
      "Progress is personal. With encouragement, consistency and the right support, everyday experiences can become opportunities to build confidence and connection.",
    ],
  },
  {
    slug: "supporting-family-caregivers",
    title: "Why Family Caregiver Support Matters",
    date: "February 18, 2026",
    category: "Family Resources",
    image:
      "https://images.unsplash.com/photo-1516307365426-bea591f05011?auto=format&fit=crop&w=1200&q=85",
    excerpt:
      "Strong support systems help families feel heard, informed and better equipped for the caregiving journey.",
    paragraphs: [
      "Family caregivers play an important role in the lives of the people they support. Their insight, knowledge and ongoing commitment are valuable parts of a coordinated support approach.",
      "Caregiver training, clear communication and opportunities to take a break can help families sustain their role while making space for their own wellbeing.",
      "A strong care relationship is built through partnership. Families should feel comfortable sharing questions, goals and feedback as support needs change.",
    ],
  },
  {
    slug: "the-value-of-community-inclusion",
    title: "The Value of Community Inclusion",
    date: "January 26, 2026",
    category: "Inclusion",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=85",
    excerpt:
      "Belonging, participation and meaningful relationships are important parts of a fulfilling life.",
    paragraphs: [
      "Community participation creates opportunities to connect with people, explore interests and contribute in ways that matter.",
      "Inclusive communities recognize that people have different strengths and support needs. Removing barriers and creating welcoming experiences benefits everyone.",
      "With individualized planning and encouragement, community activities can become meaningful opportunities for learning, relationships and belonging.",
    ],
  },
];
