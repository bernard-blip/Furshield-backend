import mongoose from "mongoose";

const petSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  name: String,
  species: String,
  breed: String,
  age: Number
});

export default mongoose.model("Pet", petSchema);
