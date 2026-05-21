import { Link } from "react-router-dom";

function ProblemCard(props) {

  let difficultyColor = "";

  if (props.difficulty === "Easy") {
    difficultyColor = "lightgreen";
  }
  else if (props.difficulty === "Medium") {
    difficultyColor = "orange";
  }
  else {
    difficultyColor = "red";
  }

  return (
    <Link
      to={`/problem/${props.id}`}
      style={{ textDecoration: "none", color: "white" }}
    >

      <div className="card">

        <h2>{props.title}</h2>

        <p style={{ color: difficultyColor }}>
          Difficulty: {props.difficulty}
        </p>

        <p>Topic: {props.topic}</p>

      </div>

    </Link>
  );
}

export default ProblemCard;