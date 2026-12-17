/* Theory chapters 7-12: the lead-guitar toolkit. */

CHAPTERS.push({
  id: 7, icon: '🔥', title: 'Pentatonic Scales', mins: 45,
  lead: 'Five notes. The most used scale in rock, blues, metal and country. This chapter explains what it is, why it works, and gives you all five shapes so you can play it anywhere on the neck and in any key.',
  goals: ['Explain what a pentatonic scale is and why it is "safe"', 'Play all five minor pentatonic boxes and know where the roots are', 'Move the shapes to other keys and use the major pentatonic'],
  yt: ['minor pentatonic scale five positions guitar', 'major and minor pentatonic relationship guitar'],
  body: `
<h3>Penta = five</h3>
<p>"${T('Pentatonic', 'A scale with five notes per octave.')}" means five notes. The A natural minor scale has seven notes (A B C D E F G). Remove the two that clash most (the 2nd, B, and the b6, F) and you are left with <b>A C D E G</b>: the ${T('minor pentatonic scale', 'The five-note scale 1 b3 4 5 b7.')}. With no half-steps between any two notes, there are no "sour" notes, which is why it is the perfect first scale to solo with.</p>
${EX('Formula:   1   b3   4   5   b7\nA minor:   A   C    D   E   G\nE minor:   E   G    A   B   D\nG minor:   G   Bb   C   D   F')}

<h3>Box 1: where it all starts</h3>
<p>Each string has just two notes in the pentatonic, so the scale looks like a compact box. Box 1 has the root on the low E string. In the key of A, that is fret 5.</p>
${FB({ t: 'pos', root: 'A', scale: 'minorPent', i: 0, label: 'name', play: true }, 'A minor pentatonic, Box 1 (frets 5-8). Orange dots are A, the root. Use the Play button to hear it.')}
<p><b>Fingering:</b> index finger on fret 5, ring finger on fret 7, pinky on fret 8. On the strings with frets 5 and 8 use index + pinky; on strings with 5 and 7 use index + ring. Keep the hand still and let the fingers move.</p>
${TAB('E5 E8 A5 A7 D5 D7 G5 G7 B5 B8 e5 e8', 'Ascending Box 1, one note per beat. Come back down in reverse.')}
<p><b>Roots in Box 1:</b> low E fret 5, D string fret 7, high e fret 5. Always know where the roots are: they are your "home" notes, and you will end most phrases on one.</p>

<h3>The five boxes</h3>
<p>One pentatonic scale makes five interlocking boxes up the neck. The top frets of one box are the bottom frets of the next, like overlapping tiles, so you can slide from box to box. In A minor:</p>
${FB({ t: 'pos', root: 'A', scale: 'minorPent', i: 1, label: 'degree' }, 'Box 2 (frets 7-10). Labels show the scale degree: 1 = root, b3, 4, 5, b7.')}
${FB({ t: 'pos', root: 'A', scale: 'minorPent', i: 2, label: 'degree' }, 'Box 3 (frets 9-13).')}
${FB({ t: 'pos', root: 'A', scale: 'minorPent', i: 3, label: 'degree' }, 'Box 4 (frets 12-15).')}
${FB({ t: 'pos', root: 'A', scale: 'minorPent', i: 4, label: 'degree' }, 'Box 5 (frets 14-17). After this, Box 1 repeats an octave higher at frets 17-20.')}
${FB({ t: 'neck', root: 'A', scale: 'minorPent', lo: 0, hi: 17, label: 'name' }, 'All five boxes together: the whole neck of A minor pentatonic. It is one scale, not five.')}
${TRY('<p>Learn one box per week or two. For each: (1) play it slowly up and down, (2) find and play every root, (3) play it without looking, (4) join it to the previous box with a slide. Use the Scale Lab for diagrams and the Practice page for tabs.</p>')}

<h3>Other keys: slide the shape</h3>
<p>The shape never changes, only its position does. To move Box 1 to a new key, put its lowest note (the root) on the low E string where the new root is. Use the note names from Chapter 2:</p>
${TABLE(['Key', 'Fret of root on low E', 'Box 1 sits at frets'], [['E', '0 (or 12)', '0-3'], ['F', '1', '1-4'], ['G', '3', '3-6'], ['A', '5', '5-8'], ['B', '7', '7-10'], ['C', '8', '8-11'], ['D', '10', '10-13']])}

<h3>Major pentatonic and the relative trick</h3>
<p>The major pentatonic is <b>1 2 3 5 6</b>: it sounds bright and sweet. And here is the secret: <b>A minor pentatonic and C major pentatonic have the same five notes</b> (A C D E G = C D E G A). The same shape, played from a different "home" note.</p>
${FB({ t: 'neck', root: 'C', scale: 'majorPent', lo: 3, hi: 10, label: 'name' }, 'C major pentatonic in the same frets as A minor Box 1 and Box 2. Orange = C. Same dots, different home.')}
<p>So to play major pentatonic, find the minor shape that is <b>3 frets lower</b> than your root. For C major, use the A minor shape; for A major use the F# minor shape (fret 2). To play major over a major chord, make the major root your target. Over a minor chord, make the minor root your target.</p>
${WHY('<p>Almost every rock and blues solo is a mix of the minor pentatonic, the major pentatonic and a few extra notes. Master these two and you can improvise with a band in months, not years.</p>')}
${WARN('<p>The most common beginner mistake: "up and down" playing. Practise ending phrases on the root, skipping notes, repeating notes and leaving gaps, rather than always running the box from bottom to top.</p>')}`,
  quiz: [
    { q: 'Which notes make up A minor pentatonic?', o: ['A C D E G', 'A B C D E', 'A C# D E F#'], a: 0, why: 'Formula 1 b3 4 5 b7 in the key of A.' },
    { q: 'You want to play G minor pentatonic Box 1. On which fret of the low E string do you start?', o: ['Fret 3', 'Fret 5', 'Fret 7'], a: 0, why: 'G is at fret 3 of the low E string.' },
    { q: 'Which major pentatonic uses exactly the same notes as A minor pentatonic?', o: ['A major', 'C major', 'E major'], a: 1, why: 'C major pentatonic = C D E G A, the same notes as A C D E G.' }]
});

