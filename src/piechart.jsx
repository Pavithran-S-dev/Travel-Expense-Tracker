// React Dependencies
import React, { useContext } from "react";

// Marerial UI Dependencies
import Button from '@mui/material/Button'

// React Components
import Typewise from "./typewise";
import Personwise from "./personwise"

// React Router Dependencies
import { useNavigate } from "react-router-dom";

// Marerial UI Dependencies
import Back from '@mui/icons-material/ArrowBack'




function piechart() {


     const navigate = useNavigate();

     return (
          <>

               <Button
                         variant='text'
                         id='btn-backed'
                         onClick={() => { navigate("/form") }}
                    > <Back/>Back </Button>
                    
               <div className="piechart-container">
                         <Typewise />
                         <Personwise />
               </div>

          </>

     );
}

export default piechart;