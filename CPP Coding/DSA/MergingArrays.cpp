#include<iostream>
using namespace std;
int main(){
    int n;
    int m;
    cin >> n >> m;
    int* nums1 = new int[n];
    for(int idx = 0;idx < n;idx++){
        cin >> nums1[idx];
    }
    int* nums2 = new int[m];
    for(int idx = 0;idx < m;idx++){
        cin >> nums2[idx];
    }
    int* unionArr = new int[n+m];
    int i =0;
    int j = 0;
    int k = 0;
   // here we are adding elements in the new array and we are checking that is the adding number is already present or not 
    while (i < n && j < m) {
        if (nums1[i] <= nums2[j]) {
            if (k == 0 || unionArr[k - 1] != nums1[i]) {
                unionArr[k] = nums1[i];
                k++;
            }
            i++;
        } else {
            if (k == 0 || unionArr[k - 1] != nums2[j]) {
                unionArr[k] = nums2[j];
                k++;
            }
            j++;
        }
    }
    //if there are still remaing elements in the num1 array
    while(i < n){
        if(k == 0 || unionArr[k-1] != nums1[i]){
            unionArr[k] = nums1[i];
            k++;
        }i++;
    }
        while (j < m) {
        if (k == 0 || unionArr[k - 1] != nums2[j]) {
            unionArr[k] = nums2[j];
            k++;
        }
        j++;
    }
    for(int p = 0;p < k;p++){
        cout << unionArr[p] << " ";}

        delete[] nums1;
        delete[] nums2;
        delete[] unionArr;
    return 0;
}
// need to know how can we do this question without using extra space 