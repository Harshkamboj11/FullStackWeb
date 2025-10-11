#include <iostream>
using namespace std;

struct Node
{
    int data;
    Node *next;

    Node(int val)
    {
        data = val;
        next = NULL;
    }
};
void insertAtFirst(Node *&head, int val)
{
    Node *newNode = new Node(val);
    newNode->next = head;
    head = newNode;
}

void displayLL(Node *head)
{
    Node *temp = head;
    while (temp != NULL)
    {
        cout << temp->data << "->";
        temp = temp->next;
    }
    cout << "NULL" << endl;
}

void deleteAtFirst(Node* &head){
    Node* temp = head;
    head = head->next;
    delete temp;
}

void insertAtLast(Node* &head,int val){
    Node* temp = head;
    Node* newNode = new Node(val);

    if (head == nullptr)
    {
        head = newNode;
        return;
    }
    
    while (temp->next != nullptr)
    {
        temp = temp->next;
    }
    temp-> next = newNode;
}


void deleteAtLast(Node* &head){
    if(head == nullptr){
        return;
    }

    if(head->next == nullptr){
        delete head;
        head = nullptr;
        return;
    }

    Node* temp = head;
    while(temp->next->next != nullptr){
        temp = temp-> next;
    }

    delete temp->next;
    temp->next = nullptr;
}

void deleteByValue(Node* &head, int target){
    Node* temp = head;
    Node* prev = nullptr;
    
    if (head == nullptr)
    {
        return;
    }
    
    if(head->data == target){
        head=head->next;
        delete temp;
        return;
    }
    while(temp != nullptr && temp->data != target){
        prev = temp;
        temp= temp->next;
    }

    if(temp == nullptr){
        cout<<target<<" is not present in the list."<<endl;
    }
    prev->next = temp->next;
    delete temp;

}

void addByValue(Node* &head, int val, int target){
    if(head == nullptr) return;
    
    Node* temp = head;
    // Node* prev = nullptr;
    Node* newNode = new Node(val);

    while (temp != nullptr && temp->data != target){
        temp = temp->next;
    }

    if(temp == nullptr){
        cout<<target<<" is not present in the list."<<endl;
        return;
    }
    newNode->next = temp -> next;
    temp->next = newNode;
}

int main()
{
    Node *head = nullptr;

    insertAtFirst(head, 5);
    insertAtFirst(head, 6);
    insertAtFirst(head, 7);
    // deleteAtFirst(head);
    insertAtLast(head,9);
    deleteByValue(head,6);
    // deleteAtLast(head);
    addByValue(head,10,5);
    displayLL(head);
}