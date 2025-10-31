const Form = ({ name, age, city }) => {

    return (
        <div className="form">
            <h3>Your Name is: {name}</h3>
            <h3>Your Age is: {age}</h3>
            <h3>Your city is: {city}</h3>
        </div>
    )
}

export default Form