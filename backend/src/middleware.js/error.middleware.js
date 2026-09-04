const errorMiddleware = (err,req,res,next) => {

    const statusCode = err.statusCode || 500 ;

    res.status(statusCode).json({

        success : false,
        error : {

            code : err.code || 500 ,
            message : err.isOperational ? err.message : "An unexpected error occured",
            details : err.details || null

        }

    })


}


export default errorMiddleware