CHAPTERS.push({
  id: 8, icon: '🎷', title: 'The Blues', mins: 40,
  lead: 'The blues is the foundation of rock guitar. It has one scale trick (the blue note), one famous chord pattern (the 12-bar blues) and one feeling (the shuffle). Learn all three and you can jam with almost anyone.',
  goals: ['Add the blue note to the minor pentatonic scale', 'Know the 12-bar blues form and its three chords', 'Understand why the major and minor sounds are mixed in the blues'],
  yt: ['12 bar blues for guitar beginners lead and rhythm', 'blues scale blue note explained guitar'],
  body: `
<h3>The blues scale and the blue note</h3>
<p>Add one note to the minor pentatonic and you have the ${T('blues scale', 'Minor pentatonic with an added flat 5 (the blue note).')}: <b>1 b3 4 b5 5 b7</b>. In A: <b>${NOTES('A', 'minorBlues')}</b>. The added note, Eb, is the ${T('blue note', 'The flat 5th added to the minor pentatonic, which gives blues its tension.')}. It sits between the 4th (D) and the 5th (E): a little step of tension that wants to resolve.</p>
${FB({ t: 'pos', root: 'A', scale: 'minorBlues', i: 0, label: 'name' }, 'A blues scale, Box 1. The purple dots are the blue note (Eb): A string fret 6 and G string fret 8.')}
<p>Use it as a <b>passing note</b>: walk or slide through it and land on D or E. Do not hang on it.</p>
${TAB('A5 A6 A7 D7 D5 A7 A6 A5', 'The "blues crawl": the 6 is the blue note. Play it slowly and listen to the tension and release.')}

<h3>The 12-bar blues</h3>
<p>The ${T('12-bar blues', 'The most common chord pattern in blues and rock: twelve bars using the I, IV and V chords.')} is a chord progression 12 bars long, then it repeats. It uses three chords built on the 1st (I), 4th (IV) and 5th (V) notes of the key. In A those are <b>A7, D7 and E7</b>.</p>
${TABLE(['Bar', '1', '2', '3', '4'], [['Bars 1-4', 'A7 (I)', 'A7', 'A7', 'A7'], ['Bars 5-8', 'D7 (IV)', 'D7', 'A7 (I)', 'A7'], ['Bars 9-12', 'E7 (V)', 'D7 (IV)', 'A7 (I)', 'E7 (V)']])}
<p>The chord in bar 12 is the ${T('turnaround', 'A passage at the end of a chorus that leads back to the start.')}: it sets up the start of the next lap. Some players play D7 in bar 2 (the "quick change"), which also works.</p>
<p>Because the pattern is the same in every key, learn it as numbers: <b>I I I I | IV IV I I | V IV I V</b>. In G: G7 G7 G7 G7 | C7 C7 G7 G7 | D7 C7 G7 D7. In E: E7, A7, B7.</p>
<h4>The three chords (low to high strings, x = do not play)</h4>
${EX('A7:  x 0 2 0 2 0       D7:  x x 0 2 1 2       E7:  0 2 0 1 0 0')}
<p>A <b>${T('7th chord', 'A chord with an added flat 7th note, which sounds bluesy and unresolved.')}</b> (also called a dominant 7th) is a normal major chord with a flat 7th added: A7 = A C# E G. That extra note (G) gives it a bluesy, unresolved flavour and is in the minor pentatonic scale as the b7.</p>

<h3>The shuffle</h3>
<p>Most 12-bar blues use the triplet shuffle from Chapter 1: long-short, long-short. Practise it with the "12-bar blues (shuffle)" backing track on the Practice page. Tap your foot and count 4 bars at a time.</p>

<h3>Why does minor pentatonic work over a major (7) chord?</h3>
<p>Over A7 the chord has a C# (the major 3rd) and your scale has a C natural (the minor 3rd). They clash by a semitone, and blues players <em>love</em> that clash: it is the sound of the blues. To make it sound even more bluesy, bend the C up a tiny bit towards C# (a "blue third"). For a sweeter, happier sound, switch to the major pentatonic (A B C# E F#) for a few bars.</p>
${KEY('<ul><li>Blues scale = minor pentatonic + blue note (b5).</li><li>12 bars: I I I I | IV IV I I | V IV I V.</li><li>The minor/major clash is the secret of the sound.</li></ul>')}

<h3>The minor blues</h3>
<p>A minor-key version: <b>i7 i7 i7 i7 | iv7 iv7 i7 i7 | bVI7 V7 i7 V7</b>. In A minor: Am7, Dm7, F7, E7. The minor pentatonic fits perfectly and the blues scale is its natural partner. Practise with the "slow minor blues" track.</p>
${WHY('<p>If you can play a 12-bar blues you can join most jam sessions and understand thousands of songs. It is also an easy way to practise changing chords and making a solo "follow" them.</p>')}
${TRY('<p>Put on the 12-bar shuffle in A at 80 BPM. Count the bars aloud ("1-2-3-4, 2-2-3-4 ..."). Play only the note A for one chorus, hitting it on the beat. Then play only A and C. Then add D, E and G. Then add the blue note.</p>')}`,
  quiz: [
    { q: 'Which note is the blue note in A blues?', o: ['Eb', 'F#', 'B'], a: 0, why: 'The flat 5th of A is Eb.' },
    { q: 'What are the three chords of a 12-bar blues in G?', o: ['G7, C7, D7', 'G, Am, D', 'G7, F7, C7'], a: 0, why: 'I, IV, V = G7, C7, D7.' },
    { q: 'What do you do with the blue note?', o: ['Hold it for a long time', 'Pass through it and resolve', 'Never play it'], a: 1, why: 'Use it as a passing tone, and land on D or E.' }]
});

