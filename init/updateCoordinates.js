const mongoose = require("mongoose");
const axios = require("axios");
const Listing = require("../models/listing");

require("dotenv").config();

async function main() {
  await mongoose.connect(
    "mongodb://127.0.0.1:27017/wanderlust"
  );

  console.log("Connected");

  await updateListings();
}

main().catch(console.error);

async function updateListings() {

  const listings = await Listing.find({});

  for (let listing of listings) {

  console.log(
    "Checking:",
    listing.title,
    "Geometry:",
    listing.geometry
  );

 if (
  !listing.geometry ||
  !listing.geometry.coordinates ||
  listing.geometry.coordinates.length === 0
) {

  console.log(`Updating: ${listing.title}`);

  try {

        const response = await axios.get(
          `https://api.maptiler.com/geocoding/${encodeURIComponent(
            `${listing.location}, ${listing.country}`
          )}.json?key=${process.env.MAPTILER_KEY}`
        );

        if (response.data.features.length > 0) {

          listing.geometry = {
            type: "Point",
            coordinates:
              response.data.features[0].center,
          };

          await listing.save();

          console.log(
            `Updated ${listing.title}`
          );
        }

      } catch (err) {
        console.log(
          `Failed: ${listing.title}`
        );
      }
    }
  }

  console.log("Done");
  process.exit();
}

updateListings();