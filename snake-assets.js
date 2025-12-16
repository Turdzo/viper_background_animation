// Snake Asset Generator - Segmented snake style (like damnbruh.com)
class SnakeAssetGenerator {
    constructor() {
        this.cache = {}; // Cache generated sprites
    }

    // Generate snake head with eyes (same width as body)
    generateHead(color = 'rgba(200, 150, 255, 1)', size = 16) {
        const cacheKey = `head-${color}-${size}`;
        if (this.cache[cacheKey]) {
            return this.cache[cacheKey];
        }

        const canvas = document.createElement('canvas');
        const pixelRatio = 2;
        canvas.width = size * 2 * pixelRatio;
        canvas.height = size * 2 * pixelRatio;
        const ctx = canvas.getContext('2d');
        ctx.scale(pixelRatio, pixelRatio);

        const centerX = size;
        const centerY = size;
        const radius = size * 0.9;

        // Parse color
        const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        const r = match ? parseInt(match[1]) : 200;
        const g = match ? parseInt(match[2]) : 150;
        const b = match ? parseInt(match[3]) : 255;
        const a = match && match[4] ? parseFloat(match[4]) : 1;

        // Main head body (rounded segment)
        const gradient = ctx.createRadialGradient(
            centerX - radius * 0.3, centerY - radius * 0.3, 0,
            centerX, centerY, radius
        );
        // Light top-left
        gradient.addColorStop(0, `rgba(${Math.min(255, r + 40)}, ${Math.min(255, g + 30)}, ${Math.min(255, b + 40)}, ${a})`);
        // Base color
        gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${a})`);
        // Dark bottom-right
        gradient.addColorStop(1, `rgba(${Math.max(0, r - 40)}, ${Math.max(0, g - 30)}, ${Math.max(0, b - 40)}, ${a})`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();

        // Add border for definition
        ctx.strokeStyle = `rgba(${Math.max(0, r - 60)}, ${Math.max(0, g - 45)}, ${Math.max(0, b - 60)}, ${a})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Draw two eyes (stacked vertically)
        const eyeSize = radius * 0.25;
        const eyeY1 = centerY - radius * 0.15;
        const eyeY2 = centerY + radius * 0.15;
        const eyeX = centerX + radius * 0.2;

        // Eye 1 (top)
        ctx.fillStyle = 'rgba(255, 255, 255, 1)';
        ctx.beginPath();
        ctx.arc(eyeX, eyeY1, eyeSize, 0, Math.PI * 2);
        ctx.fill();

        // Eye 2 (bottom)
        ctx.beginPath();
        ctx.arc(eyeX, eyeY2, eyeSize, 0, Math.PI * 2);
        ctx.fill();

        // Pupils (black, positioned top-left of each eye)
        const pupilSize = eyeSize * 0.5;
        ctx.fillStyle = 'rgba(0, 0, 0, 1)';
        ctx.beginPath();
        ctx.arc(eyeX - pupilSize * 0.3, eyeY1 - pupilSize * 0.3, pupilSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(eyeX - pupilSize * 0.3, eyeY2 - pupilSize * 0.3, pupilSize, 0, Math.PI * 2);
        ctx.fill();

        this.cache[cacheKey] = canvas;
        return canvas;
    }

    // Generate body segment with 3D shading
    generateBodySegment(color = 'rgba(200, 150, 255, 1)', size = 16) {
        const cacheKey = `body-${color}-${size}`;
        if (this.cache[cacheKey]) {
            return this.cache[cacheKey];
        }

        const canvas = document.createElement('canvas');
        const pixelRatio = 2;
        canvas.width = size * 2 * pixelRatio;
        canvas.height = size * 2 * pixelRatio;
        const ctx = canvas.getContext('2d');
        ctx.scale(pixelRatio, pixelRatio);

        const centerX = size;
        const centerY = size;
        const radius = size * 0.85;

        // Parse color
        const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        const r = match ? parseInt(match[1]) : 200;
        const g = match ? parseInt(match[2]) : 150;
        const b = match ? parseInt(match[3]) : 255;
        const a = match && match[4] ? parseFloat(match[4]) : 1;

        // 3D gradient effect (light top-left, dark bottom-right)
        const gradient = ctx.createRadialGradient(
            centerX - radius * 0.3, centerY - radius * 0.3, 0,
            centerX, centerY, radius
        );
        // Light top-left
        gradient.addColorStop(0, `rgba(${Math.min(255, r + 50)}, ${Math.min(255, g + 40)}, ${Math.min(255, b + 50)}, ${a})`);
        // Base color
        gradient.addColorStop(0.4, `rgba(${r}, ${g}, ${b}, ${a})`);
        // Dark bottom-right
        gradient.addColorStop(1, `rgba(${Math.max(0, r - 50)}, ${Math.max(0, g - 40)}, ${Math.max(0, b - 50)}, ${a})`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();

        // Add subtle border for definition
        ctx.strokeStyle = `rgba(${Math.max(0, r - 60)}, ${Math.max(0, g - 45)}, ${Math.max(0, b - 60)}, ${a})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.stroke();

        this.cache[cacheKey] = canvas;
        return canvas;
    }

    // Generate tail segment (same width as body)
    generateTailSegment(color = 'rgba(200, 150, 255, 1)', size = 16) {
        const cacheKey = `tail-${color}-${size}`;
        if (this.cache[cacheKey]) {
            return this.cache[cacheKey];
        }

        const canvas = document.createElement('canvas');
        const pixelRatio = 2;
        canvas.width = size * 2 * pixelRatio;
        canvas.height = size * 2 * pixelRatio;
        const ctx = canvas.getContext('2d');
        ctx.scale(pixelRatio, pixelRatio);

        const centerX = size;
        const centerY = size;
        const radius = size * 0.8;

        // Parse color
        const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        const r = match ? parseInt(match[1]) : 200;
        const g = match ? parseInt(match[2]) : 150;
        const b = match ? parseInt(match[3]) : 255;
        const a = match && match[4] ? parseFloat(match[4]) : 1;

        // 3D gradient effect
        const gradient = ctx.createRadialGradient(
            centerX - radius * 0.3, centerY - radius * 0.3, 0,
            centerX, centerY, radius
        );
        gradient.addColorStop(0, `rgba(${Math.min(255, r + 40)}, ${Math.min(255, g + 30)}, ${Math.min(255, b + 40)}, ${a})`);
        gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${a})`);
        gradient.addColorStop(1, `rgba(${Math.max(0, r - 40)}, ${Math.max(0, g - 30)}, ${Math.max(0, b - 40)}, ${a})`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();

        // Subtle border
        ctx.strokeStyle = `rgba(${Math.max(0, r - 50)}, ${Math.max(0, g - 40)}, ${Math.max(0, b - 50)}, ${a})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.stroke();

        this.cache[cacheKey] = canvas;
        return canvas;
    }

    // Generate all assets for a snake color (all same width)
    generateAssets(color) {
        const segmentSize = 16; // Uniform width for all segments
        return {
            head: this.generateHead(color, segmentSize),
            body: this.generateBodySegment(color, segmentSize),
            tail: this.generateTailSegment(color, segmentSize)
        };
    }
}

// Export for use in main script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SnakeAssetGenerator;
}
