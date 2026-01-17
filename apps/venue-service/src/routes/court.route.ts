import { Router } from "express";
import { createCourt, deleteCourt, getCourt, getCourts, updateCourt } from "../controllers/court.controller";

const router: Router = Router()

router.post("/", createCourt)
router.put("/:id", updateCourt)
router.delete("/:id", deleteCourt)
router.get("/", getCourts)
router.get("/:id", getCourt)

export default router;