// Videos play while they are on screen and pause when they leave it.
// Without this script every video still has its controls and its poster picture.
(function () {
  "use strict";
  var videos = Array.prototype.slice.call(document.querySelectorAll("video"));
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !("IntersectionObserver" in window)) { return; }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var video = entry.target;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
        if (video.dataset.stopped !== "yes") {
          var playing = video.play();
          if (playing && playing.catch) { playing.catch(function () {}); }
        }
      } else if (!video.paused) {
        video.dataset.auto = "yes";      // paused by the page, not by the reader
        video.pause();
      }
    });
  }, { threshold: [0, 0.6] });

  videos.forEach(function (video) {
    video.muted = true;
    // a reader who pauses a video keeps it paused
    video.addEventListener("pause", function () {
      if (video.dataset.auto === "yes") { video.dataset.auto = ""; } else if (!video.ended) { video.dataset.stopped = "yes"; }
    });
    video.addEventListener("play", function () { video.dataset.stopped = ""; });
    observer.observe(video);
  });
})();
