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
    if (this.root === null) {
      this.root = new Node(value);
      return this;
    } else {
      var current = this.root;
      while (true) {
        if (value < current.value) {
          if (current.left === null) {
            current.left = new Node(value);
            return this;
          } else {
            current = current.left;
          }
        } else if (value > current.value) {
          if (current.right === null) {
            current.right = new Node(value);
            return this;
          } else {
            current = current.right;
          }
        }
      }
    }
  }
  
  find(value) {
    console.log('find', value)
     if(this.root === null) return false;
        var current = this.root;
        var before = null;
        var result = null;
        var found = false;
        while(current && !found) {
            if(value < current.value) {
                before = current
                current = current.left;
            } else if(value > current.value) {
                before = current
                current = current.right;
                //current.right = null;
            } else {
                found = true
                console.log('found current', current)
            }
        }
        if(!found) return undefined;
        if(found) {
           before.right = null
        }   
        console.log('before', before)
        
        //current = null;
        console.log('current', current)
        return true;
  }

  // remove(val) {
  //     var current = this.root;
  //   if(this.root.value ===  val) {
  //     this.root = null
  //     return current;
  //   }
  // }
}

var binarySearchTree = new BinarySearchTree();
binarySearchTree
    .insert(15)
    .insert(20)
    .insert(10)
    .insert(12)
    .insert(1)
    .insert(5)
    .insert(50)
    .find(5)
    console.log(binarySearchTree.root.left.left)