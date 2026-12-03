import { getAuth } from "@/lib/auth";

export const runtime = "nodejs";

function handle(request: Request) {
  const auth = getAuth();
  if (!auth) return Response.json({ error: "Accounts are unavailable here." }, { status: 503 });
  return auth.handler(request);
}

export { handle as GET, handle as POST };
