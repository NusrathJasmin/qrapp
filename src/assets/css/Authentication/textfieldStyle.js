export const textFieldStyle = {
  width: "100%",
  "& .MuiInputLabel-root": {
    fontSize: "15px",
    color: 'gray',
    position: 'absolute',
    top: '50%',
    left: '12px',
    transform: 'translateY(-50%)', // Keeps label vertically centered initially
    pointerEvents: 'none',
    transition: 'all 0.2s ease', // Smooth transition for position and color
  },
  "& .MuiInputLabel-shrink": {
    fontSize: "13px", // Slightly smaller font when shrunk
    top: '-8px', // Moves label above input field
    left: '12px',
    transform: 'translate(0, 0) scale(1)', // Removes extra scaling to avoid overlap
    color: 'blue', // Color on focus
  },
  "& .MuiOutlinedInput-root": {
    backgroundColor: 'transparent',
    "&:hover": {
      backgroundColor: 'transparent',
    },
    "&.Mui-focused": {
      backgroundColor: 'transparent',
      boxShadow: '0px 0px 3px 2px rgba(0, 0, 0, 0.2)',
    },
    "&.Mui-error .MuiInputLabel-root": {
      color: 'red', // Change label color to red on error
    },
    "& fieldset": {
      borderWidth: '1px',
    },
  },
  "& .MuiFormHelperText-root": {
    position: 'absolute',
    bottom: '-18px', // Adjusted helper text position
  },
};
