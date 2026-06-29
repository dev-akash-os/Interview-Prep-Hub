

export default function QuestionCard({question}) {
    const badgeColor = {
    Easy: "success",
    Medium: "warning",
    Hard: "danger"
};
  return (
    <div className="card question-card mb-4">
    <div className="card-header d-flex justify-content-between align-items-center">

        <div className="d-flex align-items-center gap-2">
            <input
                type="checkbox"
                className="form-check-input me-2"
            />
            <h5 className="mb-0">{question.title}</h5>
        </div>

        <div className="d-flex align-items-center gap-3">
            <span className={`badge text-bg-${badgeColor[question.difficulty]}`}>{question.difficulty}</span>
          <button className="btn btn-sm btn-light">
    <i className="bi bi-bookmark-star"></i>
</button>
        </div>

    </div>

    <div className="card-body">

        <p className="text-muted mb-4">
            {question.topic} • {question.platform}
        </p>

        <div className="d-flex justify-content-between align-items-center">

           <a
            href={question.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
             >
            Solve Problem
          </a>
            <button className="btn btn-outline-success">
                Mark Solved
            </button>

        </div>

    </div>
</div>

  )
}
