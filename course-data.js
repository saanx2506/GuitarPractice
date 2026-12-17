/* The 52-week lead guitar course (rock & blues).
   4 quarters x (3 months of 4 weeks + 1 review week). Weeks are numbered 1-52. */

// Session blocks for a normal practice day (minutes for 30 / 45 / 60 minute sessions)
const SESSION_BLOCKS = [
  { k: 'warm',  name: 'Warm-up',                 m: { 30: 4, 45: 5,  60: 5 },  how: 'Tune up, then play one warm-up exercise slowly. Never skip it: cold fingers are slow and injury-prone.' },
  { k: 'tech',  name: 'Technique',               m: { 30: 7, 45: 10, 60: 12 }, how: 'One technique at a time, with the metronome. Clean first, fast later.' },
  { k: 'scale', name: 'Scales & fretboard',      m: { 30: 7, 45: 10, 60: 15 }, how: 'Learn or review this week\'s scale shape. Say note names or degrees aloud.' },
  { k: 'apply', name: 'Licks & improvisation',   m: { 30: 9, 45: 15, 60: 20 }, how: 'Put it to music: licks, call-and-response and jamming over a backing track.' },
  { k: 'ear',   name: 'Ear, theory & log',       m: { 30: 3, 45: 5,  60: 8 },  how: 'A short ear or theory task, then write down what you practised and your top tempo.' }
];
// What each weekday emphasises (Mon-Fri); weekends are optional play days.
const DAY_FOCUS = [
  { name: 'New material day', tip: 'Learn this week\'s new shape or idea slowly. Do not worry about speed.' },
  { name: 'Build day', tip: 'Repeat yesterday\'s material with the metronome. Raise the tempo only after 3 clean runs.' },
  { name: 'Jam day', tip: 'Spend extra time playing along with a backing track. Use what you learned, make it musical.' },
  { name: 'Technique & speed day', tip: 'Work the technique and the weakest spot. Play slower than you think you need to.' },
  { name: 'Music & review day', tip: 'Record yourself, listen back, and check this week\'s "ready when" box.' }
];

const QUARTERS = [
  { n: 1, title: 'Quarter 1 · Foundations & Your First Solo', blurb: 'Weeks 1-13. From "I know nothing" to a recorded 12-bar blues solo.' },
  { n: 2, title: 'Quarter 2 · The Whole Neck, Phrasing & Harmony', blurb: 'Weeks 14-26. All five boxes in every key, musical phrasing, and the major and minor scales.' },
  { n: 3, title: 'Quarter 3 · Modes, Arpeggios & Advanced Technique', blurb: 'Weeks 27-39. Play over changes, use modes, and add speed and advanced techniques.' },
  { n: 4, title: 'Quarter 4 · Style, Composition & Performance', blurb: 'Weeks 40-52. Learn the greats, write solos, and play a finished set.' }
];

const MONTHS = [
  { n: 1,  q: 1, title: 'Meet Your Guitar',                theme: 'Posture, tuning, rhythm, the notes on the neck and your first scale.', theory: [1, 2, 3],
    milestone: 'A minor pentatonic Box 1 clean at 60 BPM, plus a recorded minute of improvising.' },
  { n: 2,  q: 1, title: 'Legato, Slides & the First Boxes', theme: 'Hammer-ons, pull-offs, slides and the first three pentatonic boxes.', theory: [4, 7, 9],
    milestone: 'Boxes 1-3 memorised and a 3-minute jam recorded.' },
  { n: 3,  q: 1, title: 'Bends, Vibrato & the Blues',       theme: 'The techniques that make a guitar sing, the blue note and the 12-bar blues.', theory: [8, 9],
    milestone: 'Play a 12-bar blues solo in A with a bend, vibrato and a turnaround.' },
  { n: 4,  q: 2, title: 'The Whole Neck & Other Keys',      theme: 'Boxes 4-5, moving the shapes to any key, and the major pentatonic.', theory: [6, 7, 12],
    milestone: 'All five boxes plus major pentatonic and a 12-bar solo in a second key.' },
  { n: 5,  q: 2, title: 'Phrasing: Make It Sing',           theme: 'Rhythm, motifs, space, dynamics and double-stops.', theory: [11],
    milestone: 'A 12-bar solo built on one motif that ends on the root.' },
  { n: 6,  q: 2, title: 'Seven-Note Scales & Chords',       theme: 'Major and natural minor scales, triads, arpeggios and diatonic chords.', theory: [5, 6, 10],
    milestone: 'A solo over a four-chord progression that targets chord tones.' },
  { n: 7,  q: 3, title: 'Modes That Matter',                theme: 'Mixolydian, Dorian and a tour of the other modes over vamps.', theory: [13],
    milestone: 'Improvise over three different vamps with the matching mode.' },
  { n: 8,  q: 3, title: 'Arpeggios & Soloing Over Changes', theme: 'Chord tones, approach notes and voice-leading through the 12-bar blues.', theory: [14],
    milestone: 'A two-chorus 12-bar solo that lands on the 3rd of every new chord.' },
  { n: 9,  q: 3, title: 'Advanced Technique & Speed',       theme: 'Speed ladders, string skipping, legato runs, tapping, harmonics, sweeps and tone.', theory: [9, 17],
    milestone: 'A bank of ten licks that you can play in two boxes each.' },
  { n: 10, q: 4, title: 'Styles & the Greats',              theme: 'Blues, classic rock, Hendrix/SRV, Latin-rock and harmonic-minor colours.', theory: [15, 16],
    milestone: 'Learn one short lick from each style by ear.' },
  { n: 11, q: 4, title: 'Compose & Build Solos',            theme: 'Solo structure, writing, recording and editing your own work.', theory: [18],
    milestone: 'A finished, written-down 16-bar solo played cleanly over your own backing track.' },
  { n: 12, q: 4, title: 'Capstone: Your Set',               theme: 'Learn two full solos, improvise in three styles, record and perform.', theory: [],
    milestone: 'Perform or record a 10-minute set and write your Year 2 plan.' }
];

