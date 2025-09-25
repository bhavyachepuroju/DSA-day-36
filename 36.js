class SongNode {
    constructor(song) {
        this.song = song;
        this.prev = null;
        this.next = null;
    }
}

class PlaylistManager {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    addAtHead(song) {
        let newNode = new SongNode(song);

        if (!this.head) {
            this.head = this.tail = newNode;
            return;
        }

        newNode.next = this.head;
        this.head.prev = newNode;
        this.head = newNode;
    }

    addAtTail(song) {
        let newNode = new SongNode(song);

        if (!this.tail) {
            this.head = this.tail = newNode;
            return;
        }

        this.tail.next = newNode;
        newNode.prev = this.tail;
        this.tail = newNode;
    }

    addAtIndex(index, song) {
        if (index === 0) {
            this.addAtHead(song);
            return;
        }

        let newNode = new SongNode(song);
        let current = this.head;
        let i = 0;

        while (current && i < index) {
            current = current.next;
            i++;
        }

        if (!current) {
            this.addAtTail(song);
            return;
        }

        let prevNode = current.prev;
        prevNode.next = newNode;
        newNode.prev = prevNode;

        newNode.next = current;
        current.prev = newNode;
    }

    showForward() {
        let current = this.head;
        let playlist = [];
        while (current) {
            playlist.push(current.song);
            current = current.next;
        }
        console.log(playlist.join(" → "));
    }

    showBackward() {
        let current = this.tail;
        let playlist = [];
        while (current) {
            playlist.push(current.song);
            current = current.prev;
        }
        console.log(playlist.join(" → "));
    }
}
let playlist = new PlaylistManager();

playlist.addAtHead("SongA");
playlist.addAtTail("SongB");
playlist.addAtTail("SongC");
playlist.addAtIndex(1, "SongX");

playlist.showForward();  
playlist.showBackward();