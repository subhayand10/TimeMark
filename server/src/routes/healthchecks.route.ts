import { Router } from "express"
import healthchecksController from "../controller/healthchecks.controller"

const router=Router()

router.get("/",healthchecksController)

export default router