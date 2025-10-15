
# 🌸 Valley of Flowers (Three.js)

## 🎯 Objective
To design and implement a **virtual 3D valley of flowers with a small waterfall**, built entirely using **procedural computer graphics** — no images, no models.

---

## 🧩 Technologies Used
- **Language:** JavaScript (ES6)
- **Graphics Library:** Three.js
- **Rendering:** WebGL
- **Controls:** OrbitControls for camera movement

---

## 🌼 Features
### 1. Scene Composition
- **Valley terrain** generated using height-displaced vertices in a `PlaneGeometry`.
- **Flowers** procedurally created using cylinders and spheres with random colors and placement.
- **Waterfall** animated via a **custom GLSL shader** (no textures used).
- **Rocks** generated from dodecahedron geometry with random sizes.

### 2. Lighting
- **AmbientLight** for base illumination.
- **DirectionalLight (Sun)** for sunlight and shadows.

### 3. Materials & Textures
- All **procedural materials**, using color gradients and shaders.
- No external texture files or images used.

### 4. Camera & Controls
- **OrbitControls** allow the user to explore the valley interactively:
  - Mouse drag → Orbit around.
  - Scroll → Zoom in/out.
  - Click and drag + Shift → Pan.

### 5. Animation
- Waterfall’s shimmer is dynamically animated using a **sinusoidal wave shader**.
- Subtle damping for smooth camera motion.

---

## ⚙️ How to Run
1. Download or clone the repository:
   ```bash
   git clone https://github.com/yourusername/valley-of-flowers.git
   cd valley-of-flowers
