import { useState } from "react"
import useLikes from "../hooks/useLikes"

const Comment = ({initialLikes}) => {

    // const [likes, setLikes] = useState(0)

    const {likes, like, dislike} = useLikes(initialLikes)

  return (
    <>
        <h5>Comment</h5>
        <p> Likes: {likes}</p>
        <button onClick={like}>Like</button>
        <button onClick={dislike}>Dislike</button>
    </>
  )
}

export default Comment