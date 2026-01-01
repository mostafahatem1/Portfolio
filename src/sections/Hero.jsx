import { Canvas, useFrame } from "@react-three/fiber";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/ParallaxBackground";
import { WebdevModel } from "../components/WebdevModel";
import { Float } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { easing } from "maath";
import { Suspense } from "react";
import Loader from "../components/Loader";

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const isTablet = useMediaQuery({ minWidth: 769, maxWidth: 1024 });

  return (
    <section className="flex items-start justify-center min-h-screen overflow-hidden md:items-start md:justify-start c-space">
      <HeroText />
      <ParallaxBackground />

      {/* Rounded profile image - positioned at top-center and sized responsively */}
      <figure
        className={`absolute left-1/2 -translate-x-1/2 ${
          isMobile ? "top-6" : isTablet ? "top-8" : "top-12"
        }`}
        style={{
          width: isMobile ? "80px" : isTablet ? "120px" : "140px",
          height: isMobile ? "80px" : isTablet ? "120px" : "140px",
          pointerEvents: "none",
          zIndex: 30,
        }}
      >
        <img
          src="/assets/logos/photo.jpeg"
          alt="Profile"
          className="object-cover w-full h-full border-4 border-white rounded-full shadow-lg"
        />
      </figure>

      {/* 3D Model Container - Right Side */}
      <figure
        className={`absolute ${
          isMobile
            ? "left-1/2 -translate-x-1/2 bottom-5"
            : "right-10 lg:right-20 top-1/2 -translate-y-1/2"
        }`}
        style={{
          width: isMobile ? "85%" : isTablet ? "45%" : "35%",
          height: isMobile ? "35vh" : isTablet ? "55vh" : "60vh",
          maxWidth: isMobile ? "350px" : "none",
          pointerEvents: "none",
          zIndex: 10,
        }}
      >
        {/* <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <Suspense fallback={<Loader />}>
            <ambientLight intensity={0.6} />
            <directionalLight position={[5, 5, 5]} intensity={1.2} />
            <spotLight position={[-5, 5, 5]} intensity={0.5} />

            <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
              <WebdevModel
                scale={isMobile ? 0.38 : isTablet ? 0.52 : 0.6}
                position={isMobile ? [0, 0, 0] : [-0.3, 0, 0]}
                rotation={[0.1, isMobile ? Math.PI / 8 : -Math.PI / 6, 0]}
              />
            </Float>

            <Rig isMobile={isMobile} />
          </Suspense>
        </Canvas> */}
      </figure>
    </section>
  );
};

function Rig({ isMobile }) {
  return useFrame((state, delta) => {
    if (!isMobile) {
      easing.damp3(
        state.camera.position,
        [state.mouse.x / 15, state.mouse.y / 15, 5],
        0.5,
        delta
      );
    }
  });
}

export default Hero;
