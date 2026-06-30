
export default function ProgressCard(
    {
        title,
        solved,
        total,
        progress,
        color
    }
) {
  return (
        <div className="card shadow-sm h-100">
            <div className="card-body">

                <div className="d-flex justify-content-between">
                    <h5>{title}</h5>
                    <span className={`text-${color} fw-bold`}>
                        {progress}%
                    </span>
                </div>

                <p className="text-muted">
                    {solved} / {total} solved
                </p>

                <div
                    className="progress mt-3"
                    style={{ height: "10px" }}
                >
                    <div
                        className={`progress-bar bg-${color}`}
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>

            </div>
        </div>
    )
}
  

