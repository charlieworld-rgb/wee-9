'use client'

// needs to be the first thing in the file
// can only use single or double quotes
// if you import a server component into a client component, that server component (instance) becomes a client one
import {useState} from "react"

export default function Client() {
    const [count, setCount] = useState(0)
    
      const [comment,setComment] = useState("");


     async function handleSubmit(event){
        event.preventDefault()
        // const res = await 
        // fetch ('https://week-7-ass.onrender.com',{
            
        //     headers : {
        //         "Content-Type":
        //         "application/json"
        //     },
        //         method:"POST",
        //         body: 
        //     JSON.stringify({comment:comment}),

         
        // })

     }
        function handleInputChange(event){
        setComment(event.target.value);
    }    
    

    console.log(`Hellooo..... I'm on the client!`)
    return (

        <div>
            I am the client component - you can click on my buttons!
            <p>{count}</p>
            <button onClick={() => setCount(count + 1)}>+1</button>

        </div>
    
    )
}


  
        
    


// <div>
    //     <form onSubmit={handleSubmit}>
    //     <label htmlFor="comment"> user comments here  </label>
    //     <input
    //      type="text"
    //      id="comment"
    //      name="name" 
    //     value={comment} 
    //     onChange={handleInputChange} />
    //     <p>current value is:{comment}</p>
    //     <p>submit works ,my redirect isn't</p>
    //     <p>check out posts page to see you vauled comment posted</p>
    //     <button type="submit">Submit</button>
    //     </form>
     //   </div>