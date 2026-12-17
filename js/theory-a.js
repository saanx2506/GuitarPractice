/* Theory chapters 1-6: the foundations. */

CHAPTERS.push({
  id: 1, icon: '🥁', title: 'Rhythm & Time', mins: 25,
  lead: 'Before any note, learn to feel the beat. Great lead players are rhythm players first: ten simple notes played with a great feel beat a hundred notes played with none.',
  goals: ['Explain beat, tempo (BPM), bar and time signature', 'Count quarter notes, eighth notes, sixteenth notes and triplets', 'Know when to pick down and when to pick up'],
  yt: ['guitar rhythm basics for beginners counting beats', 'blues shuffle rhythm explained'],
  body: `
<h3>The beat</h3>
<p>The ${T('beat', 'The steady pulse of the music: the thing you tap your foot to.')} is the heartbeat of a song. You can nearly always tap your foot to it. Everything you play sits <em>on</em> or <em>between</em> beats.</p>
<p>${T('Tempo', 'How fast the beat is.')} is how fast the beats come. We measure it in ${T('BPM', 'Beats Per Minute.')}: 60 BPM is one beat every second, 120 BPM is two beats every second. A slow blues is about 60-80 BPM, a rock song 100-140 BPM.</p>
${TRY('<p>Open a metronome (the Practice page has one) and set it to 60 BPM. Tap your foot with each click for one minute. Then count out loud: "1, 2, 3, 4, 1, 2, 3, 4". You have just counted in 4/4 time.</p>')}

<h3>Bars and time signatures</h3>
<p>Beats are grouped into ${T('bars', 'Also called measures: a repeating group of beats.')}. Most rock and blues is in <b>4/4</b>: four beats in every bar, and the first beat (the "one") feels strongest. The top number says how many beats per bar; the bottom number says which note value is one beat (4 = a quarter note).</p>
<p>You will also meet <b>3/4</b> (waltz: ONE-two-three) and <b>6/8</b> or <b>12/8</b> (slow blues and ballads: ONE-two-three-FOUR-five-six).</p>

<h3>Note lengths</h3>
<p>Notes are named by how long they last, always compared to the beat. In 4/4 a quarter note is one beat:</p>
${TABLE(['Note', 'Length in 4/4', 'How to count it'], [
  ['Whole note', '4 beats', '1 (2 3 4)'],
  ['Half note', '2 beats', '1 (2) 3 (4)'],
  ['Quarter note', '1 beat', '1 2 3 4'],
  ['Eighth note', '½ beat', '1 &amp; 2 &amp; 3 &amp; 4 &amp;'],
  ['Sixteenth note', '¼ beat', '1 e &amp; a  2 e &amp; a ...'],
  ['Triplet (eighth)', '⅓ beat', '1-trip-let 2-trip-let ...']])}
<p>A <b>rest</b> is a silent note of the same length. Silence is part of the rhythm, and for lead guitar it is one of the most powerful tools you have.</p>

<h3>Which way do I pick?</h3>
<p>The golden rule of ${T('alternate picking', 'Picking down, up, down, up in a strict pattern, never two downs in a row (at normal speeds).')}: <b>down on the numbers, up on the "ands"</b>. Your picking hand keeps swinging down-up like a pendulum even when you play fewer notes: it simply misses the string.</p>
<pre class="tab">Count:   1   &amp;   2   &amp;   3   &amp;   4   &amp;
Pick:    D   U   D   U   D   U   D   U     (eighth notes: all picked)
Count:   1       2   &amp;   3       4
Pick:    D       D   U   D       D          (quarters and eighths mixed)</pre>

<h3>Triplets and the shuffle</h3>
<p>If you split each beat into <b>three</b> instead of two you get ${T('triplets', 'Three even notes in the space of one beat.')}. Say "1-trip-let, 2-trip-let ...". The blues ${T('shuffle', 'A long-short rhythm: the first and third notes of each triplet are played, the middle one is skipped.')} is the first and third of each triplet, skipping the middle: a lopsided "long-short, long-short" feel that makes the music swing.</p>
<pre class="tab">Triplet:  1 trip let  2 trip let  3 trip let  4 trip let
Shuffle:  1  -   let  2  -   let  3  -   let  4  -   let
Say it:  "LONG short  LONG short  LONG short  LONG short"</pre>
${WHY('<p>Every phrase you play will be a pattern of long notes, short notes and silences. When your timing is solid, simple pentatonic notes sound like music. When it is shaky, even difficult notes sound like an exercise. Practise with a metronome from day one.</p>')}
${KEY('<ul><li>Beat = steady pulse; tempo = speed in BPM; bar = a group of beats (4 in 4/4).</li><li>Down on the beat, up on the "and".</li><li>The shuffle is the 1st and 3rd of every triplet.</li></ul>')}`,
  quiz: [
    { q: 'How many beats does a half note last in 4/4?', o: ['1', '2', '4'], a: 1, why: 'Whole = 4, half = 2, quarter = 1, eighth = a half beat.' },
    { q: 'You are playing eighth notes. Which way do you pick on the "&" (the "and")?', o: ['Down', 'Up', 'It does not matter'], a: 1, why: 'Down on the numbers, up on the "ands" keeps your hand in a steady motion.' },
    { q: 'What is a blues shuffle?', o: ['Playing every other beat', 'The first and third notes of each triplet', 'Playing very fast'], a: 1, why: 'Skipping the middle triplet note gives the long-short swing.' }]
});

