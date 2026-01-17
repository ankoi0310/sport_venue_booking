import { Router } from "express";
import { createVenue, deleteVenue, getVenue, getVenues, updateVenue } from "../controllers/venue.controller";

const router: Router = Router();

router.post("/", createVenue)
router.put("/:id", updateVenue)
router.delete("/:id", deleteVenue)
router.get("/", getVenues)
router.get("/:id", getVenue)

export default router;