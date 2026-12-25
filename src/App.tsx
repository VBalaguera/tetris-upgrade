import "./App.css";
import Sections from "./components/Sections/Sections";
import Game from "./components/Game/Game";
import type { SectionContent } from "./components/Sections/Sections";
import data from "./data/data.json";

const contents = data as SectionContent[];

const App = () => (
  <div className="App">
    <Sections contents={contents} />
    <Game />
  </div>
);

export default App;
