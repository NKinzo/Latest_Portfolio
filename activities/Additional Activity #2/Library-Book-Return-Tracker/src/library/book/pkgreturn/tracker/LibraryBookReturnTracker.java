/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Main.java to edit this template
 */
package library.book.pkgreturn.tracker;

public class LibraryBookReturnTracker {
// >>>>>>>>>>>>>>>>>>>>> LINKED LIST LOGIC PARA SA STACK <<<<<<<<<<<<<<<<<<<<<<<< //

    //Node 
    private class Node {

        int id;
        String title;
        Node next;
        //Constructor

        Node(int id, String title) {
            this.id = id;
            this.title = title;
            this.next = null;
        }
    }
    //Top Book of Stack
    private Node top;

    //Constructor
    public LibraryBookReturnTracker() {
        top = null;
    }

    // Add a returned book to the stack (push operation)
    public void push(int id, String title) {
        // Create a new node
        Node newNode = new Node(id, title);
        // Connect the new node to the current top
        newNode.next = top;
        // Make the new node the new top
        top = newNode;
    }

    // Process the most recent return (pop operation)
    public String pop() {
        if (isEmpty()) {
            System.out.println("Stack Underflow! Stack is empty.");
            return null;
        }
        String processedBook = "\t\tID: " + top.id + " - Title: " + top.title;
        top = top.next;
        return processedBook;
    }

    // Check if the stack is empty
    public boolean isEmpty() {
        return top == null;
    }

    // Display the return stack
    public String display() {
        Node current = top;
        String result = "\t--- BOOK ID ---     ||    --- BOOK TITLE ---\n\n";
        while (current != null) {
            result += "\t\t[ID: " + current.id + "]        " + current.title + "\n";
            current = current.next; // Move to the next node
        }
        return result;
    }
    // Insertion Sort: Displays books sorted by Book ID (Ascending) without breaking Stack LIFO order

    public String displaySortedByID() {
        if (isEmpty()) {
            return "\t--- BOOK ID ---     ||    --- BOOK TITLE ---\n\n"
                    + "\t\t(The return stack is currently empty)";
        }

        // 1. Count nodes currently in the stack
        int count = 0;
        Node current = top;
        while (current != null) {
            count++;
            current = current.next;
        }

        // 2. Copy node references into a temporary array
        Node[] arr = new Node[count];
        current = top;
        for (int i = 0; i < count; i++) {
            arr[i] = current;
            current = current.next;
        }

        // 3. Insertion Sort by Book ID (Ascending)
        for (int i = 1; i < arr.length; i++) {
            Node key = arr[i];
            int j = i - 1;

            while (j >= 0 && arr[j].id > key.id) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }

        // 4. Format the sorted output for DisplayArea
        String result = "   --- BOOK ID (SORTED) --- || --- BOOK TITLE ---\n\n";
        for (int i = 0; i < arr.length; i++) {
            result += "\t\t[ID: " + arr[i].id + "]        " + arr[i].title + "\n";
        }
        return result;
    }

    // Linear Search: Search para sa book gamit ID
    public String searchBook(int searchID) {

        Node current = top;

        // Check each book in the stack
        while (current != null) {

            if (current.id == searchID) {
                return "\t\tBOOK FOUND!\n"
                        + "\t\tBook ID: " + current.id + "\n"
                        + "\t\tBook Title: " + current.title;
            }

            // Move to the next node
            current = current.next;
        }

        return "\t\tBOOK NOT FOUND!";
    }

    public static void main(String[] args) {
        // TODO code application logic here
    }

}
