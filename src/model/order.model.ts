//*(When job is accepted → becomes a contract)

import mongoose, { Schema, Document } from "mongoose";

export interface IOrder extends Document {
  jobId: mongoose.Types.ObjectId;
  employerId: mongoose.Types.ObjectId;
  freelancerId: mongoose.Types.ObjectId;

  amount: number;

  status: "active" | "completed" | "cancelled";

  startedAt?: Date;
  completedAt?: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    employerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    freelancerId: { type: Schema.Types.ObjectId, ref: "User", required: true },

    amount: { type: Number, required: true },

    status: {
      type: String,
      enum: ["active", "completed", "cancelled"],
      default: "active",
    },

    startedAt: Date,
    completedAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model<IOrder>("Order", orderSchema);