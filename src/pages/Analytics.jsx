import { useContext } from "react";
import questions from "../data/questions"
import { questionContext } from "../context/QuestionContext";
import ProgressCard from "../components/ProgressCard";

export default function Analytics() {

    const { solvedQuestions } = useContext(questionContext);

    const easyQuestions = questions.filter((q) => q.difficulty.toLowerCase()==='easy');

    const mediumQuestions = questions.filter((q) => q.difficulty.toLowerCase()==='medium');

    const hardQuestions = questions.filter((q) => q.difficulty.toLowerCase()==='hard');
    
    const easySolved = easyQuestions.filter((q) => solvedQuestions.includes(q.id)).length;

     const mediumSolved = mediumQuestions.filter((q) => solvedQuestions.includes(q.id)).length;

     const hardSolved = hardQuestions.filter((q) => solvedQuestions.includes(q.id)).length;

     const easyProgress = Math.round((easySolved/easyQuestions.length)*100);

     const mediumProgress = Math.round((mediumSolved/mediumQuestions.length)*100);

     const hardProgress = Math.round((hardSolved/hardQuestions.length)*100);

     const easyStats = {
        solved:easySolved,
        total:easyQuestions.length,
        progress:easyProgress
     }

      const mediumStats = {
        solved:mediumSolved,
        total:mediumQuestions.length,
        progress:mediumProgress
     }

      const hardStats = {
        solved:hardSolved,
        total:hardQuestions.length,
        progress:hardProgress
     }

     const totalSolved = solvedQuestions.length;
     const totalQuestions =questions.length;

     const progress = Math.round((totalSolved/totalQuestions)*100);
  return (
    <div className='container mt-4'>
        <h2>Analytics</h2>
        <div className="card shadow-sm">
        <div className="card-body">
            <h4 className="mb-4">
                Overall Progress
            </h4>
            <div className="progress mb-3" style={{ height: "18px" }}>
                <div
                    className="progress-bar bg-primary"
                    style={{ width: `${progress}%` }}
                >{progress}%
                </div>
            </div>
            {
                totalSolved === 0 ? (
                <p className="text-muted">
                    start solving questions to track your progress 
                    </p>
                ) : (
                <p className="text-muted mb-0">
                    {totalSolved} of {totalQuestions} questions solved</p>
                )
            }
                </div>
            </div>

    <h4 className="mt-5 mb-3">
    Difficulty Breakdown
    </h4>
    <div className="row g-4">

        <div className="col-md-4">
            <ProgressCard
                title="Easy"
                {...easyStats}
                color="success"
            />
        </div>


        <div className="col-md-4">
            <ProgressCard
                title="Medium"
                {...mediumStats}
                color="warning"
            />
        </div>

        <div className="col-md-4">
            <ProgressCard
                title="Hard"
                {...hardStats}
                color="danger"
            />
        </div>

</div>
</div>
    )
}
