import React from "react"
import ReactDOM from "react-dom/client"
import Header from "./src/component/header.js"
import Body from "./src/component/body.js"



function Main(){


    return(

        <div id="first">

            <Header/>

            <Body/>


        </div>
    )
}

const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<Main/>)

