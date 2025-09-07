import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  getMe,
  loginUser,
  logoutUser,
  registerUser,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/logout", logoutUser);
router.get("/profile", protect, getMe);

export default router;
