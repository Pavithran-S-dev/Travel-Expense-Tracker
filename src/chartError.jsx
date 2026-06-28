// React Dependencies
import React from "react";

// Marerial UI Dependencies
import Button from '@mui/material/Button'


// React Router Dependencies
import { useNavigate } from "react-router-dom";

// Marerial UI Dependencies
import Back from '@mui/icons-material/ArrowBack'

function chartError() {

  const navigate = useNavigate();

  return (
    <>
    <div style={{background:"#fbfbfb"}}>

    <div>
        <Button
                         variant='text'
                         id='btn-backed'
                         onClick={() => { navigate("/form") }}
                    > <Back/>Back </Button>
    </div>
    <div className="nodata">
 <img src="src\image\No Data.png" alt="no Data" />
    </div>

    </div>

    </>
  )
}

export default chartError;