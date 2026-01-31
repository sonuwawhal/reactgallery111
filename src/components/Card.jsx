

const Card = (props) => {
 console.log(props)
   
  return (
    <div>
     <div className="images">
        <img src={props.url} className="h-50 w-50 mt-1.5"alt="Image"/>
        <h1 className="text-white">{props.name}</h1>
     </div>
    </div>
  )
}

export default Card
