/** The shared backdrop of generated Open Graph images. */
export function OgFrame({
  justifyContent,
  children,
}: {
  justifyContent: "space-between" | "center";
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "80px",
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        color: "#f8fafc",
        fontFamily: "sans-serif",
        justifyContent,
      }}
    >
      {children}
    </div>
  );
}
