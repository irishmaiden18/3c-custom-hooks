import useForm from "../hooks/useForm";

const UserForm = () => {

    // setting up our useForm hook with a defualt object and calling the necessary functions
    const {formData, handleChange, handleSubmit} = useForm({
        username: "",
        email: ""
    })

    return (
        <>
        <h2>User Form</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <label>Username: </label>
                <input 
                    name="username"
                    type="text"
                    value={formData.username}
                    onChange={handleChange}
                />
            </div>
            <div>
                <label>Email: </label>
                <input 
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                />
            </div>
            <button>Submit</button>
        </form>
        </>
    );
};

export default UserForm;