CHAPTERS.push({
  id: 9, icon: '🎚️', title: 'Expression Techniques', mins: 45,
  lead: 'Notes are the words; techniques are the voice. Bends, vibrato, slides and the rest are what make a guitar "talk". This chapter explains each technique, how to do it and how to practise it without hurting yourself.',
  goals: ['Play clean hammer-ons, pull-offs and slides', 'Bend a string accurately to a target pitch', 'Add vibrato, palm-muting and harmonics'],
  yt: ['guitar string bending in tune tutorial', 'guitar vibrato lesson'],
  body: `
<h3>Hammer-ons and pull-offs (legato)</h3>
<p>${T('Legato', 'Smoothly connected notes. On guitar, notes sounded without picking each one.')} means notes connected smoothly, with the fretting hand doing the work. A <b>hammer-on</b> (h) strikes a finger onto a higher fret while the string is still ringing. A <b>pull-off</b> (p) flicks a finger away, plucking the string so the lower note sounds.</p>
${TAB('G5h7p5 G5h7p5 D5h7p5 D5h7p5', 'Hammer-on then pull-off on each string. Make the three notes equal in volume.')}
<ul><li>Hammer from above, using the fingertip, with a quick firm motion.</li><li>Pull off with a small sideways flick, down toward the floor.</li><li>If the notes are weak, check that your finger is close to the fret wire and slow down.</li></ul>

<h3>Slides</h3>
<p>Keep the pressure and let your finger glide along the string to a new fret. Slides can be quick (a connecting move between notes) or slow and long (a sliding into a note from below). Remember where you will land and use your eyes.</p>
${TAB('A5/7 D7\\5 e5/8~ e5', 'Slide up and down, then slide into a note and add vibrato.')}

<h3>Bends: the most expressive technique</h3>
<p>Push (or pull) the string sideways to raise the pitch. The size of the bend is described in steps:</p>
${TABLE(['Bend', 'Frets of pitch', 'Example', 'Used for'], [['Quarter / blue bend', 'a hair', 'C toward C# (the blue third)', 'Subtle bluesy colour'], ['Half step', '1', 'E up to F', 'Tense, moody'], ['Whole step', '2', 'G up to A (fret 8 to 10)', 'The most common bend'], ['1½ steps', '3', 'A up to C', 'Big, rock sound'], ['2 steps', '4', 'Top-of-the-neck', 'Screaming']])}
<h4>How to bend in tune</h4>
<ol><li>Use the <b>ring finger</b> on the note to bend and put the index and middle fingers on the same string behind it for support.</li><li>Wrap the thumb over the top of the neck for leverage on thick strings. Rotate the whole forearm rather than just squeezing the fingers.</li><li>First play the <b>target note</b> (for example fret 10), then bend the lower note until it matches. Train your ear.</li><li>Bend the thin strings up toward the ceiling; thick strings can be pulled down toward the floor to avoid pushing a string off the neck.</li><li>Release slowly and in control. Your fretting hand and picking hand should both keep the tempo.</li></ol>
${TAB('B8b10 B8b10r8 e5b8 e5b8r5', 'Whole-step bend, bend and release, then a 1½ step bend.')}
${WARN('<p>Bending takes finger strength. Start with 5-minute sessions and thin strings (.009-.010 gauge). Stop if you feel pain in your finger joints, wrist or elbow.</p>')}

<h3>Vibrato</h3>
<p>Vibrato is a small, regular wobble in pitch that makes a long note sing. The classic approach is to rock the string up and down with a wrist rotation (like turning a doorknob), keeping the finger on the string. Players have very different vibratos, from B.B. King's quick, shaking "butterfly" vibrato to the wide, slow, singing vibrato of David Gilmour. Copy the ones you love. Try to hold a long note for four beats and keep the vibrato steady. Practise with the ${T('metronome', 'A device that clicks at a steady tempo.')} so the wobble is rhythmic.</p>

<h3>Palm muting and muting</h3>
<p>Rest the edge of your picking hand lightly on the strings near the bridge to get a tight, dry "chugging" sound. Muting is also essential for clean lead playing at higher gain: use the fingers of the fretting hand and the side of the picking hand to silence strings you are not playing, otherwise they will ring and buzz.</p>

<h3>Harmonics</h3>
<ul><li><b>Natural harmonics:</b> touch a string lightly directly over the 12th fret wire (not pressing down), pick, then lift off: a bell-like note. Also at the 7th and 5th fret.</li><li><b>Pinch (squeal) harmonics:</b> after picking, touch the string with the thumb edge. They give the famous screaming note in rock and blues solos.</li></ul>

<h3>Tapping and the whammy bar</h3>
<p>${T('Tapping', 'Hammering notes onto the fretboard with a picking-hand finger.')} uses a picking-hand finger to hammer a note high on the neck and pull off to notes fretted with the other hand (the Practice page has a first tapping pattern). A tremolo ("whammy") bar bends the whole string set up or down. Both are advanced, but you can start experimenting in Month 9.</p>
${WHY('<p>Two guitarists can play exactly the same notes and sound completely different. Bends, vibrato and timing are most of the difference. Spend time on them every day.</p>')}`,
  quiz: [
    { q: 'You want to bend fret 8 up a whole step. Which note should the bent note sound like?', o: ['Fret 9', 'Fret 10', 'Fret 12'], a: 1, why: 'A whole step is two frets higher.' },
    { q: 'Which finger usually does the bending?', o: ['Index', 'Ring (supported by others)', 'Pinky'], a: 1, why: 'Use the ring finger with the index and middle behind it for support.' },
    { q: 'How do you play a pull-off?', o: ['Pick the string twice', 'Flick the finger away so the lower note sounds', 'Slide up'], a: 1, why: 'The finger pulls the string slightly as it leaves.' }]
});

