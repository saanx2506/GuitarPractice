/* Practice library: warm-ups, scale shapes, techniques, licks and play-along charts.
   Tabs are generated from a tiny DSL (see Music.parseLick) so columns always line up and can be verified.
   Needs js/music.js loaded first. */

const GENRE_LADDERS = {
  warmup:       [40, 45, 50, 55, 60, 65, 70, 75],
  rockblues:    [40, 48, 58, 66, 76, 88, 100, 112],
  bluesshuffle: [48, 60, 72, 84, 96, 108, 120, 132],
  speed:        [60, 72, 84, 96, 108, 120, 132, 144],
  slow:         [40, 44, 48, 52, 56, 60, 64, 68]
};
const BPM_KEY_LABELS = { warmup: 'Warm-up (40-75)', rockblues: 'Rock / Blues (40-112)', bluesshuffle: 'Blues shuffle (48-132)', speed: 'Speed ladder (60-144)', slow: 'Slow & careful (40-68)' };

const CATEGORIES = ['Warm-up', 'Scale shape', 'Sequence', 'Technique', 'Lick', 'Play-along'];

/* ---- helpers to build DSL strings ---- */
const _S = ['E', 'A', 'D', 'G', 'B', 'e'];
function _spider(frets, order) {
  const up = [], pat = order || [0, 1, 2, 3];
  _S.forEach(s => up.push(pat.map(i => s + frets[i]).join(' ')));
  const down = _S.slice().reverse().map(s => pat.slice().reverse().map(i => s + frets[i]).join(' '));
  return up.join(' ') + ' | ' + down.join(' ');
}
function _rep(tok, n) { return Array(n).fill(tok).join(' '); }

const EXERCISES = {};
function _add(id, o) { EXERCISES[id] = Object.assign({ id, genre: 'Rock / Blues', bpmKey: 'slow', months: [] }, o); }

/* ===== Warm-ups ===== */
_add('exWarm1', { cat: 'Warm-up', title: 'Spider Crawl 1-2-3-4', technique: 'Warm-up', bpmKey: 'warmup', theoryCh: 3, months: [1, 2, 3, 4, 5, 6],
  description: 'One finger per fret (index=5, middle=6, ring=7, pinky=8) on every string, up then back down.',
  tip: 'Press just behind the fret wire with the fingertip. Keep the thumb behind the neck and the fingers close to the strings. Say the finger numbers out loud.',
  lick: _spider([5, 6, 7, 8]), videoQuery: 'guitar spider exercise finger independence beginner' });
_add('exWarm2', { cat: 'Warm-up', title: 'Finger Independence 1-3-2-4', technique: 'Warm-up', bpmKey: 'warmup', theoryCh: 3, months: [1, 2, 3, 4, 5, 6],
  description: 'The same four frets in a scrambled order. Harder on the brain than on the hand.',
  tip: 'If a finger lifts too far off the string, slow down. Fingers should hover, not fly.',
  lick: _spider([5, 6, 7, 8], [0, 2, 1, 3]), videoQuery: 'guitar finger independence 1324 exercise' });
_add('exWarm3', { cat: 'Warm-up', title: 'Alternate Picking on Open Strings', technique: 'Picking', bpmKey: 'warmup', theoryCh: 1, months: [1, 2],
  description: 'Four down-up pairs on each string. Your fretting hand does nothing: all attention on the pick.',
  tip: 'Pick from the wrist with a loose grip, and keep the motion small. Down on the beat, up on the "and".',
  lick: _S.map(s => _rep(s + '0', 4)).join(' '), videoQuery: 'alternate picking open strings beginner guitar' });
_add('exWarm4', { cat: 'Warm-up', title: 'Chromatic Climb (frets 1-4)', technique: 'Warm-up', bpmKey: 'warmup', theoryCh: 2, months: [1, 2],
  description: 'The first four frets on every string: this is your "open position" warm-up and a note-name drill.',
  tip: 'Say each note name as you play it: E F F# G ...',
  lick: _spider([1, 2, 3, 4]), videoQuery: 'guitar chromatic exercise beginners' });