const WEEKS = [];
function wk(month, title, goal, tech, scale, apply, ear, theory, ex, ready, opts) {
  WEEKS.push(Object.assign({ n: WEEKS.length + 1, month, title, goal, tech, scale, apply, ear, theory, ex, ready, kind: 'week' }, opts));
}
function review(q, title, goal, tech, scale, apply, ear, ex, ready) {
  WEEKS.push({ n: WEEKS.length + 1, month: 0, q, kind: 'review', title, goal, tech, scale, apply, ear, theory: [], ex, ready });
}

/* ------------------------- QUARTER 1 ------------------------- */
// MONTH 1
wk(1, 'Set up, tune & first notes',
  'Hold the guitar and pick correctly, tune up, and play clean single notes.',
  ['Tune every string with a tuner every day', 'Pick grip and alternate picking on open strings at 50 BPM', 'Spider crawl on frets 5-8, slowly, one finger per fret'],
  ['Learn the natural notes on the low E string (frets 0-12)', 'Find the landmark frets: 3, 5, 7, 9, 12'],
  ['Play the low E string notes up and down, saying each name', 'Pick out a one-string riff you know by ear (try a famous riff on the low strings)'],
  ['Hum a note, then find it on the guitar', 'Read Theory chapters 1 and 2'],
  [1, 2], ['exWarm1', 'exWarm3'], 'You can tune the guitar yourself and every note you fret rings clearly with no buzz.');
wk(1, 'Tab, rhythm & the A string',
  'Read simple tab and count eighth notes while picking.',
  ['Spider crawl on all strings at 50 BPM', 'Count "1 & 2 & 3 & 4 &" while picking down-up'],
  ['Learn the natural notes on the A string', 'Octave shape: low E to D string (2 frets higher)'],
  ['Read and play the tab of A minor pentatonic Box 1 slowly, ascending only', 'Learn the tab symbols table (Theory chapter 3)'],
  ['Clap and say rhythms: quarters, eighths, triplets', 'Read Theory chapter 3'],
  [3], ['exWarm2', 'exWarm4', 'exBox1'], 'You can name the notes on the E and A strings and read a simple tab.');
wk(1, 'Box 1 with the metronome',
  'Play A minor pentatonic Box 1 up and down, in time.',
  ['Box 1 up and down at 50 BPM, one note per click', 'Alternate picking: down on the beat, up on the "and"'],
  ['Find the roots (A) in Box 1: low E fret 5, D string fret 7, high e fret 5', 'Fingering: index on 5, ring on 7, pinky on 8'],
  ['Improvise with just 2 notes over the "Minor rock vamp" backing track in A', 'Learn Lick 1 (The Descent)'],
  ['Sing the root note A, then play it', 'Read the first half of Theory chapter 7'],
  [7], ['exBox1', 'exLick1'], 'Box 1 clean up and down at 50 BPM, three times in a row.');
wk(1, 'First licks & your first recording',
  'Play Box 1 from memory, use it to make music, and record yourself.',
  ['Box 1 at 60 BPM in eighth notes', 'Groups of 3 through Box 1'],
  ['Play Box 1 from memory (no diagram)', 'Say the note names as you play'],
  ['Learn Lick 1 and Lick 4', 'Call-and-response over the minor vamp', 'Record one minute of improvising with your phone'],
  ['Listen back: note one thing you like and one thing to fix', 'Read Theory chapter 4 (intervals)'],
  [4], ['exSeq3', 'exLick1', 'exLick4', 'exCallResp'], 'Box 1 clean at 60 BPM from memory and you have one recorded minute of improvising.',
  { milestone: true });

