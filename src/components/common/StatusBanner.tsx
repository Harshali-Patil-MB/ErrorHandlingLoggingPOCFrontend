export function StatusBanner({
  message,
  kind = "success",
}: {
  message?: string;
  kind?: "success" | "error";
}) {
  if (!message) return null;

  return <div className={kind === "success" ? "banner success" : "banner error"}>{message}</div>;
}