/* ===== Scale shapes (generated) ===== */
function _posEx(id, title, root, scale, i, months, extra) {
  _add(id, Object.assign({ cat: 'Scale shape', title, technique: 'Scales', bpmKey: 'rockblues', months,
    pos: { root, scale, i, dir: 'both' }, theoryCh: 7 }, extra));
}
_posEx('exBox1', 'A Minor Pentatonic: Box 1 (frets 5-8)', 'A', 'minorPent', 0, [1, 2, 3], { description: 'Your first scale. Low-E root at fret 5.', tip: 'Index finger on fret 5, pinky on fret 8, ring finger on fret 7. One note per click, down-up alternate picking.', videoQuery: 'A minor pentatonic box 1 beginner guitar lesson' });
_posEx('exBox2', 'A Minor Pentatonic: Box 2 (frets 7-10)', 'A', 'minorPent', 1, [2, 3], { description: 'Box 2 sits just above Box 1. Notice how it shares the fret-7 and fret-8 notes with Box 1.', tip: 'Find the roots (A) first, then play the box. Join it to Box 1 on the high e string.', videoQuery: 'A minor pentatonic box 2 guitar lesson' });
_posEx('exBox3', 'A Minor Pentatonic: Box 3 (frets 9-13)', 'A', 'minorPent', 2, [2, 3, 4], { description: 'The third shape, up around the 10th fret. A favourite for bends.', tip: 'Your index finger starts on fret 10 on the three bass strings; on the G string it starts at 9.', videoQuery: 'A minor pentatonic box 3 guitar lesson' });
_posEx('exBox4', 'A Minor Pentatonic: Box 4 (frets 12-15)', 'A', 'minorPent', 3, [4], { description: 'Frets 12 to 15. This box starts on the 5th of the scale (E) on the low E string.', tip: 'The A roots in this box are on the A string (fret 12) and the G string (fret 14). Hunt them down before you play the box.', videoQuery: 'A minor pentatonic box 4 guitar lesson' });
_posEx('exBox5', 'A Minor Pentatonic: Box 5 (frets 14-17)', 'A', 'minorPent', 4, [4], { description: 'The top box. It links back to Box 1 one octave higher (Box 1 repeats at frets 17-20).', tip: 'Roots: low E fret 17, G string fret 14 and high e fret 17. Many classic rock solos live in this area of the neck.', videoQuery: 'A minor pentatonic box 5 guitar lesson' });
_posEx('exGBox1', 'G Minor Pentatonic: Box 1 (frets 3-6)', 'G', 'minorPent', 0, [4], { description: 'Same shape as A Box 1, slid down two frets. The key changes because the root moves.', tip: 'Root on the low E string = fret 3. Play it over a G blues backing track.', videoQuery: 'G minor pentatonic scale box 1 guitar' });
_posEx('exEBox1', 'E Minor Pentatonic: Box 1 (open, frets 0-3)', 'E', 'minorPent', 0, [4], { description: 'The most common guitar key. Uses open strings.', tip: 'Treat the open string as "fret 0" and keep the same finger pattern for the fretted notes.', videoQuery: 'E minor pentatonic open position guitar' });
_posEx('exBlues1', 'A Blues Scale: Box 1 (adds the blue note)', 'A', 'minorBlues', 0, [3], { theoryCh: 8, description: 'Minor pentatonic plus the flat 5 (Eb). The Eb is on the A string fret 6 and G string fret 8.', tip: 'Never park on the blue note: slide or walk through it and land on D or E.', videoQuery: 'A blues scale box 1 guitar lesson' });
_posEx('exBlues2', 'A Blues Scale: Box 2', 'A', 'minorBlues', 1, [3, 4], { theoryCh: 8, description: 'The blue note in Box 2 is on the G string fret 8.', tip: 'Compare: the blue note is always one fret above the 4th (D) and one below the 5th (E).', videoQuery: 'A blues scale box 2 guitar' });
_posEx('exMajPent', 'A Major Pentatonic (frets 4-7)', 'A', 'majorPent', 0, [4], { theoryCh: 7, description: 'A B C# E F#: bright and sweet. Played here from its own root, in the first shape.', tip: 'Same notes as F# minor pentatonic. Try it over a major progression or the "happy" bars of a blues.', videoQuery: 'A major pentatonic scale guitar lesson' });
_posEx('exNatMin', 'A Natural Minor: Position 1 (3 notes per string)', 'A', 'naturalMinor', 0, [6], { theoryCh: 6, description: 'The 7-note minor scale: A B C D E F G. It is the pentatonic plus two extra notes (B and F).', tip: 'Spot the two extra notes (B and F): play the box twice, once ignoring them.', videoQuery: 'A natural minor scale guitar position 1' });
_posEx('exMajor', 'G Major Scale: Position 1', 'G', 'major', 0, [6], { theoryCh: 5, description: 'G A B C D E F#: the do-re-mi scale on the guitar.', tip: 'Sing do-re-mi as you play it up. If you can sing it, you will hear when you are wrong.', videoQuery: 'G major scale guitar position lesson' });
_posEx('exDorian', 'A Dorian: Position 1', 'A', 'dorian', 0, [7], { theoryCh: 13, description: 'A B C D E F# G: natural minor with a raised 6th (F#). A funky, jazzy minor sound.', tip: 'Play it over Am7 to D7. The F# is in the D7 chord, so it sounds right.', videoQuery: 'A dorian mode guitar lesson' });
_posEx('exMixo', 'A Mixolydian: Position 1', 'A', 'mixolydian', 0, [7], { theoryCh: 13, description: 'A B C# D E F# G: major scale with a flat 7th (G). The sound of dominant-7 chords and classic rock.', tip: 'Land on C# (the 3rd) over an A chord, then slide to G for the bluesy flat 7.', videoQuery: 'A mixolydian mode guitar lesson' });
_posEx('exPhryg', 'E Phrygian: Position 1', 'E', 'phrygian', 0, [7], { theoryCh: 13, description: 'E F G A B C D: the flat 2nd (F) gives the dark Spanish / metal sound.', tip: 'Play E, then F, then back to E and listen to that half-step tension.', videoQuery: 'E phrygian mode guitar lesson' });
_posEx('exLydian', 'F Lydian: Position 1', 'F', 'lydian', 0, [7], { theoryCh: 13, description: 'F G A B C D E: the raised 4th (B) gives a floating, dreamy sound.', tip: 'Over a Fmaj7 chord, hang on the B for a magical sound.', videoQuery: 'F lydian mode guitar lesson' });
_posEx('exHarmMin', 'A Harmonic Minor: Position 1', 'A', 'harmonicMinor', 0, [10], { theoryCh: 15, description: 'A B C D E F G#: natural minor with a raised 7th. The classic "neoclassical" and metal sound.', tip: 'The step from F to G# is a 3-fret gap (an augmented 2nd): it is the sound of this scale.', videoQuery: 'A harmonic minor scale guitar lesson' });
_posEx('exMelMin', 'A Melodic Minor (jazz minor): Position 1', 'A', 'melodicMinor', 0, [10], { theoryCh: 15, description: 'A B C D E F# G#: minor with both 6th and 7th raised. Used over minor-major chords and in jazz fusion.', tip: 'It is the major scale with a flat 3rd: compare with A major (A B C# D E F# G#).', videoQuery: 'A melodic minor scale guitar lesson' });

