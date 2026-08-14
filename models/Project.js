const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, default: "Untitled Project" },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    canvasHtml: { type: String, default: "" },
    canvasCss: { type: String, default: "" },
    canvasData: { type: Object, default: {} },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", ProjectSchema);
