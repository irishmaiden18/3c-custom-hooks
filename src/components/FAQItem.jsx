import { useState } from "react"
import useToggle from "../hooks/useToggle"

const FAQItem = ({question, answer}) => {

    // const [isOpen, setIsOpen] = useState(false)

    // can alias the name of variables/functions with :
    // value is now isOpen for our component
    const {value : isOpen, toggle} = useToggle(false)

    return (
        <>
            <h3>Question: {question}</h3>
            {isOpen && <p> - {answer}</p>}
            <button onClick={toggle}>{isOpen ? "Hide Answer" : "Show Answer"}</button>
        </>
    )
}

export default FAQItem