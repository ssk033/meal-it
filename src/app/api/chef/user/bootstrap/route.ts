import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const anonymousKey = typeof body?.anonymousKey === "string" ? body.anonymousKey.trim() : "";
    const displayNameIn =
      typeof body?.displayName === "string" && body.displayName.trim().length > 0
        ? body.displayName.trim().slice(0, 80)
        : undefined;

    if (!anonymousKey || anonymousKey.length < 8) {
      return NextResponse.json({ error: "anonymousKey required" }, { status: 400 });
    }

    const select = { id: true, anonymousKey: true, displayName: true } as const;
    let user = await prisma.chefUser.findUnique({ where: { anonymousKey }, select });

    if (!user) {
      user = await prisma.chefUser.create({
        data: { anonymousKey, displayName: displayNameIn ?? "Guest" },
        select,
      });
    } else if (displayNameIn !== undefined) {
      user = await prisma.chefUser.update({
        where: { anonymousKey },
        data: { displayName: displayNameIn },
        select,
      });
    }

    return NextResponse.json({ user });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Bootstrap failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
