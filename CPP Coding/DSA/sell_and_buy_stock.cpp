#include <iostream>
#include <vector>
#include <algorithm> // for max()

using namespace std;

class Solution {
public:
    int stockBuySell(vector<int> arr, int n) {
        int maxi = 0;
        for (int i = 0; i < arr.size(); i++) {
            for (int j = i + 1; j < arr.size(); j++) {
                maxi = max(maxi, arr[j] - arr[i]);
            }
        }
        return maxi;
    }
};

int main() {
    vector<int> prices = {7, 1, 5, 3, 6, 4};
    int n = static_cast<int>(prices.size());

    Solution sol;
    int maxProfit = sol.stockBuySell(prices, n);

    cout << "Maximum Profit: " << maxProfit << endl;

    return 0;
}



//most optimal solution 
#include <iostream>
#include <vector>
#include <algorithm> // for min(), max()

using namespace std;

class Solution {
public:
    int stockBuySell(vector<int>& arr, int n) {
        if (n == 0) return 0;

        int minPrice = arr[0];
        int maxProfit = 0;

        for (int i = 1; i < n; i++) {
            int profit = arr[i] - minPrice;
            maxProfit = max(maxProfit, profit);
            minPrice = min(minPrice, arr[i]);
        }

        return maxProfit;
    }
};

int main() {
    vector<int> prices = {7, 1, 5, 3, 6, 4};
    int n = static_cast<int>(prices.size());

    Solution sol;
    cout << "Maximum Profit: " << sol.stockBuySell(prices, n) << endl;

    return 0;
}