CHAPTERS.push({
  id: 10, icon: '🎹', title: 'Chords for Lead Players', mins: 45,
  lead: 'Lead guitar always happens on top of chords. If you can read a chord chart and know what the chords are made of, you will always know what to play, and why it sounds good.',
  goals: ['Build major, minor and seventh chords from the scale', 'Name the chords of a major and a minor key with Roman numerals', 'Recognise the common progressions in rock and blues'],
  yt: ['diatonic chords major scale roman numerals guitar', 'chord progressions explained for lead guitar players'],
  body: `
<h3>What is a chord?</h3>
<p>A ${T('chord', 'Three or more different notes sounded together.')} is three or more notes played together. The simplest, the ${T('triad', 'A three-note chord built by stacking two 3rds.')}, is built by taking every other note of a scale: <b>1-3-5</b>.</p>
${TABLE(['Chord', 'Formula', 'Example (C)', 'Sound'], [['Major', '1 3 5', 'C E G', 'Bright, happy'], ['Minor', '1 b3 5', 'C Eb G', 'Dark, sad'], ['Diminished', '1 b3 b5', 'C Eb Gb', 'Tense'], ['Augmented', '1 3 #5', 'C E G#', 'Strange, dreamy'], ['Dominant 7th', '1 3 5 b7', 'C E G Bb', 'Bluesy, wants to move'], ['Major 7th', '1 3 5 7', 'C E G B', 'Smooth, jazzy'], ['Minor 7th', '1 b3 5 b7', 'C Eb G Bb', 'Mellow, soulful']])}
<p>The <b>3rd</b> is the note that decides if a chord is major or minor. When you solo, aiming for the 3rd of the current chord is the clearest way to "spell out" the harmony.</p>

<h3>Chords of a key (diatonic chords)</h3>
<p>Build a triad on each note of the major scale using only notes of the scale and you get seven chords. In a major key they are always: <b>major, minor, minor, major, major, minor, diminished</b>.</p>
${TABLE(['Degree', 'I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], [['C major', 'C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bdim'], ['G major', 'G', 'Am', 'Bm', 'C', 'D', 'Em', 'F#dim'], ['A major', 'A', 'Bm', 'C#m', 'D', 'E', 'F#m', 'G#dim']])}
<p>Roman numerals describe a chord's position in the key. Uppercase = major, lowercase = minor, ° = diminished. They let you talk about a progression in any key. "I-IV-V" in G is G-C-D; in A it is A-D-E.</p>

<h3>The jobs chords do</h3>
<ul><li><b>Tonic (I, vi):</b> home. Stable and finished.</li><li><b>Subdominant (IV, ii):</b> away from home. Gentle movement.</li><li><b>Dominant (V, vii°):</b> tension. Strongly wants to go back to I.</li></ul>
<p>Most songs travel <b>home &rarr; away &rarr; tension &rarr; home</b>. When you solo you can follow that story: relaxed on I, more adventurous on V.</p>

<h3>Progressions you will meet everywhere</h3>
${TABLE(['Name', 'Numerals', 'In A', 'Style'], [['Three-chord rock', 'I - IV - V', 'A - D - E', 'Rock and roll, blues'], ['12-bar blues', 'I7 I7 I7 I7 | IV7 IV7 I7 I7 | V7 IV7 I7 V7', 'A7 ... D7 ... E7 D7 A7 E7', 'Blues'], ['Pop / rock', 'I - V - vi - IV', 'A - E - F#m - D', 'Pop, rock'], ['Minor rock', 'i - bVII - bVI - bVII', 'Am - G - F - G', 'Classic rock'], ['Epic minor', 'i - bVII - bVI - V', 'Am - G - F - E', 'Rock, flamenco'], ['Jazz cadence', 'ii - V - I', 'Bm - E7 - A', 'Jazz']])}

<h3>Basic chord shapes (strings low E to high e, x = muted)</h3>
${EX('A    x 0 2 2 2 0     Am   x 0 2 2 1 0     A7   x 0 2 0 2 0\nD    x x 0 2 3 2     Dm   x x 0 2 3 1     D7   x x 0 2 1 2\nE    0 2 2 1 0 0     Em   0 2 2 0 0 0     E7   0 2 0 1 0 0\nG    3 2 0 0 0 3     C    x 3 2 0 1 0     F    1 3 3 2 1 1')}
<p>A <b>power chord</b> (written A5) is just the root and the 5th: for A, play the low E string fret 5 and the A string fret 7. It has no 3rd, so it is neither major nor minor, which is why it works in every rock song.</p>
${WHY('<p>The chord underneath tells you which scale to use. Minor chord or minor key: minor pentatonic. Major chord or major key: major pentatonic. Dominant 7th chord: minor pentatonic with the blue note, or the Mixolydian mode. You will get more precise in later chapters.</p>')}
${TRY('<p>Play the progression A - D - E (open chords) four strums per chord. Then loop the "Major rock" backing track from the Practice page and solo over it using A major pentatonic. Compare with the "Minor rock vamp" and A minor pentatonic.</p>')}`,
  quiz: [
    { q: 'What is the formula for a minor triad?', o: ['1 3 5', '1 b3 5', '1 b3 b5'], a: 1, why: 'Minor = 1, flat 3, 5.' },
    { q: 'In the key of G major, what is the V chord?', o: ['C', 'D', 'Em'], a: 1, why: 'G A B C D: the 5th note is D, so V = D.' },
    { q: 'What is a power chord?', o: ['Root + 5th', 'Root + 3rd + 5th', 'Root + 7th'], a: 0, why: 'No 3rd, so it is neither major nor minor.' }]
});

