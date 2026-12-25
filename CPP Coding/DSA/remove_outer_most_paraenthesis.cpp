class Solution {
   public:
    string removeOuterParentheses(string s) {
        // Your code goes here
        int n = s.size();

        int depth = 0;
        string ans;
        for (int i = 0; i < n; i++) {
            if (s[i] == '(') {
                if (depth > 0) {
                    ans.push_back(s[i]);
                }depth++;
            } else {
                depth--;
                if (depth > 0) {
                    ans.push_back(s[i]);
                }
            }
        }
        return ans;
    }
};
//here the depth variable is so important and for '(' and ')' the depth variable is updated diferently for more better understanding do the dry run.