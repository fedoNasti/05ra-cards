export default function Card({ image, children }) {
  return (
    <div className="card" style={{ width: '18rem' }}>
      {children}
    </div>
  );
}