import Title from '@/component/Title';
import React from 'react'

export default async function TutorialPage({params}) {
    const {slug} = await params;
    const [technology, topic, , page_no, subject] = slug;
    
  return (
    <div>
        <Title>{technology} tutorials</Title>
        <h2>{topic}</h2> <hr />
        <div className='flex justify-between'>
            <h3 className='font-bold'>{subject}</h3>
            <p>Page No: {page_no}</p>
        </div>
        
    </div>
  )
}
