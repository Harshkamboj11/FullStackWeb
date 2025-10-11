#include <iostream> 
using namespace std;

struct Node
{
    int data;
    Node* prev;
    Node* next;

    Node(int val){
        data = val;
        prev = nullptr;
        next = nullptr;
    }
};

void displayLL(Node* &head){
    Node* temp = head;
    while(temp != nullptr){
        cout<<temp->data<<"->";
        temp = temp->next;
    }
    cout<<"NULL"<<endl;
}

void insertAtFirst(Node* &head, int val){
    Node* newNode = new Node(val);
    if(head != nullptr){
        head->prev = newNode;
        newNode->next = head;
    }
    head = newNode;
}

void deleteAtFirst(Node* &head){
    Node* temp = head->next;

    temp->prev = nullptr;
    delete head;
    head = temp;
    return;
}

void insertAtEnd(Node* &head, int val){
    Node* temp = head;
    Node* newNode = new Node(val);

    if(head == nullptr) return;

    while (temp->next != nullptr)
    {
        temp = temp->next;
    }

    newNode->prev = temp;
    temp->next = newNode;
    return;
    
}

void deleteAtEnd(Node* head){
    if(head == nullptr) return;

    if(head->next == nullptr){
        delete head;
        head=nullptr;
        return;
    }

    Node* temp = head;
    while(temp->next->next != nullptr){
        temp = temp->next;
    }

    Node* lastNode = temp->next;
    temp->next = nullptr;
    delete lastNode;
    return;
}

void insertByValue(Node* &head, int target, int val){
    if(head == nullptr){
        return;
    }

    Node* temp = head;
    Node* newNode = new Node(val);

    while(temp!=nullptr && temp-> data != target){
        temp = temp->next;
    }

    if(temp == nullptr){
        cout<<"Target is not in the list."<<endl;
    }

    Node* nextNode = temp->next;
    temp->next = newNode;
    newNode->prev = temp;
    newNode->next = nextNode;

    if (nextNode != nullptr)
    {
        nextNode->prev=newNode;
    }
}

int main(){
    Node* head = nullptr;

    insertAtFirst(head, 10);
    insertAtFirst(head, 20);
    insertAtFirst(head, 30);
    // deleteAtFirst(head);
    insertAtEnd(head,100);
    // deleteAtEnd(head);
    insertByValue(head, 10,500);
    displayLL(head);
}