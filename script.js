console.clear();

$(document).ready(function () {
  gsap.registerPlugin(Draggable, MotionPathPlugin);


  /* Circular Carousel
------------------------------ */
  const boxes = gsap.utils.toArray(".box");
  const container = document.querySelector(".container");
  const totalBoxes = boxes.length;
  const anglePerBox = 360 / totalBoxes;

  let currentRotation = 0;

  // Set initial positions on circular path
  gsap.set(boxes, {
    motionPath: {
      path: "#circle",
      align: "#circle",
      alignOrigin: [0.5, 0.5],
      start: -0.25,
      end: (i) => i / boxes.length - 0.25,
      autoRotate: true,
    },
  });

  // Make container draggable
  Draggable.create(".container", {
    type: "rotation",
    inertia: true,
    snap: (endVal) => gsap.utils.snap(360 / boxes.length, endVal),
    onDragStart: () => timer.pause(),
    onThrowComplete() {
      currentRotation = Math.abs(this.rotation);
      timer.restart(true);
    },
  });

  const timer = gsap.delayedCall(2, () => {
    currentRotation += anglePerBox;
    gsap.to(container, {
      rotation: -currentRotation,
      duration: 1,
      ease: "power2.inOut",
    });
    timer.restart(true);
  });
});
