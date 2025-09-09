import CourseForm from "./components/CourseForm";
import CourseList from "./components/CourseList";
import CourseDrop from "./components/CourseDrop";
import { useCourseStore } from "./store/courseStore";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const gpa = useCourseStore((state) => state.gpa());

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px", fontFamily: "Arial, sans-serif" }}>
      
      {/* Todo Section */}
      <section style={{ marginBottom: "40px", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
        <h1 style={{ marginBottom: "15px", color: "#4a90e2" }}>📋 Todo List (Zustand)</h1>
        <TodoForm />
        <TodoList />
      </section>

      {/* Course Section */}
      <section style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
        <h1 style={{ marginBottom: "15px", color: "#27ae60" }}>📚 ระบบถอนรายวิชา</h1>
        <CourseForm />
        <CourseList />
        <CourseDrop />
        <h2 style={{ marginTop: "20px" }}>GPA รวม: {gpa.toFixed(2)}</h2>
      </section>

    </div>
  );
}

export default App;

