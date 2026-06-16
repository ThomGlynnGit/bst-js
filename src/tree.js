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

  find(value) {
    let node = this.root;
    while (node !== null) {
      if (node.data === value) {
        return node;
      } else if (node.data > value) {
        node = node.leftChild;
      } else if (node.data < value) {
        node = node.rightChild;
      }
    }
    return undefined;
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

  preOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("Callback function is required");
    }

    if (!this.root) return;

    const stack = [this.root];

    while (stack.length > 0) {
      const node = stack.pop();

      callback(node);

      // Push right first so left is processed first
      if (node.rightChild) stack.push(node.rightChild);

      if (node.leftChild) stack.push(node.leftChild);
    }
  }

  inOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("Callback function is required");
    }

    const stack = [];
    let current = this.root;

    while (current || stack.length > 0) {
      // Go as far left as possible
      while (current) {
        stack.push(current);
        current = current.leftChild;
      }

      // Visit node
      current = stack.pop();
      callback(current);

      // Move to right subtree
      current = current.rightChild;
    }
  }

  postOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("Callback function is required");
    }

    const stack = [];
    let current = this.root;
    let lastVisited = null;

    while (current || stack.length > 0) {
      if (current) {
        stack.push(current);
        current = current.leftChild;
      } else {
        const peekNode = stack[stack.length - 1];

        if (peekNode.rightChild && lastVisited !== peekNode.rightChild) {
          current = peekNode.rightChild;
        } else {
          callback(peekNode.data);
          lastVisited = stack.pop();
        }
      }
    }
  }

  height(value) {
    const node = this.find(value);

    if (!node) return undefined;

    const queue = [node];
    let height = -1;

    while (queue.length > 0) {
      const levelSize = queue.length;
      height++;

      for (let i = 0; i < levelSize; i++) {
        const current = queue.shift();

        if (current.leftChild) {
          queue.push(current.leftChild);
        }

        if (current.rightChild) {
          queue.push(current.rightChild);
        }
      }
    }

    return height;
  }

  depth(value) {
    let node = this.root;
    let level = 0;
    while (node !== null) {
      if (node.data === value) {
        return level;
      } else if (node.data > value) {
        node = node.leftChild;
        level++;
      } else if (node.data < value) {
        node = node.rightChild;
        level++;
      }
    }
    return undefined;
  }

  #isNodeBalanced(node) {
    let leftHeight = 0;
    let rightHeight = 0;

    if (node.leftChild) leftHeight = this.height(node.leftChild.data);
    if (node.rightChild) rightHeight = this.height(node.rightChild.data);
    let difference = 0;

    if (leftHeight > rightHeight) {
      difference = leftHeight - rightHeight;
    } else if (rightHeight > leftHeight) {
      difference = rightHeight - leftHeight;
    }

    if (difference > 1) {
      return false;
    } else {
      return true;
    }
  }

  isBalanced() {
    let balanced = true;

    this.preOrderForEach((node) => {
      if (!this.#isNodeBalanced(node)) {
        balanced = false;
      }
    });

    return balanced;
  }

  rebalance() {
    const values = [];

    this.inOrderForEach((node) => {
      values.push(node.data);
    });

    this.root = this.#buildTree(values);
  }
}