/* ===== Sequences (generated) ===== */
function _seqEx(id, title, o) {
  _add(id, Object.assign({ cat: 'Sequence', technique: 'Sequences', bpmKey: 'rockblues' }, o, { title }));
}
_seqEx('exSeq3', 'Groups of 3 through Box 1', { theoryCh: 11, months: [2, 3, 5], description: 'Notes 1-2-3, then 2-3-4, 3-4-5 ... all the way up and back down the box.',
  tip: 'Great for breaking the "up and down" habit and for making your phrasing less predictable.', pos: { root: 'A', scale: 'minorPent', i: 0, pattern: [0, 1, 2] }, videoQuery: 'pentatonic sequence patterns groups of three guitar' });
_seqEx('exSeq4', 'Groups of 4 through Box 1', { theoryCh: 11, months: [3, 5, 9], description: 'Notes 1-2-3-4, then 2-3-4-5 ... A classic speed-building shape.',
  tip: 'Accent the first note of each group to hear the pattern.', pos: { root: 'A', scale: 'minorPent', i: 0, pattern: [0, 1, 2, 3] }, videoQuery: 'pentatonic sequences groups of four guitar speed' });
_seqEx('exSeqSkip', 'Skipping Pattern 1-3-2-4', { theoryCh: 11, months: [5, 9], description: 'Pattern: 1st, 3rd, 2nd, 4th note, shifted one note each time.',
  tip: 'Keep your pick hand in strict alternate picking even when the pattern jumps strings.', pos: { root: 'A', scale: 'minorPent', i: 0, pattern: [0, 2, 1, 3] }, videoQuery: 'pentatonic pattern guitar string skipping' });
