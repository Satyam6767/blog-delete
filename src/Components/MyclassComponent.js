import { Component } from "react";


class MyclassComponent extends Component{

    // componentDidMount(){
    //     console.log("Component mounted")
    // }


    state={
        data:"123"
    }

    componentDidUpdate(){
        console.log("text updated")
    }


     changetext = () =>{
        this.setState({data:"321"})
    }



    render(){
        return (
            <>
            <h1>{this.state.data}</h1>
            <button onClick={this.changetext}>click</button>
            </>
        )
    }
}


export default MyclassComponent;