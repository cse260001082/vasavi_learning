#include <iostream>
#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    string longestCommonPrefix(vector<string>& str) {
        if (str.empty()) return "";

        int n = static_cast<int>(str.size());

        // Use the first string as reference and scan character by character
        for (int i = 0; i < static_cast<int>(str[0].size()); i++) {
            char ch = str[0][i];

            for (int j = 1; j < n; j++) {
                // Stop if another string ends or has a different character
                if (i >= static_cast<int>(str[j].size()) || str[j][i] != ch) {
                    return str[0].substr(0, i);
                }
            }
        }

        // The entire first string matched across all strings
        return str[0];
    }
};

int main() {
    vector<string> words = {"elephant", "ant", "phant", "arrogant"};

    Solution sol;
    cout << "Longest Common Prefix: \"" << sol.longestCommonPrefix(words) << "\"" << endl;

    return 0;
}