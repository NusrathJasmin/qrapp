import React from 'react';
import TemplateOne from './TemplateOne'
import TemplateTwo from './TemplateTwo';
import TemplateThree from './TemplateThree'
import TemplateFour from './TemplateFour';
import ResultHeading from '../BusinessCard/Result/ResultHeading';
import ResultContactCard from '../BusinessCard/Result/ResultContactCard';
import ResultImages from '../BusinessCard/Result/ResultImages';
import ResultSocialLinks from '../BusinessCard/Result/ResultSocialLinks';
import ResultWebLinks from '../BusinessCard/Result/ResultWebLinks';
import ResultButtonCard from '../BusinessCard/Result/ResultButtonCard';
import ResultVideo from '../BusinessCard/Result/ResultVideo';
import ResultForm from '../BusinessCard/Result/ResultForm';
import ResultRating from '../BusinessCard/Result/ResultRating';
import ResultOtherInfo from '../BusinessCard/Result/ResultOtherInfo';
import ResultPdf from '../BusinessCard/Result/ResultPdf';
import ResultDescription from '../BusinessCard/Result/ResultDescription';
import TemplateFive from './TemplateFive';
import TemplateSix from './TemplateSix';
import TemplateSeven from './TemplateSeven';
import TemplateEight from './TemplateEight';

function Template({ id, items }) {
  const renderTemplate = () => {
    switch (id) {
      case "01":
        return <TemplateOne items={items} />;
      case "02":
        return <TemplateTwo items={items} />;
      case "03":
        return <TemplateThree items={items} />;
      case "04":
        return <TemplateFour items={items} />;
      case "05":
        return <TemplateFive items={items} />;
      case "06":
        return <TemplateSix items={items} />;
      case "07":
        return <TemplateSeven items={items} />;
      case "08":
        return <TemplateEight items={items} />;
      default:
        return <TemplateTwo items={items} />;
    }
  };

  const renderItems = () =>
    items?.map((item) => {
      switch (item.type) {
        
        case "Heading + Text":
          return item.isEnabled && <ResultHeading key={item.name} />;
        case "Contact Us":
          return item.isEnabled && <ResultContactCard key={item.name} />;
        case "Images":
          return item.isEnabled && <ResultImages key={item.name} />;
        case "Social Links":
          return item.isEnabled && <ResultSocialLinks key={item.name} />;
        case "Links":
          return item.isEnabled && <ResultWebLinks key={item.name} />;
        case "Button":
          return (
            item.isEnabled && (
              <ResultButtonCard btnName={item.name} key={item.name} />
            )
          );
        case "Description":
          return (
            item.isEnabled && (
              <ResultDescription desName={item.name} key={item.name} />
            )
          );
        case "Video":
          return (
            item.isEnabled && (
              <ResultVideo vidName={item.name} key={item.name} />
            )
          );
        case "Form":
          return (
            item.isEnabled && (
              <ResultForm formName={item.name} key={item.name} />
            )
          );
        case "Rating":
          return item.isEnabled && <ResultRating key={item.name} />;
        case "Other Information":
          return (
            item.isEnabled && (
              <ResultOtherInfo otherInfoName={item.name} key={item.name} />
            )
          );
        case "PDF Gallery":
          return item.isEnabled && <ResultPdf key={item.name} />;
        default:
          return null;
      }
    });

  return (
    <div>
      {renderTemplate()}
      <div className={id === "08" ? "px-4 py-1" : "px-5 py-3"}>
        {renderItems()}
      </div>
    </div>
  );
}

export default Template;
