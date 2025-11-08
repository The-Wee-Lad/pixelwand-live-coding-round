import { testService } from "../services/test.services.js";

export const testController = {
  makeData: async function (req, res, next) {
    const { someData } = req.body;
    console.log("someData", someData);
    const result = await testService.testMakeOne({ someData });
    return res.status(201).json({
      messaga: "Data created Successfully",
      data: result
    });
  },
  getAllData: async function (req, res, next) {
    const result = await testService.testGetAll();
    return res.status(201).json({
      messaga: "All Data fetched Successfully",
      data: result
    });
  },
  getDirectories: async function (req, res, next) {
    console.log(req.body);
    const relativefilepath = req.body?.relativefilepath ?? "";
    console.log("relative File Path", relativefilepath);
    const result = await testService.testGetAllFiles({ relativefilepath });
    return res.status(201).json({
      message: "Directories fetched Successfully",
      data: result
    });
  }
}

export const getDirectories = async (req, res, next) => {
  console.log(req);
  const relativefilepath = req.body?.relativefilepath ?? req.params?.relativefilepath ?? "";
  console.log("relative File Path", relativefilepath);
  const result = await testService.testGetAllFiles({ relativefilepath });
  return res.status(201).json({
    message: "Directories fetched Successfully",
    data: result
  });
}