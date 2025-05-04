import mongoose from "mongoose";

const bloodDonationSchema = new mongoose.Schema({
  donor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  name: {
    type: String
  },
  bloodGroup: {
    type: String,
    enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    required: true,
  },
  donationDate: {
    type: Date,
    default: Date.now,
  },
  location: {
    type: String,
    required: true,
  },
  unitsDonated: {
    type: Number,
    required: true,
  },
});

const BloodDonation = mongoose.model("BloodDonation", bloodDonationSchema);

export default BloodDonation;
