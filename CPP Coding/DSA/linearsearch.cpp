#include <iostream>
using namespace std;
int main()
{
    int n;
    cin >> n;
    int arr[n];
    int target;
    cin >> target;
    bool targetnotfind = true;
    for (int i = 0; i < n; i++)
    {
        cin >> arr[i];
    }
    for (int j = 0; j < n; j++)
    {
        if (arr[j] == target)
        {
            cout << j;
            targetnotfind = false;
            break;
        }
        
    }if(targetnotfind){
        cout << "-1";
    }
    return 0;
}