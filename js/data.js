export const BASE_PATH = "./images";

export const CREDITS_DATA = {
  // Confirm the exact KL Rahul credit filename if it differs from 15661.jpg
  leadImage: `${BASE_PATH}/credits/15661.jpg`,
  flowersImage: `${BASE_PATH}/credits/flowers.jpg`,
};

export const PLAYERS_DATA = [
  { id: "virat-kohli", name: "Virat Kohli", image: `${BASE_PATH}/players/virat-kohli.jpg`, isVip: true },
  { id: "ms-dhoni", name: "MS Dhoni", image: `${BASE_PATH}/players/ms-dhoni.jpg`, isVip: true },
  { id: "rohit-sharma", name: "Rohit Sharma", image: `${BASE_PATH}/players/rohit-sharma.jpg`, isVip: true },
  { id: "shreyas-iyer", name: "Shreyas Iyer", image: `${BASE_PATH}/players/shreyas-iyer.jpg`, isVip: true },
  { id: "sachin-tendulkar", name: "Sachin Tendulkar", image: `${BASE_PATH}/players/sachin-tendulkar.jpg`, isVip: false },
  { id: "jasprit-bumrah", name: "Jasprit Bumrah", image: `${BASE_PATH}/players/jasprit-bumrah.jpg`, isVip: false },
  { id: "suryakumar-yadav", name: "Suryakumar Yadav", image: `${BASE_PATH}/players/suryakumar-yadav.jpg`, isVip: false },
  { id: "kl-rahul", name: "KL Rahul", image: `${BASE_PATH}/players/kl-rahul.jpg`, isVip: false },
  { id: "mohammed-siraj", name: "Mohammed Siraj", image: `${BASE_PATH}/players/mohammed-siraj.jpg`, isVip: false },
  { id: "abhishek-sharma", name: "Abhishek Sharma", image: `${BASE_PATH}/players/abhishek-sharma.jpg`, isVip: false },
  { id: "tilak-varma", name: "Tilak Varma", image: `${BASE_PATH}/players/tilak-varma.jpg`, isVip: false },
  { id: "nitish-kumar-reddy", name: "Nitish Kumar Reddy", image: `${BASE_PATH}/players/nitish-kumar-reddy.jpg`, isVip: false },
  { id: "ishan-kishan", name: "Ishan Kishan", image: `${BASE_PATH}/players/ishan-kishan.jpg`, isVip: false },
  { id: "shubman-gill", name: "Shubman Gill", image: `${BASE_PATH}/players/shubman-gill.jpg`, isVip: false },
  { id: "vaibhav-sooryavanshi", name: "Vaibhav Sooryavanshi", image: `${BASE_PATH}/players/vaibhav-sooryavanshi.jpg`, isVip: false },
  { id: "hardik-pandya", name: "Hardik Pandya", image: `${BASE_PATH}/players/hardik-pandya.jpg`, isVip: false },
];

export const MANIFESTATIONS_DATA = [
  {
    playerId: "shreyas-iyer",
    title: "Shreyas Iyer",
    text: "Calm finishes, captaincy poise, and big knocks under lights.",
    images: [`${BASE_PATH}/manifestations/shreyas-iyer-manifest.jpg`],
  },
  {
    playerId: "virat-kohli",
    title: "Virat Kohli",
    text: "Relentless chase energy and unforgettable 2027 milestones.",
    images: [
      `${BASE_PATH}/manifestations/virat-kohli-manifest-1.jpg`,
      `${BASE_PATH}/manifestations/virat-kohli-manifest-2.jpg`,
    ],
  },
  {
    playerId: "ms-dhoni",
    title: "MS Dhoni",
    text: "Ice-cold composure and timeless legacy moments.",
    images: [`${BASE_PATH}/manifestations/ms-dhoni-manifest.jpg`],
  },
  {
    playerId: "rohit-sharma",
    title: "Rohit Sharma",
    text: "Fearless powerplay starts and silverware energy.",
    images: [
      `${BASE_PATH}/manifestations/rohit-sharma-manifest-1.jpg`,
      `${BASE_PATH}/manifestations/rohit-sharma-manifest-2.jpg`,
    ],
  },
  // Non-VIP players intentionally have no images so they render text-only slides
  ...PLAYERS_DATA.filter((p) => !p.isVip).map((p) => ({
    playerId: p.id,
    title: p.name,
    text: `Manifesting a massive 2027 season for ${p.name}.`,
    images: [],
  })),
];

export const RIDES_DATA = [
  { id: "bmw", label: "BMW", image: `${BASE_PATH}/rides/bmw.jpg` },
  { id: "audi", label: "Audi", image: `${BASE_PATH}/rides/audi.jpg` },
  { id: "mercedes", label: "Mercedes", image: `${BASE_PATH}/rides/mercedes.jpg` },
  { id: "rolls-royce", label: "Rolls-Royce", image: `${BASE_PATH}/rides/rolls-royce.jpg` },
  { id: "porsche", label: "Porsche", image: `${BASE_PATH}/rides/porsche.jpg` },
  { id: "jet", label: "Private Jet", image: `${BASE_PATH}/rides/jet.jpg` },
];

export const STADIUM_DATA = {
  clouds: [
    `${BASE_PATH}/stadium/clouds-1.jpg`,
    `${BASE_PATH}/stadium/clouds-2.jpg`,
  ],
  views: [
    `${BASE_PATH}/stadium/stadium-1.jpg`,
    `${BASE_PATH}/stadium/stadium-2.jpg`,
    `${BASE_PATH}/stadium/stadium-3.jpg`,
    `${BASE_PATH}/stadium/stadium-4.jpg`,
  ],
};
