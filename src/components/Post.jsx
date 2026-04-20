import { useState } from "react"
import Comment from "./Comment"
import useLikes from "../hooks/useLikes"

const Post = () => {

    // const [likes, setLikes] = useState(0)

    // const dislike = () => {
    //     if (likes >= 1) {
    //         setLikes(likes - 1)
    //     }
    // }

    const {likes, like, dislike} = useLikes(10)

    return (
        <>
            <h3>Post</h3>
            <p>Likes: {likes}</p>
            <button onClick = {like}>Like</button>
            <button onClick={dislike}>Dislike</button>
            <Comment />
            <Comment initialLikes={30}/>
            <Comment initialLikes={12}/>
        </>
    )
}

export default Post