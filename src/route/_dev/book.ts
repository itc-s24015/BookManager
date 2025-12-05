import { Router } from "express";
import prisma from "../../libs/db.js";

const router = Router();


router.get("/list", async (req, res) => {
    const books = await prisma.book.findMany();

    res.json({ books });
});

export default router;