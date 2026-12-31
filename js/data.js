// js/data.js — Command Hub 2027 (Happy-New-Year)

export const VIP_PLAYERS = new Set([
  "MS Dhoni",
  "Virat Kohli",
  "Rohit Sharma",
  "KL Rahul"
]);

export const VIP_GUESTS = new Set([
  "nidhi",
  "ridhi",
  "nandita",
  "ekta",
  "madhuri"
]);

export const CREDITS_DATA = {
  creator: "Sachin Karthik",
  watermark: "Creator: Sachin Karthik",
  heroPortrait: "./images/credits/15661.jpg",
  backdrop: "./images/credits/15662.jpg",
  headline: "Crafted with heart by Sachin Karthik",
  thanks:
    "Thanks for opening Command Hub 2027 and remaining until the very last slide. May 2027 bring you calm chases, golden nights, and memories that stay."
};

export const BROTHER_BONUS_WISH = {
  from: "Sachin Karthik",
  badge: "Special Wishes from Your Lovely Brother",
  title: "A 2027 Keepsake Note for You",
  message:
    "No matter how loud the stands get or how late the nights run, I’m always cheering for your biggest wins in 2027. Keep your circle close, protect your peace, and step into every chapter like it’s already yours."
};

export const RIDES = [
  {
    id: "bmw",
    name: "BMW",
    themeClass: "ride-theme-bmw",
    accent: "#60a5fa",
    tagline: "Sharp corners, clean acceleration, zero hesitation.",
    images: ["./images/rides/bmw-1.jpg", "./images/rides/bmw-2.jpg"]
  },
  {
    id: "porsche",
    name: "Porsche",
    themeClass: "ride-theme-porsche",
    accent: "#f59e0b",
    tagline: "Timeless silhouette built for midnight highways.",
    images: ["./images/rides/porsche-1.jpg", "./images/rides/porsche-2.jpg"]
  },
  {
    id: "mercedes",
    name: "Mercedes",
    themeClass: "ride-theme-mercedes",
    accent: "#cbd5e1",
    tagline: "Quiet power and velvet composure under pressure.",
    images: ["./images/rides/mercedes-1.jpg", "./images/rides/mercedes-2.jpg"]
  },
  {
    id: "audi",
    name: "Audi",
    themeClass: "ride-theme-audi",
    accent: "#f87171",
    tagline: "Precision grip from the first yard to the finish.",
    images: ["./images/rides/audi-1.jpg", "./images/rides/audi-2.jpg"]
  },
  {
    id: "rolls-royce",
    name: "Rolls Royce",
    themeClass: "ride-theme-rr",
    accent: "#f472b6",
    tagline: "Blossom avenues, dusk skies, and royal arrival.",
    images: [
      "./images/rides/15679.jpg",
      "./images/rides/15677.jpg",
      "./images/rides/15678.jpg"
    ]
  },
  {
    id: "private-jet",
    name: "Private Jet",
    themeClass: "ride-theme-jet",
    accent: "#c084fc",
    tagline: "Above the clouds, straight into 2027.",
    images: ["./images/rides/15676.jpg"]
  }
];

export const STADIUM_REVEAL = {
  skyPainted: "./images/stadium/15740.jpg",
  skyBirds: "./images/stadium/15741.jpg",
  skyline: "./images/stadium/15812.jpg",
  pavilion: "./images/stadium/15813.jpg"
};

