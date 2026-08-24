import { useLocation, useNavigate } from "react-router-dom"
const Page2 = () => {
    const location = useLocation()
const nav = useNavigate()
    function myf(){
nav (-1)
    }
  return (
    <>
    <div>Page2</div>
    <p>welcome {location.state.user}</p>
    <button onClick={myf}>go back</button>
    </>
  )
}

export default Page2