"use client";

import { ReactSVG } from "react-svg";

const Maintenance = () => {
  return (
    <ReactSVG
      src="/images/maintenance_light.svg"
      beforeInjection={(svg) => {
        svg.setAttribute("width", "256");
        svg.removeAttribute("height"); // アスペクト比維持したい場合
        svg.style.width = "256px";
        svg.style.height = "auto";
      }}
    />
  );
};

export default Maintenance;
