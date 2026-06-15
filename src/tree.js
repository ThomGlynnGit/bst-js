import { Node } from "./node.js";

export class Tree {
  constructor(arr) {
    //build tree using sorted array with duplicates removed
    this.root = this.#buildTree([...new Set(arr)].sort((a, b) => a - b));
  }

  #buildTree(arr, start = 0, end = arr.length - 1) {
    if (start > end) return null;

    let mid = start + Math.floor((end - start) / 2);
    let root = new Node(arr[mid]);

    // Divide from middle element
    root.leftChild = this.#buildTree(arr, start, mid - 1);
    root.rightChild = this.#buildTree(arr, mid + 1, end);

    return root;
  }

  includes(value) {
    let node = this.root;
    while (node !== null) {
      if (node.data === value) {
        return true;
      } else if (node.data > value) {
        node = node.leftChild;
      } else if (node.data < value) {
        node = node.rightChild;
      }
    }
    return false;
  }

  insert(value) {
    const temp = new Node(value);

    // If tree is empty
    if (this.root === null) return temp;

    // Find the node who is going to have
    // the new node as its child
    let node = this.root;
    while (node !== null) {
      if (node.data > value && node.leftChild !== null) {
        node = node.leftChild;
      } else if (node.data < value && node.rightChild !== null) {
        node = node.rightChild;
      } else break;
    }

    // If key is smaller, make it left
    // child, else right child
    if (node.data > value) node.leftChild = temp;
    else node.rightChild = temp;
  }

  #deleteItem(value, node = this.root) {
    if (node === null) return null;

    if (value < node.data) {
      node.leftChild = this.#deleteItem(value, node.leftChild);
    } else if (value > node.data) {
      node.rightChild = this.#deleteItem(value, node.rightChild);
    } else {
      // Node with 0 or 1 child
      if (node.leftChild === null) return node.rightChild;
      if (node.rightChild === null) return node.leftChild;

      // Node with 2 children
      const succ = this.#getSuccessor(node);
      node.data = succ.data;
      node.rightChild = this.#deleteItem(succ.data, node.rightChild);
    }

    return node;
  }

  //find smallest in right subtree
  #getSuccessor(node) {
    node = node.rightChild;
    while (node !== null && node.leftChild !== null) node = node.leftChild;
    return node;
  }

  delete(value) {
    this.root = this.#deleteItem(value);
  }

  levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("Callback function is required");
    }

    if (!this.root) return;

    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift();

      callback(node.data);

      if (node.leftChild) queue.push(node.leftChild);
      if (node.rightChild) queue.push(node.rightChild);
    }
  }
}
