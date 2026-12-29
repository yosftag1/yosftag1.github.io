(function () {
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function initCarousels() {
    var carousels = document.querySelectorAll("[data-projects-carousel]");
    if (!carousels.length) return;

    carousels.forEach(function (root) {
      if (root.dataset.carouselInit === "1") return;
      root.dataset.carouselInit = "1";

      var viewport = root.querySelector(".projects-carousel__viewport");
      var track = root.querySelector(".projects-carousel__track");
      if (!viewport || !track) return;

      var prevBtn = root.querySelector("[data-carousel-prev]");
      var nextBtn = root.querySelector("[data-carousel-next]");
      var originals = Array.prototype.slice.call(track.children);
      if (originals.length < 2) return;

      // Duplicate cards once so stepping past the last project loops seamlessly
      originals.forEach(function (card) {
        var clone = card.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.setAttribute("tabindex", "-1");
        track.appendChild(clone);
      });

      var intervalMs = 4500; // pause between steps (ms)
      var glideMs = 650;     // smooth glide duration per step (ms)
      var isHovered = false;
      var timerId = null;
      var animFrameId = null;

      function loopWidth() {
        return track.scrollWidth / 2;
      }

      function getStepWidth() {
        var cardWidth = originals[0].getBoundingClientRect().width;
        var style = window.getComputedStyle(track);
        var gap = parseFloat(style.columnGap || style.gap) || 14.4;
        return cardWidth > 0 ? cardWidth + gap : 239;
      }

      function cancelAnim() {
        if (animFrameId !== null) {
          window.cancelAnimationFrame(animFrameId);
          animFrameId = null;
        }
      }

      function animateScrollTo(target, duration) {
        cancelAnim();
        var start = viewport.scrollLeft;
        var delta = target - start;
        if (Math.abs(delta) < 1) {
          viewport.scrollLeft = target;
          return;
        }
        var startTime = performance.now();

        function frame(now) {
          var elapsed = now - startTime;
          var progress = Math.min(elapsed / duration, 1);
          viewport.scrollLeft = start + delta * easeInOutCubic(progress);
          if (progress < 1) {
            animFrameId = window.requestAnimationFrame(frame);
          } else {
            animFrameId = null;
          }
        }

        animFrameId = window.requestAnimationFrame(frame);
      }

      function stepBy(dir) {
        cancelAnim();
        var half = loopWidth();
        var step = getStepWidth();
        if (half <= 0 || step <= 0) return;

        if (dir > 0 && viewport.scrollLeft >= half - 2) {
          viewport.scrollLeft -= half;
        } else if (dir < 0 && viewport.scrollLeft < step) {
          viewport.scrollLeft += half;
        }

        var currentIndex = Math.round(viewport.scrollLeft / step);
        var target = (currentIndex + dir) * step;
        animateScrollTo(target, glideMs);
      }

      function clearTimer() {
        if (timerId !== null) {
          window.clearTimeout(timerId);
          timerId = null;
        }
      }

      function scheduleNext() {
        clearTimer();
        if (isHovered || document.hidden) return;
        timerId = window.setTimeout(function () {
          stepBy(1);
          scheduleNext();
        }, intervalMs);
      }

      viewport.addEventListener("mouseenter", function () {
        isHovered = true;
        clearTimer();
        cancelAnim();
      });

      viewport.addEventListener("mouseleave", function () {
        isHovered = false;
        scheduleNext();
      });

      ["touchstart", "pointerdown", "wheel"].forEach(function (evt) {
        viewport.addEventListener(evt, function () {
          cancelAnim();
          scheduleNext();
        }, { passive: true });
      });

      document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
          clearTimer();
          cancelAnim();
        } else {
          scheduleNext();
        }
      });

      if (prevBtn) {
        prevBtn.addEventListener("click", function () {
          stepBy(-1);
          scheduleNext();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          stepBy(1);
          scheduleNext();
        });
      }

      scheduleNext();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCarousels);
  } else {
    initCarousels();
  }
})();
