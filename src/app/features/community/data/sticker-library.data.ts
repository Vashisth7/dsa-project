export type StickerCategoryId =
  | 'grey-cats'
  | 'orange-cats'
  | 'white-kittens'
  | 'famous-animals'
  | 'coding'
  | 'study'
  | 'reactions'
  | 'daily';

export interface StickerItem {
  id: string;
  imageUrl: string;
  emoji: string;
  label: string;
  caption: string;
  category: StickerCategoryId;
}

export interface StickerCategory {
  id: 'all' | StickerCategoryId;
  label: string;
  icon: string;
}

export interface EmojiGroup {
  id: string;
  label: string;
  icon: string;
  emojis: string[];
}

export interface QuickReplyItem {
  id: string;
  label: string;
  text: string;
  icon: string;
}

export const STICKER_CATEGORIES: readonly StickerCategory[] = [
  { id: 'all', label: 'All (200)', icon: '✨' },
  { id: 'grey-cats', label: 'Grey Cats', icon: '🐱' },
  { id: 'orange-cats', label: 'Orange & Tux', icon: '🐈' },
  { id: 'white-kittens', label: 'Kittens', icon: '🐾' },
  { id: 'famous-animals', label: 'Meme Pets', icon: '🐶' },
  { id: 'coding', label: 'Coding', icon: '💻' },
  { id: 'study', label: 'Study', icon: '📚' },
  { id: 'reactions', label: 'Reactions', icon: '🔥' },
  { id: 'daily', label: 'Daily', icon: '☕' },
];

const img = (group: 'grey' | 'orange' | 'white' | 'animal', n: number): string =>
  `/stickers/${group}_${String(n).padStart(2, '0')}.webp`;

type RawPhotoSticker = readonly [imageUrl: string, caption: string, label: string, emoji: string];

