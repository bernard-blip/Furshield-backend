import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  petId: { type: mongoose.Schema.Types.ObjectId, ref: "Pet" },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  vetName: String,
  date: Date,
  status: { type: String, default: "pending" }
});

export default mongoose.model("Appointment", appointmentSchema);
