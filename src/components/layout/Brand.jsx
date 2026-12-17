import { Link } from "react-router-dom";
export function Brand() {
  return <Link to="/" className="brand" aria-label="VictoryLink Homecare Services LLC home">
    <img src="/assets/victorylink-mark.webp" alt="" />
    <span><strong>VICTORYLINK</strong><small>HOMECARE SERVICES LLC</small></span>
  </Link>;
}