// 8 categories × 25 = EXACTLY 200 photorealistic die-cut meme stickers
// using 64 local bundled WebP portraits (/public/stickers/*.webp)
const RAW_BY_CATEGORY: Record<StickerCategoryId, readonly RawPhotoSticker[]> = {
  'grey-cats': [
    [img('grey', 1), "I'm not lazy, energy-saving mode ♡", 'Energy Saving', '😴'],
    [img('grey', 13), 'Low battery... recharge', 'Low Battery', '🔋'],
    [img('grey', 2), 'WAIT WHAT?!', 'Wait What', '😲'],
    [img('grey', 3), 'Hehe nailed it!', 'Nailed It', '😄'],
    [img('grey', 4), 'Too many bugs 😭', 'Crying Cat', '😭'],
    [img('grey', 5), 'Side-eye activated', 'Side Eye', '😏'],
    [img('grey', 6), 'Hi bestie! 👋', 'Waving Cat', '👋'],
    [img('grey', 7), 'Pretty please?', 'Shy Plead', '🥺'],
    [img('grey', 8), 'Who broke prod?!', 'Grumpy Cat', '😠'],
    [img('grey', 9), 'Big brain mode', 'Nerdy Cat', '🤓'],
    [img('grey', 10), 'So sleepy zzz', 'Big Yawn', '🥱'],
    [img('grey', 11), 'Sending love ♡', 'Heart Cat', '❤️'],
    [img('grey', 12), 'Approved! 👍', 'Thumbs Up', '👍'],
    [img('grey', 14), 'Tell me more!', 'Excited Cat', '✨'],
    [img('grey', 15), 'Wait... huh?', 'Confused Cat', '🤔'],
    [img('grey', 16), 'Do not disturb', 'Sleepy Loaf', '💤'],
    [img('grey', 1), 'Not today bro', 'Not Today', '😑'],
    [img('grey', 5), 'I know what u did', 'Sus Cat', '👀'],
    [img('grey', 9), 'Actually, O(1)', 'Well Actually', '🧠'],
    [img('grey', 12), 'Good job king!', 'Good Job', '👏'],
    [img('grey', 11), 'Thank you so much', 'Thanks Heart', '🙏'],
    [img('grey', 4), 'My code crashed', 'Sad Cat', '💔'],
    [img('grey', 13), '5 more minutes', '5 More Mins', '⏰'],
    [img('grey', 6), 'See ya later!', 'Bye Wave', '👋'],
    [img('grey', 16), 'Peace & naps', 'Peaceful Cat', '😌'],
  ],
  'orange-cats': [
    [img('orange', 1), 'One braincell left', 'Blep Cat', '😛'],
    [img('orange', 2), 'Processing... 0%', 'Blank Stare', '😐'],
    [img('orange', 3), 'AAAAAHHH!!', 'Scream Cat', '😱'],
    [img('orange', 4), 'I knew it 😎', 'Smug Tux', '😏'],
    [img('orange', 5), 'Help me pls 🥺', 'Begging Cat', '🙏'],
    [img('orange', 6), 'Typing furiously', 'Laptop Cat', '💻'],
    [img('orange', 7), 'Chai first, talk later', 'Coffee Cat', '☕'],
    [img('orange', 8), 'Lo-fi & chill', 'Headphones Cat', '🎧'],
    [img('orange', 9), 'Not again...', 'Facepalm Cat', '🤦'],
    [img('orange', 10), 'No excuses! 💪', 'Buff Cat', '💪'],
    [img('orange', 11), 'Too cool for bugs', 'Cool Shades', '😎'],
    [img('orange', 12), 'Eyes closing...', 'Sleepy Tux', '😴'],
    [img('orange', 13), 'Hmm seems sus', 'Suspicious', '🧐'],
    [img('orange', 14), 'LETSSS GOOO!', 'Cheering Tux', '🎉'],
    [img('orange', 15), 'Plot twist!!', 'Shocked Jump', '⚡'],
    [img('orange', 16), 'Burrito mode ON', 'Blanket Cat', '🛋️'],
    [img('orange', 6), 'Pushing to main', 'Push Main', '🚀'],
    [img('orange', 7), 'Running on chai', 'Chai Fuel', '🍵'],
    [img('orange', 8), 'Ignore the noise', 'Vibing Cat', '🎵'],
    [img('orange', 9), 'Forgot semicolon', 'Semicolon', '😭'],
    [img('orange', 11), 'Handled it easy', 'Easy Win', '🔥'],
    [img('orange', 14), 'YES YES YES!', 'Hyped Cat', '🙌'],
    [img('orange', 16), 'Stay cozy friend', 'Cozy Mode', '❤️'],
    [img('orange', 1), 'No thoughts, vibing', 'Goofy Blep', '🤪'],
    [img('orange', 13), 'Reading ur code', 'Code Review', '👀'],
  ],
  'white-kittens': [
    [img('white', 1), 'Innocent me? Always', 'Innocent', '😇'],
    [img('white', 2), 'Tiny rage mode', 'Grumpy Calico', '😤'],
    [img('white', 3), 'Flying kiss! 😘', 'Blow Kiss', '😘'],
    [img('white', 4), 'Too shy to ask', 'Hiding Paws', '🙈'],
    [img('white', 5), 'Proud of myself', 'Proud Kitten', '✨'],
    [img('white', 6), 'Rose for you ♡', 'Rose Kitten', '🌹'],
    [img('white', 7), 'Hahaha stop it!', 'Laughing', '😂'],
    [img('white', 8), 'No talk me angy', 'Sad Fold', '🥺'],
    [img('white', 9), 'Spill the tea ☕', 'Tea Kitten', '🍵'],
    [img('white', 10), 'Studying hard', 'Book Kitten', '📖'],
    [img('white', 11), 'Yay! Clap clap', 'Clapping', '👏'],
    [img('white', 12), 'If I fits, I sits', 'Box Kitten', '📦'],
    [img('white', 13), 'Brain went 404', 'Head Tilt', '😵'],
    [img('white', 14), 'Sweet dreams ♡', 'Nap Kitten', '💤'],
    [img('white', 15), 'Whatcha doin?', 'Nose Boop', '👀'],
    [img('white', 16), 'Party time!! 🎉', 'Party Hat', '🥳'],
    [img('white', 6), 'Bestie appreciation', 'For You', '💐'],
    [img('white', 10), 'Exam prep grind', 'Reader Cat', '📚'],
    [img('white', 11), 'So proud of u!', 'Proud Clap', '🌟'],
    [img('white', 16), 'Congrats legend!', 'Congrats', '🏆'],
    [img('white', 7), 'Best joke ever', 'Happy Laugh', '😄'],
    [img('white', 9), 'Gossip check?', 'Sip Tea', '☕'],
    [img('white', 12), 'Peeking quietly', 'Peek Box', '🫣'],
    [img('white', 3), 'Love ya loads', 'Kissy Cat', '💖'],
    [img('white', 14), 'Rest mode ♡', 'Cozy Nap', '🌙'],
  ],
  'famous-animals': [
    [img('animal', 1), 'Much wow, very cool', 'Smug Doge', '🐕'],
    [img('animal', 2), 'Happy bonk smile', 'Smiling Shiba', '😊'],
    [img('animal', 3), 'Good vibes only!', 'Happy Pup', '🐶'],
    [img('animal', 4), 'Pls don’t leave', 'Sad Puppy', '🥺'],
    [img('animal', 5), 'Unbothered. Chill.', 'Capybara', '🧘'],
    [img('animal', 6), 'Ok I pull up', 'Orange Capy', '🍊'],
    [img('animal', 7), 'Staring in shock', 'Shock Hamster', '🐹'],
    [img('animal', 8), 'Snack break time', 'Snack Hamster', '🥜'],
    [img('animal', 9), 'Mildly furious', 'Angry Bunny', '🐰'],
    [img('animal', 10), 'Hi there friend!', 'Waving Bunny', '👋'],
    [img('animal', 11), 'Cool duck energy', 'Cool Duck', '🦆'],
    [img('animal', 12), 'Wait... explain?', 'Confused Duck', '❓'],
    [img('animal', 13), 'Big win! Yay!', 'Red Panda', '🙌'],
    [img('animal', 14), 'Offline sleeping', 'Sleepy Panda', '😴'],
    [img('animal', 15), 'Goodest boy grin', 'Happy Corgi', '😁'],
    [img('animal', 16), 'Yes sir! Salute', 'Salute Cat', '🫡'],
    [img('animal', 1), 'Trust the process', 'Doge Wise', '✨'],
    [img('animal', 5), 'Stress? Never met', 'Zen Capy', '😌'],
    [img('animal', 6), 'Balanced mindset', 'Citrus Capy', '🎯'],
    [img('animal', 7), 'Wait deadline today?', 'Panic Hamster', '😱'],
    [img('animal', 8), 'Fueling brain cells', 'Munch Time', '🍪'],
    [img('animal', 11), 'Zero worries today', 'Shades Duck', '😎'],
    [img('animal', 13), 'We did it!!', 'Victory Panda', '🎉'],
    [img('animal', 15), 'Sending smiles!', 'Corgi Smile', '❤️'],
    [img('animal', 16), 'Mission accepted', 'Respect Cat', '✅'],
  ],
  coding: [
    [img('orange', 6), 'Works on my laptop', 'Works Local', '💻'],
    [img('grey', 12), 'AC on 1st try!', 'First Try AC', '✅'],
    [img('grey', 4), 'TLE on test 99', 'TLE Pain', '⏱️'],
    [img('orange', 9), 'Off-by-one again', 'Off By One', '🤦'],
    [img('grey', 9), 'O(1) time flex', 'O(1) Flex', '⚡'],
    [img('orange', 13), 'Bug? What bug?', 'No Bug', '🐛'],
    [img('animal', 7), 'Stack overflow!', 'Overflow', '💥'],
    [img('white', 10), 'Reading docs...', 'RTFM Cat', '📘'],
    [img('orange', 3), 'Delete prod? NO!', 'Prod Crash', '🚨'],
    [img('grey', 15), 'Why does this work?', 'Magic Code', '🪄'],
    [img('orange', 11), 'Zero warnings! 😎', 'Clean Build', '🔥'],
    [img('animal', 16), 'Commit & pray', 'Git Push', '🫡'],
    [img('grey', 2), 'NullPointer?!', 'Null Error', '⚠️'],
    [img('white', 13), 'Infinite recursion', 'Recursion', '♻️'],
    [img('orange', 14), 'All tests GREEN', 'Tests Pass', '🟢'],
    [img('animal', 5), 'Hotfix deployed', 'Chill Deploy', '🧘'],
    [img('grey', 5), 'Copy-pasted? Maybe', 'StackCopy', '😏'],
    [img('white', 12), 'Inside sandbox', 'Docker Cat', '📦'],
    [img('orange', 2), 'Waiting for build', 'Compiling', '⏳'],
    [img('grey', 3), 'Clean O(n) pass!', 'Optimal!', '🚀'],
    [img('animal', 1), 'Such DP, much memo', 'DP Doge', '🧩'],
    [img('orange', 10), 'Debugging beast', 'Debug Mode', '🛠️'],
    [img('white', 4), 'Missed edge case', 'Edge Case', '🙈'],
    [img('grey', 14), 'Binary search win', 'Log N Win', '🔍'],
    [img('animal', 13), 'PR approved! 🎉', 'PR Merged', '🏁'],
  ],
  study: [
    [img('white', 10), 'Locked in mode', 'Study Mode', '📚'],
    [img('orange', 7), 'Pomodoro 25 min', 'Pomodoro', '⏰'],
    [img('grey', 13), 'Need revision...', 'Revise Now', '🔁'],
    [img('orange', 8), 'Study playlist ON', 'Focus Audio', '🎧'],
    [img('grey', 9), 'Dry run complete', 'Dry Run', '✏️'],
    [img('animal', 7), 'Exam tomorrow?!', 'Exam Panic', '😱'],
    [img('white', 16), 'Streak alive! 🔥', 'Daily Streak', '🔥'],
    [img('grey', 1), 'One more problem', '1 More Q', '💪'],
    [img('orange', 6), 'Mock test time', 'Mock Test', '📝'],
    [img('white', 11), 'Concept clicked!', 'Aha Moment', '💡'],
    [img('animal', 6), 'Notes organized', 'Clean Notes', '🗂️'],
    [img('grey', 10), 'Late night grind', 'Night Owl', '🌙'],
    [img('orange', 16), 'Winter study cozy', 'Cozy Study', '🧣'],
    [img('white', 14), 'Brain needs rest', 'Take Break', '💤'],
    [img('animal', 10), 'Join my study room', 'Study Buddy', '🤝'],
    [img('orange', 10), 'Consistent wins', 'Keep Going', '📈'],
    [img('grey', 12), 'Cheat sheet ready', 'Cheat Sheet', '✅'],
    [img('white', 1), 'Today’s goal: 3 Qs', 'Daily Goal', '🎯'],
    [img('animal', 12), 'Explain this step?', 'Ask Doubt', '🤔'],
    [img('orange', 1), 'Brain full error', 'Overloaded', '🫠'],
    [img('grey', 11), 'You got this! ♡', 'You Got This', '❤️'],
    [img('white', 5), 'Solved 10 today!', '10 Solved', '🏅'],
    [img('animal', 15), 'Placement ready!', 'Ready!', '🚀'],
    [img('orange', 14), 'Offer letter soon', 'Manifesting', '📜'],
    [img('grey', 16), 'Recharge & repeat', 'Reset Time', '🔋'],
  ],
  reactions: [
    [img('grey', 12), '100% agreed!', 'Agree 100%', '💯'],
    [img('grey', 2), 'No way really?!', 'Shocked', '🤯'],
    [img('orange', 3), 'OH NOOOO!', 'Dramatic', '😱'],
    [img('white', 7), 'LMFAO dying 😂', 'LOL Laugh', '😂'],
    [img('grey', 5), 'Sure buddy sure', 'Doubt It', '🤨'],
    [img('animal', 16), 'Huge respect 🫡', 'Respect', '🫡'],
    [img('grey', 4), 'Why me always', 'Why Me', '😭'],
    [img('orange', 4), 'Smooth operator', 'Smooth', '😎'],
    [img('white', 3), 'Chef’s kiss! 💋', 'Perfect', '👌'],
    [img('orange', 9), 'Classic mistake', 'Facepalm', '🤦'],
    [img('animal', 1), 'Wow very impressive', 'Impressed', '🌟'],
    [img('grey', 15), 'Wait say that again', 'Say Again', '❓'],
    [img('white', 11), 'Round of applause', 'Clap Clap', '👏'],
    [img('orange', 15), 'Caught off guard', 'Whoa!', '😲'],
    [img('grey', 8), 'Nope. Denied.', 'Big Nope', '🚫'],
    [img('animal', 11), 'Totally unbothered', 'Cool Story', '🕶️'],
    [img('white', 8), 'I’m not crying u r', 'Pouty Sad', '🥹'],
    [img('orange', 13), 'Big doubt energy', 'Press X', '👀'],
    [img('grey', 3), 'Best news today!', 'Yay News', '🎉'],
    [img('animal', 9), 'Tiny angry vibes', 'Tiny Mad', '😡'],
    [img('white', 2), 'Don’t test me', 'Spicy Mood', '🌶️'],
    [img('orange', 5), 'Mercy please!', 'Pleading', '🙏'],
    [img('animal', 13), 'Absolute cinema!', 'Cinema!', '🙌'],
    [img('grey', 14), 'Tell the drama!', 'Tea Time', '🍿'],
    [img('white', 15), 'Watching closely', 'I See You', '👁️'],
  ],
  daily: [
    [img('white', 1), 'Good morning! ☀️', 'Good Morning', '☀️'],
    [img('grey', 16), 'Good night! 🌙', 'Good Night', '🌙'],
    [img('orange', 7), 'Morning chai time', 'Chai Time', '☕'],
    [img('white', 9), 'Evening tea break', 'Tea Break', '🍵'],
    [img('animal', 8), 'Food is here!', 'Snack Time', '🍕'],
    [img('grey', 6), 'Hey! Free to chat?', 'Hey There', '👋'],
    [img('orange', 12), 'BRB 5 minutes', 'BRB 5m', '⏳'],
    [img('animal', 10), 'On my way!', 'OMW', '🏃'],
    [img('orange', 16), 'Weekend cozy mood', 'Weekend', '🛋️'],
    [img('animal', 14), 'Taking a power nap', 'Power Nap', '💤'],
    [img('white', 16), 'Happy birthday! 🎂', 'Birthday', '🎂'],
    [img('grey', 11), 'Miss you friend ♡', 'Miss You', '❤️'],
    [img('white', 6), 'Have a great day!', 'Great Day', '🌸'],
    [img('animal', 3), 'Check your phone', 'Ping You', '📱'],
    [img('orange', 8), 'Music mode ON', 'Vibing', '🎧'],
    [img('grey', 10), 'Monday morning...', 'Monday Mood', '🥱'],
    [img('orange', 14), 'Friday feeling!!', 'Friday!', '🎉'],
    [img('animal', 5), 'Rainy day chill', 'Rainy Chill', '🌧️'],
    [img('white', 12), 'Stay home stay safe', 'Home Vibes', '🏠'],
    [img('grey', 1), 'Zero plans today', 'Lazy Sunday', '😌'],
    [img('animal', 15), 'Walk break time', 'Walk Break', '🚶'],
    [img('orange', 11), 'Heading outside', 'Out & About', '🕶️'],
    [img('white', 14), 'Logging off now', 'Bye Offline', '👋'],
    [img('animal', 6), 'Balance & peace', 'Zen Day', '🍊'],
    [img('grey', 12), 'All done today! ✓', 'All Done', '✅'],
  ],
};

