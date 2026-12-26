import { Router } from "express";
import { deleteFile, downloadFile, listFiles } from "../controllers/fileController.js";
import { requireAuth } from "../middleware/auth..js";

const fileRouter = Router()

fileRouter.use(requireAuth)

fileRouter.get("/", listFiles)
fileRouter.get("/:id/download", downloadFile)
fileRouter.delete("/:id", deleteFile)

export default fileRouter