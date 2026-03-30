import { useState } from 'react';
import AuthPopUp from '../popup/authentificationPopUp';

const Header = ({ dark }) => {
  const [isPopupOpen, setPopupOpen] = useState(false);
  const [action, setAction] = useState('');
  
  const openPopup = (actionType) => {
    setAction(actionType);  
    setPopupOpen(true);   
  };

  const closePopup = () => {
    setPopupOpen(false);    
  };

  return (
    <div className="orido_tm_header landing-simple-header">
      <div className="header_in">
        <div className="logo">
          <a href="/" className="landing-logo-text">QRapp</a>
        </div>
        <div className="button landing-header-buttons">
          <button
            type="button"
            className="landing-btn landing-btn-outline"
            onClick={() => openPopup('signup')}
          >
            Sign up
          </button>
          <button
            type="button"
            className="landing-btn landing-btn-primary"
            onClick={() => openPopup('login')}
          >
            Log in
          </button>
        </div>
      </div>
      {isPopupOpen && (
        <AuthPopUp action={action} setAction={setAction} open={isPopupOpen} close={closePopup} />
      )}
    </div>
  );
};

export default Header;
