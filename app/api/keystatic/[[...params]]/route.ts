import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

const handler = makeRouteHandler({ config });

export const POST = (req: Request) => handler(req);
export const GET = (req: Request) => handler(req);
