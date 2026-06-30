import './Filter.css'
export default function Filter(
    {
    topic,
    setTopic,
    difficulty,
    setDifficulty,
    topics,
    resetFilters,
}
) {
  return (

    <div className="d-flex gap-3 align-items-center" >
        <select className="form-select w-auto"
        value={topic}
        onChange={(e)=>setTopic(e.target.value)}>
            <option value="">All Topics</option>
            {
            topics.map((topic) => 
                <option key={topic}
                value={topic}>
                    {topic}
                </option>
            )}
        </select>

         <select className="form-select w-auto"
          value={difficulty}
        onChange={(e)=>setDifficulty(e.target.value)}
         >            
            <option value=''>All Difficulties</option>
            <option value='Easy'>Easy</option>
            <option value='Medium'>Medium</option>
            <option value='Hard'>Hard</option>
        </select>

        <button
            className="btn reset-btn"
            onClick={resetFilters}
        >
         <i className="bi bi-arrow-counterclockwise me-2"></i>
            Reset
        </button>    

        </div>

)
}
