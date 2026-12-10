#include <iostream>
using namespace std;
int main()
{
    int n;
    int m;
    cin >> n >> m;
    int nums1[n];
    int nums2[m];
    int *intersectionarr = new int[n];
    for (int i = 0; i < n; i++)
    {
        cin >> nums1[i];
    }
    for (int j = 0; j < m; j++)
    {
        cin >> nums2[j];
    }
    int i = 0;
    int j = 0;
    int k = 0;

    while (i < n && j < m)
    {
        if (nums1[i] == nums2[j])
        {
            intersectionarr[k] = nums1[i];
            i++;
            j++;
            k++;
        }
        else if (nums1[i] < nums2[j])
        {
            i++;
        }
        else if
            (nums2[j] < nums1[i])
            {
                j++;
            }
    }
    for (int idx = 0; idx < k; idx++)
    {
        cout << intersectionarr[idx] << " ";
    }
    delete[] intersectionarr;
    return 0;
}