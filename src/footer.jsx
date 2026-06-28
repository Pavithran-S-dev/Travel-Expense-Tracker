import { Copyright } from '@mui/icons-material';
import React from 'react'

function footer() {
  return (
    <>
    <div className="footer">
     <p>CopyRight © {new Date().getFullYear()} </p>
    </div>
    </>
  );
}

export default footer;