/*
this is a basic solution the time complexity of this approach is O(N2) need to give a optimal approach.
class Solution {
   public:
    bool isomorphicString(string s, string t) {
        // your code goes here
        for (int i = 0; i < s.size(); i++) {
            for (int j = 0; j < s.size(); j++) {
                if (s[i] == s[j] && t[i] != t[j]) {
                    return false;
                } else if (s[i] != s[j] && t[i] == t[j]) {
                    return false;
                }
            }
        }
        return true;
    }
};
*/