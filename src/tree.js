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
}
