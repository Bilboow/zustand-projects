import { useQuizStore } from "../store/store"
import Question from "./Question";
import SideBar from "./SideBar";


const QuizApp = () => {
    const {} = useQuizStore();
  return (
    <div className="flex h-screen">
        <SideBar/>
        <div className="flex-1 flex flex-col items-center justify-center">
            <Question/>
        </div>
    </div>
  )
}

export default QuizApp