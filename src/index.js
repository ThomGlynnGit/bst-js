import { Tree } from "./tree.js";

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.rightChild, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.leftChild, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

const binarySearchTree = new Tree([4, 6, 1, 134, 65, 8, 2, 12, 14]);

binarySearchTree.insert(42);
binarySearchTree.delete(6);
binarySearchTree.insert(156);
prettyPrint(binarySearchTree.root);
console.log(binarySearchTree.isBalanced());
binarySearchTree.rebalance();
prettyPrint(binarySearchTree.root);
console.log(binarySearchTree.isBalanced());

//console.log(binarySearchTree.includes(42));
