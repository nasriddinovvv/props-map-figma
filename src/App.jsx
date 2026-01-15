import './App.css'
import Card from "./components/Card/Card"
import user from "/public/user.png"
import user1 from "/public/user1.png"
import user2 from "/public/user2.png"
import user3 from "/public/user3.png"
import user4 from "/public/user4.png"
import user5 from "/public/user5.png"
import user6 from "/public/user6.png"
import user7 from "/public/user7.png"
import user8 from "/public/user8.png"
import user9 from "/public/user9.png"


let users = [
  {
    id: 1,
    name: "Ali Akmal",
    img: user,
    position: "Frontend Developer",
  },
  {
    id: 2,
    name: "Malika Qobilova",
    img: user1,
    position: "Backend Developer",
  },
  {
    id: 3,
    name: "Diyorbek Norboyev",
    img: user2,
    position: "UI/UX Designer",
  },
  {
    id: 4,
    name: "Shahlo Islomova",
    img: user3,
    position: "Project Manager",
  },
  {
    id: 5,
    name: "Kamol Abdurahmonov",
    img: user4,
    position: "Full Stack Developer",
  },
  {
    id: 6,
    name: "Xurshid Fayzulloyev",
    img: user5,
    position: "QA Engineer",
  },
  {
    id: 7,
    name: "Madina Jalilova",
    img: user6,
    position: "DevOps Engineer",
  },
  {
    id: 8,
    name: "Sardor Boboyev",
    img: user7,
    position: "Data Scientist",
  },
  {
    id: 9,
    name: "Otabek Soliyev",
    img: user8,
    position: "Product Owner",
  },
  {
    id: 10,
    name: "Gulnora Matmurodova",
    img: user9,
    position: "Marketing Specialist",
  },
];

function App() {


  return (
   <>
   
  <div className="app">
  <h2>Users</h2>

  <div className="users-grid">
    {users.map((item) => (
      <Card
        key={item.id}
        image={item.img}
        fullName={item.name}
        field={item.position}
      />
    ))}
  </div>
</div>
   </>
  )
}

export default App