CHAPTERS.push({
  id: 2, icon: '🎸', title: 'The Fretboard & the 12 Notes', mins: 35,
  lead: 'The fretboard looks like a maze of 100+ notes. It is really just 12 notes repeating. Learn the 12, learn the patterns, and the maze turns into a map.',
  goals: ['Name the six strings and tune your guitar', 'Recite the 12 notes of music and find sharps and flats', 'Find notes on the low E and A strings and use octave shapes'],
  yt: ['guitar fretboard notes beginner memorize', 'how to tune a guitar with a tuner'],
  body: `
<h3>The six strings</h3>
<p>Standard tuning, from the thickest string (lowest sound, closest to your face) to the thinnest:</p>
<pre class="tab">6th string   E   (low E)       Mnemonic:
5th string   A                   <b>E</b>ddie <b>A</b>te <b>D</b>ynamite,
4th string   D                   <b>G</b>ood <b>B</b>ye <b>E</b>ddie
3rd string   G
2nd string   B
1st string   E   (high e)</pre>
<p>Strings are numbered from the thinnest (1st) to the thickest (6th). In tab and diagrams the <b>thinnest string is drawn at the top</b>, which looks upside-down compared with how you see the guitar when playing. You will get used to it.</p>
<h4>Tuning</h4>
<p>Use a clip-on or phone tuner every time you play. Tune <em>up</em> to the note (if you go past it, drop below the pitch and come up again) because strings hold their pitch better that way. No tuner? Use the 5th-fret method: fret the 5th fret of the 6th string and it should match the open 5th string (A); 5th fret of the 5th matches open D; 5th fret of the 4th matches open G; but the 3rd string needs the <em>4th</em> fret to match open B; and the 5th fret of the 2nd string matches open high E.</p>

<h3>The musical alphabet and the 12 notes</h3>
<p>Music only uses seven letters: <b>A B C D E F G</b>, then it starts again. Between most of them there is an extra note: a ${T('sharp', 'The note one fret higher. Written #.')} (♯, one fret up) or a ${T('flat', 'The note one fret lower. Written b.')} (♭, one fret down). That makes twelve notes in total:</p>
${EX('A   A#/Bb   B   C   C#/Db   D   D#/Eb   E   F   F#/Gb   G   G#/Ab   (then A again)\n\nThere is NO note between B and C, and NO note between E and F.')}
<p>A#/Bb is one note with two names (these are called ${T('enharmonic', 'Two names for the same pitch, like C# and Db.')} names). Which one we use depends on the key, and you will see why in Chapter 6.</p>

<h3>A fret is a half step</h3>
<p>Move up one fret and you move up one ${T('semitone', 'The smallest step in Western music: one fret.')} (half step). Two frets is a ${T('whole tone', 'Two frets, or two semitones.')} (whole step). After 12 frets you reach the same note name again, one ${T('octave', 'The same note name, higher: 12 frets away.')} higher. The 12th fret is exactly halfway along the string, and the dot markers (3, 5, 7, 9, double dot at 12) are your landmarks.</p>
${FB({ t: 'naturals', lo: 0, hi: 12 }, 'Every natural note (no sharps or flats) from open string to the 12th fret. Click a dot to hear it. Notice the pattern: E-F and B-C are only one fret apart.')}
<p>Memorise the notes on the <b>low E</b> and the <b>A</b> string first; almost every chord and scale root you use is on one of these two. On the low E: <b>E (0), F (1), G (3), A (5), B (7), C (8), D (10), E (12)</b>. On the A string: <b>A (0), B (2), C (3), D (5), E (7), F (8), G (10), A (12)</b>.</p>

<h3>Octave shapes: the fretboard repeats</h3>
<p>The same note appears in several places. Here are the shapes between strings:</p>
<ul><li>Low E (fret n) &rarr; D string, <b>2 frets higher</b> (n+2)</li><li>A string (fret n) &rarr; G string, <b>2 frets higher</b></li><li>D string (fret n) &rarr; B string, <b>3 frets higher</b></li><li>G string (fret n) &rarr; high e string, <b>3 frets higher</b></li></ul>
${FB({ t: 'note', name: 'A', lo: 0, hi: 12 }, 'All the A notes up to the 12th fret. Look for the octave shapes: low E fret 5 and D string fret 7 (2 frets higher); A string 0 and G string 2.')}
${TRY('<p>Pick a note: say, <b>C</b>. Find it on the low E (fret 8) and on the A string (fret 3). Then use the octave shapes to find the others: D string fret 10 (2 above the low E) and G string fret 5 (2 above the A string). Check each with a tuner app. Do this for one note a day.</p>')}
${WHY('<p>A lead guitarist needs to find the <b>root note</b> (the home note of the scale) in a second, anywhere on the neck. If you know the notes on the E and A strings, you can drop any scale shape on top of the right root.</p>')}
${KEY('<ul><li>Strings: E A D G B e, thick to thin.</li><li>12 notes; no note between E-F and B-C.</li><li>1 fret = 1 semitone; 12 frets = 1 octave.</li></ul>')}`,
  quiz: [
    { q: 'How many frets apart are E and F on the same string?', o: ['1', '2', '3'], a: 0, why: 'There is no note between E and F: they are only a semitone apart.' },
    { q: 'What is the note at the 5th fret of the low E string?', o: ['G', 'A', 'B'], a: 1, why: 'Low E: E(0) F(1) F#(2) G(3) G#(4) A(5).' },
    { q: 'You play A at the 5th fret of the low E string. Where is the same note an octave higher on the D string?', o: ['Fret 5', 'Fret 7', 'Fret 9'], a: 1, why: 'Low E to D string = 2 frets higher: fret 7.' }]
});

