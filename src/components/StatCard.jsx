
export default function StatCard(
    {
        title,
        icon,
        value,
        color
    }
) {
  return (

   <div className="card shadow-sm text-center h-100">
    <div className="card-body">

        <i className={` ${icon} fs-1 text-${color}`}></i>

        <h6 className="text-muted mt-3">
            {title}
        </h6>

        <h2 className="fw-bold">
            {value}
        </h2>

    </div>
</div>
     )
}
