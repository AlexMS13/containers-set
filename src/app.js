export class Team {
    constructor() {
        this.members = new Set();
    }
    
    add(data) {
        if (this.members.has(data)) {
            throw "Error";
        }
        this.members.add(data);
    }

    addAll(...data) {
        for (let i = 0; i < data.length; i++) {
            this.members.add(data[i]);
        }
    }

    toArray() {
        return Array.from(this.members);
    }
}

export class Character {
    constructor(data) {
        this.name = data.name;
        this.health = data.health;
    }
}