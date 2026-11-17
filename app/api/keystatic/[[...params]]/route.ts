import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

export const POST = makeRouteHandler({ config });
export const GET = makeRouteHandler({ config });