// MONTH 2
wk(2, 'Hammer-ons & pull-offs',
  'Make legato notes as loud and even as picked notes.',
  ['Hammer-on and pull-off drill at 50 BPM', 'Legato run through Box 1'],
  ['Box 1 with a hammer-on and pull-off pair on every string', 'Review the notes on the A string'],
  ['Learn Lick 4 (Hammer & Pull)', 'Improvise for 5 minutes using only hammer-ons and pull-offs'],
  ['Listen for the difference between picked and legato notes', 'Read Theory chapter 9 (hammer-ons and pull-offs)'],
  [9], ['exHammer', 'exLegato', 'exLick4'], 'Hammered and pulled-off notes are as loud as picked ones.');
wk(2, 'Slides & Box 2',
  'Learn the second box and connect it to the first with a slide.',
  ['Slide drill', 'Alternate picking in Box 2'],
  ['Learn Box 2 (frets 7-10) and find its roots', 'Notice which notes Box 1 and Box 2 share'],
  ['Join Box 1 and Box 2 with a slide on the high e string', 'Learn Lick 5 (Slide & Vibrato)'],
  ['Sing the roots as you play them', 'Read the "five boxes" part of Theory chapter 7'],
  [7], ['exBox2', 'exSlide', 'exLick5'], 'Box 2 up and down at 50 BPM and you can slide between Box 1 and Box 2.');
wk(2, 'Box 3 & moving between boxes',
  'Learn Box 3 and play through three boxes.',
  ['Boxes 1-2-3 up and down at 60 BPM', 'Groups of 4 in Box 1'],
  ['Learn Box 3 (frets 9-13)', 'Play Boxes 1 to 3 on one string at a time'],
  ['Call-and-response using two different boxes', 'Learn Lick 7 (Box 2 Staircase)'],
  ['Spot the shared notes between neighbouring boxes', 'Read Theory chapter 12 (linking boxes)'],
  [12], ['exBox3', 'exSeq4', 'exLick7'], 'You can play Boxes 1, 2 and 3 without looking at a diagram.');
wk(2, 'Accuracy, speed ladder & first jam',
  'Build clean speed with the metronome ladder and jam over a track.',
  ['Metronome ladder: Box 1 at 60, 70, 80 BPM (only move up after 3 clean runs)', 'Alternate picking accuracy drill'],
  ['Play Boxes 1-3 from memory, in random order'],
  ['Jam for 3 minutes over the Minor rock vamp using all three boxes', 'Record the jam'],
  ['Compare this recording with the one from Week 4'],
  [], ['exAlt', 'exBox1', 'exRoots'], 'Box 1 clean at 70-80 BPM and a 3-minute jam recorded.',
  { milestone: true });

// MONTH 3
wk(3, 'Your first bends',
  'Bend a note up a whole step and hit the target pitch.',
  ['Whole-step bend drill on the B string (fret 8 to fret 10)', 'Practise each bend slowly: play the target first, then bend to match'],
  ['Play Box 1 and add one bend per string pair', 'Review Box 2 and 3'],
  ['Learn Lick 2 (Bend & Release)', 'Improvise with a bend as the key note of every phrase'],
  ['Check your bends with a tuner app', 'Read Theory chapter 9 (bends)'],
  [9], ['exBend', 'exLick2'], '8 out of 10 whole-step bends land on the target note.');
wk(3, 'Vibrato & the blue note',
  'Add steady vibrato to long notes and start using the blue note.',
  ['Vibrato drill: hold each note for 4 beats with steady vibrato', 'Bend-and-vibrato combination'],
  ['Blues scale Box 1: add the blue note (Eb) on the A string fret 6 and G string fret 8', 'Always resolve the blue note to D or E'],
  ['Learn Lick 3 (Blues Crawl)', 'Play Lick 5 with a long, expressive vibrato'],
  ['Listen for tension and release on the blue note', 'Read Theory chapter 8 (first half)'],
  [8], ['exVib', 'exBlues1', 'exLick3'], 'You can hold a note for 4 beats with steady vibrato and resolve the blue note correctly.');
wk(3, 'The 12-bar blues',
  'Know the 12-bar form well enough to keep your place without counting aloud.',
  ['Play the shuffle rhythm on A7, D7 and E7 chords', 'Alternate picking in a triplet feel'],
  ['Blues Box 1 and Box 2 in A', 'Know where the roots are for A, D and E'],
  ['Play only the root notes over the "12-bar blues (shuffle)" track in A', 'Then play Box 1 over the whole 12 bars, resting between phrases'],
  ['Count the 12 bars out loud', 'Read Theory chapter 8 (12-bar blues)'],
  [8], ['exBlues2', 'exBlues12'], 'You can follow the 12-bar form with a backing track and not get lost.');
