// React Dependencies
import React, { createContext, useState, useEffect } from 'react'

// Marerial UI Dependencies
import Button from '@mui/material/Button'

// React Components
import Header from './header.jsx'
import Footer from './footer.jsx'
import Table from './table.jsx'

// React Router Dependencies
import { useNavigate } from 'react-router-dom'


export const currentData = createContext();



function form() {

  const navigate = useNavigate();
  const person = JSON.parse(localStorage.getItem("names")) || [];

  const personOption = [];

  for (let i = 0; i < person.length; i++) {
    personOption.push(
      <option key={i}
        style={{ textTransform: "capitalize" }}
      >{person[i]}</option>
    )
  }

  const [bill, setBill] = useState('');
  const [reason, setReason] = useState('');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');

  const [data, setData] = useState([]);


  const [editData, setEditData] = useState(() => {
    const saved = localStorage.getItem("editData");
    return saved ? JSON.parse(saved) :
      [{
        amount: '',
        type: '',
        name: '',
        note: '',
      }];
  })

  useEffect(() => {
    if (editData.length > 0) {
      setBill(editData[0].amount)
      setReason(editData[0].type)
      setName(editData[0].name)
      setNote(editData[0].note)
    }
  }, []);

  function btnSubmit() {
    if (bill !== "" && reason !== "" && name !== "" && bill !== null && reason !== null && name !== null) {
      const cellData = {
        amount: bill,
        type: reason,
        name: name,
        note: note,
        date: new Intl.DateTimeFormat('en-GB').format(),
        time: new Date().toLocaleTimeString(),
      };
      const oldData = JSON.parse(localStorage.getItem("cell")) || [];
      const newData = [...oldData, cellData];
      localStorage.setItem("cell", JSON.stringify(newData));

      setData(newData);
      setBill("");
      setReason("");
      setName("");
      setNote("");
      setEditData(localStorage.removeItem("editData"));
    }

    else {
      alert("Fill the Required field");
    }
  }

function btnChart(){
  const check =JSON.parse(localStorage.getItem("cell")) || 0;
  if(check.length > 0){
    navigate("/piechart")
  }
  else{
    navigate("/chartError")
  }
}

  return (
    <>

      <div className='main-form'>

        <div className='form-container'>

          <h6>
            <label htmlFor='amount' style={{display:'block'}}>Bill Amount :
              <input type='number'
                id='amount'
                value={bill}
                placeholder='Enter Amount *'
                onChange={(e) => { setBill(e.target.value) }}
                style={{display:'block'}}
              />
            </label>
          </h6>

          <h6>
            <label htmlFor='reason' style={{display:'block'}}>Spend For :
              <input type='text'
                id='reason'
                value={reason}
                list='type'
                placeholder='Select Reason *'
                onChange={(e) => { setReason(e.target.value) }}
                style={{display:'block'}}
              />

              <datalist id="type">
                <option>Food</option>
                <option>Refreshments</option>
                <option>Drinks</option>
                <option>Accommodation</option>
                <option>Transportation</option>
                <option>Others</option>
              </datalist>
            </label>
          </h6>

          <h6>
            <label htmlFor='personname' style={{display:'block'}}>Spend By :
              <input type='text'
                id='personname'
                value={name}
                placeholder='Select Person *'
                onChange={(e) => { setName(e.target.value) }}
                style={{display:'block'}}
                list='person'
              />
            </label>

            <datalist id='person'>
              {personOption}
            </datalist>

          </h6>

          <h6>
            <label htmlFor='note' style={{display:'block'}}>Land Mark :
              <input type='text'
                id='note'
                value={note}
                maxLength={30}
                placeholder='Remark the place'
                onChange={(e) => { setNote(e.target.value) }}
                style={{display:'block'}}
              />
            </label>
          </h6>

        </div>
        <div className="button-container">
          <Button
            variant='contained'
            className='btn-submit'
            onClick={btnSubmit}
          >Submit</Button>
          <Button
            variant='text'
            id='btn-chart'
            onClick={btnChart}
          >View Chart</Button>
        </div>
      </div>


      <currentData.Provider value={data}>
        <Table />
      </currentData.Provider>

    </>
  );
};

export default form;