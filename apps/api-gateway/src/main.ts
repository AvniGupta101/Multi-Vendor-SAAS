/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */
//used as a midlleware to secure our services 
//connect all services using proxy server
//connect all endpoints to 8080 and then foward the req to particular servicecd..
//ddos attack-->bot-->100000 reqs -->web server crashes-->express rate limit(from a particualr ip can send 4000-5000 reqs)
import express from 'express';
import cors from "cors";
import proxy from "express-http-proxy"
import morgan from "morgan"
import rateLimit from 'express-rate-limit';
import swaggerUi from "swagger-ui-express"
import * as path from 'path';
import axios from 'axios';
import cookieParser from "cookie-parser"

const app = express();

app.use(cors({
  origin:["http://localhost:3000"],
  allowedHeaders:["Authorization","Content-Type"],
  credentials:true,
})
);

app.use(morgan("dev"));
app.use(express.json({limit:"100mb"}));
app.use(express.urlencoded({limit:"100mb",extended:true}));
app.use(cookieParser());
app.set("trust proxy",1);

//Apply rate limiting

const limiter=rateLimit({
  windowMs:15*60*1000,
  max:(req:any)=>(req.user?1000:100),//ddos attack ,if u are a user 1000 req and if a bot 100
  message:{error:"Too many requests,pease try again later"},
  standardHeaders:true,
  legacyHeaders:true,
  keyGenerator:(req:any)=>req.ip,//adding this rate limit for a specific ip
});
app.use(limiter);


app.get('/gateway-health', (req, res) => {
  res.send({ message: 'Welcome to api-gateway!' });
});
app.use("/",proxy(("http://localhost:6001")))
//auth -service ip
const port = process.env.PORT || 8080;
const server = app.listen(port, () => {
  console.log(`Listening at http://localhost:${port}`);
});
server.on('error', console.error);