export const PLAYERS = [
  {
    id: "ms-dhoni",
    name: "MS Dhoni",
    portraits: ["./images/players/ms-dhoni-1.jpg"],
    manifestations: [
      "./images/manifestations/15689.jpg",
      "./images/manifestations/15690.jpg",
      "./images/manifestations/15688.jpg"
    ],
    manifestTitle: "2027 Golden Stage Walk",
    manifestCaption: "Stepping toward the lights one more time with every trophy story echoing behind him.",
    vaultLetter:
      "Some nights don’t need noise to feel historic. Opening this vault for MS Dhoni is about gratitude—for every calm last over, every slow-burn chase, and the quiet belief that patience always wins in the end.",
    fanNote:
      "Thanks for being one of the best fans of MS Dhoni! 💛 Here’s to keeping your cool when the scoreboard tightens and celebrating every small grace in 2027.",
    foilGradient: "linear-gradient(135deg, #fef08a, #f59e0b 45%, #fef9c3)",
    stamps: [
      { code: "MD-01", title: "Last-Ball Stillness", theme: "Calm Chase", bg: "#1e1b18", msg: "Silence before the roar—trusting the process until the final delivery." },
      { code: "MD-02", title: "Walk to the Stage", theme: "Legacy Glow", bg: "#2b2110", msg: "Every step toward the spotlight carries years of unspoken sacrifice." },
      { code: "MD-03", title: "Keeper’s Instinct", theme: "Sharp Focus", bg: "#172026", msg: "Reading the moment a fraction of a second before everyone else." },
      { code: "MD-04", title: "Yellow Horizon", theme: "Homecoming", bg: "#33260e", msg: "Some bonds never fade with seasons; they just deepen." },
      { code: "MD-05", title: "Finisher’s Oath", theme: "Closure", bg: "#141416", msg: "Finish what you started with dignity and a smile." }
    ]
  },
  {
    id: "virat-kohli",
    name: "Virat Kohli",
    portraits: ["./images/players/virat-kohli-1.jpg"],
    manifestations: [
      "./images/manifestations/15680.jpg",
      "./images/manifestations/15682.jpg",
      "./images/manifestations/15685.jpg"
    ],
    manifestTitle: "Crown Under Floodlights",
    manifestCaption: "Arms raised to the night sky as hunger turns into pure silverware.",
    vaultLetter:
      "This vault belongs to relentless standards. Virat Kohli’s story has always reminded us that caring deeply is never a flaw—it’s the fuel that carries you through doubters, droughts, and unforgettable comebacks.",
    fanNote:
      "Thanks for being one of the best fans of Virat Kohli! 🔥 May 2027 match your intensity with breakthroughs that feel earned down to the last run.",
    foilGradient: "linear-gradient(135deg, #fecaca, #dc2626 48%, #fde68a)",
    stamps: [
      { code: "VK-01", title: "Relentless Pulse", theme: "Obsession", bg: "#2a0d12", msg: "Never coasting on yesterday’s hundred." },
      { code: "VK-02", title: "Red & Gold Sky", theme: "Catharsis", bg: "#381216", msg: "The weight lifting off your shoulders all at once." },
      { code: "VK-03", title: "Chase Blueprint", theme: "Endurance", bg: "#1b1424", msg: "Turning impossible targets into routine." },
      { code: "VK-04", title: "Roar of Gratitude", theme: "Connection", bg: "#2d1912", msg: "Giving the crowd every ounce you have left." },
      { code: "VK-05", title: "Standard Bearer", theme: "Discipline", bg: "#15151a", msg: "Fitness, fire, and zero shortcuts in 2027." }
    ]
  },
  {
    id: "rohit-sharma",
    name: "Rohit Sharma",
    portraits: ["./images/players/rohit-sharma-1.jpg"],
    manifestations: [
      "./images/manifestations/15687.jpg",
      "./images/manifestations/15686.jpg",
      "./images/manifestations/15683.jpg",
      "./images/manifestations/15684.jpg",
      "./images/manifestations/15685.jpg"
    ],
    manifestTitle: "Silverware & Stillness",
    manifestCaption: "Holding the prize close after turning effortless timing into history.",
    vaultLetter:
      "Few things feel as comforting as a Rohit Sharma cover drive on a clear afternoon. Unlocking this keepsake is a reminder to move with warmth, lift the room around you, and let your craft speak without shouting.",
    fanNote:
      "Thanks for being one of the best fans of Rohit Sharma! 💙 Wishing you effortless mornings, fearless powerplays, and big smiles all through 2027.",
    foilGradient: "linear-gradient(135deg, #bae6fd, #2563eb 50%, #e0f2fe)",
    stamps: [
      { code: "RS-01", title: "Pull-Shot Breeze", theme: "Timing", bg: "#0f2338", msg: "Power that looks like it took no effort at all." },
      { code: "RS-02", title: "Dressing-Room Anchor", theme: "Generosity", bg: "#182232", msg: "Making younger teammates feel ten feet tall." },
      { code: "RS-03", title: "Quiet Embrace", theme: "Triumph", bg: "#12263a", msg: "Closing your eyes just to memorize the moment." },
      { code: "RS-04", title: "Mumbai Dusk", theme: "Belonging", bg: "#1e1b2e", msg: "Always returning to the streets that shaped you." },
      { code: "RS-05", title: "Unfiltered Joy", theme: "Laughter", bg: "#272116", msg: "Winning without losing your humor." }
    ]
  },
  {
    id: "kl-rahul",
    name: "KL Rahul",
    portraits: ["./images/players/kl-rahul-1.jpg"],
    manifestations: ["./images/manifestations/kl-rahul.jpg"],
    manifestTitle: "Poise at the Finish",
    manifestCaption: "Calm eyes, composed stance, and a trophy night earned in silence.",
    vaultLetter:
      "There’s real grace in surviving every narrative without losing your elegance. This vault honors KL Rahul’s poise—the art of staying steady when the noise gets loud and answering on the field.",
    fanNote:
      "Thanks for being one of the best fans of KL Rahul! ✨ Here’s to quiet resilience, classy innings, and 2027 proving every ounce of your patience.",
    foilGradient: "linear-gradient(135deg, #e2e8f0, #64748b 50%, #f8fafc)",
    stamps: [
      { code: "KL-01", title: "Soft Hands", theme: "Craft", bg: "#1c222b", msg: "Elegance that outlasts every trend." },
      { code: "KL-02", title: "Weathering Storms", theme: "Composure", bg: "#171d24", msg: "Letting innings do the talking." },
      { code: "KL-03", title: "Tailored Calm", theme: "Identity", bg: "#262529", msg: "Confidence that never needs volume." },
      { code: "KL-04", title: "Late-Order Resolve", theme: "Adaptability", bg: "#132226", msg: "Stepping into any role the team asks." },
      { code: "KL-05", title: "Golden Exhale", theme: "Relief", bg: "#241f18", msg: "The peace after a long, honest climb." }
    ]
  },
  {
    id: "shubman-gill",
    name: "Shubman Gill",
    portraits: ["./images/players/shubman-gill-1.jpg"],
    manifestations: ["./images/manifestations/shubman-gill.jpg"],
    manifestTitle: "New-Era Coronation",
    manifestCaption: "Bat raised under stadium lights as the next decade opens.",
    vaultLetter: "A vault for front-foot ambition—watching Shubman Gill carry modern elegance into high-stakes nights.",
    fanNote: "Thanks for being one of the best fans of Shubman Gill! 🌟 Big milestones and fearless starts ahead in 2027.",
    foilGradient: "linear-gradient(135deg, #a5f3fc, #0284c7 50%, #f0f9ff)",
    stamps: [
      { code: "SG-01", title: "Down the Track", theme: "Audacity", bg: "#0e2636", msg: "Meeting pressure on the rise." },
      { code: "SG-02", title: "Dawn Captaincy", theme: "Stewardship", bg: "#162033", msg: "Learning to lead while still dreaming." },
      { code: "SG-03", title: "Square Cut", theme: "Geometry", bg: "#112b2e", msg: "Precision carved out of practice." },
      { code: "SG-04", title: "Motera Echo", theme: "Scale", bg: "#211d36", msg: "Built for six-figure crowds." },
      { code: "SG-05", title: "First Light", theme: "Momentum", bg: "#1f2924", msg: "The morning after the breakthrough." }
    ]
  },
  {
    id: "abhishek-sharma",
    name: "Abhishek Sharma",
    portraits: ["./images/players/abhishek-sharma-1.jpg"],
    manifestations: ["./images/manifestations/abhishek-sharma.jpg"],
    manifestTitle: "Orange Sky Ignition",
    manifestCaption: "First-ball intent lighting up the boundary cushions in 2027.",
    vaultLetter: "A vault for fearless tempo—Abhishek Sharma turning powerplay overs into pure cinema.",
    fanNote: "Thanks for being one of the best fans of Abhishek Sharma! 🧡 Unstoppable starts and loud nights in 2027.",
    foilGradient: "linear-gradient(135deg, #fed7aa, #ea580c 50%, #ffedd5)",
    stamps: [
      { code: "AS-01", title: "First-Over Spark", theme: "Tempo", bg: "#33170b", msg: "Changing the math before fielders blink." },
      { code: "AS-02", title: "Arc Cleared", theme: "Fearlessness", bg: "#2b1215", msg: "Swinging with a full heart." },
      { code: "AS-03", title: "Saffron Flare", theme: "Energy", bg: "#38210c", msg: "Coloring the whole evening bright." },
      { code: "AS-04", title: "No Reverse Gear", theme: "Conviction", bg: "#1f1620", msg: "Committed to the shot you chose." },
      { code: "AS-05", title: "Crowd Levitation", theme: "Euphoria", bg: "#2d140c", msg: "When the whole stand rises together." }
    ]
  },
  {
    id: "nitish-kumar-reddy",
    name: "Nitish Kumar Reddy",
    portraits: ["./images/players/nitish-reddy-1.jpg"],
    manifestations: ["./images/manifestations/nitish-reddy.jpg"],
    manifestTitle: "All-Rounder’s Rise",
    manifestCaption: "Ball in hand or bat aloft, standing tall for his people.",
    vaultLetter: "A vault for homegrown grit—Nitish Kumar Reddy proving that heart bridges every gap.",
    fanNote: "Thanks for being one of the best fans of Nitish Kumar Reddy! ⚡ Pride, grit, and big 2027 spells ahead.",
    foilGradient: "linear-gradient(135deg, #fde68a, #d97706 50%, #fef3c7)",
    stamps: [
      { code: "NK-01", title: "Dual Threat", theme: "Versatility", bg: "#2b1f0d", msg: "Affecting the game with both crafts." },
      { code: "NK-02", title: "Telugu Pride", theme: "Roots", bg: "#331912", msg: "Carrying home soil onto global turf." },
      { code: "NK-03", title: "Seam & Steel", theme: "Resilience", bg: "#192229", msg: "Running in hard when legs ache." },
      { code: "NK-04", title: "Salute to the Stand", theme: "Humility", bg: "#262014", msg: "Remembering who clapped first." },
      { code: "NK-05", title: "Breakout Crest", theme: "Ascent", bg: "#182620", msg: "From promise to certainty." }
    ]
  },
  {
    id: "tilak-varma",
    name: "Tilak Varma",
    portraits: ["./images/players/tilak-varma-1.jpg"],
    manifestations: ["./images/manifestations/tilak-varma.jpg"],
    manifestTitle: "Composed Under Fire",
    manifestCaption: "Rebuilding from collapse and finishing with a calm nod.",
    vaultLetter: "A vault for middle-order bravery—Tilak Varma’s maturity under scoreboard pressure.",
    fanNote: "Thanks for being one of the best fans of Tilak Varma! 💙 Steady nerves and clutch finishes in 2027.",
    foilGradient: "linear-gradient(135deg, #bfdbfe, #1d4ed8 50%, #dbeafe)",
    stamps: [
      { code: "TV-01", title: "Repair Job", theme: "Temperament", bg: "#111f36", msg: "Stabilizing the innings without panic." },
      { code: "TV-02", title: "Left-Hand Whip", theme: "Innovation", bg: "#1b1933", msg: "Finding gaps that weren’t there." },
      { code: "TV-03", title: "Deccan Grit", theme: "Perseverance", bg: "#12262b", msg: "Quietly earning every cap." },
      { code: "TV-04", title: "Death-Over Nerve", theme: "Clarity", bg: "#24192b", msg: "Thinking straight at 140 km/h." },
      { code: "TV-05", title: "Unfinished Chapter", theme: "Promise", bg: "#17241e", msg: "The best innings are still ahead." }
    ]
  },
  {
    id: "vaibhav-sooryavanshi",
    name: "Vaibhav Sooryavanshi",
    portraits: ["./images/players/vaibhav-sooryavanshi-1.jpg"],
    manifestations: ["./images/manifestations/vaibhav-sooryavanshi.jpg"],
    manifestTitle: "Fearless First Brush",
    manifestCaption: "Youth without hesitation, turning every stage into a canvas.",
    vaultLetter: "A vault for pure wonder—Vaibhav Sooryavanshi reminding us how exciting cricket feels before overthinking sets in.",
    fanNote: "Thanks for being one of the best fans of Vaibhav Sooryavanshi! 🌱 Bold swings and bright horizons in 2027.",
    foilGradient: "linear-gradient(135deg, #bbf7d0, #16a34a 50%, #dcfce7)",
    stamps: [
      { code: "VS-01", title: "Zero Fear", theme: "Youth", bg: "#11291b", msg: "Playing the ball, not the reputation." },
      { code: "VS-02", title: "Fresh Ink", theme: "Beginning", bg: "#182b24", msg: "Page one of a long book." },
      { code: "VS-03", title: "Clean Swing", theme: "Freedom", bg: "#242912", msg: "Bat speed born from joy." },
      { code: "VS-04", title: "Wide-Eyed Wonder", theme: "Curiosity", bg: "#142230", msg: "Absorbing every lesson fast." },
      { code: "VS-05", title: "2027 Spark", theme: "Discovery", bg: "#281b14", msg: "Watching a legend warm up." }
    ]
  },
  {
    id: "mohammed-siraj",
    name: "Mohammed Siraj",
    portraits: ["./images/players/mohammed-siraj-1.jpg"],
    manifestations: ["./images/manifestations/mohammed-siraj.jpg"],
    manifestTitle: "Miya’s Stadium Roar",
    manifestCaption: "Seam upright, arms wide, and an entire city chanting his name.",
    vaultLetter: "A vault for unbreakable heart—Mohammed Siraj running in like every ball is a personal vow.",
    fanNote: "Thanks for being one of the best fans of Mohammed Siraj! 🦁 Fire, loyalty, and roaring breakthroughs in 2027.",
    foilGradient: "linear-gradient(135deg, #fde047, #b45309 50%, #fef9c3)",
    stamps: [
      { code: "MSJ-01", title: "Seventh Spell", theme: "Heart", bg: "#2e1610", msg: "Finding one more gear on empty." },
      { code: "MSJ-02", title: "Hyderabad Pride", theme: "Loyalty", bg: "#241b12", msg: "Never forgetting where you started." },
      { code: "MSJ-03", title: "Wobble Seam", theme: "Craft", bg: "#15222b", msg: "Movement that deceives veteran eyes." },
      { code: "MSJ-04", title: "Arms Outstretched", theme: "Emotion", bg: "#331419", msg: "Wearing every wicket on your sleeve." },
      { code: "MSJ-05", title: "Night-Watchman Shield", theme: "Sacrifice", bg: "#1c1c24", msg: "Doing the thankless work." }
    ]
  },
  {
    id: "sachin-tendulkar",
    name: "Sachin Tendulkar",
    portraits: ["./images/players/sachin-tendulkar-1.jpg"],
    manifestations: ["./images/manifestations/sachin-tendulkar.jpg"],
    manifestTitle: "Timeless Golden Salute",
    manifestCaption: "Generations standing as one beneath a timeless sky.",
    vaultLetter: "A vault for the foundation of it all—Sachin Tendulkar’s devotion as a compass for 2027.",
    fanNote: "Thanks for being one of the best fans of Sachin Tendulkar! 🏏 Forever-class memories and enduring grace in 2027.",
    foilGradient: "linear-gradient(135deg, #93c5fd, #1e40af 50%, #eff6ff)",
    stamps: [
      { code: "ST-01", title: "Straight Bat", theme: "Purity", bg: "#111e38", msg: "Honesty in every fundamental." },
      { code: "ST-02", title: "Twenty-Four Winters", theme: "Longevity", bg: "#261d12", msg: "Staying relevant across eras." },
      { code: "ST-03", title: "Wankhede Dusk", theme: "Reverence", bg: "#182430", msg: "A city holding its breath together." },
      { code: "ST-04", title: "Silent Preparation", theme: "Sacrifice", bg: "#1e1a29", msg: "Thousands of balls before the camera." },
      { code: "ST-05", title: "Eternal Benchmark", theme: "Heritage", bg: "#2b2210", msg: "The standard others measure by." }
    ]
  },
  {
    id: "ishan-kishan",
    name: "Ishan Kishan",
    portraits: ["./images/players/ishan-kishan-1.jpg"],
    manifestations: ["./images/manifestations/ishan-kishan.jpg"],
    manifestTitle: "Electric Finish",
    manifestCaption: "Adrenaline, grin, and boundaries flowing on cue.",
    vaultLetter: "A vault for unscripted spark—Ishan Kishan bringing color and urgency to every over.",
    fanNote: "Thanks for being one of the best fans of Ishan Kishan! 💥 High energy and fearless nights in 2027.",
    foilGradient: "linear-gradient(135deg, #f9a8d4, #db2777 50%, #fce7f3)",
    stamps: [
      { code: "IK-01", title: "Pocket Dynamo", theme: "Spark", bg: "#311224", msg: "Instant momentum out of nowhere." },
      { code: "IK-02", title: "Glovework Reflex", theme: "Agility", bg: "#15252e", msg: "Alive to every deflection." },
      { code: "IK-03", title: "Neon Confetti", theme: "Celebration", bg: "#2b1433", msg: "Joy that’s contagious." },
      { code: "IK-04", title: "Inside-Out Loft", theme: "Boldness", bg: "#331b12", msg: "Backing the audacious option." },
      { code: "IK-05", title: "Bounce Back", theme: "Spirit", bg: "#19261e", msg: "Smiling through the reset." }
    ]
  },
  {
    id: "hardik-pandya",
    name: "Hardik Pandya",
    portraits: ["./images/players/hardik-pandya-1.jpg"],
    manifestations: [
      "./images/manifestations/15697.jpg",
      "./images/manifestations/15696.jpg"
    ],
    manifestTitle: "Tricolor & Redemption",
    manifestCaption: "Standing tall in the spotlight after carrying the hardest over.",
    vaultLetter: "A vault for thick skin—Hardik Pandya turning boos into belief and finishing under maximum glare.",
    fanNote: "Thanks for being one of the best fans of Hardik Pandya! 👑 Big-stage nerve and unforgettable 2027 moments ahead.",
    foilGradient: "linear-gradient(135deg, #fdba74, #0369a1 55%, #4ade80)",
    stamps: [
      { code: "HP-01", title: "Final-Over Nerve", theme: "Clutch", bg: "#102236", msg: "Owning the moment everyone avoided." },
      { code: "HP-02", title: "Flag on Shoulders", theme: "Pride", bg: "#2e1c10", msg: "Heavy fabric, lighter heart." },
      { code: "HP-03", title: "Swagger & Armor", theme: "Self-Belief", bg: "#24162b", msg: "Letting critics talk while you bowl." },
      { code: "HP-04", title: "Six-Hit Reset", theme: "Power", bg: "#33190e", msg: "One swing flips the dressing room." },
      { code: "HP-05", title: "Crown Lifted", theme: "Resolution", bg: "#122920", msg: "Earned through every scar." }
    ]
  },
  {
    id: "suryakumar-yadav",
    name: "Suryakumar Yadav",
    portraits: ["./images/players/suryakumar-yadav-1.jpg"],
    manifestations: [
      "./images/manifestations/15695.jpg",
      "./images/manifestations/15694.jpg",
      "./images/manifestations/15693.jpg"
    ],
    manifestTitle: "360° Sky Symphony",
    manifestCaption: "Confetti falling as impossible angles become signature art.",
    vaultLetter: "A vault for imagination—Suryakumar Yadav proving there’s always another way to beat the field.",
    fanNote: "Thanks for being one of the best fans of Suryakumar Yadav! ✨ Creative wins and pure magic in 2027.",
    foilGradient: "linear-gradient(135deg, #c4b5fd, #2563eb 50%, #f472b6)",
    stamps: [
      { code: "SKY-01", title: "Fine-Leg Scoop", theme: "Artistry", bg: "#141c38", msg: "Turning geometry into poetry." },
      { code: "SKY-02", title: "Heart to the Stands", theme: "Warmth", bg: "#2e1428", msg: "Gratitude framed in silver." },
      { code: "SKY-03", title: "Boundary Relay", theme: "Presence", bg: "#10282e", msg: "Inches of grace on the rope." },
      { code: "SKY-04", title: "360° Compass", theme: "Freedom", bg: "#221636", msg: "No dead zones in your game." },
      { code: "SKY-05", title: "Champion’s Grin", theme: "Wonder", bg: "#1b2418", msg: "Still amazed by the ride." }
    ]
  },
  {
    id: "jasprit-bumrah",
    name: "Jasprit Bumrah",
    portraits: ["./images/players/15815.jpg", "./images/players/15814.jpg"],
    manifestations: ["./images/manifestations/jasprit-bumrah.jpg"],
    manifestTitle: "Unplayable Perfection",
    manifestCaption: "A brief run-up, a whisper of seam, and total command of the crease.",
    vaultLetter: "A vault for surgical mastery—Jasprit Bumrah showing that precision silences every storm.",
    fanNote: "Thanks for being one of the best fans of Jasprit Bumrah! 🎯 Pinpoint execution and dominant spells in 2027.",
    foilGradient: "linear-gradient(135deg, #93c5fd, #0f172a 55%, #38bdf8)",
    stamps: [
      { code: "JB-01", title: "Toe-Crusher", theme: "Execution", bg: "#0f1726", msg: "Zero margin for the batter." },
      { code: "JB-02", title: "Short-Fuse March", theme: "Authority", bg: "#172033", msg: "Commanding the pitch in six strides." },
      { code: "JB-03", title: "Slower Ball Mirage", theme: "Deception", bg: "#1b1629", msg: "Changing pace without changing shape." },
      { code: "JB-04", title: "Blue & Gold Wall", theme: "Reliability", bg: "#102536", msg: "The spell captains reach for first." },
      { code: "JB-05", title: "Ice in the Seam", theme: "Mastery", bg: "#16191f", msg: "Quietly unmatched." }
    ]
  },
  {
    id: "rajat-patidar",
    name: "Rajat Patidar",
    portraits: ["./images/players/rajat-patidar-1.jpg"],
    manifestations: ["./images/manifestations/rajat-patidar.jpg"],
    manifestTitle: "Crimson Crest Rising",
    manifestCaption: "Leading from the front with crisp wrists and calm conviction.",
    vaultLetter: "A vault for late-blooming brilliance—Rajat Patidar’s reminder that your moment can arrive louder than expected.",
    fanNote: "Thanks for being one of the best fans of Rajat Patidar! ❤️ Bold leadership and unforgettable nights in 2027.",
    foilGradient: "linear-gradient(135deg, #fca5a5, #b91c1c 50%, #fef2f2)",
    stamps: [
      { code: "RP-01", title: "Spin-Zone Mastery", theme: "Authority", bg: "#2e0f14", msg: "Stepping out to own the middle overs." },
      { code: "RP-02", title: "Bat on Shoulder", theme: "Composure", bg: "#241216", msg: "Unbothered by the occasion." },
      { code: "RP-03", title: "Crimson Captaincy", theme: "Courage", bg: "#33141a", msg: "Carrying the badge with pride." },
      { code: "RP-04", title: "Lofted Drive", theme: "Clarity", bg: "#1c1522", msg: "Clean contact, zero fuss." },
      { code: "RP-05", title: "Chinnaswamy Dusk", theme: "Belonging", bg: "#2b1812", msg: "Home crowd in full voice." }
    ]
  },
  {
    id: "shreyas-iyer",
    name: "Shreyas Iyer",
    portraits: ["./images/players/15822.jpg", "./images/players/15821.jpg"],
    manifestations: ["./images/manifestations/15703.jpg"],
    manifestTitle: "Trophy Night Resolve",
    manifestCaption: "Steady gaze beside the silverware—built for high-stakes leadership.",
    vaultLetter: "A vault for tactical poise—Shreyas Iyer guiding innings and dressing rooms with sharp clarity.",
    fanNote: "Thanks for being one of the best fans of Shreyas Iyer! 🏆 Big calls, calm heads, and 2027 glory ahead.",
    foilGradient: "linear-gradient(135deg, #fda4af, #e11d48 50%, #fde68a)",
    stamps: [
      { code: "SI-01", title: "Middle-Order Anchor", theme: "Structure", bg: "#2e1018", msg: "Holding the spine together." },
      { code: "SI-02", title: "Trophy Gaze", theme: "Ambition", bg: "#24161a", msg: "Eyes locked on the next title." },
      { code: "SI-03", title: "Whip Through Midwicket", theme: "Timing", bg: "#172030", msg: "Punishing anything slightly straight." },
      { code: "SI-04", title: "Tricolor Fist", theme: "Resolve", bg: "#132436", msg: "Backing the squad through every phase." },
      { code: "SI-05", title: "Captain’s Ledger", theme: "Strategy", bg: "#291c14", msg: "Winning with calm decisions." }
    ]
  }
];
