import React from 'react'
import'./Post.css'
import { forwardRef } from 'react';
import { Avatar } from '@mui/material'
import Option from './Option';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ShareIcon from '@mui/icons-material/Share';
import SendIcon from '@mui/icons-material/Send';
import CommentIcon from '@mui/icons-material/Comment';

const Post=forwardRef(({name,description,message,photoUrl},ref)=> {
  return (
    <div ref={ref} className='post'>
        <div className='post__header'>     
            <Avatar src={photoUrl}></Avatar>
            <div className='postdesp'>
                <h2>{name}</h2>
                <p>{description}</p>
            </div>
        </div>
        <div className='post__body'>
            <p>{message}</p>
        </div>
        <div className='reactButton'>
            <Option Icon={ThumbUpIcon} title='Like' color='gray'/>
            <Option Icon={ShareIcon} title='Share' color='gray'/>
            <Option Icon={CommentIcon} title='Comments' color='gray'/>
            <Option Icon={SendIcon} title='Send' color='gray'/>

        </div>
    </div>
  )
})

export default Post