import React from "react";
import { Button, ButtonGroup } from "react-bootstrap";

const ButtonFiltter = ({ FilterStatus, activeTab, setActiveTab, styles }) => {
  return (
    <div style={{ position: "absolute", zIndex: 2, ...styles }}>
      <ButtonGroup
        className="d-inline-flex flex-wrap"
        style={{
          gap: 0,
          padding: 4,
          borderRadius: 12,
          background: "#f5f3ff",
          border: "1px solid #ddd6fe",
        }}
      >
        {FilterStatus.map((status) => (
          <Button
            key={status}
            size="sm"
            variant="link"
            onClick={() => setActiveTab(status)}
            style={{
              minWidth: 76,
              height: 30,
              border: "none",
              borderRadius: 8,
              textDecoration: "none",
              padding: "4px 12px",
              fontSize: 12,
              fontWeight: 600,
              lineHeight: 1,
              boxShadow: "none",
              background: activeTab === status ? "#7c3aed" : "transparent",
              color: activeTab === status ? "#ffffff" : "#475569",
              transition: "all 0.2s ease",
            }}
          >
            {status}
          </Button>
        ))}
      </ButtonGroup>
    </div>
  );
};

export default ButtonFiltter;
