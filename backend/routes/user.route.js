import express from "express"
import { getUsers, signout, updateUser } from "../controllers/user.controller.js"
import { verifyToken } from "../utils/verifyUser.js"

const router = express.Router()

router.get("/getusers", verifyToken, getUsers)
router.post("/signout", signout)
router.put("/update/:userId", verifyToken, updateUser)

export default router
