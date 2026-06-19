import { useEffect, useState } from "react";

function Home() {
  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d",
      title: "CareCore Hospital",
      text: "Advanced Healthcare With Modern Medical Facilities",
    },
    {
      image:
        "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc",
      title: "Expert Doctors",
      text: "Experienced Specialists Dedicated To Your Health",
    },
    {
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d",
      title: "24/7 Emergency Care",
      text: "Fast And Reliable Emergency Medical Support",
    },
    {
      image:
        "https://images.unsplash.com/photo-1538108149393-fbbd81895907",
      title: "Patient First",
      text: "Compassionate Care For Every Patient",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider-container">
      <div
        className="slide"
        style={{
          backgroundImage: `url(${slides[current].image})`,
        }}
      >
        <div className="overlay">
          <h1>{slides[current].title}</h1>
          <p>{slides[current].text}</p>
        </div>
      </div>
    </div>
  );
}

export default Home;