// Script to add sample buses to the database
const mongoose = require("mongoose");
const Bus = require("./models/Buses");
const keys = require("./config/keys");

console.log("=".repeat(60));
console.log("Adding Sample Buses to Database");
console.log("=".repeat(60));

(async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(keys.MongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ MongoDB Connected Successfully!");

    // Sample buses data
    const sampleBuses = [
      {
        companyName: "Volvo Bus Service",
        busType: "AC Sleeper",
        busNumber: "VOL-001",
        startCity: "Chennai",
        destination: "Bangalore",
        totalSeats: 40,
        availableSeats: 35,
        pricePerSeat: 800,
      },
      {
        companyName: "Red Bus Express",
        busType: "AC Semi-Sleeper",
        busNumber: "RBE-002",
        startCity: "Chennai",
        destination: "Bangalore",
        totalSeats: 40,
        availableSeats: 28,
        pricePerSeat: 650,
      },
      {
        companyName: "Green Line Travels",
        busType: "Non-AC",
        busNumber: "GLT-003",
        startCity: "Chennai",
        destination: "Bangalore",
        totalSeats: 45,
        availableSeats: 40,
        pricePerSeat: 450,
      },
      {
        companyName: "Luxury Bus Services",
        busType: "AC Sleeper",
        busNumber: "LBS-004",
        startCity: "Bangalore",
        destination: "Hyderabad",
        totalSeats: 40,
        availableSeats: 32,
        pricePerSeat: 900,
      },
      {
        companyName: "Fast Track Buses",
        busType: "AC Semi-Sleeper",
        busNumber: "FTB-005",
        startCity: "Bangalore",
        destination: "Hyderabad",
        totalSeats: 40,
        availableSeats: 25,
        pricePerSeat: 750,
      },
      {
        companyName: "Comfort Travels",
        busType: "AC Sleeper",
        busNumber: "CT-006",
        startCity: "Chennai",
        destination: "Coimbatore",
        totalSeats: 40,
        availableSeats: 38,
        pricePerSeat: 600,
      },
      {
        companyName: "Royal Express",
        busType: "AC Sleeper",
        busNumber: "RE-007",
        startCity: "Chennai",
        destination: "Vishakapatnam",
        totalSeats: 40,
        availableSeats: 30,
        pricePerSeat: 950,
      },
      {
        companyName: "City Bus Services",
        busType: "Non-AC",
        busNumber: "CBS-008",
        startCity: "Bangalore",
        destination: "Chennai",
        totalSeats: 45,
        availableSeats: 42,
        pricePerSeat: 500,
      },
      {
        companyName: "Premium Travels",
        busType: "AC Sleeper",
        busNumber: "PT-009",
        startCity: "Bangalore",
        destination: "Coimbatore",
        totalSeats: 40,
        availableSeats: 35,
        pricePerSeat: 700,
      },
      {
        companyName: "Express Bus Line",
        busType: "AC Semi-Sleeper",
        busNumber: "EBL-010",
        startCity: "Chennai",
        destination: "Vishakapatnam",
        totalSeats: 40,
        availableSeats: 28,
        pricePerSeat: 850,
      },
    ];

    // Check for existing buses
    const existingBuses = await Bus.find();

    if (existingBuses.length > 0) {
      console.log(`⚠️  ${existingBuses.length} buses already exist.`);
      console.log("Skipping insertion.");
      await mongoose.connection.close();
      process.exit(0);
    }

    // Insert sample buses
    const result = await Bus.insertMany(sampleBuses);

    console.log(`\n✅ Successfully added ${result.length} buses!\n`);

    result.forEach((bus, idx) => {
      console.log(
        `${idx + 1}. ${bus.companyName} — ${bus.startCity} → ${
          bus.destination
        } (₹${bus.pricePerSeat})`
      );
    });

    console.log("\n🎉 Sample buses added successfully!\n");

    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error("❌ Error:", err.message);
    await mongoose.connection.close();
    process.exit(1);
  }
})();
