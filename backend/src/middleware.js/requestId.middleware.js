import crypto from "crypto"

const requestIdMiddleware = (req,res,next) => {

    const requestId = req.headers["x-request-id"] || crypto.randomUUID() ;

    req.requestId = requestId

    res.setHeader("X-Request-Id",requestId);

    next()

}


export default requestIdMiddleware