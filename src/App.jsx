import React from "react";
import First from "./First";
import State from "./Hooks/State";
import Second from "./Second";
import Context from "./Hooks/Context";
import Props from "./Hooks/Props";
import Reducer from "./Hooks/Reducer";
import Ref from "./Hooks/Ref";
import MemoCallback from "./Hooks/MemoCallback";
import Custom from "./Hooks/Custom";
import ReactForm from "./Hooks/ReactForm";
import Mapfunction from "./Hooks/Mapfunction";
import FormMapfunction from "./Hooks/FormMapfunction";
import Create from "./Hooks/Create";
import { Routes, Route } from "react-router-dom";

export const demoContext = React.createContext("");
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { plus } from "./ReduxReact/store";

function App() {
  const page = useNavigate();

  let a = 30;
  console.log(a);
  let name = "erode idm tech ,coimbatore";
  const ar = ["html", "css", "javascript", "react", "node"];
  const [a1, b] = Custom(0);

  const reduxValue = useSelector((state) => state.demo.value);

  const d = useDispatch();
  // console.log("redux value", reduxValue);
  return (
    <>
      <h1>Redux value {reduxValue}</h1>
      <button onClick={() => d(plus())}>Redux plus</button>
      {/* <h1>{a1}</h1>
      <button onClick={() => b()}>add using Custom</button>
      <h1 className="text-bg-primary">Hello welcome</h1> */}
      {/* <First />
      <Second /> */}

      {/* <demoContext.Provider value={name}>
        <State />
        <Context />
      </demoContext.Provider> */}
      {/* 
      <Props arr={ar} />

      <Reducer />

      <Ref />

      <MemoCallback /> */}

      {/* <ReactForm />

      <Mapfunction />

      <FormMapfunction /> */}

      <Create />
      <button onClick={() => page("form")}>Click to go form</button>
      <button onClick={() => page("reduce")}>useReducer</button>
      <button onClick={() => page("hook/ref")}>UseRefDemo</button>
      <Link to="hook/props">
        <button>Go to props</button>
      </Link>
      <a href="hook/memocallback">Memo</a>
      <Routes>
        <Route path="/" element={<FormMapfunction />} />
        <Route path="form" element={<ReactForm />} />
        <Route path="reduce" element={<Reducer />} />
        <Route path="hook">
          <Route path="state" element={<State />} />
          <Route path="context" element={<Context />} />
          <Route path="props" element={<Props arr={ar} />} />
          <Route path="ref" element={<Ref />} />
          <Route path="memocallback" element={<MemoCallback />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