CHAPTERS.push({
  id: 11, icon: '🗣️', title: 'Phrasing & Melody', mins: 45,
  lead: 'Phrasing is what separates "playing scales" from "playing music". It is how you shape notes into sentences with a beginning, a middle and an ending. Even the simplest notes can say something if you phrase them well.',
  goals: ['Build phrases from a rhythm first, then notes', 'Use repetition, variation and call-and-response', 'End phrases on stable notes and leave space'],
  yt: ['guitar phrasing for beginners solo', 'how to play melodic guitar solos pentatonic'],
  body: `
<h3>Think like a singer</h3>
<p>A ${T('phrase', 'A short musical sentence, like a line of a song.')} is a musical sentence. A singer cannot sing without breathing, so singers leave gaps. A guitarist can play non-stop, which is exactly the trap: endless streams of notes sound like exercises. The cure:</p>
<ol><li><b>Sing (or hum) your phrase first</b>, then find it on the guitar.</li><li><b>Leave space</b> after each phrase: one beat, two beats, even a bar.</li><li><b>Play fewer notes</b> than you think you need, and make each one count.</li></ol>

<h3>Rhythm first</h3>
<p>Choose a rhythm: clap it. Then pick notes. A boring rhythm cannot be saved by clever notes; a great rhythm can carry just one note. For example:</p>
<pre class="tab">Count:   1   &amp;   2   &amp;   3   &amp;   4   &amp;
Phrase:  X       X   X       X   X       .   .
         (long)  (short short) (long) (short short) (rest)</pre>
${TRY('<p>Play the root note of your scale in this rhythm over a backing track. Then change only the pitch of the notes and keep the rhythm. Notice how it still feels like the "same" phrase.</p>')}

<h3>Notes have gravity: stable and unstable</h3>
<p>In A minor pentatonic, some notes feel like resting places and some feel like they want to move:</p>
${TABLE(['Note', 'Degree', 'Feel', 'Use'], [['A', '1 (root)', 'Home, fully at rest', 'Finish phrases here'], ['C', 'b3', 'Stable, sad', 'A good landing note'], ['E', '5', 'Stable, strong', 'A good landing note'], ['D', '4', 'Leans to C or E', 'Passing note, a mild tension'], ['G', 'b7', 'Leans to A', 'Passing note; makes you want the root']])}
<p>A phrase that ends on D or G sounds <b>unfinished</b> (a question). A phrase that ends on A, C or E sounds <b>finished</b> (an answer).</p>

<h3>Call and response</h3>
<p>Play a phrase that ends on an unstable note (the "question"), pause, then play a second phrase that ends on the root (the "answer").</p>
${TAB('e5 e8 B5 G7 A5', 'The question: ends on D (A string, fret 5), which wants to move.')}
${TAB('G5 D7 D5 A7 E5', 'The answer: ends on the low A (low E string, fret 5): finished.')}

<h3>Repetition and variation</h3>
<p>Repeat a short idea (a ${T('motif', 'A short musical idea that is repeated and developed.')}), then change it slightly: move it to another string, change the last note, stretch the rhythm, or play it higher. Repetition makes the listener recognise it; variation keeps it interesting. Many of the greatest solos are built from just one or two ideas.</p>
${TAB('B5 G7 G5 | B5 G7 D7 | B8 G7 G5', 'One motif (B5 G7), repeated three times with different endings.')}

<h3>Dynamics and tone</h3>
<ul><li><b>Dynamics</b>: play soft and loud. A phrase that starts quietly and builds will always get attention.</li><li><b>Attack</b>: pick near the bridge for a sharp sound and near the neck for a warm one.</li><li><b>Vibrato and bends</b> on the important notes, plain notes for the rest.</li></ul>

<h3>Building your vocabulary</h3>
<p>Learn licks (short ready-made phrases) from records, then change them: change the rhythm, the starting note, the last note, and play them in all five boxes. A vocabulary of 20 licks that you can change at will is a real "language".</p>
${WHY('<p>Phrasing is how audiences hear that you are a musician and not a typist. It is also the fastest way to improve your solos without learning anything new: use what you know, but phrase it better.</p>')}
${WARN('<p>The three phrasing killers: playing without stopping, playing the scale up and down, and ending on a random note. Fix all three and you will sound twice as good.</p>')}`,
  quiz: [
    { q: 'What should you do before you play a phrase on guitar?', o: ['Play it as fast as possible', 'Hum or sing it first', 'Check the tab'], a: 1, why: 'Singing makes phrases natural and gives them breathing room.' },
    { q: 'Which note makes a phrase sound finished in A minor pentatonic?', o: ['D', 'G', 'A'], a: 2, why: 'The root A is home.' },
    { q: 'What is a motif?', o: ['A chord', 'A short idea that is repeated and developed', 'A fast run'], a: 1, why: 'Great solos are often built from one or two motifs.' }]
});

