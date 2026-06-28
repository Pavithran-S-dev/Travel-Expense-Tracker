// React Dependencies
import React, { createContext, useContext, useEffect, useState } from 'react'
import { currentData } from './form'

// Marerial UI Dependencies
import Button from '@mui/material/Button'
import EditIcon from '@mui/icons-material/EditSquare'
import DeleteIcon from '@mui/icons-material/DeleteForeverOutlined'

// React Router Dependencies
import { useNavigate } from 'react-router-dom'



function table() {

     const data = useContext(currentData);

     const navigate = useNavigate();

     const [cell, setCell] = useState([]);

     const head = (JSON.parse(localStorage.getItem("count")));

     useEffect(() => {
          const savedData = JSON.parse(localStorage.getItem("cell")) || [];
          setCell(savedData);
     }, [data]);

     let total = 0;

     for (let i = 0; i < cell.length; i++) {
          let numAmount = Number(cell[i].amount)
          total += numAmount;
     }

     const [num, setNum] = useState();
     const [edit, setEdit] = useState();
     const [del, setDel] = useState();
     const [clear, setClear] = useState();

     function checkingEdit(index) {
          setNum(index);
          setEdit(true);
     }

     function checkingDel(index) {
          setNum(index);
          setDel(true);
     }

     function btnEdit(num) {

          const oldData = cell.filter((list, i) => (i !== num));
          localStorage.removeItem("cell");
          localStorage.setItem("cell", JSON.stringify(oldData));

          const editData = cell.filter((list, i) => (i == num));
          localStorage.setItem("editData", JSON.stringify(editData));
          navigate(0);
     }

     function btnDel(num) {
          const newrow = cell.filter((list, i) => (i !== num));
          localStorage.removeItem("cell");
          localStorage.setItem("cell", JSON.stringify(newrow));
          setCell(newrow);
          navigate(0);
     }

     function clearall() {
          localStorage.clear("cell");
          localStorage.clear("count");
          localStorage.clear("names");
          localStorage.clear("editData");
          navigate('/');
     }

     if (cell.length > 0) {
          return (
               <>
                    <div className='table-container'>
                         <table>
                              <thead>
                                   <tr className='thead'>
                                        <td className='sno'>S.No</td>
                                        <td>Date</td>
                                        <td>Time</td>
                                        <td>Amount</td>
                                        <td>Spend For</td>
                                        <td>Spend By</td>
                                        <td>Description</td>
                                        <td>Edit / Delete</td>
                                   </tr>
                              </thead>

                              <tbody>
                                   {cell.map((item, index) => (
                                        <tr key={index} className='tbody'>
                                             <td className='sno'>{index + 1}</td>
                                             <td>{item.date}</td>
                                             <td>{item.time}</td>
                                             <td>₹ {item.amount}</td>
                                             <td>{item.type}</td>
                                             <td style={{ textTransform: "capitalize" }}>{item.name}</td>
                                             <td style={{ textTransform: "capitalize" }}>{item.note}</td>
                                             <td>
                                                  <Button className='btnEdit' onClick={() => { { checkingEdit(index) } }} color='primary' > <EditIcon />
                                                  </Button>

                                                  <Button className='btnDelete' onClick={() => { { checkingDel(index) } }} color='error'> < DeleteIcon /> </Button>
                                             </td>
                                        </tr>
                                   ))
                                   }

                              </tbody>

                         </table>

                    </div>

                    <div className="total-container">
                         <h3 className='total'>Total : ₹ {total}</h3>

                         <Button className='btnClearall' onClick={() => { setClear(true) }}
                              variant='text' color='error'
                              style={{ textDecoration: 'underline' }}
                         >Clear All</Button>
                    </div>

                    <div>
                         <h4 className='totalhead'>Cost per Head : ₹ {Math.round((total) / ( head))}</h4>
                    </div>

                    {edit === true && num === num && (
                         <div className="editpopup" >
                              <h4>Do you want to edit the SI.NO:{num + 1} </h4>

                              <Button variant='outlined'
                                   onClick={() => { btnEdit(num) }}>Edit
                              </Button>

                              <Button variant='outlined'
                                   onClick={() => { setEdit(false); setNum(null) }}>Cancel
                              </Button>
                         </div>
                    )}

                    {del === true && num === num &&
                         <div className="delpopup">

                              <h4>Do you want to Delete the SI.NO:{num + 1} </h4>

                              <Button variant='outlined'
                                   onClick={() => { btnDel(num) }}>Confirm
                              </Button>

                              <Button variant='outlined'
                                   onClick={() => { setDel(false); setNum(null) }}>Cancel
                              </Button>

                         </div>
                    }

                    {clear === true && (
                         <div className="clearpopup">

                              <h4>Do you want to Wipe All Data? </h4>

                              <Button variant='outlined'
                                   onClick={clearall}>Yes
                              </Button>

                              <Button variant='outlined'
                                   onClick={() => { setClear(false) }}>No
                              </Button>

                         </div>
                    )}
               </>
          )
     }
     else {
          return (
               <>
                    <div className="table-container">
                         <table>
                              <thead>
                                   <tr className='thead'>
                                        <td>S.No</td>
                                        <td>Date</td>
                                        <td>Time</td>
                                        <td>Amount</td>
                                        <td>Spend For</td>
                                        <td>Spend By</td>
                                        <td>Description</td>
                                        <td>Edit / Delete</td>
                                   </tr>
                              </thead>
                              <tbody>
                                   <tr className='tbody'>
                                        <td colSpan={8}>No Data Found</td>
                                   </tr>
                              </tbody>
                         </table>
                    </div>

                    <div className="total-container">

                         <Button className='btnClearall' onClick={() => { setClear(true) }}
                              variant='text' color='error'
                              style={{ textDecoration: 'underline' }}
                         >Clear All</Button>

                    </div>

                    {clear === true && (
                         <div className="clearpopup">

                              <h4>Do you want to Wipe All Data? </h4>

                              <Button variant='outlined'
                                   onClick={clearall}>Yes
                              </Button>

                              <Button variant='outlined'
                                   onClick={() => { setClear(false) }}>No
                              </Button>

                         </div>
                    )}
               </>
          )
     }
}


export default table;



