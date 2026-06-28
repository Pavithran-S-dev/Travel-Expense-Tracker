// React Dependencies
import React, { useState } from 'react'

// Marerial UI Dependencies
import Button from '@mui/material/Button'


// React Router Dependencies
import { useNavigate } from 'react-router-dom'
import { capitalize } from '@mui/material';



function username() {

  const navigate = useNavigate();

  const number = Number(JSON.parse(localStorage.getItem("count")));

  const [names, setNames] = useState("");
  const inputs = [];


  for (let i = 0; i < number; i++) {
    inputs.push(
      <div className='name-container' key={i}>
        <h6 key={i}>
          <label className='name-heading'
          style={{display:'block'}}
          >Person {i+1}'s Name :
                  <input
            id={i}
            index={i}
            type='text'
            autoComplete='off'
            autoCapitalize=''
            value={names[i] || ""}
            placeholder={"Enter the Name "}
             style={{display:'block'}}
            onChange={(e) => {
              const name = [...names];
              name[i] = e.target.value;
              setNames(name);
            }}
          />
          </label>
        </h6>
      </div>
    );
  }

  function btnNext() {
    localStorage.setItem("names", JSON.stringify(names));

    if (names.length === number &&
      names.every((name) => name !== undefined && name !== "" && name !== Number && name !== null)) {
      navigate('/form');
    }
    else {
      alert("Fill the Form Properly with names only")
    }
  }

  function btnBack() {
    localStorage.clear("count");
    navigate('/');
    setNames("");
  }

  return (
    <>

      <div id='mainName-container' style={{marginTop:"25px"}}>

        {inputs}

        <div className="btn-name">

          <Button variant='outlined' className='btn-back'
            onClick={btnBack}
          >Back</Button>

          <Button variant='contained'
            className='btn-next'
            onClick={btnNext}
          >Next</Button>

        </div>
      </div>

    </>
  )
}

export default username;