/*Given an integer array nums sorted in non-decreasing order, remove all duplicates in-place so that each unique element appears only once.

Return the number of unique elements in the array.

If the number of unique elements be k, then,

Change the array nums such that the first k elements of nums contain the unique values in the order that they were present originally.
The remaining elements, as well as the size of the array does not matter in terms of correctness.
The driver code will assess correctness by printing and checking only the first k elements of the modified array.
An array sorted in non-decreasing order is an array where every element to the right of an element is either equal to or greater in value 
than that element.

Example 1:
Input: nums = [0, 0, 3, 3, 5, 6]

Output: 4

Explanation:

Resulting array = [0, 3, 5, 6, _, _]

There are 4 distinct elements in nums and the elements marked as _ can have any value.*/
#include <iostream>
using namespace std;

int removeDuplicates(int nums[], int n) {
    if (n == 0) {
        return 0;
    }

    int i = 0;
    for (int j = 1; j < n; j++) {
        if (nums[j] != nums[i]) {
            i++;
            nums[i] = nums[j];
        }
    }
    return i + 1;
}

int main() {
    int n;
    cin >> n;

    int* nums = new int[n];
    for (int idx = 0; idx < n; idx++) {
        cin >> nums[idx];
    }

    int k = removeDuplicates(nums, n);

    cout << "Unique count (k): " << k << "\n";
    cout << "Modified array (first k elements): ";
    for (int idx = 0; idx < k; idx++) {
        cout << nums[idx] << " ";
    }
    cout << "\n";

    delete[] nums;
    return 0;
}