import React, { useEffect, useState } from 'react'
const large = '/large(lit).svg'
const small = '/small(lit).svg'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const defaultProjects = [
  {
    id: "local-1",
    title: "Quadcopter Drone",
    desc: "Custom-built carbon-frame quadcopter paired with a FlySky transmitter for stable flight control and aerial testing.",
    img: "/Projects/Drone.webp",
    orientation: "landscape",
  },
  {
    id: "local-2",
    title: "CubeSat Prototype",
    desc: "Miniaturized CubeSat model with solar panels, onboard sensors, and a real-time ground-station telemetry dashboard.",
    img: "/Projects/satellite.webp",
    orientation: "landscape",
  },
  {
    id: "local-3",
    title: "Sakha",
    desc: "Interactive humanoid companion robot featuring expressive LED facial animations, voice output, and mobile control.",
    img: "/Projects/Sakha.webp",
    orientation: "landscape",
  },
  {
    id: "local-4",
    title: "Robotic Hand",
    desc: "Multi-finger servo-actuated robotic hand driven by a microcontroller for precise tendon-based finger articulation.",
    img: "/Projects/Robo arm.webp",
    orientation: "landscape",
  },
  {
    id: "local-5",
    title: "RC Plane",
    desc: "Lightweight fixed-wing foam RC aircraft engineered for aerodynamic lift, stability, and manual radio control.",
    img: "/Projects/RC Plane.webp",
    orientation: "landscape",
  },
  {
    id: "local-6",
    title: "Robo Soccer Bot",
    desc: "High-torque wheeled robotics platforms built for ramp climbing and fast-paced Robo Soccer arena matches.",
    img: "/Projects/Robo Soccer Bot.webp",
    orientation: "landscape",
  },
  {
    id: "local-7",
    title: "Tracked Rover",
    desc: "All-terrain tank-track rover powered by an ESP32 and L298N motor driver with a custom high-capacity battery pack.",
    img: "/Projects/Tracked Rover.webp",
    orientation: "portrait",
  },
  {
    id: "local-8",
    title: "Smart Home Automation",
    desc: "IoT-enabled switchboard integrating automated MCB control, temperature/humidity (DHT11), and gas sensing.",
    img: "/Projects/Smart Home Automation.webp",
    orientation: "portrait",
  },
  {
    id: "local-9",
    title: "Combat Bot",
    desc: "Armored wedge-chassis combat bot designed for arena durability, pushing power, and agile maneuvering.",
    img: "/Projects/Combat Bot.webp",
    orientation: "portrait",
  },
];

