import { useContext } from "react";
import { questionContext } from '../context/QuestionContext'
import questions from "../data/questions";
import StatCard from "../components/StatCard";

export default function Dashboard() {
    const {
        bookmarkedQuestions,
        solvedQuestions,
    } = useContext(questionContext);

    const totalSolved = solvedQuestions.length;

    const totalBookmarks = bookmarkedQuestions.length;

    const totalQuestions = questions.length;

    const progress =
        totalQuestions === 0
            ? 0
            : Math.round((totalSolved / totalQuestions) * 100);

    const remainingQuestions = totalQuestions - totalSolved;

    const bookmarkedList = questions
        .filter((question) => bookmarkedQuestions.includes(question.id))
        .slice(0, 3);

    return (
        <div className="container mt-4">
            <h2>Dashboard</h2>
            <p className="text-muted">
                Monitor your interview preparation.
            </p>

            <div className="row g-4">

                <div className="col-md-3">
                    <StatCard
                        title="Total Questions"
                        value={totalQuestions}
                        icon="bi-journal-code"
                        color="primary"
                    />
                </div>
                <div className="col-md-3">
                    <StatCard
                        title="Bookmarked"
                        value={totalBookmarks}
                        icon="bi bi-bookmark-star-fill" color="warning"
                    />
                </div>
                <div className="col-md-3">
                    <StatCard
                        title="Solved"
                        value={totalSolved}
                        icon="bi bi-check-circle-fill"
                        color="success"
                    />
                </div>
                <div className="col-md-3">
                    <StatCard
                        title="Progress"
                        value={`${progress}%`}
                        icon="bi bi-graph-up"
                        color="info"
                    />
                </div>
            </div>
            <div className="row mt-5">

                <div className="col-md-7">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h4 className="mb-4">
                                Overall Progress
                            </h4>

                            <div className="progress mb-3" style={{ height: "18px" }}>
                                <div
                                    className="progress-bar"
                                    style={{ width: `${progress}%` }}
                                >
                                    {progress}%
                                </div>
                            </div>

                            <p className="mb-1">
                                <strong>{totalSolved}</strong> of{" "}
                                <strong>{totalQuestions}</strong> questions solved.
                            </p>

                            <p className="text-muted mb-0">
                                {remainingQuestions} questions remaining.
                            </p>

                        </div>

                    </div>

                </div>

                <div className="col-md-5">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h4 className="mb-3">
                                Continue Learning
                            </h4>

                            {
                                bookmarkedList.length === 0 ? (

                                    <p className="text-muted mb-0">
                                        Bookmark a few questions to see them here.
                                    </p>

                                ) : (

                                    bookmarkedList.map((question) => (

                                        <div
                                            key={question.id}
                                            className="d-flex justify-content-between align-items-center border-bottom py-2"
                                        >

                                            <span>{question.title}</span>

                                            <span
                                                className={`badge text-bg-${question.difficulty === "Easy"
                                                    ? "success"
                                                    : question.difficulty === "Medium"
                                                        ? "warning"
                                                        : "danger"
                                                    }`}
                                            >
                                                {question.difficulty}
                                            </span>

                                        </div>

                                    ))

                                )
                            }

                        </div>

                    </div>

                </div>

            </div>
        </div>)
}
