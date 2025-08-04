import "./widgets.css"
import { Brush, DesignServices, AddCircleOutline } from "@mui/icons-material";


const people = [
  {
    name: 'Steve Jobs',
    role: 'CEO of Apple',
    img: 'https://i.pravatar.cc/40?img=1',
  },
  {
    name: 'Ryan Roslansky',
    role: 'CEO of Linkedin',
    img: 'https://i.pravatar.cc/40?img=2',
  },
  {
    name: 'Dylan Field',
    role: 'CEO of Figma',
    img: 'https://i.pravatar.cc/40?img=3',
  },
];


const Widgets = () =>{
    return (
       <div className="widgets">

        <div className="card people-card">
          <h4>People you may know:</h4>
          {people.map((person, i) => (
            <div className="person-row" key={i}>
              <img src={person.img} alt={person.name} />
              <div className="info">
                <div className="name">{person.name}</div>
                <div className="role">{person.role}</div>
              </div>
              <button className="connect-btn">Connect</button>
            </div>
          ))}
          <div className="see-all">See All</div>
        </div>
        <div className="card tag-card">
              <div className="tag-row">
                <DesignServices style={{ marginRight: "8px" }} />
                <span>UX Design</span>
              </div>
              <div className="tag-row">
                <Brush/>
                <span>UI Design</span>
                <span className="badge">+99</span>
              </div>
              <div className="tag-row">
                <AddCircleOutline style={{ marginRight: "8px" }} />
                <span>Add new page</span>
              </div>
            </div>

       </div>
    )
}

export default Widgets