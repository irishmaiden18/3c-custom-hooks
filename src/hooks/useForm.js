import { useState } from "react"

// for our useForm hook, set up your formData object as a state variable as well as your handleChange and handleSubmit functions
// you can pass in a default object to useForm()

const useForm = (defaultObject) => {

    const [formData, setFormData] = useState(defaultObject || null)

    const handleChange = (event) => {

        const {name, value} = event.target

        const updatedFormData = {
            ...formData, 
            [name]: value
        }

        setFormData(updatedFormData)
    }

    const handleSubmit = (event) => {

        event.preventDefault()

        alert(JSON.stringify(formData))

        setFormData(defaultObject)
    }

    return {formData, handleChange, handleSubmit}
}

export default useForm