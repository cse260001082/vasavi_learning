#include<iostream>

using namespace std;
int main() {
    int N;
    cin >> N;
    while (N--) {
        int arr[3];
        for (int i = 0; i < 3; i++) {
            cin >> arr[i];
        }
        int max = 0;
        int second_max = 0;
        for (int i = 0; i < 3; i++) {
            if (arr[i] > max) {
                second_max = max;
                max = arr[i];
            } else if (arr[i] > second_max) { //look at this line of code , this is very important part of the code if this line is not present we can't able to do the array sorting like 100 900 500; 
                second_max = arr[i];
            }

        }
        cout << second_max << endl;
    }
}