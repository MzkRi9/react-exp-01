import React from 'react'

const Test = ({gs, age, zz, bb}) => {
  return (
    <>
        <h3>{gs}</h3>
        <p>{age}歳</p>
        <p>{zz}</p>
        <div>{bb}</div>
    </>
  )
}

// もしくは次のように書く

// const Test = (props) => {
//   return (
//     // <React.Fragment>は <> にしても良い
//     <React.Fragment>
//         <h3>{props.gs}</h3>
//         <p>{props.age}歳</p>
//         <p>{props.zz}</p>
//         <div>{props.bb}</div>
//     </React.Fragment>
//     // </React.Fragment>は </> にしても良い
//   )
// }

export default Test