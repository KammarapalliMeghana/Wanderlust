const mongoose = require("mongoose");
const Listing = require("../models/listing");

async function main() {
  await mongoose.connect(
    "mongodb://127.0.0.1:27017/wanderlust"
  );

  const categoryMap = {
    "Mountain Retreat": "Mountains",
    "Historic Villa in Tuscany": "Castles",
    "Modern Loft in Downtown": "Rooms",
    "Cozy Beachfront Cottage": "Trending",
    "Beachfront Paradise": "Amazing Pools",
    "Rustic Cabin by the Lake": "Camping",
    "Luxury Penthouse with City Views": "Iconic Cities",
    "Ski-In/Ski-Out Chalet": "Mountains",
    "Safari Lodge in the Serengeti": "Trending",
    "Historic Canal House": "Iconic Cities",
    "Private Island Retreat": "Amazing Pools",
    "Charming Cottage in the Cotswolds": "Farms",
    "Historic Brownstone in Boston": "Iconic Cities",
    "Beachfront Bungalow in Bali": "Amazing Pools",
    "Mountain View Cabin in Banff": "Mountains",
    "Art Deco Apartment in Miami": "Rooms",
    "Tropical Villa in Phuket": "Amazing Pools",
    "Historic Castle in Scotland": "Castles",
    "Desert Oasis in Dubai": "Iconic Cities"
  };

  const listings = await Listing.find({});

  for (let listing of listings) {
    listing.category =
      categoryMap[listing.title] || "Trending";

    await listing.save();

    console.log(
      `${listing.title} -> ${listing.category}`
    );
  }

  console.log("Done");
  process.exit();
}

main().catch(console.error);