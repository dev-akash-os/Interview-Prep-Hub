import { useContext } from "react"
import { questionContext } from "../context/QuestionContext"
import questions from '../data/questions'
import QuestionCard from "../components/QuestionCard";

export default function Bookmarks() {
    const {
        bookmarkedQuestions
    } = useContext(questionContext);

    const bookmarked = questions
        .filter((question) =>
            bookmarkedQuestions.includes(question.id)
        );
    return (
        <div className="container mt-4">
            {
                bookmarked.length === 0 ? (
                    <div className="text-center mt-5">
                        <h4> No bookmarked questions yet.
                        </h4>
                        <p className="text-muted">
                            Bookmark questions from the Questions page to see them here.
                        </p>
                    </div>
                ) : (
                    bookmarked.map((question) =>
                        <QuestionCard
                            question={question}
                            key={question.id} />
                    )
                )
            }
        </div>
    )
}
