import { Link } from "react-router-dom";
import { ComponentIcon } from "./icons";

// Card for one internal component of a device. Clicking it opens the
// component's detail page.
function ComponentCard({ deviceId, id, name, shortDescription, iconKey }) {
  return (
    <Link to={`/device/${deviceId}/${id}`} className="component-card">
      <div className="component-icon">
        <ComponentIcon iconKey={iconKey} />
      </div>
      <div className="component-info">
        <h4 className="component-name">{name}</h4>
        <p className="component-desc">{shortDescription}</p>
      </div>
    </Link>
  );
}

export default ComponentCard;
