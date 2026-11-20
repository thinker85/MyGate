const mongoose = require("mongoose");

const emergencyContactSchema = new mongoose.Schema(
  {
    securityGate: {
      type: String,
      required: true,
    },

    supervisor: {
      type: String,
      required: true,
    },

    maintenance: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "EmergencyContact",
  emergencyContactSchema
);