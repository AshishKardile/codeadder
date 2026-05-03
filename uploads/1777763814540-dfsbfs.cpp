#include<iostream>
#include<stack>
#include<queue>
using namespace std;

struct Node{
    int data;
    Node* next;
};

Node* head[10];
int visited[10], n;

void dfs(int v){
    stack<int> s;
    s.push(v);
    visited[v]=1;

    cout<<"\nDFS: ";
    while(!s.empty()){
        v=s.top();
        s.pop();
        cout<<v<<" ";

        for(Node* t=head[v]; t; t=t->next){
            if(!visited[t->data]){
                s.push(t->data);
                visited[t->data]=1;
            }
        }
    }
}

void bfs(int v){
    queue<int> q;

    for(int i=0;i<n;i++)
        visited[i]=0;

    q.push(v);
    visited[v]=1;

    cout<<"\nBFS: ";
    while(!q.empty()){
        v=q.front();
        q.pop();
        cout<<v<<" ";

        for(Node* t=head[v]; t; t=t->next){
            if(!visited[t->data]){
                q.push(t->data);
                visited[t->data]=1;
            }
        }
    }
}

int main(){
    int v, start;
    char ch;

    // Input total number of vertices
    cout<<"Enter no. of vertices: ";
    cin>>n;

    // Create adjacency list
    for(int i=0;i<n;i++){
        cout<<"Enter adjacent vertices of "<<i<<":\n";
        do{
            cin>>v;

            // Insert new node at beginning
            Node* p=new Node{v, head[i]};
            head[i]=p;

            // Ask if user wants to add more adjacent vertices
            cout<<"More? (y/n): ";
            cin>>ch;

        }while(ch=='y'||ch=='Y');
    }

    // Display graph
    cout<<"\nGraph:\n";
    for(int i=0;i<n;i++){
        cout<<i<<" -> ";
        for(Node* t=head[i]; t; t=t->next)
            cout<<t->data<<" ";
        cout<<endl;
    }

    // Input starting vertex
    cout<<"Enter start vertex: ";
    cin>>start;

    // Initialize visited array
    for(int i=0;i<n;i++)
        visited[i]=0;

    // Call DFS and BFS
    dfs(start);
    bfs(start);

    return 0;
}