_seqEx('exSeqNat', 'Groups of 4 in A Natural Minor', { theoryCh: 6, months: [6, 7, 9], description: 'The "4s" pattern through the 7-note position. Excellent for learning the scale and for speed.',
  tip: 'Slow down: 7-note scale patterns have more strings to cross and more chances to fumble.', pos: { root: 'A', scale: 'naturalMinor', i: 0, pattern: [0, 1, 2, 3] }, videoQuery: 'natural minor scale sequences guitar' });

/* ===== Technique (DSL) ===== */
function _tech(id, title, lick, months, o) {
  _add(id, Object.assign({ cat: 'Technique', title, lick, months, check: { root: 'A', scale: 'minorPent' }, bpmKey: 'slow' }, o));
}
_tech('exAlt', 'Alternate Picking in Box 1', _rep('D5 D7', 4) + ' | ' + _rep('G5 G7', 4) + ' | ' + _rep('B5 B8', 4), [1, 2, 9], { technique: 'Picking', theoryCh: 1, bpmKey: 'speed',
  description: 'Down-up-down-up on two notes at a time, string by string. The building block of speed.',
  tip: 'Let the pick hand set the rhythm. Keep your motion tiny and relaxed. If your forearm burns, slow down.', videoQuery: 'alternate picking speed exercise guitar lesson' });
_tech('exHammer', 'Hammer-ons & Pull-offs', 'G5h7 G5h7 G7p5 G7p5 | D5h7p5 D5h7p5 D5h7p5 | A5h7p5 A5h7p5 A5h7p5', [2, 3], { technique: 'Legato', theoryCh: 9,
  description: 'Hammer-on (h): hit the note with a fretting finger, no picking. Pull-off (p): pluck the string down as you lift off.',
  tip: 'Make the hammered note as loud as the picked one. Lift the pull-off finger with a small sideways flick.', videoQuery: 'hammer on pull off beginner guitar exercise' });
_tech('exLegato', 'Legato Run Through Box 1', 'e5h8p5 B5h8p5 G5h7p5 D5h7p5 A5h7p5 E5h8p5', [2, 3, 5, 9], { technique: 'Legato', theoryCh: 9, bpmKey: 'speed',
  description: 'A hammer-on and a pull-off on each string, working down from the high e string.',
  tip: 'Only the first note on each string is picked. Keep the notes even in volume and timing.', videoQuery: 'legato pentatonic exercise guitar' });
_tech('exSlide', 'Slides in Box 1', 'A5/7 A7\\5 D5/7 D7\\5 G5/7 G7\\5 | E5/8 E8\\5 e5/8 e8\\5', [2, 3], { technique: 'Slides', theoryCh: 9,
  description: 'Slide up (/) and down (\\) along the same string, keeping finger pressure while you slide.',
  tip: 'Keep the finger pressed lightly: too hard and it drags, too light and the note dies.', videoQuery: 'guitar slide technique beginner' });
_tech('exBend', 'Whole-Step Bends (B string)', _rep('B8b10', 3) + ' | B8b10r8 B8b10r8 | B8b10~ B8', [3, 4, 5], { technique: 'Bends', theoryCh: 9,
  description: 'Bend the note on fret 8 up two frets until it sounds like fret 10, then release back slowly.',
  tip: 'Use your RING finger with the index and middle fingers stacked behind it on the same string. First play the target (fret 10), then bend until it matches.', videoQuery: 'how to bend strings in tune guitar beginner' });
_tech('exBend15', 'Minor-Third Bends (1.5 steps)', 'e5b8 e5b8r5 e5b8 | B5b8 B5b8r5', [5, 9], { technique: 'Bends', theoryCh: 9,
  description: 'Bend a pentatonic note up three frets (a minor 3rd), for example A up to C on the high e string.',
  tip: 'It needs a lot of finger strength. Short, accurate sessions beat long ones. Stop if it hurts.', videoQuery: 'one and a half step bend guitar' });
_tech('exVib', 'Vibrato Control', 'e8~ e5~ B8~ B5~ G7~ D7~', [3, 4, 5], { technique: 'Vibrato', theoryCh: 9,
  description: 'Rock the string up and down to make a held note sing. Practise slow, wide vibrato first.',
  tip: 'Turn your wrist as if you are turning a doorknob. Hold each note four beats and keep the vibrato steady.', videoQuery: 'guitar vibrato technique tutorial' });
