import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav style={{padding:10, background:'#111', color:'white'}}>
      <Link to='/' style={{marginRight:10}}>Home</Link>
      <Link to='/tasks'>Tasks</Link>
    </nav>
  )
}
