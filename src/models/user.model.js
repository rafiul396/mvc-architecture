const mongoose = require("mongoose")

const dataSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    description: {
        type: String
    }
}, { timestamps: true })

module.exports = mongoose.model("User", dataSchema);