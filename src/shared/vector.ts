export class Vec2 {
    x: number;
    y: number;

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }

    add(vec2: Vec2) {
        return new Vec2(this.x + vec2.x, this.y + vec2.y);
    }

    subtract(vec2: Vec2) {
        return new Vec2(this.x - vec2.x, this.y - vec2.y);
    }

    multiply(value: number | Vec2): Vec2 {
        if (typeof value === "number") {
            return new Vec2(this.x * value, this.y * value);
        }

        return new Vec2(this.x * value.x, this.y * value.y);
    }

    rotate90(): Vec2 {
        return new Vec2(-this.y, this.x);
    }
}
