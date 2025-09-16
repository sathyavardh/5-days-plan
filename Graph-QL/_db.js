// _db.js

let games = [
  {
    id: "1",
    title: "The Legend of Zelda: Breath of the Wild",
    platform: ["Nintendo Switch", "Wii U"],
  },
  {
    id: "2",
    title: "Elden Ring",
    platform: ["PlayStation 5", "Xbox Series X", "PC"],
  },
  {
    id: "3",
    title: "God of War Ragnarok",
    platform: ["PlayStation 4", "PlayStation 5"],
  },
    {
    id: "4",
    title: "Lord Of Rings",
    platform: ["PlayStation 4", "PlayStation 5"],
  },
];

let reviews = [
  {
    id: "101",
    rating: 5,
    content: "An absolute masterpiece. Exploration is unmatched!",
    author_id: "201", // John Doe
    game_id: "1",     // The Legend of Zelda: Breath of the Wild
  },
  {
    id: "102",
    rating: 4,
    content: "Challenging yet rewarding gameplay.",
    author_id: "202", // Jane Smith
    game_id: "2",     // Elden Ring
  },
  {
    id: "103",
    rating: 3,
    content: "Good story, but combat felt repetitive.",
    author_id: "203", // Alice Johnson
    game_id: "3",     // God of War Ragnarok
  },

    {
    id: "104",
    rating: 3,
    content: "Exciting.",
    author_id: "201", // John Doe
    game_id: "1",      // The Legend of Zelda: Breath of the Wild
  },
];


let authors = [
  {
    id: "201",
    name: "John Doe",
    verified: true,
  },
  {
    id: "202",
    name: "Jane Smith",
    verified: false,
  },
  {
    id: "203",
    name: "Alice Johnson",
    verified: true,
  },
];

export default {games, authors, reviews};