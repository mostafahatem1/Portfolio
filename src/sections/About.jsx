import { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/FrameWorks";

const About = () => {
  const grid2Container = useRef();
  return (
    <section className="c-space section-spacing" id="about">
      <h2 className="text-heading">About Me</h2>
      <div className="grid grid-cols-1 gap-3 mt-8 md:grid-cols-6 md:auto-rows-[20rem]">
        {/* Grid 1 - About Me */}
        <div className="relative flex items-end overflow-hidden grid-default-color grid-1">
          <img
            src="assets/coding-pov.png"
            alt="Coding"
            className="absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"
          />
          <div className="z-10">
            <p className="headtext">Hi, I'm Mahmoud Hatem</p>
            <p className="subtext">
              Over the last four years, I have developed strong full-stack
              skills, building modern and dynamic web applications. I specialize
              in scalable solutions using PHP, Laravel, and Node.js. I have
              hands-on experience developing e-commerce platforms with clean
              architecture and optimized databases. I focus on building
              efficient RESTful APIs and solving problems with high-quality,
              maintainable code. I'm committed to continuous learning and
              delivering reliable, high-performance web solutions.
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo" />
        </div>

        {/* Grid 2 - Education */}
        <div className="relative overflow-hidden grid-default-color grid-6">
          <div className="z-10 flex flex-col justify-center h-full">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-4 rounded-full bg-aqua/20 w-fit">
              <svg
                className="w-4 h-4 text-aqua"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
              <span className="text-xs font-medium text-aqua">Education</span>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold leading-tight text-white">
                Bachelor's Degree in Computer Science
              </h3>
              <p className="text-sm text-neutral-300">
                Obour Higher Institute, Egypt
              </p>
              <div className="flex items-center gap-3 pt-3 mt-3 border-t border-white/10">
                <span className="text-sm font-medium text-aqua">2023</span>
                <span className="w-1 h-1 rounded-full bg-neutral-500"></span>
                <span className="text-sm font-medium text-mint">Very Good</span>
              </div>
            </div>
          </div>
        </div>

        {/* Grid 3 - Code is Craft */}
        <div className="relative overflow-hidden grid-default-color grid-2">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            <p className="flex items-end text-5xl text-gray-500">
              CODE IS CRAFT
            </p>
            <Card
              style={{ rotate: "75deg", top: "30%", left: "20%" }}
              text="GRASP"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-30deg", top: "60%", left: "45%" }}
              text="SOLID"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "90deg", bottom: "30%", left: "70%" }}
              text="Design Patterns"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "55%", left: "0%" }}
              text="Design Principles"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "20deg", top: "10%", left: "38%" }}
              text="SRP"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "30deg", top: "70%", left: "70%" }}
              image="assets/logos/php-logo.png"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "70%", left: "25%" }}
              image="assets/logos/laravel-logo2.png"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "5%", left: "10%" }}
              image="assets/logos/nodejs-logo.png"
              containerRef={grid2Container}
            />
          </div>
        </div>

        {/* Grid 4 - Time Zone */}
        <div className="relative overflow-hidden grid-black-color grid-3">
          <div className="z-10 w-[50%]">
            <p className="headtext">Time Zone</p>
            <p className="subtext">
              I'm based in Egypt, and open to remote work worldwide
            </p>
          </div>
          <figure className="absolute left-[30%] top-[10%]">
            <Globe />
          </figure>
        </div>

        {/* Grid 5 - Contact CTA (Same size as Code is Craft) */}
        <div className="relative overflow-hidden grid-special-color grid-2">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center headtext">
              Do you want to start a project together?
            </p>
            <CopyEmailButton />
          </div>
        </div>

        {/* Grid 6 - Tech Stack (Full Row) */}
        <div className="relative overflow-hidden grid-default-color grid-7">
          <div className="z-10 w-[50%]">
            <p className="headtext">Tech Stack</p>
            <p className="subtext">
              I specialize in a variety of languages, frameworks, and tools that
              allow me to build robust and scalable applications
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
            <Frameworks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
