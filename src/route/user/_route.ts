import { Router } from "express";

import registerRoute from "./register.js";
import loginRoute from "./login.js";
import historyRoute from "./history.js";
import changeRoute from "./change.js";
import { mw_checkUserPermission } from "../../libs/app/user.js";

const router = Router();


router.use("/register", registerRoute);
router.use("/login", loginRoute);

router.use(mw_checkUserPermission("user"));

router.use("/history", historyRoute);
router.use("/change", changeRoute);



export default router;