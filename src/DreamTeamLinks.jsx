import { github } from "./projects";

export default function DreamTeamLinks() {
  return (
    <div className="dream-links">
      <a className="inline-link" href={github + "/Dream-Team"}>Dream-Team app ↗</a>
      <a className="inline-link" href={github + "/Fantasy-Backend"}>Fantasy API ↗</a>
    </div>
  );
}
