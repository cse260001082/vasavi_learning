#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    bool anagramStrings(string &s, string &t) {
        // Edge Cases
        if (s.length() != t.length()) return false;

        // To store the count of each character
        vector<int> count(26, 0);

        // Count occurence of each character in first string 
        for (char c : s) count[c - 'a']++;

        // Decrement the count for each character in the second string
        for (char c : t) count[c - 'a']--;

        // Check for count of every character
        for (int i : count) {
            // If the count is not zero
            if (i != 0) return false; // Return false
        }

        // Otherwise strings are anagram
        return true;
    }
};

int main() {
    string str1 = "integer";
    string str2 = "tegerni";
    
    // Creating an instance of Solution class
    Solution sol;
    
    /* Function call to find out 
    whether two strings are anagram */
    bool result = sol.anagramStrings(str1, str2);
    
    // Output 
    if(result) cout << "The given strings are anagrams.";
    else cout << "The given strings are not anagrams.";
    
    return 0;
}


/*
THis is the brute force sol the logic is that if we sort elements in the 2 strings the sorted array should be same
#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    bool anagramStrings(string& s, string t) {
        // If lengths are not equal, they cannot be anagrams
        if (s.length() != t.length()) return false;

        // Sort both strings
        sort(s.begin(), s.end());
        sort(t.begin(), t.end());

        // Compare sorted strings
        return s == t;
    }
};

int main() {
    Solution solution;
    string str1 = "INTEGER";
    string str2 = "TEGERNI";
    bool result = solution.anagramStrings(str1, str2);
    cout << (result ? "True" : "False") << endl;
    return 0;
}

*/