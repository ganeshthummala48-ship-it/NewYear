// Personalized content for Shouri & Ganesh — Blessed by Lord Krishna
// You can edit any quote, memory, photo path, or letter paragraph right here.
// Tip: Drop real photos into /public/photos/ and set `photo: '/photos/first-meet.jpg'`,
// OR use the built-in "Add / Replace Photo" button directly on each timeline card!

import firstConversationImg from '../assets/first-conversation.jpg';
import memoryFirstMeetImg from '../assets/memory-00-first-meet.jpg';
import memoryTogetherImg from '../assets/memory-01-together.jpg';
import memoryFriendsNightImg from '../assets/memory-02-friends-night.jpg';
import memoryBirthdayHeartImg from '../assets/memory-03-birthday-heart.jpg';
import memoryCafeCloseImg from '../assets/memory-04-cafe-close.jpg';
import memoryKrishnaTilakImg from '../assets/memory-05-krishna-tilak.jpg';

export const COUPLE = {
  herName: 'Shouri',
  hisName: 'Ganesh',
  year: 2027,
  targetDateISO: '2027-01-01T00:00:00+05:30',
  blessing: 'In the Divine Presence of Lord Krishna',
  mantra: 'Radhe Radhe · Hare Krishna',
};

export const SPECIAL_MESSAGES = [
  {
    id: 'chapter',
    tag: 'Forever With You',
    text: 'You are not just a chapter in my story. You are the person I want beside me in every chapter yet to come.',
    sub: 'Every page turns softer with your name upon it, Shouri.',
  },
  {
    id: 'billions',
    tag: 'My Favourite Place',
    text: 'Among billions of people, my heart finds its favourite place in you.',
    sub: 'Quietly, effortlessly, completely — it always returns to you.',
  },
  {
    id: 'newyear',
    tag: 'Welcoming 2027',
    text: 'Every new year is special, but the thought of sharing more years with you makes it extraordinary.',
    sub: 'Counting down the moments until our next sunrise together.',
  },
  {
    id: 'home',
    tag: 'What Home Means',
    text: "Home isn't always a place. Sometimes, it's a person.",
    sub: 'And in your smile, Shouri, I found where my heart belongs.',
  },
  {
    id: 'krishna',
    tag: 'Under His Grace',
    text: 'Every step we take feels calmer, purer, and deeply blessed — as if Lord Krishna Himself gently watches over our journey.',
    sub: 'May His flute always carry peace, laughter, and devotion between us.',
  },
  {
    id: 'prayer',
    tag: 'My 2027 Prayer',
    text: 'With His grace lighting our path, my only wish for 2027 is to keep walking beside you with patience, warmth, and endless love.',
    sub: 'Always yours, Ganesh.',
  },
];

export const GARDEN_ROSES = [
  {
    id: 'rose-1',
    title: 'Your Gentle Heart',
    message:
      'In a noisy world, your heart carries the stillness of a dawn prayer. Loving you feels like stepping into peace.',
    blessing: 'First Bloom · Grace',
    color: 'blush',
    position: { x: 14, y: 24 },
  },
  {
    id: 'rose-2',
    title: 'The Light You Bring',
    message:
      'Even on days that feel heavy, one message from you shifts the entire sky from grey to soft golden lavender.',
    blessing: 'Second Bloom · Radiance',
    color: 'rose',
    position: { x: 38, y: 16 },
  },
  {
    id: 'rose-3',
    title: 'In Krishna’s Presence',
    message:
      'I truly believe Lord Krishna weaves the purest souls together at the right moment — and meeting you feels like His sweetest blessing.',
    blessing: 'Third Bloom · Divinity',
    color: 'gold',
    position: { x: 64, y: 18 },
  },
  {
    id: 'rose-4',
    title: 'Your Unfiltered Laughter',
    message:
      'If I could bottle a single sound to keep beside me forever, it would be the effortless joy in your laugh when you are truly happy.',
    blessing: 'Fourth Bloom · Joy',
    color: 'lavender',
    position: { x: 86, y: 28 },
  },
  {
    id: 'rose-5',
    title: 'The Smallest Details',
    message:
      'I notice how thoughtfully you care for everyone around you, the way you remember little things, and the quiet strength behind your smile.',
    blessing: 'Fifth Bloom · Tenderness',
    color: 'rose',
    position: { x: 24, y: 58 },
  },
  {
    id: 'rose-6',
    title: 'Safe With You',
    message:
      'With you, Shouri, I never have to pretend. I can be honest, hopeful, silly, and deeply myself — and you still hold me with kindness.',
    blessing: 'Sixth Bloom · Trust',
    color: 'blush',
    position: { x: 50, y: 48 },
  },
  {
    id: 'rose-7',
    title: 'My Proud Cheerleader',
    message:
      'Every dream you carry matters to me. I will always be right beside you cheering the loudest as you bloom into everything you wish to become.',
    blessing: 'Seventh Bloom · Devotion',
    color: 'gold',
    position: { x: 76, y: 60 },
  },
  {
    id: 'rose-8',
    title: 'My Future, My Choice',
    message:
      'You are not just someone I admire today — you are the partner I pray to stand beside through every season, every festival, and every quiet morning ahead.',
    blessing: 'Eighth Bloom · Forever',
    color: 'lavender',
    position: { x: 50, y: 78 },
  },
];

