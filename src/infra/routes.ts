import {handleUserCreation} from "./controllers/createUser.ctrl"

export default function registerRoutes(app) {
  app.get("/message", (req, res) => {
    res.send("Hello World");
  });

  app.post("/user", handleUserCreation);
}
