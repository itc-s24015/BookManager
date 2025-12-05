import { Router } from "express";

const router = Router();


router.get("/info", async (req, res) => {
    const user = req.user;

    res.json({ user });
  
});



export default router;