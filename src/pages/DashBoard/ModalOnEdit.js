import React, { useState, useEffect } from "react";
import { Modal, Button, TextField } from "@material-ui/core";
import { useNavigate } from "react-router-dom";


function EditModal({ open, onClose,message }) {
  const navigate = useNavigate();

  const handleSubmit=()=>{
    navigate('/dashboard')
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div
        style={{
          padding: "40px",
          backgroundColor: "white",
          margin: "auto",
          marginTop: "10%",
          width: "600px",
        //   borderRadius:"10px"
        }}
      >
      <div>{message}</div>
        <div style={{ marginTop: "10px" }}>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Go To Dashboard
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            onClick={onClose}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default EditModal;
