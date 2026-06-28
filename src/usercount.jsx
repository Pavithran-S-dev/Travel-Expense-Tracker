// React Dependencies
import React, { useEffect, useState } from 'react'

// Marerial UI Dependencies
import Button from '@mui/material/Button'


// React Router Dependencies 
import { useNavigate } from 'react-router-dom'



function usercount() {

  const navigate = useNavigate();

  const [count, setCount] = useState("");

  const [savecount, setsavecount] = useState(() => {
    const savedCount = localStorage.getItem("count");
    return savedCount ? JSON.parse(savedCount) : ("")
  })
  const [savename, setsavename] = useState(() => {
    const savedName = localStorage.getItem("names");
    return savedName ? JSON.parse(savedName) : ("")
  })

  useEffect(() => {
    if (savecount.length > 0 && savename.length > 0) {
      navigate("/form", { replace: true });
    }
    else if (savecount.length > 0 && savename.length == 0) {
      navigate("/username", { replace: true });
    }
    else {
      navigate("/", { replace: true });
    }
  }, []);


  function btnNext() {
    if (count > 0 && count <= 10) {
      localStorage.setItem("count", JSON.stringify(count));
      navigate("/username");
    }
    else if (count > 10) {
      alert("Enter 1 to 10 only");
      setCount("");
    }
    else if (count == 0) {
      alert("Enter 1 to 10 only");
      setCount("");
    }
    else {
      alert("Fill the Form")
    }
  }

  return (

    <>

      <div className="count-container">
        <h6>
          <label htmlFor="count"
            style={{ display: 'block' }}>No.of Persons :
            <input type="number" name='count'
              id="count"
              onChange={(event) => { setCount(event.target.value) }}
              value={count}
              style={{ display: 'block' }}
              placeholder='0 to 10' />
          </label>

        </h6>

      </div>
      <div className='btn-count'>

        <Button className='btn-next'
          onClick={btnNext}
          variant='contained'
        >Next</Button>
      </div>
    </>

  )
}

export default usercount;