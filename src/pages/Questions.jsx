import {useState} from 'react'

import questions from "../data/questions"
import QuestionCard from "../components/QuestionCard"
import SearchBar from "../components/SearchBar"
import Filter from "../components/Filter"


export default function Questions() {

    const [search,setSearch] = useState('');
    const [topic,setTopic] = useState('');
    const [difficulty,setDifficulty] = useState('');

    const resetFilters = () => {
        setSearch('');
        setTopic('');
        setDifficulty('');
    }
    const filteredQuestions = questions.filter(
        (question) => 
            (question.title.toLowerCase().includes(search.toLowerCase()))
             && 
            (topic==='' || question.topic===topic)
            &&
            (difficulty===''|| question.difficulty===difficulty)
    );

    const topics = [...new Set(questions.map((q)=>q.topic))];


  return (
    <div className="container mt-4">
    <h2>Question Bank</h2>
    <p>
    Track your interview preparation and monitor your progress.
    </p>
    <SearchBar search={search} setSearch={setSearch }/>
    <div className='my-3'>
    <Filter  
    topic={topic}
     setTopic={ setTopic}
     difficulty={difficulty}
     setDifficulty={setDifficulty}
     topics={topics}
     resetFilters={resetFilters}
    /> 
    </div>
   
    {
            filteredQuestions.length === 0 ? (
        <h5 className="text-center mt-5 text-muted">
            No questions found.
        </h5>
            
    ) : (
        filteredQuestions.map((question) => (
            <QuestionCard
                key={question.id}
                question={question}
            />
        ))
        )
    }
    </div>
  )
}
