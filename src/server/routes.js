import { Router } from "express";
import StudentController from "../app/controllers/StudentController.js";

const routes = Router();

routes.get("/students", StudentController.index);
routes.post("/students", StudentController.create);

export { routes };
