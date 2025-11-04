const express = require("express");
const router = express.Router();
const Vendor = require("../models/vendor");

// ➕ Add Vendor
router.post("/addVendor", async (req, res) => {
  try {
    const { vendorName, shopName, category, contact, rating } = req.body;

    const vendor = new Vendor({ vendorName, shopName, category, contact, rating });
    await vendor.save();
    res.json({ status: "Vendor added successfully ✅" });
  } catch (err) {
    res.status(500).json({ status: err.message });
  }
});

// 📋 Get All Vendors
router.get("/getVendors", async (req, res) => {
  try {
    const vendors = await Vendor.find().sort({ createdAt: -1 });
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ❌ Delete Vendor
router.post("/deleteVendor", async (req, res) => {
  try {
    await Vendor.findByIdAndDelete(req.body.id);
    res.json({ status: "Vendor deleted successfully 🗑️" });
  } catch (err) {
    res.status(500).json({ status: "Error deleting vendor" });
  }
});

module.exports = router;
