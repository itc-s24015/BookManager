import { Router } from "express";
import { validationResult } from "express-validator";
import prisma from "../../libs/db.js";
import { db_addPublisher, db_delete_Publisher, db_rename_Publisher } from "../../libs/db/publisher.js";
import { val_isString, val_isUUID } from "../../libs/validation.js";

const router = Router();

// 出版社登録
router.post("/",
    val_isString("name"),

    async (req, res) => {

        const val = validationResult(req);
        if (!val.isEmpty()) return res.status(400).json({ message: val.array().map(v => v.msg).join(", ") });

        const { name } = req.body;

        const db_data = await db_addPublisher(name);
        
        if (!db_data.ok) return res.status(400).json({ message: "出版社の登録に失敗しました" });

        return res.status(200).json({
            id: db_data.data.id,
            name: db_data.data.name
        });
    }


).put("/",
    val_isUUID("id"),
    val_isString("name"),

    async (req, res) => {
        const val = validationResult(req);
        if (!val.isEmpty()) return res.status(400).json({ message: val.array().map(v => v.msg).join(", ") });

        const { id, name } = req.body;

        const db_data = await db_rename_Publisher(id, name);

        if (!db_data.ok) {
            if (db_data.data?.code === "P2025") return res.status(400).json({ message: "存在しない出版社です" });
            return res.status(400).json({ message: "出版社の更新に失敗しました" });
        }

        return res.status(200).json({
            id: db_data.data.id,
            name: db_data.data.name
        });
    }


).delete("/",
    val_isUUID("id"),

    async (req, res) => {
        const val = validationResult(req);
        if (!val.isEmpty()) return res.status(400).json({ message: val.array().map(v => v.msg).join(", ") });


        const { id } = req.body;

        const db_data = await db_delete_Publisher(id);

        if (!db_data.ok) {
            if (db_data.data?.code === "P2025") return res.status(400).json({ message: "存在しない出版社です" });
            return res.status(400).json({ message: "出版社の削除に失敗しました" });
        }

        return res.status(200).json({ message: "出版社を削除しました" });
    }
);

export default router;
