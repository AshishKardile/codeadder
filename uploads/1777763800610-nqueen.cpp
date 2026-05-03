#include<iostream>
#include<cmath>
using namespace std;

class NQueen {
    int x[20], n;

public:
    // Constructor
    NQueen(int num) {
        n = num;
    }

    // Function to check whether queen can be placed
    bool Place(int k, int i) {
        for(int j = 1; j < k; j++) {
            if(x[j] == i || abs(x[j] - i) == abs(j - k))
                return false;
        }
        return true;
    }

    // Recursive function to solve N-Queen problem
    void Solve(int k) {
        for(int i = 1; i <= n; i++) {
            if(Place(k, i)) {
                x[k] = i;

                if(k == n) {
                    // Print solution
                    for(int j = 1; j <= n; j++) {
                        cout << x[j] << " ";
                    }
                    cout << endl;
                }
                else {
                    Solve(k + 1);
                }
            }
        }
    }
};

int main() {
    int n;

    cout << "Enter number of queens: ";
    cin >> n;

    NQueen queen(n);

    queen.Solve(1);

    return 0;
}