export const STICKER_LIBRARY: readonly StickerItem[] = (
  Object.keys(RAW_BY_CATEGORY) as StickerCategoryId[]
).flatMap((category, catIdx) =>
  RAW_BY_CATEGORY[category].map(([imageUrl, caption, label, emoji], idx) => ({
    id: `stk-${String(catIdx * 25 + idx + 1).padStart(3, '0')}`,
    imageUrl,
    emoji,
    label,
    caption,
    category,
  })),
);

export const EMOJI_GROUPS: readonly EmojiGroup[] = [
  {
    id: 'smileys',
    label: 'Smileys',
    icon: '😀',
    emojis: [
      '😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '😉',
      '😍', '🥰', '😘', '😋', '😎', '🤩', '🥳', '😏', '😌', '🤔', '🤨', '😐',
      '🙄', '😬', '😴', '🥱', '🤯', '😱', '😳', '🫠', '🥺', '😭', '😤', '🤗',
    ],
  },
  {
    id: 'gestures',
    label: 'Gestures',
    icon: '👍',
    emojis: [
      '👍', '👎', '👌', '🤌', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆',
      '👇', '✋', '🖐️', '👏', '🙌', '🫶', '🤝', '🙏', '💪', '🫡', '👋', '✍️',
    ],
  },
  {
    id: 'study',
    label: 'Study & Code',
    icon: '💻',
    emojis: [
      '💻', '⌨️', '🖥️', '🧠', '📚', '📖', '📝', '✏️', '📌', '💡', '🔍', '🎯',
      '⏰', '⏳', '🔥', '⚡', '🚀', '✅', '❌', '⚠️', '🐛', '🛠️', '📊', '🏆',
    ],
  },
  {
    id: 'hearts',
    label: 'Hearts & Vibes',
    icon: '❤️',
    emojis: [
      '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '💖', '💗', '💯', '✨',
      '🌟', '⭐', '🎉', '🎊', '🎈', '☕', '🍵', '🍕', '🍜', '🎵', '🎧', '🌈',
    ],
  },
];

