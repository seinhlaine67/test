// Select all tracks
const tracks = document.querySelectorAll('.track');

const observerOptions = {
  threshold: 0.2  // triggers when 20% of element is visible
};

// Create observer
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');  // add class to animate
      observer.unobserve(entry.target); // optional: animate only once
    }
  });
}, observerOptions);

// Observe each track
tracks.forEach(track => {
  observer.observe(track);
});
