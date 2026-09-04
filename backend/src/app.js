import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import env from "./config/env.js"

const app = express()


app.use(cors({


    origin : env.frontendUrl,
    credentials : true

}))

app.use(express.json({

    limit : "10mb",
    

}))

app.use(express.urlencoded({

    limit : "10mb",
    extended : true


}))

app.use(express.static("public"))

app.use(cookieParser())



export { app }

