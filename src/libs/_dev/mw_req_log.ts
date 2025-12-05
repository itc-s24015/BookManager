import { NextFunction, Request, Response } from "express";
import { env_config } from "../../evn.config.js";

export async function mw_req_log(req: Request, res: Response, next: NextFunction) {
    if (!env_config.SHOW_REQUEST_LOG) return next();
    const body = structuredClone(req.body);
    res.once("finish", () => {
        console.log(`${req.method} : ${res.statusCode} : ${req.originalUrl}`);
        const { body, params } = req;
        if (Object.keys(params).length > 0) {
            console.log("params:");
            console.table(params);
        }
        if (body) {
            console.log("body:");
            console.table(body);
        }
    });
    next();
}