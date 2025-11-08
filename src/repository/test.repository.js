import { Test } from "../models/test.model.js"

export const testRepository = {
  setData: async function ({ _id, someData }) {
    return await Test.findByIdAndUpdate(_id, { someData });
  },
  getAll: async function () {
    return await Test.find();
  },
  getOne: async function ({ _id }) {
    return await Test.findById(_id);
  },
  makeOne: async function ({ someData }) {
    console.log(someData);
    return await Test.create({ someData });
  }
}