export const DEFAULT_TIMELINE_MEMORIES = [
  {
    id: 'first-conversation',
    chapter: 'Chapter I',
    date: 'Study Hall Magic 👍',
    title: 'Our First Conversation',
    description:
      'I was sitting in the study hall asking my friends to switch on the table fan — when out of nowhere, a complete stranger named Shouri stood up, walked over, turned it on herself, and smiled back with a thumbs-up asking, "Now is everything fine?" I was genuinely shocked… and in that single sweet moment, our whole story began.',
    caption: '"Now is everything fine?" 👍',
    photo: firstConversationImg,
    photoFit: 'cover',
    photoPosition: 26,
    aspectRatio: '16 / 9',
    icon: 'message',
    accent: 'lavender',
  },
  {
    id: 'first-meet',
    chapter: 'Chapter II',
    date: 'Sunday, 3 May 🫂',
    title: 'Our First Meet',
    description:
      'Holding hands for the first time, sitting side by side without wanting the moment to end — "The urge to having a bestie like you is a blessing for me raa." That single day turned into a memory I still carry close to my heart.',
    caption: 'A blessing I hold close 💖',
    photo: memoryFirstMeetImg,
    photoFit: 'contain',
    photoPosition: 50,
    aspectRatio: '4 / 4.6',
    maxHeight: 500,
    icon: 'heart',
    accent: 'blush',
  },
  {
    id: 'friendu-beginning',
    chapter: 'Chapter III',
    date: 'Always Together ❤️',
    title: 'When Strangers Became Us',
    description:
      'Slowly, effortlessly, the girl who once felt like a stranger became my closest person — the one I look at and feel calm, proud, and endlessly grateful for. Holding you close in moments like this feels like my whole world came home.',
    caption: 'Looking at you, feeling at home',
    photo: memoryTogetherImg,
    photoFit: 'contain',
    photoPosition: 22,
    aspectRatio: '4 / 4.8',
    maxHeight: 530,
    icon: 'sparkles',
    accent: 'gold',
  },
  {
    id: 'made-me-smile',
    chapter: 'Chapter IV',
    date: 'Pure Laughter & Chaos',
    title: 'The Moments That Made Me Smile',
    description:
      'Late-night streets, silly moments with friends, everyone bending over laughing until our cheeks hurt — somehow every ordinary night turns unforgettable whenever you are right there smiling in the middle of it.',
    caption: 'Joy you can feel in every frame',
    photo: memoryFriendsNightImg,
    photoFit: 'cover',
    photoPosition: 50,
    aspectRatio: '16 / 9',
    icon: 'smile',
    accent: 'rose',
  },
  {
    id: 'favourite-memories',
    chapter: 'Chapter V',
    date: 'A Special Celebration ❤️',
    title: 'Our Favourite Memories',
    description:
      'Red roses, a shiny heart balloon, a little crown on your head, and the brightest smile in the room. Standing beside you that evening, I remember thinking how lucky I am just to watch you shine.',
    caption: 'Forever celebrating you',
    photo: memoryBirthdayHeartImg,
    photoFit: 'contain',
    photoPosition: 45,
    aspectRatio: '4 / 4.7',
    maxHeight: 520,
    icon: 'camera',
    accent: 'blush',
  },
  {
    id: 'so-special',
    chapter: 'Chapter VI',
    date: 'Quiet Closeness',
    title: 'Why You Became So Special',
    description:
      'The gentle way you leaned onto my shoulder, that shy little smile you tried to hide — in moments this soft and simple, my heart knew you were not just someone I loved talking to, you were my home.',
    caption: 'My favourite place to be',
    photo: memoryCafeCloseImg,
    photoFit: 'cover',
    photoPosition: 35,
    aspectRatio: '1344 / 1020',
    icon: 'heart',
    accent: 'gold',
  },
  {
    id: 'krishna-grace',
    chapter: 'Chapter VII',
    date: 'Into 2027 & Forever',
    title: 'Our Journey in Krishna’s Grace',
    description:
      'Wearing Lord Krishna’s sacred tilak side by side, smiling with hearts full of gratitude — this is my favourite picture of us. With His flute blessing our path, may Shouri and Ganesh walk together in devotion, peace, and endless love.',
    caption: 'Radhe Radhe · Blessed Together',
    photo: memoryKrishnaTilakImg,
    photoFit: 'cover',
    photoPosition: 28,
    aspectRatio: '16 / 9',
    icon: 'feather',
    accent: 'teal',
  },
];

