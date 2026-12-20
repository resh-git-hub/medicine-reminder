
const express = require("express");
const router = express.Router();

const Medicine = require("../models/Medicine");

// Add Medicine
router.post("/", async (req, res) => {
    try {
        const { medicineName, dosage, date, time, notes, user } = req.body;

        const medicine = new Medicine({
            medicineName,
            dosage,
            date,
            time,
            notes,
            user
        });

        await medicine.save();

        res.status(201).json({
            message: "Medicine added successfully",
            medicine
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get All Medicines
router.get("/", async (req, res) => {
    try {
        const medicines = await Medicine.find();
        res.status(200).json(medicines);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update Medicine
router.put("/:id", async (req, res) => {
    try {
        const medicine = await Medicine.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!medicine) {
            return res.status(404).json({
                message: "Medicine not found"
            });
        }

        res.status(200).json({
            message: "Medicine updated successfully",
            medicine
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete Medicine
router.delete("/:id", async (req, res) => {
    try {
        const medicine = await Medicine.findByIdAndDelete(req.params.id);

        if (!medicine) {
            return res.status(404).json({
                message: "Medicine not found"
            });
        }

        res.status(200).json({
            message: "Medicine deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Mark Medicine as Taken
router.patch("/:id/taken", async (req, res) => {
    try {
        const medicine = await Medicine.findByIdAndUpdate(
            req.params.id,
            { status: "Taken" },
            { new: true }
        );

        if (!medicine) {
            return res.status(404).json({
                message: "Medicine not found"
            });
        }

        res.status(200).json({
            message: "Medicine marked as Taken",
            medicine
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
