import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import env from "./config/env.js"
import helmet from "helmet"
import requestIdMiddleware from "./middleware.js/requestId.middleware.js"
import notFoundMiddleware from "./middleware.js/not-found.middleware.js"
import errorMiddleware from "./middleware.js/error.middleware.js"


const app = express()


// security
app.use(helmet())
app.use(cors({


    origin : env.frontendUrl,
    credentials : true

}))


// request parsing
app.use(express.json({

    limit : "10mb",
    

}))
app.use(express.urlencoded({

    limit : "10mb",
    extended : true


}))
app.use(express.static("public"))
app.use(cookieParser())

// requestid

app.use(requestIdMiddleware)

// routes 
import apiRouter from "./routes/index.js"


app.use("/api/v1",apiRouter)




// 404
app.use(notFoundMiddleware)

// error
app.use(errorMiddleware)

export { app }