wk(3, 'Your first blues solo',
  'Play a complete 12-bar solo with a motif, a bend, vibrato and a turnaround.',
  ['Bend-release phrases at 70 BPM', 'Vibrato on the last note of every phrase'],
  ['Blues scale Boxes 1 and 2 together'],
  ['Plan a 12-bar solo: motif in bars 1-4, answer in 5-8, build in 9-10, turnaround (Lick 6) in 11-12', 'Play it over the 12-bar shuffle track and record it'],
  ['Listen to your recording and write down three improvements'],
  [], ['exLick6', 'exBlues12', 'exCallResp'], 'You have recorded one 12-bar solo in A that uses a bend, vibrato and a turnaround.',
  { milestone: true });
review(1, 'Quarter 1 review',
  'Consolidate, catch up and measure what you have achieved.',
  ['Re-test: Boxes 1-3 clean at 80 BPM', 'Play all six licks (1-6) from memory'],
  ['Revisit any "ready when" box you did not tick in Weeks 1-12', 'Take the theory quizzes for Chapters 1-9'],
  ['Record a 12-bar solo in A and compare it to your Week 4 recording', 'Jam over the Slow minor blues for 5 minutes'],
  ['Write down three things you are proud of and three goals for Quarter 2'],
  ['exBox1', 'exBox2', 'exBox3', 'exLick6'], 'You can play all six Quarter 1 licks, Boxes 1-3, and a 12-bar solo with confidence.');

/* ------------------------- QUARTER 2 ------------------------- */
// MONTH 4
wk(4, 'Boxes 4 & 5',
  'Learn the top two boxes and see the whole neck as one pattern.',
  ['Boxes 1-5 ascending, then descending at 60 BPM', 'Sequences in Box 3'],
  ['Learn Box 4 (frets 12-15) and Box 5 (frets 14-17)', 'Find the roots in every box'],
  ['Play a path from Box 1 to Box 5 using one string at a time', 'Learn Lick 7 in a higher box'],
  ['Name the box before you play: "That is Box 3"', 'Read the rest of Theory chapter 7'],
  [7, 12], ['exBox4', 'exBox5', 'exSeq4'], 'You can name and play all five boxes of A minor pentatonic.');
wk(4, 'Other keys',
  'Move Box 1 and your licks to new keys.',
  ['Slide Box 1 to G (fret 3) and E (open)', 'Practise Lick 1 to Lick 6 in G'],
  ['Learn the root fret for each key: E 0, F 1, G 3, A 5, B 7, C 8, D 10', 'Play Box 1 in G, E and C'],
  ['Jam over a 12-bar blues in G', 'Change key every chorus: A, G, E'],
  ['Use the Scale Lab to preview a key before playing it', 'Read Theory chapter 6 (keys)'],
  [6, 12], ['exGBox1', 'exEBox1'], 'You can play Box 1 and Lick 1 in A, G, E and C without looking anything up.');
wk(4, 'Major pentatonic',
  'Hear and play the sweet, major sound of the pentatonic scale.',
  ['Picking accuracy in major pentatonic shapes', 'Slide into the major 3rd (C#) from below'],
  ['Learn the relative trick: C major pent = A minor pent shapes', 'Play A major pentatonic (frets 4-7)'],
  ['Learn Lick 8 (Sweet Major Pentatonic)', 'Solo over "Major rock" in A with major pent'],
  ['Hear the difference between major and minor over the same chord', 'Revisit Theory chapter 7 (major pent)'],
  [7, 6], ['exMajPent', 'exLick8'], 'You can play major pentatonic over a major chord and minor pentatonic over a minor chord.');
wk(4, 'Mixing major & minor',
  'Combine major and minor pentatonic over a 12-bar blues, as the blues masters do.',
  ['Bend the b3 up toward the major 3rd (the "blue third")', 'Move from minor pentatonic to major pentatonic mid-phrase'],
  ['Use minor pentatonic on the I chord, major pentatonic on the IV chord'],
  ['Play a 12-bar solo in G mixing both sounds', 'Record it and compare it with last month'],
  ['Identify "minor" or "major" colour by ear in your favourite blues solos'],
  [8], ['exBlues12', 'exCallResp'], 'You can switch between major and minor pentatonic in a 12-bar solo in any of A, G or E.',
  { milestone: true });

// MONTH 5
wk(5, 'Rhythm first',
  'Make phrases from a rhythm and not from a scale shape.',
  ['Play one note in different rhythms: quarters, eighths, triplets, sixteenths', 'Metronome off-beat drills (click on 2 and 4)'],
  ['Box 1 only: play a rhythm first, then pick the notes'],
  ['Rhythm-first phrases over the Minor rock vamp', 'Learn Lick 9 (Rock Triplets)'],
  ['Clap back rhythms you hear in songs', 'Read Theory chapter 11 (rhythm first)'],
  [11], ['exLick9', 'exSeq3'], 'You can play three different rhythms on the same note and keep time.');
