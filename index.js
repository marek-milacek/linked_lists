// Node class
class Node {
	constructor(value = null) {
		this.value = value;
		this.nextNode = null;
	}
}

// LinkedList class
class LinkedList {
	constructor() {
		this._head = null;
	}

	// Add node at the end of the list
	append(value) {
		const newNode = new Node(value);

		if (this._head === null) {
			this._head = newNode;
			return;
		}

		let current = this._head;
		while (current.nextNode !== null) {
			current = current.nextNode;
		}
		current.nextNode = newNode;
	}

	// Add node at the beginning of the list
	prepend(value) {
		const newNode = new Node(value);
		newNode.nextNode = this._head;
		this._head = newNode;
	}

	// Return total number of nodes
	size() {
		let count = 0;
		let current = this._head;

		while (current !== null) {
			count++;
			current = current.nextNode;
		}

		return count;
	}

	// Return the value of the first node
	head() {
		return this._head === null ? undefined : this._head.value;
	}

	// Return the value of the last node
	tail() {
		if (this._head === null) {
			return undefined;
		}

		let current = this._head;
		while (current.nextNode !== null) {
			current = current.nextNode;
		}

		return current.value;
	}

	// Return value at given index
	at(index) {
		if (index < 0) {
			return undefined;
		}

		let current = this._head;
		let count = 0;

		while (current !== null) {
			if (count === index) {
				return current.value;
			}
			count++;
			current = current.nextNode;
		}

		return undefined;
	}

	// Remove and return the first node value
	pop() {
		if (this._head === null) {
			return undefined;
		}

		const value = this._head.value;
		this._head = this._head.nextNode;
		return value;
	}

	// Check if value exists in the list
	contains(value) {
		let current = this._head;

		while (current !== null) {
			if (current.value === value) {
				return true;
			}
			current = current.nextNode;
		}

		return false;
	}

	// Find index of node with given value
	findIndex(value) {
		let current = this._head;
		let index = 0;

		while (current !== null) {
			if (current.value === value) {
				return index;
			}
			index++;
			current = current.nextNode;
		}

		return -1;
	}

	// Return string representation of the list
	toString() {
		let result = '';
		let current = this._head;

		while (current !== null) {
			result += `( ${current.value} ) -> `;
			current = current.nextNode;
		}

		result += 'null';
		return result;
	}

	// Insert values at given index (extra credit)
	insertAt(index, ...values) {
		if (index < 0 || index > this.size()) {
			throw new RangeError('Index out of bounds');
		}

		if (index === 0) {
			// Prepend all values in reverse order to maintain their order
			for (let i = values.length - 1; i >= 0; i--) {
				this.prepend(values[i]);
			}
			return;
		}

		let current = this._head;
		let count = 0;

		while (count < index - 1) {
			current = current.nextNode;
			count++;
		}

		for (let i = 0; i < values.length; i++) {
			const newNode = new Node(values[i]);
			newNode.nextNode = current.nextNode;
			current.nextNode = newNode;
			current = newNode;
		}
	}

	// Remove node at given index (extra credit)
	removeAt(index) {
		if (index < 0 || index >= this.size()) {
			throw new RangeError('Index out of bounds');
		}

		if (index === 0) {
			this._head = this._head.nextNode;
			return;
		}

		let current = this._head;
		let count = 0;

		while (count < index - 1) {
			current = current.nextNode;
			count++;
		}

		current.nextNode = current.nextNode.nextNode;
	}
}

// Export for use in other files
module.exports = { Node, LinkedList };
