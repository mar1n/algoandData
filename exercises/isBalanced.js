class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    insert(value) {
        // only accept numbers....watch out since NaN is typeof number!
        if (typeof value === 'number' && !isNaN(value)) {
            // if there is nothing in the tree, start it off with a new node!
            if (this.root === null) {
                this.root = new Node(value);
                return this;
            } else {
                // current variable used for traversal, just like linked lists!
                var current = this.root;
                // keep looping till we get to the correct spot;
                while (true) {
                    if (value < current.value) {
                        // if there is nothing on the left
                        if (current.left === null) {
                            // make a new node and get out
                            current.left = new Node(value);
                            return this;
                        } // otherwise, keep moving on!

                        else {
                            current = current.left;
                        }
                    } else if (value > current.value) {
                        // if there is nothing on the right
                        if (current.right === null) {
                            // make a new node and get out
                            current.right = new Node(value);
                            return this;
                        } else {
                            current = current.right;
                        }
                    } // otherwise it must be a duplicate so let's get out of here

                    else {
                        return "duplicate!";
                    }
                }
            }
        } else
            return "Please insert a number";
    }

    find(value) {
        if (this.root === null)
            return false;
        var current = this.root
          , found = false;
        while (current && !found) {
            console.log('current', current)
            if (value < current.value) {
                current = current.left;
            } else if (value > current.value) {
                current = current.right
            } else {
                found = true;
            }
        }
        if (!found)
            return undefined;
        return current;
    }

    isBalancedHelper(current) {
        if (current.left && current.left.left && !current.left.right) {
            return false
        } else if (current.right && current.right.right && !current.right.left) {
            return false
        } else {
            return true;
        }
    }

    isBalanced() {
        if (this.root === null)
            return false;
        var current = this.root;
        var keep = null;
        var finish = false;

        while (current) {
            if (current.left && current.right) {

                keep = current.left
                current = current.right

            } else if (current.left === null && current.right === null) {
                finish = this.isBalancedHelper(current)
                if (!finish) {
                    break;
                }
                if (keep) {
                    current = keep
                } else {
                    current = null
                }
            } else if (current.left === null && current.right) {
                finish = this.isBalancedHelper(current)
                if (!finish) {
                    break;
                }

                current = current.right
                keep = null;
            }
        }

        return finish;
    }
}

var binarySearchTree = new BinarySearchTree();
// binarySearchTree.insert(5);
// binarySearchTree.isBalanced();
// binarySearchTree.insert(6);
// binarySearchTree.isBalanced();
// binarySearchTree.insert(7);
// binarySearchTree.isBalanced();
//binarySearchTree.insert(12);
//console.log('bst', binarySearchTree)
//binarySearchTree.find(12)
//binarySearchTree.isBalanced();

binarySearchTree.insert(15);
binarySearchTree.insert(20);
binarySearchTree.insert(10);
binarySearchTree.insert(12);
binarySearchTree.isBalanced();
