export default function CardImage({ image }) {
  return (
    <>
      {image && <img src={image} className="card-img-top" alt="Card image" />}
    </>
  );
}