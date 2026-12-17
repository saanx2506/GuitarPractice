/* Theory chapters 13-18: going further. */

CHAPTERS.push({
  id: 13, icon: '🌓', title: 'Modes', mins: 50,
  lead: 'Modes sound mysterious but the idea is simple: the same seven notes, started from a different note, give a different flavour. Two of them (Dorian and Mixolydian) are all over rock and blues.',
  goals: ['Explain what a mode is and name the seven modes', 'Hear and use the characteristic note of each mode', 'Choose a mode to match a chord vamp'],
  yt: ['modes explained simply guitar dorian mixolydian', 'modes for rock guitar lesson'],
  body: `
<h3>The idea</h3>
<p>Take the C major scale: C D E F G A B. Now play the same seven notes but start on D and finish on the next D: D E F G A B C. It sounds different: darker, with a minor feel, because the home note (the tonic) has changed and so the pattern of steps around it has changed. That is a ${T('mode', 'A scale made by starting a parent scale from a different note.')}. This one is called D ${T('Dorian', 'The second mode of the major scale: minor with a natural 6th.')}.</p>
<p>There are seven modes of the major scale, one for each starting note:</p>
${TABLE(['Mode', 'Starts on degree', 'In C major', 'Compare to', 'Mood'], [
  ['Ionian', '1', 'C D E F G A B', '= major scale', 'Happy, bright'],
  ['Dorian', '2', 'D E F G A B C', 'Minor with a natural 6', 'Cool, funky, soulful'],
  ['Phrygian', '3', 'E F G A B C D', 'Minor with a flat 2', 'Dark, Spanish, metal'],
  ['Lydian', '4', 'F G A B C D E', 'Major with a sharp 4', 'Dreamy, floating'],
  ['Mixolydian', '5', 'G A B C D E F', 'Major with a flat 7', 'Bluesy, classic rock'],
  ['Aeolian', '6', 'A B C D E F G', '= natural minor', 'Sad, serious'],
  ['Locrian', '7', 'B C D E F G A', 'Minor with b2 and b5', 'Unstable (rarely used)']])}

<h3>Easier way to think: change one note</h3>
<p>Instead of thinking "second mode of a parent scale", compare each mode with the major or minor scale you already know. Starting on the <b>same root</b> (A):</p>
${TABLE(['Mode', 'Notes (root A)', 'The characteristic note'], [
  ['A Ionian (major)', NOTES('A', 'major'), '-'],
  ['A Dorian', NOTES('A', 'dorian'), 'natural 6 (F#)'],
  ['A Phrygian', NOTES('A', 'phrygian'), 'flat 2 (Bb)'],
  ['A Lydian', NOTES('A', 'lydian'), 'sharp 4 (D#)'],
  ['A Mixolydian', NOTES('A', 'mixolydian'), 'flat 7 (G)'],
  ['A Aeolian (minor)', NOTES('A', 'naturalMinor'), '-'],
  ['A Locrian', NOTES('A', 'locrian'), 'flat 2 and flat 5']])}
<p>The ${T('characteristic note', 'The note that makes a mode sound different from the plain major or minor scale.')} is where the magic is. Dorian is minor with a <em>bright</em> sixth. Mixolydian is major with a <em>bluesy</em> seventh. Lean on that note and the mode jumps out.</p>
${FB({ t: 'pos', root: 'A', scale: 'dorian', i: 0, label: 'degree' }, 'A Dorian, position 1. Look for the 6 (F#) in the diagram: that is the note that separates it from natural minor.')}
${FB({ t: 'pos', root: 'A', scale: 'mixolydian', i: 0, label: 'degree' }, 'A Mixolydian, position 1. The b7 (G) is the characteristic note.')}

<h3>Modes need chords</h3>
<p>A mode only sounds like a mode over the right chords. A scale on its own sounds like just a scale. Use a ${T('vamp', 'A short chord loop repeated over and over, used to improvise.')}: a short repeating chord pattern that stays on one chord or two, so your ear can hear the mode.</p>
${TABLE(['Mode', 'Vamp (in A)', 'Hear it in'], [
  ['Dorian', 'Am7 - D7', 'Funk, soul, "Oye Como Va"-style grooves'],
  ['Mixolydian', 'A - G - D (or A - G)', 'Classic rock and blues-rock'],
  ['Phrygian', 'Am - Bb', 'Metal, flamenco'],
  ['Lydian', 'Amaj7 - B (the major II chord)', 'Film music, floating melodies'],
  ['Aeolian', 'Am - G - F - G', 'Rock ballads, epic minor']])}

<h3>Which mode do I play?</h3>
<ol><li>Find the key centre: which chord feels like home?</li><li>Is the home chord major, minor or dominant 7?</li><li>Use this quick guide:</li></ol>
${TABLE(['Home chord / situation', 'First choice', 'Spice'], [
  ['Major chord', 'Major pentatonic / Ionian', 'Lydian (extra dreamy)'],
  ['Dominant 7th chord (A7)', 'Minor pentatonic + blue note', 'Mixolydian'],
  ['Minor chord (Am)', 'Minor pentatonic / Aeolian', 'Dorian (if the chord has a major 6th, like Am6 or Am7-D7)'],
  ['ii chord in a major key', 'Dorian', '-'],
  ['Minor with dark Spanish feel (Em-F)', 'Phrygian', '-']])}
${TRY('<p>Use the "Dorian vamp" track in A and play A natural minor, noticing the F-natural against D7 (the clash). Now switch to A Dorian with F#. It suddenly "fits". Do the same with the Mixolydian vamp and A major vs A Mixolydian.</p>')}
${KEY('<ul><li>Modes = same notes, different home.</li><li>Dorian = minor + natural 6. Mixolydian = major + b7.</li><li>You need chords that establish the home note.</li></ul>')}`,
  quiz: [
    { q: 'Which mode is "major with a flat 7"?', o: ['Dorian', 'Mixolydian', 'Lydian'], a: 1, why: 'Mixolydian = major scale with b7: the sound of blues-rock.' },
    { q: 'What note makes A Dorian different from A natural minor?', o: ['F#', 'Bb', 'D#'], a: 0, why: 'Dorian has a natural 6 (F#) where natural minor has F.' },
    { q: 'D Dorian uses the same notes as which major scale?', o: ['C major', 'D major', 'F major'], a: 0, why: 'D is the 2nd degree of C major.' }]
});

