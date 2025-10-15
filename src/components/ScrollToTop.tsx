import { IconArrowUp } from "@tabler/icons-react";
import React, { useState, useEffect } from "react";

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled up to 300px
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Set the scroll event listener
  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 bg-[rgb(var(--avatar-bg))] text-[rgb(var(--text-primary))] rounded-full p-3 transition-all duration-300 ease-in-out transform hover:scale-110 cursor-pointer"
          aria-label="Scroll to top"
        >
          <IconArrowUp size={24} />
        </button>
      )}
    </>
  );
}

export default ScrollToTop;