wk(5, 'Motifs: repeat & vary',
  'Build a whole phrase from one small idea.',
  ['Play a 3-5 note motif at 70 BPM, then change it three ways'],
  ['Play your motif in Box 1, then in Box 2'],
  ['One-Motif Solo exercise over the Slow minor blues', 'Add one bend and one slide to the motif'],
  ['Sing your motif before you play it', 'Read Theory chapter 11 (repetition and variation)'],
  [11], ['exMotif', 'exSeqSkip'], 'You can make an 8-bar solo from a single motif.');
wk(5, 'Space, dynamics & double-stops',
  'Use silence and volume changes to add emotion, and learn double-stops.',
  ['Double-stop drill: pairs of notes on adjacent strings', 'Dynamics: play the same phrase soft, medium and loud'],
  ['Double-stops from Box 1 and Box 2'],
  ['Call-and-response with at least one full bar of silence', 'Use a double-stop at the end of a phrase'],
  ['Notice where your favourite players stop playing'],
  [11], ['exDouble', 'exCallResp'], 'You can leave a whole bar of space and play the same phrase at three volumes.');
wk(5, 'Targeting notes & telling a story',
  'End phrases on stable notes and make a solo that goes somewhere.',
  ['Phrase endings: practise landing on A, C or E and holding it with vibrato'],
  ['Know the stable and unstable notes (Theory chapter 11)'],
  ['Root Targeting exercise: end each phrase on the root of the chord', 'Play a 12-bar solo with a clear beginning and ending'],
  ['Record the solo and check the phrase endings'],
  [11], ['exRoots', 'exMotif'], 'Your phrases end on stable notes and your solo has a clear beginning and ending.',
  { milestone: true });

// MONTH 6
wk(6, 'The major scale',
  'Play the major scale in one position and understand how it is built.',
  ['Three-notes-per-string picking at 60 BPM', 'Groups of 4 in G major'],
  ['Learn G major, position 1', 'Learn the pattern W W H W W W H and check it on one string'],
  ['Play a simple tune by ear (try "Ode to Joy")', 'Solo over "Pop I-V-vi-IV" in G using G major'],
  ['Sing do-re-mi while playing', 'Read Theory chapter 5'],
  [5], ['exMajor', 'exSeqNat'], 'You can play G major in one position and say its notes.');
wk(6, 'Natural minor',
  'Play the minor scale and spot the two notes it adds to the pentatonic.',
  ['3-notes-per-string alternate picking at 60 BPM'],
  ['Learn A natural minor, positions 1 and 2', 'Find the two extra notes (B and F) that the pentatonic leaves out'],
  ['Solo over "Epic minor" using natural minor', 'Compare it with minor pentatonic over the same track'],
  ['Identify the relative major of a minor key', 'Read Theory chapter 6 (minor scale and circle of fifths)'],
  [6], ['exNatMin', 'exSeqNat'], 'You can play A natural minor in two positions and point to the two notes added to the pentatonic.');
wk(6, 'Triads & seventh chords',
  'Know how chords are built and play arpeggios of the main chord types.',
  ['Slow arpeggio picking: Am, C, G triads'],
  ['Learn the Am arpeggio shape (E5 A7 D7 G5 B5 e5)', 'Learn how to build major, minor and seventh chords'],
  ['Play arpeggios over Am - G - F - G', 'Use one arpeggio note at the end of each lick'],
  ['Spell the chords A, Am, A7 and Am7', 'Read Theory chapter 10 (chords)'],
  [10, 14], ['exSweep', 'exRoots'], 'You can spell major, minor and seventh chords and play the Am arpeggio.');
wk(6, 'Diatonic chords & soloing over a progression',
  'Solo over a four-chord progression and follow the changes.',
  ['Change from pentatonic to major scale over a major progression'],
  ['Learn the diatonic chords of G major and A minor'],
  ['Solo over "Pop I-V-vi-IV" in G and "Epic minor" in A', 'On each chord change, try to land on a chord tone'],
  ['Name each chord with a Roman numeral as it passes'],
  [10], ['exChordTones', 'exRoots'], 'You can solo over four chords and land on a chord tone at most of the changes.',
  { milestone: true });
review(2, 'Quarter 2 review',
  'Consolidate keys, boxes, phrasing and the first seven-note scales.',
  ['Re-test: all five boxes of A minor pentatonic at 80 BPM', 'Play Lick 1 to Lick 9 in two different keys'],
  ['Revisit any "ready when" box you did not tick in Weeks 14-25', 'Take the theory quizzes for Chapters 10-12'],
  ['Record a 12-bar solo in G and compare it with your Quarter 1 recording', 'Jam over Pop I-V-vi-IV for 5 minutes'],
  ['Write three goals for Quarter 3'],
  ['exBox4', 'exBox5', 'exMotif', 'exChordTones'], 'You can play five boxes, major and natural minor, phrase a solo around a motif and solo over four chords.');

