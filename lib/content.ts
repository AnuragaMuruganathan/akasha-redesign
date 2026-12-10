export const NAV = [
  { id: "about", label: "About" },
  { id: "courses", label: "Courses" },
  { id: "approach", label: "Approach" },
  { id: "teachers", label: "Teachers" },
  { id: "reviews", label: "Reviews" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

export const EMAIL = "support@akashayogaacademy.com";

export type Course = {
  id: string;
  title: string;
  img: string;
  price: string;
  was?: string;
  text: string;
  pos?: string;
};

export const FEATURED_COURSE = {
  id: "200h",
  title: "200-hour online yoga teacher training",
  img: "/images/course-200h.webp",
  text: "Breath-based Hatha Yoga with 200+ Bali studio videos, live Zoom sessions and full Yoga Alliance certification (RYT-200).",
  plans: [
    { name: "Essential", price: "US$299", was: "US$1,190", note: "6 months access" },
    { name: "Premium", price: "US$1,490", note: "12 months + 1:1 mentoring" },
  ],
};

export const COURSES: Course[] = [
  {
    id: "300h",
    title: "300-hour advanced teacher training",
    img: "/images/course-300h.webp",
    price: "US$1,190",
    was: "US$1,800",
    text: "Hatha, Pranayama, Yin and Spiritual Heart Meditation. Your step to RYT-500.",
  },
  {
    id: "yin",
    title: "80-hour Yin Yoga teacher training",
    img: "/images/course-80h-yin.webp",
    price: "US$399",
    was: "US$600",
    text: "Yin postures, functional anatomy, meridian theory and Self Inquiry.",
  },
  {
    id: "meditation",
    title: "80-hour Meditation teacher training",
    img: "/images/course-80h-meditation.webp",
    price: "US$399",
    was: "US$600",
    text: "Spiritual Heart Meditation, mantra practice and Eastern wisdom traditions.",
  },
  {
    id: "hatha",
    title: "80-hour Hatha & Pranayama teacher training",
    img: "/images/course-80h-hatha.webp",
    price: "US$399",
    was: "US$600",
    text: "Advanced asanas, pranayama, arm balances and bandhas, rooted in the Hatha Yoga Pradipika.",
  },
  {
    id: "feminine",
    title: "Feminine wisdom for holistic wellbeing",
    img: "/images/course-feminine.webp",
    price: "US$229",
    text: "Yoga, Ayurveda and feminine embodiment through every phase of your cycle. 10 YACEP hours.",
  },
  {
    id: "kundalini",
    title: "Kundalini awakening retreat, India",
    img: "/images/course-kundalini.webp",
    price: "US$1,999",
    text: "Eleven days in Rishikesh on the banks of the Ganga, 21 February to 3 March 2027.",
    pos: "50% 40%",
  },
];

export const STEPS = [
  {
    title: "Get in touch and enroll",
    text: "Watch the free previews, sign up and secure your place.",
    icon: "mail",
  },
  {
    title: "Become part of the family",
    text: "Dive deep into the heart of authentic, breath-based yoga.",
    icon: "heart",
  },
  {
    title: "Live with passion and purpose",
    text: "Feel how genuine yoga benefits every area of your life.",
    icon: "sun",
  },
] as const;

export const TEACHERS = [
  {
    name: "Burkhard",
    role: "Co-founder, E-RYT 500",
    img: "/images/teacher-burkhard.webp",
    bio: "Master's in Psychology, more than 5,000 hours of yogic practice and decades of silent retreats.",
    quote: "The depth of his practice is brilliant. He really holds the space well, and opens from the heart consistently.",
    by: "Zoran, Canada",
  },
  {
    name: "Kirsten",
    role: "Co-founder, E-RYT 500",
    img: "/images/teacher-kirsten.webp",
    bio: "Classical breath-based Hatha, long-held Yin and meditation, teaching since 2008.",
    quote: "Kirsten is super clear and precise. She is motherly, but not patronizing, kind and compassionate.",
    by: "Anastasia, Germany",
  },
  {
    name: "Devdas",
    role: "Senior teacher, E-RYT 500",
    img: "/images/teacher-devdas.webp",
    bio: "Twelve years teaching meditation, kirtan and pranayama across India.",
    quote: "The way Devdas holds space is amazing. I feel blessed to have had the opportunity to learn from him.",
    by: "Rebecca, United States",
  },
];

export const QUOTES = [
  {
    text: "Their love and passion for a yogic life was out of this world. My blueprint is changed because of it!",
    by: "Suzi Bloor, Denmark",
    img: "quote-suzi",
    pos: "50% 45%",
  },
  {
    text: "You will learn so much more than just yoga. I wish every person could experience this deep dive of self-discovery.",
    by: "Chandise Dasher, United States",
    img: "quote-chandise",
    pos: "50% 40%",
  },
  {
    text: "Literally the best month of my life! The journey of self-discovery was unbelievable!",
    by: "Charlotte Heminsley, United States",
    img: "quote-charlotte",
    pos: "50% 35%",
  },
  {
    text: "With how much love and authenticity you get prepared to be a yoga teacher. Just awesome.",
    by: "Pierre Mayer, Germany",
    img: "quote-pierre",
    pos: "50% 40%",
  },
  {
    text: "This place showed me how to slow down, how to open up, and how to love myself.",
    by: "Anna Kotaba, Poland",
    img: "quote-anna",
    pos: "50% 35%",
  },
  {
    text: "A beautiful structure that helps you feel confident to start teaching right away.",
    by: "Tamara Cuypers, Belgium",
    img: "quote-tamara",
    pos: "50% 40%",
  },
];

export const RATINGS = [
  { logo: "review-ya", alt: "Yoga Alliance", stars: "stars-4-8", text: "4.93 from 359 reviews", w: 420 },
  { logo: "review-facebook", alt: "Facebook", stars: "stars-4-8", text: "4.8 from 242 reviews", w: 464 },
  { logo: "review-google", alt: "Google", stars: "stars-4-8", text: "4.9 from 163 reviews", w: 464 },
  { logo: "review-bookretreats", alt: "BookRetreats", stars: "stars-5", text: "Top rated school", w: 464 },
];

export const FEATURED = [
  { n: "01", href: "https://beyogi.com/yoga-insurance-plus/member-benefits/", alt: "beYogi", w: 324, h: 114 },
  { n: "02", href: "https://www.mindisthemaster.com/online-yoga-teacher-training/", alt: "Mind is the Master", w: 212, h: 232 },
  { n: "03", href: "https://www.bookyogaretreats.com/akasha-yoga-academy", alt: "BookYogaRetreats", w: 488, h: 114 },
  { n: "04", href: "https://drishtibeats.com/best-online-yoga-teacher-training-certifications/", alt: "Drishti Beats", w: 672, h: 148 },
  { n: "05", href: "https://www.yogitimes.com/article/best-online-yoga-teacher-training", alt: "Yogi Times", w: 248, h: 160 },
  { n: "06", href: "https://www.bookyogateachertraining.com/akasha-yoga-academy/self-paced-200-hour-online-breath-based-hatha-yoga-teacher-training", alt: "BookYogaTeacherTraining", w: 612, h: 148 },
  { n: "07", href: "https://bookretreats.com/organizers/o/akasha-yoga-academy", alt: "BookRetreats", w: 604, h: 114 },
  { n: "08", href: "https://www.yogajournal.com/teach/yoga-teacher-training-teach/", alt: "Yoga Journal", w: 306, h: 134 },
  { n: "09", href: "https://www.taylorstracks.com/best-online-yoga-teacher-training-courses/", alt: "Taylor's Tracks", w: 550, h: 170 },
  { n: "10", href: "https://community.thriveglobal.com/find-your-purpose-live-your-passion/", alt: "Thrive Global", w: 602, h: 134 },
  { n: "11", href: "https://theyogatique.com/akasha-yoga-academy-review/", alt: "The Yogatique", w: 688, h: 190 },
  { n: "12", href: "https://meditationmusiclibrary.com/", alt: "Music of Wisdom", w: 672, h: 148 },
];

export const FAQS = [
  {
    q: "Is the course live or pre-recorded?",
    a: "The main course is pre-recorded, so you study at your own pace from anywhere. Alongside it you can join live Zoom sessions with our certified teachers for questions and guidance.",
  },
  {
    q: "How do the live Zoom sessions work?",
    a: "We offer 17 live sessions a week. Essential includes up to 3 per week, Premium is unlimited. The 200-hour certification needs at least 30 live sessions.",
  },
  {
    q: "Is the online certificate recognised internationally?",
    a: "Yes. You can register as an RYT-200 with Yoga Alliance. Akasha has been a Registered Yoga School (ID 87485) since 2012.",
  },
  {
    q: "Do I need prior yoga experience?",
    a: "No formal experience is required. A regular personal practice helps, and we welcome everyone from beginners to seasoned practitioners.",
  },
  {
    q: "How long do I have access?",
    a: "Essential includes 6 months of access. Premium includes 12 months, plus mentoring and personal feedback. Access starts the moment you enroll.",
  },
  {
    q: "Can I study on my phone or tablet?",
    a: "Yes. Video lessons, manuals and live Zoom sessions work on phone, tablet, laptop or desktop with a stable internet connection.",
  },
];

export const SOCIALS = [
  { label: "Facebook", href: "https://www.facebook.com/akashayogaacademy", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/akashayogaacademy", icon: "instagram" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UC_it-VI0YKydHLZf7L5cnAA", icon: "youtube" },
  { label: "Spotify podcast", href: "https://open.spotify.com/show/0n8kR3sKsB6dsWrNRQWRwJ", icon: "spotify" },
] as const;
