const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/campusevent")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

const CampusEvent = mongoose.model("CampusEvent", {
  event_name: String,
  type: String,
  resource_person: String,
  date: Date,
  location: String,
  registration_status: String,
});

// CREATE
app.post("/campusevent", async (req, res) => {
  try {
    const campusEvent = new CampusEvent(req.body);
    await campusEvent.save();

    res.json(campusEvent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ
app.get("/campusevent", async (req, res) => {
  try {
    const campusEvents = await CampusEvent.find();
    res.json(campusEvents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE
app.put("/campusevent/:id", async (req, res) => {
  try {
    const campusEvent = await CampusEvent.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(campusEvent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
app.delete("/campusevent/:id", async (req, res) => {
  try {
    await CampusEvent.findByIdAndDelete(req.params.id);

    res.json({
      message: "Campus Event Deleted",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});