/* ------------------------- QUARTER 3 ------------------------- */
// MONTH 7
wk(7, 'Mixolydian',
  'Hear and play the bluesy, major-with-a-flat-7 sound.',
  ['Mixolydian position 1 at 60 BPM, up and down'],
  ['Learn A Mixolydian (position 1)', 'Find the characteristic note, G (the b7)'],
  ['Improvise over the "Mixolydian vamp" in A', 'Solo over "A - G - D"'],
  ['Compare A major, A Mixolydian and A minor pentatonic', 'Read Theory chapter 13 (modes)'],
  [13], ['exMixo', 'exModesJam'], 'You can play A Mixolydian and aim for the b7 to hear the mode.');
wk(7, 'Dorian',
  'Hear and play the cool, minor-with-a-bright-6th sound.',
  ['Dorian position 1 at 60 BPM, up and down'],
  ['Learn A Dorian (position 1)', 'Find the characteristic note, F# (the natural 6)'],
  ['Improvise over the "Dorian vamp" Am7 - D7', 'Compare with natural minor over the same vamp'],
  ['Name the mode by the characteristic note'],
  [13], ['exDorian', 'exModesJam'], 'You can play A Dorian and hear the difference from natural minor.');
wk(7, 'Phrygian & Lydian',
  'Learn the dark and dreamy modes.',
  ['Phrygian and Lydian positions at 60 BPM'],
  ['Learn E Phrygian (flat 2) and F Lydian (sharp 4)'],
  ['Improvise over Em - F (Phrygian) and Fmaj7 (Lydian)', 'Try Phrygian over a metal-style riff'],
  ['Describe each mode in one word'],
  [13], ['exPhryg', 'exLydian'], 'You can play E Phrygian and F Lydian and hit their characteristic notes.');
wk(7, 'Choosing the right mode',
  'Pick the right scale for a chord progression.',
  ['Switch modes in one position by changing one note'],
  ['Use the chord-to-scale table from Theory chapter 13'],
  ['Jam over three vamps: Dorian, Mixolydian and Epic minor', 'Choose the scale before you start each one'],
  ['Name the key and the mode of a song by ear'],
  [13], ['exModesJam'], 'You can choose and play the right scale for three different vamps.',
  { milestone: true });

// MONTH 8
wk(8, 'Triad arpeggios across the neck',
  'Play major and minor triads in several places.',
  ['Slow, even arpeggios at 60 BPM'],
  ['Learn A minor and A major triads in 3 places on the neck', 'Use the Scale Lab to view triad notes'],
  ['Play arpeggios over Am - G - F - G', 'Add one arpeggio to the end of each pentatonic phrase'],
  ['Name the chord tones as you play'],
  [14], ['exSweep', 'exRoots'], 'You can play major and minor triads in at least three places.');
wk(8, 'Seventh arpeggios & chord-tone licks',
  'Add the b7 to your arpeggios and use them in licks.',
  ['Alternate-picked arpeggios at 70 BPM'],
  ['Learn Am7, A7 and D7 arpeggios'],
  ['Make a short lick from each arpeggio', 'Use them over the 12-bar blues in A'],
  ['Spell A7, D7 and E7 from memory'],
  [14], ['exChordTones', 'exBlues12'], 'You can play A7, D7 and E7 arpeggios and spell them.');
wk(8, 'Approach notes & voice-leading',
  'Connect chords with half-step moves.',
  ['Approach notes: play each target from a fret below and a fret above'],
  ['Practise the G to F# move (b7 of A7 to 3rd of D7) in several places'],
  ['Play only the 3rds of A7, D7 and E7 on the changes', 'Fill the rest of each bar with pentatonic'],
  ['Hear the half-step resolution'],
  [14], ['exChordTones'], 'You can connect A7 to D7 and D7 to A7 with half-step moves.');
wk(8, 'Soloing through the 12-bar blues',
  'Make a solo that follows the changes.',
  ['Bends and vibrato on chord tones'],
  ['Combine pentatonic, blue note and chord tones'],
  ['Play two choruses over the 12-bar blues in A, targeting chord tones', 'Repeat in E and G'],
  ['Record and check where you land on the changes'],
  [14], ['exChordTones', 'exBlues12', 'exMinorBlues'], 'You can play two choruses of 12-bar blues that land on a chord tone at the changes.',
  { milestone: true });

// MONTH 9
wk(9, 'Speed building',
  'Build clean speed with systematic practice.',
  ['Metronome ladder: add 4 BPM after 3 clean runs', 'Economy picking in Box 1', 'Alternate picking speed bursts'],
  ['Groups of 4 and 3 at your fastest clean tempo'],
  ['Use speed in a lick, then slow down for the next phrase'],
  ['Log your top clean tempo in the Practice page'],
  [17], ['exAlt', 'exSeq4', 'exBurst'], 'You have a new personal best at a clean tempo and have logged it.');
