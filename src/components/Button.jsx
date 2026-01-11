const Button = ({text}) => {
  return (
    // Reactでcssを当てる時クラス指定は className を使う
    <div className="aa">
        {/* このしたに目印（props）を表示します */}
        {text}
        {/* このうえに目印(props)を表示します */}
    </div>
  )
}

export default Button