import { Router } from "express";
import prisma from "../../libs/db.js";
import { db_getUserById } from "../../libs/db/user.js";

const router = Router();


router.get("/info", async (req, res) => {
    const user = await db_getUserById(req.user?.id ?? "");

    res.json({ user });


}).get("/list", async (req, res) => {
    const users = await prisma.user.findMany();

    res.json({ users });


});

export default router;