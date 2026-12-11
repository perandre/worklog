import { NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { auth } from "@/app/lib/auth"

// Trello's "response_type=token" flow returns the token in the URL fragment, which is
// only visible client-side. /trello-auth-complete reads it and POSTs it here.
// POST + session check means a cross-site page cannot plant its own token in a
// victim's cookie, and the token never appears in a URL or access log.

export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session?.accessToken) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
  }

  let token: unknown
  try {
    ;({ token } = await request.json())
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 })
  }

  if (typeof token !== "string" || !/^[A-Za-z0-9]{32,256}$/.test(token)) {
    return NextResponse.json({ error: "Invalid token" }, { status: 400 })
  }

  const cookieStore = await cookies()
  cookieStore.set("trello_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365, // 1 year
    path: "/",
  })

  console.log("[Trello] OAuth successful, token stored")

  return NextResponse.json({ success: true })
}
