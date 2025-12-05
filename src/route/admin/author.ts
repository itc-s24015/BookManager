import { Router } from "express";
import { validationResult } from "express-validator";
import prisma from "../../libs/db.js";
import { db_addAuthor, db_delete_Author, db_rename_Author } from "../../libs/db/author.js";
import { val_isString, val_isUUID } from "../../libs/validation.js";

const router = Router();


router.post("/",// 著者登録
    val_isString("name"),

    async (req, res) => {
        const val = validationResult(req);
        if (!val.isEmpty()) return res.status(400).json({ message: val.array().map(v => v.msg).join(", ") });


        // 登録処理
        const { name } = req.body;

        const db_data = await db_addAuthor(name);

        if (!db_data.ok) {
            if (!db_data.data) return res.status(400).json({ message: "作者の登録に失敗しました" });
            const { code, meta } = db_data.data;
            const target = meta?.target;
            if (code === "P2002" && target && target.includes("name")) return res.status(400).json({ message: "同名の著者が既に存在します" });

            return res.status(400).json({ message: "著者の登録に失敗しました" });
        }

        const author = db_data.data;
        return res.status(200).json({
            id: author.id,
            name: author.name
        });
    }


).put("/",// 著者名変更
    val_isUUID("id"),
    val_isString("name"),

    async (req, res) => {
        const val = validationResult(req);
        if (!val.isEmpty()) return res.status(400).json({ message: val.array().map(v => v.msg).join(", ") });

        const { id, name } = req.body;

        // 更新処理
        const db_data = await db_rename_Author(id, name);

        if (!db_data.ok) {
            if (db_data.data?.code === "P2025") return res.status(400).json({ message: "存在しない著者です" });
            return res.status(400).json({ message: "著者の更新に失敗しました" });
        }
        
        const author = db_data.data;
        return res.status(200).json({
            id: author.id,
            name: author.name
        });
    }


).delete("/",// 著者削除
    val_isUUID("id"),

    async (req, res) => {
        const val = validationResult(req);
        if (!val.isEmpty()) return res.status(400).json({ message: val.array().map(v => v.msg).join(", ") });

        const { id } = req.body;

        // 削除処理
        const db_data = await db_delete_Author(id);

        if (!db_data.ok) {
            if (db_data.data?.code === "P2025") return res.status(400).json({ message: "存在しない著者です" });
            return res.status(400).json({ message: "著者の削除に失敗しました" });
        }


        return res.status(200).json({ message: "削除しました" });
    }


);

export default router;
