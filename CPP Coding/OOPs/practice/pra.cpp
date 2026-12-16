#include<iostream>
using namespace std;
int main(){
    int value = 10;
    int * pointer = &value;
    cout << value << endl;
    cout << pointer << endl;
    cout << *pointer << endl;
}