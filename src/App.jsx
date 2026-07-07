
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'

function App() {
  const users =[{
    img:"https://plus.unsplash.com/premium_photo-1661641353075-f0eaf2d82aae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHN8ZW58MHx8MHx8fDA%3D",
    intro:'',
    color:'orange',
    tag:'Satisfied'
  },
  {
    img:"https://media.istockphoto.com/id/2159542032/photo/smiling-businessman-working-on-laptop-and-analyzing-documents-at-modern-office.jpg?s=612x612&w=0&k=20&c=hCGjsJ4Cc79jsH2OPbd3wPzP2b0jLmoIH2tznX1UuIw=",
    intro:'',
    color:'green',
    tag:'Underserved'
  },
  {
    img:"https://plus.unsplash.com/premium_photo-1661369539084-27dc45c82f15?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWxzfGVufDB8fDB8fHww",
    intro:'',
    color:'blue',
    tag:'Underbanked'
  },
  {
    img:"https://media.istockphoto.com/id/1233085632/photo/indian-young-businessman-stock-images.webp?a=1&b=1&s=612x612&w=0&k=20&c=XW3VCS5RBm4sBXDMa-lA8gTNuyqy65zDgFgJiVZ2Pes=",
    
    intro:'',
    color:'gray',
    tag:'Undergraduate'
  }
]
  return (
    <div>
     <Section1 users={users} />
    <Section2 /> 
     
      </div>
  )
}

export default App