import Router from "express"

import {confirmPayment, getPayments} from "../controllers/paymentController.js"

let router = Router()

router.get("/", getPayments)
router.post("/confirm", confirmPayment)

export default router