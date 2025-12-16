# Snake Background Animation

A beautiful snake background animation project inspired by damnbruh.com, featuring multiple animated snakes that move smoothly across the canvas.

## Features

- **Realistic Snake Sprites**: Programmatically generated snake assets with:
  - Detailed snake heads with eyes and scales
  - Realistic body segments with scale patterns
  - Tapered tail segments
  - Proper rotation and scaling based on movement direction
- Multiple animated snakes with different colors
- Smooth, fluid movement with physics-based following
- Glowing particle effects and highlights
- Mouse interaction (some snakes follow the cursor)
- Responsive design that adapts to window size
- Canvas-based rendering for optimal performance

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and layout
- `script.js` - Snake animation logic
- `snake-assets.js` - Programmatic snake sprite generator (creates realistic snake head, body, and tail sprites)

## How to Run

Simply open `index.html` in a modern web browser. No build process or dependencies required!

## How It Works

1. **Snake Asset Generator**: Creates realistic snake sprites programmatically:
   - Generates head sprites with eyes, scales, and highlights
   - Creates body segments with scale patterns and gradients
   - Produces tapered tail segments
   - All assets are color-customizable

2. **Snake Class**: Each snake consists of multiple segments that follow each other:
   - Head segment uses head sprite
   - Body segments use body sprites
   - Tail segment uses tail sprite
   - Each segment rotates based on movement direction

3. **Animation Loop**: Uses `requestAnimationFrame` for smooth 60fps animation

4. **Physics**: Segments maintain distance from each other and smoothly follow the previous segment with proper angle calculation

5. **Random Movement**: Snakes randomly change direction, creating organic movement patterns

6. **Mouse Interaction**: Some snakes are attracted to the mouse cursor

## Customization

You can customize the animation by modifying:
- Number of snakes: Change `numSnakes` in `script.js`
- Snake colors: Modify the `colors` array
- Snake length: Adjust the `length` parameter
- Speed: Modify the `speed` parameter
- Background color: Change in `styles.css`

