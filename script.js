
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".image-wrapper").forEach(wrapper => {
    const cursor = wrapper.querySelector(".cursor-view");

    wrapper.addEventListener("mousemove", e => {
      const rect = wrapper.getBoundingClientRect();

      cursor.style.left = e.clientX - rect.left + "px";
      cursor.style.top = e.clientY - rect.top + "px";
      cursor.style.opacity = "1";
    });

    wrapper.addEventListener("mouseleave", () => {
      cursor.style.opacity = "0";
    });
  });
});








    //  slideshow section2
 console.log("cursor.js loaded");

  const reveals = document.querySelectorAll('.section2');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1
  });

  reveals.forEach(el => observer.observe(el));

