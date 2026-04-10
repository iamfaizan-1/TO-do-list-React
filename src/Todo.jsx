import React from 'react';

function Todo() {
  const [newTodo, setNewTodo] = React.useState('');
  const [todos, setTodos] = React.useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (newTodo.trim()) {
      setTodos([
        ...todos,
        { text: newTodo, completed: false }
      ]);
      setNewTodo('');
    }
  };

  const handleDelete = (index) => {
    // Filter out the item at the specific index
    const newTodos =[...todos];
    newTodos[index].completed = !newTodos[index].completed; 
    setTodos(newTodos);
  };

  // The return statement must be INSIDE the function
  return (
    <div style={{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        height:'100vh',
       
    }} >
      <div>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            value={newTodo} 
            onChange={(e) => setNewTodo(e.target.value)} 
            placeholder='Add new Todo' 
          />
          <button type='submit' style={{
            padding:'5px 10px',
            backgroundColor:'skyblue',
            color:'white',
            border:'none',
            cursor:'pointer'
            
          }} >Add to do</button>
        </form>

        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {todos.map((todo, index) => (
            <li key={index} style={{
                marginBottom:'10px',
                display:'flex',
                gap:'10px',
                alignItems:'center'
            }}>
              <span  style={{
                textDecoration: todo.completed ? 'line-through' : 'none'

                
              }} >{todo.text}</span>
              <button style={{
                padding:'5px 15px',
                
            backgroundColor:'red',
            color:'white',
            border:'none',
            cursor:'pointer'
              }} onClick={() => handleDelete(index)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Todo;