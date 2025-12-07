import React from 'react'
import College from './college'
import Transport from './Government/Transport'

const School = () => {
  return (
    <div>
        <h1 style={{ textAlign:"center", borderRadius:"8px",backgroundColor:"lightgray"}}>EDUCATION</h1>
        <h1>School</h1>
        <p>A school is the educational institution (and, in the case of in-person learning, the building) designed to provide learning environments for the teaching of students, usually under the direction of teachers. Most countries have systems of formal education, which is sometimes compulsory.[2] In these systems, students progress through a series of schools that can be built and operated by both government and private organization. The names for these schools vary by country (discussed in the Regional terms section below) but generally include primary school for young children and secondary school for teenagers who have completed primary education. An institution where higher education is taught is commonly called a university college or university.</p>
        <College/>
        <Transport/>
        </div>
  )
}

export default School