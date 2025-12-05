import { env_config } from "../evn.config.js";
import os from "os";


import http from "http";
import express from "express";
import cookieParser from "cookie-parser";
import passport from "passport";
import { createClient } from "redis";
import { RedisStore } from "connect-redis";
import session from "express-session";


export const app = express();
export const server = http.createServer(app);



app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cookieParser());

//!!!授業でのコードをそのまま使用
const redisClient = await createClient({url: env_config.REDIS_URL})
    .on("error", (err) => console.log(err))
    .connect();
const redisStore = new RedisStore({client: redisClient});

app.use(session({
    secret: env_config.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    name: "mb_sid",
    cookie: {
        maxAge: 1000 * 60 * 60,
        httpOnly: true,
    },
    store: redisStore
}));
app.use(passport.authenticate("session"));



server.listen(env_config.PORT, () => {
    const netInfo = os.networkInterfaces();
    const DeviceIPs = Object.keys(netInfo).map(device => netInfo[device]?.find(net => net.family === "IPv4")?.address).filter(e => e != undefined);



    console.log(
`
===============================
  NJS Book Manager Server
===============================
- http://localhost:${env_config.PORT}
${
    DeviceIPs.map(ip => `- http://${ip}:${env_config.PORT}`).join("\n")
}
===============================
`
    );


});

