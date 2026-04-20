import useFetch from "../hooks/useFetch"

const Users = () => {

     const {data} = useFetch("https://jsonplaceholder.typicode.com/users")
     
  return (
    <>
        <h2>Users</h2>
        {data && data.map((user) => 
            <div key={user.id}>
                <h3>User: {user.name}</h3>
                <p>Username: {user.username}</p>
                <p>Email: {user.email}</p>
                <p>Address: {user.address.street} {user.address.suite} {user.address.city}, {user.address.zipcode}</p>
                <p>Phone: {user.phone}</p>
                <p>Website: {user.website}</p>
                <p>Company Name: {user.company.name}</p>
                <p>Company Catchphrase: {user.company.catchPhrase}</p>
                <p>Company BS: {user.bs}</p>
            </div>
            )
        } 
    </>
  )
}

export default Users