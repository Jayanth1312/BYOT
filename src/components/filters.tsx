import React from "react";

function Filter({ servers }: { servers: any }) {
  return (
    <div>
      <div className="mb-8">
        <p className="text-neutral-400">{servers.length} servers available</p>
      </div>
    </div>
  );
}

export default Filter;
