function VerificationList({users}){

  return(
    <div>

      <h2>
        Verified Users
      </h2>


      <ul>

        {
          users.map((user,index)=>(

            <li key={index}>
              {user} ✅
            </li>

          ))
        }

      </ul>


    </div>
  )

}


export default VerificationList;