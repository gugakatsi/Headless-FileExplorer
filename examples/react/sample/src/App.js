import './App.css';

import { Button, ButtonGroup } from '@chakra-ui/react'
import { FEFile } from "./components/FEFile";
import {FEFolder} from "./components/FEFolder";
import {useState} from "react";
import {FETree} from "./components/FETree";

function App() {
  const [cstate, setCstate] = useState('IDLE');

  const onFolderArrowClick = () => {
    setCstate(cstate === 'IDLE' ? 'ACTIVE' : 'IDLE')
  }

  return (
    <div className="App">
      <h1>
        Hello Chakra
      </h1>

      <FETree/>

    </div>
  );
}

export default App;
