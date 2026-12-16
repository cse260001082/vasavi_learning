#include <iostream>
#include <vector>
using namespace std;

void printForward(int index, const vector<int>& values) {
    if (index == values.size()) {
        return;
    }

    cout << values[index] << ' ';
    printForward(index + 1, values);
}

void printForwardFromEnd(int index, const vector<int>& values) {
    if (index < 0) {
        return;
    }

    printForwardFromEnd(index - 1, values);
    cout << values[index] << ' ';
}

void printReverse(int index, const vector<int>& values) {
    if (index < 0) {
        return;
    }

    cout << values[index] << ' ';
    printReverse(index - 1, values);
}

int main() {
    vector<int> values{10, 20, 30, 40};

    printForward(0, values);
    cout << '\n';

    printForwardFromEnd(values.size() - 1, values);
    cout << '\n';

    printReverse(values.size() - 1, values);
    cout << '\n';
}