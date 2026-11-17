import { makeAPIRouteHandler } from "@keystatic/next/api";
import config from "../../../../keystatic.config";

export const POST = makeAPIRouteHandler({ config });
export const GET = makeAPIRouteHandler({ config });
