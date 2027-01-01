import mongoose from "mongoose";

export const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

const jobSchema = new mongoose.Schema(
  {
    company: { type: String, required: [true, "Company is required"], trim: true },
    role: { type: String, required: [true, "Role is required"], trim: true },
    status: { type: String, enum: STATUSES, default: "Applied" },
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);
