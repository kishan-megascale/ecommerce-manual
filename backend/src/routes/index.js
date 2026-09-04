import { Router } from "express";
import ApiError from "../utils/ApiError.js";

const router = Router()

router.route("/health").get((req,res) => {

    res.json({

        success : true,
        service : "api",
        status : "healthy",
        requestId : req.requestId

    })

} )

router.route("/test-error").get(() => {

    throw new ApiError(
        "This is a test error",
        400,
        "TEST_ERROR"

    )

} )

export default router
