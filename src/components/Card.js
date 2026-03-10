function Card(props) {
  return (
    <div className="card">
      <img src={props.image} alt="Card" width="200" />
      <p>{props.caption}</p>
    </div>
  );
}

export default Card;