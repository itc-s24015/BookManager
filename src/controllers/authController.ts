import { Request, Response } from "express";
import prisma from "../prisma.js";
import argon2 from "argon2";

// 一時的に any にキャストして型エラーを回避（生成クライアント修正後に元に戻す）
const db = prisma as any;

export async function register(req: Request, res: Response) {
  const { email, name, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "email and password required" });

  const exists = await db.user.findUnique({ where: { email } });
  if (exists) return res.status(409).json({ error: "user exists" });

  const hash = await argon2.hash(password);
  const user = await db.user.create({
    data: { email, name: name ?? "", password: hash },
  });

  // req.login の型が厳しい場合は user を any にして渡す
  req.login?.(user as any, () => {
    /* noop */
  });
  return res.json({ id: user.id, email: user.email, name: user.name });
}

export function logout(req: Request, res: Response) {
  req.logout?.(() => {
    /* noop */
  });
  req.session?.destroy(() => {
    /* noop */
  });
  res.json({ ok: true });
}
