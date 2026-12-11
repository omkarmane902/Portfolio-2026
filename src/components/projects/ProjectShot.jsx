import { useState } from "react";

/** Browser-frame screenshot; falls back to an animated mock UI if the image is missing. */
export default function ProjectShot({ project }) {
  const [ok, setOk] = useState(Boolean(project.image));
  const host = project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div className="shot">
      <div className="shot__bar"><i /><i /><i /><span>{project.url ? project.url.replace(/^https?:\/\//, "").replace(/\/$/, "") : `${host}.app`}</span></div>
      <div className="shot__view">
        {ok ? (
          <img src={project.image} alt={`${project.name} screenshot`} loading="lazy" onError={() => setOk(false)} />
        ) : (
          <div className="mock"><b className="mock__hero" /><div className="mock__row"><i /><i /><i /></div><div className="mock__lines"><u /><u /><u /></div></div>
        )}
      </div>
    </div>
  );
}
