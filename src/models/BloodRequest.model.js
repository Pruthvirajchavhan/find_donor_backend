import mongoose from "mongoose";

const bloodRequestSchema = new mongoose.Schema({
  requester: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  bloodGroup: {
    type: String,
    enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    required: true,
  },
  unitsRequired: {
    type: Number,
    required: true,
  },
  hospital: String,
  city: String,
  requestDate: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ["pending", "fulfilled", "cancelled"],
    default: "pending",
  },
});

const BloodRequest = mongoose.model("BloodRequest", bloodRequestSchema);

export default BloodRequest;
