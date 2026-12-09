#include<iostream>
using namespace std;
int main(){
    int n;
    int arr[n];
    int a, b=arr[0];
    for(int i =0;i < n;i++){
        cin >> arr[i];
        if(a >= arr[i]){
            a = arr[i];
        }
    }
    return 0;
}