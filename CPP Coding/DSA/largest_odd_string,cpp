class Solution {
public:
    string largeOddNum(string& s) {
        int n = s.size();
        int start = 0;
        int end = -1;

        // 1. Find the rightmost odd digit
        for (int i = n - 1; i >= 0; i--) {
            if ((s[i] - '0') % 2 == 1) {
                end = i;
                break;
            }
        }

        // If no odd digit was found, return empty string
        if (end == -1) return "";

        // 2. Skip leading zeros
        for (int i = 0; i <= end; i++) {
            if (s[i] != '0') {
                start = i;
                break;
            }
        }

        // 3. Return substring from start to end (inclusive)
        return s.substr(start, end - start + 1);
    }
};