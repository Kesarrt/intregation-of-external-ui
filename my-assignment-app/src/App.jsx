import React, { useState } from 'react';

// Import Shadcn UI components
// (Ensure these exist in your /components/ui folder after running the npx commands)
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

// --- TASK 1: Feedback Form App ---
const FeedbackForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "", feedback: "" });
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    setSubmittedData(formData);
    setFormData({ name: "", email: "", feedback: "" }); // Reset form
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Feedback Form</CardTitle>
        <CardDescription>We value your opinion!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input 
          name="name" 
          placeholder="Your Name" 
          value={formData.name} 
          onChange={handleChange} 
        />
        <Input 
          name="email" 
          placeholder="Your Email" 
          value={formData.email} 
          onChange={handleChange} 
        />
        <Textarea 
          name="feedback" 
          placeholder="Write your feedback here..." 
          value={formData.feedback} 
          onChange={handleChange} 
        />
        <Button className="w-full" onClick={handleSubmit}>Submit Feedback</Button>

        {submittedData && (
          <div className="mt-4 p-4 bg-gray-100 rounded-lg">
            <h4 className="font-bold text-sm">Submitted Feedback:</h4>
            <p className="text-sm"><strong>Name:</strong> {submittedData.name}</p>
            <p className="text-sm"><strong>Email:</strong> {submittedData.email}</p>
            <p className="text-sm"><strong>Message:</strong> {submittedData.feedback}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// --- TASK 2: Image Slideshow App ---
const ImageSlideshow = () => {
  const images = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80", // Landscape 1
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600&q=80", // Landscape 2
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80"  // Landscape 3
  ];
  
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Image Gallery</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <img 
          src={images[currentIndex]} 
          alt={`Slide ${currentIndex + 1}`} 
          className="rounded-lg shadow-md w-full h-64 object-cover mb-4 transition-all"
        />
        <div className="flex gap-4">
          <Button variant="outline" onClick={prevSlide}>Previous</Button>
          <Button onClick={nextSlide}>Next</Button>
        </div>
      </CardContent>
      <CardFooter className="justify-center text-sm text-gray-500">
        Image {currentIndex + 1} of {images.length}
      </CardFooter>
    </Card>
  );
};

// --- TASK 3: Todo List App ---
const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput("");
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>My Tasks</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input 
            placeholder="Add a new task..." 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
          />
          <Button onClick={addTodo}>Add</Button>
        </div>
        
        <div className="space-y-2">
          {todos.length === 0 && <p className="text-gray-500 text-sm text-center">No tasks yet.</p>}
          {todos.map((todo) => (
            <div key={todo.id} className="flex items-center space-x-2 border p-2 rounded hover:bg-gray-50">
              <Checkbox 
                id={`todo-${todo.id}`} 
                checked={todo.completed} 
                onCheckedChange={() => toggleTodo(todo.id)}
              />
              <label 
                htmlFor={`todo-${todo.id}`} 
                className={`text-sm ${todo.completed ? "line-through text-gray-400" : ""}`}
              >
                {todo.text}
              </label>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

// --- MAIN APP COMPONENT ---
function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8 space-y-12">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">React + Shadcn UI Assignments</h1>
      
      {/* Rendering all 3 tasks */}
      <section>
        <FeedbackForm />
      </section>

      <section>
        <ImageSlideshow />
      </section>
      
      <section>
        <TodoApp />
      </section>
    </div>
  );
}

export default App;