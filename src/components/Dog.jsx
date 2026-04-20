import useFetch from "../hooks/useFetch"

const Dog = () => {

    const {data} = useFetch("https://dog.ceo/api/breeds/image/random")
  return (
    <>
        <h2>Dogs</h2>
        {/* our default state is null, only show dog when we successfully get data (might need to remove strict movd if API is calling twice) */}
        {data && <img src={data.message} width={600}/>}
    </>
  )
}

export default Dog