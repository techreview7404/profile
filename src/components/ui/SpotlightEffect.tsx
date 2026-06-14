export function SpotlightEffect() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, rgba(0, 210, 255, 0.16), transparent 28%), radial-gradient(circle at 80% 15%, rgba(123, 97, 255, 0.18), transparent 22%)",
      }}
    />
  );
}
