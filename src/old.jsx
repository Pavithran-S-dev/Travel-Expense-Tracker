



function form() {






useEffect(()=>{
  localStorage.setItem("cellDetail",JSON.stringify(cellDetail));
},[cell]);

  const cellDetail = cell;



  return (
    <>
      <Header />
      <div className='form-container'>
        <label htmlFor='amount'>Bill Amount :</label>
        <input type='number'
          id='amount'
          value={bill}
          placeholder='Enter Amount *'
          onChange={(e) => { setBill(e.target.value) }}
        />
        <br />
        <label htmlFor='reason'>Spend For : </label>
        <input type='text'
          id='reason'
          value={reason}
          list='type'
          placeholder='Select Reason *'
          onChange={(e) => { setReason(e.target.value) }}
        />
        <datalist id="type">
          <option>Food</option>
          <option>Refreshments</option>
          <option>Drinks</option>
          <option>Accommodation</option>
          <option>Transportation</option>
          <option>Others</option>
        </datalist>

        <br />
        <label htmlFor='personname'>Spend By :</label>
        <input type='text'
          id='personname'
          value={name}
          placeholder='Select Person *'
          onChange={(e) => { setName(e.target.value) }}
          list='person'
        />
        <datalist id='person'>
          {personOption}
        </datalist>
        <br />
        <label htmlFor='note'>Land Mark :</label>
        <input type='text'
          id='note'
          value={note}
          maxLength={30}
          placeholder='Remark the place'
          onChange={(e) => { setNote(e.target.value) }}
        />
        <br />
        <Button
          variant='contained'
          className='btn-submit'
          onClick={btnSubmit}
        >Submit</Button>
      </div>

      <Table />

      <Footer />
    </>
  )
}

export default form;