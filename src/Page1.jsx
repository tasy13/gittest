import { useNavigate } from 'react-router-dom'

 const Page1=()=> {
    const navigate =  useNavigate()
function myf(){

  navigate("/page2" , {
    state : {username: "Tasneem"}
  })
    }
  return (
    <>
    <div>Page1</div>
    <button onClick={myf}>Click me</button>
    </>

  )

}

export default Page1
