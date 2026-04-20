import useForm from "../hooks/useForm";

const AdvancedUserForm = () => {
  const { formData, handleChange, handleSubmit } = useForm({
    firstName: "",
    lastName: "",
    email: "",
    occupation: "",
    bio: "",
  });

  return (
    <>
      <h2>Advanced User Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>First Name: </label>
          <input name="firstName" value={formData.firstName} type="text" onChange={handleChange}/>
        </div>
        <div>
          <label>Last Name: </label>
          <input name="lastName" value={formData.lastName} onChange={handleChange} type="text" />
        </div>
        <div>
          <label>Email: </label>
          <input name="email" value={formData.email} onChange={handleChange} type="text" />
        </div>
        <div>
          <label>Occupation: </label>
          <select name="occupation" onChange={handleChange} value={formData.occupation}>
            <option value="">Select an occupation</option>
            <option value="front-end-developer">Front-End Developer</option>
            <option value="back-end-developer">Back-End Developer</option>
            <option value="full-stack-developer">Full Stack Developer</option>
          </select>
        </div>

        <div>
          <label>Short Bio: </label>
          <textarea name="bio" value={formData.bio} onChange={handleChange}></textarea>
        </div>
        <button>Save User</button>
      </form>
    </>
  );
};

export default AdvancedUserForm;
