import {Router} from "express"
import { cancelTask, createTask, deleteTask, getDashboardStats, getTask, listTasks, retryTask } from "../controllers/taskController.js"
import { requireAuth } from "../middleware/auth..js"

const taskRouter = Router()

taskRouter.use(requireAuth)

taskRouter.get("/dashboard", getDashboardStats)
taskRouter.get("/", listTasks)
taskRouter.post("/", createTask)
taskRouter.get("/:id", getTask)
taskRouter.post("/:id/cancel", cancelTask)
taskRouter.post("/:id/retry", retryTask)
taskRouter.delete("/:id", deleteTask)

export default taskRouter