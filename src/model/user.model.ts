import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  image?: string;

  role: "user" | "employer" | "admin";

  profile: {
    bio?: string;
    skills?: string[];
    location?: string;
  };

  employer?: {
    companyName?: string;
    companyAddress?: string;
    verificationStatus: "pending" | "approved" | "rejected";
    rejectionReason?: string;
    requestedAt?: Date;
    reviewedAt?: Date;
  };

  freelancer?: {
    savedJobs?: mongoose.Types.ObjectId[];
  };

  stats?: {
    rating?: number;
    completedJobs?: number;
    totalEarnings?: number;
  };

  isVerified: boolean;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },

    email: { type: String, required: true, unique: true },
    password: { type: String, select: false },
    image: String,

    role: {
      type: String,
      enum: ["user", "employer", "admin"],
      default: "user",
    },

    profile: {
      bio: String,
      skills: [String],
      location: String,
    },

    employer: {
      companyName: String,
      companyAddress: String,

      verificationStatus: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending",
      },

      rejectionReason: String,
      requestedAt: Date,
      reviewedAt: Date,
    },

    freelancer: {
      savedJobs: [{ type: Schema.Types.ObjectId, ref: "Job" }],
    },

    stats: {
      rating: { type: Number, default: 0 },
      completedJobs: { type: Number, default: 0 },
      totalEarnings: { type: Number, default: 0 },
    },

    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", userSchema);