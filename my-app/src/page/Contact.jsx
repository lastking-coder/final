import Contact from './Contact.css';
import { Link } from 'react-router-dom';
function App() {
    return (
    <div>
      <h1>ℹ️ About Page</h1>
      <p>This is the about page.</p>
      <Link to="/Contact">Back to Home</Link>
    </div>
    );
};
export default Contact;