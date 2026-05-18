const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    reported: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    lobby: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lobby",
      default: null,
    },

    reason: {
      type: String,
      enum: [
        "Toxic behavior",
        "Harassment",
        "Cheating",
        "AFK / Not playing",
        "Hate speech",
        "Spam",
        "Other",
      ],
      required: [true, "Reason is required"],
    },

    details: {
      type: String,
      maxlength: [500, "Details cannot exceed 500 characters"],
      default: "",
    },

    status: {
      type: String,
      enum: ["pending", "reviewed", "dismissed"],
      default: "pending",
    },

    adminNote: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

reportSchema.index({ reporter: 1, reported: 1, lobby: 1 }, { unique: true });

reportSchema.pre("save", function (next) {
  if (this.reporter.equals(this.reported)) {
    return next(new Error("You cannot report yourself"));
  }
  next();
});

module.exports = mongoose.model("Report", reportSchema);