CHAPTERS.push({
  id: 14, icon: '🎯', title: 'Arpeggios & Soloing Over Changes', mins: 50,
  lead: 'Playing one scale over everything is safe; hitting the right note on every chord change is what makes a solo sound like it belongs to the song. This chapter shows you how to target the notes that matter.',
  goals: ['Play major, minor and seventh-chord arpeggios', 'Target chord tones (especially the 3rd) at chord changes', 'Use approach notes and smooth voice-leading in a 12-bar blues'],
  yt: ['arpeggios for lead guitar beginners', 'playing over chord changes target notes 12 bar blues'],
  body: `
<h3>Arpeggios: a chord, one note at a time</h3>
<p>An ${T('arpeggio', 'The notes of a chord played one at a time.')} is a chord played one note at a time. It contains the strongest possible notes for that chord (the chord tones), so arpeggios guarantee that you sound "right". Here is the Am arpeggio (A C E) around the 5th fret:</p>
${TAB('E5 A7 D7 G5 B5 e5', 'Am arpeggio: A (E5) E (A7) A (D7) C (G5) E (B5) A (e5). Pick each note and let it ring.')}
${FB({ t: 'neck', root: 'A', scale: 'minTriad', lo: 3, hi: 12, label: 'degree' }, 'Notes of the A minor triad (1, b3, 5) between frets 3 and 12: you can see how they sit inside the pentatonic box.')}
<p>Add the 7th for richer chords: Am7 = A C E G (1 b3 5 b7). Play it with: <b>E5 A7 D5 D7 G5 B5 e5</b>: A E G A C E A.</p>

<h3>Chord tones are the strongest notes</h3>
<p>Each chord has its own tones. For the 12-bar blues in A:</p>
${TABLE(['Chord', 'Root', '3rd', '5th', 'b7'], [['A7', 'A', 'C#', 'E', 'G'], ['D7', 'D', 'F#', 'A', 'C'], ['E7', 'E', 'G#', 'B', 'D']])}
<p>When the chord changes, try to land on a chord tone of the <b>new</b> chord: especially the 3rd, because it is the note that most clearly says "this is the new chord". Moving between 3rds in time makes your solo "follow the changes".</p>
${TAB('G6 | B7 | B9', 'The 3rds of A7, D7 and E7 on the strings: C# (G string, fret 6), F# (B string, fret 7) and G# (B string, fret 9).')}

<h3>Smooth voice-leading</h3>
<p>The easiest way to move between chords is a half-step. In a 12-bar in A:</p>
<ul><li>The <b>b7 of A7 is G</b>, and the <b>3rd of D7 is F#</b>: a semitone lower. G &rarr; F# is a perfect move from bar 4 to bar 5.</li><li>The <b>b7 of D7 is C</b>, and the <b>3rd of A7 is C#</b>: a semitone higher. C &rarr; C# connects bar 8 back to A7.</li></ul>
${TAB('B8 | B7 | G5 | G6', 'G (A7) to F# (D7); C (D7) to C# (A7). Short, smooth and very bluesy.')}

<h3>Approach notes and enclosures</h3>
<p>Instead of landing straight on a target note, come from a fret away: a ${T('chromatic approach note', 'A note a semitone above or below the target, that resolves into it.')}. It sounds like a little "slip" into the right note. An ${T('enclosure', 'Surrounding a target note with a note above and a note below it before landing on it.')} plays one note above then one below, then the target.</p>
${TAB('B6 B8 B7', 'Enclosing F# (B string, fret 7): F (fret 6, below), then G (fret 8, above), then land on F#. Fast and tasteful.')}

<h3>Mixing scale and chord tones</h3>
<p>A good plan for a 12-bar blues solo: use the minor pentatonic for the first four bars, aim for the chord's 3rd on each change, mix in major pentatonic over A7 and D7, and use arpeggios of the IV chord when it arrives. Over the V (E7) use the b7 and 3rd of E7 as your targets. Use the "Chord tones" exercise on the Practice page.</p>
${WHY('<p>Players like B.B. King, Stevie Ray Vaughan and Eric Clapton all play "inside" the chord at the moment of a change, then wander more freely in the middle of a bar. The ear forgives anything if you resolve to a chord tone at the right moment.</p>')}
${TRY('<p>Put on the 12-bar shuffle in A. For a whole chorus, play only the 3rd of each chord on the first beat of every bar. When you are comfortable, fill in the rest of each bar with the pentatonic scale.</p>')}`,
  quiz: [
    { q: 'What are the notes of an A minor triad?', o: ['A C E', 'A C# E', 'A D E'], a: 0, why: 'Minor = 1 b3 5: A C E.' },
    { q: 'Which note is the 3rd of D7?', o: ['F#', 'A', 'C'], a: 0, why: 'D7 = D F# A C.' },
    { q: 'Moving from G (b7 of A7) to F# (3rd of D7) is...', o: ['A half-step move', 'A whole-step move', 'An octave leap'], a: 0, why: 'G to F# is one fret apart: smooth voice-leading.' }]
});

