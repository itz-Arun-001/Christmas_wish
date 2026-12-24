/**
 * Host Configuration for Your Hosted Christmas Wish Site
 * ------------------------------------------------------
 * Edit these values before hosting (or use the Sender Portal on your site).
 */
window.CHRISTMAS_WISH_CONFIG = {
  // 1. Your default name as the sender (e.g. "Arun")
  defaultSender: 'Arun',

  // 2. PIN to protect the Sender-Only Portal (Inbox, Visitor Counts, Friends & Wishes).
  //    Change this to your own secret PIN in Render Environment Variables (STUDIO_PIN).
  studioPin: '2512',

  // 3. If true, people NOT in your `friends` list can still enter their name
  //    and view ONE randomly picked wish from `defaultWishes` each time they enter.
  //    Set to false to block unlisted visitors completely.
  allowUnlistedDefaults: true,

  // 4. Optional Firebase Realtime Database URL (not needed if hosting on Render + Neon).
  firebaseDbUrl: '',

  // 5. Default wishes pool: each time someone enters, a random wish is chosen from here!
  defaultWishes: [
    'May this winter season wrap your world in quiet wonder, golden light, and moments that stay warm in memory forever. May every door ahead open to joy, every evening feel like home, and every wish you whisper to the stars find its way back to you.',
    'Wishing you cozy December nights, laughter around warm lights, and a bright New Year overflowing with peace, health, and happiness.',
    'May the gentle glow of Christmas fill your heart with calm, your home with warmth, and your days ahead with unexpected reasons to smile.',
    'Under this starlit winter sky, may every worry melt like snow and every hope you carry quietly bloom into something wonderful.',
    'Sending you warm hearths, kind company, peaceful mornings, and a Christmas season that feels like a favorite memory in the making.',
    'May the magic of Christmas linger long after December fades—bringing clarity to your dreams, strength to your steps, and joy to your heart.',
    'Here is to twinkling lights, shared stories, warm cups on cold evenings, and a coming year kinder and brighter than the last.',
    'May love find you in little moments, peace stay beside you through busy days, and happiness greet you at every sunrise this holiday season.',
    'Wishing you a Christmas painted in gold and evergreen—filled with gratitude for the past, joy in the present, and excitement for what comes next.',
    'May this festive night bring gentle rest to your mind, sparkle to your spirit, and endless warmth to you and everyone you hold dear.',
  ],

  // 6. Specific friends you add: each person can have MULTIPLE personal wishes!
  //    If `includeDefaults` is true, they see all their personal wishes plus one random default wish.
  friends: [],
};
