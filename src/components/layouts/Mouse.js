import { Fragment, useEffect } from "react";
import { customCursor } from "../HelperComponents/utilits";
const Mouse = () => {
  useEffect(() => {
    customCursor();
  }, []);

  return (
    <div>
      <div className="mouse-cursor cursor-outer" />
      <div className="mouse-cursor cursor-inner" />
    </div>
  );
};
export default Mouse;
