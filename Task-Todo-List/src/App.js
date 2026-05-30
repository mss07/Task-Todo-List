import './App.css';
import Header from "./MyComponents/Header";
import { Todos } from "./MyComponents/Todos";
import { Footer } from "./MyComponents/Footer";
import { AddTodo } from "./MyComponents/AddTodo";
import { About } from "./MyComponents/About";
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  let initTodo;
  if (localStorage.getItem("todos") === null) {
    initTodo = [];
  }
  else {
    initTodo = JSON.parse(localStorage.getItem("todos"));
  }

  const onDelete = (todo) => {
    console.log("I am ondelete of todo", todo);
    setTodos(todos.filter((e) => {
      return e !== todo;
    }));
  }

  const toggleTodo = (todo) => {
    console.log("Toggling todo status for", todo);
    setTodos(todos.map((e) => {
      if (e.sno === todo.sno) {
        return { ...e, completed: !e.completed };
      }
      return e;
    }));
  }

  const editTodo = (sno, title, desc, priority) => {
    console.log("Editing todo", sno, title, desc, priority);
    setTodos(todos.map((e) => {
      if (e.sno === sno) {
        return { ...e, title: title, desc: desc, priority: priority };
      }
      return e;
    }));
  }

  const addTodo = (title, desc, priority) => {
    console.log("I am adding this todo", title, desc, priority)
    let sno;
    if (todos.length === 0) {
      sno = 1;
    }
    else {
      sno = todos[todos.length - 1].sno + 1;
    }
    const myTodo = {
      sno: sno,
      title: title,
      desc: desc,
      priority: priority || "Medium",
      completed: false,
      timestamp: new Date().toLocaleString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' })
    }
    setTodos([...todos, myTodo]);
    console.log(myTodo);
  }

  const [todos, setTodos] = useState(initTodo);
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos])

  return ( 
    <> 
      <Router>
        <Header title="TaskFlow" searchBar={false} /> 
        <Routes>
          <Route path="/" element={
            <>
              <div className="main-content-wrapper">
                <AddTodo addTodo={addTodo} />
                <Todos todos={todos} onDelete={onDelete} toggleTodo={toggleTodo} editTodo={editTodo} /> 
              </div>
            </>
          } /> 
          <Route path="/about" element={<About />} />
        </Routes> 
        <Footer />
      </Router>
    </>
  );
}

export default App;
