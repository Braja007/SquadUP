const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema(
  {
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    to: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    lobby: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lobby",
      required: true,
    },

    score: {
      type: Number,
      required: [true, "Score is required"],
      min: [1, "Score must be at least 1"],
      max: [5, "Score cannot exceed 5"],
    },

    comment: {
      type: String,
      maxlength: [200, "Comment cannot exceed 200 characters"],
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

ratingSchema.index({ from: 1, to: 1, lobby: 1 }, { unique: true });

ratingSchema.pre("save", function (next) {
  if (this.from.equals(this.to)) {
    return next(new Error("You cannot rate yourself"));
  }
  next();
});

ratingSchema.post("save", async function () {
  const GamerProfile = mongoose.model("GamerProfile");

  const result = await mongoose.model("Rating").aggregate([
    { $match: { to: this.to } },
    {
      $group: {
        _id: "$to",
        avgRating: { $avg: "$score" },
        totalRatings: { $sum: 1 },
      },
    },
  ]);

  if (result.length > 0) {
    await GamerProfile.findOneAndUpdate(
      { userId: this.to },
      {
        avgRating: Math.round(result[0].avgRating * 10) / 10, // round to 1 decimal
        totalRatings: result[0].totalRatings,
      }
    );
  }
});

module.exports = mongoose.model("Rating", ratingSchema);