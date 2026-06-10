import { Link } from "react-router-dom";

function ToolCard({ title, description, link }) {
  return (
    <Link
      to={link}
      style={{ textDecoration: "none", color: "black" }}
    >
      <div className="tool-card">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </Link>
  );
}

export default ToolCard;