CHAPTERS.push({
  id: 15, icon: '🔮', title: 'Advanced Scales & Sounds', mins: 40,
  lead: 'When the pentatonic and modes start to feel familiar, a handful of "colour" scales can open up new sounds: the dramatic harmonic minor, the smooth melodic minor, and symmetrical scales. Use them as seasoning, not the main course.',
  goals: ['Play and recognise harmonic minor and melodic minor', 'Use Phrygian dominant over a V chord', 'Know what diminished and whole-tone scales sound like'],
  yt: ['harmonic minor scale guitar lesson', 'phrygian dominant scale over V chord guitar'],
  body: `
<h3>Harmonic minor</h3>
<p>Take the natural minor scale and raise the 7th note by a semitone. You get ${T('harmonic minor', 'Natural minor with a raised 7th: 1 2 b3 4 5 b6 7.')}: <b>1 2 b3 4 5 b6 7</b>. In A: <b>${NOTES('A', 'harmonicMinor')}</b>. The raised G# is a leading note which pulls strongly to A, and the gap between F and G# (three frets) gives it a dramatic, classical or Middle Eastern sound. It is heard in the music of Ritchie Blackmore, Yngwie Malmsteen and in many metal solos.</p>
${FB({ t: 'pos', root: 'A', scale: 'harmonicMinor', i: 0, label: 'degree' }, 'A harmonic minor, position 1. Find the 7 (G#) and the 3-fret gap between b6 and 7.')}
<p><b>When to use it:</b> over the V chord in a minor key (E or E7 in A minor), whose 3rd is G#. This is the only place natural minor "clashes": the chord has G#, but the scale has G natural. Switching to harmonic minor for that chord fixes it.</p>

<h3>Phrygian dominant</h3>
<p>Start the A harmonic minor scale from E (its 5th note): <b>E F G# A B C D</b>. This is ${T('Phrygian dominant', 'The 5th mode of harmonic minor: 1 b2 3 4 5 b6 b7.')}: 1 b2 3 4 5 b6 b7. It has a major 3rd and a flat 2nd, giving the "Spanish" or "Eastern" colour. Play it over an E7 chord (or E major) leading to Am.</p>

<h3>Melodic minor</h3>
<p>Raise both the 6th and 7th of the natural minor: <b>1 2 b3 4 5 6 7</b>. In A: <b>${NOTES('A', 'melodicMinor')}</b>. It is "major with a flat 3rd", with a smooth, sophisticated sound used in jazz and fusion, mostly over minor-major or dominant chords.</p>

<h3>Symmetrical scales</h3>
<ul><li><b>Diminished (whole-half):</b> alternate whole and half steps: A B C D Eb F F# G#. It repeats every three frets so there are only three different shapes; it sounds tense and mysterious over diminished or dominant chords.</li><li><b>Whole-tone:</b> every step is two frets: A B C# D# F G. Dreamy and floating, a little ambiguous.</li></ul>
${TABLE(['Scale', 'Formula', 'Sound', 'Try it over'], [
  ['Harmonic minor', '1 2 b3 4 5 b6 7', 'Dramatic, classical', 'V chord in a minor key; a minor vamp'],
  ['Phrygian dominant', '1 b2 3 4 5 b6 b7', 'Spanish, Eastern', 'E7 going to Am'],
  ['Melodic minor', '1 2 b3 4 5 6 7', 'Smooth, jazzy', 'Minor-major chords, fusion'],
  ['Diminished (W-H)', '1 2 b3 4 b5 b6 6 7', 'Tense, symmetrical', 'Dominant or diminished chords'],
  ['Whole-tone', '1 2 3 #4 #5 b7', 'Dreamy, floating', 'Augmented / dominant #5 chords']])}
${WHY('<p>You do not need these scales to play great blues or rock. But learning even one (harmonic minor) gives you the sound of dozens of classic solos and trains your ear to hear what a single changed note can do.</p>')}
${TRY('<p>Loop "Epic minor (i - bVII - bVI - V)" in A. Play A natural minor over the first three chords. When the E chord arrives, switch to A harmonic minor and aim for the G# on the downbeat. Hear how the G# "locks in".</p>')}`,
  quiz: [
    { q: 'How does harmonic minor differ from natural minor?', o: ['Raised 7th', 'Raised 6th', 'Flat 2nd'], a: 0, why: 'Harmonic minor = natural minor with a natural (raised) 7th.' },
    { q: 'Which chord is harmonic minor most often used over in A minor?', o: ['E (or E7)', 'D', 'G'], a: 0, why: 'The V chord, E7, contains G#, the raised 7th.' },
    { q: 'Which note gives Phrygian dominant its Spanish sound?', o: ['Flat 2', 'Sharp 4', 'Natural 6'], a: 0, why: 'The b2 (with the major 3rd).' }]
});

