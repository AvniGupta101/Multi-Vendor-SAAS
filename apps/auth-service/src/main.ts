// /**
//  * This is not a production server yet!
//  * This is only a minimal backend to get started.
//  */

// import express from 'express';
// import * as path from 'path';

// const app = express();

// app.use('/assets', express.static(path.join(__dirname, 'assets')));

// app.get('/', (req, res) => {
//   res.send({ message: 'Welcome to auth-service!' });
// });

// const port = process.env.PORT || 6001;
// const server = app.listen(port, () => {
//   console.log(`Listening at http://localhost:${port}`);
// });
// server.on('error', console.error);
import express from 'express';
import cors from "cors"
import {errorMiddleWare} from "../../../packages/error handler/error-middleware"
import cookieParser from 'cookie-parser';

const app = express();

app.use(cors({
  origin:["http://localhost:3000"],
  allowedHeaders:["Authorization","Content-Type"],
  credentials:true,
})
);
app.use(express.json());
app.use(cookieParser());
app.get('/', (req, res) => {
  res.send({ message: 'Hello auth service-api!' });
});
app.use(errorMiddleWare);
const port=process.env.PORT||6001;
const server=app.listen(port,()=>{
  console.log(`Auth service is running at http://localhost:${port}/api`)
})
server.on("error",(err)=>{
  console.log("Server Error:",err);
});
