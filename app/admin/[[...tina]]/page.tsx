"use client";

import { TinaProvider, TinaCMS } from "tinacms";
import config from "../../../tina/__generated__/config.prebuild";

const cms = new TinaCMS(config);

export default function AdminPage() {
  return (
    <TinaProvider cms={cms}>
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Tina CMS Admin</h1>
        <p>L&apos;interface d&apos;administration est en cours de configuration.</p>
      </div>
    </TinaProvider>
  );
}