CHAPTERS.push({
  id: 3, icon: '📖', title: 'Reading Tab & Diagrams', mins: 20,
  lead: 'Tab is the guitarist\'s shorthand. You can read it in ten minutes, and it unlocks every lick, lesson and song book on the planet. This chapter also covers how to hold the guitar and pick.',
  goals: ['Read tablature and fretboard box diagrams', 'Know the symbols for hammer-on, bend, slide and vibrato', 'Use the correct finger numbers and a healthy playing posture'],
  yt: ['how to read guitar tabs beginners', 'guitar posture and pick grip beginners'],
  body: `
<h3>How tab works</h3>
<p>Tab has six lines, one per string. The <b>top line is the thinnest string (high e)</b> and the bottom line is the thickest (low E). A number is the <b>fret</b> to press. A <b>0</b> means open string. Read left to right, like text. Notes stacked in a column are played together.</p>
${TAB('E5 E8 | A5 A7 | D5 D7 | G5 G7 | B5 B8 | e5 e8', 'Read left to right. First "E5": low E string, fret 5 (the note A). The last notes are the high e string at frets 5 and 8.')}
<p>Tab tells you <em>where</em> to play but not <em>when</em>: it does not show rhythm. For rhythm you need to listen to the recording or follow the written counting. This site shows rhythm with the counting rows and the metronome.</p>

<h3>Technique symbols</h3>
${TABLE(['Symbol', 'Meaning', 'Example', 'How to play it'], [
  ['<b>h</b>', 'Hammer-on', '5h7', 'Pick fret 5, then slam finger onto fret 7 without picking again.'],
  ['<b>p</b>', 'Pull-off', '7p5', 'Pick fret 7, then pull the finger off sideways so fret 5 sounds.'],
  ['<b>/</b>  <b>\\</b>', 'Slide up / down', '5/7  7\\5', 'Pick fret 5, slide the same finger to fret 7 while pressing.'],
  ['<b>b</b>', 'Bend', '8b10', 'Pick fret 8, then push the string up until it sounds like fret 10.'],
  ['<b>r</b>', 'Release', '8b10r8', 'Let the bent string back down to its original pitch.'],
  ['<b>~</b>', 'Vibrato', '8~', 'Rock the string slightly up and down to make it sing.'],
  ['<b>x</b>', 'Muted note', 'x', 'Touch the string lightly so it makes a percussive click.'],
  ['<b>PM</b>', 'Palm mute', 'PM---', 'Rest the side of your picking hand lightly on the strings near the bridge.'],
  ['<b>12p8p5</b>', 'Tapping (tap on 12)', 'T12p8p5', 'Tap fret 12 with a picking-hand finger and pull off.']])}

<h3>Box diagrams</h3>
<p>A box diagram is the neck viewed from the front. Thin line on top is the high e string; the numbers across the top are fret numbers; a dot is a note to play. This site colours the <span style="color:#f5a623"><b>root note orange</b></span>, scale notes blue and blue-note extras purple.</p>
${FB({ t: 'pos', root: 'A', scale: 'minorPent', i: 0, label: 'name' }, 'The shape you will learn first. Click any dot to hear it. The orange dots are the root, A.')}

<h3>Finger numbers and posture</h3>
<p>Fretting fingers are numbered: <b>1 = index, 2 = middle, 3 = ring, 4 = pinky</b>, and T = thumb. Use one finger per fret in a 4-fret position: index on the lowest fret, pinky on the highest.</p>
<ul>
<li><b>Sit</b> upright with the guitar body resting on your leg (right leg for right-handed players) and the neck angled slightly upward. The guitar should not slip.</li>
<li><b>Fretting hand:</b> thumb behind the neck, roughly opposite the middle finger. Fingers arched, pressing with the <em>tips</em>, just behind the fret wire (not on top of it).</li>
<li><b>Picking hand:</b> hold the pick between the thumb pad and the side of the index finger, with only a few millimetres of pick showing. Let your forearm rest on the guitar body and move from the wrist.</li>
<li><b>Relax.</b> Tension is the number-one speed-killer. If your shoulders, neck or hand ache, stop and shake out your arms.</li>
</ul>
${WARN('<p>Sharp pain, numbness or tingling is not "good practice". Stop and rest. Sore fingertips in the first weeks are normal; pain in the wrist, elbow or joints is not.</p>')}
${TRY('<p>Play the Spider exercise from the Practice page: frets 5-6-7-8 on each string, one finger per fret, at 50 BPM. Check that every note rings clearly without buzzing.</p>')}`,
  quiz: [
    { q: 'In tab, which line represents the thinnest string?', o: ['The top line', 'The bottom line', 'The middle'], a: 0, why: 'The top line is the high e string.' },
    { q: 'What does "7p5" mean?', o: ['Pick fret 7, then pull off to fret 5', 'Play frets 7 and 5 together', 'Slide from 7 to 5'], a: 0, why: 'p = pull-off. The finger on fret 7 lifts off so fret 5 sounds.' },
    { q: 'Which finger is number 4?', o: ['Index', 'Ring', 'Pinky'], a: 2, why: '1 = index, 2 = middle, 3 = ring, 4 = pinky.' }]
});

