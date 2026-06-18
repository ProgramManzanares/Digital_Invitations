import { useState } from "react";

import Envelope from "./components/Envelope";
import Wedding from "./templates/Wedding";

function App() {

  const [opened, setOpened] = useState(false);

  if (!opened) {
    return (
      <Envelope
        onOpen={() => setOpened(true)}
      />
    );
  }

  return <Wedding />;
}

export default App;