
import {useRef} from "react"

const Dynamic = () => {

     const number = useRef(0)
    const handleCount = ()=>{

       
        number.current++
        alert(number.current++)

    }
    return (

        <>
            <h1>use Ref</h1>

            <button onClick = {handleCount}>cick</button>
        </>

    )
}

export default Dynamic