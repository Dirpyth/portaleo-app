import { makeRouteHandler } from "@keystatic/next/api";
import config from "../../../../keystatic.config";

export const POST = makeRouteHandler({ config });
export const GET = makeRouteHandler({ config });
