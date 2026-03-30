import ProfileContent from "./ProfileContent";
import About from "./About";
import Contact from "./Contact";
import SocialLink from "./SocialLink";
import WebLink from "./WebLink";
import Images from "./Images";
import ButtonContent from "./ButtonContent";
import DescriptionContent from "./DescriptionContent";
import VideoContent from "./VideoContent";
import FormContent from "./FormContent";
import RateUsContent from "./RateUsContent";
import OtherInformationContent from "./OtherInformationContent";
import PdfContent from "./pdfContent";

const getItemContent = (item, fields) => {
  switch (item) {
    case "Profile":
      return <ProfileContent fields={fields} />;
    case "Heading + Text":
      return <About />;
    case "Contact Us":
      return <Contact />;
    case "Images":
      return <Images />;
    case "Social Links":
      return <SocialLink />;
    case "Links":
      return <WebLink />;
    case "Button":
      return <ButtonContent fields={fields} />;
    case "Description":
      return <DescriptionContent fields={fields} />;
    case "Video":
      return <VideoContent fields={fields} />;
    case "Form":
      return <FormContent fields={fields} />;
    case "Rating":
      return <RateUsContent fields={fields} />;
    case "Other Information":
      return <OtherInformationContent otherInfoName={fields} />;
    case "PDF Gallery":
      return <PdfContent />;
    default:
      return null;
  }
};

export default getItemContent;
