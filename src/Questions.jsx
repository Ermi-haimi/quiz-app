import axios from "axios";
import { useEffect, useState } from "react";
import he from "he";

function Questions() {
  const [questionList, setQuestionList] = useState([]);

  async function fetchQuiz() {
    try {
      let response = await axios.get("https://opentdb.com/api.php?amount=3");
      console.log(response.data.results);
      setQuestionList(response.data.results);
    } catch (err) {
      console.log(err);
    }
  }
  useEffect(() => {
    fetchQuiz();
  }, []);

  function handleAnswerClick(selectedAnswer, correctAnswer) {
    selectedAnswer = he.decode(selectedAnswer);
    correctAnswer = he.decode(correctAnswer);
    if (selectedAnswer === correctAnswer) {
      alert("Correct! 🎉");
    } else {
      alert("Wrong ❌");
    }
  }

  return (
    <>
      {questionList.map((q, index) => {
        const answers = [...q.incorrect_answers, q.correct_answer];
        const shuffledAnswers = answers.sort(() => Math.random() - 0.5);
        return (
          <div key={index}>
            <p>{he.decode(q.question)}</p>
            <div className="flex flex-col gap-2">
              {shuffledAnswers.map((ia, index) => (
                <ul key={index} className=" border-2">
                  <li
                    className="bg-amber-400"
                    onClick={() => {
                      handleAnswerClick(ia, q.correct_answer);
                    }}
                  >
                    {he.decode(ia)}
                  </li>
                </ul>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
}

export default Questions;
