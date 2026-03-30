import React from 'react';

function ToggleButton({ isToggled, onClick }) {
 
  return (
    <div className='flex items-center'>
      <label className="relative inline-flex items-center cursor-pointer" onClick={onClick}>
        <div
          className={`w-8 md:w-10 h-4 md:h-5 rounded-full transition-colors duration-300 ${
            isToggled ? "bg-violet-600" : "bg-slate-200"
          }`}
        >
          <div
            className={`absolute left-1 top-0.5 md:w-4 w-3 md:h-4 h-3 bg-white rounded-full transition-transform duration-300 ${
              isToggled ? "transform translate-x-3 md:translate-x-4" : "transform translate-x-0"
            }`}
          ></div>
        </div>
      </label>
    </div>
  );
}

export default ToggleButton;
