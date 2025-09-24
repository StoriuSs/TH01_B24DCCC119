import React, { useState } from "react";
import "./App.css";
import TodoList from "./components/Bai1/TodoList";
import ColorPicker from "./components/Bai2/ColorPicker";
import ShoppingApp from "./components/Bai3/ShoppingApp";
import PostList from "./components/Bai4/PostList";
import QuizApp from "./components/Bai5/QuizApp";

function App() {
	const [todos, setTodos] = useState([]);
	const [selectedColor, setSelectedColor] = useState("red");

	const addTodo = (todoText) => {
		setTodos([...todos, todoText]);
	};

	const deleteTodo = (index) => {
		const newTodos = todos.filter((_, i) => i !== index);
		setTodos(newTodos);
	};

	const changeColor = (color) => {
		setSelectedColor(color);
	};

	return (
		<div className="App">
			<TodoList
				todos={todos}
				onAddTodo={addTodo}
				onDeleteTodo={deleteTodo}
			/>

			<ColorPicker
				selectedColor={selectedColor}
				onColorChange={changeColor}
			/>

			<ShoppingApp />

			<PostList />

			<QuizApp />
		</div>
	);
}

export default App;
