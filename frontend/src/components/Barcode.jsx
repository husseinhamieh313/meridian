export default function Barcode() {
  return (
    <div
      className="h-6 rounded-sm opacity-70"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, #0E2A3D 0px, #0E2A3D 2px, transparent 2px, transparent 5px, #0E2A3D 5px, #0E2A3D 6px, transparent 6px, transparent 9px)",
      }}
    />
  );
}
