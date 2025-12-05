import { Router } from "express";
import prisma from "../../libs/db.js";

const router = Router();


router.get("/list", async (req, res) => {
    const authors = await prisma.author.findMany();
    res.json(authors);
});


export default router;