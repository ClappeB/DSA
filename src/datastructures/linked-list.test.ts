import { expect, test, describe, beforeEach } from "bun:test";

import { LinkedList } from "./linked-list";

describe("Linked list (number)", () => {
    let list: LinkedList<number>;

    beforeEach(() => {
        list = new LinkedList();
    });

    test("user 1", () => {
        list.add(1);
        list.add(2);
        list.add(3);
        list.add(40);

        expect(list.size()).toBe(4);

        expect(list.pop()).toBe(40);

        expect(list.peekAt(1)).toBe(2);

        expect(list.shift()).toBe(1);

        expect(list.size()).toBe(2);
        list.remove(8)
        expect(list.size()).toBe(2);
        list.remove(3);
        expect(list.peekFirst()).toBe(2);
        expect(list.peekLast()).toBe(2);
        list.pop()
        expect(list.size()).toBe(0);
        expect(list.isEmpty()).toBeTrue();

        list.add(10);
        expect(() => list.insertAt(3, 50)).toThrow();
        list.addFirst(5);
        expect(list.peekAt(0)).toBe(5);
        expect(list.pop()).toBe(10);
        expect(list.pop()).toBe(5);
        expect(list.pop()).toBeNull();
        expect(list.shift()).toBeNull();
    });
})
