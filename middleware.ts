import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name) {
          return req.cookies.get(name)?.value;
        },
        set(name, value, options) {
          res.cookies.set({ name, value, ...options });
        },
        remove(name, options) {
          res.cookies.set({ name, value: "", ...options });
        },
      },
    }
  );

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const pathname = req.nextUrl.pathname;

  // 🔒 NÃO LOGADO
  if (!session) {
    if (!pathname.startsWith("/login")) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    return res;
  }

  // 🔍 BUSCA PROFILE
  const { data: profile } = await supabase
    .from("profiles")
    .select("onboarding_done")
    .eq("id", session.user.id)
    .single();

  // 🧭 FORÇA ONBOARDING
  if (!profile?.onboarding_done && !pathname.startsWith("/onboarding")) {
    return NextResponse.redirect(new URL("/onboarding", req.url));
  }

  // 🔁 EVITA VOLTAR
  if (profile?.onboarding_done && pathname.startsWith("/onboarding")) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
    