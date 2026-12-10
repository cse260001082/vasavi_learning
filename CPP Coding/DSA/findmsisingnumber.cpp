#include <iostream>
using namespace std;

// Time Complexity: O(n^2) — checks each candidate 0..n against the array
// Space Complexity: O(1) auxiliary memory
int main() {
    int n;
    cin >> n;

    int* arr = new int[n];
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    // Outer loop: fix each candidate integer from 0 to n (inclusive)
    for (int num = 0; num <= n; num++) {
        bool found = false; // Assume 'num' is missing until proven otherwise

        // Inner loop: compare all elements of arr with 'num'
        for (int i = 0; i < n; i++) {
            if (arr[i] == num) {
                found = true; // Found it!
                break;        // No need to check remaining elements
            }
        }

        // If 'found' stayed false after checking the whole array, 'num' is missing
        if (!found) {
            cout << num << "\n";
            break; // Only one number is missing, so stop searching
        }
    }

    delete[] arr;
    return 0;
}