import Billing from "../models/Billing.js";
import express from "express";
const router = express.Router();

router.get("/", async (req, res) => {
    const billings = await Billing.find();
    res.json(billings);
});


router.post("/", async (req, res) => {
    try {
        const billing = new Billing(req.body);
        await billing.save();
        return res.json(billing)
    } catch (err) {
        console.error("Error", err)
    }
});


router.delete("/:id", async (req, res) => {
    try {
        await Billing.findByIdAndDelete(req.params.id);
        res.json({ message: "Record deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error deleting blog" });
    }
});

export default router;