CHAPTERS.push({
  id: 4, icon: '📏', title: 'Intervals', mins: 30,
  lead: 'An interval is the distance between two notes. Scales, chords and even the "feel" of a lick are made from intervals, so this is the single most useful idea in music theory.',
  goals: ['Define an interval and count it in semitones', 'Name the intervals up to an octave', 'Recognise the guitar shapes for 5ths and octaves'],
  yt: ['musical intervals explained for guitar', 'interval ear training songs guitar'],
  body: `
<h3>What is an interval?</h3>
<p>An ${T('interval', 'The distance between two notes.')} is how far apart two notes are. On guitar, it is simply a number of frets. We measure in ${T('semitones', 'Half steps: one fret each.')}: 1 fret = 1 semitone.</p>
<p>Each interval has a number (counting letter names: C to E is a 3rd because C-D-E is three letters) and a quality (major, minor, perfect). The quality tells you exactly how many semitones.</p>
${TABLE(['Semitones', 'Name', 'Short', 'Sounds like', 'Song to remember'], [
  ['0', 'Unison', 'P1', 'The same note', '-'],
  ['1', 'Minor 2nd', 'm2', 'Tense, creeping', '"Jaws" theme'],
  ['2', 'Major 2nd', 'M2', 'A small step', '"Happy Birthday" (first two notes)'],
  ['3', 'Minor 3rd', 'm3', 'Sad, dark', '"Greensleeves"'],
  ['4', 'Major 3rd', 'M3', 'Bright, happy', '"When the Saints Go Marching In"'],
  ['5', 'Perfect 4th', 'P4', 'Open, solid', '"Here Comes the Bride"'],
  ['6', 'Tritone (b5 / #4)', 'TT', 'Unstable, devilish', '"The Simpsons" theme'],
  ['7', 'Perfect 5th', 'P5', 'Strong, powerful', '"Twinkle, Twinkle, Little Star"'],
  ['8', 'Minor 6th', 'm6', 'Yearning', '-'],
  ['9', 'Major 6th', 'M6', 'Sweet, hopeful', '"My Bonnie Lies Over the Ocean"'],
  ['10', 'Minor 7th', 'm7', 'Bluesy, unresolved', '"Somewhere" (West Side Story)'],
  ['11', 'Major 7th', 'M7', 'Dreamy, tense', '-'],
  ['12', 'Octave', 'P8', 'The same note, higher', '"Somewhere Over the Rainbow"']])}
<p>The big picture: <b>major</b> intervals are "wider" (brighter), <b>minor</b> intervals are one semitone "narrower" (darker). The 3rd is the most important interval in music: it decides whether a chord or scale sounds happy (major 3rd) or sad (minor 3rd).</p>

<h3>Counting intervals on the guitar</h3>
<p>Count frets for notes on the same string. For notes on different strings, remember the strings are tuned 5 semitones apart (E-A, A-D, D-G) except G to B, which is 4.</p>
${FB({ t: 'pts', lo: 0, hi: 9, pts: [[0, 5, 'R', 'root'], [1, 7, '5', 'scale'], [2, 7, '8', 'scale']] }, 'The root on the low E, its perfect 5th on the next string two frets higher, and the octave on the D string. This shape is the power chord: Root + 5th + octave.')}
${TRY('<p>Play the power-chord shape on the low E, A and D strings (frets 5, 7, 7). Play them together, then one at a time. Move the whole shape to fret 7 (now B), fret 8 (C) ... the sound stays "the same" because the intervals are the same.</p>')}

<h3>Scale degrees</h3>
<p>We name the notes of a scale by their interval above the root. "The ${T('3rd', 'The scale degree 3, also called the third.')}" is the note a 3rd above the root. A flat sign (b) lowers it one fret: <b>b3</b> = a minor 3rd. The minor pentatonic scale is simply: <b>1, b3, 4, 5, b7</b>. You do not have to know note names to use that formula: it works for any root.</p>
${EX('Root = A  ->   1 = A    b3 = C    4 = D    5 = E    b7 = G\nRoot = E  ->   1 = E    b3 = G    4 = A    5 = B    b7 = D')}
${WHY('<p>When a teacher says "land on the b3", "bend up to the 5th", or "play the 6th over this chord", they are using intervals. The shapes for each interval are the same in every key, so you learn them once and use them everywhere.</p>')}
${TRY('<p>Ear training: play any note, then the note a 5th above it (7 frets on the same string or two strings up and 2 frets across). Sing "Twinkle, Twinkle" starting on your root, and check it against the second note. Do this with a different root each day.</p>')}`,
  quiz: [
    { q: 'How many semitones are in a minor 3rd?', o: ['2', '3', '4'], a: 1, why: 'Minor 3rd = 3 semitones; major 3rd = 4.' },
    { q: 'Which interval is the power chord (root + ?) made of?', o: ['Perfect 5th', 'Major 3rd', 'Tritone'], a: 0, why: 'Root + P5 (+ octave).' },
    { q: 'The formula 1 b3 4 5 b7 belongs to which scale?', o: ['Major scale', 'Minor pentatonic', 'Blues scale'], a: 1, why: 'That is the minor pentatonic scale.' }]
});

