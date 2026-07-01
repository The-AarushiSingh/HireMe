import mongoose, { Schema, Document } from "mongoose";

export interface IJob extends Document {
  employerId: mongoose.Types.ObjectId;

  title: string;
  description: string;

  budget: number;
  skillsRequired: string[];

  status: "open" | "closed" | "in_progress";

  createdAt: Date;
  updatedAt: Date;
}

const jobSchema = new Schema<IJob>(
  {
    employerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: { type: String, required: true },
    description: { type: String, required: true },

    budget: { type: Number, required: true },

    skillsRequired: { type: [String], default: [] },

    status: {
      type: String,
      enum: ["open", "closed", "in_progress"],
      default: "open",
    },
  },
  { timestamps: true }
);

export default mongoose.model<IJob>("Job", jobSchema);