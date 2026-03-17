import React from 'react'
import './Widgets.css'
import InfoIcon from '@mui/icons-material/Info';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';


function Widgets() {
    const newArticle=(news,heading)=>(
        <div className='newArticle'>
            <div className='newArticle_left'>
             <FiberManualRecordIcon/>
            </div>
            <div className='newArticle_right'>
                <h4>{news}</h4>
                <p>{heading}</p>
            </div>
        </div>
    )
    
  return (
    <div className='widgets'>
        <div className='widgets_head'>
            <h2>LinkedIn News</h2>
            <InfoIcon/>
        </div>
        {newArticle("Info-TECH","Senior Software Engineer 909-Readers")}
        {newArticle("Info-TECH","Full-Stack Development 272 -Reads")}
        {newArticle("Info-TECH","Cloud Integration 173-Reads")}
        {newArticle("React 2024","Is react-js good? 200-Readers")}
        {newArticle("New vacancy","TCS Hiring?? 4000-Readers")}
    </div>
  )
}

export default Widgets