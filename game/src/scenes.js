// The seven picture pairs of Look Twice: Second Glance, as data.
// Each row is [key, x, y, radius, label]: the key is the flag the painter
// branches on (left panel paints with no flags, right panel with all of
// them), x/y/radius are the fair tap circle in 568x500 panel coordinates,
// and the label is what the game says when you find it.
const rows = (list) => list.map(([key, x, y, r, label]) => ({ key, x, y, r, label }));

export const LEVELS = [
  {
    id: 'cottage', name: 'Cottage Garden', place: 'Level 1 · a sunny morning',
    time: 130, blurb: 'Warm up your eyes in the garden.',
    diffs: rows([
      ['smoke', 452, 62, 40, 'The chimney smoke has vanished'],
      ['curtain', 356, 268, 34, 'The window curtain changed colour'],
      ['wreath', 438, 330, 32, 'The door wreath is gone'],
      ['cat', 176, 408, 38, 'The fence cat changed its coat'],
      ['sunflower', 66, 352, 36, 'A sunflower lost its head'],
      ['roofBird', 392, 168, 30, 'The roof bird flew away'],
      ['mailFlag', 522, 402, 30, 'The mailbox flag flipped down'],
      ['apples', 118, 196, 40, 'Two apples are missing from the tree'],
    ]),
  },
  {
    id: 'snow', name: 'Snowy Village', place: 'Level 2 · blue hour, first snow',
    time: 128, blurb: 'A snowman, a lamp, and ten quiet changes.',
    diffs: rows([
      ['chimneySmoke', 152, 70, 36, 'The cabin chimney stopped smoking'],
      ['moonStar', 438, 58, 30, 'The star beside the moon went out'],
      ['cabinWindow', 118, 292, 32, 'A cabin window went dark'],
      ['doorWreath', 198, 348, 30, 'The snowy door wreath is gone'],
      ['snowmanScarf', 330, 332, 34, 'The snowman swapped his scarf'],
      ['snowmanButtons', 330, 396, 30, 'The snowman lost a button'],
      ['lampGlow', 452, 292, 34, 'The village lamp went out'],
      ['pineOrnaments', 518, 216, 36, 'The big pine lost its ornaments'],
      ['sledGift', 96, 450, 36, 'The gift slid off the sled'],
      ['snowCat', 242, 452, 32, 'The cat lost its earmuffs'],
    ]),
  },
  {
    id: 'harbor', name: 'Harbor at Dusk', place: 'Level 3 · the tide is coming in',
    time: 125, blurb: 'Boats, gulls and one very tall lighthouse.',
    diffs: rows([
      ['lampBand', 472, 213, 36, 'A lighthouse stripe changed colour'],
      ['sailPatch', 196, 238, 36, 'The big sail lost its patch'],
      ['gull', 318, 92, 30, 'One gull is missing from the sky'],
      ['buoy', 96, 402, 32, 'The buoy changed colour'],
      ['crates', 440, 424, 42, 'A crate vanished from the dock'],
      ['litWindow', 478, 252, 28, 'A lighthouse window went dark'],
      ['boatFlag', 262, 150, 30, 'The mast flag changed colour'],
      ['anchor', 150, 452, 32, 'The anchor is gone from its post'],
      ['fishSign', 330, 356, 34, 'The fish sign points the other way'],
    ]),
  },
  {
    id: 'camp', name: 'Moonlit Campsite', place: 'Level 4 · marshmallows at midnight',
    time: 120, blurb: 'A quiet night — except for the owl.',
    diffs: rows([
      ['owl', 470, 156, 36, 'The owl has left its branch'],
      ['tentLight', 150, 420, 38, 'The tent window went dark'],
      ['mug', 394, 440, 28, 'The cocoa mug changed colour'],
      ['backpack', 93, 446, 36, 'The backpack pocket is gone'],
      ['moonCrater', 100, 88, 34, 'A moon crater disappeared'],
      ['mushrooms', 500, 454, 34, 'One mushroom is missing'],
      ['stringBulb', 284, 203, 34, 'A string-light bulb changed colour'],
      ['logCount', 330, 418, 38, 'A campfire log is missing'],
      ['constellation', 400, 76, 38, 'A star left the constellation'],
    ]),
  },
  {
    id: 'market', name: 'Bakery Street Market', place: 'Level 5 · fresh bread, busy stalls',
    time: 115, blurb: 'Every stall is hiding something.',
    diffs: rows([
      ['awning', 458, 204, 40, 'The fruit awning lost a stripe'],
      ['clockHands', 150, 104, 36, 'The tower clock tells a new time'],
      ['balloons', 70, 222, 36, 'A balloon popped'],
      ['breadCount', 150, 356, 38, 'A loaf is missing from the shelf'],
      ['bicycleBell', 504, 400, 30, 'The bicycle bell is gone'],
      ['signPretzel', 150, 219, 34, 'The bakery sign lost its pretzel'],
      ['catScarf', 302, 440, 34, 'The market cat lost its scarf'],
      ['orangePile', 437, 344, 38, 'The orange pile shrank'],
      ['lantern', 330, 116, 32, 'A street lantern went out'],
      ['flowerPot', 70, 456, 30, 'The flower pot changed colour'],
    ]),
  },
  {
    id: 'reef', name: 'The Coral Reef', place: 'Level 6 · under the lagoon',
    time: 110, blurb: 'Everything here swims, sparkles or hides.',
    diffs: rows([
      ['turtleSpot', 404, 168, 40, 'The turtle lost a shell spot'],
      ['chestGems', 110, 420, 40, 'The treasure chest closed'],
      ['clamPearl', 470, 444, 36, 'The clam shut on its pearl'],
      ['starfish', 250, 456, 32, 'A starfish wandered off'],
      ['jellyfish', 110, 132, 40, 'The jellyfish changed colour'],
      ['fishStripe', 250, 258, 34, 'The striped fish lost a stripe'],
      ['bubbles', 356, 108, 34, 'Two bubbles popped'],
      ['coralBranch', 56, 340, 36, 'A coral branch changed colour'],
      ['smallFish', 498, 292, 30, 'One little fish is missing'],
      ['anchorRust', 340, 448, 34, 'The old anchor lost its rust patch'],
    ]),
  },
  {
    id: 'festival', name: 'Clocktower Festival', place: 'Level 7 · the final hunt',
    time: 105, blurb: 'Fireworks, bunting and twelve sneaky changes.',
    diffs: rows([
      ['clockFace', 284, 118, 40, 'The clock hands moved'],
      ['towerFlag', 284, 44, 30, 'The tower flag changed colour'],
      ['firework', 96, 96, 42, 'A firework burst changed shape'],
      ['bunting', 150, 252, 38, 'A bunting flag changed colour'],
      ['ferrisCabin', 478, 158, 38, 'A wheel cabin changed colour'],
      ['stallSign', 110, 380, 36, 'The cocoa sign lost its star'],
      ['balloonDog', 420, 430, 34, 'The balloon dog lost an ear'],
      ['windowGlow', 210, 300, 30, 'A tower window went dark'],
      ['drum', 300, 452, 34, 'The drummer’s drum changed colour'],
      ['moonHat', 492, 70, 32, 'The crescent moon lost its hat'],
      ['stringLights', 380, 300, 38, 'A festoon bulb went out'],
      ['catBow', 192, 428, 32, 'The festival cat lost its bow'],
    ]),
  },
];

export const levelById = (id) => LEVELS.find((lv) => lv.id === id) || LEVELS[0];
export const totalDiffs = () => LEVELS.reduce((sum, lv) => sum + lv.diffs.length, 0);
