var rows = 4;
var col = 4;
var blocks = [{}];
var numOfWins = 0;
var pastNumOfCorrect = [];
var numCorrectPos = 0;

//Random number no repeats from
//https://www.geeksforgeeks.org/javascript/how-to-generate-random-number-in-given-range-using-javascript
//Lots of random stuff looked up on 
//https://www.w3schools.com/html/default.asp

function newGame()
{
    //Updates the past scores
    pastNumOfCorrect.push(numCorrectPos);
    document.getElementById("pastScores").innerText = "Past scores:";
    document.getElementById("pastScores").innerText += " " + pastNumOfCorrect;

    //Max length of list of scores
    if(pastNumOfCorrect.length > 10)
    {
        pastNumOfCorrect.shift();
    }

    //For debugging
    console.log("Past scores array");
    console.log(pastNumOfCorrect);

    //Resets all the blocks and removes the empty and correctPosition class from all blocks
    blocks = [{}];
    for(var i = 0; i < 16; i++)
    {
        document.getElementById(i+1).classList.remove("empty");
        document.getElementById(i+1).classList.remove("correctPosition");
        document.getElementById(i+1).classList.add("incorrectPosition");
    }

    //Creates a set of 16 unique numbers
    var max = 16;
    var min = 1;
    count = 16;
    let unique = new Set();
    while (unique.size < count) 
    {
        let n = Math.floor(Math.random() * (max - min + 1)) + min;
        unique.add(n);
    }

    //Converts the set into an array
    var uniqueNum = Array.from(unique);

    //Asigns the unique random numbers in to an array of objects, also sets each number to its html id
    for(var i = 0; i < 16; i++)
    {
        blocks.push({number: (uniqueNum[i]), position: (i+1)})
        document.getElementById(i+1).innerText = blocks[i+1].number;
    }

    //Checks if the number is 16 and adds class empty to it
    for(var i = 0; i < 16; i++)
    {
        if(blocks[i+1].number == 16)
        {
            document.getElementById(i+1).classList.replace("incorrectPosition", "empty");
            document.getElementById(i+1).innerText = "";
        }
    }

    //Debugging purposes
    console.log("Block array");
    console.log(blocks);
    console.log("Unique num array") 
    console.log(uniqueNum);

    checkPositions();
    checkWin();
}
 
//Function swaps two tiles attributes with another
function swap(tile1, pos1, tile2, pos2)
{
    tile2.classList.remove("empty");
    tile2.classList.add("incorrectPosition");
    tile2.innerText = tile1.innerText;
    blocks[pos2].position = pos1;

    tile1.classList.remove("correctPosition");
    tile1.classList.remove("incorrectPosition");
    tile1.classList.add("empty");
    tile1.innerText = "";
    blocks[pos1].position = pos2;
}

//Moves tiles when clicked on if logic is correct
function play(id)
{
    //Debugging purposes
    console.log(id);

    tile = document.getElementById(id);

    //Does nothing if tile clicked on was empty
    if(tile.classList.contains("empty"))
    {
        console.log("Tile clicked on is empty");
        return;
    }

    //Left and right logic for movement of the tile. Checks if tile is on the left or right edge
    if((id+1) < 17)
    {
        if(document.getElementById(id + 1).classList.contains("empty"))
        {
            if(!(document.getElementById(id+1).classList.contains("left")))
            {
                console.log("In right if loop");
                swap(tile, id, document.getElementById(id+1), (id+1));
                checkPositions();
                checkWin();
                console.log("Tile moved right");
                return;
            }
            else
            {
                console.log("Tile was on the edge")
                return;
            }
        }
    }
    if((id-1) > 0)
    {
        if(document.getElementById(id - 1).classList.contains("empty"))
        {
            if(!(document.getElementById(id-1).classList.contains("right")))
            {
                console.log("In left if loop");
                swap(tile, id, document.getElementById(id-1), (id-1));
                checkPositions();
                checkWin();
                console.log("Tile moved left");
                return;
            }
            else
            {
                console.log("Tile was on the edge")
                return;
            }
        }
    }

    //Up and down logic
    if((id+4) < 17)
    {
        if(document.getElementById(id+4).classList.contains("empty"))
        {
            if(!(document.getElementById(id+4).classList.contains("top")))
            {
                console.log("In down if loop");
                console.log(id+4);                
                swap(tile, id, document.getElementById(id+4), (id+4));
                checkPositions();
                checkWin();
                console.log("Tile moved up");
                return;
            }
            else
            {
                console.log("Tile was on the edge")
                return;
            }
        }
    }
    if(id-4 > 0)
    {
        if(document.getElementById(id-4).classList.contains("empty"))
        {
            if(!(document.getElementById(id-4).classList.contains("bot")))
            {
                console.log("In up if loop");            
                console.log(id-4);
                swap(tile, id, document.getElementById(id-4), (id-4));
                checkPositions();
                checkWin();
                console.log("Tile moved down");
                return;
            }
            else
            {
                console.log("Tile was on the edge")
                return;
            }
        }
    }
    checkPositions();
    checkWin();
}

//Checks if the block id matches the block number, if true adds the correctPosition class
function checkPositions()
{
    for(var i = 1; i < 16; i++)
    {
        if((document.getElementById(i).innerText) == i)
        {
            document.getElementById(i).classList.replace("incorrectPosition", "correctPosition");
        }
        else
        {
            document.getElementById(i+1).classList.replace("correctPosition", "incorrectPosition");
        }
    }
}

//Checks if all the tiles are in the correct positions, also updates the number of correct tiles counter
function checkWin()
{
    numCorrectPos = 0;

    for(var i = 0; i < 16; i++)
    {
        if((document.getElementById(i+1).classList.contains("correctPosition")))
        {
            numCorrectPos++;
        }
    }
    
    document.getElementById("winTracker").innerText = "Current number of correct tiles: " + numCorrectPos;
    console.log("Number of squares in correct positions" + numCorrectPos);

    if(numCorrectPos == 15)
    {
        window.alert("You win!");
        numOfWins++;
        document.getElementById("winCounter").innerText = "Number of wins: " + numOfWins;
        pastNumOfCorrect.push(numCorrectPos);
        newGame();
    }

}