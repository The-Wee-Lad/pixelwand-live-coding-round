import mongoose, { Schema, model } from "mongoose";

const testSchema = new Schema({
  someData: String,
}, {
  timestamps: true
});

export const Test = model("Test", testSchema);