CHAPTERS.push({
  id: 16, icon: '👂', title: 'Ear Training & Transcription', mins: 35,
  lead: 'Your ear is the best lead-guitar tool you have. Train it a few minutes a day and you will learn solos faster, improvise better and jam with people without charts.',
  goals: ['Recognise intervals and chord qualities by ear', 'Work out a lick from a recording', 'Build a daily ear-training habit'],
  yt: ['ear training for guitarists beginner', 'how to transcribe guitar solos by ear'],
  body: `
<h3>Why train your ear?</h3>
<p>Theory tells you what notes <em>exist</em>; your ear tells you which ones <em>sound good</em>. A guitarist who can hear the next note before they play it is a musician; one who cannot is a button-pusher. Ear training is a skill like any other: a few minutes every day beats an hour a week.</p>

<h3>Daily five-minute routine</h3>
<ol>
<li><b>Hum, then find:</b> hum any note, then try to find it on the guitar. Check with a tuner.</li>
<li><b>Interval of the day:</b> pick one interval (e.g. perfect 5th). Play it from several notes and sing it. Link it to the song in Chapter 4.</li>
<li><b>Major or minor?</b> Play a major and a minor triad in random order (or ask a friend/app to play one). Name it.</li>
<li><b>Pentatonic degrees:</b> play the root, then another note of the pentatonic. Which degree is it (b3, 4, 5, b7)?</li>
</ol>

<h3>Transcribing: learning licks by ear</h3>
<p>${T('Transcription', 'Working out music by ear and writing it down.')} is the best way to learn how great players phrase. Method:</p>
<ol>
<li><b>Choose a short lick</b>: 2 to 6 notes, or 1 bar.</li>
<li><b>Slow it down</b>: most video players can play at 0.5x or 0.75x speed. Use a loop.</li>
<li><b>Find the key and the home note</b> (the root). You know this key's pentatonic box.</li>
<li><b>Find the first note</b> by humming it, then moving on the guitar until it matches. Then the next, and so on.</li>
<li><b>Check the shape</b>: it is nearly always inside a pentatonic or blues box. If one note is wrong it is probably a blue note or a bend.</li>
<li><b>Write it down</b> (in tab) and play it at full speed with the recording.</li>
<li><b>Change it</b>: new rhythm, new box, new key. Make it yours.</li>
</ol>
${TRY('<p>Choose a bend from a favourite blues or rock solo. Play the starting note, then bend until you match the recorded pitch. Do this every day for a week and your bends will be in tune.</p>')}
${KEY('<ul><li>Sing what you play.</li><li>Learn by ear, then check.</li><li>One short lick, learned properly, beats ten learned badly.</li></ul>')}`,
  quiz: [
    { q: 'What is the first step of transcribing?', o: ['Write it all in tab', 'Choose a short lick and slow it down', 'Play it at full speed'], a: 1, why: 'Short, slow, loopable sections.' },
    { q: 'How long should ear training take each day to be effective?', o: ['A few minutes', '2 hours', 'Only on weekends'], a: 0, why: 'Short, regular sessions beat long, rare ones.' },
    { q: 'If one note in a transcribed lick does not fit the pentatonic, what is it likely to be?', o: ['A blue note or a bend', 'A mistake in the recording', 'A different key'], a: 0, why: 'Blue notes and bends are the usual suspects.' }]
});