export const QUICK_REPLIES: readonly QuickReplyItem[] = [
  { id: 'qr-1', icon: '⚡', label: 'Solved in O(n)', text: 'Just solved this in O(n) time 🚀' },
  { id: 'qr-2', icon: '⏱️', label: 'Pomodoro', text: 'Want to do a 25-min Pomodoro together? ⏰' },
  { id: 'qr-3', icon: '🤔', label: 'Need help', text: 'Can you explain this logic step by step? 🤔' },
  { id: 'qr-4', icon: '✅', label: 'AC!', text: 'Got AC on the first try! 💯' },
  { id: 'qr-5', icon: '☕', label: 'Break', text: 'Taking a 5-min chai break, BRB ☕' },
  { id: 'qr-6', icon: '🎯', label: 'Revision', text: 'Revising Arrays, Hashing & Binary Search today 🎯' },
  { id: 'qr-7', icon: '👏', label: 'Nice job', text: 'Awesome work! Keep the streak going 🔥' },
  { id: 'qr-8', icon: '💻', label: 'Code snippet', text: '```cpp\n// paste code here\n```' },
];

const STICKER_TOKEN_PREFIX = '[[STICKER:';
const STICKER_TOKEN_SUFFIX = ']]';

export interface ParsedStickerMessage {
  id: string;
  imageUrl?: string;
  emoji: string;
  label: string;
  caption: string;
  bg?: string;
}

