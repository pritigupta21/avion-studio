
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const ProjectInquiry = require("./models/ProjectInquiry");

const app = express();

app.use(cors());
app.use(express.json());

// Project Inquiry API
app.post("/api/project-inquiries", async (req, res) => {
    try {
        const {
            name,
            email,
            projectType,
            projectBrief
        } = req.body;

        // Validate required fields
        if (!name || !email || !projectType || !projectBrief) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields."
            });
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        // Save inquiry in MongoDB
        const newInquiry = new ProjectInquiry({
            name,
            email,
            projectType,
            projectBrief
        });

        await newInquiry.save();

        res.status(201).json({
            success: true,
            message: "Your project inquiry form submitted successfully."
        });

    } catch (error) {
        console.error("Project Inquiry Error:", error);

        res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });
    }
});

// Test API
app.get("/", (req, res) => {
    res.send("Node.js Server is Working!");
});

// MongoDB Connection
const PORT = process.env.PORT || 5000;

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB Connection Error:", error);
    });
