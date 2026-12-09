/*Write a program in C++ that defines a class Person. The class has
two data members: name and age. Student and Teacher are two classes
inherited from Person. Student has a data member called marks, and
Teacher has a data member called experience. Define these classes with
appropriate constructors. Write member functions in the appropriate
classes to display the values of name, age, marks, and experience. Create
objects of type Person, Student, and Teacher, and display the values of
their respective data members.*/
#include<iostream>
#include<string>
using namespace std;
class Person
{
  public:
  int age;
  string name;
  Person(int a, string n){
    age = a;
    name = n;
  }void display(){
    cout << "The age of " << name <<" is " << age << endl;
  }
};
class Student: public Person{
    public:
    int marks;
    Student(int m, int a, string n): Person(a, n){
        marks = m;
    }
    void display(){
        cout << "Marks: " << marks << endl;
    }
};
class Teacher: public Person{
    public:
    int num_years;
    Teacher(int y, int a, string n): Person(a, n){
        num_years = y;
    }
};
int main(){
    Person p(45,'Lakshmi');
    Student s(89, 17, 'vasavi');
    Teacher
}