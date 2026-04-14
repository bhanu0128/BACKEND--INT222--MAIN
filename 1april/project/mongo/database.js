import mongoose from "mongoose";

async function run() {
  try {
    // Connect DB
    await mongoose.connect("mongodb://127.0.0.1:27017/firstdb");
    console.log("✅ Connected to MongoDB");

    // Schema
    const userSchema = new mongoose.Schema({
      name: String,
      regno: String,
      contact: String,
      email: String,
      cgpa: Number,
      attendance: Number,
    });

    // Model
    const User = mongoose.model("User", userSchema);

    // Create data
    const newStudent = new User({
      name: "John Doe",
      regno: "123456",
      contact: "1234567890",
      email: "john.doe@example.com",
      cgpa: 3.5,
      attendance: 90
    });

    // Save
    const doc = await newStudent.save();
    console.log("✅ Data saved successfully!");
    console.log(doc);

    mongoose.connection.close(); // optional
  } catch (err) {
    console.error("❌ Error:", err);
  }
}

run();