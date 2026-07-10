export class DynamicArray<T> {
    protected array: (T | undefined)[];

    /** The real size of the array. */
    protected capacity: number = 0;

    /** The length the user sees. */
    protected length: number = 0;

    constructor();
    constructor(reserve: number);
    constructor(reserve?: number) {
        if (reserve != null && reserve < 0)
            throw new Error(`Capacity cannot be less than 0 (given ${reserve}).`);

        if (reserve !== undefined && isNaN(reserve))
            throw new Error(`Reserve must be a valid number (given ${reserve}).`);

        this.capacity = reserve ?? 0;
        this.array = Array(this.capacity);
    }

    public size(): number {
        return this.length;
    }

    public isEmpty(): boolean {
        return this.size() === 0;
    }

    public get(index: number): T | undefined {
        if (index < 0) return undefined;
        return this.array.at(index);
    }

    public set(index: number, value: T): void {
        if (index < 0 || index >= this.length)
            throw new Error(`Given index (${index}) is out of bounds.`);
        this.array[index] = value;
    }

    public add(value: T): void {
        // If new value overflows the actual capacity: we need to resize
        if (this.length + 1 > this.capacity) {
            // Increase capacity (double the size)
            this.capacity = this.capacity === 0 ? 1 : this.capacity * 2;

            // Move the elements while assigning "undefined" to new slots
            this.array = Array.from({ length: this.capacity }, (_, index: number) => this.array.at(index));
        }

        this.array[this.length++] = value;
    }

    public clear(): void {
        for (let i = 0; i < this.capacity; i++) this.array[i] = undefined;
        this.length = 0;
    }

    public removeAt(index: number): T | undefined {
        if (index < 0 || index >= this.length) return undefined;

        const value = this.array.at(index);

        // Shift all elements after the one removed to the left
        for (let i = index; i < this.length - 1; i++) {
            this.array[i] = this.array[i + 1]
        }

        return value;
    };

    public remove(value: T): boolean {
        for (let i = 0; i < this.length; i++) {
            if (this.array[i] === value) {
                this.removeAt(i);
                return true;
            }
        }
        return false;
    }

    public indexOf(value: T): number {
        for (let i = 0; i < this.length; i++)
            if (this.array[i] === value) return i;
        return -1;
    }

    public contains(value: T): boolean {
        return this.indexOf(value) != -1;
    }

    public iterator(): { next(): { value: T | undefined, done: boolean } } {
        let cursor: number = -1;
        return {
            next: () => {
                if (cursor < this.length) cursor++;

                return {
                    value: this.get(cursor),
                    done: cursor >= (this.length - 1)
                }
            }
        }
    }


    public toString(): string {
        const newArray = Array(this.length);
        for (let i = 0; i < this.length; i++)
            newArray[i] = this.array[i];
        return newArray.toString();
    }
}