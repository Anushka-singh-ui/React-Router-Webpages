// import AddTodo from "./components/AddTodo";
// import Todos from "./components/Todos";

// function App() {
//   return (
//     <div>
//       <h1>Learn about redux toolkit</h1>
//       <AddTodo />
//       <Todos />
//     </div>
//   );
// }

// export default App;

import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  return (
    <div className="min-h-screen bg-gray-700 text-white flex flex-col items-center pt-10">
      <h1 className="text-3xl font-bold mb-8">
        Learn about redux toolkit
      </h1>

      <AddTodo />
      <Todos />
    </div>
  );
}

export default App;

