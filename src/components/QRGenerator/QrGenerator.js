import React from 'react';
import SimpleQRCodeGenerator from '../QRTypes/Simple';

const QrGenerator = ({ size = 260 }) => {
  return <SimpleQRCodeGenerator size={size} />;
};

export default QrGenerator;
