const track = document.getElementById('sliderTrack');
  const images = track.children;
  const imageWidth = 210; // 200px + 10px margin
  const visibleCount = Math.floor(window.innerWidth / imageWidth);

  // Step 1: Clone first few images and append to end
  for (let i = 0; i < visibleCount; i++) {
    const clone = images[i].cloneNode(true);
    track.appendChild(clone);
  }

  let index = 0;

  function slide() {
    index++;
    track.style.transition = "transform 0.5s ease-in-out";
    track.style.transform = `translateX(-${index * imageWidth}px)`;

    // Step 2: Reset when reaching clones
    setTimeout(() => {
      if (index >= images.length - visibleCount) {
        track.style.transition = "none"; // no animation
        index = 0;
        track.style.transform = `translateX(0px)`;
      }
    }, 500);

    setTimeout(slide, 2000);
  }

  setTimeout(slide, 2000);