CHAPTERS.push({
  id: 12, icon: '🗺️', title: 'Mapping the Neck', mins: 40,
  lead: 'Learn the neck as one connected map instead of separate boxes. This chapter shows you how pentatonic boxes, seven-note positions and chord shapes all fit together, and how to find any key in seconds.',
  goals: ['See the neck as repeating patterns', 'Use the CAGED system to link chords and scales', 'Navigate with roots, octaves and connecting notes'],
  yt: ['CAGED system explained guitar', 'connecting pentatonic boxes guitar'],
  body: `
<h3>Roots are your anchors</h3>
<p>Any scale on the neck is a pattern wrapped around its root notes. If you can find the roots, you can place the pattern. In A you can find roots at: low E fret 5 and 17, A string 0 and 12, D string 7, G string 2 and 14, B string 10, and high e fret 5 and 17.</p>
${FB({ t: 'note', name: 'A', lo: 0, hi: 17 }, 'Every A on the neck up to fret 17. Build your map from these anchors.')}

<h3>Linking the pentatonic boxes</h3>
<p>Neighbouring boxes share notes, and you can slide between them along any string:</p>
<ul><li>Box 1 to Box 2: on the high e string, 5-8 (Box 1) then 8-10 (Box 2). Slide from fret 8 up to 10.</li><li>Box 2 to Box 3: B string 8-10, then 10-13.</li><li>And so on through Box 5, which links back to Box 1 an octave higher.</li></ul>
${TAB('e5 e8 e10 B8 B10 G9 G12 e10 e12', 'A sample path: start low in Box 1 and travel across to Box 3 using shared notes.')}

<h3>Seven-note scales: three notes per string</h3>
<p>For the major and minor scales and the modes, the usual layout puts <b>three notes on each string</b>. There are seven positions, one starting on each scale degree. Each position is a "window" of five or six frets. The Scale Lab shows all of them for any key.</p>
${FB({ t: 'pos', root: 'A', scale: 'naturalMinor', i: 0, label: 'degree' }, 'A natural minor, position 1 (3 notes per string). Compare it with Box 1 of the pentatonic: the pentatonic notes sit inside it.')}

<h3>CAGED: five chord shapes, five boxes</h3>
<p>You already know the open chords C, A, G, E and D. Each can be moved up the neck as a barre chord, and the same five shapes cover the whole neck. In the key of A major, going up the neck from open, the shapes appear in the order A - G - E - D - C:</p>
${TABLE(['Shape', 'A major chord (low E to high e)', 'Where'], [['A shape', 'x 0 2 2 2 0', 'Open'], ['G shape', '5 4 2 2 2 5', 'Frets 2-5'], ['E shape', '5 7 7 6 5 5', 'Fret 5 barre'], ['D shape', 'x x 7 9 10 9', 'Frets 7-10'], ['C shape', 'x 12 11 9 10 9', 'Frets 9-12']])}
<p>Each chord shape "lines up" with one pentatonic box: the box that holds the same notes. When you know where the chord is, you know where the box is: the E shape at fret 5 sits right inside Box 1; the D shape at frets 7-10 inside Box 2, and so on. Playing a lick from inside the current chord shape, and then adding chord tones, is how guitarists "see" harmony.</p>

<h3>Moving to a new key quickly</h3>
<ol><li>Find the root on the low E string (and on the A string).</li><li>Place Box 1 there (low E root), and the major-pentatonic equivalent 3 frets below.</li><li>Use roots and octaves to find the other boxes.</li></ol>
${TRY('<p>Take a lick you know in A (Box 1) and play it in G (Box 1 two frets lower), then in E and C. Then play it in Box 2 of A. This is how one lick becomes forty.</p>')}
${KEY('<ul><li>Roots are anchors; octave shapes are the glue.</li><li>Pentatonic: 5 boxes. Seven-note scales: 7 positions of 3 notes per string.</li><li>CAGED links chord shapes to scale shapes.</li></ul>')}`,
  quiz: [
    { q: 'How many notes per string are used in the standard layout of a seven-note scale?', o: ['2', '3', '4'], a: 1, why: '3 notes per string gives seven positions.' },
    { q: 'What does CAGED stand for?', o: ['Five chord shapes: C A G E D', 'Five scales', 'Five picking patterns'], a: 0, why: 'The five open chord shapes that repeat up the neck.' },
    { q: 'Where is the E-shape A major barre chord?', o: ['Fret 5', 'Fret 7', 'Fret 9'], a: 0, why: 'The root A is at fret 5 of the low E string.' }]
});
