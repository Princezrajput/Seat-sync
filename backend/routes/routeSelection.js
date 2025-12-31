var express = require("express");
var router = express.Router();
var bus = require("../models/Buses");

router.post("/", async (req, res) => {
  try {
    if (req.body.bId) {
      // Search by bus ID
      const busResult = await bus.findOne({ _id: req.body.bId });
      if (!busResult) {
        return res
          .status(404)
          .json({ status: false, message: "Bus not found" });
      }
      return res.json({ bus: busResult });
    } else {
      // Search by start city and destination
      if (!req.body.startCity || !req.body.destination) {
        return res.status(400).json({
          status: false,
          message: "Start city and destination are required",
        });
      }

      const busResults = await bus.find({
        startCity: req.body.startCity,
        destination: req.body.destination,
      });

      console.log(
        `Found ${busResults.length} buses for ${req.body.startCity} to ${req.body.destination}`
      );

      if (busResults.length === 0) {
        return res.json({
          bus: [],
          message: `No buses found for ${req.body.startCity} to ${req.body.destination}`,
        });
      }

      return res.json({ bus: busResults });
    }
  } catch (err) {
    console.error("Route selection error:", err);
    res.status(500).json({
      status: false,
      message: "Error while searching buses",
      error: err.message,
    });
  }
});

module.exports = router;
