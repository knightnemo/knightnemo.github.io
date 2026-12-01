if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.publications video.teaser').forEach(video => {
    let playOnEntry = true;
    let wasVisible = false;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (playOnEntry) {
          video.play().catch(() => {});
        }
      } else if (wasVisible) {
        playOnEntry = !video.paused;
        video.pause();
      }
      wasVisible = entry.isIntersecting;
    });

    observer.observe(video);
  });
}
