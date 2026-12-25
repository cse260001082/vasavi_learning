#include <iostream>
#include <vector>

using namespace std;

class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int candidate = 0;
        int count = 0;

        for (int num : nums) {
            if (count == 0) {
                candidate = num;
            }
            if (num == candidate) {
                count++;
            } else {
                count--;
            }
        }

        // Since a majority element is guaranteed to exist,
        // candidate holds the answer.
        return candidate;
    }
};

int main() {
    vector<int> nums = {7, 0, 0, 1, 7, 7, 2, 7, 7};

    Solution sol;
    int result = sol.majorityElement(nums);

    cout << "Majority Element: " << result << endl;

    return 0;
}