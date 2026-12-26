const mongoose = require("mongoose");

const projectInquirySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },
        projectType: {
            type: String,
            required: true,
            trim: true
        },
        projectBrief: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
);
module.exports = mongoose.model(
    "ProjectInquiry",
    projectInquirySchema
);