CHAPTERS.push({
  id: 17, icon: '🔊', title: 'Tone, Gear & Smart Practice', mins: 40,
  lead: 'A good tone makes you want to play, and good practice habits make you improve. This chapter covers the gear you need, how to set an amp, and how to practise so every minute counts.',
  goals: ['Understand the signal chain: guitar, pedals, amp', 'Dial in a basic blues and rock tone', 'Follow a practice routine that actually works'],
  yt: ['guitar amp settings beginners tone', 'how to practice guitar efficiently'],
  body: `
<h3>The signal chain</h3>
<p>Your sound travels from the guitar through cables, usually pedals, and into an amplifier:</p>
${EX('Guitar  ->  Tuner  ->  Wah  ->  Overdrive / Distortion  ->  Modulation (chorus)  ->  Delay  ->  Reverb  ->  Amp')}
<p>(If you use the amp\'s own distortion, effects like delay and reverb often go in the amp\'s effects loop or are simply built in.)</p>

<h3>Guitar basics</h3>
<ul><li><b>Pickups:</b> single coils (bright, clear, twangy: Stratocaster) vs humbuckers (thick, warm, less noise: Les Paul). Both work for blues and rock.</li><li><b>Strings:</b> .010-.046 is a good start. Lighter (.009) strings are easier to bend.</li><li><b>Picks:</b> try a medium to heavy pick (0.73 mm to 1.0 mm); thick ones suit lead playing.</li><li><b>Setup:</b> if the strings feel very high or notes buzz, a professional setup (about the price of a set of strings) makes learning far easier.</li></ul>

<h3>Setting your amp</h3>
<p>Start with every knob at 5 and adjust by ear:</p>
${TABLE(['Control', 'Blues (clean to crunch)', 'Classic rock', 'What it does'], [['Gain', '3-4', '5-7', 'How much the amp distorts'], ['Bass', '4-5', '5', 'Low-end thump'], ['Mid', '6-7', '6', 'Presence of lead guitar (do not scoop it)'], ['Treble', '5', '5-6', 'Sparkle and bite'], ['Reverb', 'low-medium', 'low', 'Space'], ['Volume', 'room-level', 'room-level', 'Keep it moderate to protect your hearing']])}
<p>Distortion hides small mistakes but also makes sloppy muting audible, so practise new things on a clean or low-gain setting. Roll your guitar's volume knob down to clean up the sound and up for more bite.</p>

<h3>The top effects for lead</h3>
<ul><li><b>Overdrive</b> (e.g. "Tube Screamer" type): pushes the amp for singing sustain.</li><li><b>Delay</b>: echoes; fills space between phrases.</li><li><b>Reverb</b>: adds room.</li><li><b>Wah</b>: a filter you rock with your foot; expressive for rock and blues.</li></ul>

<h3>Smart practice</h3>
<ol>
<li><b>Practise slowly.</b> Slow practice is fast practice: accuracy first, speed second. A metronome tells the truth.</li>
<li><b>One goal per session.</b> "Play Box 2 clean at 70 BPM" is a goal; "get better" is not.</li>
<li><b>Short and daily.</b> 45 minutes daily beats 5 hours on Sunday. Skills are built in your sleep.</li>
<li><b>Break it into chunks.</b> Practise the hard bar only, not the whole song.</li>
<li><b>Speed ladder:</b> when you can play something cleanly three times in a row, raise the metronome by 4-5 BPM. If it falls apart, drop back.</li>
<li><b>Record yourself.</b> What you hear on playback is the truth.</li>
<li><b>Always end with music</b>: play something you love.</li>
</ol>
${WARN('<p>Stop if you feel sharp pain, numbness or tingling in the fingers, wrist, elbow or shoulder. Take short breaks (about 5 minutes every 25 minutes), stretch gently and keep your wrist straight. Protect your ears: loud is not better.</p>')}
${TRY('<p>Start a practice log (on the Practice page). After every session, write the date, minutes and top tempo. In 8 weeks you will have proof of your progress.</p>')}`,
  quiz: [
    { q: 'Where does a delay pedal normally go in the signal chain?', o: ['After the distortion and before reverb', 'Before the guitar', 'It does not matter'], a: 0, why: 'The usual order: tuner, wah, drive, modulation, delay, reverb.' },
    { q: 'When can you raise the metronome speed?', o: ['After three clean repetitions in a row', 'Every day', 'Never'], a: 0, why: 'The speed ladder: earn each step.' },
    { q: 'What is better for improvement?', o: ['One 5-hour session a week', '45 minutes every day', 'Playing only songs'], a: 1, why: 'Short, daily practice builds skill faster.' }]
});

