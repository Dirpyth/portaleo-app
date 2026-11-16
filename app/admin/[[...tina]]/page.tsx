"use client";

import { TinaAdmin } from "tinacms";
import config from "../../../tina/__generated__/config.prebuild";

export default function AdminPage() {
  return <TinaAdmin config={config} />;
}
