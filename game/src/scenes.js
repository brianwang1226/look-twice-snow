// Look Twice: Second Glance — the seven picture sets. Each level names its
// scene painter (in painters.js) and lists every difference as a fair,
// tappable circle in panel coordinates (568 x 500). `key` is the flag the
// painter branches on: the left panel paints with no flags, the right with all.
const d = (key, x, y, r, label) => ({ key, x, y, r, label });

export const LEVELS = [
  {
    id: 'cottage', name: 'Cottage Garden', place: 'Level 1 · a sunny morning',
    time: 130, blurb: 'Warm up your eyes in the garden.',
    diffs: [
      d('smoke', 452, 62, 40, 'The chimney smoke has vanished'),
      d('curtain', 356, 268, 34, 'The window curtain changed colour'),
      d('wreath', 438, 330, 32, 'The door wreath is gone'),
      d('cat', 176, 408, 38, 'The fence cat changed its coat'),
      d('sunflower', 66, 352, 36, 'A sunflower lost its head'),
      d('roofBird', 392, 168, 30, 'The roof bird flew away'),
      d('mailFlag', 522, 402, 30, 'The mailbox flag flipped down'),
      d('apples', 118, 196, 40, 'Two apples are missing from the tree'),
    ],
  },
  {
    id: 'snow', name: 'Snowy Village', place: 'Level 2 · blue hour, first snow',
    time: 128, blurb: 'A snowman, a lamp, and ten quiet changes.',
    diffs: [
      d('chimneySmoke', 152, 70, 36, 'The cabin chimney stopped smoking'),
      d('moonStar', 438, 58, 30, 'The star beside the moon went out'),
      d('cabinWindow', 118, 292, 32, 'A cabin window went dark'),
      d('doorWreath', 198, 348, 30, 'The snowy door wreath is gone'),
      d('snowmanScarf', 330, 332, 34, 'The snowman swapped his scarf'),
      d('snowmanButtons', 330, 396, 30, 'The snowman lost a button'),
      d('lampGlow', 452, 292, 34, 'The village lamp went out'),
      d('pineOrnaments', 518, 216, 36, 'The big pine lost its ornaments'),
      d('sledGift', 96, 450, 36, 'The gift slid off the sled'),
      d('snowCat', 242, 452, 32, 'The cat lost its earmuffs'),
    ],
  },
  {
    id: 'harbor', name: 'Harbor at Dusk', place: 'Level 3 · the tide is coming in',
    time: 125, blurb: 'Boats, gulls and one very tall lighthouse.',
    diffs: [
      d('lampBand', 472, 213, 36, 'A lighthouse stripe changed colour'),
      d('sailPatch', 196, 238, 36, 'The big sail lost its patch'),
      d('gull', 318, 92, 30, 'One gull is missing from the sky'),
      d('buoy', 96, 402, 32, 'The buoy changed colour'),
      d('crates', 440, 424, 42, 'A crate vanished from the dock'),
      d('litWindow', 478, 252, 28, 'A lighthouse window went dark'),
      d('boatFlag', 262, 150, 30, 'The mast flag changed colour'),
      d('anchor', 150, 452, 32, 'The anchor is gone from its post'),
      d('fishSign', 330, 356, 34, 'The fish sign points the other way'),
    ],
  },
  {
    id: 'camp', name: 'Moonlit Campsite', place: 'Level 4 · marshmallows at midnight',
    time: 120, blurb: 'A quiet night — except for the owl.',
    diffs: [
      d('owl', 104, 168, 36, 'The owl has left its branch'),
      d('tentLight', 404, 408, 38, 'The tent window went dark'),
      d('mug', 268, 428, 28, 'The cocoa mug changed colour'),
      d('backpack', 478, 420, 36, 'The backpack pocket is gone'),
      d('moonCrater', 470, 84, 34, 'A moon crater disappeared'),
      d('mushrooms', 150, 452, 34, 'One mushroom is missing'),
      d('stringBulb', 300, 196, 34, 'A string-light bulb changed colour'),
      d('logCount', 300, 392, 38, 'A campfire log is missing'),
      d('constellation', 210, 86, 38, 'A star left the constellation'),
    ],
  },
  {
    id: 'market', name: 'Bakery Street Market', place: 'Level 5 · fresh bread, busy stalls',
    time: 115, blurb: 'Every stall is hiding something.',
    diffs: [
      d('awning', 140, 196, 40, 'The fruit awning lost a stripe'),
      d('clockHands', 452, 110, 36, 'The tower clock tells a new time'),
      d('balloons', 512, 238, 36, 'A balloon popped'),
      d('breadCount', 330, 356, 38, 'A loaf is missing from the shelf'),
      d('bicycleBell', 124, 396, 30, 'The bicycle bell is gone'),
      d('signPretzel', 330, 208, 34, 'The bakery sign lost its pretzel'),
      d('catScarf', 452, 440, 34, 'The market cat lost its scarf'),
      d('orangePile', 150, 360, 38, 'The orange pile shrank'),
      d('lantern', 250, 120, 32, 'A street lantern went out'),
      d('flowerPot', 520, 438, 30, 'The flower pot changed colour'),
    ],
  },
  {
    id: 'reef', name: 'The Coral Reef', place: 'Level 6 · under the lagoon',
    time: 110, blurb: 'Everything here swims, sparkles or hides.',
    diffs: [
      d('turtleSpot', 168, 176, 40, 'The turtle lost a shell spot'),
      d('chestGems', 452, 420, 40, 'The treasure chest closed'),
      d('clamPearl', 120, 436, 36, 'The clam shut on its pearl'),
      d('starfish', 300, 452, 32, 'A starfish wandered off'),
      d('jellyfish', 452, 140, 40, 'The jellyfish changed colour'),
      d('fishStripe', 330, 250, 34, 'The striped fish lost a stripe'),
      d('bubbles', 250, 120, 34, 'Two bubbles popped'),
      d('coralBranch', 520, 330, 36, 'A coral branch changed colour'),
      d('smallFish', 90, 290, 30, 'One little fish is missing'),
      d('anchorRust', 372, 448, 34, 'The old anchor lost its rust patch'),
    ],
  },
  {
    id: 'festival', name: 'Clocktower Festival', place: 'Level 7 · the final hunt',
    time: 105, blurb: 'Fireworks, bunting and twelve sneaky changes.',
    diffs: [
      d('clockFace', 284, 118, 40, 'The clock hands moved'),
      d('towerFlag', 284, 44, 30, 'The tower flag changed colour'),
      d('firework', 96, 96, 42, 'A firework burst changed shape'),
      d('bunting', 150, 252, 38, 'A bunting flag changed colour'),
      d('ferrisCabin', 478, 158, 38, 'A wheel cabin changed colour'),
      d('stallSign', 110, 380, 36, 'The cocoa sign lost its star'),
      d('balloonDog', 420, 430, 34, 'The balloon dog lost an ear'),
      d('windowGlow', 210, 300, 30, 'A tower window went dark'),
      d('drum', 300, 452, 34, 'The drummer’s drum changed colour'),
      d('moonHat', 492, 70, 32, 'The crescent moon lost its hat'),
      d('stringLights', 380, 300, 38, 'A festoon bulb went out'),
      d('catBow', 192, 428, 32, 'The festival cat lost its bow'),
    ],
  },
];

export const levelById = (id) => LEVELS.find((l) => l.id === id) || LEVELS[0];
export const totalDiffs = () => LEVELS.reduce((n, l) => n + l.diffs.length, 0);
