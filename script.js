// Snake Background Animation
class Snake {
    constructor(x, y, length, color, speed, assets) {
        this.segments = [];
        this.length = length;
        this.color = color;
        this.speed = speed;
        this.angle = Math.random() * Math.PI * 2;
        this.targetAngle = this.angle;
        this.assets = assets; // Store sprite assets
        
        // Initialize segments with uniform width
        const segmentWidth = 16; // Uniform width for all segments
        for (let i = 0; i < length; i++) {
            this.segments.push({
                x: x - i * 10,
                y: y - i * 10,
                size: segmentWidth, // Same width for all segments
                angle: this.angle
            });
        }
    }

    update(canvas) {
        // Update angle with smooth rotation
        this.angle += (this.targetAngle - this.angle) * 0.05;
        
        // Randomly change direction
        if (Math.random() < 0.02) {
            this.targetAngle = Math.random() * Math.PI * 2;
        }

        // Move head
        const head = this.segments[0];
        head.x += Math.cos(this.angle) * this.speed;
        head.y += Math.sin(this.angle) * this.speed;

        // Wrap around screen edges
        if (head.x < 0) head.x = canvas.width;
        if (head.x > canvas.width) head.x = 0;
        if (head.y < 0) head.y = canvas.height;
        if (head.y > canvas.height) head.y = 0;

        // Optimized body segment update
        const segmentCount = this.segments.length;
        const minDistance = 10; // Reduced for smoother, faster movement
        
        for (let i = 1; i < segmentCount; i++) {
            const prev = this.segments[i - 1];
            const curr = this.segments[i];
            
            const dx = prev.x - curr.x;
            const dy = prev.y - curr.y;
            const distanceSq = dx * dx + dy * dy;
            
            // Use squared distance to avoid sqrt when not needed
            if (distanceSq > minDistance * minDistance) {
                const distance = Math.sqrt(distanceSq);
                const moveX = (dx / distance) * (distance - minDistance);
                const moveY = (dy / distance) * (distance - minDistance);
                curr.x += moveX;
                curr.y += moveY;
                curr.angle = Math.atan2(dy, dx);
            }
        }
        
        // Update head angle (only if needed)
        if (segmentCount > 1) {
            const head = this.segments[0];
            const next = this.segments[1];
            const dx = head.x - next.x;
            const dy = head.y - next.y;
            if (dx !== 0 || dy !== 0) {
                this.segments[0].angle = Math.atan2(dy, dx);
            }
        }
    }

    draw(ctx) {
        if (!this.assets) {
            this.drawSimple(ctx);
            return;
        }

        // Draw segmented snake with head, body, and tail
        const segmentCount = this.segments.length;
        
        for (let i = 0; i < segmentCount; i++) {
            const segment = this.segments[i];
            const alpha = 0.8 + (i / segmentCount) * 0.2; // More opaque for visibility
            
            ctx.save();
            ctx.globalAlpha = alpha;
            
            // Determine which sprite to use
            let sprite;
            let scale;
            
            // All segments use same width (16), so scale is consistent
            const baseSize = 16;
            if (i === 0) {
                // Head with eyes
                sprite = this.assets.head;
            } else if (i === segmentCount - 1) {
                // Tail segment (same width)
                sprite = this.assets.tail;
            } else {
                // Body segment
                sprite = this.assets.body;
            }
            // Uniform scale for all segments
            scale = segment.size / baseSize;
            
            // Draw sprite at segment position
            ctx.translate(segment.x, segment.y);
            ctx.scale(scale, scale);
            ctx.drawImage(sprite, -sprite.width / 4, -sprite.height / 4);
            
            ctx.restore();
        }
    }
    
    drawSimple(ctx) {
        // Fallback - simple segmented circles
        for (let i = 0; i < this.segments.length; i++) {
            const segment = this.segments[i];
            const alpha = 0.8 + (i / this.segments.length) * 0.2;
            const size = segment.size * (0.7 + i / this.segments.length * 0.3);
            
            ctx.save();
            ctx.globalAlpha = alpha;
            
            // Parse color for gradient
            const match = this.color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
            if (match) {
                const r = parseInt(match[1]);
                const g = parseInt(match[2]);
                const b = parseInt(match[3]);
                const a = match[4] ? parseFloat(match[4]) : 1;
                
                // 3D gradient effect
                const gradient = ctx.createRadialGradient(
                    segment.x - size * 0.3, segment.y - size * 0.3, 0,
                    segment.x, segment.y, size
                );
                gradient.addColorStop(0, `rgba(${Math.min(255, r + 40)}, ${Math.min(255, g + 30)}, ${Math.min(255, b + 40)}, ${a})`);
                gradient.addColorStop(0.5, this.color);
                gradient.addColorStop(1, `rgba(${Math.max(0, r - 40)}, ${Math.max(0, g - 30)}, ${Math.max(0, b - 40)}, ${a})`);
                
                ctx.fillStyle = gradient;
            } else {
                ctx.fillStyle = this.color;
            }
            
            ctx.beginPath();
            ctx.arc(segment.x, segment.y, size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }
}

// Main animation controller
class SnakeAnimation {
    constructor() {
        this.canvas = document.getElementById('snakeCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.snakes = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.assetGenerator = new SnakeAssetGenerator();
        this.assetsLoaded = false;
        
        this.init();
    }

    async init() {
        // Set canvas size
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        // Track mouse position
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        // Create multiple snakes with different colors
        const numSnakes = 5;
        const colors = [
            'rgba(200, 150, 255, 1)',  // Light purple/lavender
            'rgba(100, 200, 255, 1)',   // Light blue
            'rgba(255, 150, 200, 1)',   // Pink
            'rgba(150, 255, 150, 1)',   // Light green
            'rgba(255, 200, 100, 1)',   // Orange
            'rgba(200, 255, 200, 1)',   // Mint green
            'rgba(255, 150, 255, 1)',   // Magenta
            'rgba(150, 200, 255, 1)',   // Sky blue
            'rgba(255, 255, 150, 1)',   // Yellow
            'rgba(180, 150, 255, 1)'    // Lavender
        ];

        // Generate assets for each color
        const colorAssets = {};
        colors.forEach(color => {
            colorAssets[color] = this.assetGenerator.generateAssets(color);
        });

        // Create snakes with their assets (optimized segment count)
        for (let i = 0; i < numSnakes; i++) {
            const x = Math.random() * this.canvas.width;
            const y = Math.random() * this.canvas.height;
            const length = 15 + Math.random() * 20; // Reduced for better performance
            const color = colors[i % colors.length];
            const speed = 1.5 + Math.random() * 2.5; // Slightly faster
            const assets = colorAssets[color];
            
            this.snakes.push(new Snake(x, y, length, color, speed, assets));
        }

        this.assetsLoaded = true;

        // Start animation loop
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    animate() {
        // Optimized clear - use faster method
        this.ctx.fillStyle = 'rgba(10, 10, 10, 0.15)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Update and draw all snakes
        const numSnakes = this.snakes.length;
        for (let i = 0; i < numSnakes; i++) {
            const snake = this.snakes[i];
            
            // Make some snakes follow mouse (less frequent check for performance)
            if (i % 2 === 0 && Math.random() < 0.1) {
                const dx = this.mouseX - snake.segments[0].x;
                const dy = this.mouseY - snake.segments[0].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance > 50) {
                    snake.targetAngle = Math.atan2(dy, dx);
                }
            }
            
            snake.update(this.canvas);
            snake.draw(this.ctx);
        }

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new SnakeAnimation();
});

