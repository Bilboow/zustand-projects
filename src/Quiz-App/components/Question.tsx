import { useQuizStore } from "../store/store"


const Question = () => {

    const {questions,currentQuestion,answers,score,selectAnswer,showScore,nextQuestion,prevQuestion,resetQuiz} = useQuizStore();

    if(showScore){
        return(
            <div className="w-3/4 p-6">
                <h2 className="text-3xl font-semibold">
                    Your score:
                </h2>
                <p className="text-lg mt-4">
                    You scored {score} out of {questions.length}
                </p>

                <button onClick={resetQuiz}
                className="mt-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >Restart Quiz!</button>
            </div>
        )
    }

    const question = questions[currentQuestion];
    const currentAnswer = answers[currentQuestion];

    const handleSelect = (optionIndex:number)=>{
        selectAnswer(optionIndex)
    }

    const handleSubmit =()=>{
        nextQuestion();
    }

  return (
    <div className="w-3/4 p-6">
        <h3 className="text-2xl font-semibold">
            {question.question}
        </h3>

        {/* Rendering Answers */}
        <div className="mt-4">
            {question.options.map((option,index)=>(
                <div key={index} className="my-2">
                    <label className="flex items-center">
                        <input type="radio" name={`question-${currentQuestion}`} checked ={currentAnswer === index} 
                        onChange={()=>handleSelect(index)} 
                        className="mr-2"
                        />
                        {option}
                    </label>
                </div>
            ))}
        </div>

        {/* rendering button -->next prev reset */}
        <div className="flex justify-between">
            <div className="mt-6">
                {currentQuestion > 0 && (
                    <button onClick={prevQuestion}
                    className="mr-4 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">
                        Previous
                    </button>
                )}
            </div>

            <div className="mt-6">
                {currentQuestion < questions.length-1 ?(
                    <button onClick={nextQuestion}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Next</button>
                ):(
                    <button onClick={handleSubmit}
                    className="px-4 py-2 text-white bg-green-500 rounded hover:bg-green-600">Submit</button>
                )}
            </div>
        </div>
        

    </div>
  )
}

export default Question