import app from "./app.js";

import { connectDb } from "./db/index.js";

connectDb()
  .then((res) => {
    app.listen(8000, () => {
      console.log("App listening at port 8000");
    })
  })
  .catch((error) => {
    console.log("Fatal Error Occured :: ", error);
    process.exit(1);
  });
