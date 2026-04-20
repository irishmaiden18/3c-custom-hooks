import Dog from "./components/Dog"
import FAQItem from "./components/FAQItem"
import Post from "./components/Post"
import UserForm from "./components/UserForm"
import Users from "./components/Users"
import Video from "./components/Video"


function App() {
  

  return (
    <>
      <h1>3C - Custom Hooks</h1>
      {/* <Post/> */}
      {/* <FAQItem question={"What is React?"} answer={"The best JS front-end Framework"}/>
      <FAQItem question={"Why use React?"} answer={"Easy to learn and improves performance!"}/>
      <Video/> */}
      {/* <UserForm />
      <AdvancedUserForm /> */}
      {/* 
      
      useFetch()
      Write a custom hook called useFetch that will make an API call.
      The hook should take in the necessary URL as a parameter
      You should be able to call the hook inside a component in order to make an API call and then display the data from the response

      // https://dog.ceo/dog-api/ (display the dog) - DogComponent
      // https://jsonplaceholder.typicode.com/users (display all users) - UsersComponent
      
      
      
      */}

      <Dog/>
      <Users/>
    </>
  )
}

export default App
