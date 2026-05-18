const mongoose = require("mongoose");

const lobbySchema = new mongoose.Schema(
    {
        host: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        game: {
            type: String,
            required: [true, "Game is required"],
        },

        title: {
            type: String,
            required: [true, "Lobby title is required"],
            trim: true,
            minlength: [5, "Title must be at least 5 characters"],
            maxlength: [80, "Title cannot exceed 80 characters"],
        },

        description: {
            type: String,
            maxlength: [300, "Description cannot exceed 300 characters"],
            default: "",
        },

        rankRequirement: {
            type: String,
            enum: [
                "Any",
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
            ],
            default: "Any",
        },

        totalSlots: {
            type: Number,
            required: [true, "Total slots is required"],
            min: [2, "Lobby must have at least 2 slots"],
            max: [10, "Lobby cannot have more than 10 slots"],
        },

        filledSlots: {
            type: Number,
            default: 1,
        },

        members: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],

        region: {
            type: String,
            enum: ["NA", "EU", "ASIA", "OCE", "SA", "ME", "AF", "Any"],
            default: "Any",
        },

        language: {
            type: String,
            default: "English",
        },

        playstyle: {
            type: String,
            enum: ["Chill", "Tryhard", "Casual", "Competitive", "Any"],
            default: "Any",
        },

        micRequired: {
            type: Boolean,
            default: false,
        },

        status: {
            type: String,
            enum: ["open", "full", "in-game", "closed"],
            default: "open",
        },
    },
    {
        timestamps: true,
    }
);

lobbySchema.virtual("availableSlots").get(function () {
    return this.totalSlots - this.filledSlots;
});

lobbySchema.pre("save", function (next) {
    if (this.filledSlots >= this.totalSlots) {
        this.status = "full";
    }
    next();
});

lobbySchema.index({ game: 1, status: 1 });
lobbySchema.index({ region: 1 });
lobbySchema.index({ playstyle: 1 });
lobbySchema.index({ createdAt: -1 });

module.exports = mongoose.model("Lobby", lobbySchema);