#include <iostream>
#include <vector>
#include <algorithm> // for max()

using namespace std;

class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int currentsum = 0;
        int maxsum = nums[0]; // safer than -1e9 for extreme negative ints
        int n = nums.size();

        for (int i = 0; i < n; i++) {
            currentsum += nums[i];
            if (max(nums[i], currentsum) != currentsum) {
                currentsum = nums[i];
            }
            maxsum = max(currentsum, maxsum);
        }
        return maxsum;
    }
};

int main() {
    // Example 1: Hardcoded test case
    vector<int> nums = {-2, 1, -3, 4, -1, 2, 1, -5, 4};

    Solution sol;
    int result = sol.maxSubArray(nums);

    cout << "Maximum Subarray Sum: " << result << endl;

    return 0;
}