const Projects = () => {
  const [api, setApi] = useState()
  const [isUserInteracting, setIsUserInteracting] = useState(false)
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  // --- State for data fetching ---
  const [cards, setCards] = useState(defaultProjects);
  const [loading, setLoading] = useState(false);

  // --- Fetch from backend when available, fall back to local projects ---
  useEffect(() => {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000";
    const API_URL = `${backendUrl}/api/projects`;

    const fetchProjects = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) return;
        const data = await response.json();

        const projectList = Array.isArray(data) ? data : data.data || [];
        if (projectList.length > 0) {
          const formattedData = projectList.map((item) => ({
            id: item._id,
            title: item.title,
            desc: item.description,
            img: item.imageUrl,
            orientation: "landscape",
          }));
          setCards(formattedData);
        }
      } catch {
        // Keep defaultProjects when backend is offline
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []); // Empty dependency array ensures this runs once on mount

  // --- Auto-scroll functionality (unchanged) ---
  useEffect(() => {
    if (!api) return

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })

    let autoScrollInterval

    const startAutoScroll = () => {
      if (!isUserInteracting) {
        autoScrollInterval = setInterval(() => {
          api.scrollNext()
        }, 3000)
      }
    }

    const stopAutoScroll = () => {
      if (autoScrollInterval) {
        clearInterval(autoScrollInterval)
      }
    }

    startAutoScroll()

    const handlePointerDown = () => {
      setIsUserInteracting(true)
      stopAutoScroll()
    }

    const handleSettle = () => {
      setTimeout(() => {
        setIsUserInteracting(false)
      }, 2000)
    }

    api.on('pointerDown', handlePointerDown)
    api.on('settle', handleSettle)

    return () => {
      stopAutoScroll()
      if (api) {
        api.off('pointerDown', handlePointerDown)
        api.off('settle', handleSettle)
        api.off("select")
      }
    }
  }, [api, isUserInteracting])

  // --- handleDotClick (unchanged) ---
  const handleDotClick = (index) => {
    if (api) {
      api.scrollTo(index)
      setIsUserInteracting(true)
      setTimeout(() => {
        setIsUserInteracting(false)
      }, 2000)
    }
  }

  return (
    <div className='py-[1rem] relative kode-mono'>
      <img src={large} className='hidden md:block w-full' alt="" />
      <img src={small} className='md:hidden w-full' alt="" />

      <div className='absolute top-[7vw] sm:top-[10vw] left-[1.5vw] sm:left-[3vw] md:top-[2rem] w-[90%] md:left-[1.7rem] lg:top-[3rem] lg:left-[2.3rem]'>
        <div className='text-end w-full'>
          <h1 className='text-[6vw] sm:text-[3rem] md:text-[1.5rem] xl:text-[2.5rem] pr-[0rem] md:pr-[0rem] text-[#CAB5FF]'>Projects</h1>
        </div>

        {/* --- Loading state --- */}
        {loading && (
          <div className="flex justify-center items-center h-40">
            <p className="text-white text-lg">Loading projects...</p>
          </div>
        )}

        {/* --- Render carousel when data is ready --- */}
        {!loading && (
          <Carousel
            setApi={setApi}
            className="w-full"
            opts={{
              loop: true,
              align: "start",
            }}
            onMouseEnter={() => setIsUserInteracting(true)}
            onMouseLeave={() => setIsUserInteracting(false)}
          >
            <CarouselContent className="gap-4 my-[0vw] md:my-[0.5rem] lg:my-[0.5rem] 2xl:my-[1.2rem]">
              {cards.map((card) => (
                <CarouselItem key={card.id} className="relative flex justify-center">
                  <div className="w-full flex flex-col pl-[1rem] sm:pl-[0rem] md:gap-[1rem] my-[1vw] sm:my-[1rem] md:my-[1rem] lg:my-[2rem] xl:my-[3rem] 2xl:my-[4rem] items-center md:flex-row lg:gap-[1.5rem] justify-center xl:pl-[1rem] xl:gap-[3rem]">
                    <div className="w-full md:w-[12rem] lg:w-[17rem] xl:w-[21rem] 2xl:w-[25rem] aspect-[4/3] relative overflow-hidden rounded-2xl shadow-md bg-black/50 border border-white/10 shrink-0">
                      {card.orientation === "portrait" && (
                        <img
                          src={card.img}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover scale-110 blur-md opacity-45"
                        />
                      )}
                      <img
                        src={card.img}
                        alt={card.title}
                        className={`relative w-full h-full ${
                          card.orientation === "portrait"
                            ? "object-contain"
                            : "object-cover object-center"
                        }`}
                      />
                    </div>
                    <div className='h-full md:pt-[1rem] flex-1 text-center md:text-left'>
                      <h1 className="text-[5vw] my-[2.5vw] sm:text-[2rem] sm:my-[1rem] md:text-sm lg:text-base xl:text-lg 2xl:text-xl font-semibold">
                        {card.title}
                      </h1>
                      <h3 className="text-[3vw] sm:text-[1rem] md:text-[0.6rem] md:mt-[0.7rem] lg:text-sm xl:text-base 2xl:text-lg text-gray-300">
                        {card.desc}
                      </h3>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Controls with dot indicators */}
            <div className="text-end md:flex justify-between items-start gap-4 md:gap-4 mt-4 md:pr-[0rem]">
              <CarouselPrevious
                className="bg-transparent cursor-pointer hover:bg-white hover:text-black transition-all duration-400 border-none text-white p-2 rounded-full static"
              />
              
              <div className=" gap-2 hidden md:flex items-center justify-center">
                {Array.from({ length: count }, (_, index) => (
                  <button
                    key={index}
                    onClick={() => handleDotClick(index)}
                    className={`w-2 h-2 cursor-pointer rounded-full transition-all duration-300 ${
                      current === index + 1
                        ? 'bg-[#CAB5FF] scale-125'
                        : 'bg-gray-500 hover:bg-gray-300'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              <CarouselNext
                className="bg-transparent cursor-pointer hover:bg-white hover:text-black transition-all duration-400 border-none text-white p-2 rounded-full static"
              />
            </div>
          </Carousel>
        )}
      </div>
    </div>
  )
}

export default Projects