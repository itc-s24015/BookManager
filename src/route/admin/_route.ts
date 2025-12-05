import { Router } from "express";

import { mw_checkUserPermission } from "../../libs/app/user.js";
import authorRoute from "./author.js";
import bookRoute from "./book.js";
import publisherRoute from "./publisher.js";

const router = Router();

//!!! 管理者権限チェック
router.use(mw_checkUserPermission("admin"));


router.use("/author", authorRoute);
router.use("/book", bookRoute);
router.use("/publisher", publisherRoute);


export default router;