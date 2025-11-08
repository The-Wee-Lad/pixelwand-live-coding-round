import { testRepository } from "../repository/test.repository.js"
import fs from "node:fs"
export const testService = {
  testMakeOne: async function ({ someData }) {
    return await testRepository.makeOne({ someData });
  },
  testGetAll: async function () {
    return await testRepository.getAll();
  },
  testGetAllFiles: async function ({ relativefilepath }) {
    const defaultPath = "./test"
    console.log("RELPATH ::", relativefilepath);
    if (relativefilepath == "") {
      relativefilepath = defaultPath;
    }
    const filesAndDirectories = [];
    fs.readdirSync(relativefilepath, { withFileTypes: true })?.forEach(file => {
      filesAndDirectories.push(file);
    });
    return filesAndDirectories;
  }
}