_tech('exTrill', 'Trills', 'B5h8p5h8p5h8p5h8 B5h8p5h8p5h8p5h8 | G5h7p5h7p5h7p5h7', [5, 9], { technique: 'Legato', theoryCh: 9,
  description: 'Rapidly alternate between two notes with hammer-ons and pull-offs.',
  tip: 'Keep the fretting fingers close to the fretboard and use a strong, quick tap on the hammer-on.', videoQuery: 'guitar trill technique' });
_tech('exDouble', 'Double-Stops', 'G5+B5 G7+B8 G5+B5 G7+B5 | D7+G7 D5+G5 D7+G7 A5+D5', [5, 8, 10], { technique: 'Double-stops', theoryCh: 11,
  description: 'Two notes at once, always from the scale. Double-stops are the guitar equivalent of two voices singing.',
  tip: 'Fret both notes, strum or pick the two strings together, and mute every string you are not using.', videoQuery: 'double stops pentatonic guitar lesson' });
_tech('exSkip', 'String Skipping', 'E5 D5 E8 D7 A5 G5 A7 G7 | E5 G5 E8 G7', [9], { technique: 'Picking', theoryCh: 11, bpmKey: 'speed',
  description: 'Jump over one string at a time. Brings wide, exciting intervals into your pentatonic playing.',
  tip: 'Watch your pick hand: it must know exactly how far to jump. Look at the pick, not the fretboard, at first.', videoQuery: 'string skipping guitar exercise' });
_tech('exSweep', 'Sweep Picking: Am Arpeggio (5 strings)', 'D7 G5 B5 e5 e8 e5 B5 G5 D7', [9, 10], { technique: 'Sweeping', theoryCh: 14, bpmKey: 'slow', check: { root: 'A', scale: 'minTriad' },
  description: 'One smooth pick stroke across the strings: down on the way up, up on the way down. Notes: A C E A C A E C A.',
  tip: 'Think of "strumming" the notes one at a time. Mute each string with the fretting finger right after it is played.', videoQuery: 'sweep picking beginner Am arpeggio' });
_tech('exTap', 'Two-Hand Tapping: Am Triplets', _rep('e12p8p5', 4), [9, 10], { technique: 'Tapping', theoryCh: 9, check: { root: 'A', scale: 'minTriad' },
  description: 'Tap fret 12 on the high e string with a picking-hand finger, pull off to fret 8, then to fret 5. Notes: E C A.',
  tip: 'Tap firmly, and pull off with a small downward flick so the next note sounds. Mute unused strings.', videoQuery: 'basic guitar tapping tutorial' });
_tech('exBurst', 'Rock Flurry (sixteenth-note pull-offs)', _rep('e8p5', 3) + ' ' + _rep('B8p5', 3) + ' ' + _rep('G7p5', 3) + ' | ' + _rep('e8p5', 2) + ' B8p5 B8p5', [5, 9], { technique: 'Legato', theoryCh: 9, bpmKey: 'speed',
  description: 'A classic Page / Hendrix rock gesture: repeated fast pull-offs.',
  tip: 'The pick only hits the first note of each pair. Keep the hand relaxed and the groups even.', videoQuery: 'rock guitar flurry pull off lick' });

