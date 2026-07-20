import {useState} from "react";

import VerificationForm from "./component/Verify";
import VerificationList from "./component/status";


function App(){

  const [name,setName] = useState("");

  const [users,setUsers] = useState([]);



  function addVerification(){

    if(name !== ""){

      setUsers([
        ...users,
        name
      ]);

      setName("");

    }

  }



  return(

    <div>

      <h1>
        User Verification System
      </h1>


      <VerificationForm

        name={name}

        setName={setName}

        addVerification={addVerification}

      />


      <VerificationList

        users={users}

      />


    </div>

  )

}


export default App;