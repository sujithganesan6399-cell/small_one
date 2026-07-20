function VerificationForm({name, setName, addVerification}) {

  return (
    <div>

      <input
        type="text"
        placeholder="Enter user name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />


      <button onClick={addVerification}>
        Verify
      </button>

    </div>
  )
}


export default VerificationForm;