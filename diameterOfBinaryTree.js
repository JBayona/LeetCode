/*
Given a binary tree, you need to compute the length of the diameter of the tree. The diameter of a binary tree is the length of the longest path between any two nodes in a tree. This path may or may not pass through the root.

Example:
Given a binary tree 
          1
         / \
        2   3
       / \     
      4   5    
Return 3, which is the length of the path [4,2,1,3] or [5,2,1,3].

Note: The length of path between two nodes is represented by the number of edges between them.

https://leetcode.com/problems/diameter-of-binary-tree/
*/

// Time O(N)
// Space O(1)
var diameterOfBinaryTree = function(root) {
    let result = {n : 0};
    getHeight(root, result);
    return result.n;
};

function getHeight(node, result) {
    if (!node) {
        return 0;
    }
    let left = getHeight(node.left, result);
    let right = getHeight(node.right, result);
    // Path through current node = left edges + right edges
    result.n = Math.max(left + right, result.n)

    // Return height of this subtree to its parent
    return Math.max(left, right) + 1;
}
