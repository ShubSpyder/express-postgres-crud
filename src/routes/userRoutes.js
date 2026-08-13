import express from "express";
import { validateUserInput } from "../middlewares/inputValidator.js";

import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/usersController.js";

const router = express.Router();

router.post("/user", validateUserInput, createUser);

router.get("/users", getAllUsers);

router.get("/user/:id", getUserById);

router.put("/user/:id", validateUserInput, updateUser);

router.delete("/user/:id", deleteUser);

export default router;
