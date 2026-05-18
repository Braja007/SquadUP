const mongoose = require("mongoose");

const joinRequestSchema = new mongoose.Schema(
    {
        from: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        lobby: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Lobby",
            required: true,
        },

        message: {
            type: String,
            maxlength: [150, "Message cannot exceed 150 characters"],
            default: "",
        },

        status: {
            type: String,
            enum: ["pending", "accepted", "rejected"],
            default: "pending",
        },
    },
    {
        timestamps: true,
    }
);

joinRequestSchema.index({ from: 1, lobby: 1 }, { unique: true });

module.exports = mongoose.model("JoinRequest", joinRequestSchema);