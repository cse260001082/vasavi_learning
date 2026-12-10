#include <bits/stdc++.h>
using namespace std;

int main() {
	// your code goes here
    int G, R, T;
    cin >> G >> R >> T;
    if((T % (G+R)) < G){
        cout << "Green";
    }else{
        cout << "Red";
    }return 0;
}
