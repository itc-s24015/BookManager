import { env_config } from "../../evn.config.js";
import { Prisma } from "@prisma/client";

export type PrismaClientKnownRequestError =
  Prisma.PrismaClientKnownRequestError;

type db_Response<T> =
  | {
      ok: true;
      data: T;
    }
  | {
      ok: false;
      data?: PrismaClientKnownRequestError & {
        meta?: {
          target: string[];
        };
      };
    };

// ランタイム判定用の型ガードを定義（値として参照可能）
function isPrismaErrorValue(
  value: unknown
): value is PrismaClientKnownRequestError {
  if (!value || typeof value !== "object") return false;
  const v = value as any;
  return (
    v?.name === "PrismaClientKnownRequestError" || typeof v?.code === "string"
  );
}

export function toDBResponse<T>(
  data: T | Error
): db_Response<Exclude<T, Error>> {
  const isError = data instanceof Error;
  const isPrismaClientKnownRequestError = isPrismaErrorValue(data);

  if (env_config.SHOW_DB_ERRORS && isError) console.error(data);

  return isPrismaClientKnownRequestError
    ? {
        ok: false,
        data: data as PrismaClientKnownRequestError & {
          meta?: { target: string[] };
        },
      }
    : isError
    ? { ok: false }
    : { ok: true, data: data as Exclude<T, Error> };
}