export function encodeStickerToken(sticker: StickerItem): string {
  return `${STICKER_TOKEN_PREFIX}${sticker.id}|${sticker.imageUrl}|${sticker.label}|${sticker.caption}${STICKER_TOKEN_SUFFIX}`;
}

export function parseStickerToken(text: string): ParsedStickerMessage | null {
  if (!text || !text.startsWith(STICKER_TOKEN_PREFIX) || !text.endsWith(STICKER_TOKEN_SUFFIX)) {
    return null;
  }
  const inner = text.slice(STICKER_TOKEN_PREFIX.length, -STICKER_TOKEN_SUFFIX.length);
  const parts = inner.split('|');
  if (parts.length < 4) return null;

  const isPhoto = parts[1].startsWith('/stickers/') || parts[1].startsWith('http');
  if (isPhoto) {
    const matched = STICKER_LIBRARY.find((s) => s.id === parts[0]);
    return {
      id: parts[0],
      imageUrl: parts[1],
      emoji: matched?.emoji ?? '🐱',
      label: parts[2],
      caption: parts.slice(3).join('|'),
    };
  }

  // Backward compatibility for older gradient emoji tokens
  return {
    id: parts[0],
    emoji: parts[1],
    label: parts[2],
    caption: parts[2],
    bg: parts.slice(3).join('|'),
  };
}

export function formatChatPreviewText(text: string): string {
  const parsed = parseStickerToken(text);
  if (parsed) return `${parsed.emoji} Sticker: ${parsed.label}`;
  return text;
}
