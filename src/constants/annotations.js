export const DEFAULT_CAMERA = {
  position: [6.7, 21.7, 41.0],
  target: [-0.1, 4.5, 0],
};

export const annotations = [
  {
    id: 1,
    meshName: "characters010_wheat_0",
    shortLabel: "About",
    title: "Hello I'm Gokul",
    description: "Who I Am and What I Do",
    position: [12, 8.0, -1.5],
    cameraOffset: [-3, 2, 6],
    action: { type: "route", value: "/about" },
  },
  {
    id: 2,
    meshName: "characters006_tree_0",
    shortLabel: "Contact",
    title: "Contact Me",
    description: "Let's Connect and Talk",
    position: [-1, 9, -2.0],
    cameraOffset: [-3, 2.5, 6.5],
    action: { type: "route", value: "/contact" },
  },
  {
    id: 3,
    meshName: "characters005_bridge_0",
    shortLabel: "Projects",
    title: "Projects",
    description: "Things I've Built",
    position: [-13.2, 7.0, -4.0],
    focusPosition: [-12.7, 7.8, -4.2],
    cameraOffset: [-1.4, 0.4, -4.8],
    action: { type: "route", value: "/projects" },
  },
  {
    id: 4,
    meshName: "characters004_house_0",
    shortLabel: "Resume",
    title: "Download CV",
    description: "Professional Resume",
    position: [-5, 3, 10],
    focusPosition: [-4.8, 2.95, 10.0],
    cameraOffset: [4.4, 0.65, 4.8],
    action: { type: "download", value: "/cv/Gokul_CV.pdf" },
  },
];
