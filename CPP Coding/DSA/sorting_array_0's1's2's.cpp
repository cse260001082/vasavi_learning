class Solution {
public:
    void sortZeroOneTwo(vector<int>& nums) {
        int count0 = 0;
        int count1 = 0;
        int count2 = 0;
        int n = nums.size();

        // 1. Count all 0s, 1s, and 2s first
        for (int i = 0; i < n; i++) {
            if (nums[i] == 0) {
                count0++;
            } else if (nums[i] == 1) {
                count1++;
            } else {
                count2++;
            }
        } // <-- Closed the counting loop here!

        // 2. Overwrite nums with 0s, then 1s, then 2s
        for (int i = 0; i < count0; i++) {
            nums[i] = 0;
        }
        for (int j = count0; j < count0 + count1; j++) { // <-- Fixed i -> j
            nums[j] = 1;                                 // <-- Fixed i -> j
        }
        for (int k = count0 + count1; k < n; k++) {
            nums[k] = 2;
        }
    }
};

most optimal solution(2nd Solution) 


class Solution {
public:
    void sortColors(vector<int>& nums) {
        int low = 0;
        int mid = 0;
        int high = static_cast<int>(nums.size()) - 1;

        while (mid <= high) {
            if (nums[mid] == 0) {
                swap(nums[low], nums[mid]);
                low++;
                mid++;
            } else if (nums[mid] == 1) {
                mid++;
            } else { // nums[mid] == 2
                swap(nums[mid], nums[high]);
                high--;
            }
        }
    }
};

3rd approach but the time complexity is O(n2)

class Solution {
   public:
    void sortZeroOneTwo(vector<int>& nums) {
        int n = nums.size();
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (nums[i] > nums[j]) {
                    swap(nums[i], nums[j]);
                }
            }
        }
    }
};