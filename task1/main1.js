let arrayQuestions = ["Is the sky blue?", "Is today Monday?", "Is water wet?", "Is the Earth round?", "Is 5 greater than 10?"];
let arrayCorrectAnswers = [1, 0, 1, 1, 0];
let arrayIncorrectAnswers = [0, 1, 0, 0, 1];
let totalScore = 0;

function Quiz(arrayQuestions, arrayCorrectAnswers, arrayIncorrectAnswers, totalScore) {
    for (let i = 0; i < arrayQuestions.length; i++)
    {
        let correctAnswer = confirm(arrayQuestions[i] + "\nOK = Yes, Cancel = No");
        if (correctAnswer) {
            totalScore += arrayCorrectAnswers[i];
        }
        else{
            totalScore += arrayIncorrectAnswers[i];
        }
    }
    return totalScore;
}

totalScore = Quiz(arrayQuestions, arrayCorrectAnswers, arrayIncorrectAnswers, totalScore);
let totalScorePerc = (totalScore/arrayQuestions.length) * 100;
alert("Final score: " + totalScorePerc + "%" + " (" + totalScore + ") ");