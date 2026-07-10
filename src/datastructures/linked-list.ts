export interface List<T> {
    add(value: T): void;
    insertAt(index: number, value: T): void;
    remove(value: T): void;
    removeAt(index: number): void;
    pop(): T | null;
    shift(): T | null;
    iterator(): void;
    clear(): void;
    size(): number;
    isEmpty(): boolean;
    addFirst(value: T): void;
    peekAt(index: number): T | null;
    peekFirst(): T | null;
    peekLast(): T | null;
    indexOf(value: T): number;
    contains(value: T): boolean;
}

class Node<T> {
    public value: T;
    public next: Node<T> | null;

    public constructor(value: T, next: Node<T> | null = null) {
        this.value = value;
        this.next = next;
    }

    public hasNext(): boolean {
        return this.next != null;
    }
}

export class LinkedList<T> implements List<T> {
    private length: number = 0;
    private head: Node<T> | null = null;
    private tail: Node<T> | null = null;

    public constructor(source?: Iterable<T>) {
        if (source)
            for (const value of source)
                this.add(value);
    }

    public add(value: T): void {
        if (this.tail === null) {
            this.head = new Node(value);
            this.tail = this.head;
        } else {
            const oldTail = this.tail;
            oldTail.next = new Node(value);
            this.tail = oldTail.next;
        }

        this.length++;
    }

    public insertAt(index: number, value: T): void {
        if (index > this.length)
            throw new Error(`Can't insert at position ${index}: list only contains ${this.length} elements.`);

        const node = new Node(value);

        if (index === 0) return this.addFirst(value);
        if (index === this.length) return this.add(value);

        let pointer = this.head;
        let previousNode = null;
        for (let i = 0; i < index - 1; i++) {
            if (!pointer)
                throw new Error(`Can't insert at position ${index}: list only contains ${i} elements.`);

            previousNode = pointer;
            pointer = pointer.next;
        }

        if (!pointer) return;

        let nextNode = pointer?.next ?? null;
        node.next = nextNode;
        pointer.next = node;
        this.length++;

        if (pointer === this.tail) this.tail = node;
    }

    public remove(value: T): void {
        let node = this.head;
        let previousNode = null;
        while (node) {
            if (node.value === value) {
                if (node === this.head) this.head = node.next
                if (node === this.tail) this.tail = previousNode;

                if (previousNode) previousNode.next = node.next;
                node.next = null;

                this.length--;
                return;
            }

            previousNode = node;
            node = node.next;
        }
    }

    public removeAt(index: number): T | null {
        if (index > this.length) return null;

        let node = this.head;
        let previousNode = null;
        for (let i = 0; i < index; i++) {
            if (!node?.next) return null;
            previousNode = node;
            node = node.next;
        }

        if (!node) return null;

        if (node === this.head) this.head = node.next;
        if (node === this.tail) this.tail = previousNode;

        if (previousNode) previousNode.next = node.next;

        this.length--;

        return node.value;
    }

    public pop(): T | null {
        return this.removeAt(this.length - 1);
    }

    public shift(): T | null {
        return this.removeAt(0);
    }

    public *iterator(): IterableIterator<T> {
        let node = this.head;
        while (node) {
            yield node.value;
            node = node.next;
        }
    }

    public clear(): void {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    public size(): number {
        return this.length;
    }

    public isEmpty(): boolean {
        return this.length === 0;
    }

    public addFirst(value: T): void {
        if (this.head === null) {
            this.head = new Node(value);
            this.tail = this.head;
        } else {
            this.head = new Node(value, this.head);
        }

        this.length++;
    }

    public peekAt(index: number): T | null {
        if (index > this.length) return null;

        let node = this.head
        for (let i = 0; i < index; i++) {
            if (!node) return null;
            node = node.next;
        }

        return node?.value ?? null;
    }

    public peekFirst(): T | null {
        return this.peekAt(0);
    }

    public peekLast(): T | null {
        return this.peekAt(this.length - 1);
    }

    public indexOf(value: T): number {
        let i = 0;
        let node = this.head;
        while (node) {
            if (node.value === value) return i;
            i++;
        }
        return -1;
    }

    public contains(value: T): boolean {
        return this.indexOf(value) !== -1;
    }
}