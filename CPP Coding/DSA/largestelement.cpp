/*Given an array of integers nums, return the value of the largest element in the array

Example 1:
Input: nums = [3, 3, 6, 1]

Output: 6

Explanation: The largest element in array is 6

Example 2:
Input: nums = [3, 3, 0, 99, -40]

Output: 99

Explanation: The largest element in array is 99

Now Your Turn!
Pick the correct output for the given input
Input: nums = [-4, -3, 0, 1, -8]


3

5

1

4
Still unsure what the problem is asking ?

Let’s go through a few more examples, step by step, to make it clearer.

Constraints:
1 <= nums.length <= 105
-104 <= nums[i] <= 104
nums may contain duplicate elements.*/
#include <iostream>
using namespace std;
int main()
{
    int n;
   
    cin >> n;
    int arr[n];
     int max_num = arr[0];
    for (int i = 0; i < n; i++)
    {
        cin >> arr[i];
        
        if (arr[i] > max_num)
        {
            max_num = arr[i];
        }
    }
cout << "The greatest number in the array is : " << max_num;
    return 0;
}
