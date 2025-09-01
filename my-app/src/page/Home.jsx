import Home from './Home.css';
import { Link } from 'react-router-dom';
function Home() {
    return (
    <div>
      <h1>ℹ️ About Page</h1>
      <p>This is the about page.</p>
      <Link to="/">Back to Home</Link>
    </div>
    );
};
export default Home;