CHAPTERS.push({
  id: 5, icon: '🎼', title: 'The Major Scale', mins: 35,
  lead: 'The major scale is the ruler of Western music: every other scale and chord is described by comparing it with the major scale. It is also the do-re-mi you already know by heart.',
  goals: ['Build a major scale from any note using the pattern W-W-H-W-W-W-H', 'Number the notes of a scale 1 to 7', 'Play a major scale in one position on the neck'],
  yt: ['major scale guitar explained beginners', 'how to build a major scale formula'],
  body: `
<h3>What is a scale?</h3>
<p>A ${T('scale', 'A set of notes arranged from low to high within an octave, which a song or solo is built from.')} is a family of notes that sound good together. A song in a key uses mostly the notes of that key\'s scale, and a solo works the same way. Choose notes from the right scale, and almost everything you play will "fit".</p>
<h3>The major-scale recipe</h3>
<p>The major scale is built with a pattern of whole steps (W = 2 frets) and half steps (H = 1 fret):</p>
${EX('W  W  H  W  W  W  H\n\nStart on C:   C -W- D -W- E -H- F -W- G -W- A -W- B -H- C\nNotes:        C  D  E  F  G  A  B  C   (no sharps or flats)')}
<p>That one recipe works from <em>any</em> starting note. Start on G and follow W W H W W W H, and you must raise the 7th note to F# to keep the pattern: <b>${NOTES('G', 'major')}</b>. Start on D: <b>${NOTES('D', 'major')}</b>. Start on A: <b>${NOTES('A', 'major')}</b>.</p>
${TRY('<p>On the low E string, start at fret 8 (the note C) and play: 8, 10, 12, 13, 15, 17, 19, 20. That is W W H W W W H, and it is a C major scale on a single string.</p>' + TAB('E8 E10 E12 E13 E15 E17 E19 E20', 'C major on one string. Say the note names: C D E F G A B C.'))}

<h3>Scale degrees and sound</h3>
<p>The seven notes are numbered <b>1 to 7</b> (the "scale degrees") and the 8th is the root again. Each has a feel: 1 is "home", 5 is strong and stable, 7 (the ${T('leading note', 'The 7th degree, a semitone below the root, which pulls strongly up to it.')}) is tense and pulls upward to the root. Play 1-2-3-4-5-6-7 and stop: you will feel the music wants to continue to the octave.</p>
${EX('Degree:    1    2    3    4    5    6    7    8\nSing:     Do   Re   Mi   Fa   Sol  La   Ti   Do\nC major:   C    D    E    F    G    A    B    C\nG major:   G    A    B    C    D    E    F#   G')}

<h3>The major scale on the fretboard</h3>
<p>On guitar, a seven-note scale is usually played with <b>three notes per string</b>. This is called a position. Here is G major (root on the low E at fret 3). The seven positions of the scale are all just ways of covering the same notes.</p>
${FB({ t: 'pos', root: 'G', scale: 'major', i: 0, label: 'degree' }, 'G major, position 1 (labels show the scale degree). Orange dots = the root G. Click a note to hear it; use the Scale Lab for all seven positions and other keys.')}

<h3>Why it matters</h3>
<p>Chords are stacked from this scale (Chapter 10); the minor scale, the modes and the pentatonic scales are all described by how they differ from it. A major scale also tells you the notes that are "in the key", which is what lets you improvise.</p>
${WHY('<p>The major pentatonic is just the major scale with two notes removed (the 4th and 7th). The natural minor scale is the major scale started on its 6th note. If you understand the major scale, the rest of music theory is much easier.</p>')}
${KEY('<ul><li>Major scale = W W H W W W H.</li><li>Seven notes, numbered 1-7.</li><li>On guitar: 3 notes per string positions.</li></ul>')}`,
  quiz: [
    { q: 'What is the major scale pattern?', o: ['W W H W W W H', 'W H W W H W W', 'H W W H W W W'], a: 0, why: 'W W H W W W H (whole, whole, half, whole, whole, whole, half).' },
    { q: 'Which note do you add to G major that is not in C major?', o: ['F#', 'Bb', 'C#'], a: 0, why: 'G major has one sharp: F#.' },
    { q: 'The 7th degree of a scale is called...', o: ['The dominant', 'The leading note', 'The octave'], a: 1, why: 'It sits a semitone below the root and pulls up to it.' }]
});

