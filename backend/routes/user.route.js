import { Router } from "express";
import { login, register, logout } from "../controller/user.controller.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/logout", logout);

export default router;
