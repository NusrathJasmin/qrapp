import { useRef, useState, useEffect } from "react";
import vid from "../../assets/SampleVideo_1280x720_1mb.mp4";

const ParkingApp = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [points, setPoints] = useState([]);

  useEffect(() => {
    const updateCanvasSize = () => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (video && canvas) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        // Log the video dimensions
        console.log(`Video dimensions: ${video.videoWidth}x${video.videoHeight}`);
        console.log(`Displayed dimensions: ${video.clientWidth}x${video.clientHeight}`);
      }
    };

    // Add event listener for video loaded metadata
    const handleLoadedMetadata = () => {
      updateCanvasSize();
    };

    const video = videoRef.current;
    if (video) {
      video.addEventListener("loadedmetadata", handleLoadedMetadata);
    }

    window.addEventListener("resize", updateCanvasSize);
    return () => {
      if (video) {
        video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      }
      window.removeEventListener("resize", updateCanvasSize);
    };
  }, []);

  const handleClick = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    const scaleX = videoRef.current.videoWidth / rect.width;
    const scaleY = videoRef.current.videoHeight / rect.height;

    const videoX = (event.clientX - rect.left) * scaleX;
    const videoY = (event.clientY - rect.top) * scaleY;

    console.log(`Clicked at: (${videoX.toFixed(2)}, ${videoY.toFixed(2)})`);

    setPoints((prev) => {
      const newPoints = [...prev, { x: videoX, y: videoY }];

      if (newPoints.length > 1) {
        drawLine(newPoints[newPoints.length - 2], newPoints[newPoints.length - 1]);
      }

      if (newPoints.length === 4) {
        drawRectangle(newPoints);
        console.log("Rectangle coordinates:", newPoints); // Log the rectangle coordinates
        return []; // Reset points after drawing rectangle
      }

      return newPoints;
    });
  };

  const drawLine = (point1, point2) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.strokeStyle = "red";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(point1.x, point1.y);
    ctx.lineTo(point2.x, point2.y);
    ctx.stroke();
  };

  const drawRectangle = (points) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.strokeStyle = "red";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    ctx.lineTo(points[1].x, points[1].y);
    ctx.lineTo(points[2].x, points[2].y);
    ctx.lineTo(points[3].x, points[3].y);
    ctx.closePath();
    ctx.stroke();
  };

  const resetDrawing = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setPoints([]);
  };

  return (
    <div className="relative flex justify-center items-center h-screen bg-gray-900">
      <div className="relative w-full max -w-3xl">
        <video
          ref={videoRef}
          className="w-full"
          controls
          onClick={handleClick}
        >
          <source src={vid} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full"
          onClick={handleClick}
        />
      </div>
      <button onClick={resetDrawing} className="absolute bottom-4 left-4 bg-blue-500 text-white px-4 py-2 rounded">
        Reset Drawing
      </button>
    </div>
  );
};

export default ParkingApp;