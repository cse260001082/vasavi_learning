class Solution {
   public:
    void setZeroes(vector<vector<int>>& matrix) {
        // Your code goes here
        int n = matrix[0].size();
        int m = matrix.size();
        vector<pair<int, int>> coordinate;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (matrix[i][j] == 0) {
                    coordinate.push_back({i, j});
                }
            }
        }
        int N = coordinate.size();
        for (int x = 0; x < N; x++) {
            for (int k = 0; k < n; k++) {
                matrix[coordinate[x].first][k] = 0;
            }
            for (int p = 0; p < m; p++) {
                matrix[p][coordinate[x].second] = 0;
            }
        }
    }
};