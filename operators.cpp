//Create a class named Vault with a private integer attribute pin initialized via a constructor. Declare an external non-member function
 //named revealPin(Vault v) as a friend inside the class. Define revealPin outside the class to print the private pin, and call it from 
 //main()
 #include<iostream>
 using namespace std;
 class Vault{
    private:
    int pin;
    Vault(){
        int pin = 0;
    }friend void revealPin(Vault &v);
    int getdata(){
        return pin;
    }
 };
 void revealPin(Vault &v){
    v.pin += 90;
 }
 
 int main(){
    Vault v(90);
    
 }
