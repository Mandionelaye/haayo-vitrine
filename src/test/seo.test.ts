import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { pageHead } from "@/lib/seo";
import { trajets } from "@/lib/trajets";

const sitemap = readFileSync(resolve(__dirname, "../../public/sitemap.xml"), "utf8");

describe("SEO", () => {
  it.each(["/", "/trajets", "/chauffeurs", "/contact", ...trajets.map((t) => `/trajets/${t.slug}`)])(
    "le sitemap contient %s",
    (path) => {
      expect(sitemap).toContain(`<loc>https://haayo.sn${path}</loc>`);
    },
  );

  it("chaque trajet a un slug unique", () => {
    expect(new Set(trajets.map((t) => t.slug)).size).toBe(trajets.length);
  });

  it("le JSON-LD ne peut pas fermer la balise script", () => {
    const head = pageHead({ title: "t", description: "d", path: "/", jsonLd: [{ name: "</script>" }] });
    expect(head.scripts[0]?.children).not.toContain("</script>");
  });
});
