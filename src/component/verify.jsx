function VerificationForm({name, setName, verifyUser}) {

  return (
    <div>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />


      <button onClick={verifyUser}>
        Verify
      </button>

    </div>
  )
}


export default VerificationForm;