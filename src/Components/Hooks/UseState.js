// import React from 'react'

// const Example = () => {


//     let data = "xyz"

//     function change(){
//         data = "abc"
//         console.log(data)
//     }

//   return (
//     <div>
//         <h1>{data}</h1>
//         <button onClick={change}>click</button>
//     </div>
//   )
// }

// export default Example





import React, { useState } from 'react'

const UseState = () => {

    const [Data, setData] = useState("xyz")
    const [number, setnumber] = useState(0)

  return (
    <div>
        <h1>{Data}</h1>
        <button onClick={()=> setData("abc")}>click</button>


        <br></br>

        <h1>{number}</h1>
        <button onClick={()=> setnumber(number+1)}>click</button>
    </div>
  )
}

export default UseState




// import React, { useState } from 'react'

// const UseState = () => {

//   const [task, settask] = useState(["read book", "play game", "watch movie"])



//   return (
//     <div>
//       <h1>
//         <ol>
//           {task.map((singletask, index) => (
//             <li key={index}>{singletask}</li>
//           ))}
//         </ol>
//       </h1>

      
//     </div>
//   )
// }

// export default UseState