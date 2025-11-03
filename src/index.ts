import express from "express";
import registerRoutes from "./infra/routes";

const app = express();
app.use(express.json({ limit: "50mb" }));
registerRoutes(app);

app.listen(
  3000,
  "127.0.0.1" /*"127.0.0.1" equivalente a local host*/,
  (error) => {
    try {
      console.log("server up and running");
      console.log(error);
    } catch (err) {
      console.log(err);
    }
  }
);
