import tpc from "@promptingcompany/sdk";
import { type NextRequest, NextResponse } from "next/server";

const client = new tpc({
  productSlug: "sample-product",
  organizationSlug: "sample-org",
});

export async function GET(
  req: NextRequest,
  ctx: RouteContext<"/md/[[...path]]">,
) {
  const { path } = await ctx.params;

  const pathArray = path || [];

  const document = await client.document.getByPath(pathArray.join("/"));

  if (!document.ok || !document.data) {
    return new NextResponse("Document not found", { status: 404 });
  }

  return new NextResponse(document.data.content, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
