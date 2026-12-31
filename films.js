// Historical piano scores only. Each connection points to one score. See Sources.txt.
const scores = [
  {
    tune: 'Für Elise',
    notes: [12, 11, 12, 11, 12, 7, 10, 8, 5],
    beats: [1, 1, 1, 1, 1, 1, 1, 1, 4],
    credit: 'L. van Beethoven',
  },
  {
    tune: 'Ekla Cholo Re',
    notes: [5, 7, 7, 7, 7, 7, 10, 10, 9, 7, 5, 4, 0, 2, 4, 4, 2, 0],
    beats: [2, 1, 1, 2, 2, 1, 1, 1.5, 0.5, 2, 1, 1, 2, 2, 1, 1, 2, 4],
    credit: 'Rabindranath Tagore',
  },
  {
    tune: 'La campanella',
    notes: [11, 11, 9, 7, 7, 6, 4, 3, 4, 6, 11, 11, 12, 11, 9, 7, 7, 6, 4, 3, 4],
    beats: [1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4],
    credit: 'Paganini / Liszt',
  },
  {
    tune: 'Symphony No. 5',
    notes: [7, 7, 7, 3, 5, 5, 5, 2],
    beats: [1, 1, 1, 6, 1, 1, 1, 7],
    credit: 'L. van Beethoven',
  },
  {
    tune: 'Shchedryk',
    notes: [7, 6, 7, 4, 7, 6, 7, 4, 7, 6, 7, 4],
    beats: [2, 1, 1, 2, 2, 1, 1, 2, 2, 1, 1, 2],
    credit: 'Mykola Leontovych',
  },
  {
    tune: 'Ode to Joy',
    credit: 'L. van Beethoven',
    notes: [4, 4, 5, 7, 7, 5, 4, 2, 0, 0, 2, 4, 4, 2, 2],
    beats: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 1, 4],
  },
  {
    tune: 'Twinkle, Twinkle, Little Star',
    credit: 'Traditional French melody',
    notes: [0, 0, 7, 7, 9, 9, 7, 5, 5, 4, 4, 2, 2, 0],
    beats: [2, 2, 2, 2, 2, 2, 4, 2, 2, 2, 2, 2, 2, 4],
  },
  {
    tune: 'Nearer, My God, to Thee',
    credit: 'Lowell Mason',
    notes: [9, 7, 5, 5, 2, 0, 5, 9, 12, 9, 7],
    beats: [3, 1, 4, 3, 1, 4, 3, 1, 3, 1, 6],
  },
  {
    tune: 'Oh My Darling, Clementine',
    credit: 'Percy Montrose',
    notes: [0, 0, 0, 7, 4, 4, 4, 0, 4, 7, 7, 5, 4, 2],
    beats: [3, 1, 4, 4, 3, 1, 4, 4, 3, 1, 4, 4, 4, 6],
  },
  {
    tune: 'Auld Lang Syne',
    credit: 'Traditional Scottish air',
    notes: [0, 5, 5, 5, 9, 7, 5, 7, 9, 5, 5, 9, 12],
    beats: [2, 3, 1, 2, 2, 3, 1, 2, 2, 3, 1, 2, 2],
  },
  {
    tune: 'Jingle Bells',
    credit: 'James Pierpont',
    notes: [4, 4, 4, 4, 4, 4, 4, 7, 0, 2, 4],
    beats: [2, 2, 4, 2, 2, 4, 2, 2, 3, 1, 6],
  },
  {
    tune: 'The Blue Danube',
    credit: 'Johann Strauss II',
    notes: [0, 4, 7, 7, 7, 4, 4, 0, 4, 7, 7, 7, 5, 5],
    beats: [2, 2, 2, 4, 2, 4, 2, 2, 2, 2, 4, 2, 4, 2],
  },
  {
    tune: 'Spring',
    credit: 'Vivaldi',
    notes: [0, 4, 4, 4, 2, 0, 7, 7, 5, 4, 4, 4, 2, 0, 7],
    beats: [2, 2, 2, 3, 1, 2, 2, 6, 2, 2, 2, 3, 1, 2, 4],
  },
  {
    tune: 'Morning Mood',
    credit: 'Grieg',
    notes: [7, 4, 2, 0, 2, 4, 7, 4, 2, 0, 2, 4, 2, 4, 7, 4],
    beats: [2, 1, 1, 1, 1, 2, 2, 1, 1, 1, 1, 1, 1, 1, 2, 3],
  },
  {
    tune: 'Lullaby',
    credit: 'Brahms',
    notes: [4, 4, 7, 4, 4, 7, 4, 7, 12, 11, 9, 9, 7],
    beats: [1, 1, 4, 1, 1, 4, 1, 1, 2, 3, 1, 2, 4],
  },
  {
    tune: 'Mountain King',
    credit: 'Grieg',
    notes: [0, 2, 3, 5, 7, 3, 7, 6, 2, 6, 5, 1, 5],
    beats: [1, 1, 1, 1, 1, 1, 2, 1, 1, 2, 1, 1, 2],
  },
  {
    tune: 'Canon in D',
    credit: 'Pachelbel',
    notes: [12, 7, 9, 4, 5, 0, 5, 7, 12, 7, 9, 4, 5, 0, 5, 7],
    beats: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
  },
  {
    tune: 'Good Morning to All',
    credit: 'Hill sisters',
    notes: [0, 0, 2, 0, 5, 4, 0, 0, 2, 0, 7, 5],
    beats: [1.5, 0.5, 2, 2, 2, 4, 1.5, 0.5, 2, 2, 2, 4],
  },
  {
    tune: 'Swan Lake',
    credit: 'P. I. Tchaikovsky',
    notes: [7, 0, 2, 3, 5, 7, 3, 7, 3, 7, 0],
    beats: [4, 2, 1, 1, 1, 3, 1, 3, 1, 3, 4],
  },
  {
    tune: 'The Entertainer',
    credit: 'Scott Joplin',
    notes: [7, 9, 5, 2, 4, 0, 7, 9, 5, 2, 4, 0],
    beats: [1, 1, 1, 1, 1, 3, 1, 1, 1, 1, 1, 3],
  },
  {
    tune: 'William Tell Overture',
    credit: 'Gioachino Rossini',
    notes: [0, 0, 0, 0, 0, 0, 0, 0, 5, 7, 9, 0, 0, 0],
    beats: [1, 1, 2, 1, 1, 2, 1, 1, 2, 2, 4, 1, 1, 4],
  },
  {
    tune: 'Symphony No. 40',
    credit: 'Mozart',
    notes: [12, 11, 11, 12, 11, 11, 12, 11, 11, 7, 7, 6, 4, 4, 2, 0],
    beats: [1, 1, 2, 1, 1, 2, 1, 1, 2, 2, 2, 2, 1, 1, 2, 4],
  },
  {
    tune: 'Habanera',
    credit: 'Bizet',
    notes: [12, 12, 11, 10, 9, 9, 8, 7, 6, 6, 7, 8, 7, 5, 4, 2, 0],
    beats: [1.5, 0.5, 1, 1, 1.5, 0.5, 1, 1, 1.5, 0.5, 1, 1, 1, 1, 1, 1, 4],
  },
  {
    tune: 'Bridal Chorus',
    credit: 'Wagner',
    notes: [0, 5, 5, 5, 0, 7, 4, 5, 0, 5, 10, 10, 9, 5, 7, 5],
    beats: [2, 3, 1, 4, 2, 3, 1, 4, 2, 3, 1, 2, 2, 2, 2, 4],
  },
  {
    tune: 'Silent Night',
    credit: 'Franz Xaver Gruber',
    notes: [3, 5, 3, 0, 3, 5, 3, 0, 10, 10, 7, 8, 8, 3],
    beats: [3, 1, 2, 6, 3, 1, 2, 6, 4, 2, 6, 4, 2, 6],
  },
  {
    tune: 'Deck the Halls',
    credit: 'Traditional Welsh melody',
    notes: [7, 5, 4, 2, 0, 2, 4, 0, 2, 4, 5, 2, 4, 2, 0],
    beats: [3, 1, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 3, 1, 4],
  },
  {
    tune: 'Amazing Grace',
    credit: 'Traditional melody, New Britain',
    notes: [0, 5, 9, 5, 9, 7, 5, 2, 0, 0, 5, 9, 5, 9, 7, 12],
    beats: [2, 4, 1, 1, 4, 2, 4, 2, 4, 2, 4, 1, 1, 4, 2, 6],
  },
  {
    tune: 'The Yellow Rose of Texas',
    credit: 'J. K. · 1858 edition',
    notes: [3, 1, 0, 3, 3, 3, 5, 3, 1, 0, 3, 8, 10, 12],
    beats: [1, 1, 2, 2, 2, 1, 1, 4, 2, 2, 2, 3, 1, 5],
  },
  {
    tune: 'Comin’ Thro’ the Rye',
    credit: 'Traditional Scottish air',
    notes: [0, 0, 0, 7, 5, 4, 5, 7, 0, 0, 2, 0, 5],
    beats: [3, 1, 1, 3, 3, 1, 1, 3, 1, 3, 3, 1, 4],
  },
  {
    tune: 'Red River Valley',
    credit: 'Traditional folk song',
    notes: [0, 5, 9, 9, 7, 5, 7, 5, 2, 5, 0, 5, 9, 9, 9, 12, 10, 9, 7],
    beats: [1, 1, 2, 1, 1, 2, 1, 1, 1, 5, 1, 1, 2, 1, 1, 2, 1, 1, 4],
  },
  {
    tune: 'Lacrimosa',
    credit: 'W. A. Mozart',
    notes: [4, 12, 9, 9, 8, 4, 12, 9, 9, 8],
    beats: [4, 1, 1, 3, 3, 4, 1, 1, 3, 3],
  },
  {
    tune: 'Joy to the World',
    credit: 'Antioch · Lowell Mason',
    notes: [12, 11, 9, 7, 5, 4, 2, 0, 7, 9, 9, 11, 11, 12],
    beats: [4, 3, 1, 2, 2, 2, 2, 4, 2, 2, 1, 2, 1, 4],
  },
  {
    tune: 'The First Noel',
    credit: 'Traditional English carol',
    notes: [4, 2, 0, 2, 4, 5, 7, 9, 11, 12, 11, 9, 7],
    beats: [1, 1, 3, 1, 1, 1, 2, 2, 1, 2, 2, 2, 4],
  },
  {
    tune: 'God Rest Ye Merry, Gentlemen',
    credit: 'Traditional English carol',
    notes: [5, 5, 12, 12, 10, 8, 7, 5, 3, 1, 0, 5, 7, 8, 10, 12],
    beats: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 4],
  },
  {
    tune: 'Hark! The Herald Angels Sing',
    credit: 'Felix Mendelssohn',
    notes: [0, 5, 5, 4, 5, 9, 9, 7, 12, 12, 12, 10, 9, 7, 9],
    beats: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 4],
  },
  {
    tune: 'O Come, All Ye Faithful',
    credit: 'Adeste Fideles',
    notes: [5, 5, 0, 5, 7, 0, 9, 7, 9, 10, 9, 7, 5, 4, 2, 0],
    beats: [2, 4, 2, 2, 4, 4, 2, 2, 2, 2, 2, 2, 2, 2, 4, 4],
  },
  {
    tune: 'Greensleeves',
    credit: 'Traditional English air',
    notes: [2, 5, 7, 9, 10, 9, 7, 4, 0, 2, 4, 5, 2, 2],
    beats: [2, 4, 2, 3, 1, 2, 4, 2, 3, 1, 2, 2, 4, 4],
  },
  {
    tune: 'Frère Jacques',
    credit: 'Traditional French round',
    notes: [0, 2, 4, 0, 0, 2, 4, 0, 4, 5, 7, 4, 5, 7],
    beats: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 4, 2, 2, 4],
  },
  {
    tune: 'Row, Row, Row Your Boat',
    credit: 'Franklin Square Song Collection',
    notes: [0, 0, 0, 2, 4, 4, 2, 4, 5, 7],
    beats: [3, 3, 3, 1, 3, 2, 1, 2, 1, 3],
  },
  {
    tune: 'Three Blind Mice',
    credit: 'Traditional English round',
    notes: [4, 2, 0, 4, 2, 0, 7, 5, 5, 4, 7, 5, 5, 4],
    beats: [2, 2, 4, 2, 2, 4, 2, 1, 1, 4, 2, 1, 1, 4],
  },
  {
    tune: 'London Bridge',
    credit: 'Traditional English rhyme',
    notes: [7, 9, 7, 5, 4, 5, 7, 2, 4, 5, 4, 5, 7],
    beats: [3, 1, 2, 2, 2, 2, 4, 2, 2, 4, 2, 2, 4],
  },
  {
    tune: 'The Mulberry Bush',
    credit: 'Traditional English rhyme',
    notes: [0, 5, 5, 5, 5, 9, 7, 5, 7, 7, 7, 9, 5, 5, 5],
    beats: [1, 2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2, 2, 1, 4],
  },
  {
    tune: 'Old MacDonald',
    credit: 'Traditional · Tommy’s Tunes',
    notes: [5, 5, 5, 0, 2, 2, 0, 9, 9, 7, 7, 5],
    beats: [2, 2, 2, 2, 2, 2, 4, 2, 2, 2, 2, 4],
  },
  {
    tune: 'Oh! Susanna',
    credit: 'Stephen Foster',
    notes: [0, 2, 4, 7, 7, 9, 7, 4, 0, 2, 4, 4, 2, 0, 2],
    beats: [1, 1, 2, 2, 2, 2, 2, 2, 1, 1, 2, 2, 2, 2, 4],
  },
  {
    tune: 'Camptown Races',
    credit: 'Stephen Foster',
    notes: [7, 7, 4, 7, 9, 7, 4, 4, 2, 4, 2, 7, 7, 4, 7, 9, 7, 4],
    beats: [1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 1, 1, 1, 1, 1, 1, 4],
  },
  {
    tune: 'Moonlight Sonata',
    credit: 'L. van Beethoven',
    notes: [0, 5, 8, 0, 5, 8, 0, 5, 8, 0, 5, 8, 0, 5, 8],
    beats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4],
  },
  {
    tune: 'Funeral March',
    credit: 'Frédéric Chopin',
    notes: [0, 0, 0, 0, 3, 2, 2, 0, 0, 0, 0, 0, 3, 2, 2, 0],
    beats: [4, 3, 1, 4, 3, 1, 3, 1, 4, 3, 1, 4, 3, 1, 3, 4],
  },
  {
    tune: 'Can-Can',
    credit: 'Jacques Offenbach',
    notes: [0, 0, 2, 5, 4, 2, 7, 7, 7, 9, 4, 5, 2, 2, 2, 5, 4, 2, 0],
    beats: [2, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 4],
  },
  {
    tune: 'New World Largo',
    credit: 'Antonín Dvořák',
    notes: [4, 7, 7, 4, 2, 0, 2, 4, 7, 4, 2, 4, 7, 7, 4, 2, 0],
    beats: [3, 1, 2, 3, 1, 2, 2, 2, 3, 1, 4, 3, 1, 2, 3, 1, 4],
  },
  {
    tune: 'Minuet in G',
    credit: 'Christian Petzold',
    notes: [7, 0, 2, 4, 5, 7, 0, 0, 9, 5, 7, 9, 11, 12],
    beats: [2, 1, 1, 1, 1, 2, 2, 2, 2, 1, 1, 1, 1, 4],
  },
  {
    tune: 'Winter',
    credit: 'Antonio Vivaldi',
    notes: [2, 10, 9, 7, 6, 7, 2, 10, 9, 7, 6, 7, 6, 3, 2, 0, 2, 3],
    beats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3],
  },
]
const rounds = [
  {
    score: 0,
    title: 'I Can',
    category: 'English songs',
    clue: 'Which Nas single pairs a children’s chorus with a piano miniature by Beethoven?',
    options: ['One Mic', 'Made You Look', 'The World Is Yours'],
    song: 'Nas',
  },
  {
    score: 1,
    title: 'Kahaani',
    category: 'Indian cinema',
    clue: 'Amitabh Bachchan sings Tagore as Vidya Balan searches Kolkata for her missing husband.',
    options: ['Paa', 'Talaash', 'Barfi!'],
    song: 'Amitabh Bachchan',
  },
  {
    score: 2,
    title: 'Shut Down',
    category: 'K-pop',
    clue: 'A violin becomes a bell in this piano étude. Which BLACKPINK single opens with the violin theme?',
    options: ['Pink Venom', 'How You Like That', 'Kill This Love'],
    song: 'BLACKPINK',
  },
  {
    score: 3,
    title: 'Yuvvraaj',
    category: 'Indian cinema',
    clue: 'Salman Khan introduces himself over an orchestra in a story about three brothers and a disputed inheritance.',
    options: ['London Dreams', 'Partner', 'Jaan-E-Mann'],
    song: 'Main Hoon Yuvvraaj',
  },
  {
    score: 4,
    title: 'Home Alone',
    category: 'Hollywood',
    clue: 'A boy leaves a church and races home to prepare for two burglars.',
    options: ['Elf', 'The Santa Clause', 'The Polar Express'],
  },
  {
    score: 0,
    title: 'Neram',
    category: 'Indian cinema',
    clue: 'Nivin Pauly races to repay a loan shark in this Tamil–Malayalam film. Its instrumental track gives Beethoven a techno-rock twist.',
    options: ['Premam', 'Bangalore Days', 'Ustad Hotel'],
    song: 'Thiruttu Isai',
  },
  {
    score: 4,
    title: 'Carol of the Bells',
    category: 'English songs',
    clue: 'Which holiday song on Jennifer Hudson’s The Gift of Love builds on this repeating Ukrainian melody?',
    options: ['Silent Night', 'Winter Wonderland', 'Sleigh Ride'],
    song: 'Jennifer Hudson & The Joy',
  },
  {
    score: 5,
    title: 'Die Hard',
    category: 'English cinema',
    clue: 'A Christmas Eve heist. The vault finally opens.',
    options: ['Speed', 'Lethal Weapon', 'The Terminator'],
    song: null,
  },
  {
    score: 6,
    title: 'Kisi Ka Bhai Kisi Ki Jaan',
    category: 'Indian cinema',
    clue: 'Salman Khan and a courtyard full of dancers turn nursery rhymes into a party.',
    options: ['Sultan', 'Kick', 'Bajrangi Bhaijaan'],
    song: 'Let’s Dance Chotu Motu',
  },
  {
    score: 7,
    title: 'Titanic',
    category: 'English cinema',
    clue: 'The musicians keep playing as the ship goes down.',
    options: ['Cast Away', 'Life of Pi', 'The Perfect Storm'],
    song: null,
  },
  {
    score: 8,
    title: 'C.I.D.',
    category: 'Indian cinema',
    clue: 'Johnny Walker sings about the trials of life in Bombay.',
    options: ['Pyaasa', 'Awaara', 'Shree 420'],
    song: 'Yeh Hai Bombay Meri Jaan',
  },
  {
    score: 9,
    title: 'When Harry Met Sally…',
    category: 'English cinema',
    clue: 'Two longtime friends meet at a New Year’s Eve party.',
    options: ['Sleepless in Seattle', 'You’ve Got Mail', 'Notting Hill'],
    song: null,
  },
  {
    score: 10,
    title: 'Jingle Bells',
    category: 'Tune',
    clue: 'A sleigh ride through the snow, with bells keeping time.',
    options: ['Silent Night', 'Deck the Halls', 'The First Noel'],
    song: null,
  },
  {
    score: 11,
    title: '2001: A Space Odyssey',
    category: 'English cinema',
    clue: 'An orbiting space station turns in time with a Viennese waltz.',
    options: ['Solaris', 'Contact', 'Moon'],
    song: null,
  },
  {
    score: 12,
    title: 'Spring',
    category: 'Tune',
    clue: 'Birdsong opens the first of four seasonal concertos.',
    options: ['Für Elise', 'Morning Mood', 'Lullaby'],
    song: null,
  },
  {
    score: 13,
    title: 'Morning Mood',
    category: 'Tune',
    clue: 'A flute suggests sunrise at the start of the first Peer Gynt suite.',
    options: ['Für Elise', 'Spring', 'Lullaby'],
    song: null,
  },
  {
    score: 14,
    title: 'Lullaby',
    category: 'Tune',
    clue: 'A cradle song written to welcome a friend’s new baby.',
    options: ['Für Elise', 'Spring', 'Morning Mood'],
    song: null,
  },
  {
    score: 15,
    title: 'Mountain King',
    category: 'Tune',
    clue: 'In Peer Gynt, the trolls close in as this tune gets faster.',
    options: ['Für Elise', 'Spring', 'Morning Mood'],
    song: null,
  },
  {
    score: 16,
    title: 'Canon in D',
    category: 'Tune',
    clue: 'Three violins take turns above this repeating bass line.',
    options: ['Für Elise', 'Spring', 'Morning Mood'],
    song: null,
  },
  {
    score: 17,
    title: 'Good Morning to All',
    category: 'Tune',
    clue: 'This classroom greeting later became a tradition around cakes and candles.',
    options: ['Für Elise', 'Spring', 'Morning Mood'],
    song: null,
  },
  {
    score: 18,
    title: 'Black Swan',
    category: 'English cinema',
    clue: 'A New York ballerina is cast in two contrasting roles in the same ballet.',
    options: ['Whiplash', 'La La Land', 'The Red Shoes'],
    song: null,
  },
  {
    score: 19,
    title: 'The Sting',
    category: 'English cinema',
    clue: 'Two con artists plan an elaborate horse racing scam in 1930s Chicago.',
    options: ['Ocean’s Eleven', 'The Hustler', 'Catch Me If You Can'],
    song: null,
  },
  {
    score: 20,
    title: 'The Lone Ranger',
    category: 'English cinema',
    clue: 'A masked rider and his partner race to stop a runaway train in the American West.',
    options: ['True Grit', 'The Magnificent Seven', 'The Mask of Zorro'],
    song: null,
  },
  {
    score: 21,
    title: 'Symphony No. 40',
    category: 'Tune',
    clue: 'This restless G minor opening belongs to the second of Mozart’s final three symphonies.',
    options: ['Symphony No. 5', 'Eine kleine Nachtmusik', 'The Magic Flute'],
    song: null,
  },
  {
    score: 22,
    title: 'Habanera',
    category: 'Tune',
    clue: 'A woman in a Seville square sings about love as a rebellious bird.',
    options: ['Toreador Song', 'Boléro', 'La donna è mobile'],
    song: null,
  },
  {
    score: 23,
    title: 'Bridal Chorus',
    category: 'Tune',
    clue: 'A wedding procession from the third act of Lohengrin.',
    options: ['Wedding March', 'Ride of the Valkyries', 'Canon in D'],
    song: null,
  },
  {
    score: 24,
    title: 'Silent Night',
    category: 'Tune',
    clue: 'First sung on Christmas Eve in an Austrian village with guitar accompaniment.',
    options: ['O Holy Night', 'The First Noel', 'Joy to the World'],
    song: null,
  },
  {
    score: 25,
    title: 'Deck the Halls',
    category: 'Tune',
    clue: 'This festive song uses a Welsh tune called Nos Galan and a refrain of fa-la-las.',
    options: ['Jingle Bells', 'Silent Night', 'We Three Kings'],
    song: null,
  },
  {
    score: 26,
    title: 'Amazing Grace',
    category: 'Tune',
    clue: 'A hymn printed in Southern Harmony pairs this tune with words by John Newton.',
    options: ['Auld Lang Syne', 'Abide with Me', 'Rock of Ages'],
    song: null,
  },
  {
    score: 27,
    title: 'Aa Gale Lag Jaa',
    category: 'Indian cinema',
    clue: 'Shashi Kapoor plays a skating instructor. A father and his little boy share a song about a bond that feels older than time.',
    options: ['Yaadon Ki Baaraat', 'Kabhie Kabhie', 'Bobby'],
    song: 'Tera Mujhse Hai Pehle Ka Naata Koi',
  },
  {
    score: 28,
    title: 'Chori Chori (1956)',
    category: 'Indian cinema',
    clue: 'Nargis plays a runaway heiress who dreams of flying like a bird. Raj Kapoor plays a reporter.',
    options: ['Awaara', 'Shree 420', 'Andaz'],
    song: 'Panchhi Banoon Udti Phiroon',
  },
  {
    score: 29,
    title: 'Kismat (1968)',
    category: 'Indian cinema',
    clue: 'Mahendra Kapoor sings for Biswajeet in this spy thriller about a guitarist swept into a web of espionage.',
    options: ['Jewel Thief', 'An Evening in Paris', 'Farz'],
    song: 'Lakhon Hain Yahan Dilwale',
  },
  {
    score: 30,
    title: 'Lord Knows',
    category: 'Rap & pop',
    clue: 'Which Meek Mill track with Tory Lanez brings Mozart’s choir into the world of Creed?',
    options: ['Going Bad', 'Dreams and Nightmares', 'All Eyes on You'],
    song: 'Meek Mill',
  },
  {
    score: 21,
    title: 'Chhaya (1961)',
    category: 'Indian cinema',
    clue: 'A poet played by Sunil Dutt compares himself to a wandering cloud in a Talat Mahmood and Lata Mangeshkar duet.',
    options: ['Sujata', 'Anpadh', 'Gumrah'],
    song: 'Itna Na Mujhse Tu Pyar Badha',
  },
  {
    score: 10,
    title: 'Shandaar (1974)',
    category: 'Indian cinema',
    clue: 'In this 1974 film Sanjeev Kumar dresses as Santa for a sleigh ride.',
    options: ['Bawarchi', 'Chupke Chupke', 'Gol Maal'],
    song: 'Aata Hai Aata Hai',
  },
  {
    score: 31,
    title: 'Joy to the World',
    category: 'Tune',
    clue: 'A holiday tune that walks down a whole major scale.',
    options: ['Amazing Grace', 'Hark! The Herald Angels Sing', 'Row, Row, Row Your Boat'],
    song: null,
  },
  {
    score: 32,
    title: 'The First Noel',
    category: 'Tune',
    clue: 'Shepherds hear news on a cold night in this English carol.',
    options: ['Hark! The Herald Angels Sing', 'Frère Jacques', 'The Mulberry Bush'],
    song: null,
  },
  {
    score: 33,
    title: 'God Rest Ye Merry, Gentlemen',
    category: 'Tune',
    clue: 'An English carol in a minor key offers comfort and joy.',
    options: ['Frère Jacques', 'London Bridge', 'Camptown Races'],
    song: null,
  },
  {
    score: 34,
    title: 'Hark! The Herald Angels Sing',
    category: 'Tune',
    clue: 'A tune from a Gutenberg anniversary celebration became this carol.',
    options: ['London Bridge', 'Oh! Susanna', 'Can-Can'],
    song: null,
  },
  {
    score: 35,
    title: 'O Come, All Ye Faithful',
    category: 'Tune',
    clue: 'A Christmas invitation known in Latin as Adeste Fideles.',
    options: ['Oh! Susanna', 'Funeral March', 'Jingle Bells'],
    song: null,
  },
  {
    score: 36,
    title: 'Greensleeves',
    category: 'Tune',
    clue: 'This English air shares a tune with the carol What Child Is This?',
    options: ['Funeral March', 'Minuet in G', 'Lullaby'],
    song: null,
  },
  {
    score: 37,
    title: 'Frère Jacques',
    category: 'Tune',
    clue: 'A sleeping brother has missed the morning bells.',
    options: ['Minuet in G', 'Morning Mood', 'Good Morning to All'],
    song: null,
  },
  {
    score: 38,
    title: 'Row, Row, Row Your Boat',
    category: 'Tune',
    clue: 'A round about a gentle trip downstream.',
    options: ['Morning Mood', 'Canon in D', 'Bridal Chorus'],
    song: null,
  },
  {
    score: 39,
    title: 'Three Blind Mice',
    category: 'Tune',
    clue: 'Three little animals take off after a farmer’s wife.',
    options: ['Canon in D', 'Habanera', 'Amazing Grace'],
    song: null,
  },
  {
    score: 40,
    title: 'London Bridge',
    category: 'Tune',
    clue: 'An English landmark needs rebuilding in this playground song.',
    options: ['Habanera', 'Deck the Halls', 'God Rest Ye Merry, Gentlemen'],
    song: null,
  },
  {
    score: 41,
    title: 'The Mulberry Bush',
    category: 'Tune',
    clue: 'Children circle a shrub on a frosty morning.',
    options: ['Deck the Halls', 'The First Noel', 'Greensleeves'],
    song: null,
  },
  {
    score: 42,
    title: 'Old MacDonald',
    category: 'Tune',
    clue: 'A farmer’s animals each get a turn in the chorus.',
    options: ['The First Noel', 'O Come, All Ye Faithful', 'Three Blind Mice'],
    song: null,
  },
  {
    score: 43,
    title: 'Oh! Susanna',
    category: 'Tune',
    clue: 'A banjo player heads from Alabama to Louisiana.',
    options: ['O Come, All Ye Faithful', 'Row, Row, Row Your Boat', 'Old MacDonald'],
    song: null,
  },
  {
    score: 44,
    title: 'Camptown Races',
    category: 'Tune',
    clue: 'A race track and a repeated doo-dah refrain.',
    options: ['Row, Row, Row Your Boat', 'The Mulberry Bush', 'Funeral March'],
    song: null,
  },
  {
    score: 45,
    title: 'Moonlight Sonata',
    category: 'Tune',
    clue: 'Rolling triplets open a Beethoven sonata with a nocturnal nickname.',
    options: ['The Mulberry Bush', 'Camptown Races', 'Minuet in G'],
    song: null,
  },
  {
    score: 46,
    title: 'Funeral March',
    category: 'Tune',
    clue: 'This solemn procession forms the third movement of Chopin’s second piano sonata.',
    options: ['Camptown Races', 'New World Largo', 'Morning Mood'],
    song: null,
  },
  {
    score: 47,
    title: 'Can-Can',
    category: 'Tune',
    clue: 'A fast galop from an operetta about Orpheus became a high-kicking dance.',
    options: ['New World Largo', 'Spring', 'Canon in D'],
    song: null,
  },
  {
    score: 48,
    title: 'New World Largo',
    category: 'Tune',
    clue: 'An English horn sings the slow theme of a symphony written in America.',
    options: ['Spring', 'Mountain King', 'Habanera'],
    song: null,
  },
  {
    score: 49,
    title: 'Minuet in G',
    category: 'Tune',
    clue: 'This dance appears in Anna Magdalena Bach’s 1725 notebook.',
    options: ['Mountain King', 'Symphony No. 40', 'Deck the Halls'],
    song: null,
  },
  {
    score: 50,
    title: 'Wednesday',
    category: 'TV',
    clue: 'A cello takes over at a town ceremony in Jericho. Which series follows a student at Nevermore Academy?',
    options: ['Stranger Things', 'Locke & Key', 'The Umbrella Academy'],
  },
  {
    score: 11,
    title: 'Squid Game',
    category: 'TV',
    clue: 'This waltz accompanies players wearing numbered green tracksuits. Which series turns childhood games into a competition for a cash prize?',
    options: ['Alice in Borderland', 'The 8 Show', 'All of Us Are Dead'],
  },
].map((r) => ({ ...scores[r.score], ...r }))
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}
// Keep each mix unique by score, even where there are multiple clues.
const featured = [1, 2, 54, 0, 55, 12, 4, 3, 21, 18, 7, 20, 17, 32, 19]
const unique = new Map()
for (const i of [...featured, ...rounds.keys()]) {
  const key = rounds[i].score
  if (!unique.has(key)) unique.set(key, i)
}
const mixes = {
  all: [...unique.values()]
    .map((i) => (i === 55 ? 13 : i))
    .sort((a, b) => rounds[a].tune.localeCompare(rounds[b].tune, 'en')),
  india: [1, 5, 3, 8, 29, 10, 33, 30, 31, 34],
  screen: [54, 55, 4, 20, 7, 9, 21, 22, 11],
  pop: [2, 0, 6, 32],
}
// The space film and TV show use the same waltz. Keep both clues available.
const firstRun = [1, 0, 54, 2, 13, 12, 4, 3, 21, 18]
function melody(s) {
  return s.tune
}
function contextLine(s) {
  if (s.category === 'Tune') return s.credit
  if (!s.song) return s.title
  return s.category === 'Indian cinema' ? s.title + ' · ' + s.song : s.song + ' · ' + s.title
}
function track(s) {
  return s.category === 'English songs' || s.category === 'K-pop'
}
let order = [],
  last = -1,
  mix = 'all'
