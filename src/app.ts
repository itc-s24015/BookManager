
import { app } from "./server/index.js";

import userRoute from "./route/user/_route.js";
import adminRoute from "./route/admin/_route.js";
import bookRoute from "./route/book/_route.js";
import searchRoute from "./route/search/_route.js";




import { mw_req_log } from "./libs/_dev/mw_req_log.js";
app.use(mw_req_log);

app.use("/user", userRoute);
app.use("/admin", adminRoute);

app.use("/book", bookRoute);
app.use("/search", searchRoute);




import devRoute from "./route/_dev/_route.js";

app.use("/dev", devRoute);


