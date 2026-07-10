import { expect, test, describe, beforeEach } from "bun:test";

import { DynamicArray } from "./dynamic-array";

class PuppetDynamicArray<T> extends DynamicArray<T> {
    public getCapacity(): number {
        return this.capacity;
    }

    public getArray(): (T | undefined)[] {
        return this.array;
    }
}

describe("Dynamic Array", () => {

    describe("Constructor", () => {
        test("creates", () => {
            new DynamicArray();
        });

        test.each([0, 10])('creates with reserve', (reserve) => {
            const arr = new PuppetDynamicArray(reserve)
            expect(arr.getCapacity()).toBe(reserve);
            expect(arr.getArray().length).toBe(reserve);
        });

        test.each([-1, Number.NEGATIVE_INFINITY])("throws on wrong reserve (%p)", (reserve) => {
            expect(() => new DynamicArray(reserve)).toThrowError(`Capacity cannot be less than 0 (given ${reserve}).`);
        });

        test.each([NaN, {}])("throws on wrong reserve (%p)", (reserve) => {
            // @ts-expect-error We are testing the runtime edge cases here
            expect(() => new DynamicArray(reserve)).toThrowError(`Reserve must be a valid number (given ${reserve}).`);
        });
    })

    describe('Initializes', () => {
        test.each([undefined, 0, 8])("inits with size 0", (reserve) => {
            const arr = new DynamicArray(reserve!);
            expect(arr.size()).toBe(0);
        })

        test.each([undefined, 0, 6])("inits empty", (reserve) => {
            expect(new DynamicArray(reserve!).isEmpty()).toBeTrue();
        })
    });

    describe('get', () => {
        test('works', () => {
            const arr = new DynamicArray<number>();
            arr.add(42);

            expect(arr.get(0)).toBe(42);
        });

        test('out of bound returns undefined', () => {
            const arr = new DynamicArray<string>();
            arr.add("hello");

            expect(arr.get(-1)).toBeUndefined();
            expect(arr.get(1)).toBeUndefined();
            expect(arr.get(5)).toBeUndefined();
            expect(arr.get(Number.NEGATIVE_INFINITY)).toBeUndefined();
            expect(arr.get(Number.POSITIVE_INFINITY)).toBeUndefined();
        })
    });

    describe('set', () => {
        let arr: PuppetDynamicArray<number>;

        beforeEach(() => {
            arr = new PuppetDynamicArray();
            arr.add(5);
            arr.add(10);
            arr.add(15);
        })

        test('works', () => {
            arr.set(0, 2);
            expect(arr.getArray()).toEqual([2, 10, 15]);

            arr.set(2, 30);
            expect(arr.getArray()).toEqual([2, 10, 30]);
        });

        test.each([-50, -1, 3, 90, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])('throws on out of bound', (index) => {
            expect(() => arr.set(index, 80)).toThrowError(`Given index (${index}) is out of bounds.`);
        });

        test('checks bounds based on length', () => {
            arr = new PuppetDynamicArray(20);
            expect(() => arr.set(0, 12)).toThrowError(`Given index (0) is out of bounds.`);
        });
    });

    describe('add', () => { });
    describe('clear', () => { });
    describe('removeAt', () => { });
    describe('remove', () => { });
    describe('indexOf', () => { });
    describe('contains', () => { });
    describe('iterator', () => { });

})