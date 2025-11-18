
const Myfirstcomponent = () => {

    // let a = 12;
    // let b = 17;


    // function add(){
    //     return (a+b);
    // }



    let isloggedIn = true;


   function check(){
     if(isloggedIn){
        return <h1>Welcome back user</h1>
    }

    return <h1>please login</h1>
   }


   




    return (
        <>
         {/* <h1>{add()}</h1> */}

         <div>{check()}</div>
        </>
    )
}

export default Myfirstcomponent;















