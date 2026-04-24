//1.start with the command copying from k'Gun
const prompt = require('prompt-sync')({ sigint: true });

//2.create icons in the game

const heart = "❤️";
const bomb = "💣";
const fieldBox = "░";
const pathCharacter = "🐱";

//3.create the warehouse
class Gamefield {
    //4.add the space in the warehouse because this time we have to select the field, not animals or products
    constructor(field) {
        this.field = field;
        this.y = 0;
        this.x = 0;
        this.field[this.y][this.x] = pathCharacter;
    }

    //5.identify the 1st thing we can do with the space in the warehouse -- show status aka print map
    print() {
        this.field.forEach(row => console.log(row.join('')));
    }

    //6.identify the 2nd thing we can do with the space in the warehouse -- move around
    startGame() {

        const move = prompt('Choose your direction (8, 4, 6, 2): ').toLowerCase;
        //7.set move logic up, down, left, right
        if (move === '8') { this.y += 1; }
        else if (move === '2') { this.y -= 1; }
        else if (move === '4') { this.x -= 1; }
        else if (move === '6') { this.x += 1; }
        else {
            console.log("Please enter only 8, 4, 6, 2.");
        }

        //8.set game logic from the easiest one -- move outside the field

        if (this.y < 0 || this.x < 0) {
            console.log("You went out of bounds! Game over.");
        }

        //13.bad move result 
        const badMove = this.field[this.y][this.x];

        if (badMove === bomb) {
            console.log("OOPS! You fell into a hidden hole! Game over.");
        }

        if (badMove === heart) {
            console.log("CONGRATS! You found the hidden hat! You win!");
        }
    }

    //9.ramdom the heart and holesssssssssssssss TT_TT ()
    static createField(height, width) {
        //10.place cover icon in the field
        const field = new Array(height).fill(0).map(() => new Array(width).fill(fieldBox));

        //11.place the bomb (^0^)    
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                field[y][x] = bomb;
            }
        }

        //12.place the heart
        let heartY = Math.floor(Math.random() * height);
        let heartX = Math.floor(Math.random() * width);
        field[heartY][heartX] = heart;

        return field;

    }

}

startGame();