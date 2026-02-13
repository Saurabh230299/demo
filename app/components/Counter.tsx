import { JSX } from 'react';
import Counter from './counter/Counter';

export default function CounterPage(): JSX.Element {
  return (
    <main style={{ padding: '40px', fontFamily: 'Arial', color: 'black' }}>
      <h1>Counter App</h1>
      <Counter />
    </main>
  );
}


// 'use client';

// import { useReducer } from 'react';

// const MAX_LIMIT = 5;
// const MIN_LIMIT = 0;

// const initialState = {
//   count: 0,
// };

// function counterReducer(state, action) {
//   switch (action.type) {
//     case 'INCREMENT':
//       if (state.count >= MAX_LIMIT) return state;
//       return { count: state.count + 1 };

//     case 'DECREMENT':
//       if (state.count <= MIN_LIMIT) return state;
//       return { count: state.count - 1 };

//     case 'RESET':
//       return { count: 0 };

//     default:
//       return state;
//   }
// }

// export default function CounterPage() {
//   const [state, dispatch] = useReducer(counterReducer, initialState);

//   return (
//     <main style={{ padding: '40px', fontFamily: 'Arial', color: 'black' }}>
//       <h1>Counter App</h1>

//       <h2>Count: {state.count}</h2>

//       <div style={{ display: 'flex', gap: '10px' }}>
//         <button
//           onClick={() => dispatch({ type: 'INCREMENT' })}
//           disabled={state.count >= MAX_LIMIT}
//         >
//           Increment
//         </button>

//         <button
//           onClick={() => dispatch({ type: 'DECREMENT' })}
//           disabled={state.count <= MIN_LIMIT}
//         >
//           Decrement
//         </button>

//         <button onClick={() => dispatch({ type: 'RESET' })}>
//           Reset
//         </button>
//       </div>

//       {state.count >= MAX_LIMIT && <p>Maximum limit reached</p>}
//       {state.count <= MIN_LIMIT && <p>Minimum limit reached</p>}
//     </main>
//   );
// }

