// Impo the Component from components folder
import HomePage from './components/homepage';
import ProfileCard from './components/ProfileCard';
import Footer from './components/footer';
import Counter from './components/counter';
import LikeButton from './components/LikeButton';
import Temperature from './components/Temperature';
import Timer from './components/Timer';
import TimerCounts from './components/TimerCounts';
import StopWatch from './components/StopWatch';
import NameForm from './components/NameForm';
import UserForm from './components/UserForm';
import SignUpForm from './components/signUpForm';
import Greeting from './components/Greeting';

function App() {
  return (
    <div>
     { /*This uses your custom component */}
     {/* passing data (props) to the homepage */}
     <HomePage name="Oluwatosin" image="/assets/images/example.jpg"
     />
     
     <ProfileCard name="Oluwatosin" age= "25" country="Nigeria"
      />
     <Footer message="Thank you for visiting our profile!"
     />
     <Counter />
     <LikeButton />
     <Temperature />
     <Timer />
     <TimerCounts />
     <StopWatch />
     <NameForm />
     <UserForm />
     <SignUpForm />
     <Greeting isLoggedIn={false} />
    </div>
  );
}

export default App;