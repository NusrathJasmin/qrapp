import React from "react";
import Tooltip from "@mui/material/Tooltip";
import EditIcon from "@mui/icons-material/Edit";

function EditButton({
  onClick,
  disabled = false,
  title = "Edit",
}) {
  return (
    <Tooltip title={title} placement="top" arrow>
      <span>
        <div
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-label={title}
          aria-disabled={disabled}
          onClick={(e) => {
            if (!disabled) onClick(e);
          }}
          onKeyDown={(e) => {
            if (disabled) return;
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onClick(e);
            }
          }}
          className={`inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-400 bg-slate-300 text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-colors ${
            disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"
          }`.trim()}
          style={{ minWidth: 28, minHeight: 28 }}
        >
          <EditIcon sx={{ fontSize: 16 }} />
        </div>
      </span>
    </Tooltip>
  );
}

export default EditButton;
