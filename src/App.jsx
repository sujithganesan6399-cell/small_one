import {useState} from "react";

import VerificationForm from "./component/verify.jsx";
import Status from "./component/status.jsx";


function App(){

  const [name,setName] = useState("");

  const [message,setMessage] = useState(
    "Not Verified"
  );


  function verifyUser(){

    if(name !== ""){

      setMessage(
        "User Verified Successfully ✅"
      );

    }
    else{

      setMessage(
        "Please enter your name"
      );

    }

  }


  return(

    <div>

      <h1>
        User Verification
      </h1>


      <VerificationForm

        name={name}

        setName={setName}

        verifyUser={verifyUser}

      />


      <Status
        message={message}
      />


    </div>

  )

}


export default App;