/* ===== Licks ===== */
function _lick(id, title, lick, months, o) {
  _add(id, Object.assign({ cat: 'Lick', title, lick, months, check: { root: 'A', scale: 'minorBlues' }, technique: 'Phrasing', bpmKey: 'bluesshuffle', genre: 'Blues', theoryCh: 11 }, o));
}
_lick('exLick1', 'Lick 1: The Descent', 'e8 e5 B8 B5 G7 G5 D7 D5', [1, 2, 3], { check: { root: 'A', scale: 'minorPent' }, description: 'The simplest pentatonic lick: walk down the scale from the top of Box 1. It ends on G, which wants to return to A.', tip: 'Say "one-and-two-and..." and keep the notes even. End on a long note.', videoQuery: 'easy pentatonic descending lick beginner guitar' });
_lick('exLick2', 'Lick 2: Bend & Release', 'B8b10r8 B5 G7 B5 | e8 e5 | B8b10 B5', [3, 4, 5], { check: { root: 'A', scale: 'minorPent' }, description: 'Bend G up to A, release, then step down. The sound of every blues solo.', tip: 'Bend by ear: play fret 10 first, then bend fret 8 to match.', videoQuery: 'blues bend release lick guitar' });
_lick('exLick3', 'Lick 3: Blues Crawl', 'A5 A6 A7 D7 D5 A7 A6 A5', [3, 4], { description: 'The blue note (Eb on fret 6) sits between D and E on the A string. Walk through it, never park on it.', tip: 'Land on the E (fret 7) with confidence. Eb is tension, E is release.', videoQuery: 'blues scale crawl lick guitar beginners' });
_lick('exLick4', 'Lick 4: Hammer & Pull', 'G5h7p5 D7p5 A7 A5 | E5', [3, 4], { check: { root: 'A', scale: 'minorPent' }, description: 'A hammer-on, a pull-off and a walk down to the root.', tip: 'End on the low A (low E string, fret 5) for a "full stop" sound.', videoQuery: 'pentatonic hammer on pull off lick' });
_lick('exLick5', 'Lick 5: Slide & Vibrato', 'e5/8~ e5 B8 B5 | e5~', [3, 4], { check: { root: 'A', scale: 'minorPent' }, description: 'Slide up to the C, hold it with vibrato, then answer yourself with a falling phrase.', tip: 'Count the slide as one beat; vibrato for two.', videoQuery: 'slide and vibrato blues lick' });
_lick('exLick6', 'Lick 6: The Turnaround', 'e8 B8b10r8 B5 G7 G5 D7 | A7 A5 E5', [3, 4, 5], { check: { root: 'A', scale: 'minorPent' }, description: 'Use at the end of a 12-bar chorus (bars 11 and 12) to lead back to the start.', tip: 'Start it on beat 1 of bar 11 and finish on the low A at the start of the next chorus.', videoQuery: 'blues turnaround lick guitar solo' });
_lick('exLick7', 'Lick 7: Box 2 Staircase', 'e10 e8 B10 B8 G9 G7 D10 D7 A10 A7 E8 E10', [4, 5], { check: { root: 'A', scale: 'minorPent' }, bpmKey: 'rockblues', description: 'Descends all the way through Box 2 and ends on the low D. Practise it until you can play it without thinking.', tip: 'This is a fast-sounding but very easy shape. Play it in different rhythms: even, then in triplets.', videoQuery: 'pentatonic box 2 descending lick' });
_lick('exLick8', 'Lick 8: Sweet Major Pentatonic', 'e7 e5 B7 B5 G6 G4 G2', [4, 5], { check: { root: 'A', scale: 'majorPent' }, genre: 'Country / Blues', description: 'A happy, singing major pentatonic descent (A B C# E F#). Compare the mood with Lick 1.', tip: 'Play it over the A chord and then over a minor chord. Hear how the major 3rd (C#) lifts the mood.', videoQuery: 'major pentatonic lick guitar beginner' });
_lick('exLick9', 'Lick 9: Rock Triplets', 'e8 B8 G7 e8 B8 G7 e8 B8 G7 | e5 B5 G5 e5 B5 G5', [5, 9], { check: { root: 'A', scale: 'minorPent' }, genre: 'Rock', bpmKey: 'rockblues', description: 'Rolling three-note groups, a rock staple. Play each group as a triplet (three notes per beat).', tip: 'Set the metronome to triplets (the "Subdivision" setting) to lock it in.', videoQuery: 'rock guitar triplet pentatonic lick' });

/* ===== Play-alongs (no tab: charts and tasks) ===== */
function _jam(id, title, chart, months, o) {
  _add(id, Object.assign({ cat: 'Play-along', title, chart, months, technique: 'Improvisation', bpmKey: 'bluesshuffle', theoryCh: 8 }, o));
}
_jam('exBlues12', '12-Bar Blues in A', '| A7 | A7 | A7 | A7 |\n| D7 | D7 | A7 | A7 |\n| E7 | D7 | A7 | E7 |', [3, 4, 5, 8], { genre: 'Blues',
  description: 'The form behind thousands of songs. Use the Practice page backing track: "12-bar blues (shuffle)" in A.',
  tip: 'Step 1: only the root A, rhythmically. Step 2: A minor pentatonic Box 1. Step 3: add the blue note and Lick 6 as the turnaround.', videoQuery: '12 bar blues in A backing track' });
