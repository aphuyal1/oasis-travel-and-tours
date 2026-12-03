import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AdminLoginWindow from "@/components/AdminLoginWindow";
import { base44 } from "@/api/base44Client";

function nextDestination(searchParams) {
  const fromUrl = searchParams.get("from_url") || searchParams.get("returnTo") || "/admin";
  try {
    const parsed = new URL(fromUrl, window.location.origin);
    if (parsed.origin === window.location.origin) {
      return `${parsed.pathname}${parsed.search}${parsed.hash}` || "/admin";
    }
  } catch {
    // fall through
  }
  return "/admin";
}

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const destination = useMemo(() => nextDestination(searchParams), [searchParams]);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let live = true;
    base44.auth.me()
      .then((user) => {
        if (!live || !user) {
          setStatus("ready");
          return;
        }
        if (user.role !== "admin") {
          setError("This Google account can open the site, but it is not an admin.");
          setStatus("forbidden");
          return;
        }
        navigate(destination, { replace: true });
      })
      .catch(() => {
        if (live) setStatus("ready");
      });
    return () => {
      live = false;
    };
  }, [destination, navigate]);

  return (
    <AdminLoginWindow
      status={status}
      error={error}
      destination={destination}
      onGoogle={() => base44.auth.loginWithProvider("google", destination)}
    />
  );
}
