import {Router} from "express"
import { requireAuth } from "../middleware/auth.js"
import { clearBotChat, getOrCreateBotChat, sendChatMessage } from "../controllers/chatController.js"

const chatRouter = Router()

chatRouter.use(requireAuth)

chatRouter.get("/:botId", getOrCreateBotChat)
chatRouter.get("/:botId/messages", sendChatMessage)
chatRouter.get("/:botId", clearBotChat)

export default chatRouter