var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];     // the game’s sequence (what Simon “plays”)
var userClickedPattern = [];    // what the user has clicked this round, in order

var started = false;    // guarding so we only start once on the first key press
var level = 0;     // current level number


$(document).keypress(function() {

    if (!started) {

        $("#level-title").text("Level " + level);    // shows "Level 0" on start
        nextSequence();
        started = true;   // prevents re-starting on every keypress

    }
});

$(".btn").click(function() {

    var userChosenColour = $(this).attr("id");     // which button was clicked (e.g. "red")
    userClickedPattern.push(userChosenColour);     // recording the click for this level

    playSound(userChosenColour);
    animatePress(userChosenColour);

    checkAnswer(userClickedPattern.length - 1);      // validating the *latest* click

});


function checkAnswer(currentLevel) {

    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {       // The latest click is correct

        console.log("success");

        if (userClickedPattern.length === gamePattern.length){     // The user has completed the whole sequence for this level

           setTimeout(function () {
           nextSequence();               // advancing to next level after a short pause
           }, 1000);

        }

    } else {                   // The user clicked a wrong color → game over sequence

        console.log("wrong");

        playSound("wrong");

        $("body").addClass("game-over");

        setTimeout(function() {
        $("body").removeClass("game-over");
        }, 200);

        $("#level-title").text("Game Over, Press Any Key to Restart!");

        startOver();                 // reseting state so a new keypress can start a fresh game

    }
}


function nextSequence() {

    userClickedPattern = [];                  // reseting user input for the new level

    level++;         // increasing level by 1 every call
    $("#level-title").text("Level " + level);          // changing level name by every call

    var randomNumber = Math.floor(Math.random() * 4);        // 0–3
    var randomChosenColour = buttonColours[randomNumber];      
    gamePattern.push(randomChosenColour);                    // appending to game’s sequence

    // show and sound
    $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);

    playSound(randomChosenColour);

}


function playSound(name) {

    var audio = new Audio("sounds/" + name + ".mp3");
    audio.play();

}


// function animatePress(currentColour) {

//     $("#" + currentColour).addClass("pressed");

//     setTimeout(function() {
//       $("#" + currentColour).removeClass("pressed");
//     }, 100);

// }


function animatePress(currentColour) {

    var activeButton = $("#" + currentColour);
    $(activeButton).addClass("pressed");

    setTimeout(function() {
      $(activeButton).removeClass("pressed");
    }, 100);

}


function startOver() {

    level = 0;
    gamePattern = [];          // forgeting the old sequence
    started = false;           // allowing a new keypress to start again

}