try {
  const saved = JSON.parse(localStorage.getItem('interlude-order'))
  if (
    saved?.version === 5 &&
    saved.size === rounds.length &&
    Object.hasOwn(mixes, saved.mix) &&
    Array.isArray(saved.queue) &&
    new Set(saved.queue).size === saved.queue.length &&
    saved.queue.every((i) => mixes[saved.mix].includes(i))
  ) {
    mix = saved.mix
    order = saved.queue
    last = saved.last
  }
} catch {}
function saveMix() {
  try {
    localStorage.setItem(
      'interlude-order',
      JSON.stringify({ version: 5, size: rounds.length, mix, queue: order, last }),
    )
  } catch {}
}
function pick() {
  if (!order.length) {
    order = shuffle([...mixes[mix]])
    if (last === -1 && mix === 'all')
      order = [...firstRun, ...order.filter((i) => !firstRun.includes(i))]
    if (rounds[last]?.notes === rounds[order[0]].notes) order.reverse()
  }
  last = order.shift()
  saveMix()
  return last
}
function selectRound(i, mode) {
  if (!mixes[mode].includes(i)) throw Error('Melody outside collection')
  if (mode !== mix || !order.includes(i)) order = shuffle([...mixes[mode]])
  mix = mode
  order = order.filter((n) => n !== i)
  last = i
  saveMix()
  begin(false, i)
}
