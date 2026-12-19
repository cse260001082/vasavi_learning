#include <iostream>
#include <vector>

using namespace std;

class Solution {
public:
    void maxSubArrayWithElements(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        if (n == 0) {
            cout << "Array is empty." << endl;
            return;
        }

        int currentSum = 0;
        int maxSum = nums[0]; // safely handles all-negative arrays

        int tempStart = 0; // start of the current streak
        int ansStart = 0;  // start of the best streak
        int ansEnd = 0;    // end of the best streak

        for (int i = 0; i < n; i++) {
            // 1. Decide: start fresh at i, or extend the current streak
            if (nums[i] > currentSum + nums[i]) {
                currentSum = nums[i];
                tempStart = i;
            } else {
                currentSum += nums[i];
            }

            // 2. Did we beat the best sum so far?
            if (currentSum > maxSum) {
                maxSum = currentSum;
                ansStart = tempStart;
                ansEnd = i;
            }
        }

        // Print the results
        cout << "Maximum Subarray Sum: " << maxSum << endl;
        cout << "Subarray: [ ";
        for (int i = ansStart; i <= ansEnd; i++) {
            cout << nums[i] << " ";
        }
        cout << "]" << endl;
    }
};

int main() {
    vector<int> nums = {-2, 1, -3, 4, -1, 2, 1, -5, 4};

    Solution sol;
    sol.maxSubArrayWithElements(nums);

    return 0;
}