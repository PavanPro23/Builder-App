import {Router} from "express"
import { clearBotChat, getOrCreateBotChat, sendChatMessage } from "../controllers/chatController.js"
import { requireAuth } from "../middleware/auth..js"

const chatRouter = Router()

chatRouter.use(requireAuth)

chatRouter.get("/:botId", getOrCreateBotChat)
chatRouter.get("/:botId/messages", sendChatMessage)
chatRouter.get("/:botId", clearBotChat)

export default chatRouter