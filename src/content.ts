/**
 * Edit this file to personalize the surprise.
 * Replace photos in public/photos/her/ and public/photos/us/
 * (keep the same filenames: 1.jpg, 2.jpg, etc.)
 */

export const content = {
  partnerName: 'Swati Nahar',
  partnerFirstName: 'Swati',
  pin: '2206',
  pinHint: 'Enter a date that means everything to us 🌸',

  letter: {
    date: 'June 2026',
    salutation: 'My dearest Swati,',
    paragraphs: [
      'Happiest Birthday Swati! I love you a lot.',
      'I hope you have a great day and a great year ahead.',
      'Having you in my life it the bestest of the bestest thing that has ever happened to me.',
      'You are so great ki I can not resist to not talking to you.',
      'I know I am not the best boyfriend but I am trying to be best for you.',
      'You are so great, you can do anything you want to. Keep in mind this guys is always there for you in every fucking situation.',
      'You do not have any idea how much I am missing you right now.',
      'I am so lucky to have you in my life.',
      'Ik these words are not enough to express my feelings for you but I am trying my best to express my feelings for you.',
      'Happy Birthday Swati!',
    ],
    signature: 'You know who is this 🧿❤️',
  },

  spotifyTrackId: '0tgVpDi06FyKpA1z0VMD4v',
  spotifyTrackName: 'Perfect',
  spotifyArtist: 'Ed Sheeran',

  /** Photos of her alone — section "Just for you" */
  herPhotos: [
    { src: '/photos/her/1.jpeg', caption: 'Radiant, always ✨' },
    { src: '/photos/her/2.jpeg', caption: 'The smile I adore 🌸' },
  ],

  /** Photos together — section "Our beautiful story" */
  ourPhotos: [
    { src: '/photos/us/1.jpeg', caption: 'soft, calm, you 🌸' },
    { src: '/photos/us/2.jpeg', caption: "life's better with you ❤️" },
    { src: '/photos/us/3.jpeg', caption: 'Every time you smile, the world brightens 🌈' },
    { src: '/photos/us/4.JPG', caption: 'us, always us 🧿💫' },
  ],

  gift: {
    title: 'One more thing…',
    subtitle: 'A little surprise, just for you',
    message:
      'This is a placeholder for your real gift — a dinner date, a handwritten note, or anything your heart picks. Replace this text when you are ready.',
    cta: 'Claim your surprise 🎁',
  },

  /**
   * Secret wishes — emailed ONLY to you when she submits.
   * Setup (2 min, free): https://web3forms.com
   * 1. Enter your email → copy Access Key
   * 2. Paste it below before you share the site with her
   */
  wishes: {
    web3formsAccessKey: '81b88b55-f7ec-4c64-87fa-cf89936fb3e7',
    emailSubject: "Swati's 4 birthday wishes ✨",
  },
} as const

export type Content = typeof content