export const REASONS_CARDS = [
  {
    id: 'smile',
    title: 'Your Beautiful Smile',
    frontTag: 'Reason 01',
    icon: 'sun',
    accent: 'gold',
    message:
      'Your smile has the quiet magic of sunrise after a long night. It softens every worry and reminds me that the world is still wonderfully kind.',
  },
  {
    id: 'kindness',
    title: 'Your Kindness',
    frontTag: 'Reason 02',
    icon: 'heart-handshake',
    accent: 'blush',
    message:
      'You treat people with genuine warmth and compassion, even when no one is watching. That goodness inside your soul makes you truly radiant.',
  },
  {
    id: 'personality',
    title: 'Your Adorable Personality',
    frontTag: 'Reason 03',
    icon: 'sparkles',
    accent: 'lavender',
    message:
      'The charming blend of sweetness, humour, sensitivity, and playful spark that is unmistakably you — I could spend lifetimes discovering every side of you.',
  },
  {
    id: 'happiness',
    title: 'The Happiness You Bring',
    frontTag: 'Reason 04',
    icon: 'music',
    accent: 'rose',
    message:
      'Like the joyful note of a bansuri drifting across Vrindavan, your presence brings lightness, laughter, and effortless warmth into my days.',
  },
  {
    id: 'ordinary',
    title: 'Ordinary Moments Made Special',
    frontTag: 'Reason 05',
    icon: 'coffee',
    accent: 'gold',
    message:
      'Even the simplest conversations, quiet pauses, or small errands turn into favourite memories the moment I share them with you.',
  },
  {
    id: 'inside-out',
    title: 'Beautiful Inside and Out',
    frontTag: 'Reason 06',
    icon: 'flower',
    accent: 'blush',
    message:
      'Your beauty shines far beyond first glances — it lives in your grace, your honesty, your calm strength, and the love you radiate.',
  },
  {
    id: 'grace',
    title: 'Your Peace & Grace',
    frontTag: 'Reason 07',
    icon: 'moon',
    accent: 'lavender',
    message:
      'You bring stillness to my restless thoughts. Just knowing you are in my corner makes life feel steadier, softer, and deeply meaningful.',
  },
  {
    id: 'krishna-blessed',
    title: 'Blessed Under His Grace',
    frontTag: 'Reason 08',
    icon: 'feather',
    accent: 'teal',
    message:
      'Walking this journey with you in Lord Krishna’s presence makes our bond feel sacred, pure, and guided by love far greater than time.',
  },
];

export const FUTURE_DREAMS = [
  {
    id: 'victories',
    label: 'Celebrating Every Victory',
    detail: 'Cheering proudly at every milestone you reach in 2027 and beyond.',
  },
  {
    id: 'support',
    label: 'Steady Through Hard Days',
    detail: 'Holding space, patience, and calm reassurance whenever life feels heavy.',
  },
  {
    id: 'laughter',
    label: 'Silly, Unfiltered Laughter',
    detail: 'Late-night jokes, random adventures, and joy in the tiniest things.',
  },
  {
    id: 'prayers',
    label: 'Guided by Krishna’s Grace',
    detail: 'Building a home filled with gratitude, kindness, devotion, and warmth.',
  },
];

export const LETTER_CONTENT = {
  salutation: 'My Dearest Shouri,',
  opening:
    'As 2026 gently turns its final page and we step together into 2027, I wanted to pause the rush of the world for a moment and remind you just how deeply precious you are to me.',
  paragraphs: [
    'Every time I think of our journey, my heart quietly fills with gratitude — first to Lord Krishna, for bringing such a pure, radiant soul into my life, and to you, for choosing to share your warmth, laughter, and trust with me.',
    'You have brought a softness and clarity into my days that words can barely hold. You are my happiness on bright mornings, my calm during stormy evenings, and the partner I genuinely dream of walking beside through every chapter ahead.',
    'Thank you for being you. Thank you for making my world more beautiful.',
    'Whatever this new year brings, I hope it brings you endless happiness, success, peace, good health and countless reasons to smile.',
    'And if life allows me one beautiful wish, it would be to keep making memories with you.',
  ],
  closingHighlight: 'Happy New Year, My Love! ❤️',
  signOff: 'Forever cheering for you,',
  signature: 'Ganesh',
  postscript:
    'May Lord Krishna always cradle you in His grace, protect your smile, and keep illuminating our journey together. Radhe Radhe. 🦚',
};

export const SECTION_NAV = [
  { id: 'opening', label: 'Beginning' },
  { id: 'message', label: 'Message' },
  { id: 'garden', label: 'Rose Garden' },
  { id: 'journey', label: 'Our Journey' },
  { id: 'countdown', label: '2027 Countdown' },
  { id: 'reasons', label: 'Why You' },
  { id: 'future', label: 'Our Future' },
  { id: 'letter', label: 'My Letter' },
];
