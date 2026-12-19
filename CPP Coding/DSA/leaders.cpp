/*class Solution {
   public:
    vector<int> leaders(vector<int>& nums) {
        int n = nums.size();
        vector<int> newarr;
        for (int i = 0; i < n; i++) {
            bool isleader = true;
            for (int j = 0; j < n; j++) {
                if (nums[i] = < nums[j]) {
                    isleader = false;
                }
            }
            if (isleader) {
                newarr.push_back(nums[i]);
            }
        }
        return newarr;
    }
};

the time complexity is O(n2) we need a more better optimal approach.

*/
//optimal approach
#include <algorithm> // for reverse()
#include <vector>

using namespace std;

class Solution {
public:
    vector<int> leaders(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        vector<int> ans;
        if (n == 0) return ans;
        int maxRight = nums[n - 1];
        ans.push_back(maxRight);

        for (int i = n - 2; i >= 0; i--) {
            if (nums[i] > maxRight) {   
                maxRight = nums[i];
                ans.push_back(nums[i]);
            }
        }

        reverse(ans.begin(), ans.end());
        return ans;
    }
};