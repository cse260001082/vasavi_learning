/*
#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    bool rotateString(string& s, string& goal) {
    // Strings must be same length to be rotations of each other
        if (s.length() != goal.length()) {
            return false;  
        }
        // Try all possible rotations of s
        for (int i = 0; i < s.length(); i++) {
            string rotated = s.substr(i) + s.substr(0, i);  
            if (rotated == goal) {
                return true;  
            }
        }
        return false;  
    }
};

int main() {
    Solution sol;
    string s = "abcde";
    string goal = "cdeab";
    cout << (sol.rotateString(s, goal) ? "true" : "false") << endl;  
    s = "abcde";
    goal = "abced";
    cout << (sol.rotateString(s, goal) ? "true" : "false") << endl;  
    return 0;
}
*/



#include <iostream>
#include <string>

using namespace std;

int main() {
    string doubled = "abcdeabcde";
    string goal = "cdeab";

    if (doubled.find(goal) != string::npos) {
        cout << "Found at index: " << doubled.find(goal) << endl; // prints 2
    } else {
        cout << "Not found" << endl;
    }

    return 0;
}