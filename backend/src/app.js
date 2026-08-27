import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

const allowedOrigins = [

    "http://localhost:5173",
    "http://localhost:5174",

]

app.use(cors({


    origin : allowedOrigins,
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