wk(9, 'String skipping & legato runs',
  'Add wide leaps and smooth runs to your playing.',
  ['String skipping exercise', 'Legato run in Box 1 and 2', 'Trill drill'],
  ['3-note-per-string legato in A natural minor'],
  ['Create two licks that use string skipping', 'Put a legato run at the end of a phrase'],
  ['Compare a picked and a legato version of the same run'],
  [9], ['exSkip', 'exLegato', 'exTrill'], 'You can play a legato run and a string-skipping phrase cleanly at a moderate tempo.');
wk(9, 'Tapping, harmonics & tone',
  'Try tapping and harmonics, and shape your tone.',
  ['Basic tapping triplets on the high e string', 'Natural and pinch harmonics'],
  ['Tap a three-note Am arpeggio'],
  ['Add one tapped run to a solo', 'Set up a tone: gain, mids, delay and reverb (Theory chapter 17)'],
  ['Read Theory chapter 17'],
  [9, 17], ['exTap'], 'You can play a clean tapped triplet and make a natural harmonic at the 12th fret.');
wk(9, 'Sweep picking & your lick bank',
  'Learn a first sweep and collect licks you can use.',
  ['Sweep picking: Am arpeggio over 5 strings, very slowly'],
  ['Pick ten licks you like from Licks 1-9 and your own'],
  ['Play each lick in two different boxes', 'Link three licks into a solo'],
  ['Write your licks down'],
  [14], ['exSweep', 'exLick7', 'exLick9'], 'You have ten licks you can play in two boxes each.',
  { milestone: true });
review(3, 'Quarter 3 review',
  'Consolidate modes, chord-tone soloing and advanced techniques.',
  ['Re-test: Dorian and Mixolydian positions at 70 BPM', 'Play the Am, A7 and D7 arpeggios at 70 BPM'],
  ['Revisit any "ready when" box you did not tick in Weeks 27-38', 'Take the theory quizzes for Chapters 13-17'],
  ['Record a two-chorus 12-bar solo in A that targets chord tones', 'Jam over the Dorian and Mixolydian vamps'],
  ['Write three goals for Quarter 4'],
  ['exMixo', 'exDorian', 'exChordTones'], 'You can solo over changes with modes and chord tones and use advanced techniques.');

/* ------------------------- QUARTER 4 ------------------------- */
// MONTH 10
wk(10, 'Blues masters',
  'Learn the language of B.B. King, Albert King and Freddie King.',
  ['Bend-and-hold vibrato', 'Single-note phrasing with space'],
  ['Mix major and minor pentatonic over a 12-bar blues'],
  ['Learn one short lick from a classic blues record by ear', 'Play it in two keys'],
  ['Transcribe a lick: slow it down, loop it, find the first note (Theory chapter 16)'],
  [16], ['exBlues12', 'exBend', 'exBend15', 'exLick2'], 'You can play a lick you worked out by ear from a blues record.');
wk(10, 'Classic rock',
  'Learn the language of Page, Clapton and Gilmour.',
  ['Fast pull-off flurries', 'Double-stop bends'],
  ['Box 1 and Box 5 in A minor and in E minor'],
  ['Learn one short rock lick by ear', 'Solo over the Minor rock vamp using only Boxes 1 and 5'],
  ['Pick out a melody by ear'],
  [16], ['exBurst', 'exDouble', 'exLick9'], 'You can play a rock flurry and a double-stop bend.');
wk(10, 'Hendrix, SRV & Santana',
  'Add soul, funk and Latin-rock colour.',
  ['Mixed chord-and-lead phrases (play a chord, then fill)', 'Smooth Dorian lines'],
  ['A Dorian and A minor pentatonic mixed'],
  ['Learn one short lick by ear from each player', 'Jam over the Dorian vamp'],
  ['Describe the tone of each player in one sentence'],
  [13, 16], ['exDorian', 'exModesJam'], 'You can play a Dorian lick and a mixed chord-and-lead phrase.');
wk(10, 'Harmonic minor & colour',
  'Add a dramatic harmonic-minor sound.',
  ['Harmonic minor position 1 at 60 BPM', 'Sequences in harmonic minor'],
  ['A harmonic minor and the Phrygian dominant sound over E7'],
  ['Learn one short lick by ear in each style', 'Over "Epic minor", switch to harmonic minor on the V chord'],
  ['Read Theory chapter 15'],
  [15], ['exHarmMin', 'exMelMin'], 'You can play a harmonic minor phrase over the V chord.',
  { milestone: true });

// MONTH 11
wk(11, 'Solo structure',
  'Plan a solo with a beginning, build-up, climax and ending.',
  ['Dynamics and register: start low and quiet, finish high and loud'],
  ['Choose the boxes for each part of the solo'],
  ['Plan a 12-bar solo with the four-part shape and play it over a track', 'Record it'],
  ['Read Theory chapter 18'],
  [18], ['exMotif', 'exBlues12'], 'You can play a 12-bar solo with a clear statement, build-up, climax and ending.');
