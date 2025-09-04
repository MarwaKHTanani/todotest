let todos = [];

const getTodos = (req, res) => {
  res.json(todos);
};

const addTodo = (req, res) => {
  const { title, text ,done} = req.body;

  if (!title || !text) {
    return res.status(400).json({ error: 'title and text required' });
  }

  const newTodo = {
    id: Date.now(),  
    title,           
    text,            
    done:done || false    
  };

  todos.push(newTodo);
  res.json(newTodo);
};

const toggleTodo = (req, res) => {
  const { id } = req.params;
  todos = todos.map((t) =>
    t.id == id ? { ...t, done: !t.done } : t
  );
  res.json({ success: true });
};

const deleteTodo = (req, res) => {
  const { id } = req.params;
  todos = todos.filter((t) => t.id != id);
  res.json({ success: true });
};

module.exports = { getTodos, addTodo, toggleTodo, deleteTodo };
