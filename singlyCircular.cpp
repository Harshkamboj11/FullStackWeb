#include<iostream>
using namespace std;

struct Node
{
    int data;
    Node* next;

    Node(int val){
        data = val;
        next = nullptr;
    }
};

void displayLL(Node* &head){
    Node* temp = head;
    if(head == nullptr){
        cout<<"The list is empty";
        return;
    }

    do
    {
        cout<<temp->data<<"->";
        temp = temp->next;
    } while (temp != head);

    cout<<"HEAD"<<endl;
}

void insertAtFirst(Node* &head,int val){
    Node* temp = head;
    Node* newNode = new Node(val);

    if(head == nullptr){
        newNode->next = newNode;
        head = newNode;
        return;
    }

    while (temp->next != head)
    {
        temp = temp->next;
    }
    
    newNode->next = head;
    temp->next = newNode;
    head = newNode;
}

void deleteAtFirst(Node* &head){
    Node* temp = head;

    if(head == nullptr){
        cout<<"List is empty";
    }

    while (temp->next != head)
    {
        temp = temp->next;
    }

    Node* firstEle = temp->next;
    head = head->next;
    delete firstEle;
    temp->next = head;
    
}

int main(){
    Node* head = nullptr;
    insertAtFirst(head,20);
    insertAtFirst(head,30);
    insertAtFirst(head,40);
    deleteAtFirst(head);
    deleteAtFirst(head);
    displayLL(head);
}