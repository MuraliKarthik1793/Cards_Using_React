import './App.css'
// import NavBar from './NavBar'

function App() {
     let arr=[
      {
        id: 1,
        content: "A forest feels like a living, breathing world. Tall trees stretch toward the sky, their leaves forming a green roof that filters soft sunlight. The air is fresh and cool, filled with the scent of earth and wood.Birds sing gently while a soft breeze whispers."
      },
      {
        id: 2,
        content: "The ocean is vast and mesmerizing. Waves rise and fall in a steady motion, reflecting the colors of the sky. At sunset, the water glows with shades of gold and orange. The sound of waves crashing against the shore brings a sense of peace and endlessness."
      },
      {
        id: 3,
        content:"Mountains stand tall and strong, touching the clouds. Their peaks are often covered with snow, shining under the sunlight. The air is crisp, and the view from the top feels like standing above the world. Valleys below are filled with greenery, rivers, and quiet beauty."
      }
     ]

     let result=arr.map((item)=>{
  return (
     <div className="card">
       <div className="circle"></div>
         <h1>{item.id}</h1>
        <p className='prg'>
             {item.content}
        </p>
         <button className="btn">Read More</button>
   </div>
    
  )
});

return(
  <div>
    <div className="container" >
      {result}
       
    </div>

  </div>
)
}

export default App
