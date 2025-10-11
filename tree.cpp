#include<iostream>
using namespace std;

struct Tree{
    int data;
    Tree* left;
    Tree* right;

    Tree(int val){
        data = val;
        left = right = nullptr;
    }
}