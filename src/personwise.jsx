// React Dependencies
import React, { useEffect, useState } from "react";

// Marerial UI Dependencies
import { PieChart } from '@mui/x-charts/PieChart';
import Button from '@mui/material/Button'

// React Router Dependencies
import { useNavigate } from "react-router-dom";



function personwise() {

     const navigate = useNavigate();

     const personwiseTotal = JSON.parse(localStorage.getItem("cell")) || [];
     const personname = JSON.parse(localStorage.getItem("names")) || [];

     const [person0, setperson0] = useState('');
     const [person1, setperson1] = useState('');
     const [person2, setperson2] = useState('');
     const [person3, setperson3] = useState('');
     const [person4, setperson4] = useState('');
     const [person5, setperson5] = useState('');
     const [person6, setperson6] = useState('');
     const [person7, setperson7] = useState('');
     const [person8, setperson8] = useState('');
     const [person9, setperson9] = useState('');

     useEffect(() => {

          let p0 = 0;
          let p1 = 0;
          let p2 = 0;
          let p3 = 0;
          let p4 = 0;
          let p5 = 0;
          let p6 = 0;
          let p7 = 0;
          let p8 = 0;
          let p9 = 0;


          for (let i = 0; personwiseTotal.length > i; i++) {

               let pn = (personwiseTotal[i].name);


               switch (pn) {

                    case personname[0]:
                         p0 += Number(personwiseTotal[i].amount);
                         setperson0(p0);
                         break;

                    case personname[1]:
                         p1 += Number(personwiseTotal[i].amount);
                         setperson1(p1);
                         break;

                    case personname[2]:
                         p2 += Number(personwiseTotal[i].amount);
                         setperson2(p2);
                         break;

                    case personname[3]:
                         p3 += Number(personwiseTotal[i].amount);
                         setperson3(p3);
                         break;

                    case personname[4]:
                         p4 += Number(personwiseTotal[i].amount);
                         setperson4(p4);
                         break;

                    case personname[5]:
                         p5 += Number(personwiseTotal[i].amount);
                         setperson5(p5);
                         break;

                    case personname[6]:
                         p6 += Number(personwiseTotal[i].amount);
                         setperson6(p6);
                         break;

                    case personname[7] :
                         p7 += Number(personwiseTotal[i].amount);
                         setperson7(p7);
                         break;

                    case personname[8] :
                         p8 += Number(personwiseTotal[i].amount);
                         setperson8(p8);
                         break;

                    case personname[9] :
                         p9 += Number(personwiseTotal[i].amount);
                         setperson9(p9);
                         break;
               }
          }
     }, [personwiseTotal])

     return (
          <>
               <div className='personwise'>
          <h2>Person Wise :</h2>
           <br/>
                    <PieChart
                         className="pwchart"
                         colors={['teal', 'brown', 'magenta', 'coral', 'purple', 'indigo', 'green', 'lime', 'olive', 'turquoise']}
                         series={[
                              {
                                   data: [
                                        { id: personname[0], value: person0, label: personname[0] },
                                        { id: personname[1], value: person1, label: personname[1] },
                                        { id: personname[2], value: person2, label: personname[2] },
                                        { id: personname[3], value: person3, label: personname[3] },
                                        { id: personname[4], value: person4, label: personname[4] },
                                        { id: personname[5], value: person5, label: personname[5] },
                                        { id: personname[6], value: person6, label: personname[6] },
                                        { id: personname[7], value: person7, label: personname[7] },
                                        { id: personname[8], value: person8, label: personname[8] },
                                        { id: personname[9], value: person9, label: personname[9] },
                                   ],
                              },
                         ]}
                         width={200}
                         height={200}
                    />
               </div>
          </>
     );
}

export default personwise;