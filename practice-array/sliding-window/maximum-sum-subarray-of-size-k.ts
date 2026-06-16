/*
Problem

Given an integer array nums and integer k,
return the maximum sum of any contiguous subarray of size k.

Example
Input:
nums = [2,1,5,1,3,2]
k = 3

Output:
9

Explanation:

[5,1,3] = 9
*/

function maxSum(nums: number[], k: number): number {
    let maxSum = 0;
    for(let i=0; i<k; i++) {
        maxSum = maxSum + nums[i];
    }

    let sum = maxSum;
    for(let j=k; j<nums.length; j++) {
        sum = sum + nums[j];
        sum = sum - nums[j-k];
        maxSum = Math.max(maxSum, sum)
    }

    return maxSum;
}

console.log(maxSum([2,1,5,1,3,2], 3));