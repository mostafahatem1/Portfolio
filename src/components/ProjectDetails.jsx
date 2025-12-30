import { motion } from "motion/react";
import { useEffect } from "react";

const ProjectDetails = ({
  title,
  description,
  subDescription,
  image,
  tags,
  href,
  logo,
  closeModal,
}) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [closeModal]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center w-full h-full overflow-hidden backdrop-blur-sm">
      <motion.div
        className="relative w-full max-w-2xl mx-4 border shadow-sm max-h-[90vh] flex flex-col rounded-2xl bg-gradient-to-l from-midnight to-navy border-white/10"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="absolute z-10 p-2 transition-all duration-200 rounded-full top-5 right-5 bg-midnight hover:bg-gray-500"
        >
          <img src="assets/close.svg" className="w-6 h-6" alt="Close" />
        </button>

        {/* Image with Logo - Fixed at top */}
        <div className="relative flex-shrink-0">
          <img src={image} alt={title} className="w-full rounded-t-2xl" />
          
          {/* Logo Badge */}
          {logo && (
            <div className="absolute flex items-center justify-center p-3 bg-white border-4 rounded-full shadow-2xl bottom-6 left-6 border-midnight">
              <img 
                src={logo} 
                alt={`${title} logo`} 
                className="object-contain w-16 h-16"
              />
            </div>
          )}
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 p-6 overflow-y-auto project-details-scroll">
          <h5 className="mb-2 text-2xl font-bold text-white">{title}</h5>
          <p className="mb-3 font-normal leading-relaxed whitespace-pre-wrap text-neutral-400">
            {description}
          </p>
          
          {subDescription && (Array.isArray(subDescription) ? (
            subDescription.map((subDesc, index) => (
              <p key={index} className="mb-3 font-normal leading-relaxed whitespace-pre-wrap text-neutral-400">
                {subDesc}
              </p>
            ))
          ) : (
            <p className="mb-3 font-normal leading-relaxed whitespace-pre-wrap text-neutral-400">
              {subDescription}
            </p>
          ))}
        </div>

        {/* Footer - Fixed at bottom */}
        <div className="flex items-center justify-between flex-shrink-0 p-6 border-t border-white/10">
          {/* Technology Tags */}
          <div className="flex gap-3">
            {tags.map((tag) => (
              <div
                key={tag.id}
                className="relative group"
                title={tag.name}
              >
                <img
                  src={tag.path}
                  alt={tag.name}
                  className="transition-transform duration-200 rounded-lg size-10 hover:scale-110"
                />
              </div>
            ))}
          </div>

          {/* View Project Button */}
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium cursor-pointer hover-animation"
            >
              View Project
              <img src="assets/arrow-up.svg" className="size-4" alt="Arrow" />
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;
