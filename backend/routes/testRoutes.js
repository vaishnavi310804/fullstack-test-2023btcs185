import express from "express"
import { createData } from "../controller/testController.js";

const router=express.Router();
router.post('/create',createData)

export default router;