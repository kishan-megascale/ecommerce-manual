import ApiError from "../utils/ApiError.js"

const notFoundMiddleware = (req,res,next) => {

    next(

        new ApiError(`Route not found : ${req.method} ${req.originalUrl} `,
            404,
            "ROUTE_NOT_FOUND"
        )

    )

}

export default notFoundMiddleware