CHAPTERS.push({
  id: 6, icon: '🧭', title: 'Keys, Minor Scales & the Circle of Fifths', mins: 40,
  lead: 'A key is a home base. Learn what a key is, how a minor key relates to a major one, and how the circle of fifths gives you every key at a glance. This is how you work out which notes will sound good.',
  goals: ['Explain what a key is and what the tonic is', 'Build the natural minor scale and find a relative minor', 'Use the circle of fifths to find sharps, flats and relative keys'],
  yt: ['circle of fifths explained for guitar', 'relative minor major guitar explained'],
  body: `
<h3>What is a key?</h3>
<p>A ${T('key', 'The home base of a piece of music: a scale and the chords built from it.')} is the group of notes and chords a song is built around, and one note is "home": the ${T('tonic', 'The home note of a key (degree 1).')}. When a song ends it usually lands on the tonic and feels finished. "Key of A minor" means the home note is A and the notes of A minor are used.</p>

<h3>The natural minor scale</h3>
<p>Take the major scale and flatten the 3rd, 6th and 7th notes and you get the ${T('natural minor scale', 'The 7-note minor scale: 1 2 b3 4 5 b6 b7.')}: <b>1 2 b3 4 5 b6 b7</b>. The step pattern is W H W W H W W. It sounds sad, serious or powerful.</p>
${EX('A natural minor:   ' + NOTES('A', 'naturalMinor') + '\nA major:           ' + NOTES('A', 'major') + '\n\nCompare: A major has C#, F#, G#.  A minor has C, F, G (the "flat" versions).')}

<h3>Relative major and minor: the same notes</h3>
<p>Play the notes of C major starting from A instead of C: A B C D E F G. That is A natural minor. C major and A minor share the same seven notes. They are ${T('relative keys', 'A major key and the minor key that share the same notes.')}. The minor home note is the <b>6th degree</b> of the major scale, which is always <b>3 frets below</b> the major root.</p>
${TABLE(['Major key', 'Relative minor', 'Sharps / flats'], [
  ['C', 'A minor', 'none'], ['G', 'E minor', 'F#'], ['D', 'B minor', 'F# C#'], ['A', 'F# minor', 'F# C# G#'], ['E', 'C# minor', 'F# C# G# D#'],
  ['F', 'D minor', 'Bb'], ['Bb', 'G minor', 'Bb Eb'], ['Eb', 'C minor', 'Bb Eb Ab']])}
${WHY('<p>This is why <b>A minor pentatonic and C major pentatonic are the same five notes</b>. Same frets, same shape. Whether it sounds minor or major depends on which note you treat as home, and which chords are underneath. The whole pentatonic system rests on this idea.</p>')}

<h3>The circle of fifths</h3>
<p>The circle of fifths arranges the 12 keys in a circle: moving clockwise goes up a perfect 5th (C &rarr; G &rarr; D &rarr; A ...), and each step adds one sharp. Going counter-clockwise goes up a 4th (C &rarr; F &rarr; Bb ...) and adds one flat. The inner ring shows each key\'s relative minor.</p>
${FB({ t: 'circle' }, 'The circle of fifths. Gold = major keys, blue = relative minor, grey in the middle = number of sharps or flats.')}
<ul>
<li><b>Neighbours are related keys</b> (they share all but one note). A solo in G can borrow chords from C and D.</li>
<li>The three major chords of a key (I, IV, V) are a key and its two neighbours on the circle: in G they are G, C and D.</li>
<li>Sharps get added in the order <b>F C G D A E B</b>; flats in the order <b>B E A D G C F</b>.</li>
</ul>

<h3>Finding the key of a song</h3>
<p>Play along by ear: find the note that feels like home (the one that feels like an ending, the first or last chord). Check whether the chord on it sounds major (happy) or minor (sad). Then use that key\'s pentatonic scale to solo.</p>
${TRY('<p>Put on your favourite song. Listen to the last chord of the verse. Hum a low note over it until you find one that "fits" (the root). Find it on your low E string, and play the minor pentatonic from there. If it sounds sour, try the major pentatonic instead.</p>')}
${KEY('<ul><li>Natural minor = 1 2 b3 4 5 b6 b7.</li><li>Relative minor = 3 frets below the major root (6th degree).</li><li>Circle of fifths: clockwise = one more sharp.</li></ul>')}`,
  quiz: [
    { q: 'What is the relative minor of C major?', o: ['E minor', 'A minor', 'D minor'], a: 1, why: 'The 6th degree of C major is A. A minor shares all the notes of C major.' },
    { q: 'Going clockwise on the circle of fifths from G, which key do you reach?', o: ['D', 'C', 'A'], a: 0, why: 'G -> D -> A: each step is a perfect 5th up.' },
    { q: 'Which notes differ between A major and A natural minor?', o: ['The 3rd, 6th and 7th', 'Only the 3rd', 'The 2nd and 4th'], a: 0, why: 'Minor flattens the 3rd, 6th and 7th.' }]
});
