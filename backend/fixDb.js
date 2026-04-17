import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();

const fixImages = async () => {
  await connectDB(process.env.MONGO_URI);
  
  // Update Product model
  const productSchema = new mongoose.Schema({}, { strict: false });
  const Product = mongoose.models.Product || mongoose.model("Product", productSchema);
  
  const products = await Product.find({});
  for (let product of products) {
    if (product.image) {
      let changed = false;
      let newImage = product.image;
      if (newImage.includes("\\")) {
        newImage = newImage.replace(/\\/g, "/");
        changed = true;
      }
      if (!newImage.startsWith("/")) {
        newImage = "/" + newImage;
        changed = true;
      }
      if (newImage.includes("/images/")) {
        newImage = newImage.replace("/images/", "/uploads/");
        changed = true;
      }
      if (changed) {
        console.log(`Fixing ${product.name}: ${product.image} -> ${newImage}`);
        await Product.updateOne({ _id: product._id }, { $set: { image: newImage } });
      }
    }
  }

  console.log("Done fixing products");
  process.exit();
};

fixImages();
