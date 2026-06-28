// React Dependencies
import React, { useEffect, useState } from "react";

// Marerial UI Dependencies
import { PieChart } from '@mui/x-charts/PieChart';
import Button from '@mui/material/Button'

// React Router Dependencies
import { useNavigate } from "react-router-dom";



function typewise() {

     const navigate = useNavigate();

     const typewiseTotal = JSON.parse(localStorage.getItem("cell")) || [];

     const [fTotal, setfTotal] = useState(0);
     const [rTotal, setrTotal] = useState(0);
     const [dTotal, setdTotal] = useState(0);
     const [aTotal, setaTotal] = useState(0);
     const [tTotal, settTotal] = useState(0);
     const [oTotal, setoTotal] = useState(0);

     useEffect(() => {
          let food = 0;
          let refreshments = 0;
          let drinks = 0;
          let accommodation = 0;
          let transportation = 0;
          let others = 0;

          for (let i = 0; typewiseTotal.length > i; i++) {

               let tw = (typewiseTotal[i].type);

               switch (tw) {

                    case 'Food':
                         food += Number(typewiseTotal[i].amount);
                         setfTotal(food);
                         break;

                    case 'Refreshments':
                         refreshments += Number(typewiseTotal[i].amount);
                         setrTotal(refreshments);
                         break;

                    case 'Drinks':
                         drinks += Number(typewiseTotal[i].amount);
                         setdTotal(drinks);
                         break;

                    case 'Accommodation':
                         accommodation += Number(typewiseTotal[i].amount);
                         setaTotal(accommodation);
                         break;

                    case 'Transportation':
                         transportation += Number(typewiseTotal[i].amount);
                         settTotal(transportation);
                         break;

                    case 'Others':
                         others += Number(typewiseTotal[i].amount);
                         setoTotal(others);
                         break;
               }
          }
     }, [])


     return (
          <>
               <div className='typewise'>
          <h2>Catagory Wise :</h2>
          <br/>
                    <PieChart
                         className="twchart"
                         colors={['red', 'blue', 'cyan', 'green', 'orange', 'purple']}
                         series={[
                              {
                                   data: [
                                        { id: 'Food', value: fTotal, label: 'Food' },
                                        { id: 'Refreshments', value: rTotal, label: 'Refreshments' },
                                        { id: 'Drinks', value: dTotal, label: 'Drinks' },
                                        { id: 'Accommodation', value: aTotal, label: 'Accommodation' },
                                        { id: 'Transportation', value: tTotal, label: 'Transportation' },
                                        { id: 'Others', value: oTotal, label: 'Others' },
                                   ],
                              },
                         ]}
                         width={200}
                         height={200}
                    />
               </div>
          </>

     )
}

export default typewise;