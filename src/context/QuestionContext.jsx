import { createContext,useState,useEffect } from "react"

export const questionContext= createContext();
export  function QuestionProvider({children}) {

    const [bookmarkedQuestions,setBookmarkedQuestions] = useState(()=>{
        const saved = localStorage.getItem('bookmarks');
        return saved ? JSON.parse(saved):[];
    });

    const [solvedQuestions,setSolvedQuestions] = useState(() => {
        const saved = localStorage.getItem('solved');
        return saved ? JSON.parse(saved):[];
    });

    const toggleBookmark = (id) =>{
        setBookmarkedQuestions((prev) =>{
         return  prev.includes(id) 
           ? prev.filter((curr) => curr!==id)
           : [...prev,id]
        } 
        );
    }
     const toggleSolved = (id) =>{
        setSolvedQuestions((prev) =>{
          return prev.includes(id) 
           ? prev.filter((curr) => curr!==id)
           : [...prev,id]
        } 
        );
    }

    const [darkTheme,setDarkTheme] = useState(false);

    const toggleTheme =() =>{
        setDarkTheme((prev) => !prev);
    }

    useEffect(() => {
        localStorage.setItem('bookmarks',JSON.stringify(bookmarkedQuestions))
    },[bookmarkedQuestions])

    useEffect(() => {
        localStorage.setItem('solved',JSON.stringify(solvedQuestions))
    },[solvedQuestions])

    useEffect(() => {
        document.body.setAttribute(
            "data-bs-theme",
            darkTheme ? "dark" : "light"
        );
    }, [darkTheme]);

    useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(darkTheme));
    }, [darkTheme]);


  return (
    <questionContext.Provider
    value={
        {
            bookmarkedQuestions,
            toggleBookmark,
            solvedQuestions,
            toggleSolved,
            toggleTheme
        }
        }>
        {children}
    </questionContext.Provider>
)

}
