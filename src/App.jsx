import './App.css'

import GeneralInfo from "./components/GeneralInfo";
import EducationalInfo from './components/Education';
import WorkExp from "./components/WorkExp";

function App() {
    return(
        <div>
            <h1>Online CV Generator</h1>
            <h2>Generate Your CV Within Minutes</h2>
            <EducationalInfo />
            <GeneralInfo />
            <WorkExp />
        </div>
    );
}
    
export default App
