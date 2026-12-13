import type { NextApiRequest } from "next";

export function getOffsetAndLimit(req: NextApiRequest, maxLimit = 100) {
  const queryLimit = parseInt(req.query.limit as string) || 10;
  const queryOffset = parseInt(req.query.offset as string) || 0;

  const limit = queryLimit > maxLimit ? maxLimit : queryLimit;
  const offset = queryOffset < 0 ? 0 : queryOffset;

  return { limit, offset };
}
