import React from 'react'
import { useState } from 'react'
import { questions } from '../data'
import { Question } from './Question'

export const Faq = (adat) => {

    const [faq, setFaq] = useState(questions)
    if (adat.length != undefined){
        console.log(adat.length);
        setFaq(adat)
    }
    const [openedIndex,setOpenedIndex] = useState(null)

  return (
    <div className='space-y-4'>
      {faq.map(obj=>
        <Question openedIndex={openedIndex} setOpenedIndex={setOpenedIndex} key={obj.id} {...obj}/>
    )}
    </div>
  )
}