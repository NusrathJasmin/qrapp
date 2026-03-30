import React, { useContext } from "react";
import TemplateContext from "../../Context/TemplateContext";

const YoutubeEmbed = ({ embedId, bg }) => {
  const { tempData } = useContext(TemplateContext);
  return (
    <div
      className="video-responsive w-full h-full"
      style={{
        backgroundColor: bg ? tempData.card.primaryColor : "",
      }}
    >
      <iframe
        className="w-full h-[300px] p-2 rounded-sm"
        src={`https://www.youtube.com/embed/${embedId}`}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="Embedded youtube"
      />
    </div>
  );
};

export default YoutubeEmbed;