wk(11, 'Write a 16-bar solo',
  'Compose a written solo in a minor key.',
  ['Slow practice on difficult parts'],
  ['Write a 16-bar solo using the minor pentatonic and natural minor'],
  ['Compose a solo over "Epic minor" in A', 'Write it down in tab'],
  ['Record a draft and listen back'],
  [18], ['exMotif', 'exRoots'], 'You have a draft of a 16-bar solo written in tab.');
wk(11, 'Build your own backing track',
  'Make a track to play over.',
  ['Record a rhythm part on your phone or computer'],
  ['Use the chords from your solo'],
  ['Record chords for 16 bars (or use the Practice page backing band)', 'Play the solo over your own backing'],
  ['Hear if the chords support the melody'],
  [18], ['exMotif'], 'You have a backing track for your solo and can play along.');
wk(11, 'Edit, polish & perform',
  'Edit the solo until it feels great.',
  ['Fix the one hardest passage with slow practice'],
  ['Check every note is in the key'],
  ['Cut anything that does not serve the solo', 'Play the finished solo cleanly three times in a row'],
  ['Record the final version'],
  [18], ['exMotif'], 'You have recorded a finished 16-bar solo over your own backing track.',
  { milestone: true });

// MONTH 12
wk(12, 'Learn a full solo by ear (blues)',
  'Learn a short, famous blues solo by ear.',
  ['Slow the recording down and loop short sections'],
  ['Find the key and the box'],
  ['Learn the first 8 bars of a blues solo by ear', 'Play it with the recording'],
  ['Write the solo in tab'],
  [16], ['exBlues12'], 'You can play the first 8 bars of your chosen blues solo with the record.');
wk(12, 'Learn a full solo by ear (rock)',
  'Learn a short rock solo by ear.',
  ['Work the hardest lick slowly'],
  ['Find the key and the box'],
  ['Learn the first 8 bars of a rock solo by ear', 'Add your own ending'],
  ['Write the solo in tab'],
  [16], ['exBurst', 'exLick9'], 'You can play the first 8 bars of your chosen rock solo with the record.');
wk(12, 'Improvise in three styles',
  'Improvise confidently in blues, rock and a modal vamp.',
  ['Warm up with your weakest technique'],
  ['Choose the scale before each track'],
  ['Improvise for 3 minutes each over the 12-bar blues, Minor rock vamp and Dorian vamp', 'Do it in A, G and E'],
  ['Record all three'],
  [], ['exBlues12', 'exModesJam'], 'You can improvise for 3 minutes in each of three styles without stopping.');
wk(12, 'Record & prepare your set',
  'Prepare a 10-minute set.',
  ['Run through the set twice without stopping'],
  ['Check keys and boxes for each piece'],
  ['Build a 10-minute set: two learned solos, your own solo and an improvisation', 'Play it for a friend, family member or an online audience'],
  ['Write down how it felt'],
  [], ['exBlues12'], 'You can play a 10-minute set from start to finish.',
  { milestone: true });
WEEKS.push({ n: WEEKS.length + 1, month: 12, q: 4, kind: 'capstone', title: 'Capstone: perform, compare & plan Year 2',
  goal: 'Show what a year of work has built, compare it with Week 1 and plan what comes next.',
  tech: ['Play your 10-minute set once for an audience or a camera', 'Re-test your fastest clean tempo for Box 1'],
  scale: ['Play all five boxes of A minor pentatonic from memory', 'Play three modes in one position each'],
  apply: ['Record a 12-bar solo and compare it with your Week 4 and Week 13 recordings', 'Jam freely for 20 minutes'],
  ear: ['Write your Year 2 roadmap: three techniques, three songs and three styles you want to learn'],
  theory: [], ex: ['exBlues12', 'exMotif'], ready: 'You have a recording of your set, a list of goals for Year 2 and a smile.' });

// fill in quarter for weeks that came from wk() (derive from the month)
WEEKS.forEach(w => { if (w.month && !w.q) w.q = MONTHS[w.month - 1].q; });
MONTHS.forEach(m => { m.weeks = WEEKS.filter(w => w.month === m.n).map(w => w.n); });

const SKILLS_CHECKLIST = [
  'Tune the guitar and play with clean notes', 'Read tab and box diagrams', 'Count and play in time with a metronome',
  'Play all five pentatonic boxes in A and in two other keys', 'Hammer-on, pull-off, slide, bend and vibrato',
  'Play the blues scale and the 12-bar blues', 'Phrase with motifs, space and dynamics', 'Play the major and natural minor scales',
  'Spell chords and target chord tones over changes', 'Use Dorian, Mixolydian and other modes over vamps',
  'Play major, minor and seventh arpeggios', 'Use speed, tapping, harmonics and a first sweep', 'Learn licks and solos by ear',
  'Plan, write, record and perform a solo'
];