_jam('exMinorBlues', 'Slow Minor Blues in A', '| Am7 | Am7 | Am7 | Am7 |\n| Dm7 | Dm7 | Am7 | Am7 |\n| F7  | E7  | Am7 | E7  |', [8, 10], { genre: 'Blues',
  description: 'The same idea as the 12-bar, in a minor key. All the minor chords make the minor pentatonic fit perfectly.',
  tip: 'On bar 9 (F7) try landing on F, the root of that chord; on the E7 try G# (harmonic minor).', videoQuery: 'slow minor blues backing track A minor' });
_jam('exRoots', 'Root Targeting', '| Am | Am | G | G |\n| F | F | G | G |', [3, 4, 6], { genre: 'Rock', bpmKey: 'rockblues', theoryCh: 11,
  description: 'Improvise with A minor pentatonic but ONLY end each phrase on the root of the current chord (A, G, F, G).',
  tip: 'This forces you to hear the changes. Roots always sound "right".', videoQuery: 'targeting chord tones guitar solo beginner' });
_jam('exCallResp', 'Call & Response', 'Phrase 1 (call) -> rest -> Phrase 2 (response)\nEach phrase 2 bars, 1-2 bars of rest between', [3, 5], { genre: 'Blues', theoryCh: 11,
  description: 'Play a short phrase, leave space, then "answer" it with a different phrase. Like a conversation.',
  tip: 'Silence is a note too. The best players leave more room than beginners think.', videoQuery: 'call and response guitar improvisation' });
_jam('exMotif', 'One-Motif Solo', 'Bars 1-2: motif   Bars 3-4: motif moved/changed\nBars 5-6: motif again   Bars 7-8: motif resolved on the root', [5, 8, 11], { genre: 'Rock', theoryCh: 11,
  description: 'Invent a 3-5 note idea (motif) and build a whole solo from it by repeating, moving, shortening and stretching it.',
  tip: 'Great solos often sound like they are about one thing. Be repetitive, then surprise.', videoQuery: 'motif development guitar solo' });
_jam('exModesJam', 'Mode Jam: Dorian / Mixolydian Vamps', 'Vamp 1: Am7 -> D7 (A Dorian)\nVamp 2: A -> G -> D (A Mixolydian)', [7, 8], { genre: 'Rock', theoryCh: 13,
  description: 'Use the Practice page backing tracks "Dorian vamp" and "Mixolydian vamp". Pick the matching mode for each.',
  tip: 'Learn the characteristic note of each mode (Dorian: F#, Mixolydian: G) and lean on it.', videoQuery: 'dorian mixolydian jam track guitar' });
_jam('exChordTones', 'Chord-Tone Solo over I-IV-V', '| A7 | A7 | A7 | A7 |\n| D7 | D7 | A7 | A7 |\n| E7 | D7 | A7 | E7 |\nTargets:  A7 = C# or G    D7 = F# or C    E7 = G# or D', [8], { genre: 'Blues', theoryCh: 14,
  description: 'On each chord change, land on the 3rd of the NEW chord. This makes the solo "follow" the harmony.',
  tip: 'The 3rd is the note that says "major" or "minor". C# for A7, F# for D7, G# for E7.', videoQuery: 'targeting chord tones blues solo guitar' });

/* ===== Resolvers ===== */
function exerciseLick(ex) {
  if (ex.lick) return ex.lick;
  if (!ex.pos) return null;
  const pos = Music.getPositions(ex.pos.root, ex.pos.scale)[ex.pos.i];
  if (ex.pos.pattern) return Music.sequenceLick(pos, ex.pos.pattern, 'both');
  return Music.positionLick(pos, ex.pos.dir || 'both');
}
function exerciseTab(ex) {
  const l = exerciseLick(ex);
  if (l) {
    if (ex.pos && !ex.pos.pattern) {                       // show ascending and descending as two blocks
      const [up, dn] = l.split(' | ');
      return Music.renderTab(up) + '\n\n' + Music.renderTab(dn);
    }
    return Music.renderTab(l, 60);
  }
  return ex.chart || '';
}
function exerciseNotes(ex) {
  if (ex.pos) { const s = Music.scaleNotes(ex.pos.root, ex.pos.scale); return ex.pos.root + ' ' + Music.SCALES[ex.pos.scale].name + ': ' + s.map(n => n.name).join(' '); }
  if (ex.check) { const s = Music.scaleNotes(ex.check.root, ex.check.scale); return 'Notes from ' + ex.check.root + ' ' + Music.SCALES[ex.check.scale].name + ': ' + s.map(n => n.name).join(' '); }
  return '';
}
