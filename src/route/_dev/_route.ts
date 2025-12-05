import { Router } from "express";

import devSessionRoute from "./session.js";
import devUserRoute from "./user.js";
import authorRoute from "./author.js";
import publisherRoute from "./publisher.js";

const router = Router();

router.use("/session", devSessionRoute);
router.use("/user", devUserRoute);
router.use("/author", authorRoute);
router.use("/publisher", publisherRoute);



export default router;