CHAPTERS.push({
  id: 18, icon: '🏆', title: 'Solo Construction & Composition', mins: 45,
  lead: 'A great solo is a short story, not a pile of licks. This chapter shows you how to structure a solo, how to build tension and release, and how to compose your own guitar parts.',
  goals: ['Plan a solo with a beginning, build-up, climax and ending', 'Use the melody and the chords to shape what you play', 'Write a short song with a solo of your own'],
  yt: ['how to build a guitar solo structure', 'guitar songwriting composing basics'],
  body: `
<h3>The shape of a solo</h3>
<p>Think of a solo as a four-part story:</p>
${TABLE(['Part', 'What you play', 'Tools'], [
  ['1. Statement (the opening)', 'A simple idea, clear and tuneful. Introduce your motif.', 'Few notes, lots of space, mid-neck'],
  ['2. Development', 'Repeat and change the motif. Answer your own phrases.', 'Call-and-response, sequences, new strings'],
  ['3. Climax', 'The high point: the most notes, the highest register, the loudest.', 'High-register bends, fast runs, double-stops'],
  ['4. Resolution (the ending)', 'Come down and land on the root. Leave the listener satisfied.', 'Slower rhythm, long vibrato note, lower register']])}
<p>The classic arc: <b>start simple, build to a high point, come home</b>. You can create the build with any combination of: <b>higher notes</b>, <b>more notes</b>, <b>louder playing</b> and <b>more intense techniques</b> (bends, vibrato, fast runs).</p>

<h3>A plan for a 12-bar blues chorus</h3>
${TABLE(['Bars', 'Goal', 'Idea'], [
  ['1-2', 'State the motif', 'Use the root and a bend, in Box 1'],
  ['3-4', 'Repeat with a change', 'Same motif, different last note'],
  ['5-6 (IV chord)', 'Raise it', 'Move the idea up to Box 2; aim for the 3rd of D7 (F#)'],
  ['7-8 (I chord)', 'Rest and breathe', 'Return to the first idea, softer'],
  ['9-10 (V - IV)', 'Build tension', 'High notes, double-stops or fast pull-offs'],
  ['11-12', 'Resolve / turnaround', 'End on the root or use the turnaround lick (Lick 6)']])}

<h3>Use the song</h3>
<ul><li><b>Quote the melody:</b> start your solo with the first notes of the vocal line, then depart from it.</li><li><b>Follow the chords:</b> use chord tones on changes (Chapter 14).</li><li><b>Match the mood:</b> a sad ballad wants long notes and space; an up-tempo rock tune wants energy and rhythm.</li></ul>

<h3>Composing your own piece</h3>
<ol>
<li><b>Pick a key and a groove.</b> Try A minor with the progression Am - G - F - G, or a 12-bar blues.</li>
<li><b>Write or find the chords</b> (Chapter 10). Record them on your phone or use a backing track.</li>
<li><b>Hum a melody</b> over the top. Write down the notes: your guitar \"vocal\" line.</li>
<li><b>Make a solo section</b> (8 or 16 bars) and plan it with the four-part shape.</li>
<li><b>Record it,</b> listen back, and ask: where is it boring? where is it too busy?</li>
<li><b>Edit.</b> Cut what you do not need. Then play it until you can do it every time.</li>
</ol>
${WHY('<p>The difference between a player and a musician is that a musician plans what to say. After this chapter you can write a solo, play it on demand, and also improvise one with the same logic.</p>')}
${TRY('<p>Write a 12-bar solo using the plan table. Write it down in tab or in simple notes. Play it over the 12-bar backing track at 80 BPM. Record it. Next week record it again and compare.</p>')}
<h3>Where next?</h3>
<p>After a year you will have the tools for rock and blues lead guitar. Next directions: jazz and fusion harmony, country and Chicken-pickin\', funk, neoclassical shred, fingerstyle and slide guitar, playing in a band, and recording your own music. Keep learning songs by ear, keep recording yourself and keep playing with other people.</p>
${KEY('<ul><li>A solo is a story: statement, development, climax, resolution.</li><li>Build with register, density, dynamics and technique.</li><li>Record, listen, edit.</li></ul>')}`,
  quiz: [
    { q: 'What is the first part of a good solo?', o: ['The climax', 'A simple statement of an idea', 'The fastest run'], a: 1, why: 'Start simple, introduce your idea.' },
    { q: 'Which of these builds tension in a solo?', o: ['Moving higher and playing more notes', 'Playing the same note quietly', 'Stopping'], a: 0, why: 'Higher register + more notes + more intensity.' },
    { q: 'What is a good way to start your own composition?', o: ['Pick a key and a groove', 'Play as fast as possible', 'Learn all the modes'], a: 0, why: 'Chords and a groove, then melody.' }]
});
