//*(When freelancers apply to jobs)

import mongoose, { Schema, Document } from "mongoose";

export interface IApplication extends Document {
  jobId: mongoose.Types.ObjectId;
  freelancerId: mongoose.Types.ObjectId;

  coverLetter?: string;
  proposedBudget?: number;

  status: "pending" | "accepted" | "rejected";
}

const applicationSchema = new Schema<IApplication>(
  {
    jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    freelancerId: { type: Schema.Types.ObjectId, ref: "User", required: true },

    coverLetter: String,
    proposedBudget: Number,

    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model<IApplication>("Application", applicationSchema);