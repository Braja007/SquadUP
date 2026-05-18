const mongoose = require("mongoose");

// Supported Games List
const SUPPORTED_GAMES = [
  "Valorant",
  "Apex Legends",
  "League of Legends",
  "Fortnite",
  "Call of Duty: Warzone",
  "Overwatch 2",
  "Rocket League",
  "CS2",
  "PUBG",
  "Minecraft",
  "Other",
];

//Ranks (only for Valorant)
const RANKS = [
  "Unranked",
  "Iron",
  "Bronze",
  "Silver",
  "Gold",
  "Platinum",
  "Diamond",
  "Ascendant",
  "Immortal",
  "Radiant",
];

const gamerProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      trim: true,
      minlength: [3, "Username must be at least 3 characters"],
      maxlength: [20, "Username cannot exceed 20 characters"],
      match: [/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers and underscores"],
    },

    avatar: {
      type: String,
      default: "",
    },

    bio: {
      type: String,
      maxlength: [200, "Bio cannot exceed 200 characters"],
      default: "",
    },

    games: {
      type: [String],
      enum: SUPPORTED_GAMES,
      validate: {
        validator: (arr) => arr.length >= 1 && arr.length <= 5,
        message: "Select between 1 and 5 games",
      },
    },

    rank: {
      type: String,
      enum: RANKS,
      default: "Unranked",
    },

    roles: {
      type: [String],
      enum: ["Fragger", "Support", "IGL", "Sniper", "Flex", "Tank", "Healer", "Scout"],
      default: ["Flex"],
    },

    region: {
      type: String,
      enum: ["NA", "EU", "ASIA", "OCE", "SA", "ME", "AF"],
      required: [true, "Region is required"],
    },

    language: {
      type: [String],
      default: ["English"],
    },

    playstyle: {
      type: String,
      enum: ["Chill", "Tryhard", "Casual", "Competitive"],
      default: "Casual",
    },

    avgRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    totalRatings: {
      type: Number,
      default: 0,
    },

    blockedUsers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("GamerProfile", gamerProfileSchema);
module.exports.SUPPORTED_GAMES = SUPPORTED_GAMES;
module.exports.RANKS = RANKS;