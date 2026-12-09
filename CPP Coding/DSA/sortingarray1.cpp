#include <bits/stdc++.h>
using namespace std;

class object
{
public:
    // we can't write cin and cout inside a class because inside a class you can only declare a variable if you want to give value to the variable
    // you should create a function and do it accordingly .
    bool arrayissortedOrNot(int arr[], int n)
    {
        for (int i = 0; i < n - 1; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                if (arr[i] > arr[j])
                {
                    return false;
                }
            }
       }return true;
    }
};
int main(){
    int arr[] = {1,2, 3,4,5};
    int n = 5;
    object obj;
    bool result = obj.arrayissortedOrNot(arr, n);
    if(result){
        cout << "True" << "/n";
    }else{
        cout << "False" << "/n";
    }return 0;
}