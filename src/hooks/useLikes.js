import { useState } from "react"

/*
    Custom Hooks - reusable functions for our REact application that utilize React hooks
    - conventionally, must start with the word "use"
    - custom hooks allow us to share logic across our components
    - custom hooks do NOT share state itself
    - custom hooks can have parameters like a typical function
*/
const useLikes = (initialValue) => {

    // custom hook utilizes our useState hook 
    const [likes, setLikes] = useState(initialValue || 0)

    const like = () => {
        setLikes(likes + 1)
    }

    const dislike = () => {
        if (likes >= 1) {
            setLikes(likes -1)
        }
    }

    // need to return things you need access to from the hooksuch as state and functions
    return {likes, like, dislike}
}

export default useLikes