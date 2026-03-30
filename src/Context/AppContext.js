import React from "react";
import { QRProvider } from "./QRContext";
import { TemplateContextProvider } from "./TemplateContext";
import { ModalProvider } from "./ModalContext";
import { FormProvider } from "./DataContext";

const AppContextProvider = ({ children }) => {
  return (
    <QRProvider>
      <TemplateContextProvider>
        <ModalProvider>
          <FormProvider>
            {children}
          </FormProvider>
        </ModalProvider>
      </TemplateContextProvider>
    </QRProvider>
  );
};

export default AppContextProvider;
