class ApiError extends Error {

    constructor(message,stausCode,code="INTERNAL_SERVER_ERROR",details=null) {

        super(message)

        this.name = "ApiError"
        this.stausCode = stausCode
        this.code = code
        this.details = details
        this.isOperational = true

        Error.captureStackTrace(this,this.constructor)

    }

}

export default ApiError