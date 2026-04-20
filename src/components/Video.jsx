import useLikes from "../hooks/useLikes"
import useToggle from "../hooks/useToggle"


const Video = () => {

    const {value: isPlaying, toggle} = useToggle(true)
    const {likes, like} = useLikes()

  return (
    <>
        <h2>My Video</h2>
        <h2>{isPlaying? "NOW PLAYING: VIDEO" : "VIDEO IS PAUSED"}</h2>
        <button onClick={toggle}>{isPlaying? "PAUSE" : "PLAY"}</button>
        <h4>Likes: {likes}</h4>
        <button onClick={like}>Like</button>
    </>
  )
}

export default Video