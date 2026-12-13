/**
 * Host Configuration for Your Hosted Christmas Wish Site
 * ------------------------------------------------------
 * Edit this file before hosting (or use "Download config.js" inside Sender Studio).
 */
window.CHRISTMAS_WISH_CONFIG = {
  // 1. Your default name as the sender (e.g. "Arun")
  defaultSender: '',

  // 2. PIN to protect the Sender-Only Dashboard (Inbox, Visitor Counts, Friends & Wishes).
  //    Change this to your own secret PIN before hosting!
  studioPin: '2512',

  // 3. If true, people NOT in your `friends` list can still enter their name
  //    and view ONLY `defaultWishes` (never any friend's private wishes).
  //    Set to false to block unlisted visitors completely.
  allowUnlistedDefaults: true,

  // 4. Optional Firebase Realtime Database URL so you can see visits & replies
  //    from ALL friends' phones when hosted (free tier).
  //    Example: 'https://your-project-default-rtdb.firebaseio.com'
  //    Leave '' for local browser tracking/testing.
  firebaseDbUrl: '',

  // 5. Default wishes shown to unlisted visitors AND optionally included for friends.
  defaultWishes: [
    'May this winter season wrap your world in quiet wonder, golden light, and moments that stay warm in memory forever. May every door ahead open to joy, every evening feel like home, and every wish you whisper to the stars find its way back to you.',
    'Wishing you cozy December nights, laughter around warm lights, and a bright New Year overflowing with peace and happiness.',
  ],

  // 6. Specific friends you add: each person can have MULTIPLE personal wishes!
  //    If `includeDefaults` is true, they can view BOTH their personal wishes and `defaultWishes`.
  //
  // Example:
  // friends: [
  //   {
  //     sender: 'Arun',
  //     receiver: 'Priya',
  //     passcode: '',
  //     hint: 'From your best friend',
  //     includeDefaults: true,
  //     wishes: [
  //       'Merry Christmas Priya! Thank you for making every moment brighter this year.',
  //       'May every dream you carry bloom into reality in the coming year!'
  //     ]
  //   }
  // ],
  friends: [],
};
