import { Request, Response } from "express";
import { validationResult } from "express-validator";
import prisma from "../prisma.js";

// 一時的に any にキャストして prisma.book 等の型エラーを回避
const db = prisma as any;

function toBigIntFromParam(v: unknown) {
  if (typeof v === "string" && v.length > 0) return BigInt(v);
  if (typeof v === "number") return BigInt(v);
  throw new Error("invalid isbn");
}

export async function createBook(req: Request, res: Response) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  const {
    isbn,
    title,
    authorId,
    publisherId,
    publicationYear,
    publicationMonth,
  } = req.body;
  if (!isbn || !title || !authorId || !publisherId)
    return res
      .status(400)
      .json({ error: "required fields: isbn,title,authorId,publisherId" });

  const book = await db.book.create({
    data: {
      isbn: toBigIntFromParam(isbn),
      title,
      authorId,
      publisherId,
      publicationYear: Number(publicationYear) || 0,
      publicationMonth: Number(publicationMonth) || 0,
      isDeleted: false,
    },
  });
  res.status(201).json(book);
}

export async function listBooks(req: Request, res: Response) {
  const q = (req.query.q as string) || undefined;
  const page = Math.max(Number(req.query.page) || 1, 1);
  const perPage = Math.min(Number(req.query.perPage) || 10, 100);
  const where: any = { isDeleted: false };

  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { author: { name: { contains: q, mode: "insensitive" } } },
    ];
  }

  const [total, items] = await Promise.all([
    db.book.count({ where }),
    db.book.findMany({
      where,
      skip: (page - 1) * perPage,
      take: perPage,
      orderBy: [{ publicationYear: "desc" }, { publicationMonth: "desc" }],
      include: { author: true, publisher: true },
    }),
  ]);
  res.json({ total, page, perPage, items });
}

export async function getBook(req: Request, res: Response) {
  try {
    const isbn = toBigIntFromParam(req.params.id ?? req.params.isbn);
    const book = await db.book.findUnique({
      where: { isbn },
      include: { author: true, publisher: true },
    });
    if (!book) return res.status(404).json({ error: "Not found" });
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: "invalid isbn" });
  }
}

export async function updateBook(req: Request, res: Response) {
  try {
    const isbn = toBigIntFromParam(req.params.id ?? req.params.isbn);
    const { title, authorId, publisherId, publicationYear, publicationMonth } =
      req.body;
    const book = await db.book.update({
      where: { isbn },
      data: {
        title,
        authorId,
        publisherId,
        publicationYear:
          publicationYear !== undefined ? Number(publicationYear) : undefined,
        publicationMonth:
          publicationMonth !== undefined ? Number(publicationMonth) : undefined,
      },
    });
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: "invalid isbn or update failed" });
  }
}

export async function deleteBook(req: Request, res: Response) {
  try {
    const isbn = toBigIntFromParam(req.params.id ?? req.params.isbn);
    await db.book.delete({ where: { isbn } });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: "invalid isbn or delete failed" });
  }
}
