import dotenv from "dotenv"
dotenv.config() 

import express, { Request, Response } from "express"
import morgan from "morgan"
import cors from "cors" 
import { createProxyMiddleware } from "http-proxy-middleware"

const app = express()
const PORT = process.env.PORT || 4000 

app.use(cors({
	origin: process.env.CLIENT,
	credentials: true
})) 

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(morgan("dev")) 

app.listen(PORT,()=>{
	console.log("gateway Service is Running on http://localhost:8080")
})


// app.use("/auth", createProxyMiddleware({
// 	target: "http://localhost:4002/auth",
// 	changeOrigin: true,
// }))


app.use("/cls", createProxyMiddleware({
	target: "http://localhost:4002/cls", 
	changeOrigin: true
}))

app.use("/auth", createProxyMiddleware({
	target: "http://localhost:4003/auth", 
	changeOrigin: true
}))

app.use("/au", createProxyMiddleware({
	target: "http://localhost:4004/au", 
	changeOrigin: true
}))