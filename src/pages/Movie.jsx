import ListMovie from "../components/ListMovie";

// rfc
export default function Movie() {
  return (
    <div>
      <NavLink to="/add-movie">Add Movie</NavLink>
      <ListMovie/>
    </div>
  )
}
